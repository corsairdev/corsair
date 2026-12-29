// Generated with endpoints/operation-types.ts from eBay's OpenAPI spec:
// one entry per operation in ebay-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { ebaySchemaEntry } from './openapi-schema';
import { createEbayOperation as op } from './operations';

export const ebayEndpointsNested = {
	adCampaign: {
		bulkCreateAdsByInventoryReference: op(
			'adCampaign.bulkCreateAdsByInventoryReference',
		),
		bulkCreateAdsByListingId: op('adCampaign.bulkCreateAdsByListingId'),
		bulkCreateKeyword: op('adCampaign.bulkCreateKeyword'),
		bulkDeleteAdsByInventoryReference: op(
			'adCampaign.bulkDeleteAdsByInventoryReference',
		),
		bulkDeleteAdsByListingId: op('adCampaign.bulkDeleteAdsByListingId'),
		bulkUpdateAdsBidByInventoryReference: op(
			'adCampaign.bulkUpdateAdsBidByInventoryReference',
		),
		bulkUpdateAdsBidByListingId: op('adCampaign.bulkUpdateAdsBidByListingId'),
		bulkUpdateAdsStatus: op('adCampaign.bulkUpdateAdsStatus'),
		bulkUpdateAdsStatusByListingId: op(
			'adCampaign.bulkUpdateAdsStatusByListingId',
		),
		bulkUpdateKeyword: op('adCampaign.bulkUpdateKeyword'),
		cloneCampaign: op('adCampaign.cloneCampaign'),
		create: op('adCampaign.create'),
		createAdByListingId: op('adCampaign.createAdByListingId'),
		createAdGroup: op('adCampaign.createAdGroup'),
		createAdsByInventoryReference: op(
			'adCampaign.createAdsByInventoryReference',
		),
		createKeyword: op('adCampaign.createKeyword'),
		delete: op('adCampaign.delete'),
		deleteAd: op('adCampaign.deleteAd'),
		deleteAdsByInventoryReference: op(
			'adCampaign.deleteAdsByInventoryReference',
		),
		endCampaign: op('adCampaign.endCampaign'),
		findCampaignByAdReference: op('adCampaign.findCampaignByAdReference'),
		get: op('adCampaign.get'),
		getAd: op('adCampaign.getAd'),
		getAdGroup: op('adCampaign.getAdGroup'),
		getAdGroups: op('adCampaign.getAdGroups'),
		getAds: op('adCampaign.getAds'),
		getAdsByInventoryReference: op('adCampaign.getAdsByInventoryReference'),
		getCampaignByName: op('adCampaign.getCampaignByName'),
		getKeyword: op('adCampaign.getKeyword'),
		getKeywords: op('adCampaign.getKeywords'),
		list: op('adCampaign.list'),
		pauseCampaign: op('adCampaign.pauseCampaign'),
		resumeCampaign: op('adCampaign.resumeCampaign'),
		suggestBids: op('adCampaign.suggestBids'),
		suggestBudget: op('adCampaign.suggestBudget'),
		suggestItems: op('adCampaign.suggestItems'),
		suggestKeywords: op('adCampaign.suggestKeywords'),
		suggestMaxCpc: op('adCampaign.suggestMaxCpc'),
		updateAdGroup: op('adCampaign.updateAdGroup'),
		updateAdRateStrategy: op('adCampaign.updateAdRateStrategy'),
		updateBid: op('adCampaign.updateBid'),
		updateBiddingStrategy: op('adCampaign.updateBiddingStrategy'),
		updateCampaignBudget: op('adCampaign.updateCampaignBudget'),
		updateCampaignIdentification: op('adCampaign.updateCampaignIdentification'),
		updateKeyword: op('adCampaign.updateKeyword'),
	},
	adReport: {
		get: op('adReport.get'),
	},
	adReportMetadata: {
		get: op('adReportMetadata.get'),
	},
	adReportTask: {
		create: op('adReportTask.create'),
		delete: op('adReportTask.delete'),
		get: op('adReportTask.get'),
		list: op('adReportTask.list'),
	},
	advertisingEligibility: {
		get: op('advertisingEligibility.get'),
	},
	bulkCreateNegativeKeyword: {
		bulkCreateNegativeKeyword: op(
			'bulkCreateNegativeKeyword.bulkCreateNegativeKeyword',
		),
	},
	bulkCreateOffer: {
		bulkCreateOffer: op('bulkCreateOffer.bulkCreateOffer'),
	},
	bulkCreateOrReplaceInventoryItem: {
		bulkCreateOrReplaceInventoryItem: op(
			'bulkCreateOrReplaceInventoryItem.bulkCreateOrReplaceInventoryItem',
		),
	},
	bulkCreateOrReplaceSalesTax: {
		bulkCreateOrReplaceSalesTax: op(
			'bulkCreateOrReplaceSalesTax.bulkCreateOrReplaceSalesTax',
		),
	},
	bulkGetInventoryItem: {
		bulkGetInventoryItem: op('bulkGetInventoryItem.bulkGetInventoryItem'),
	},
	bulkMigrateListing: {
		bulkMigrateListing: op('bulkMigrateListing.bulkMigrateListing'),
	},
	bulkPublishOffer: {
		bulkPublishOffer: op('bulkPublishOffer.bulkPublishOffer'),
	},
	bulkUpdateNegativeKeyword: {
		bulkUpdateNegativeKeyword: op(
			'bulkUpdateNegativeKeyword.bulkUpdateNegativeKeyword',
		),
	},
	bulkUpdatePriceQuantity: {
		bulkUpdatePriceQuantity: op(
			'bulkUpdatePriceQuantity.bulkUpdatePriceQuantity',
		),
	},
	compatibilities: {
		getCompatibilitiesBySpecification: op(
			'compatibilities.getCompatibilitiesBySpecification',
		),
		getCompatibilityPropertyNames: op(
			'compatibilities.getCompatibilityPropertyNames',
		),
		getCompatibilityPropertyValues: op(
			'compatibilities.getCompatibilityPropertyValues',
		),
		getMultiCompatibilityPropertyValues: op(
			'compatibilities.getMultiCompatibilityPropertyValues',
		),
		getProductCompatibilities: op('compatibilities.getProductCompatibilities'),
	},
	config: {
		get: op('config.get'),
		update: op('config.update'),
	},
	country: {
		getSalesTaxJurisdictions: op('country.getSalesTaxJurisdictions'),
	},
	customPolicy: {
		create: op('customPolicy.create'),
		get: op('customPolicy.get'),
		list: op('customPolicy.list'),
		update: op('customPolicy.update'),
	},
	customerServiceMetric: {
		get: op('customerServiceMetric.get'),
	},
	destination: {
		create: op('destination.create'),
		delete: op('destination.delete'),
		get: op('destination.get'),
		list: op('destination.list'),
		update: op('destination.update'),
	},
	emailCampaign: {
		create: op('emailCampaign.create'),
		delete: op('emailCampaign.delete'),
		get: op('emailCampaign.get'),
		getAudiences: op('emailCampaign.getAudiences'),
		getEmailPreview: op('emailCampaign.getEmailPreview'),
		getEmailReport: op('emailCampaign.getEmailReport'),
		list: op('emailCampaign.list'),
		update: op('emailCampaign.update'),
	},
	fulfillmentPolicy: {
		create: op('fulfillmentPolicy.create'),
		delete: op('fulfillmentPolicy.delete'),
		get: op('fulfillmentPolicy.get'),
		getFulfillmentPolicyByName: op(
			'fulfillmentPolicy.getFulfillmentPolicyByName',
		),
		list: op('fulfillmentPolicy.list'),
		update: op('fulfillmentPolicy.update'),
	},
	inventoryItem: {
		create: op('inventoryItem.create'),
		createOrReplaceProductCompatibility: op(
			'inventoryItem.createOrReplaceProductCompatibility',
		),
		delete: op('inventoryItem.delete'),
		deleteProductCompatibility: op('inventoryItem.deleteProductCompatibility'),
		get: op('inventoryItem.get'),
		getProductCompatibility: op('inventoryItem.getProductCompatibility'),
		list: op('inventoryItem.list'),
	},
	inventoryItemGroup: {
		create: op('inventoryItemGroup.create'),
		delete: op('inventoryItemGroup.delete'),
		get: op('inventoryItemGroup.get'),
	},
	itemPriceMarkdown: {
		create: op('itemPriceMarkdown.create'),
		delete: op('itemPriceMarkdown.delete'),
		get: op('itemPriceMarkdown.get'),
		update: op('itemPriceMarkdown.update'),
	},
	itemPromotion: {
		create: op('itemPromotion.create'),
		delete: op('itemPromotion.delete'),
		get: op('itemPromotion.get'),
		update: op('itemPromotion.update'),
	},
	kyc: {
		get: op('kyc.get'),
	},
	listing: {
		createOrReplaceSkuLocationMapping: op(
			'listing.createOrReplaceSkuLocationMapping',
		),
		deleteSkuLocationMapping: op('listing.deleteSkuLocationMapping'),
		getSkuLocationMapping: op('listing.getSkuLocationMapping'),
	},
	location: {
		create: op('location.create'),
		delete: op('location.delete'),
		disableInventoryLocation: op('location.disableInventoryLocation'),
		enableInventoryLocation: op('location.enableInventoryLocation'),
		get: op('location.get'),
		list: op('location.list'),
		updateInventoryLocation: op('location.updateInventoryLocation'),
	},
	marketing: {
		getReportMetadataForReportType: op(
			'marketing.getReportMetadataForReportType',
		),
	},
	marketplace: {
		getAutomotivePartsCompatibilityPolicies: op(
			'marketplace.getAutomotivePartsCompatibilityPolicies',
		),
		getCategoryPolicies: op('marketplace.getCategoryPolicies'),
		getClassifiedAdPolicies: op('marketplace.getClassifiedAdPolicies'),
		getCurrencies: op('marketplace.getCurrencies'),
		getExtendedProducerResponsibilityPolicies: op(
			'marketplace.getExtendedProducerResponsibilityPolicies',
		),
		getHazardousMaterialsLabels: op('marketplace.getHazardousMaterialsLabels'),
		getItemConditionPolicies: op('marketplace.getItemConditionPolicies'),
		getListingStructurePolicies: op('marketplace.getListingStructurePolicies'),
		getListingTypePolicies: op('marketplace.getListingTypePolicies'),
		getMotorsListingPolicies: op('marketplace.getMotorsListingPolicies'),
		getNegotiatedPricePolicies: op('marketplace.getNegotiatedPricePolicies'),
		getProductSafetyLabels: op('marketplace.getProductSafetyLabels'),
		getRegulatoryPolicies: op('marketplace.getRegulatoryPolicies'),
		getReturnPolicies: op('marketplace.getReturnPolicies'),
		getShippingPolicies: op('marketplace.getShippingPolicies'),
		getSiteVisibilityPolicies: op('marketplace.getSiteVisibilityPolicies'),
	},
	negativeKeyword: {
		create: op('negativeKeyword.create'),
		get: op('negativeKeyword.get'),
		list: op('negativeKeyword.list'),
		update: op('negativeKeyword.update'),
	},
	notification: {
		getSubscription: op('notification.getSubscription'),
	},
	offer: {
		create: op('offer.create'),
		delete: op('offer.delete'),
		get: op('offer.get'),
		getListingFees: op('offer.getListingFees'),
		list: op('offer.list'),
		publishOffer: op('offer.publishOffer'),
		publishOfferByInventoryItemGroup: op(
			'offer.publishOfferByInventoryItemGroup',
		),
		update: op('offer.update'),
		withdrawOffer: op('offer.withdrawOffer'),
		withdrawOfferByInventoryItemGroup: op(
			'offer.withdrawOfferByInventoryItemGroup',
		),
	},
	orders: {
		createShippingFulfillment: op('orders.createShippingFulfillment'),
		get: op('orders.get'),
		getShippingFulfillment: op('orders.getShippingFulfillment'),
		getShippingFulfillments: op('orders.getShippingFulfillments'),
		issueRefund: op('orders.issueRefund'),
		list: op('orders.list'),
	},
	paymentDispute: {
		acceptPaymentDispute: op('paymentDispute.acceptPaymentDispute'),
		addEvidence: op('paymentDispute.addEvidence'),
		contestPaymentDispute: op('paymentDispute.contestPaymentDispute'),
		fetchEvidenceContent: op('paymentDispute.fetchEvidenceContent'),
		get: op('paymentDispute.get'),
		getActivities: op('paymentDispute.getActivities'),
		updateEvidence: op('paymentDispute.updateEvidence'),
		uploadEvidenceFile: op('paymentDispute.uploadEvidenceFile'),
	},
	paymentDisputeSummary: {
		list: op('paymentDisputeSummary.list'),
	},
	paymentPolicy: {
		create: op('paymentPolicy.create'),
		delete: op('paymentPolicy.delete'),
		get: op('paymentPolicy.get'),
		getPaymentPolicyByName: op('paymentPolicy.getPaymentPolicyByName'),
		list: op('paymentPolicy.list'),
		update: op('paymentPolicy.update'),
	},
	paymentsProgram: {
		get: op('paymentsProgram.get'),
		getPaymentsProgramOnboarding: op(
			'paymentsProgram.getPaymentsProgramOnboarding',
		),
	},
	privilege: {
		list: op('privilege.list'),
	},
	program: {
		getOptedInPrograms: op('program.getOptedInPrograms'),
		optInToProgram: op('program.optInToProgram'),
		optOutOfProgram: op('program.optOutOfProgram'),
	},
	promotion: {
		getListingSet: op('promotion.getListingSet'),
		list: op('promotion.list'),
		pausePromotion: op('promotion.pausePromotion'),
		resumePromotion: op('promotion.resumePromotion'),
	},
	promotionReport: {
		list: op('promotionReport.list'),
	},
	promotionSummaryReport: {
		get: op('promotionSummaryReport.get'),
	},
	rateTable: {
		list: op('rateTable.list'),
	},
	returnPolicy: {
		create: op('returnPolicy.create'),
		delete: op('returnPolicy.delete'),
		get: op('returnPolicy.get'),
		getReturnPolicyByName: op('returnPolicy.getReturnPolicyByName'),
		list: op('returnPolicy.list'),
		update: op('returnPolicy.update'),
	},
	salesTax: {
		create: op('salesTax.create'),
		delete: op('salesTax.delete'),
		get: op('salesTax.get'),
		list: op('salesTax.list'),
	},
	sellerStandardsProfile: {
		findSellerStandardsProfiles: op(
			'sellerStandardsProfile.findSellerStandardsProfiles',
		),
		get: op('sellerStandardsProfile.get'),
	},
	shipping: {
		getExcludeShippingLocations: op('shipping.getExcludeShippingLocations'),
		getHandlingTimes: op('shipping.getHandlingTimes'),
		getShippingCarriers: op('shipping.getShippingCarriers'),
		getShippingLocations: op('shipping.getShippingLocations'),
		getShippingServices: op('shipping.getShippingServices'),
	},
	subscription: {
		create: op('subscription.create'),
		createSubscriptionFilter: op('subscription.createSubscriptionFilter'),
		delete: op('subscription.delete'),
		deleteSubscriptionFilter: op('subscription.deleteSubscriptionFilter'),
		disableSubscription: op('subscription.disableSubscription'),
		enableSubscription: op('subscription.enableSubscription'),
		get: op('subscription.get'),
		getSubscriptionFilter: op('subscription.getSubscriptionFilter'),
		list: op('subscription.list'),
		testSubscription: op('subscription.testSubscription'),
		update: op('subscription.update'),
	},
	trafficReport: {
		get: op('trafficReport.get'),
	},
} as const;

export const ebayEndpointSchemas = {
	'adCampaign.bulkCreateAdsByInventoryReference': ebaySchemaEntry(
		'adCampaign.bulkCreateAdsByInventoryReference',
	),
	'adCampaign.bulkCreateAdsByListingId': ebaySchemaEntry(
		'adCampaign.bulkCreateAdsByListingId',
	),
	'adCampaign.bulkCreateKeyword': ebaySchemaEntry(
		'adCampaign.bulkCreateKeyword',
	),
	'adCampaign.bulkDeleteAdsByInventoryReference': ebaySchemaEntry(
		'adCampaign.bulkDeleteAdsByInventoryReference',
	),
	'adCampaign.bulkDeleteAdsByListingId': ebaySchemaEntry(
		'adCampaign.bulkDeleteAdsByListingId',
	),
	'adCampaign.bulkUpdateAdsBidByInventoryReference': ebaySchemaEntry(
		'adCampaign.bulkUpdateAdsBidByInventoryReference',
	),
	'adCampaign.bulkUpdateAdsBidByListingId': ebaySchemaEntry(
		'adCampaign.bulkUpdateAdsBidByListingId',
	),
	'adCampaign.bulkUpdateAdsStatus': ebaySchemaEntry(
		'adCampaign.bulkUpdateAdsStatus',
	),
	'adCampaign.bulkUpdateAdsStatusByListingId': ebaySchemaEntry(
		'adCampaign.bulkUpdateAdsStatusByListingId',
	),
	'adCampaign.bulkUpdateKeyword': ebaySchemaEntry(
		'adCampaign.bulkUpdateKeyword',
	),
	'adCampaign.cloneCampaign': ebaySchemaEntry('adCampaign.cloneCampaign'),
	'adCampaign.create': ebaySchemaEntry('adCampaign.create'),
	'adCampaign.createAdByListingId': ebaySchemaEntry(
		'adCampaign.createAdByListingId',
	),
	'adCampaign.createAdGroup': ebaySchemaEntry('adCampaign.createAdGroup'),
	'adCampaign.createAdsByInventoryReference': ebaySchemaEntry(
		'adCampaign.createAdsByInventoryReference',
	),
	'adCampaign.createKeyword': ebaySchemaEntry('adCampaign.createKeyword'),
	'adCampaign.delete': ebaySchemaEntry('adCampaign.delete'),
	'adCampaign.deleteAd': ebaySchemaEntry('adCampaign.deleteAd'),
	'adCampaign.deleteAdsByInventoryReference': ebaySchemaEntry(
		'adCampaign.deleteAdsByInventoryReference',
	),
	'adCampaign.endCampaign': ebaySchemaEntry('adCampaign.endCampaign'),
	'adCampaign.findCampaignByAdReference': ebaySchemaEntry(
		'adCampaign.findCampaignByAdReference',
	),
	'adCampaign.get': ebaySchemaEntry('adCampaign.get'),
	'adCampaign.getAd': ebaySchemaEntry('adCampaign.getAd'),
	'adCampaign.getAdGroup': ebaySchemaEntry('adCampaign.getAdGroup'),
	'adCampaign.getAdGroups': ebaySchemaEntry('adCampaign.getAdGroups'),
	'adCampaign.getAds': ebaySchemaEntry('adCampaign.getAds'),
	'adCampaign.getAdsByInventoryReference': ebaySchemaEntry(
		'adCampaign.getAdsByInventoryReference',
	),
	'adCampaign.getCampaignByName': ebaySchemaEntry(
		'adCampaign.getCampaignByName',
	),
	'adCampaign.getKeyword': ebaySchemaEntry('adCampaign.getKeyword'),
	'adCampaign.getKeywords': ebaySchemaEntry('adCampaign.getKeywords'),
	'adCampaign.list': ebaySchemaEntry('adCampaign.list'),
	'adCampaign.pauseCampaign': ebaySchemaEntry('adCampaign.pauseCampaign'),
	'adCampaign.resumeCampaign': ebaySchemaEntry('adCampaign.resumeCampaign'),
	'adCampaign.suggestBids': ebaySchemaEntry('adCampaign.suggestBids'),
	'adCampaign.suggestBudget': ebaySchemaEntry('adCampaign.suggestBudget'),
	'adCampaign.suggestItems': ebaySchemaEntry('adCampaign.suggestItems'),
	'adCampaign.suggestKeywords': ebaySchemaEntry('adCampaign.suggestKeywords'),
	'adCampaign.suggestMaxCpc': ebaySchemaEntry('adCampaign.suggestMaxCpc'),
	'adCampaign.updateAdGroup': ebaySchemaEntry('adCampaign.updateAdGroup'),
	'adCampaign.updateAdRateStrategy': ebaySchemaEntry(
		'adCampaign.updateAdRateStrategy',
	),
	'adCampaign.updateBid': ebaySchemaEntry('adCampaign.updateBid'),
	'adCampaign.updateBiddingStrategy': ebaySchemaEntry(
		'adCampaign.updateBiddingStrategy',
	),
	'adCampaign.updateCampaignBudget': ebaySchemaEntry(
		'adCampaign.updateCampaignBudget',
	),
	'adCampaign.updateCampaignIdentification': ebaySchemaEntry(
		'adCampaign.updateCampaignIdentification',
	),
	'adCampaign.updateKeyword': ebaySchemaEntry('adCampaign.updateKeyword'),
	'adReport.get': ebaySchemaEntry('adReport.get'),
	'adReportMetadata.get': ebaySchemaEntry('adReportMetadata.get'),
	'adReportTask.create': ebaySchemaEntry('adReportTask.create'),
	'adReportTask.delete': ebaySchemaEntry('adReportTask.delete'),
	'adReportTask.get': ebaySchemaEntry('adReportTask.get'),
	'adReportTask.list': ebaySchemaEntry('adReportTask.list'),
	'advertisingEligibility.get': ebaySchemaEntry('advertisingEligibility.get'),
	'bulkCreateNegativeKeyword.bulkCreateNegativeKeyword': ebaySchemaEntry(
		'bulkCreateNegativeKeyword.bulkCreateNegativeKeyword',
	),
	'bulkCreateOffer.bulkCreateOffer': ebaySchemaEntry(
		'bulkCreateOffer.bulkCreateOffer',
	),
	'bulkCreateOrReplaceInventoryItem.bulkCreateOrReplaceInventoryItem':
		ebaySchemaEntry(
			'bulkCreateOrReplaceInventoryItem.bulkCreateOrReplaceInventoryItem',
		),
	'bulkCreateOrReplaceSalesTax.bulkCreateOrReplaceSalesTax': ebaySchemaEntry(
		'bulkCreateOrReplaceSalesTax.bulkCreateOrReplaceSalesTax',
	),
	'bulkGetInventoryItem.bulkGetInventoryItem': ebaySchemaEntry(
		'bulkGetInventoryItem.bulkGetInventoryItem',
	),
	'bulkMigrateListing.bulkMigrateListing': ebaySchemaEntry(
		'bulkMigrateListing.bulkMigrateListing',
	),
	'bulkPublishOffer.bulkPublishOffer': ebaySchemaEntry(
		'bulkPublishOffer.bulkPublishOffer',
	),
	'bulkUpdateNegativeKeyword.bulkUpdateNegativeKeyword': ebaySchemaEntry(
		'bulkUpdateNegativeKeyword.bulkUpdateNegativeKeyword',
	),
	'bulkUpdatePriceQuantity.bulkUpdatePriceQuantity': ebaySchemaEntry(
		'bulkUpdatePriceQuantity.bulkUpdatePriceQuantity',
	),
	'compatibilities.getCompatibilitiesBySpecification': ebaySchemaEntry(
		'compatibilities.getCompatibilitiesBySpecification',
	),
	'compatibilities.getCompatibilityPropertyNames': ebaySchemaEntry(
		'compatibilities.getCompatibilityPropertyNames',
	),
	'compatibilities.getCompatibilityPropertyValues': ebaySchemaEntry(
		'compatibilities.getCompatibilityPropertyValues',
	),
	'compatibilities.getMultiCompatibilityPropertyValues': ebaySchemaEntry(
		'compatibilities.getMultiCompatibilityPropertyValues',
	),
	'compatibilities.getProductCompatibilities': ebaySchemaEntry(
		'compatibilities.getProductCompatibilities',
	),
	'config.get': ebaySchemaEntry('config.get'),
	'config.update': ebaySchemaEntry('config.update'),
	'country.getSalesTaxJurisdictions': ebaySchemaEntry(
		'country.getSalesTaxJurisdictions',
	),
	'customPolicy.create': ebaySchemaEntry('customPolicy.create'),
	'customPolicy.get': ebaySchemaEntry('customPolicy.get'),
	'customPolicy.list': ebaySchemaEntry('customPolicy.list'),
	'customPolicy.update': ebaySchemaEntry('customPolicy.update'),
	'customerServiceMetric.get': ebaySchemaEntry('customerServiceMetric.get'),
	'destination.create': ebaySchemaEntry('destination.create'),
	'destination.delete': ebaySchemaEntry('destination.delete'),
	'destination.get': ebaySchemaEntry('destination.get'),
	'destination.list': ebaySchemaEntry('destination.list'),
	'destination.update': ebaySchemaEntry('destination.update'),
	'emailCampaign.create': ebaySchemaEntry('emailCampaign.create'),
	'emailCampaign.delete': ebaySchemaEntry('emailCampaign.delete'),
	'emailCampaign.get': ebaySchemaEntry('emailCampaign.get'),
	'emailCampaign.getAudiences': ebaySchemaEntry('emailCampaign.getAudiences'),
	'emailCampaign.getEmailPreview': ebaySchemaEntry(
		'emailCampaign.getEmailPreview',
	),
	'emailCampaign.getEmailReport': ebaySchemaEntry(
		'emailCampaign.getEmailReport',
	),
	'emailCampaign.list': ebaySchemaEntry('emailCampaign.list'),
	'emailCampaign.update': ebaySchemaEntry('emailCampaign.update'),
	'fulfillmentPolicy.create': ebaySchemaEntry('fulfillmentPolicy.create'),
	'fulfillmentPolicy.delete': ebaySchemaEntry('fulfillmentPolicy.delete'),
	'fulfillmentPolicy.get': ebaySchemaEntry('fulfillmentPolicy.get'),
	'fulfillmentPolicy.getFulfillmentPolicyByName': ebaySchemaEntry(
		'fulfillmentPolicy.getFulfillmentPolicyByName',
	),
	'fulfillmentPolicy.list': ebaySchemaEntry('fulfillmentPolicy.list'),
	'fulfillmentPolicy.update': ebaySchemaEntry('fulfillmentPolicy.update'),
	'inventoryItem.create': ebaySchemaEntry('inventoryItem.create'),
	'inventoryItem.createOrReplaceProductCompatibility': ebaySchemaEntry(
		'inventoryItem.createOrReplaceProductCompatibility',
	),
	'inventoryItem.delete': ebaySchemaEntry('inventoryItem.delete'),
	'inventoryItem.deleteProductCompatibility': ebaySchemaEntry(
		'inventoryItem.deleteProductCompatibility',
	),
	'inventoryItem.get': ebaySchemaEntry('inventoryItem.get'),
	'inventoryItem.getProductCompatibility': ebaySchemaEntry(
		'inventoryItem.getProductCompatibility',
	),
	'inventoryItem.list': ebaySchemaEntry('inventoryItem.list'),
	'inventoryItemGroup.create': ebaySchemaEntry('inventoryItemGroup.create'),
	'inventoryItemGroup.delete': ebaySchemaEntry('inventoryItemGroup.delete'),
	'inventoryItemGroup.get': ebaySchemaEntry('inventoryItemGroup.get'),
	'itemPriceMarkdown.create': ebaySchemaEntry('itemPriceMarkdown.create'),
	'itemPriceMarkdown.delete': ebaySchemaEntry('itemPriceMarkdown.delete'),
	'itemPriceMarkdown.get': ebaySchemaEntry('itemPriceMarkdown.get'),
	'itemPriceMarkdown.update': ebaySchemaEntry('itemPriceMarkdown.update'),
	'itemPromotion.create': ebaySchemaEntry('itemPromotion.create'),
	'itemPromotion.delete': ebaySchemaEntry('itemPromotion.delete'),
	'itemPromotion.get': ebaySchemaEntry('itemPromotion.get'),
	'itemPromotion.update': ebaySchemaEntry('itemPromotion.update'),
	'kyc.get': ebaySchemaEntry('kyc.get'),
	'listing.createOrReplaceSkuLocationMapping': ebaySchemaEntry(
		'listing.createOrReplaceSkuLocationMapping',
	),
	'listing.deleteSkuLocationMapping': ebaySchemaEntry(
		'listing.deleteSkuLocationMapping',
	),
	'listing.getSkuLocationMapping': ebaySchemaEntry(
		'listing.getSkuLocationMapping',
	),
	'location.create': ebaySchemaEntry('location.create'),
	'location.delete': ebaySchemaEntry('location.delete'),
	'location.disableInventoryLocation': ebaySchemaEntry(
		'location.disableInventoryLocation',
	),
	'location.enableInventoryLocation': ebaySchemaEntry(
		'location.enableInventoryLocation',
	),
	'location.get': ebaySchemaEntry('location.get'),
	'location.list': ebaySchemaEntry('location.list'),
	'location.updateInventoryLocation': ebaySchemaEntry(
		'location.updateInventoryLocation',
	),
	'marketing.getReportMetadataForReportType': ebaySchemaEntry(
		'marketing.getReportMetadataForReportType',
	),
	'marketplace.getAutomotivePartsCompatibilityPolicies': ebaySchemaEntry(
		'marketplace.getAutomotivePartsCompatibilityPolicies',
	),
	'marketplace.getCategoryPolicies': ebaySchemaEntry(
		'marketplace.getCategoryPolicies',
	),
	'marketplace.getClassifiedAdPolicies': ebaySchemaEntry(
		'marketplace.getClassifiedAdPolicies',
	),
	'marketplace.getCurrencies': ebaySchemaEntry('marketplace.getCurrencies'),
	'marketplace.getExtendedProducerResponsibilityPolicies': ebaySchemaEntry(
		'marketplace.getExtendedProducerResponsibilityPolicies',
	),
	'marketplace.getHazardousMaterialsLabels': ebaySchemaEntry(
		'marketplace.getHazardousMaterialsLabels',
	),
	'marketplace.getItemConditionPolicies': ebaySchemaEntry(
		'marketplace.getItemConditionPolicies',
	),
	'marketplace.getListingStructurePolicies': ebaySchemaEntry(
		'marketplace.getListingStructurePolicies',
	),
	'marketplace.getListingTypePolicies': ebaySchemaEntry(
		'marketplace.getListingTypePolicies',
	),
	'marketplace.getMotorsListingPolicies': ebaySchemaEntry(
		'marketplace.getMotorsListingPolicies',
	),
	'marketplace.getNegotiatedPricePolicies': ebaySchemaEntry(
		'marketplace.getNegotiatedPricePolicies',
	),
	'marketplace.getProductSafetyLabels': ebaySchemaEntry(
		'marketplace.getProductSafetyLabels',
	),
	'marketplace.getRegulatoryPolicies': ebaySchemaEntry(
		'marketplace.getRegulatoryPolicies',
	),
	'marketplace.getReturnPolicies': ebaySchemaEntry(
		'marketplace.getReturnPolicies',
	),
	'marketplace.getShippingPolicies': ebaySchemaEntry(
		'marketplace.getShippingPolicies',
	),
	'marketplace.getSiteVisibilityPolicies': ebaySchemaEntry(
		'marketplace.getSiteVisibilityPolicies',
	),
	'negativeKeyword.create': ebaySchemaEntry('negativeKeyword.create'),
	'negativeKeyword.get': ebaySchemaEntry('negativeKeyword.get'),
	'negativeKeyword.list': ebaySchemaEntry('negativeKeyword.list'),
	'negativeKeyword.update': ebaySchemaEntry('negativeKeyword.update'),
	'notification.getSubscription': ebaySchemaEntry(
		'notification.getSubscription',
	),
	'offer.create': ebaySchemaEntry('offer.create'),
	'offer.delete': ebaySchemaEntry('offer.delete'),
	'offer.get': ebaySchemaEntry('offer.get'),
	'offer.getListingFees': ebaySchemaEntry('offer.getListingFees'),
	'offer.list': ebaySchemaEntry('offer.list'),
	'offer.publishOffer': ebaySchemaEntry('offer.publishOffer'),
	'offer.publishOfferByInventoryItemGroup': ebaySchemaEntry(
		'offer.publishOfferByInventoryItemGroup',
	),
	'offer.update': ebaySchemaEntry('offer.update'),
	'offer.withdrawOffer': ebaySchemaEntry('offer.withdrawOffer'),
	'offer.withdrawOfferByInventoryItemGroup': ebaySchemaEntry(
		'offer.withdrawOfferByInventoryItemGroup',
	),
	'orders.createShippingFulfillment': ebaySchemaEntry(
		'orders.createShippingFulfillment',
	),
	'orders.get': ebaySchemaEntry('orders.get'),
	'orders.getShippingFulfillment': ebaySchemaEntry(
		'orders.getShippingFulfillment',
	),
	'orders.getShippingFulfillments': ebaySchemaEntry(
		'orders.getShippingFulfillments',
	),
	'orders.issueRefund': ebaySchemaEntry('orders.issueRefund'),
	'orders.list': ebaySchemaEntry('orders.list'),
	'paymentDispute.acceptPaymentDispute': ebaySchemaEntry(
		'paymentDispute.acceptPaymentDispute',
	),
	'paymentDispute.addEvidence': ebaySchemaEntry('paymentDispute.addEvidence'),
	'paymentDispute.contestPaymentDispute': ebaySchemaEntry(
		'paymentDispute.contestPaymentDispute',
	),
	'paymentDispute.fetchEvidenceContent': ebaySchemaEntry(
		'paymentDispute.fetchEvidenceContent',
	),
	'paymentDispute.get': ebaySchemaEntry('paymentDispute.get'),
	'paymentDispute.getActivities': ebaySchemaEntry(
		'paymentDispute.getActivities',
	),
	'paymentDispute.updateEvidence': ebaySchemaEntry(
		'paymentDispute.updateEvidence',
	),
	'paymentDispute.uploadEvidenceFile': ebaySchemaEntry(
		'paymentDispute.uploadEvidenceFile',
	),
	'paymentDisputeSummary.list': ebaySchemaEntry('paymentDisputeSummary.list'),
	'paymentPolicy.create': ebaySchemaEntry('paymentPolicy.create'),
	'paymentPolicy.delete': ebaySchemaEntry('paymentPolicy.delete'),
	'paymentPolicy.get': ebaySchemaEntry('paymentPolicy.get'),
	'paymentPolicy.getPaymentPolicyByName': ebaySchemaEntry(
		'paymentPolicy.getPaymentPolicyByName',
	),
	'paymentPolicy.list': ebaySchemaEntry('paymentPolicy.list'),
	'paymentPolicy.update': ebaySchemaEntry('paymentPolicy.update'),
	'paymentsProgram.get': ebaySchemaEntry('paymentsProgram.get'),
	'paymentsProgram.getPaymentsProgramOnboarding': ebaySchemaEntry(
		'paymentsProgram.getPaymentsProgramOnboarding',
	),
	'privilege.list': ebaySchemaEntry('privilege.list'),
	'program.getOptedInPrograms': ebaySchemaEntry('program.getOptedInPrograms'),
	'program.optInToProgram': ebaySchemaEntry('program.optInToProgram'),
	'program.optOutOfProgram': ebaySchemaEntry('program.optOutOfProgram'),
	'promotion.getListingSet': ebaySchemaEntry('promotion.getListingSet'),
	'promotion.list': ebaySchemaEntry('promotion.list'),
	'promotion.pausePromotion': ebaySchemaEntry('promotion.pausePromotion'),
	'promotion.resumePromotion': ebaySchemaEntry('promotion.resumePromotion'),
	'promotionReport.list': ebaySchemaEntry('promotionReport.list'),
	'promotionSummaryReport.get': ebaySchemaEntry('promotionSummaryReport.get'),
	'rateTable.list': ebaySchemaEntry('rateTable.list'),
	'returnPolicy.create': ebaySchemaEntry('returnPolicy.create'),
	'returnPolicy.delete': ebaySchemaEntry('returnPolicy.delete'),
	'returnPolicy.get': ebaySchemaEntry('returnPolicy.get'),
	'returnPolicy.getReturnPolicyByName': ebaySchemaEntry(
		'returnPolicy.getReturnPolicyByName',
	),
	'returnPolicy.list': ebaySchemaEntry('returnPolicy.list'),
	'returnPolicy.update': ebaySchemaEntry('returnPolicy.update'),
	'salesTax.create': ebaySchemaEntry('salesTax.create'),
	'salesTax.delete': ebaySchemaEntry('salesTax.delete'),
	'salesTax.get': ebaySchemaEntry('salesTax.get'),
	'salesTax.list': ebaySchemaEntry('salesTax.list'),
	'sellerStandardsProfile.findSellerStandardsProfiles': ebaySchemaEntry(
		'sellerStandardsProfile.findSellerStandardsProfiles',
	),
	'sellerStandardsProfile.get': ebaySchemaEntry('sellerStandardsProfile.get'),
	'shipping.getExcludeShippingLocations': ebaySchemaEntry(
		'shipping.getExcludeShippingLocations',
	),
	'shipping.getHandlingTimes': ebaySchemaEntry('shipping.getHandlingTimes'),
	'shipping.getShippingCarriers': ebaySchemaEntry(
		'shipping.getShippingCarriers',
	),
	'shipping.getShippingLocations': ebaySchemaEntry(
		'shipping.getShippingLocations',
	),
	'shipping.getShippingServices': ebaySchemaEntry(
		'shipping.getShippingServices',
	),
	'subscription.create': ebaySchemaEntry('subscription.create'),
	'subscription.createSubscriptionFilter': ebaySchemaEntry(
		'subscription.createSubscriptionFilter',
	),
	'subscription.delete': ebaySchemaEntry('subscription.delete'),
	'subscription.deleteSubscriptionFilter': ebaySchemaEntry(
		'subscription.deleteSubscriptionFilter',
	),
	'subscription.disableSubscription': ebaySchemaEntry(
		'subscription.disableSubscription',
	),
	'subscription.enableSubscription': ebaySchemaEntry(
		'subscription.enableSubscription',
	),
	'subscription.get': ebaySchemaEntry('subscription.get'),
	'subscription.getSubscriptionFilter': ebaySchemaEntry(
		'subscription.getSubscriptionFilter',
	),
	'subscription.list': ebaySchemaEntry('subscription.list'),
	'subscription.testSubscription': ebaySchemaEntry(
		'subscription.testSubscription',
	),
	'subscription.update': ebaySchemaEntry('subscription.update'),
	'trafficReport.get': ebaySchemaEntry('trafficReport.get'),
} satisfies RequiredPluginEndpointSchemas<typeof ebayEndpointsNested>;

export const ebayEndpointMeta = {
	'adCampaign.bulkCreateAdsByInventoryReference': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.bulkCreateAdsByInventoryReference. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_create_ads_by_inventory_reference.',
	},
	'adCampaign.bulkCreateAdsByListingId': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.bulkCreateAdsByListingId. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_create_ads_by_listing_id.',
	},
	'adCampaign.bulkCreateKeyword': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.bulkCreateKeyword. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_create_keyword.',
	},
	'adCampaign.bulkDeleteAdsByInventoryReference': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.bulkDeleteAdsByInventoryReference. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_delete_ads_by_inventory_reference.',
	},
	'adCampaign.bulkDeleteAdsByListingId': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.bulkDeleteAdsByListingId. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_delete_ads_by_listing_id.',
	},
	'adCampaign.bulkUpdateAdsBidByInventoryReference': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.bulkUpdateAdsBidByInventoryReference. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_update_ads_bid_by_inventory_reference.',
	},
	'adCampaign.bulkUpdateAdsBidByListingId': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.bulkUpdateAdsBidByListingId. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_update_ads_bid_by_listing_id.',
	},
	'adCampaign.bulkUpdateAdsStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.bulkUpdateAdsStatus. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_update_ads_status.',
	},
	'adCampaign.bulkUpdateAdsStatusByListingId': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.bulkUpdateAdsStatusByListingId. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_update_ads_status_by_listing_id.',
	},
	'adCampaign.bulkUpdateKeyword': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.bulkUpdateKeyword. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/bulk_update_keyword.',
	},
	'adCampaign.cloneCampaign': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.cloneCampaign. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/clone.',
	},
	'adCampaign.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'adCampaign.create. eBay POST /sell/marketing/v1/ad_campaign.',
	},
	'adCampaign.createAdByListingId': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.createAdByListingId. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/ad.',
	},
	'adCampaign.createAdGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.createAdGroup. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/ad_group.',
	},
	'adCampaign.createAdsByInventoryReference': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.createAdsByInventoryReference. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/create_ads_by_inventory_reference.',
	},
	'adCampaign.createKeyword': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.createKeyword. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/keyword.',
	},
	'adCampaign.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.delete. eBay DELETE /sell/marketing/v1/ad_campaign/{campaign_id}.',
	},
	'adCampaign.deleteAd': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.deleteAd. eBay DELETE /sell/marketing/v1/ad_campaign/{campaign_id}/ad/{ad_id}.',
	},
	'adCampaign.deleteAdsByInventoryReference': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.deleteAdsByInventoryReference. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/delete_ads_by_inventory_reference.',
	},
	'adCampaign.endCampaign': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.endCampaign. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/end.',
	},
	'adCampaign.findCampaignByAdReference': {
		riskLevel: 'read',
		description:
			'adCampaign.findCampaignByAdReference. eBay GET /sell/marketing/v1/ad_campaign/find_campaign_by_ad_reference.',
	},
	'adCampaign.get': {
		riskLevel: 'read',
		description:
			'adCampaign.get. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}.',
	},
	'adCampaign.getAd': {
		riskLevel: 'read',
		description:
			'adCampaign.getAd. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}/ad/{ad_id}.',
	},
	'adCampaign.getAdGroup': {
		riskLevel: 'read',
		description:
			'adCampaign.getAdGroup. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}/ad_group/{ad_group_id}.',
	},
	'adCampaign.getAdGroups': {
		riskLevel: 'read',
		description:
			'adCampaign.getAdGroups. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}/ad_group.',
	},
	'adCampaign.getAds': {
		riskLevel: 'read',
		description:
			'adCampaign.getAds. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}/ad.',
	},
	'adCampaign.getAdsByInventoryReference': {
		riskLevel: 'read',
		description:
			'adCampaign.getAdsByInventoryReference. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}/get_ads_by_inventory_reference.',
	},
	'adCampaign.getCampaignByName': {
		riskLevel: 'read',
		description:
			'adCampaign.getCampaignByName. eBay GET /sell/marketing/v1/ad_campaign/get_campaign_by_name.',
	},
	'adCampaign.getKeyword': {
		riskLevel: 'read',
		description:
			'adCampaign.getKeyword. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}/keyword/{keyword_id}.',
	},
	'adCampaign.getKeywords': {
		riskLevel: 'read',
		description:
			'adCampaign.getKeywords. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}/keyword.',
	},
	'adCampaign.list': {
		riskLevel: 'read',
		description: 'adCampaign.list. eBay GET /sell/marketing/v1/ad_campaign.',
	},
	'adCampaign.pauseCampaign': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.pauseCampaign. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/pause.',
	},
	'adCampaign.resumeCampaign': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.resumeCampaign. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/resume.',
	},
	'adCampaign.suggestBids': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.suggestBids. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/ad_group/{ad_group_id}/suggest_bids.',
	},
	'adCampaign.suggestBudget': {
		riskLevel: 'read',
		description:
			'adCampaign.suggestBudget. eBay GET /sell/marketing/v1/ad_campaign/suggest_budget.',
	},
	'adCampaign.suggestItems': {
		riskLevel: 'read',
		description:
			'adCampaign.suggestItems. eBay GET /sell/marketing/v1/ad_campaign/{campaign_id}/suggest_items.',
	},
	'adCampaign.suggestKeywords': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.suggestKeywords. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/ad_group/{ad_group_id}/suggest_keywords.',
	},
	'adCampaign.suggestMaxCpc': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.suggestMaxCpc. eBay POST /sell/marketing/v1/ad_campaign/suggest_max_cpc.',
	},
	'adCampaign.updateAdGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.updateAdGroup. eBay PUT /sell/marketing/v1/ad_campaign/{campaign_id}/ad_group/{ad_group_id}.',
	},
	'adCampaign.updateAdRateStrategy': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.updateAdRateStrategy. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/update_ad_rate_strategy.',
	},
	'adCampaign.updateBid': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.updateBid. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/ad/{ad_id}/update_bid.',
	},
	'adCampaign.updateBiddingStrategy': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.updateBiddingStrategy. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/update_bidding_strategy.',
	},
	'adCampaign.updateCampaignBudget': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.updateCampaignBudget. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/update_campaign_budget.',
	},
	'adCampaign.updateCampaignIdentification': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.updateCampaignIdentification. eBay POST /sell/marketing/v1/ad_campaign/{campaign_id}/update_campaign_identification.',
	},
	'adCampaign.updateKeyword': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adCampaign.updateKeyword. eBay PUT /sell/marketing/v1/ad_campaign/{campaign_id}/keyword/{keyword_id}.',
	},
	'adReport.get': {
		riskLevel: 'read',
		description:
			'adReport.get. eBay GET /sell/marketing/v1/ad_report/{report_id}.',
	},
	'adReportMetadata.get': {
		riskLevel: 'read',
		description:
			'adReportMetadata.get. eBay GET /sell/marketing/v1/ad_report_metadata.',
	},
	'adReportTask.create': {
		riskLevel: 'write',
		description:
			'adReportTask.create. eBay POST /sell/marketing/v1/ad_report_task.',
	},
	'adReportTask.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'adReportTask.delete. eBay DELETE /sell/marketing/v1/ad_report_task/{report_task_id}.',
	},
	'adReportTask.get': {
		riskLevel: 'read',
		description:
			'adReportTask.get. eBay GET /sell/marketing/v1/ad_report_task/{report_task_id}.',
	},
	'adReportTask.list': {
		riskLevel: 'read',
		description:
			'adReportTask.list. eBay GET /sell/marketing/v1/ad_report_task.',
	},
	'advertisingEligibility.get': {
		riskLevel: 'read',
		description:
			'advertisingEligibility.get. eBay GET /sell/account/v1/advertising_eligibility.',
	},
	'bulkCreateNegativeKeyword.bulkCreateNegativeKeyword': {
		riskLevel: 'write',
		description:
			'bulkCreateNegativeKeyword.bulkCreateNegativeKeyword. eBay POST /sell/marketing/v1/bulk_create_negative_keyword.',
	},
	'bulkCreateOffer.bulkCreateOffer': {
		riskLevel: 'write',
		description:
			'bulkCreateOffer.bulkCreateOffer. eBay POST /sell/inventory/v1/bulk_create_offer.',
	},
	'bulkCreateOrReplaceInventoryItem.bulkCreateOrReplaceInventoryItem': {
		riskLevel: 'write',
		description:
			'bulkCreateOrReplaceInventoryItem.bulkCreateOrReplaceInventoryItem. eBay POST /sell/inventory/v1/bulk_create_or_replace_inventory_item.',
	},
	'bulkCreateOrReplaceSalesTax.bulkCreateOrReplaceSalesTax': {
		riskLevel: 'write',
		description:
			'bulkCreateOrReplaceSalesTax.bulkCreateOrReplaceSalesTax. eBay POST /sell/account/v1/bulk_create_or_replace_sales_tax.',
	},
	'bulkGetInventoryItem.bulkGetInventoryItem': {
		riskLevel: 'write',
		description:
			'bulkGetInventoryItem.bulkGetInventoryItem. eBay POST /sell/inventory/v1/bulk_get_inventory_item.',
	},
	'bulkMigrateListing.bulkMigrateListing': {
		riskLevel: 'write',
		description:
			'bulkMigrateListing.bulkMigrateListing. eBay POST /sell/inventory/v1/bulk_migrate_listing.',
	},
	'bulkPublishOffer.bulkPublishOffer': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'bulkPublishOffer.bulkPublishOffer. eBay POST /sell/inventory/v1/bulk_publish_offer.',
	},
	'bulkUpdateNegativeKeyword.bulkUpdateNegativeKeyword': {
		riskLevel: 'write',
		description:
			'bulkUpdateNegativeKeyword.bulkUpdateNegativeKeyword. eBay POST /sell/marketing/v1/bulk_update_negative_keyword.',
	},
	'bulkUpdatePriceQuantity.bulkUpdatePriceQuantity': {
		riskLevel: 'write',
		description:
			'bulkUpdatePriceQuantity.bulkUpdatePriceQuantity. eBay POST /sell/inventory/v1/bulk_update_price_quantity.',
	},
	'compatibilities.getCompatibilitiesBySpecification': {
		riskLevel: 'write',
		description:
			'compatibilities.getCompatibilitiesBySpecification. eBay POST /sell/metadata/v1/compatibilities/get_compatibilities_by_specification.',
	},
	'compatibilities.getCompatibilityPropertyNames': {
		riskLevel: 'write',
		description:
			'compatibilities.getCompatibilityPropertyNames. eBay POST /sell/metadata/v1/compatibilities/get_compatibility_property_names.',
	},
	'compatibilities.getCompatibilityPropertyValues': {
		riskLevel: 'write',
		description:
			'compatibilities.getCompatibilityPropertyValues. eBay POST /sell/metadata/v1/compatibilities/get_compatibility_property_values.',
	},
	'compatibilities.getMultiCompatibilityPropertyValues': {
		riskLevel: 'write',
		description:
			'compatibilities.getMultiCompatibilityPropertyValues. eBay POST /sell/metadata/v1/compatibilities/get_multi_compatibility_property_values.',
	},
	'compatibilities.getProductCompatibilities': {
		riskLevel: 'write',
		description:
			'compatibilities.getProductCompatibilities. eBay POST /sell/metadata/v1/compatibilities/get_product_compatibilities.',
	},
	'config.get': {
		riskLevel: 'read',
		description: 'config.get. eBay GET /commerce/notification/v1/config.',
	},
	'config.update': {
		riskLevel: 'write',
		description: 'config.update. eBay PUT /commerce/notification/v1/config.',
	},
	'country.getSalesTaxJurisdictions': {
		riskLevel: 'read',
		description:
			'country.getSalesTaxJurisdictions. eBay GET /sell/metadata/v1/country/{countryCode}/sales_tax_jurisdiction.',
	},
	'customPolicy.create': {
		riskLevel: 'write',
		description:
			'customPolicy.create. eBay POST /sell/account/v1/custom_policy/.',
	},
	'customPolicy.get': {
		riskLevel: 'read',
		description:
			'customPolicy.get. eBay GET /sell/account/v1/custom_policy/{custom_policy_id}.',
	},
	'customPolicy.list': {
		riskLevel: 'read',
		description: 'customPolicy.list. eBay GET /sell/account/v1/custom_policy/.',
	},
	'customPolicy.update': {
		riskLevel: 'write',
		description:
			'customPolicy.update. eBay PUT /sell/account/v1/custom_policy/{custom_policy_id}.',
	},
	'customerServiceMetric.get': {
		riskLevel: 'read',
		description:
			'customerServiceMetric.get. eBay GET /sell/analytics/v1/customer_service_metric/{customer_service_metric_type}/{evaluation_type}.',
	},
	'destination.create': {
		riskLevel: 'write',
		description:
			'destination.create. eBay POST /commerce/notification/v1/destination.',
	},
	'destination.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'destination.delete. eBay DELETE /commerce/notification/v1/destination/{destination_id}.',
	},
	'destination.get': {
		riskLevel: 'read',
		description:
			'destination.get. eBay GET /commerce/notification/v1/destination/{destination_id}.',
	},
	'destination.list': {
		riskLevel: 'read',
		description:
			'destination.list. eBay GET /commerce/notification/v1/destination.',
	},
	'destination.update': {
		riskLevel: 'write',
		description:
			'destination.update. eBay PUT /commerce/notification/v1/destination/{destination_id}.',
	},
	'emailCampaign.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'emailCampaign.create. eBay POST /sell/marketing/v1/email_campaign.',
	},
	'emailCampaign.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'emailCampaign.delete. eBay DELETE /sell/marketing/v1/email_campaign/{email_campaign_id}.',
	},
	'emailCampaign.get': {
		riskLevel: 'read',
		description:
			'emailCampaign.get. eBay GET /sell/marketing/v1/email_campaign/{email_campaign_id}.',
	},
	'emailCampaign.getAudiences': {
		riskLevel: 'read',
		description:
			'emailCampaign.getAudiences. eBay GET /sell/marketing/v1/email_campaign/audience.',
	},
	'emailCampaign.getEmailPreview': {
		riskLevel: 'read',
		description:
			'emailCampaign.getEmailPreview. eBay GET /sell/marketing/v1/email_campaign/{email_campaign_id}/email_preview.',
	},
	'emailCampaign.getEmailReport': {
		riskLevel: 'read',
		description:
			'emailCampaign.getEmailReport. eBay GET /sell/marketing/v1/email_campaign/report.',
	},
	'emailCampaign.list': {
		riskLevel: 'read',
		description:
			'emailCampaign.list. eBay GET /sell/marketing/v1/email_campaign.',
	},
	'emailCampaign.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'emailCampaign.update. eBay PUT /sell/marketing/v1/email_campaign/{email_campaign_id}.',
	},
	'fulfillmentPolicy.create': {
		riskLevel: 'write',
		description:
			'fulfillmentPolicy.create. eBay POST /sell/account/v1/fulfillment_policy/.',
	},
	'fulfillmentPolicy.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'fulfillmentPolicy.delete. eBay DELETE /sell/account/v1/fulfillment_policy/{fulfillmentPolicyId}.',
	},
	'fulfillmentPolicy.get': {
		riskLevel: 'read',
		description:
			'fulfillmentPolicy.get. eBay GET /sell/account/v1/fulfillment_policy/{fulfillmentPolicyId}.',
	},
	'fulfillmentPolicy.getFulfillmentPolicyByName': {
		riskLevel: 'read',
		description:
			'fulfillmentPolicy.getFulfillmentPolicyByName. eBay GET /sell/account/v1/fulfillment_policy/get_by_policy_name.',
	},
	'fulfillmentPolicy.list': {
		riskLevel: 'read',
		description:
			'fulfillmentPolicy.list. eBay GET /sell/account/v1/fulfillment_policy.',
	},
	'fulfillmentPolicy.update': {
		riskLevel: 'write',
		description:
			'fulfillmentPolicy.update. eBay PUT /sell/account/v1/fulfillment_policy/{fulfillmentPolicyId}.',
	},
	'inventoryItem.create': {
		riskLevel: 'write',
		description:
			'inventoryItem.create. eBay PUT /sell/inventory/v1/inventory_item/{sku}.',
	},
	'inventoryItem.createOrReplaceProductCompatibility': {
		riskLevel: 'write',
		description:
			'inventoryItem.createOrReplaceProductCompatibility. eBay PUT /sell/inventory/v1/inventory_item/{sku}/product_compatibility.',
	},
	'inventoryItem.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'inventoryItem.delete. eBay DELETE /sell/inventory/v1/inventory_item/{sku}.',
	},
	'inventoryItem.deleteProductCompatibility': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'inventoryItem.deleteProductCompatibility. eBay DELETE /sell/inventory/v1/inventory_item/{sku}/product_compatibility.',
	},
	'inventoryItem.get': {
		riskLevel: 'read',
		description:
			'inventoryItem.get. eBay GET /sell/inventory/v1/inventory_item/{sku}.',
	},
	'inventoryItem.getProductCompatibility': {
		riskLevel: 'read',
		description:
			'inventoryItem.getProductCompatibility. eBay GET /sell/inventory/v1/inventory_item/{sku}/product_compatibility.',
	},
	'inventoryItem.list': {
		riskLevel: 'read',
		description:
			'inventoryItem.list. eBay GET /sell/inventory/v1/inventory_item.',
	},
	'inventoryItemGroup.create': {
		riskLevel: 'write',
		description:
			'inventoryItemGroup.create. eBay PUT /sell/inventory/v1/inventory_item_group/{inventoryItemGroupKey}.',
	},
	'inventoryItemGroup.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'inventoryItemGroup.delete. eBay DELETE /sell/inventory/v1/inventory_item_group/{inventoryItemGroupKey}.',
	},
	'inventoryItemGroup.get': {
		riskLevel: 'read',
		description:
			'inventoryItemGroup.get. eBay GET /sell/inventory/v1/inventory_item_group/{inventoryItemGroupKey}.',
	},
	'itemPriceMarkdown.create': {
		riskLevel: 'write',
		description:
			'itemPriceMarkdown.create. eBay POST /sell/marketing/v1/item_price_markdown.',
	},
	'itemPriceMarkdown.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'itemPriceMarkdown.delete. eBay DELETE /sell/marketing/v1/item_price_markdown/{promotion_id}.',
	},
	'itemPriceMarkdown.get': {
		riskLevel: 'read',
		description:
			'itemPriceMarkdown.get. eBay GET /sell/marketing/v1/item_price_markdown/{promotion_id}.',
	},
	'itemPriceMarkdown.update': {
		riskLevel: 'write',
		description:
			'itemPriceMarkdown.update. eBay PUT /sell/marketing/v1/item_price_markdown/{promotion_id}.',
	},
	'itemPromotion.create': {
		riskLevel: 'write',
		description:
			'itemPromotion.create. eBay POST /sell/marketing/v1/item_promotion.',
	},
	'itemPromotion.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'itemPromotion.delete. eBay DELETE /sell/marketing/v1/item_promotion/{promotion_id}.',
	},
	'itemPromotion.get': {
		riskLevel: 'read',
		description:
			'itemPromotion.get. eBay GET /sell/marketing/v1/item_promotion/{promotion_id}.',
	},
	'itemPromotion.update': {
		riskLevel: 'write',
		description:
			'itemPromotion.update. eBay PUT /sell/marketing/v1/item_promotion/{promotion_id}.',
	},
	'kyc.get': {
		riskLevel: 'read',
		description: 'kyc.get. eBay GET /sell/account/v1/kyc.',
	},
	'listing.createOrReplaceSkuLocationMapping': {
		riskLevel: 'write',
		description:
			'listing.createOrReplaceSkuLocationMapping. eBay PUT /sell/inventory/v1/listing/{listingId}/sku/{sku}/locations.',
	},
	'listing.deleteSkuLocationMapping': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'listing.deleteSkuLocationMapping. eBay DELETE /sell/inventory/v1/listing/{listingId}/sku/{sku}/locations.',
	},
	'listing.getSkuLocationMapping': {
		riskLevel: 'read',
		description:
			'listing.getSkuLocationMapping. eBay GET /sell/inventory/v1/listing/{listingId}/sku/{sku}/locations.',
	},
	'location.create': {
		riskLevel: 'write',
		description:
			'location.create. eBay POST /sell/inventory/v1/location/{merchantLocationKey}.',
	},
	'location.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'location.delete. eBay DELETE /sell/inventory/v1/location/{merchantLocationKey}.',
	},
	'location.disableInventoryLocation': {
		riskLevel: 'write',
		description:
			'location.disableInventoryLocation. eBay POST /sell/inventory/v1/location/{merchantLocationKey}/disable.',
	},
	'location.enableInventoryLocation': {
		riskLevel: 'write',
		description:
			'location.enableInventoryLocation. eBay POST /sell/inventory/v1/location/{merchantLocationKey}/enable.',
	},
	'location.get': {
		riskLevel: 'read',
		description:
			'location.get. eBay GET /sell/inventory/v1/location/{merchantLocationKey}.',
	},
	'location.list': {
		riskLevel: 'read',
		description: 'location.list. eBay GET /sell/inventory/v1/location.',
	},
	'location.updateInventoryLocation': {
		riskLevel: 'write',
		description:
			'location.updateInventoryLocation. eBay POST /sell/inventory/v1/location/{merchantLocationKey}/update_location_details.',
	},
	'marketing.getReportMetadataForReportType': {
		riskLevel: 'read',
		description:
			'marketing.getReportMetadataForReportType. eBay GET /sell/marketing/v1/ad_report_metadata/{report_type}.',
	},
	'marketplace.getAutomotivePartsCompatibilityPolicies': {
		riskLevel: 'read',
		description:
			'marketplace.getAutomotivePartsCompatibilityPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_automotive_parts_compatibility_policies.',
	},
	'marketplace.getCategoryPolicies': {
		riskLevel: 'read',
		description:
			'marketplace.getCategoryPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_category_policies.',
	},
	'marketplace.getClassifiedAdPolicies': {
		riskLevel: 'read',
		description:
			'marketplace.getClassifiedAdPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_classified_ad_policies.',
	},
	'marketplace.getCurrencies': {
		riskLevel: 'read',
		description:
			'marketplace.getCurrencies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_currencies.',
	},
	'marketplace.getExtendedProducerResponsibilityPolicies': {
		riskLevel: 'read',
		description:
			'marketplace.getExtendedProducerResponsibilityPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_extended_producer_responsibility_policies.',
	},
	'marketplace.getHazardousMaterialsLabels': {
		riskLevel: 'read',
		description:
			'marketplace.getHazardousMaterialsLabels. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_hazardous_materials_labels.',
	},
	'marketplace.getItemConditionPolicies': {
		riskLevel: 'read',
		description:
			'marketplace.getItemConditionPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_item_condition_policies.',
	},
	'marketplace.getListingStructurePolicies': {
		riskLevel: 'read',
		description:
			'marketplace.getListingStructurePolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_listing_structure_policies.',
	},
	'marketplace.getListingTypePolicies': {
		riskLevel: 'read',
		description:
			'marketplace.getListingTypePolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_listing_type_policies.',
	},
	'marketplace.getMotorsListingPolicies': {
		riskLevel: 'read',
		description:
			'marketplace.getMotorsListingPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_motors_listing_policies.',
	},
	'marketplace.getNegotiatedPricePolicies': {
		riskLevel: 'read',
		description:
			'marketplace.getNegotiatedPricePolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_negotiated_price_policies.',
	},
	'marketplace.getProductSafetyLabels': {
		riskLevel: 'read',
		description:
			'marketplace.getProductSafetyLabels. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_product_safety_labels.',
	},
	'marketplace.getRegulatoryPolicies': {
		riskLevel: 'read',
		description:
			'marketplace.getRegulatoryPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_regulatory_policies.',
	},
	'marketplace.getReturnPolicies': {
		riskLevel: 'read',
		description:
			'marketplace.getReturnPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_return_policies.',
	},
	'marketplace.getShippingPolicies': {
		riskLevel: 'read',
		description:
			'marketplace.getShippingPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_shipping_policies.',
	},
	'marketplace.getSiteVisibilityPolicies': {
		riskLevel: 'read',
		description:
			'marketplace.getSiteVisibilityPolicies. eBay GET /sell/metadata/v1/marketplace/{marketplace_id}/get_site_visibility_policies.',
	},
	'negativeKeyword.create': {
		riskLevel: 'write',
		description:
			'negativeKeyword.create. eBay POST /sell/marketing/v1/negative_keyword.',
	},
	'negativeKeyword.get': {
		riskLevel: 'read',
		description:
			'negativeKeyword.get. eBay GET /sell/marketing/v1/negative_keyword/{negative_keyword_id}.',
	},
	'negativeKeyword.list': {
		riskLevel: 'read',
		description:
			'negativeKeyword.list. eBay GET /sell/marketing/v1/negative_keyword.',
	},
	'negativeKeyword.update': {
		riskLevel: 'write',
		description:
			'negativeKeyword.update. eBay PUT /sell/marketing/v1/negative_keyword/{negative_keyword_id}.',
	},
	'notification.getSubscription': {
		riskLevel: 'read',
		description:
			'notification.getSubscription. eBay GET /commerce/notification/v1/subscription/{subscription_id}.',
	},
	'offer.create': {
		riskLevel: 'write',
		description: 'offer.create. eBay POST /sell/inventory/v1/offer.',
	},
	'offer.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'offer.delete. eBay DELETE /sell/inventory/v1/offer/{offerId}.',
	},
	'offer.get': {
		riskLevel: 'read',
		description: 'offer.get. eBay GET /sell/inventory/v1/offer/{offerId}.',
	},
	'offer.getListingFees': {
		riskLevel: 'write',
		description:
			'offer.getListingFees. eBay POST /sell/inventory/v1/offer/get_listing_fees.',
	},
	'offer.list': {
		riskLevel: 'read',
		description: 'offer.list. eBay GET /sell/inventory/v1/offer.',
	},
	'offer.publishOffer': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'offer.publishOffer. eBay POST /sell/inventory/v1/offer/{offerId}/publish.',
	},
	'offer.publishOfferByInventoryItemGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'offer.publishOfferByInventoryItemGroup. eBay POST /sell/inventory/v1/offer/publish_by_inventory_item_group.',
	},
	'offer.update': {
		riskLevel: 'write',
		description: 'offer.update. eBay PUT /sell/inventory/v1/offer/{offerId}.',
	},
	'offer.withdrawOffer': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'offer.withdrawOffer. eBay POST /sell/inventory/v1/offer/{offerId}/withdraw.',
	},
	'offer.withdrawOfferByInventoryItemGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'offer.withdrawOfferByInventoryItemGroup. eBay POST /sell/inventory/v1/offer/withdraw_by_inventory_item_group.',
	},
	'orders.createShippingFulfillment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'orders.createShippingFulfillment. eBay POST /sell/fulfillment/v1/order/{orderId}/shipping_fulfillment.',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'orders.get. eBay GET /sell/fulfillment/v1/order/{orderId}.',
	},
	'orders.getShippingFulfillment': {
		riskLevel: 'read',
		description:
			'orders.getShippingFulfillment. eBay GET /sell/fulfillment/v1/order/{orderId}/shipping_fulfillment/{fulfillmentId}.',
	},
	'orders.getShippingFulfillments': {
		riskLevel: 'read',
		description:
			'orders.getShippingFulfillments. eBay GET /sell/fulfillment/v1/order/{orderId}/shipping_fulfillment.',
	},
	'orders.issueRefund': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Issue Refund. eBay POST /sell/fulfillment/v1/order/{order_id}/issue_refund.',
	},
	'orders.list': {
		riskLevel: 'read',
		description: 'orders.list. eBay GET /sell/fulfillment/v1/order.',
	},
	'paymentDispute.acceptPaymentDispute': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Accept Payment Dispute. eBay POST /sell/fulfillment/v1/payment_dispute/{payment_dispute_id}/accept.',
	},
	'paymentDispute.addEvidence': {
		riskLevel: 'write',
		description:
			'Add an Evidence File. eBay POST /sell/fulfillment/v1/payment_dispute/{payment_dispute_id}/add_evidence.',
	},
	'paymentDispute.contestPaymentDispute': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Contest Payment Dispute. eBay POST /sell/fulfillment/v1/payment_dispute/{payment_dispute_id}/contest.',
	},
	'paymentDispute.fetchEvidenceContent': {
		riskLevel: 'read',
		description:
			'Get Payment Dispute Evidence File. eBay GET /sell/fulfillment/v1/payment_dispute/{payment_dispute_id}/fetch_evidence_content.',
	},
	'paymentDispute.get': {
		riskLevel: 'read',
		description:
			'Get Payment Dispute Details. eBay GET /sell/fulfillment/v1/payment_dispute/{payment_dispute_id}.',
	},
	'paymentDispute.getActivities': {
		riskLevel: 'read',
		description:
			'Get Payment Dispute Activity. eBay GET /sell/fulfillment/v1/payment_dispute/{payment_dispute_id}/activity.',
	},
	'paymentDispute.updateEvidence': {
		riskLevel: 'write',
		description:
			'Update evidence. eBay POST /sell/fulfillment/v1/payment_dispute/{payment_dispute_id}/update_evidence.',
	},
	'paymentDispute.uploadEvidenceFile': {
		riskLevel: 'write',
		description:
			'Upload an Evidence File. eBay POST /sell/fulfillment/v1/payment_dispute/{payment_dispute_id}/upload_evidence_file.',
	},
	'paymentDisputeSummary.list': {
		riskLevel: 'read',
		description:
			'Search Payment Dispute by Filters. eBay GET /sell/fulfillment/v1/payment_dispute_summary.',
	},
	'paymentPolicy.create': {
		riskLevel: 'write',
		description:
			'paymentPolicy.create. eBay POST /sell/account/v1/payment_policy.',
	},
	'paymentPolicy.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'paymentPolicy.delete. eBay DELETE /sell/account/v1/payment_policy/{payment_policy_id}.',
	},
	'paymentPolicy.get': {
		riskLevel: 'read',
		description:
			'paymentPolicy.get. eBay GET /sell/account/v1/payment_policy/{payment_policy_id}.',
	},
	'paymentPolicy.getPaymentPolicyByName': {
		riskLevel: 'read',
		description:
			'paymentPolicy.getPaymentPolicyByName. eBay GET /sell/account/v1/payment_policy/get_by_policy_name.',
	},
	'paymentPolicy.list': {
		riskLevel: 'read',
		description:
			'paymentPolicy.list. eBay GET /sell/account/v1/payment_policy.',
	},
	'paymentPolicy.update': {
		riskLevel: 'write',
		description:
			'paymentPolicy.update. eBay PUT /sell/account/v1/payment_policy/{payment_policy_id}.',
	},
	'paymentsProgram.get': {
		riskLevel: 'read',
		description:
			'paymentsProgram.get. eBay GET /sell/account/v1/payments_program/{marketplace_id}/{payments_program_type}.',
	},
	'paymentsProgram.getPaymentsProgramOnboarding': {
		riskLevel: 'read',
		description:
			'paymentsProgram.getPaymentsProgramOnboarding. eBay GET /sell/account/v1/payments_program/{marketplace_id}/{payments_program_type}/onboarding.',
	},
	'privilege.list': {
		riskLevel: 'read',
		description: 'privilege.list. eBay GET /sell/account/v1/privilege.',
	},
	'program.getOptedInPrograms': {
		riskLevel: 'read',
		description:
			'program.getOptedInPrograms. eBay GET /sell/account/v1/program/get_opted_in_programs.',
	},
	'program.optInToProgram': {
		riskLevel: 'write',
		description:
			'program.optInToProgram. eBay POST /sell/account/v1/program/opt_in.',
	},
	'program.optOutOfProgram': {
		riskLevel: 'write',
		description:
			'program.optOutOfProgram. eBay POST /sell/account/v1/program/opt_out.',
	},
	'promotion.getListingSet': {
		riskLevel: 'read',
		description:
			'promotion.getListingSet. eBay GET /sell/marketing/v1/promotion/{promotion_id}/get_listing_set.',
	},
	'promotion.list': {
		riskLevel: 'read',
		description: 'promotion.list. eBay GET /sell/marketing/v1/promotion.',
	},
	'promotion.pausePromotion': {
		riskLevel: 'write',
		description:
			'promotion.pausePromotion. eBay POST /sell/marketing/v1/promotion/{promotion_id}/pause.',
	},
	'promotion.resumePromotion': {
		riskLevel: 'write',
		description:
			'promotion.resumePromotion. eBay POST /sell/marketing/v1/promotion/{promotion_id}/resume.',
	},
	'promotionReport.list': {
		riskLevel: 'read',
		description:
			'promotionReport.list. eBay GET /sell/marketing/v1/promotion_report.',
	},
	'promotionSummaryReport.get': {
		riskLevel: 'read',
		description:
			'promotionSummaryReport.get. eBay GET /sell/marketing/v1/promotion_summary_report.',
	},
	'rateTable.list': {
		riskLevel: 'read',
		description: 'rateTable.list. eBay GET /sell/account/v1/rate_table.',
	},
	'returnPolicy.create': {
		riskLevel: 'write',
		description:
			'returnPolicy.create. eBay POST /sell/account/v1/return_policy.',
	},
	'returnPolicy.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'returnPolicy.delete. eBay DELETE /sell/account/v1/return_policy/{return_policy_id}.',
	},
	'returnPolicy.get': {
		riskLevel: 'read',
		description:
			'returnPolicy.get. eBay GET /sell/account/v1/return_policy/{return_policy_id}.',
	},
	'returnPolicy.getReturnPolicyByName': {
		riskLevel: 'read',
		description:
			'returnPolicy.getReturnPolicyByName. eBay GET /sell/account/v1/return_policy/get_by_policy_name.',
	},
	'returnPolicy.list': {
		riskLevel: 'read',
		description: 'returnPolicy.list. eBay GET /sell/account/v1/return_policy.',
	},
	'returnPolicy.update': {
		riskLevel: 'write',
		description:
			'returnPolicy.update. eBay PUT /sell/account/v1/return_policy/{return_policy_id}.',
	},
	'salesTax.create': {
		riskLevel: 'write',
		description:
			'salesTax.create. eBay PUT /sell/account/v1/sales_tax/{countryCode}/{jurisdictionId}.',
	},
	'salesTax.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'salesTax.delete. eBay DELETE /sell/account/v1/sales_tax/{countryCode}/{jurisdictionId}.',
	},
	'salesTax.get': {
		riskLevel: 'read',
		description:
			'salesTax.get. eBay GET /sell/account/v1/sales_tax/{countryCode}/{jurisdictionId}.',
	},
	'salesTax.list': {
		riskLevel: 'read',
		description: 'salesTax.list. eBay GET /sell/account/v1/sales_tax.',
	},
	'sellerStandardsProfile.findSellerStandardsProfiles': {
		riskLevel: 'read',
		description:
			'sellerStandardsProfile.findSellerStandardsProfiles. eBay GET /sell/analytics/v1/seller_standards_profile.',
	},
	'sellerStandardsProfile.get': {
		riskLevel: 'read',
		description:
			'sellerStandardsProfile.get. eBay GET /sell/analytics/v1/seller_standards_profile/{program}/{cycle}.',
	},
	'shipping.getExcludeShippingLocations': {
		riskLevel: 'read',
		description:
			'shipping.getExcludeShippingLocations. eBay GET /sell/metadata/v1/shipping/marketplace/{marketplace_id}/get_exclude_shipping_locations.',
	},
	'shipping.getHandlingTimes': {
		riskLevel: 'read',
		description:
			'shipping.getHandlingTimes. eBay GET /sell/metadata/v1/shipping/marketplace/{marketplace_id}/get_handling_times.',
	},
	'shipping.getShippingCarriers': {
		riskLevel: 'read',
		description:
			'shipping.getShippingCarriers. eBay GET /sell/metadata/v1/shipping/marketplace/{marketplace_id}/get_shipping_carriers.',
	},
	'shipping.getShippingLocations': {
		riskLevel: 'read',
		description:
			'shipping.getShippingLocations. eBay GET /sell/metadata/v1/shipping/marketplace/{marketplace_id}/get_shipping_locations.',
	},
	'shipping.getShippingServices': {
		riskLevel: 'read',
		description:
			'shipping.getShippingServices. eBay GET /sell/metadata/v1/shipping/marketplace/{marketplace_id}/get_shipping_services.',
	},
	'subscription.create': {
		riskLevel: 'write',
		description:
			'subscription.create. eBay POST /commerce/notification/v1/subscription.',
	},
	'subscription.createSubscriptionFilter': {
		riskLevel: 'write',
		description:
			'subscription.createSubscriptionFilter. eBay POST /commerce/notification/v1/subscription/{subscription_id}/filter.',
	},
	'subscription.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'subscription.delete. eBay DELETE /commerce/notification/v1/subscription/{subscription_id}.',
	},
	'subscription.deleteSubscriptionFilter': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'subscription.deleteSubscriptionFilter. eBay DELETE /commerce/notification/v1/subscription/{subscription_id}/filter/{filter_id}.',
	},
	'subscription.disableSubscription': {
		riskLevel: 'write',
		description:
			'subscription.disableSubscription. eBay POST /commerce/notification/v1/subscription/{subscription_id}/disable.',
	},
	'subscription.enableSubscription': {
		riskLevel: 'write',
		description:
			'subscription.enableSubscription. eBay POST /commerce/notification/v1/subscription/{subscription_id}/enable.',
	},
	'subscription.get': {
		riskLevel: 'read',
		description: 'subscription.get. eBay GET /sell/account/v1/subscription.',
	},
	'subscription.getSubscriptionFilter': {
		riskLevel: 'read',
		description:
			'subscription.getSubscriptionFilter. eBay GET /commerce/notification/v1/subscription/{subscription_id}/filter/{filter_id}.',
	},
	'subscription.list': {
		riskLevel: 'read',
		description:
			'subscription.list. eBay GET /commerce/notification/v1/subscription.',
	},
	'subscription.testSubscription': {
		riskLevel: 'write',
		description:
			'subscription.testSubscription. eBay POST /commerce/notification/v1/subscription/{subscription_id}/test.',
	},
	'subscription.update': {
		riskLevel: 'write',
		description:
			'subscription.update. eBay PUT /commerce/notification/v1/subscription/{subscription_id}.',
	},
	'trafficReport.get': {
		riskLevel: 'read',
		description:
			'trafficReport.get. eBay GET /sell/analytics/v1/traffic_report.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof ebayEndpointsNested>;
