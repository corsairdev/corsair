// Generated with endpoints/operation-types.ts from Shopline's OpenAPI spec:
// one entry per operation in shopline-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { shoplineSchemaEntry } from './openapi-schema';
import { createShoplineOperation as op } from './operations';

export const shoplineEndpointsNested = {
	abandonedCheckouts: {
		archiveAndUnarchiveAbandonedCheckouts: op(
			'abandonedCheckouts.archiveAndUnarchiveAbandonedCheckouts',
		),
		getAbandonedCheckouts: op('abandonedCheckouts.getAbandonedCheckouts'),
		retrievesACountOfCheckouts: op(
			'abandonedCheckouts.retrievesACountOfCheckouts',
		),
	},
	access: {
		deleteAnAccessToken: op('access.deleteAnAccessToken'),
	},
	asset: {
		batchCreateModifyAssetContent: op('asset.batchCreateModifyAssetContent'),
		createOrUpdateAThemeFile: op('asset.createOrUpdateAThemeFile'),
		deleteThemeAsset: op('asset.deleteThemeAsset'),
		getAllFilesForATheme: op('asset.getAllFilesForATheme'),
		getDetailsForAThemeFile: op('asset.getDetailsForAThemeFile'),
	},
	blogCollection: {
		createABlogCollection: op('blogCollection.createABlogCollection'),
		deleteBlogCollection: op('blogCollection.deleteBlogCollection'),
		queryBlogCollectionList: op('blogCollection.queryBlogCollectionList'),
		queryBlogCollectionQuantity: op(
			'blogCollection.queryBlogCollectionQuantity',
		),
		querySingleBlogCollection: op('blogCollection.querySingleBlogCollection'),
		updateBlogCollection: op('blogCollection.updateBlogCollection'),
	},
	blogPost: {
		createBlogArticlesForTheCollection: op(
			'blogPost.createBlogArticlesForTheCollection',
		),
		deleteBlogPost: op('blogPost.deleteBlogPost'),
		queryBlogPost: op('blogPost.queryBlogPost'),
		queryBlogPostDetails: op('blogPost.queryBlogPostDetails'),
		queryBlogPostList: op('blogPost.queryBlogPostList'),
		queryListOfAllArticlesAuthors: op('blogPost.queryListOfAllArticlesAuthors'),
		updateBlogPost: op('blogPost.updateBlogPost'),
	},
	bulkOperations: {
		cancelABulkTask: op('bulkOperations.cancelABulkTask'),
		createABulkMutationTask: op('bulkOperations.createABulkMutationTask'),
		createABulkQueryTask: op('bulkOperations.createABulkQueryTask'),
		getAValidBulkTask: op('bulkOperations.getAValidBulkTask'),
	},
	catalogs: {
		addCatalogProducts: op('catalogs.addCatalogProducts'),
		addCompanyLocations: op('catalogs.addCompanyLocations'),
		createACompanyLocationCatalog: op('catalogs.createACompanyLocationCatalog'),
		deleteCatalog: op('catalogs.deleteCatalog'),
		getCatalogLocations: op('catalogs.getCatalogLocations'),
		getCatalogLocationsRecommended: op(
			'catalogs.getCatalogLocationsRecommended',
		),
		getCatalogProducts: op('catalogs.getCatalogProducts'),
		removeCatalogProducts: op('catalogs.removeCatalogProducts'),
		removeCompanyLocations: op('catalogs.removeCompanyLocations'),
		retrieveACompanyLocationCatalog: op(
			'catalogs.retrieveACompanyLocationCatalog',
		),
		retrieveAListOfCompanyLocationCatalogs: op(
			'catalogs.retrieveAListOfCompanyLocationCatalogs',
		),
		separatePricingForCatalogVariants: op(
			'catalogs.separatePricingForCatalogVariants',
		),
		specifyVariantForPricingRules: op('catalogs.specifyVariantForPricingRules'),
		updateACompanyLocationCatalog: op('catalogs.updateACompanyLocationCatalog'),
	},
	collectionRelationship: {
		addProductsToAManualCollection: op(
			'collectionRelationship.addProductsToAManualCollection',
		),
		createAProductCollectionRelationship: op(
			'collectionRelationship.createAProductCollectionRelationship',
		),
		deleteAProductCollectionRelationship: op(
			'collectionRelationship.deleteAProductCollectionRelationship',
		),
		getAProductCollectionRelationship: op(
			'collectionRelationship.getAProductCollectionRelationship',
		),
		getProductCollectionRelationships: op(
			'collectionRelationship.getProductCollectionRelationships',
		),
		getTheCountOfProductCollectionRelationships: op(
			'collectionRelationship.getTheCountOfProductCollectionRelationships',
		),
		removeProductsFromAManualCollection: op(
			'collectionRelationship.removeProductsFromAManualCollection',
		),
	},
	collections: {
		createManualCollection: op('collections.createManualCollection'),
		createSmartCollection: op('collections.createSmartCollection'),
		deleteIntelligentCollection: op('collections.deleteIntelligentCollection'),
		deleteManualCollection: op('collections.deleteManualCollection'),
		getIntelligentCollections: op('collections.getIntelligentCollections'),
		getManualCollections: op('collections.getManualCollections'),
		getProductsInACollection: op('collections.getProductsInACollection'),
		getTheCountOfIntelligentCollections: op(
			'collections.getTheCountOfIntelligentCollections',
		),
		getTheCountOfManualCollections: op(
			'collections.getTheCountOfManualCollections',
		),
		queryCollectionInformationById: op(
			'collections.queryCollectionInformationById',
		),
		queryIntelligentCollectionAttributesById: op(
			'collections.queryIntelligentCollectionAttributesById',
		),
		queryManualCollectionAttributesById: op(
			'collections.queryManualCollectionAttributesById',
		),
		updateManualCollection: op('collections.updateManualCollection'),
		updateProductSortingInSmartCollections: op(
			'collections.updateProductSortingInSmartCollections',
		),
		updateSmartCollection: op('collections.updateSmartCollection'),
	},
	comments: {
		approveTheComment: op('comments.approveTheComment'),
		byReviewingIdQueryComments: op('comments.byReviewingIdQueryComments'),
		commentForRecoveryDelete: op('comments.commentForRecoveryDelete'),
		createAComment: op('comments.createAComment'),
		deleteAComment: op('comments.deleteAComment'),
		labeledCommentsAsNonSpam: op('comments.labeledCommentsAsNonSpam'),
		labeledCommentsAsSpam: op('comments.labeledCommentsAsSpam'),
		numberOfGetTheComments: op('comments.numberOfGetTheComments'),
		queryListOfComments: op('comments.queryListOfComments'),
		updateComments: op('comments.updateComments'),
	},
	customerAddresses: {
		addAddress20: op('customerAddresses.addAddress20'),
		batchAddress: op('customerAddresses.batchAddress'),
		batchQueryCustomerAddress20: op(
			'customerAddresses.batchQueryCustomerAddress20',
		),
		deleteCustomerAddress20: op('customerAddresses.deleteCustomerAddress20'),
		queryCustomerAddressDetails20: op(
			'customerAddresses.queryCustomerAddressDetails20',
		),
		setDefaultAddress20: op('customerAddresses.setDefaultAddress20'),
		updateAddress20: op('customerAddresses.updateAddress20'),
	},
	customerGrouping: {
		createCustomerGrouping: op('customerGrouping.createCustomerGrouping'),
		deleteCustomerGrouping: op('customerGrouping.deleteCustomerGrouping'),
		getCustomerGroupingInBulk: op('customerGrouping.getCustomerGroupingInBulk'),
		queryAllCustomersInGroups: op('customerGrouping.queryAllCustomersInGroups'),
		queryStoreGrouping: op('customerGrouping.queryStoreGrouping'),
		specifyCustomerGroupingQuery: op(
			'customerGrouping.specifyCustomerGroupingQuery',
		),
		updateCustomerGrouping: op('customerGrouping.updateCustomerGrouping'),
	},
	customers: {
		activateTheCustomer: op('customers.activateTheCustomer'),
		addACustomerToTheBlacklist: op('customers.addACustomerToTheBlacklist'),
		batchQueryUserSubscriptionInformation: op(
			'customers.batchQueryUserSubscriptionInformation',
		),
		checkCustomerInformationViaEmail: op(
			'customers.checkCustomerInformationViaEmail',
		),
		create: op('customers.create'),
		customerNumberQuery: op('customers.customerNumberQuery'),
		delete: op('customers.delete'),
		deleteSpecifyCustomerTag: op('customers.deleteSpecifyCustomerTag'),
		get: op('customers.get'),
		list: op('customers.list'),
		querySpecifyCustomerOrder: op('customers.querySpecifyCustomerOrder'),
		removeACustomerFromTheBlacklist: op(
			'customers.removeACustomerFromTheBlacklist',
		),
		search: op('customers.search'),
		sendActivationMail: op('customers.sendActivationMail'),
		update: op('customers.update'),
	},
	discountCode: {
		basedOnMissionIdQueryPromoCodeInformation: op(
			'discountCode.basedOnMissionIdQueryPromoCodeInformation',
		),
		createDiscountCode: op('discountCode.createDiscountCode'),
		createPromoCodeCreatedTasks: op('discountCode.createPromoCodeCreatedTasks'),
		deleteDiscountCode: op('discountCode.deleteDiscountCode'),
		getADiscountCodeById: op('discountCode.getADiscountCodeById'),
		getADiscountCodeByItsCode: op('discountCode.getADiscountCodeByItsCode'),
		getDiscountCodes: op('discountCode.getDiscountCodes'),
		queryBulkCreatedDiscountCodeList: op(
			'discountCode.queryBulkCreatedDiscountCodeList',
		),
		queryDiscountCodeByDiscountRulesId: op(
			'discountCode.queryDiscountCodeByDiscountRulesId',
		),
		queryStoreSTotalNumberOfDiscountCode: op(
			'discountCode.queryStoreSTotalNumberOfDiscountCode',
		),
		updateDiscountCode: op('discountCode.updateDiscountCode'),
	},
	draftOrder: {
		completeDraftOrder: op('draftOrder.completeDraftOrder'),
		createADraftOrder: op('draftOrder.createADraftOrder'),
		deleteDraftOrder: op('draftOrder.deleteDraftOrder'),
		draftOrderQuantityQuery: op('draftOrder.draftOrderQuantityQuery'),
		editDraftOrder: op('draftOrder.editDraftOrder'),
		queryDraftOrder: op('draftOrder.queryDraftOrder'),
		sendADraftOrderInvoiceEmail: op('draftOrder.sendADraftOrderInvoiceEmail'),
	},
	editOrderCombinationInterface: {
		addACustomProduct: op('editOrderCombinationInterface.addACustomProduct'),
		addItemsInOrder: op('editOrderCombinationInterface.addItemsInOrder'),
		addProductDiscount: op('editOrderCombinationInterface.addProductDiscount'),
		deleteProductDiscount: op(
			'editOrderCombinationInterface.deleteProductDiscount',
		),
		setItemQuantity: op('editOrderCombinationInterface.setItemQuantity'),
		startEditing: op('editOrderCombinationInterface.startEditing'),
		submitEditResults: op('editOrderCombinationInterface.submitEditResults'),
	},
	files: {
		createAFile: op('files.createAFile'),
		deleteAFile: op('files.deleteAFile'),
		deleteTempStorageFiles: op('files.deleteTempStorageFiles'),
		getAFile: op('files.getAFile'),
		getFiles: op('files.getFiles'),
		initiateAFileStagedUpload: op('files.initiateAFileStagedUpload'),
		updateAFile: op('files.updateAFile'),
	},
	flashSales: {
		createAFlashSaleActivity: op('flashSales.createAFlashSaleActivity'),
		deleteAFlashSaleActivity: op('flashSales.deleteAFlashSaleActivity'),
		getAFlashSaleActivityDetail: op('flashSales.getAFlashSaleActivityDetail'),
		getAsynchronousTaskFailureRecords: op(
			'flashSales.getAsynchronousTaskFailureRecords',
		),
		getFlashSaleActivities: op('flashSales.getFlashSaleActivities'),
		getFlashSaleActivitySkUs: op('flashSales.getFlashSaleActivitySkUs'),
		getFlashSaleSkuUpdateTaskResult: op(
			'flashSales.getFlashSaleSkuUpdateTaskResult',
		),
		updateAFlashSaleActivity: op('flashSales.updateAFlashSaleActivity'),
		updateFlashSaleActivitySkUs: op('flashSales.updateFlashSaleActivitySkUs'),
	},
	fulfillmentService: {
		createFulfillmentLocation: op(
			'fulfillmentService.createFulfillmentLocation',
		),
		createFulfillmentService: op('fulfillmentService.createFulfillmentService'),
		deleteFulfillmentService: op('fulfillmentService.deleteFulfillmentService'),
		fulfillmentServiceDetails: op(
			'fulfillmentService.fulfillmentServiceDetails',
		),
		fulfillmentServiceList: op('fulfillmentService.fulfillmentServiceList'),
		modifyFulfillmentService: op('fulfillmentService.modifyFulfillmentService'),
	},
	fulfillments: {
		batchShippingPlan: op('fulfillments.batchShippingPlan'),
		cancelFulfillment: op('fulfillments.cancelFulfillment'),
		cancelShipping: op('fulfillments.cancelShipping'),
		createAFulfillmentBasedOnAnOrder: op(
			'fulfillments.createAFulfillmentBasedOnAnOrder',
		),
		createANewCarrierService: op('fulfillments.createANewCarrierService'),
		createAnFulfillmentForTheFulfillmentOrderSingleOrBatch: op(
			'fulfillments.createAnFulfillmentForTheFulfillmentOrderSingleOrBatch',
		),
		createFulfillmentShippingLogisticsEvent: op(
			'fulfillments.createFulfillmentShippingLogisticsEvent',
		),
		createShippingZones: op('fulfillments.createShippingZones'),
		deleteFulfillmentDeliveryLogisticsEvent: op(
			'fulfillments.deleteFulfillmentDeliveryLogisticsEvent',
		),
		fulfillmentAppAcceptsCancellationRequestForShipment: op(
			'fulfillments.fulfillmentAppAcceptsCancellationRequestForShipment',
		),
		fulfillmentAppAcceptsRequestToShip: op(
			'fulfillments.fulfillmentAppAcceptsRequestToShip',
		),
		fulfillmentAppRejectsShipmentCancellationRequest: op(
			'fulfillments.fulfillmentAppRejectsShipmentCancellationRequest',
		),
		fulfillmentAppRejectsShipmentRequest: op(
			'fulfillments.fulfillmentAppRejectsShipmentRequest',
		),
		fulfillmentAppRequestsShipmentCancellation: op(
			'fulfillments.fulfillmentAppRequestsShipmentCancellation',
		),
		fulfillmentOrderListQuery: op('fulfillments.fulfillmentOrderListQuery'),
		fulfillmentOrderReleaseOnholdStatus: op(
			'fulfillments.fulfillmentOrderReleaseOnholdStatus',
		),
		getAllFulfillmentOrders: op('fulfillments.getAllFulfillmentOrders'),
		getAllFulfillmentsForTheFulfillmentOrder: op(
			'fulfillments.getAllFulfillmentsForTheFulfillmentOrder',
		),
		getSpecifyFulfillmentOrder: op('fulfillments.getSpecifyFulfillmentOrder'),
		getSpecifyFulfillmentUnderFulfillmentOrder: op(
			'fulfillments.getSpecifyFulfillmentUnderFulfillmentOrder',
		),
		modifyAnExistingCarrierService: op(
			'fulfillments.modifyAnExistingCarrierService',
		),
		performanceAppointmentMarkerOnhold: op(
			'fulfillments.performanceAppointmentMarkerOnhold',
		),
		queryAllFulfillmentsForAnOrder: op(
			'fulfillments.queryAllFulfillmentsForAnOrder',
		),
		queryAllLocalShippingInformation: op(
			'fulfillments.queryAllLocalShippingInformation',
		),
		queryAllPickupInformation: op('fulfillments.queryAllPickupInformation'),
		queryFulfillmentAndDeliveryLogisticsEvents: op(
			'fulfillments.queryFulfillmentAndDeliveryLogisticsEvents',
		),
		queryInventoryAddress: op('fulfillments.queryInventoryAddress'),
		queryNumberOfFulfillment: op('fulfillments.queryNumberOfFulfillment'),
		reBookTheDateOfTheSale: op('fulfillments.reBookTheDateOfTheSale'),
		receiveAListOfAllCarrierServices: op(
			'fulfillments.receiveAListOfAllCarrierServices',
		),
		receiveASingleCarrierService: op(
			'fulfillments.receiveASingleCarrierService',
		),
		removeAnExistingCarrierService: op(
			'fulfillments.removeAnExistingCarrierService',
		),
		setUpAFulfillmentOrderDeadline: op(
			'fulfillments.setUpAFulfillmentOrderDeadline',
		),
		shipAccordingToFulfillmentOrderRequest: op(
			'fulfillments.shipAccordingToFulfillmentOrderRequest',
		),
		updateInventoryLocationForFulfillmentOrder: op(
			'fulfillments.updateInventoryLocationForFulfillmentOrder',
		),
		updateTrackingInformation: op('fulfillments.updateTrackingInformation'),
		updateTrackingNumber: op('fulfillments.updateTrackingNumber'),
	},
	giftCards: {
		createGiftCards: op('giftCards.createGiftCards'),
		disableGiftCard: op('giftCards.disableGiftCard'),
		getGiftCardOperationRecords: op('giftCards.getGiftCardOperationRecords'),
		getGiftCards: op('giftCards.getGiftCards'),
		queryNumberOfGiftCards: op('giftCards.queryNumberOfGiftCards'),
		querySingleGiftCard: op('giftCards.querySingleGiftCard'),
		sendGiftCardNotificationToPurchaser: op(
			'giftCards.sendGiftCardNotificationToPurchaser',
		),
		sendGiftCardNotificationToRecipient: op(
			'giftCards.sendGiftCardNotificationToRecipient',
		),
		updateGiftCard: op('giftCards.updateGiftCard'),
	},
	inventory: {
		adjust: op('inventory.adjust'),
		basedOnIdQueryLocation: op('inventory.basedOnIdQueryLocation'),
		disconnectAnInventoryItemFromALocation: op(
			'inventory.disconnectAnInventoryItemFromALocation',
		),
		getAnInventoryItem: op('inventory.getAnInventoryItem'),
		getInventoryItems: op('inventory.getInventoryItems'),
		getInventoryQuantities: op('inventory.getInventoryQuantities'),
		getLocations: op('inventory.getLocations'),
		linkAnInventoryItemToALocation: op(
			'inventory.linkAnInventoryItemToALocation',
		),
		setItemInventory: op('inventory.setItemInventory'),
		statisticsNumberOfLocations: op('inventory.statisticsNumberOfLocations'),
		updateAnInventoryItem: op('inventory.updateAnInventoryItem'),
	},
	inventoryLocation: {
		changeTheDefaultInventoryLocation: op(
			'inventoryLocation.changeTheDefaultInventoryLocation',
		),
		createLocation: op('inventoryLocation.createLocation'),
		deleteAnInventoryLocation: op(
			'inventoryLocation.deleteAnInventoryLocation',
		),
		disableAnInventoryLocation: op(
			'inventoryLocation.disableAnInventoryLocation',
		),
		enableAnInventoryLocation: op(
			'inventoryLocation.enableAnInventoryLocation',
		),
		getOneOrMoreInventoryLocations: op(
			'inventoryLocation.getOneOrMoreInventoryLocations',
		),
		updateInventoryLocation: op('inventoryLocation.updateInventoryLocation'),
	},
	localizations: {
		addStoreLanguages: op('localizations.addStoreLanguages'),
		deleteStoreLanguages: op('localizations.deleteStoreLanguages'),
		deleteStoreTranslations: op('localizations.deleteStoreTranslations'),
		getStoreLanguages: op('localizations.getStoreLanguages'),
		getStoreTranslationData: op('localizations.getStoreTranslationData'),
		queryStoreSAvailableLanguages: op(
			'localizations.queryStoreSAvailableLanguages',
		),
		queryStoreTranslationDataInBulk: op(
			'localizations.queryStoreTranslationDataInBulk',
		),
		updateStoreTranslationData: op('localizations.updateStoreTranslationData'),
	},
	mainStationPromotionalActivity: {
		queryAutomaticDiscountActivity: op(
			'mainStationPromotionalActivity.queryAutomaticDiscountActivity',
		),
		queryDiscountCode: op('mainStationPromotionalActivity.queryDiscountCode'),
	},
	marketingAutomation: {
		processStatisticsSynchronization: op(
			'marketingAutomation.processStatisticsSynchronization',
		),
	},
	marketingEvents: {
		createCampaignSummaryData: op('marketingEvents.createCampaignSummaryData'),
		createMarketingEvents: op('marketingEvents.createMarketingEvents'),
		createMarketingExpansion: op('marketingEvents.createMarketingExpansion'),
		deleteMarketingEvents: op('marketingEvents.deleteMarketingEvents'),
		massSyncMarketingEventStatistics: op(
			'marketingEvents.massSyncMarketingEventStatistics',
		),
		queryIndividualMarketingEvents: op(
			'marketingEvents.queryIndividualMarketingEvents',
		),
		queryMarketingEventsList: op('marketingEvents.queryMarketingEventsList'),
		queryNumberOfMarketingEvents: op(
			'marketingEvents.queryNumberOfMarketingEvents',
		),
		updateMarketingEvents: op('marketingEvents.updateMarketingEvents'),
		updateMarketingExpansion: op('marketingEvents.updateMarketingExpansion'),
	},
	markets: {
		addProductsToTheMarket: op('markets.addProductsToTheMarket'),
		getMarketLocationInventoryConfiguration: op(
			'markets.getMarketLocationInventoryConfiguration',
		),
		getMarketsPublishedProducts: op('markets.getMarketsPublishedProducts'),
		marketCurrencyUpdate: op('markets.marketCurrencyUpdate'),
		queryMarketList: op('markets.queryMarketList'),
		queryTheMarketPriceOfTheVariant: op(
			'markets.queryTheMarketPriceOfTheVariant',
		),
		queryTheMarketPriceRangesOfTheProduct: op(
			'markets.queryTheMarketPriceRangesOfTheProduct',
		),
		queryTheMarketPublishedOfTheProduct: op(
			'markets.queryTheMarketPublishedOfTheProduct',
		),
		removeMarketProducts: op('markets.removeMarketProducts'),
		returnsAMarketResourceById: op('markets.returnsAMarketResourceById'),
		updateMarketLocationInventoryConfiguration: op(
			'markets.updateMarketLocationInventoryConfiguration',
		),
	},
	metafieldDefinition: {
		createAMetafieldDefinition: op(
			'metafieldDefinition.createAMetafieldDefinition',
		),
		deleteAMetafieldDefinition: op(
			'metafieldDefinition.deleteAMetafieldDefinition',
		),
		getAMetafieldDefinition: op('metafieldDefinition.getAMetafieldDefinition'),
		getMetafieldDefinitions: op('metafieldDefinition.getMetafieldDefinitions'),
		updateAMetafieldDefinition: op(
			'metafieldDefinition.updateAMetafieldDefinition',
		),
	},
	metafields: {
		createAMetafieldForAResource: op('metafields.createAMetafieldForAResource'),
		createAMetafieldForTheStore: op('metafields.createAMetafieldForTheStore'),
		deleteAMetafield: op('metafields.deleteAMetafield'),
		deleteAStoreMetafield: op('metafields.deleteAStoreMetafield'),
		getAMetafieldForAResource: op('metafields.getAMetafieldForAResource'),
		getAStoreMetafield: op('metafields.getAStoreMetafield'),
		getMetafieldsForAResource: op('metafields.getMetafieldsForAResource'),
		getStoreMetafields: op('metafields.getStoreMetafields'),
		getTheMetafieldCountForAResource: op(
			'metafields.getTheMetafieldCountForAResource',
		),
		getTheStoreMetafieldCount: op('metafields.getTheStoreMetafieldCount'),
		operateMetafieldsInBulk: op('metafields.operateMetafieldsInBulk'),
		updateAMetafieldForAResource: op('metafields.updateAMetafieldForAResource'),
		updateAStoreMetafield: op('metafields.updateAStoreMetafield'),
	},
	metaobject: {
		createAMetaobject: op('metaobject.createAMetaobject'),
		deleteAMetaobject: op('metaobject.deleteAMetaobject'),
		getAMetaobject: op('metaobject.getAMetaobject'),
		getMetaobjects: op('metaobject.getMetaobjects'),
		updateAMetaobject: op('metaobject.updateAMetaobject'),
	},
	metaobjectDefinition: {
		createMetaobjectDefinition: op(
			'metaobjectDefinition.createMetaobjectDefinition',
		),
		deleteAMetaobjectDefinition: op(
			'metaobjectDefinition.deleteAMetaobjectDefinition',
		),
		getMetaobjectDefinitions: op(
			'metaobjectDefinition.getMetaobjectDefinitions',
		),
		queryASingleMetaObjectDefinition: op(
			'metaobjectDefinition.queryASingleMetaObjectDefinition',
		),
		updateAMetaobjectDefintion: op(
			'metaobjectDefinition.updateAMetaobjectDefintion',
		),
	},
	orderArchives: {
		cancelOrderArchive: op('orderArchives.cancelOrderArchive'),
		orderArchive: op('orderArchives.orderArchive'),
	},
	orders: {
		addRiskFraud: op('orders.addRiskFraud'),
		cancel: op('orders.cancel'),
		count: op('orders.count'),
		create: op('orders.create'),
		delete: op('orders.delete'),
		deleteAllRiskFraudRelatedToTheOrder: op(
			'orders.deleteAllRiskFraudRelatedToTheOrder',
		),
		estimateRefund: op('orders.estimateRefund'),
		getFraudRisksForAnOrder: op('orders.getFraudRisksForAnOrder'),
		getOrderAttributionInBulk: op('orders.getOrderAttributionInBulk'),
		getRefundsAssociatedWithAnOrder: op(
			'orders.getRefundsAssociatedWithAnOrder',
		),
		list: op('orders.list'),
		listRefunds: op('orders.listRefunds'),
		queryOrderSpecifyOfYourMoneyBackOrder: op(
			'orders.queryOrderSpecifyOfYourMoneyBackOrder',
		),
		queryRiskFraudForOrderSpecify: op('orders.queryRiskFraudForOrderSpecify'),
		refund: op('orders.refund'),
		removeTheSpecifyOfTheOrderRiskFraud: op(
			'orders.removeTheSpecifyOfTheOrderRiskFraud',
		),
		sendAnOrderInvoiceEmail: op('orders.sendAnOrderInvoiceEmail'),
		update: op('orders.update'),
		updateOrderRiskFraud: op('orders.updateOrderRiskFraud'),
	},
	page: {
		countTheNumberOfCustomPages: op('page.countTheNumberOfCustomPages'),
		createACustomPage: op('page.createACustomPage'),
		deleteACustomPage: op('page.deleteACustomPage'),
		getCustomPages: op('page.getCustomPages'),
		queryPageSDetailInformation: op('page.queryPageSDetailInformation'),
		updateACustomPage: op('page.updateACustomPage'),
	},
	payments: {
		createPaymentSlip: op('payments.createPaymentSlip'),
		queryPaymentSettings: op('payments.queryPaymentSettings'),
		queryStorePaymentChannels: op('payments.queryStorePaymentChannels'),
		updatePaymentSlip: op('payments.updatePaymentSlip'),
	},
	policy: {
		queryPolicyPageInformation: op('policy.queryPolicyPageInformation'),
		updateAStorePolicyPage: op('policy.updateAStorePolicyPage'),
	},
	priceRule: {
		createAPriceRuleOfACodeDiscount: op(
			'priceRule.createAPriceRuleOfACodeDiscount',
		),
		deleteExistingPriceRule: op('priceRule.deleteExistingPriceRule'),
		getAPriceRuleOfACodeDiscount: op('priceRule.getAPriceRuleOfACodeDiscount'),
		retrieveAllPriceRulesCounts: op('priceRule.retrieveAllPriceRulesCounts'),
		retrievePriceRulesList: op('priceRule.retrievePriceRulesList'),
		updateSalesChannelsForAPriceRule: op(
			'priceRule.updateSalesChannelsForAPriceRule',
		),
		updateThePriceRuleOfACodeDiscount: op(
			'priceRule.updateThePriceRuleOfACodeDiscount',
		),
	},
	productImages: {
		createAProductImage: op('productImages.createAProductImage'),
		deleteAProductImage: op('productImages.deleteAProductImage'),
		getAProductImage: op('productImages.getAProductImage'),
		getProductImages: op('productImages.getProductImages'),
		getTheCountOfImagesForAProduct: op(
			'productImages.getTheCountOfImagesForAProduct',
		),
		updateImageInformation: op('productImages.updateImageInformation'),
	},
	products: {
		count: op('products.count'),
		create: op('products.create'),
		delete: op('products.delete'),
		get: op('products.get'),
		getHotProductOptions: op('products.getHotProductOptions'),
		getStandardProductTaxonomyCategories: op(
			'products.getStandardProductTaxonomyCategories',
		),
		list: op('products.list'),
		update: op('products.update'),
	},
	redirect: {
		createARedirect: op('redirect.createARedirect'),
		getAListOfRedirect: op('redirect.getAListOfRedirect'),
		querySingleRedirectDetails: op('redirect.querySingleRedirectDetails'),
		removeARedirect: op('redirect.removeARedirect'),
		statisticalRedirectQuantity: op('redirect.statisticalRedirectQuantity'),
		updateRedirect: op('redirect.updateRedirect'),
	},
	returns: {
		closeReturn: op('returns.closeReturn'),
		createAReturn: op('returns.createAReturn'),
		createAReturnFulfillment: op('returns.createAReturnFulfillment'),
		queryReturnFulfillment: op('returns.queryReturnFulfillment'),
		queryReturnFulfillmentOrder: op('returns.queryReturnFulfillmentOrder'),
		queryReturns: op('returns.queryReturns'),
		updateLogisticsInformationForAReturnFulfillment: op(
			'returns.updateLogisticsInformationForAReturnFulfillment',
		),
	},
	salesPlanGroup: {
		addProductsToASalesPlanGroup: op(
			'salesPlanGroup.addProductsToASalesPlanGroup',
		),
		createASalesPlanGroup: op('salesPlanGroup.createASalesPlanGroup'),
		deleteASalesPlanGroup: op('salesPlanGroup.deleteASalesPlanGroup'),
		getTheSalesPlanGroupTotalNumber: op(
			'salesPlanGroup.getTheSalesPlanGroupTotalNumber',
		),
		queryMultipleSellingPrograms: op(
			'salesPlanGroup.queryMultipleSellingPrograms',
		),
		querySalesProgramGroupDetails: op(
			'salesPlanGroup.querySalesProgramGroupDetails',
		),
		removeProductsFromASalesPlanGroup: op(
			'salesPlanGroup.removeProductsFromASalesPlanGroup',
		),
		updateSalesPlanGroup: op('salesPlanGroup.updateSalesPlanGroup'),
	},
	scriptTag: {
		createAScriptTag: op('scriptTag.createAScriptTag'),
		deleteScriptTag: op('scriptTag.deleteScriptTag'),
		queryASingleScriptTag: op('scriptTag.queryASingleScriptTag'),
		queryScriptTagList: op('scriptTag.queryScriptTagList'),
		queryTheNumberOfScriptTags: op('scriptTag.queryTheNumberOfScriptTags'),
		updateScriptTag: op('scriptTag.updateScriptTag'),
	},
	shoplinePayments: {
		getAccountBalance: op('shoplinePayments.getAccountBalance'),
		getBillingRecords: op('shoplinePayments.getBillingRecords'),
		getMerchants: op('shoplinePayments.getMerchants'),
		getPayouts: op('shoplinePayments.getPayouts'),
		payout: op('shoplinePayments.payout'),
		queryStoreTransactionRecords: op(
			'shoplinePayments.queryStoreTransactionRecords',
		),
	},
	sizeChart: {
		batchDeleteSizechart: op('sizeChart.batchDeleteSizechart'),
		createASizeChart: op('sizeChart.createASizeChart'),
		queryProductSizeDataInBatch: op('sizeChart.queryProductSizeDataInBatch'),
		updateASizeChart: op('sizeChart.updateASizeChart'),
	},
	smartSearchRecommendations: {
		queryTheDisplaySettingsForTheSearchNoResultRecommendationComponent: op(
			'smartSearchRecommendations.queryTheDisplaySettingsForTheSearchNoResultRecommendationComponent',
		),
		updateTheDisplaySettingsForTheSearchNoResultRecommendationComponent: op(
			'smartSearchRecommendations.updateTheDisplaySettingsForTheSearchNoResultRecommendationComponent',
		),
	},
	store: {
		get: op('store.get'),
		getAStaffMember: op('store.getAStaffMember'),
		getAStoreOperationLog: op('store.getAStoreOperationLog'),
		getActiveStorePlans: op('store.getActiveStorePlans'),
		getAllStoreStaffMembers: op('store.getAllStoreStaffMembers'),
		getStoreOperationLogCount: op('store.getStoreOperationLogCount'),
		getStoreOperationLogs: op('store.getStoreOperationLogs'),
		queryStoreSettlementCurrency: op('store.queryStoreSettlementCurrency'),
	},
	subscriptionOrder: {
		cancelSubscriptionContract: op(
			'subscriptionOrder.cancelSubscriptionContract',
		),
		createYourOrderAsSoonAsYourSubscriptionContractIsCreated: op(
			'subscriptionOrder.createYourOrderAsSoonAsYourSubscriptionContractIsCreated',
		),
		editSubscriptionContractInformation: op(
			'subscriptionOrder.editSubscriptionContractInformation',
		),
		querySubscriptionContractDetails: op(
			'subscriptionOrder.querySubscriptionContractDetails',
		),
		querySubscriptionContractList: op(
			'subscriptionOrder.querySubscriptionContractList',
		),
		reviseNextBillTime: op('subscriptionOrder.reviseNextBillTime'),
		skipTheNextBill: op('subscriptionOrder.skipTheNextBill'),
	},
	tax: {
		deleteTaxChannel: op('tax.deleteTaxChannel'),
		queryAllTaxInformationInTheStore: op(
			'tax.queryAllTaxInformationInTheStore',
		),
		queryCountryNumberOfTaxAlreadyConfiguredInStores: op(
			'tax.queryCountryNumberOfTaxAlreadyConfiguredInStores',
		),
		queryQuantityOfAllStateProvincesInACountry: op(
			'tax.queryQuantityOfAllStateProvincesInACountry',
		),
		querySpecifyAllStateProvinceInformationUnderTheCountry: op(
			'tax.querySpecifyAllStateProvinceInformationUnderTheCountry',
		),
		querySpecifyTaxInformationFromTheCountry: op(
			'tax.querySpecifyTaxInformationFromTheCountry',
		),
		queryStateProvinceInformation: op('tax.queryStateProvinceInformation'),
		queryTaxChannel: op('tax.queryTaxChannel'),
		updateTaxChannel: op('tax.updateTaxChannel'),
	},
	taxonomyCollection: {
		createATaxonomyCollectionNode: op(
			'taxonomyCollection.createATaxonomyCollectionNode',
		),
		deleteATaxonomyCollectionNode: op(
			'taxonomyCollection.deleteATaxonomyCollectionNode',
		),
		getATaxonomyCollectionNode: op(
			'taxonomyCollection.getATaxonomyCollectionNode',
		),
		getAllStoreTaxonomyCollectionNodes: op(
			'taxonomyCollection.getAllStoreTaxonomyCollectionNodes',
		),
		getChildTaxonomyCollectionNodes: op(
			'taxonomyCollection.getChildTaxonomyCollectionNodes',
		),
		getTaxonomyCollectionNodes: op(
			'taxonomyCollection.getTaxonomyCollectionNodes',
		),
		updateATaxonomyCollectionNode: op(
			'taxonomyCollection.updateATaxonomyCollectionNode',
		),
	},
	theme: {
		createTheme: op('theme.createTheme'),
		deleteTheme: op('theme.deleteTheme'),
		getASingleTheme: op('theme.getASingleTheme'),
		getAllThemes: op('theme.getAllThemes'),
		updateTheme: op('theme.updateTheme'),
	},
	thirdPartyLoginConfiguration: {
		deleteTheThirdPartyLoginConfigurationOfStore: op(
			'thirdPartyLoginConfiguration.deleteTheThirdPartyLoginConfigurationOfStore',
		),
		retrieveAListOfThirdPartyLoginConfigurationsOfStore: op(
			'thirdPartyLoginConfiguration.retrieveAListOfThirdPartyLoginConfigurationsOfStore',
		),
		updateTheThirdPartyLoginConfigurationOfStore: op(
			'thirdPartyLoginConfiguration.updateTheThirdPartyLoginConfigurationOfStore',
		),
	},
	transactionList: {
		getOrderPayment: op('transactionList.getOrderPayment'),
		getOrderTransactions: op('transactionList.getOrderTransactions'),
	},
	variants: {
		createAVariant: op('variants.createAVariant'),
		deleteAVariant: op('variants.deleteAVariant'),
		getAProductVariant: op('variants.getAProductVariant'),
		getProductVariants: op('variants.getProductVariants'),
		getTheTotalCountOfProductVariants: op(
			'variants.getTheTotalCountOfProductVariants',
		),
		updateAVariant: op('variants.updateAVariant'),
	},
	variantsMultipleImages: {
		batchUpdateVariantImages: op(
			'variantsMultipleImages.batchUpdateVariantImages',
		),
		queryImagesOfVariant: op('variantsMultipleImages.queryImagesOfVariant'),
	},
	webhookSubscriptions: {
		count: op('webhookSubscriptions.count'),
		create: op('webhookSubscriptions.create'),
		delete: op('webhookSubscriptions.delete'),
		get: op('webhookSubscriptions.get'),
		list: op('webhookSubscriptions.list'),
		update: op('webhookSubscriptions.update'),
	},
} as const;

export const shoplineEndpointSchemas = {
	'abandonedCheckouts.archiveAndUnarchiveAbandonedCheckouts':
		shoplineSchemaEntry(
			'abandonedCheckouts.archiveAndUnarchiveAbandonedCheckouts',
		),
	'abandonedCheckouts.getAbandonedCheckouts': shoplineSchemaEntry(
		'abandonedCheckouts.getAbandonedCheckouts',
	),
	'abandonedCheckouts.retrievesACountOfCheckouts': shoplineSchemaEntry(
		'abandonedCheckouts.retrievesACountOfCheckouts',
	),
	'access.deleteAnAccessToken': shoplineSchemaEntry(
		'access.deleteAnAccessToken',
	),
	'asset.batchCreateModifyAssetContent': shoplineSchemaEntry(
		'asset.batchCreateModifyAssetContent',
	),
	'asset.createOrUpdateAThemeFile': shoplineSchemaEntry(
		'asset.createOrUpdateAThemeFile',
	),
	'asset.deleteThemeAsset': shoplineSchemaEntry('asset.deleteThemeAsset'),
	'asset.getAllFilesForATheme': shoplineSchemaEntry(
		'asset.getAllFilesForATheme',
	),
	'asset.getDetailsForAThemeFile': shoplineSchemaEntry(
		'asset.getDetailsForAThemeFile',
	),
	'blogCollection.createABlogCollection': shoplineSchemaEntry(
		'blogCollection.createABlogCollection',
	),
	'blogCollection.deleteBlogCollection': shoplineSchemaEntry(
		'blogCollection.deleteBlogCollection',
	),
	'blogCollection.queryBlogCollectionList': shoplineSchemaEntry(
		'blogCollection.queryBlogCollectionList',
	),
	'blogCollection.queryBlogCollectionQuantity': shoplineSchemaEntry(
		'blogCollection.queryBlogCollectionQuantity',
	),
	'blogCollection.querySingleBlogCollection': shoplineSchemaEntry(
		'blogCollection.querySingleBlogCollection',
	),
	'blogCollection.updateBlogCollection': shoplineSchemaEntry(
		'blogCollection.updateBlogCollection',
	),
	'blogPost.createBlogArticlesForTheCollection': shoplineSchemaEntry(
		'blogPost.createBlogArticlesForTheCollection',
	),
	'blogPost.deleteBlogPost': shoplineSchemaEntry('blogPost.deleteBlogPost'),
	'blogPost.queryBlogPost': shoplineSchemaEntry('blogPost.queryBlogPost'),
	'blogPost.queryBlogPostDetails': shoplineSchemaEntry(
		'blogPost.queryBlogPostDetails',
	),
	'blogPost.queryBlogPostList': shoplineSchemaEntry(
		'blogPost.queryBlogPostList',
	),
	'blogPost.queryListOfAllArticlesAuthors': shoplineSchemaEntry(
		'blogPost.queryListOfAllArticlesAuthors',
	),
	'blogPost.updateBlogPost': shoplineSchemaEntry('blogPost.updateBlogPost'),
	'bulkOperations.cancelABulkTask': shoplineSchemaEntry(
		'bulkOperations.cancelABulkTask',
	),
	'bulkOperations.createABulkMutationTask': shoplineSchemaEntry(
		'bulkOperations.createABulkMutationTask',
	),
	'bulkOperations.createABulkQueryTask': shoplineSchemaEntry(
		'bulkOperations.createABulkQueryTask',
	),
	'bulkOperations.getAValidBulkTask': shoplineSchemaEntry(
		'bulkOperations.getAValidBulkTask',
	),
	'catalogs.addCatalogProducts': shoplineSchemaEntry(
		'catalogs.addCatalogProducts',
	),
	'catalogs.addCompanyLocations': shoplineSchemaEntry(
		'catalogs.addCompanyLocations',
	),
	'catalogs.createACompanyLocationCatalog': shoplineSchemaEntry(
		'catalogs.createACompanyLocationCatalog',
	),
	'catalogs.deleteCatalog': shoplineSchemaEntry('catalogs.deleteCatalog'),
	'catalogs.getCatalogLocations': shoplineSchemaEntry(
		'catalogs.getCatalogLocations',
	),
	'catalogs.getCatalogLocationsRecommended': shoplineSchemaEntry(
		'catalogs.getCatalogLocationsRecommended',
	),
	'catalogs.getCatalogProducts': shoplineSchemaEntry(
		'catalogs.getCatalogProducts',
	),
	'catalogs.removeCatalogProducts': shoplineSchemaEntry(
		'catalogs.removeCatalogProducts',
	),
	'catalogs.removeCompanyLocations': shoplineSchemaEntry(
		'catalogs.removeCompanyLocations',
	),
	'catalogs.retrieveACompanyLocationCatalog': shoplineSchemaEntry(
		'catalogs.retrieveACompanyLocationCatalog',
	),
	'catalogs.retrieveAListOfCompanyLocationCatalogs': shoplineSchemaEntry(
		'catalogs.retrieveAListOfCompanyLocationCatalogs',
	),
	'catalogs.separatePricingForCatalogVariants': shoplineSchemaEntry(
		'catalogs.separatePricingForCatalogVariants',
	),
	'catalogs.specifyVariantForPricingRules': shoplineSchemaEntry(
		'catalogs.specifyVariantForPricingRules',
	),
	'catalogs.updateACompanyLocationCatalog': shoplineSchemaEntry(
		'catalogs.updateACompanyLocationCatalog',
	),
	'collectionRelationship.addProductsToAManualCollection': shoplineSchemaEntry(
		'collectionRelationship.addProductsToAManualCollection',
	),
	'collectionRelationship.createAProductCollectionRelationship':
		shoplineSchemaEntry(
			'collectionRelationship.createAProductCollectionRelationship',
		),
	'collectionRelationship.deleteAProductCollectionRelationship':
		shoplineSchemaEntry(
			'collectionRelationship.deleteAProductCollectionRelationship',
		),
	'collectionRelationship.getAProductCollectionRelationship':
		shoplineSchemaEntry(
			'collectionRelationship.getAProductCollectionRelationship',
		),
	'collectionRelationship.getProductCollectionRelationships':
		shoplineSchemaEntry(
			'collectionRelationship.getProductCollectionRelationships',
		),
	'collectionRelationship.getTheCountOfProductCollectionRelationships':
		shoplineSchemaEntry(
			'collectionRelationship.getTheCountOfProductCollectionRelationships',
		),
	'collectionRelationship.removeProductsFromAManualCollection':
		shoplineSchemaEntry(
			'collectionRelationship.removeProductsFromAManualCollection',
		),
	'collections.createManualCollection': shoplineSchemaEntry(
		'collections.createManualCollection',
	),
	'collections.createSmartCollection': shoplineSchemaEntry(
		'collections.createSmartCollection',
	),
	'collections.deleteIntelligentCollection': shoplineSchemaEntry(
		'collections.deleteIntelligentCollection',
	),
	'collections.deleteManualCollection': shoplineSchemaEntry(
		'collections.deleteManualCollection',
	),
	'collections.getIntelligentCollections': shoplineSchemaEntry(
		'collections.getIntelligentCollections',
	),
	'collections.getManualCollections': shoplineSchemaEntry(
		'collections.getManualCollections',
	),
	'collections.getProductsInACollection': shoplineSchemaEntry(
		'collections.getProductsInACollection',
	),
	'collections.getTheCountOfIntelligentCollections': shoplineSchemaEntry(
		'collections.getTheCountOfIntelligentCollections',
	),
	'collections.getTheCountOfManualCollections': shoplineSchemaEntry(
		'collections.getTheCountOfManualCollections',
	),
	'collections.queryCollectionInformationById': shoplineSchemaEntry(
		'collections.queryCollectionInformationById',
	),
	'collections.queryIntelligentCollectionAttributesById': shoplineSchemaEntry(
		'collections.queryIntelligentCollectionAttributesById',
	),
	'collections.queryManualCollectionAttributesById': shoplineSchemaEntry(
		'collections.queryManualCollectionAttributesById',
	),
	'collections.updateManualCollection': shoplineSchemaEntry(
		'collections.updateManualCollection',
	),
	'collections.updateProductSortingInSmartCollections': shoplineSchemaEntry(
		'collections.updateProductSortingInSmartCollections',
	),
	'collections.updateSmartCollection': shoplineSchemaEntry(
		'collections.updateSmartCollection',
	),
	'comments.approveTheComment': shoplineSchemaEntry(
		'comments.approveTheComment',
	),
	'comments.byReviewingIdQueryComments': shoplineSchemaEntry(
		'comments.byReviewingIdQueryComments',
	),
	'comments.commentForRecoveryDelete': shoplineSchemaEntry(
		'comments.commentForRecoveryDelete',
	),
	'comments.createAComment': shoplineSchemaEntry('comments.createAComment'),
	'comments.deleteAComment': shoplineSchemaEntry('comments.deleteAComment'),
	'comments.labeledCommentsAsNonSpam': shoplineSchemaEntry(
		'comments.labeledCommentsAsNonSpam',
	),
	'comments.labeledCommentsAsSpam': shoplineSchemaEntry(
		'comments.labeledCommentsAsSpam',
	),
	'comments.numberOfGetTheComments': shoplineSchemaEntry(
		'comments.numberOfGetTheComments',
	),
	'comments.queryListOfComments': shoplineSchemaEntry(
		'comments.queryListOfComments',
	),
	'comments.updateComments': shoplineSchemaEntry('comments.updateComments'),
	'customerAddresses.addAddress20': shoplineSchemaEntry(
		'customerAddresses.addAddress20',
	),
	'customerAddresses.batchAddress': shoplineSchemaEntry(
		'customerAddresses.batchAddress',
	),
	'customerAddresses.batchQueryCustomerAddress20': shoplineSchemaEntry(
		'customerAddresses.batchQueryCustomerAddress20',
	),
	'customerAddresses.deleteCustomerAddress20': shoplineSchemaEntry(
		'customerAddresses.deleteCustomerAddress20',
	),
	'customerAddresses.queryCustomerAddressDetails20': shoplineSchemaEntry(
		'customerAddresses.queryCustomerAddressDetails20',
	),
	'customerAddresses.setDefaultAddress20': shoplineSchemaEntry(
		'customerAddresses.setDefaultAddress20',
	),
	'customerAddresses.updateAddress20': shoplineSchemaEntry(
		'customerAddresses.updateAddress20',
	),
	'customerGrouping.createCustomerGrouping': shoplineSchemaEntry(
		'customerGrouping.createCustomerGrouping',
	),
	'customerGrouping.deleteCustomerGrouping': shoplineSchemaEntry(
		'customerGrouping.deleteCustomerGrouping',
	),
	'customerGrouping.getCustomerGroupingInBulk': shoplineSchemaEntry(
		'customerGrouping.getCustomerGroupingInBulk',
	),
	'customerGrouping.queryAllCustomersInGroups': shoplineSchemaEntry(
		'customerGrouping.queryAllCustomersInGroups',
	),
	'customerGrouping.queryStoreGrouping': shoplineSchemaEntry(
		'customerGrouping.queryStoreGrouping',
	),
	'customerGrouping.specifyCustomerGroupingQuery': shoplineSchemaEntry(
		'customerGrouping.specifyCustomerGroupingQuery',
	),
	'customerGrouping.updateCustomerGrouping': shoplineSchemaEntry(
		'customerGrouping.updateCustomerGrouping',
	),
	'customers.activateTheCustomer': shoplineSchemaEntry(
		'customers.activateTheCustomer',
	),
	'customers.addACustomerToTheBlacklist': shoplineSchemaEntry(
		'customers.addACustomerToTheBlacklist',
	),
	'customers.batchQueryUserSubscriptionInformation': shoplineSchemaEntry(
		'customers.batchQueryUserSubscriptionInformation',
	),
	'customers.checkCustomerInformationViaEmail': shoplineSchemaEntry(
		'customers.checkCustomerInformationViaEmail',
	),
	'customers.create': shoplineSchemaEntry('customers.create'),
	'customers.customerNumberQuery': shoplineSchemaEntry(
		'customers.customerNumberQuery',
	),
	'customers.delete': shoplineSchemaEntry('customers.delete'),
	'customers.deleteSpecifyCustomerTag': shoplineSchemaEntry(
		'customers.deleteSpecifyCustomerTag',
	),
	'customers.get': shoplineSchemaEntry('customers.get'),
	'customers.list': shoplineSchemaEntry('customers.list'),
	'customers.querySpecifyCustomerOrder': shoplineSchemaEntry(
		'customers.querySpecifyCustomerOrder',
	),
	'customers.removeACustomerFromTheBlacklist': shoplineSchemaEntry(
		'customers.removeACustomerFromTheBlacklist',
	),
	'customers.search': shoplineSchemaEntry('customers.search'),
	'customers.sendActivationMail': shoplineSchemaEntry(
		'customers.sendActivationMail',
	),
	'customers.update': shoplineSchemaEntry('customers.update'),
	'discountCode.basedOnMissionIdQueryPromoCodeInformation': shoplineSchemaEntry(
		'discountCode.basedOnMissionIdQueryPromoCodeInformation',
	),
	'discountCode.createDiscountCode': shoplineSchemaEntry(
		'discountCode.createDiscountCode',
	),
	'discountCode.createPromoCodeCreatedTasks': shoplineSchemaEntry(
		'discountCode.createPromoCodeCreatedTasks',
	),
	'discountCode.deleteDiscountCode': shoplineSchemaEntry(
		'discountCode.deleteDiscountCode',
	),
	'discountCode.getADiscountCodeById': shoplineSchemaEntry(
		'discountCode.getADiscountCodeById',
	),
	'discountCode.getADiscountCodeByItsCode': shoplineSchemaEntry(
		'discountCode.getADiscountCodeByItsCode',
	),
	'discountCode.getDiscountCodes': shoplineSchemaEntry(
		'discountCode.getDiscountCodes',
	),
	'discountCode.queryBulkCreatedDiscountCodeList': shoplineSchemaEntry(
		'discountCode.queryBulkCreatedDiscountCodeList',
	),
	'discountCode.queryDiscountCodeByDiscountRulesId': shoplineSchemaEntry(
		'discountCode.queryDiscountCodeByDiscountRulesId',
	),
	'discountCode.queryStoreSTotalNumberOfDiscountCode': shoplineSchemaEntry(
		'discountCode.queryStoreSTotalNumberOfDiscountCode',
	),
	'discountCode.updateDiscountCode': shoplineSchemaEntry(
		'discountCode.updateDiscountCode',
	),
	'draftOrder.completeDraftOrder': shoplineSchemaEntry(
		'draftOrder.completeDraftOrder',
	),
	'draftOrder.createADraftOrder': shoplineSchemaEntry(
		'draftOrder.createADraftOrder',
	),
	'draftOrder.deleteDraftOrder': shoplineSchemaEntry(
		'draftOrder.deleteDraftOrder',
	),
	'draftOrder.draftOrderQuantityQuery': shoplineSchemaEntry(
		'draftOrder.draftOrderQuantityQuery',
	),
	'draftOrder.editDraftOrder': shoplineSchemaEntry('draftOrder.editDraftOrder'),
	'draftOrder.queryDraftOrder': shoplineSchemaEntry(
		'draftOrder.queryDraftOrder',
	),
	'draftOrder.sendADraftOrderInvoiceEmail': shoplineSchemaEntry(
		'draftOrder.sendADraftOrderInvoiceEmail',
	),
	'editOrderCombinationInterface.addACustomProduct': shoplineSchemaEntry(
		'editOrderCombinationInterface.addACustomProduct',
	),
	'editOrderCombinationInterface.addItemsInOrder': shoplineSchemaEntry(
		'editOrderCombinationInterface.addItemsInOrder',
	),
	'editOrderCombinationInterface.addProductDiscount': shoplineSchemaEntry(
		'editOrderCombinationInterface.addProductDiscount',
	),
	'editOrderCombinationInterface.deleteProductDiscount': shoplineSchemaEntry(
		'editOrderCombinationInterface.deleteProductDiscount',
	),
	'editOrderCombinationInterface.setItemQuantity': shoplineSchemaEntry(
		'editOrderCombinationInterface.setItemQuantity',
	),
	'editOrderCombinationInterface.startEditing': shoplineSchemaEntry(
		'editOrderCombinationInterface.startEditing',
	),
	'editOrderCombinationInterface.submitEditResults': shoplineSchemaEntry(
		'editOrderCombinationInterface.submitEditResults',
	),
	'files.createAFile': shoplineSchemaEntry('files.createAFile'),
	'files.deleteAFile': shoplineSchemaEntry('files.deleteAFile'),
	'files.deleteTempStorageFiles': shoplineSchemaEntry(
		'files.deleteTempStorageFiles',
	),
	'files.getAFile': shoplineSchemaEntry('files.getAFile'),
	'files.getFiles': shoplineSchemaEntry('files.getFiles'),
	'files.initiateAFileStagedUpload': shoplineSchemaEntry(
		'files.initiateAFileStagedUpload',
	),
	'files.updateAFile': shoplineSchemaEntry('files.updateAFile'),
	'flashSales.createAFlashSaleActivity': shoplineSchemaEntry(
		'flashSales.createAFlashSaleActivity',
	),
	'flashSales.deleteAFlashSaleActivity': shoplineSchemaEntry(
		'flashSales.deleteAFlashSaleActivity',
	),
	'flashSales.getAFlashSaleActivityDetail': shoplineSchemaEntry(
		'flashSales.getAFlashSaleActivityDetail',
	),
	'flashSales.getAsynchronousTaskFailureRecords': shoplineSchemaEntry(
		'flashSales.getAsynchronousTaskFailureRecords',
	),
	'flashSales.getFlashSaleActivities': shoplineSchemaEntry(
		'flashSales.getFlashSaleActivities',
	),
	'flashSales.getFlashSaleActivitySkUs': shoplineSchemaEntry(
		'flashSales.getFlashSaleActivitySkUs',
	),
	'flashSales.getFlashSaleSkuUpdateTaskResult': shoplineSchemaEntry(
		'flashSales.getFlashSaleSkuUpdateTaskResult',
	),
	'flashSales.updateAFlashSaleActivity': shoplineSchemaEntry(
		'flashSales.updateAFlashSaleActivity',
	),
	'flashSales.updateFlashSaleActivitySkUs': shoplineSchemaEntry(
		'flashSales.updateFlashSaleActivitySkUs',
	),
	'fulfillmentService.createFulfillmentLocation': shoplineSchemaEntry(
		'fulfillmentService.createFulfillmentLocation',
	),
	'fulfillmentService.createFulfillmentService': shoplineSchemaEntry(
		'fulfillmentService.createFulfillmentService',
	),
	'fulfillmentService.deleteFulfillmentService': shoplineSchemaEntry(
		'fulfillmentService.deleteFulfillmentService',
	),
	'fulfillmentService.fulfillmentServiceDetails': shoplineSchemaEntry(
		'fulfillmentService.fulfillmentServiceDetails',
	),
	'fulfillmentService.fulfillmentServiceList': shoplineSchemaEntry(
		'fulfillmentService.fulfillmentServiceList',
	),
	'fulfillmentService.modifyFulfillmentService': shoplineSchemaEntry(
		'fulfillmentService.modifyFulfillmentService',
	),
	'fulfillments.batchShippingPlan': shoplineSchemaEntry(
		'fulfillments.batchShippingPlan',
	),
	'fulfillments.cancelFulfillment': shoplineSchemaEntry(
		'fulfillments.cancelFulfillment',
	),
	'fulfillments.cancelShipping': shoplineSchemaEntry(
		'fulfillments.cancelShipping',
	),
	'fulfillments.createAFulfillmentBasedOnAnOrder': shoplineSchemaEntry(
		'fulfillments.createAFulfillmentBasedOnAnOrder',
	),
	'fulfillments.createANewCarrierService': shoplineSchemaEntry(
		'fulfillments.createANewCarrierService',
	),
	'fulfillments.createAnFulfillmentForTheFulfillmentOrderSingleOrBatch':
		shoplineSchemaEntry(
			'fulfillments.createAnFulfillmentForTheFulfillmentOrderSingleOrBatch',
		),
	'fulfillments.createFulfillmentShippingLogisticsEvent': shoplineSchemaEntry(
		'fulfillments.createFulfillmentShippingLogisticsEvent',
	),
	'fulfillments.createShippingZones': shoplineSchemaEntry(
		'fulfillments.createShippingZones',
	),
	'fulfillments.deleteFulfillmentDeliveryLogisticsEvent': shoplineSchemaEntry(
		'fulfillments.deleteFulfillmentDeliveryLogisticsEvent',
	),
	'fulfillments.fulfillmentAppAcceptsCancellationRequestForShipment':
		shoplineSchemaEntry(
			'fulfillments.fulfillmentAppAcceptsCancellationRequestForShipment',
		),
	'fulfillments.fulfillmentAppAcceptsRequestToShip': shoplineSchemaEntry(
		'fulfillments.fulfillmentAppAcceptsRequestToShip',
	),
	'fulfillments.fulfillmentAppRejectsShipmentCancellationRequest':
		shoplineSchemaEntry(
			'fulfillments.fulfillmentAppRejectsShipmentCancellationRequest',
		),
	'fulfillments.fulfillmentAppRejectsShipmentRequest': shoplineSchemaEntry(
		'fulfillments.fulfillmentAppRejectsShipmentRequest',
	),
	'fulfillments.fulfillmentAppRequestsShipmentCancellation':
		shoplineSchemaEntry(
			'fulfillments.fulfillmentAppRequestsShipmentCancellation',
		),
	'fulfillments.fulfillmentOrderListQuery': shoplineSchemaEntry(
		'fulfillments.fulfillmentOrderListQuery',
	),
	'fulfillments.fulfillmentOrderReleaseOnholdStatus': shoplineSchemaEntry(
		'fulfillments.fulfillmentOrderReleaseOnholdStatus',
	),
	'fulfillments.getAllFulfillmentOrders': shoplineSchemaEntry(
		'fulfillments.getAllFulfillmentOrders',
	),
	'fulfillments.getAllFulfillmentsForTheFulfillmentOrder': shoplineSchemaEntry(
		'fulfillments.getAllFulfillmentsForTheFulfillmentOrder',
	),
	'fulfillments.getSpecifyFulfillmentOrder': shoplineSchemaEntry(
		'fulfillments.getSpecifyFulfillmentOrder',
	),
	'fulfillments.getSpecifyFulfillmentUnderFulfillmentOrder':
		shoplineSchemaEntry(
			'fulfillments.getSpecifyFulfillmentUnderFulfillmentOrder',
		),
	'fulfillments.modifyAnExistingCarrierService': shoplineSchemaEntry(
		'fulfillments.modifyAnExistingCarrierService',
	),
	'fulfillments.performanceAppointmentMarkerOnhold': shoplineSchemaEntry(
		'fulfillments.performanceAppointmentMarkerOnhold',
	),
	'fulfillments.queryAllFulfillmentsForAnOrder': shoplineSchemaEntry(
		'fulfillments.queryAllFulfillmentsForAnOrder',
	),
	'fulfillments.queryAllLocalShippingInformation': shoplineSchemaEntry(
		'fulfillments.queryAllLocalShippingInformation',
	),
	'fulfillments.queryAllPickupInformation': shoplineSchemaEntry(
		'fulfillments.queryAllPickupInformation',
	),
	'fulfillments.queryFulfillmentAndDeliveryLogisticsEvents':
		shoplineSchemaEntry(
			'fulfillments.queryFulfillmentAndDeliveryLogisticsEvents',
		),
	'fulfillments.queryInventoryAddress': shoplineSchemaEntry(
		'fulfillments.queryInventoryAddress',
	),
	'fulfillments.queryNumberOfFulfillment': shoplineSchemaEntry(
		'fulfillments.queryNumberOfFulfillment',
	),
	'fulfillments.reBookTheDateOfTheSale': shoplineSchemaEntry(
		'fulfillments.reBookTheDateOfTheSale',
	),
	'fulfillments.receiveAListOfAllCarrierServices': shoplineSchemaEntry(
		'fulfillments.receiveAListOfAllCarrierServices',
	),
	'fulfillments.receiveASingleCarrierService': shoplineSchemaEntry(
		'fulfillments.receiveASingleCarrierService',
	),
	'fulfillments.removeAnExistingCarrierService': shoplineSchemaEntry(
		'fulfillments.removeAnExistingCarrierService',
	),
	'fulfillments.setUpAFulfillmentOrderDeadline': shoplineSchemaEntry(
		'fulfillments.setUpAFulfillmentOrderDeadline',
	),
	'fulfillments.shipAccordingToFulfillmentOrderRequest': shoplineSchemaEntry(
		'fulfillments.shipAccordingToFulfillmentOrderRequest',
	),
	'fulfillments.updateInventoryLocationForFulfillmentOrder':
		shoplineSchemaEntry(
			'fulfillments.updateInventoryLocationForFulfillmentOrder',
		),
	'fulfillments.updateTrackingInformation': shoplineSchemaEntry(
		'fulfillments.updateTrackingInformation',
	),
	'fulfillments.updateTrackingNumber': shoplineSchemaEntry(
		'fulfillments.updateTrackingNumber',
	),
	'giftCards.createGiftCards': shoplineSchemaEntry('giftCards.createGiftCards'),
	'giftCards.disableGiftCard': shoplineSchemaEntry('giftCards.disableGiftCard'),
	'giftCards.getGiftCardOperationRecords': shoplineSchemaEntry(
		'giftCards.getGiftCardOperationRecords',
	),
	'giftCards.getGiftCards': shoplineSchemaEntry('giftCards.getGiftCards'),
	'giftCards.queryNumberOfGiftCards': shoplineSchemaEntry(
		'giftCards.queryNumberOfGiftCards',
	),
	'giftCards.querySingleGiftCard': shoplineSchemaEntry(
		'giftCards.querySingleGiftCard',
	),
	'giftCards.sendGiftCardNotificationToPurchaser': shoplineSchemaEntry(
		'giftCards.sendGiftCardNotificationToPurchaser',
	),
	'giftCards.sendGiftCardNotificationToRecipient': shoplineSchemaEntry(
		'giftCards.sendGiftCardNotificationToRecipient',
	),
	'giftCards.updateGiftCard': shoplineSchemaEntry('giftCards.updateGiftCard'),
	'inventory.adjust': shoplineSchemaEntry('inventory.adjust'),
	'inventory.basedOnIdQueryLocation': shoplineSchemaEntry(
		'inventory.basedOnIdQueryLocation',
	),
	'inventory.disconnectAnInventoryItemFromALocation': shoplineSchemaEntry(
		'inventory.disconnectAnInventoryItemFromALocation',
	),
	'inventory.getAnInventoryItem': shoplineSchemaEntry(
		'inventory.getAnInventoryItem',
	),
	'inventory.getInventoryItems': shoplineSchemaEntry(
		'inventory.getInventoryItems',
	),
	'inventory.getInventoryQuantities': shoplineSchemaEntry(
		'inventory.getInventoryQuantities',
	),
	'inventory.getLocations': shoplineSchemaEntry('inventory.getLocations'),
	'inventory.linkAnInventoryItemToALocation': shoplineSchemaEntry(
		'inventory.linkAnInventoryItemToALocation',
	),
	'inventory.setItemInventory': shoplineSchemaEntry(
		'inventory.setItemInventory',
	),
	'inventory.statisticsNumberOfLocations': shoplineSchemaEntry(
		'inventory.statisticsNumberOfLocations',
	),
	'inventory.updateAnInventoryItem': shoplineSchemaEntry(
		'inventory.updateAnInventoryItem',
	),
	'inventoryLocation.changeTheDefaultInventoryLocation': shoplineSchemaEntry(
		'inventoryLocation.changeTheDefaultInventoryLocation',
	),
	'inventoryLocation.createLocation': shoplineSchemaEntry(
		'inventoryLocation.createLocation',
	),
	'inventoryLocation.deleteAnInventoryLocation': shoplineSchemaEntry(
		'inventoryLocation.deleteAnInventoryLocation',
	),
	'inventoryLocation.disableAnInventoryLocation': shoplineSchemaEntry(
		'inventoryLocation.disableAnInventoryLocation',
	),
	'inventoryLocation.enableAnInventoryLocation': shoplineSchemaEntry(
		'inventoryLocation.enableAnInventoryLocation',
	),
	'inventoryLocation.getOneOrMoreInventoryLocations': shoplineSchemaEntry(
		'inventoryLocation.getOneOrMoreInventoryLocations',
	),
	'inventoryLocation.updateInventoryLocation': shoplineSchemaEntry(
		'inventoryLocation.updateInventoryLocation',
	),
	'localizations.addStoreLanguages': shoplineSchemaEntry(
		'localizations.addStoreLanguages',
	),
	'localizations.deleteStoreLanguages': shoplineSchemaEntry(
		'localizations.deleteStoreLanguages',
	),
	'localizations.deleteStoreTranslations': shoplineSchemaEntry(
		'localizations.deleteStoreTranslations',
	),
	'localizations.getStoreLanguages': shoplineSchemaEntry(
		'localizations.getStoreLanguages',
	),
	'localizations.getStoreTranslationData': shoplineSchemaEntry(
		'localizations.getStoreTranslationData',
	),
	'localizations.queryStoreSAvailableLanguages': shoplineSchemaEntry(
		'localizations.queryStoreSAvailableLanguages',
	),
	'localizations.queryStoreTranslationDataInBulk': shoplineSchemaEntry(
		'localizations.queryStoreTranslationDataInBulk',
	),
	'localizations.updateStoreTranslationData': shoplineSchemaEntry(
		'localizations.updateStoreTranslationData',
	),
	'mainStationPromotionalActivity.queryAutomaticDiscountActivity':
		shoplineSchemaEntry(
			'mainStationPromotionalActivity.queryAutomaticDiscountActivity',
		),
	'mainStationPromotionalActivity.queryDiscountCode': shoplineSchemaEntry(
		'mainStationPromotionalActivity.queryDiscountCode',
	),
	'marketingAutomation.processStatisticsSynchronization': shoplineSchemaEntry(
		'marketingAutomation.processStatisticsSynchronization',
	),
	'marketingEvents.createCampaignSummaryData': shoplineSchemaEntry(
		'marketingEvents.createCampaignSummaryData',
	),
	'marketingEvents.createMarketingEvents': shoplineSchemaEntry(
		'marketingEvents.createMarketingEvents',
	),
	'marketingEvents.createMarketingExpansion': shoplineSchemaEntry(
		'marketingEvents.createMarketingExpansion',
	),
	'marketingEvents.deleteMarketingEvents': shoplineSchemaEntry(
		'marketingEvents.deleteMarketingEvents',
	),
	'marketingEvents.massSyncMarketingEventStatistics': shoplineSchemaEntry(
		'marketingEvents.massSyncMarketingEventStatistics',
	),
	'marketingEvents.queryIndividualMarketingEvents': shoplineSchemaEntry(
		'marketingEvents.queryIndividualMarketingEvents',
	),
	'marketingEvents.queryMarketingEventsList': shoplineSchemaEntry(
		'marketingEvents.queryMarketingEventsList',
	),
	'marketingEvents.queryNumberOfMarketingEvents': shoplineSchemaEntry(
		'marketingEvents.queryNumberOfMarketingEvents',
	),
	'marketingEvents.updateMarketingEvents': shoplineSchemaEntry(
		'marketingEvents.updateMarketingEvents',
	),
	'marketingEvents.updateMarketingExpansion': shoplineSchemaEntry(
		'marketingEvents.updateMarketingExpansion',
	),
	'markets.addProductsToTheMarket': shoplineSchemaEntry(
		'markets.addProductsToTheMarket',
	),
	'markets.getMarketLocationInventoryConfiguration': shoplineSchemaEntry(
		'markets.getMarketLocationInventoryConfiguration',
	),
	'markets.getMarketsPublishedProducts': shoplineSchemaEntry(
		'markets.getMarketsPublishedProducts',
	),
	'markets.marketCurrencyUpdate': shoplineSchemaEntry(
		'markets.marketCurrencyUpdate',
	),
	'markets.queryMarketList': shoplineSchemaEntry('markets.queryMarketList'),
	'markets.queryTheMarketPriceOfTheVariant': shoplineSchemaEntry(
		'markets.queryTheMarketPriceOfTheVariant',
	),
	'markets.queryTheMarketPriceRangesOfTheProduct': shoplineSchemaEntry(
		'markets.queryTheMarketPriceRangesOfTheProduct',
	),
	'markets.queryTheMarketPublishedOfTheProduct': shoplineSchemaEntry(
		'markets.queryTheMarketPublishedOfTheProduct',
	),
	'markets.removeMarketProducts': shoplineSchemaEntry(
		'markets.removeMarketProducts',
	),
	'markets.returnsAMarketResourceById': shoplineSchemaEntry(
		'markets.returnsAMarketResourceById',
	),
	'markets.updateMarketLocationInventoryConfiguration': shoplineSchemaEntry(
		'markets.updateMarketLocationInventoryConfiguration',
	),
	'metafieldDefinition.createAMetafieldDefinition': shoplineSchemaEntry(
		'metafieldDefinition.createAMetafieldDefinition',
	),
	'metafieldDefinition.deleteAMetafieldDefinition': shoplineSchemaEntry(
		'metafieldDefinition.deleteAMetafieldDefinition',
	),
	'metafieldDefinition.getAMetafieldDefinition': shoplineSchemaEntry(
		'metafieldDefinition.getAMetafieldDefinition',
	),
	'metafieldDefinition.getMetafieldDefinitions': shoplineSchemaEntry(
		'metafieldDefinition.getMetafieldDefinitions',
	),
	'metafieldDefinition.updateAMetafieldDefinition': shoplineSchemaEntry(
		'metafieldDefinition.updateAMetafieldDefinition',
	),
	'metafields.createAMetafieldForAResource': shoplineSchemaEntry(
		'metafields.createAMetafieldForAResource',
	),
	'metafields.createAMetafieldForTheStore': shoplineSchemaEntry(
		'metafields.createAMetafieldForTheStore',
	),
	'metafields.deleteAMetafield': shoplineSchemaEntry(
		'metafields.deleteAMetafield',
	),
	'metafields.deleteAStoreMetafield': shoplineSchemaEntry(
		'metafields.deleteAStoreMetafield',
	),
	'metafields.getAMetafieldForAResource': shoplineSchemaEntry(
		'metafields.getAMetafieldForAResource',
	),
	'metafields.getAStoreMetafield': shoplineSchemaEntry(
		'metafields.getAStoreMetafield',
	),
	'metafields.getMetafieldsForAResource': shoplineSchemaEntry(
		'metafields.getMetafieldsForAResource',
	),
	'metafields.getStoreMetafields': shoplineSchemaEntry(
		'metafields.getStoreMetafields',
	),
	'metafields.getTheMetafieldCountForAResource': shoplineSchemaEntry(
		'metafields.getTheMetafieldCountForAResource',
	),
	'metafields.getTheStoreMetafieldCount': shoplineSchemaEntry(
		'metafields.getTheStoreMetafieldCount',
	),
	'metafields.operateMetafieldsInBulk': shoplineSchemaEntry(
		'metafields.operateMetafieldsInBulk',
	),
	'metafields.updateAMetafieldForAResource': shoplineSchemaEntry(
		'metafields.updateAMetafieldForAResource',
	),
	'metafields.updateAStoreMetafield': shoplineSchemaEntry(
		'metafields.updateAStoreMetafield',
	),
	'metaobject.createAMetaobject': shoplineSchemaEntry(
		'metaobject.createAMetaobject',
	),
	'metaobject.deleteAMetaobject': shoplineSchemaEntry(
		'metaobject.deleteAMetaobject',
	),
	'metaobject.getAMetaobject': shoplineSchemaEntry('metaobject.getAMetaobject'),
	'metaobject.getMetaobjects': shoplineSchemaEntry('metaobject.getMetaobjects'),
	'metaobject.updateAMetaobject': shoplineSchemaEntry(
		'metaobject.updateAMetaobject',
	),
	'metaobjectDefinition.createMetaobjectDefinition': shoplineSchemaEntry(
		'metaobjectDefinition.createMetaobjectDefinition',
	),
	'metaobjectDefinition.deleteAMetaobjectDefinition': shoplineSchemaEntry(
		'metaobjectDefinition.deleteAMetaobjectDefinition',
	),
	'metaobjectDefinition.getMetaobjectDefinitions': shoplineSchemaEntry(
		'metaobjectDefinition.getMetaobjectDefinitions',
	),
	'metaobjectDefinition.queryASingleMetaObjectDefinition': shoplineSchemaEntry(
		'metaobjectDefinition.queryASingleMetaObjectDefinition',
	),
	'metaobjectDefinition.updateAMetaobjectDefintion': shoplineSchemaEntry(
		'metaobjectDefinition.updateAMetaobjectDefintion',
	),
	'orderArchives.cancelOrderArchive': shoplineSchemaEntry(
		'orderArchives.cancelOrderArchive',
	),
	'orderArchives.orderArchive': shoplineSchemaEntry(
		'orderArchives.orderArchive',
	),
	'orders.addRiskFraud': shoplineSchemaEntry('orders.addRiskFraud'),
	'orders.cancel': shoplineSchemaEntry('orders.cancel'),
	'orders.count': shoplineSchemaEntry('orders.count'),
	'orders.create': shoplineSchemaEntry('orders.create'),
	'orders.delete': shoplineSchemaEntry('orders.delete'),
	'orders.deleteAllRiskFraudRelatedToTheOrder': shoplineSchemaEntry(
		'orders.deleteAllRiskFraudRelatedToTheOrder',
	),
	'orders.estimateRefund': shoplineSchemaEntry('orders.estimateRefund'),
	'orders.getFraudRisksForAnOrder': shoplineSchemaEntry(
		'orders.getFraudRisksForAnOrder',
	),
	'orders.getOrderAttributionInBulk': shoplineSchemaEntry(
		'orders.getOrderAttributionInBulk',
	),
	'orders.getRefundsAssociatedWithAnOrder': shoplineSchemaEntry(
		'orders.getRefundsAssociatedWithAnOrder',
	),
	'orders.list': shoplineSchemaEntry('orders.list'),
	'orders.listRefunds': shoplineSchemaEntry('orders.listRefunds'),
	'orders.queryOrderSpecifyOfYourMoneyBackOrder': shoplineSchemaEntry(
		'orders.queryOrderSpecifyOfYourMoneyBackOrder',
	),
	'orders.queryRiskFraudForOrderSpecify': shoplineSchemaEntry(
		'orders.queryRiskFraudForOrderSpecify',
	),
	'orders.refund': shoplineSchemaEntry('orders.refund'),
	'orders.removeTheSpecifyOfTheOrderRiskFraud': shoplineSchemaEntry(
		'orders.removeTheSpecifyOfTheOrderRiskFraud',
	),
	'orders.sendAnOrderInvoiceEmail': shoplineSchemaEntry(
		'orders.sendAnOrderInvoiceEmail',
	),
	'orders.update': shoplineSchemaEntry('orders.update'),
	'orders.updateOrderRiskFraud': shoplineSchemaEntry(
		'orders.updateOrderRiskFraud',
	),
	'page.countTheNumberOfCustomPages': shoplineSchemaEntry(
		'page.countTheNumberOfCustomPages',
	),
	'page.createACustomPage': shoplineSchemaEntry('page.createACustomPage'),
	'page.deleteACustomPage': shoplineSchemaEntry('page.deleteACustomPage'),
	'page.getCustomPages': shoplineSchemaEntry('page.getCustomPages'),
	'page.queryPageSDetailInformation': shoplineSchemaEntry(
		'page.queryPageSDetailInformation',
	),
	'page.updateACustomPage': shoplineSchemaEntry('page.updateACustomPage'),
	'payments.createPaymentSlip': shoplineSchemaEntry(
		'payments.createPaymentSlip',
	),
	'payments.queryPaymentSettings': shoplineSchemaEntry(
		'payments.queryPaymentSettings',
	),
	'payments.queryStorePaymentChannels': shoplineSchemaEntry(
		'payments.queryStorePaymentChannels',
	),
	'payments.updatePaymentSlip': shoplineSchemaEntry(
		'payments.updatePaymentSlip',
	),
	'policy.queryPolicyPageInformation': shoplineSchemaEntry(
		'policy.queryPolicyPageInformation',
	),
	'policy.updateAStorePolicyPage': shoplineSchemaEntry(
		'policy.updateAStorePolicyPage',
	),
	'priceRule.createAPriceRuleOfACodeDiscount': shoplineSchemaEntry(
		'priceRule.createAPriceRuleOfACodeDiscount',
	),
	'priceRule.deleteExistingPriceRule': shoplineSchemaEntry(
		'priceRule.deleteExistingPriceRule',
	),
	'priceRule.getAPriceRuleOfACodeDiscount': shoplineSchemaEntry(
		'priceRule.getAPriceRuleOfACodeDiscount',
	),
	'priceRule.retrieveAllPriceRulesCounts': shoplineSchemaEntry(
		'priceRule.retrieveAllPriceRulesCounts',
	),
	'priceRule.retrievePriceRulesList': shoplineSchemaEntry(
		'priceRule.retrievePriceRulesList',
	),
	'priceRule.updateSalesChannelsForAPriceRule': shoplineSchemaEntry(
		'priceRule.updateSalesChannelsForAPriceRule',
	),
	'priceRule.updateThePriceRuleOfACodeDiscount': shoplineSchemaEntry(
		'priceRule.updateThePriceRuleOfACodeDiscount',
	),
	'productImages.createAProductImage': shoplineSchemaEntry(
		'productImages.createAProductImage',
	),
	'productImages.deleteAProductImage': shoplineSchemaEntry(
		'productImages.deleteAProductImage',
	),
	'productImages.getAProductImage': shoplineSchemaEntry(
		'productImages.getAProductImage',
	),
	'productImages.getProductImages': shoplineSchemaEntry(
		'productImages.getProductImages',
	),
	'productImages.getTheCountOfImagesForAProduct': shoplineSchemaEntry(
		'productImages.getTheCountOfImagesForAProduct',
	),
	'productImages.updateImageInformation': shoplineSchemaEntry(
		'productImages.updateImageInformation',
	),
	'products.count': shoplineSchemaEntry('products.count'),
	'products.create': shoplineSchemaEntry('products.create'),
	'products.delete': shoplineSchemaEntry('products.delete'),
	'products.get': shoplineSchemaEntry('products.get'),
	'products.getHotProductOptions': shoplineSchemaEntry(
		'products.getHotProductOptions',
	),
	'products.getStandardProductTaxonomyCategories': shoplineSchemaEntry(
		'products.getStandardProductTaxonomyCategories',
	),
	'products.list': shoplineSchemaEntry('products.list'),
	'products.update': shoplineSchemaEntry('products.update'),
	'redirect.createARedirect': shoplineSchemaEntry('redirect.createARedirect'),
	'redirect.getAListOfRedirect': shoplineSchemaEntry(
		'redirect.getAListOfRedirect',
	),
	'redirect.querySingleRedirectDetails': shoplineSchemaEntry(
		'redirect.querySingleRedirectDetails',
	),
	'redirect.removeARedirect': shoplineSchemaEntry('redirect.removeARedirect'),
	'redirect.statisticalRedirectQuantity': shoplineSchemaEntry(
		'redirect.statisticalRedirectQuantity',
	),
	'redirect.updateRedirect': shoplineSchemaEntry('redirect.updateRedirect'),
	'returns.closeReturn': shoplineSchemaEntry('returns.closeReturn'),
	'returns.createAReturn': shoplineSchemaEntry('returns.createAReturn'),
	'returns.createAReturnFulfillment': shoplineSchemaEntry(
		'returns.createAReturnFulfillment',
	),
	'returns.queryReturnFulfillment': shoplineSchemaEntry(
		'returns.queryReturnFulfillment',
	),
	'returns.queryReturnFulfillmentOrder': shoplineSchemaEntry(
		'returns.queryReturnFulfillmentOrder',
	),
	'returns.queryReturns': shoplineSchemaEntry('returns.queryReturns'),
	'returns.updateLogisticsInformationForAReturnFulfillment':
		shoplineSchemaEntry(
			'returns.updateLogisticsInformationForAReturnFulfillment',
		),
	'salesPlanGroup.addProductsToASalesPlanGroup': shoplineSchemaEntry(
		'salesPlanGroup.addProductsToASalesPlanGroup',
	),
	'salesPlanGroup.createASalesPlanGroup': shoplineSchemaEntry(
		'salesPlanGroup.createASalesPlanGroup',
	),
	'salesPlanGroup.deleteASalesPlanGroup': shoplineSchemaEntry(
		'salesPlanGroup.deleteASalesPlanGroup',
	),
	'salesPlanGroup.getTheSalesPlanGroupTotalNumber': shoplineSchemaEntry(
		'salesPlanGroup.getTheSalesPlanGroupTotalNumber',
	),
	'salesPlanGroup.queryMultipleSellingPrograms': shoplineSchemaEntry(
		'salesPlanGroup.queryMultipleSellingPrograms',
	),
	'salesPlanGroup.querySalesProgramGroupDetails': shoplineSchemaEntry(
		'salesPlanGroup.querySalesProgramGroupDetails',
	),
	'salesPlanGroup.removeProductsFromASalesPlanGroup': shoplineSchemaEntry(
		'salesPlanGroup.removeProductsFromASalesPlanGroup',
	),
	'salesPlanGroup.updateSalesPlanGroup': shoplineSchemaEntry(
		'salesPlanGroup.updateSalesPlanGroup',
	),
	'scriptTag.createAScriptTag': shoplineSchemaEntry(
		'scriptTag.createAScriptTag',
	),
	'scriptTag.deleteScriptTag': shoplineSchemaEntry('scriptTag.deleteScriptTag'),
	'scriptTag.queryASingleScriptTag': shoplineSchemaEntry(
		'scriptTag.queryASingleScriptTag',
	),
	'scriptTag.queryScriptTagList': shoplineSchemaEntry(
		'scriptTag.queryScriptTagList',
	),
	'scriptTag.queryTheNumberOfScriptTags': shoplineSchemaEntry(
		'scriptTag.queryTheNumberOfScriptTags',
	),
	'scriptTag.updateScriptTag': shoplineSchemaEntry('scriptTag.updateScriptTag'),
	'shoplinePayments.getAccountBalance': shoplineSchemaEntry(
		'shoplinePayments.getAccountBalance',
	),
	'shoplinePayments.getBillingRecords': shoplineSchemaEntry(
		'shoplinePayments.getBillingRecords',
	),
	'shoplinePayments.getMerchants': shoplineSchemaEntry(
		'shoplinePayments.getMerchants',
	),
	'shoplinePayments.getPayouts': shoplineSchemaEntry(
		'shoplinePayments.getPayouts',
	),
	'shoplinePayments.payout': shoplineSchemaEntry('shoplinePayments.payout'),
	'shoplinePayments.queryStoreTransactionRecords': shoplineSchemaEntry(
		'shoplinePayments.queryStoreTransactionRecords',
	),
	'sizeChart.batchDeleteSizechart': shoplineSchemaEntry(
		'sizeChart.batchDeleteSizechart',
	),
	'sizeChart.createASizeChart': shoplineSchemaEntry(
		'sizeChart.createASizeChart',
	),
	'sizeChart.queryProductSizeDataInBatch': shoplineSchemaEntry(
		'sizeChart.queryProductSizeDataInBatch',
	),
	'sizeChart.updateASizeChart': shoplineSchemaEntry(
		'sizeChart.updateASizeChart',
	),
	'smartSearchRecommendations.queryTheDisplaySettingsForTheSearchNoResultRecommendationComponent':
		shoplineSchemaEntry(
			'smartSearchRecommendations.queryTheDisplaySettingsForTheSearchNoResultRecommendationComponent',
		),
	'smartSearchRecommendations.updateTheDisplaySettingsForTheSearchNoResultRecommendationComponent':
		shoplineSchemaEntry(
			'smartSearchRecommendations.updateTheDisplaySettingsForTheSearchNoResultRecommendationComponent',
		),
	'store.get': shoplineSchemaEntry('store.get'),
	'store.getAStaffMember': shoplineSchemaEntry('store.getAStaffMember'),
	'store.getAStoreOperationLog': shoplineSchemaEntry(
		'store.getAStoreOperationLog',
	),
	'store.getActiveStorePlans': shoplineSchemaEntry('store.getActiveStorePlans'),
	'store.getAllStoreStaffMembers': shoplineSchemaEntry(
		'store.getAllStoreStaffMembers',
	),
	'store.getStoreOperationLogCount': shoplineSchemaEntry(
		'store.getStoreOperationLogCount',
	),
	'store.getStoreOperationLogs': shoplineSchemaEntry(
		'store.getStoreOperationLogs',
	),
	'store.queryStoreSettlementCurrency': shoplineSchemaEntry(
		'store.queryStoreSettlementCurrency',
	),
	'subscriptionOrder.cancelSubscriptionContract': shoplineSchemaEntry(
		'subscriptionOrder.cancelSubscriptionContract',
	),
	'subscriptionOrder.createYourOrderAsSoonAsYourSubscriptionContractIsCreated':
		shoplineSchemaEntry(
			'subscriptionOrder.createYourOrderAsSoonAsYourSubscriptionContractIsCreated',
		),
	'subscriptionOrder.editSubscriptionContractInformation': shoplineSchemaEntry(
		'subscriptionOrder.editSubscriptionContractInformation',
	),
	'subscriptionOrder.querySubscriptionContractDetails': shoplineSchemaEntry(
		'subscriptionOrder.querySubscriptionContractDetails',
	),
	'subscriptionOrder.querySubscriptionContractList': shoplineSchemaEntry(
		'subscriptionOrder.querySubscriptionContractList',
	),
	'subscriptionOrder.reviseNextBillTime': shoplineSchemaEntry(
		'subscriptionOrder.reviseNextBillTime',
	),
	'subscriptionOrder.skipTheNextBill': shoplineSchemaEntry(
		'subscriptionOrder.skipTheNextBill',
	),
	'tax.deleteTaxChannel': shoplineSchemaEntry('tax.deleteTaxChannel'),
	'tax.queryAllTaxInformationInTheStore': shoplineSchemaEntry(
		'tax.queryAllTaxInformationInTheStore',
	),
	'tax.queryCountryNumberOfTaxAlreadyConfiguredInStores': shoplineSchemaEntry(
		'tax.queryCountryNumberOfTaxAlreadyConfiguredInStores',
	),
	'tax.queryQuantityOfAllStateProvincesInACountry': shoplineSchemaEntry(
		'tax.queryQuantityOfAllStateProvincesInACountry',
	),
	'tax.querySpecifyAllStateProvinceInformationUnderTheCountry':
		shoplineSchemaEntry(
			'tax.querySpecifyAllStateProvinceInformationUnderTheCountry',
		),
	'tax.querySpecifyTaxInformationFromTheCountry': shoplineSchemaEntry(
		'tax.querySpecifyTaxInformationFromTheCountry',
	),
	'tax.queryStateProvinceInformation': shoplineSchemaEntry(
		'tax.queryStateProvinceInformation',
	),
	'tax.queryTaxChannel': shoplineSchemaEntry('tax.queryTaxChannel'),
	'tax.updateTaxChannel': shoplineSchemaEntry('tax.updateTaxChannel'),
	'taxonomyCollection.createATaxonomyCollectionNode': shoplineSchemaEntry(
		'taxonomyCollection.createATaxonomyCollectionNode',
	),
	'taxonomyCollection.deleteATaxonomyCollectionNode': shoplineSchemaEntry(
		'taxonomyCollection.deleteATaxonomyCollectionNode',
	),
	'taxonomyCollection.getATaxonomyCollectionNode': shoplineSchemaEntry(
		'taxonomyCollection.getATaxonomyCollectionNode',
	),
	'taxonomyCollection.getAllStoreTaxonomyCollectionNodes': shoplineSchemaEntry(
		'taxonomyCollection.getAllStoreTaxonomyCollectionNodes',
	),
	'taxonomyCollection.getChildTaxonomyCollectionNodes': shoplineSchemaEntry(
		'taxonomyCollection.getChildTaxonomyCollectionNodes',
	),
	'taxonomyCollection.getTaxonomyCollectionNodes': shoplineSchemaEntry(
		'taxonomyCollection.getTaxonomyCollectionNodes',
	),
	'taxonomyCollection.updateATaxonomyCollectionNode': shoplineSchemaEntry(
		'taxonomyCollection.updateATaxonomyCollectionNode',
	),
	'theme.createTheme': shoplineSchemaEntry('theme.createTheme'),
	'theme.deleteTheme': shoplineSchemaEntry('theme.deleteTheme'),
	'theme.getASingleTheme': shoplineSchemaEntry('theme.getASingleTheme'),
	'theme.getAllThemes': shoplineSchemaEntry('theme.getAllThemes'),
	'theme.updateTheme': shoplineSchemaEntry('theme.updateTheme'),
	'thirdPartyLoginConfiguration.deleteTheThirdPartyLoginConfigurationOfStore':
		shoplineSchemaEntry(
			'thirdPartyLoginConfiguration.deleteTheThirdPartyLoginConfigurationOfStore',
		),
	'thirdPartyLoginConfiguration.retrieveAListOfThirdPartyLoginConfigurationsOfStore':
		shoplineSchemaEntry(
			'thirdPartyLoginConfiguration.retrieveAListOfThirdPartyLoginConfigurationsOfStore',
		),
	'thirdPartyLoginConfiguration.updateTheThirdPartyLoginConfigurationOfStore':
		shoplineSchemaEntry(
			'thirdPartyLoginConfiguration.updateTheThirdPartyLoginConfigurationOfStore',
		),
	'transactionList.getOrderPayment': shoplineSchemaEntry(
		'transactionList.getOrderPayment',
	),
	'transactionList.getOrderTransactions': shoplineSchemaEntry(
		'transactionList.getOrderTransactions',
	),
	'variants.createAVariant': shoplineSchemaEntry('variants.createAVariant'),
	'variants.deleteAVariant': shoplineSchemaEntry('variants.deleteAVariant'),
	'variants.getAProductVariant': shoplineSchemaEntry(
		'variants.getAProductVariant',
	),
	'variants.getProductVariants': shoplineSchemaEntry(
		'variants.getProductVariants',
	),
	'variants.getTheTotalCountOfProductVariants': shoplineSchemaEntry(
		'variants.getTheTotalCountOfProductVariants',
	),
	'variants.updateAVariant': shoplineSchemaEntry('variants.updateAVariant'),
	'variantsMultipleImages.batchUpdateVariantImages': shoplineSchemaEntry(
		'variantsMultipleImages.batchUpdateVariantImages',
	),
	'variantsMultipleImages.queryImagesOfVariant': shoplineSchemaEntry(
		'variantsMultipleImages.queryImagesOfVariant',
	),
	'webhookSubscriptions.count': shoplineSchemaEntry(
		'webhookSubscriptions.count',
	),
	'webhookSubscriptions.create': shoplineSchemaEntry(
		'webhookSubscriptions.create',
	),
	'webhookSubscriptions.delete': shoplineSchemaEntry(
		'webhookSubscriptions.delete',
	),
	'webhookSubscriptions.get': shoplineSchemaEntry('webhookSubscriptions.get'),
	'webhookSubscriptions.list': shoplineSchemaEntry('webhookSubscriptions.list'),
	'webhookSubscriptions.update': shoplineSchemaEntry(
		'webhookSubscriptions.update',
	),
} satisfies RequiredPluginEndpointSchemas<typeof shoplineEndpointsNested>;

export const shoplineEndpointMeta = {
	'abandonedCheckouts.archiveAndUnarchiveAbandonedCheckouts': {
		riskLevel: 'destructive',
		description:
			'Archive or unarchive abandoned checkouts in the store. Required access scope * `write_orders`.',
	},
	'abandonedCheckouts.getAbandonedCheckouts': {
		riskLevel: 'read',
		description:
			'Get a list of abandoned checkouts for the store. You can use this interface to query generated abandoned checkouts and archived abandoned checkouts. Required access scope * `read_orders`.',
	},
	'abandonedCheckouts.retrievesACountOfCheckouts': {
		riskLevel: 'read',
		description:
			'retrieves-a-count-of-checkouts. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_orders`.',
	},
	'access.deleteAnAccessToken': {
		riskLevel: 'destructive',
		description:
			'Delete a specific access token for calling Storefront APIs (https://developer.shopline.com/docs/apps/api-instructions-for-use/storefront-api/overview.md).',
	},
	'asset.batchCreateModifyAssetContent': {
		riskLevel: 'write',
		description:
			'batch create or update asset file api Required access scope * `write_themes`.',
	},
	'asset.createOrUpdateAThemeFile': {
		riskLevel: 'write',
		description:
			'Create or update a specified theme asset file. If the file does not exist, a new one is created using the provided information. Required access scope * `write_themes`.',
	},
	'asset.deleteThemeAsset': {
		riskLevel: 'destructive',
		description:
			'delete-theme-asset. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_themes`.',
	},
	'asset.getAllFilesForATheme': {
		riskLevel: 'read',
		description:
			'Get all asset files for a theme using its unique ID. Required access scope * `read_themes`.',
	},
	'asset.getDetailsForAThemeFile': {
		riskLevel: 'read',
		description:
			'Get details of a specified theme asset file. Required access scope * `read_themes`.',
	},
	'blogCollection.createABlogCollection': {
		riskLevel: 'write',
		description:
			'Create a blog collection Required access scope * `write_content`.',
	},
	'blogCollection.deleteBlogCollection': {
		riskLevel: 'destructive',
		description:
			'delete blog collection. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_content`.',
	},
	'blogCollection.queryBlogCollectionList': {
		riskLevel: 'read',
		description:
			'Ask for the collection list of the style of the collection Required access scope * `read_content`.',
	},
	'blogCollection.queryBlogCollectionQuantity': {
		riskLevel: 'read',
		description:
			'Query the number of blog collection Required access scope * `read_content`.',
	},
	'blogCollection.querySingleBlogCollection': {
		riskLevel: 'read',
		description:
			'Query a single collection of blogs Required access scope * `read_content`.',
	},
	'blogCollection.updateBlogCollection': {
		riskLevel: 'write',
		description:
			'Update blog collection. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_content`.',
	},
	'blogPost.createBlogArticlesForTheCollection': {
		riskLevel: 'write',
		description:
			'Create a blog post in a specific blog collection. Required access scope * `write_content`.',
	},
	'blogPost.deleteBlogPost': {
		riskLevel: 'destructive',
		description:
			'Delete blog. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_content`.',
	},
	'blogPost.queryBlogPost': {
		riskLevel: 'read',
		description:
			'Blog number statistics. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_content`.',
	},
	'blogPost.queryBlogPostDetails': {
		riskLevel: 'read',
		description:
			'Query blog details (return custom route) Required access scope * `read_content`.',
	},
	'blogPost.queryBlogPostList': {
		riskLevel: 'read',
		description:
			'Query blog list (return custom route) Required access scope * `read_content`.',
	},
	'blogPost.queryListOfAllArticlesAuthors': {
		riskLevel: 'read',
		description:
			'Ask all article by listing Required access scope * `read_content`.',
	},
	'blogPost.updateBlogPost': {
		riskLevel: 'write',
		description:
			'Update a blog post. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_content`.',
	},
	'bulkOperations.cancelABulkTask': {
		riskLevel: 'destructive',
		description:
			'Cancel a bulk query task (https://developer.shopline.com/docs/admin-rest-api/bulk-operations/create-a-bulk-query-task.md) or bulk mutation task (https://developer.shopline.com/docs/admin-rest-api/bulk-operations/create-a-bulk-mutation-task.md). The response returns the cancellation result or error messages immediately. Required access scope * `write_bulkoperation`.',
	},
	'bulkOperations.createABulkMutationTask': {
		riskLevel: 'destructive',
		description:
			'Create a bulk mutation task (https://developer.shopline.com/docs/apps/api-instructions-for-use/bulk-operations/bulk-change-task.md). Get the specific mutation results via the Get a valid bulk task (https://developer.shopline.com/docs/admin-rest-api/bulk-operations/get-a-valid-bulk-task.md) API or the Bulk task status updated (https://developer.shopline.com/docs/webhook/batch-operation/bulk-task-status-updated.md) webhook. Required access scope * `write_bulkoperation`.',
	},
	'bulkOperations.createABulkQueryTask': {
		riskLevel: 'destructive',
		description:
			'Create a bulk query task (https://developer.shopline.com/docs/apps/api-instructions-for-use/bulk-operations/bulk-query-task.md). Get the specific query results via the Get a valid bulk task (https://developer.shopline.com/docs/admin-rest-api/bulk-operations/get-a-valid-bulk-task.md) API or the Bulk task status updated (https://developer.shopline.com/docs/webhook/batch-operation/bulk-task-status-updated.md) webhook. Required access scope * `write_bulkoperation`.',
	},
	'bulkOperations.getAValidBulkTask': {
		riskLevel: 'read',
		description:
			'Get a valid bulk query task (https://developer.shopline.com/docs/admin-rest-api/bulk-operations/create-a-bulk-query-task.md) or bulk mutation task (https://developer.shopline.com/docs/admin-rest-api/bulk-operations/create-a-bulk-mutation-task.md). Required access scope * `read_bulkoperation`.',
	},
	'catalogs.addCatalogProducts': {
		riskLevel: 'write',
		description:
			"Add products to a company's location catalog. Required access scope * `write_products`.",
	},
	'catalogs.addCompanyLocations': {
		riskLevel: 'write',
		description:
			'Add company locations to the company location catalog. Required access scope * `read_products`.',
	},
	'catalogs.createACompanyLocationCatalog': {
		riskLevel: 'write',
		description:
			'Create a company location catalog to configure the products and variant prices available at the company location. Required access scope * `write_products`.',
	},
	'catalogs.deleteCatalog': {
		riskLevel: 'destructive',
		description:
			'Delete a company location catalog. Required access scope * `write_products`.',
	},
	'catalogs.getCatalogLocations': {
		riskLevel: 'read',
		description:
			'Retrieve a list of company locations from a specified company location catalog. This endpoint is scheduled for deprecation on November 1, 2024. Please migrate to the new interface (https://developer.shopline.com/docs/admin-rest-api/product/catalog/get-catalog-locations-recommended.md). Required access scope * `read_products`.',
	},
	'catalogs.getCatalogLocationsRecommended': {
		riskLevel: 'read',
		description:
			'Retrieve the list of company locations under the company location catalog. Required access scope * `read_products`.',
	},
	'catalogs.getCatalogProducts': {
		riskLevel: 'read',
		description:
			'Retrieve the list of products published in the catalog. Required access scope * `read_product_listings`.',
	},
	'catalogs.removeCatalogProducts': {
		riskLevel: 'destructive',
		description:
			"Remove products from a company's location catalog. Required access scope * `write_products`.",
	},
	'catalogs.removeCompanyLocations': {
		riskLevel: 'destructive',
		description:
			"Remove company locations from a company's location catalog. Required access scope * `write_products`.",
	},
	'catalogs.retrieveACompanyLocationCatalog': {
		riskLevel: 'read',
		description:
			'Retrieve a company location catalog. Required access scope * `read_products`.',
	},
	'catalogs.retrieveAListOfCompanyLocationCatalogs': {
		riskLevel: 'read',
		description:
			'Retrieve a list of company location catalogs in the store. Required access scope * `read_product_listings`.',
	},
	'catalogs.separatePricingForCatalogVariants': {
		riskLevel: 'write',
		description:
			'Batch removal of variant prices across multiple company location catalogs. Batch modification of tiered prices for variants across multiple company location catalogs, overwriting and updating them. Required access scope * `write_products`.',
	},
	'catalogs.specifyVariantForPricingRules': {
		riskLevel: 'read',
		description:
			'Specify company location catalog variant to query pricing rules. Required access scope * `read_products`.',
	},
	'catalogs.updateACompanyLocationCatalog': {
		riskLevel: 'write',
		description:
			'Update a company location catalog. Required access scope * `write_products`.',
	},
	'collectionRelationship.addProductsToAManualCollection': {
		riskLevel: 'write',
		description:
			'Add multiple products to a specified manual collection. Required access scope * `write_products`.',
	},
	'collectionRelationship.createAProductCollectionRelationship': {
		riskLevel: 'write',
		description:
			'Create a relationship between a product and a collection. Required access scope * `write_products`.',
	},
	'collectionRelationship.deleteAProductCollectionRelationship': {
		riskLevel: 'destructive',
		description:
			'Delete a relationship between a product and a collection. Required access scope * `write_products`.',
	},
	'collectionRelationship.getAProductCollectionRelationship': {
		riskLevel: 'read',
		description:
			'Get a product collection relationship. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_products`.',
	},
	'collectionRelationship.getProductCollectionRelationships': {
		riskLevel: 'read',
		description:
			'Get a list of relationships between products and collections. Required access scope * `read_products`.',
	},
	'collectionRelationship.getTheCountOfProductCollectionRelationships': {
		riskLevel: 'read',
		description:
			'Get the count of product collection relationships. This API supports: - Specifying a product to get the number of relationships linked to it. - Specifying a collection to get the number of relationships linked to it. - Specifying both a product and a collection to check if their relationship exists. The returned count will be either `1` or `0`. Required access scope * `read_products`.',
	},
	'collectionRelationship.removeProductsFromAManualCollection': {
		riskLevel: 'destructive',
		description:
			'Remove products from a manual collection. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_products`.',
	},
	'collections.createManualCollection': {
		riskLevel: 'write',
		description:
			'Create a new manual collection in the store. :::tip{title="TIP"} The API does not support direct management of SEO information. Collection SEO details are managed via metafields. For operation instructions, refer to Editing SEO information for the corresponding resource page through metafield\'s Open API (https://developer.shopline.com/docs/apps/shopline-metafields/overview#metafields-seo-data-optimization). When creating a manual collection via this API, the initial value for `seoTitle` is assigned through `title`, and the initial value for `seoDescription` is assigned through `body_html`. ::: Required access scope * `write_products`.',
	},
	'collections.createSmartCollection': {
		riskLevel: 'write',
		description:
			'Create a new smart collection in the store. Required access scope * `write_products`.',
	},
	'collections.deleteIntelligentCollection': {
		riskLevel: 'destructive',
		description:
			'Delete a specific smart collection. Required access scope * `write_products`.',
	},
	'collections.deleteManualCollection': {
		riskLevel: 'destructive',
		description:
			'Delete a specific manual collection. Required access scope * `write_products`.',
	},
	'collections.getIntelligentCollections': {
		riskLevel: 'read',
		description:
			'Get a list of smart collections in the store. Required access scope * `read_products`.',
	},
	'collections.getManualCollections': {
		riskLevel: 'read',
		description:
			'Get a list of manual collections in the store. Required access scope * `read_products`.',
	},
	'collections.getProductsInACollection': {
		riskLevel: 'read',
		description:
			'Get a list of products in a specific collection. Required access scope * `read_products`.',
	},
	'collections.getTheCountOfIntelligentCollections': {
		riskLevel: 'read',
		description:
			'Get the count of intelligent collections. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_products`.',
	},
	'collections.getTheCountOfManualCollections': {
		riskLevel: 'read',
		description:
			'Get the count of manual collections. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_products`.',
	},
	'collections.queryCollectionInformationById': {
		riskLevel: 'read',
		description:
			'Get the information of the specified collection. Required access scope * `read_products`.',
	},
	'collections.queryIntelligentCollectionAttributesById': {
		riskLevel: 'read',
		description:
			'Get the information of the specified smart collection. Required access scope * `read_products`.',
	},
	'collections.queryManualCollectionAttributesById': {
		riskLevel: 'read',
		description:
			'Get the information of the specified manual collection. Required access scope * `read_products`.',
	},
	'collections.updateManualCollection': {
		riskLevel: 'write',
		description:
			'Update a manual collection in the store. :::tip{title="TIP"} Manual collection SEO details are managed via metafields. For operation instructions, refer to Editing SEO information for the corresponding resource page through metafield\'s Open API (https://developer.shopline.com/docs/apps/shopline-metafields/overview#metafields-seo-data-optimization). When updating a manual collection via this API, the SEO information will not be updated. ::: Required access scope * `write_products`.',
	},
	'collections.updateProductSortingInSmartCollections': {
		riskLevel: 'write',
		description:
			'Update the sorting method for a specified smart collection to adjust the display order of products within the collection. Required access scope * `write_products`.',
	},
	'collections.updateSmartCollection': {
		riskLevel: 'write',
		description:
			'Update a smart collection in the store. Required access scope * `write_products`.',
	},
	'comments.approveTheComment': {
		riskLevel: 'destructive',
		description:
			'approve-the-comment. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_content`.',
	},
	'comments.byReviewingIdQueryComments': {
		riskLevel: 'read',
		description:
			'Query comment details. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_content`.',
	},
	'comments.commentForRecoveryDelete': {
		riskLevel: 'destructive',
		description:
			'comment-for-recovery-delete. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_content`.',
	},
	'comments.createAComment': {
		riskLevel: 'write',
		description:
			'create-a-comment. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_content`.',
	},
	'comments.deleteAComment': {
		riskLevel: 'destructive',
		description:
			'delete-a-comment. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_content`.',
	},
	'comments.labeledCommentsAsNonSpam': {
		riskLevel: 'write',
		description:
			'labeled-comments-as-non-spam. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_content`.',
	},
	'comments.labeledCommentsAsSpam': {
		riskLevel: 'write',
		description:
			'labeled-comments-as-spam. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_content`.',
	},
	'comments.numberOfGetTheComments': {
		riskLevel: 'read',
		description:
			'number-of-get-the-comments. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_content`.',
	},
	'comments.queryListOfComments': {
		riskLevel: 'read',
		description:
			'query comment list. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_content`.',
	},
	'comments.updateComments': {
		riskLevel: 'write',
		description:
			'update-comments. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_content`.',
	},
	'customerAddresses.addAddress20': {
		riskLevel: 'write',
		description:
			'add-address-2-0. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_customers`.',
	},
	'customerAddresses.batchAddress': {
		riskLevel: 'write',
		description:
			'batch-address. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_customers`.',
	},
	'customerAddresses.batchQueryCustomerAddress20': {
		riskLevel: 'read',
		description:
			'Query customer addresses in batches 2.0 Required access scope * `read_customers`.',
	},
	'customerAddresses.deleteCustomerAddress20': {
		riskLevel: 'destructive',
		description:
			'delete customer address. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_customers`.',
	},
	'customerAddresses.queryCustomerAddressDetails20': {
		riskLevel: 'read',
		description:
			'Query customer address details Required access scope * `read_customers`.',
	},
	'customerAddresses.setDefaultAddress20': {
		riskLevel: 'write',
		description:
			'set-default-address-2-0. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_customers`.',
	},
	'customerAddresses.updateAddress20': {
		riskLevel: 'write',
		description:
			'Update the information of a specified customer address. Update logic for optional fields: * If a field is omitted or set to `null`, the system retains the existing value and does not update the field. * If a field is provided with an empty value (such as an empty string `""` or an empty array `[]`), the system clears the corresponding data. Required access scope * `write_customers`.',
	},
	'customerGrouping.createCustomerGrouping': {
		riskLevel: 'write',
		description:
			'Save customer group conditions Required access scope * `write_customers`.',
	},
	'customerGrouping.deleteCustomerGrouping': {
		riskLevel: 'destructive',
		description:
			'Delete a specified customer group. Required access scope * `write_customers`.',
	},
	'customerGrouping.getCustomerGroupingInBulk': {
		riskLevel: 'read',
		description:
			'Get a list of customer groups in the store. This endpoint supports field selection and cursor-based pagination. Required access scope * `read_customers`.',
	},
	'customerGrouping.queryAllCustomersInGroups': {
		riskLevel: 'read',
		description:
			'Get a list of customers in a specified customer group. This endpoint supports field selection, sorting, and cursor-based pagination. Required access scope * `read_customers`.',
	},
	'customerGrouping.queryStoreGrouping': {
		riskLevel: 'read',
		description:
			'query-store-grouping. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_customers`.',
	},
	'customerGrouping.specifyCustomerGroupingQuery': {
		riskLevel: 'read',
		description:
			'Ask customer group details Required access scope * `read_customers`.',
	},
	'customerGrouping.updateCustomerGrouping': {
		riskLevel: 'write',
		description:
			'Update customer group. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_customers`.',
	},
	'customers.activateTheCustomer': {
		riskLevel: 'destructive',
		description:
			'activate-the-customer. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_customers`.',
	},
	'customers.addACustomerToTheBlacklist': {
		riskLevel: 'write',
		description:
			'Add a customer to the blacklist to disable their account. The customer will not be able to log in to the store with the disabled account. Required access scope * `write_customers`.',
	},
	'customers.batchQueryUserSubscriptionInformation': {
		riskLevel: 'read',
		description:
			'Batch query user subscription information. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_customers`.',
	},
	'customers.checkCustomerInformationViaEmail': {
		riskLevel: 'read',
		description:
			'Query customer details via email. Required access scope * `read_customers`.',
	},
	'customers.create': {
		riskLevel: 'write',
		description:
			'Create a new customer in the store. You can specify details such as email, phone number, and addresses. Required access scope * `write_customers`.',
	},
	'customers.customerNumberQuery': {
		riskLevel: 'read',
		description:
			'Customer quantity query. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_customers`.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		description:
			'delete customer. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_customers`.',
	},
	'customers.deleteSpecifyCustomerTag': {
		riskLevel: 'destructive',
		description:
			'delete customer tag. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_customers`.',
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			"Get a customer's information by ID. Required access scope * `read_customers`.",
	},
	'customers.list': {
		riskLevel: 'read',
		description:
			'Get customers within the store. You can query customer information based on specified parameters. Required access scope * `read_customers`.',
	},
	'customers.querySpecifyCustomerOrder': {
		riskLevel: 'read',
		description:
			'query-specify-customer-order. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_customers`.',
	},
	'customers.removeACustomerFromTheBlacklist': {
		riskLevel: 'destructive',
		description:
			'Remove the customer from the blacklist to restore their account. Once removed, the customer will be able to log in to the store normally. Required access scope * `write_customers`.',
	},
	'customers.search': {
		riskLevel: 'read',
		description:
			'Search for customers using specified criteria. You can perform a fuzzy search by customer email or name, or query customer information based on conditions such as subscription status. Required access scope * `read_customers`.',
	},
	'customers.sendActivationMail': {
		riskLevel: 'destructive',
		description:
			'Send activation mail. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_customers`.',
	},
	'customers.update': {
		riskLevel: 'write',
		description:
			'Update the information of a specified customer. The update logic for optional fields: * If a field is omitted or set to `null`, the system retains the existing value and does not update the field. * If a field is provided with an empty value (such as an empty string `""` or an empty array `[]`), the system clears the corresponding data. Required access scope * `write_customers`.',
	},
	'discountCode.basedOnMissionIdQueryPromoCodeInformation': {
		riskLevel: 'read',
		description:
			'Query the discount code information according to the batch id Required access scope * `read_discounts`.',
	},
	'discountCode.createDiscountCode': {
		riskLevel: 'write',
		description:
			'Create promo code. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_discounts`.',
	},
	'discountCode.createPromoCodeCreatedTasks': {
		riskLevel: 'write',
		description:
			'Create the task of creating a discount code, and asynchronously execute the creation of a discount code Required access scope * `write_discounts`.',
	},
	'discountCode.deleteDiscountCode': {
		riskLevel: 'destructive',
		description:
			'Remove promo code. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_discounts`.',
	},
	'discountCode.getADiscountCodeById': {
		riskLevel: 'read',
		description:
			'Get information about a discount code based on the discount code ID and the price rule ID. Required access scope * `read_discounts`.',
	},
	'discountCode.getADiscountCodeByItsCode': {
		riskLevel: 'read',
		description:
			'Get information about a discount code via its code. Required access scope * `read_discounts`.',
	},
	'discountCode.getDiscountCodes': {
		riskLevel: 'read',
		description:
			'Get the discount codes associated with a specified discount code price rule ID, and return the discount codes by page. Required access scope * `read_discounts`.',
	},
	'discountCode.queryBulkCreatedDiscountCodeList': {
		riskLevel: 'read',
		description:
			'Query the discount code list created in batch Required access scope * `read_discounts`.',
	},
	'discountCode.queryDiscountCodeByDiscountRulesId': {
		riskLevel: 'read',
		description:
			'Get all discount codes associated with a specified price rule ID. A maximum of 10,000 discount codes can be returned per request. Required access scope * `read_discounts`.',
	},
	'discountCode.queryStoreSTotalNumberOfDiscountCode': {
		riskLevel: 'read',
		description:
			'Query the total number of store promo codes Required access scope * `read_discounts`.',
	},
	'discountCode.updateDiscountCode': {
		riskLevel: 'write',
		description:
			'Update promo code. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_discounts`.',
	},
	'draftOrder.completeDraftOrder': {
		riskLevel: 'destructive',
		description:
			'Push draft single into order Required access scope * `write_draft_orders`.',
	},
	'draftOrder.createADraftOrder': {
		riskLevel: 'destructive',
		description:
			'Create a draft order for the customer. Required access scope * `write_draft_orders`.',
	},
	'draftOrder.deleteDraftOrder': {
		riskLevel: 'destructive',
		description:
			'Remove draft single. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_draft_orders`.',
	},
	'draftOrder.draftOrderQuantityQuery': {
		riskLevel: 'read',
		description:
			'draft-order-quantity-query. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_draft_orders`.',
	},
	'draftOrder.editDraftOrder': {
		riskLevel: 'destructive',
		description:
			'Modify the content of the draft order, such as product list, shipping address, etc. Required access scope * `write_draft_orders`.',
	},
	'draftOrder.queryDraftOrder': {
		riskLevel: 'read',
		description:
			'Query information of the draft order according to specified conditions. Required access scope * `read_draft_orders`.',
	},
	'draftOrder.sendADraftOrderInvoiceEmail': {
		riskLevel: 'destructive',
		description:
			'Send a specific draft order invoice email to the customer. Required access scope * `write_draft_orders`.',
	},
	'editOrderCombinationInterface.addACustomProduct': {
		riskLevel: 'destructive',
		description:
			'add-a-custom-product. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'editOrderCombinationInterface.addItemsInOrder': {
		riskLevel: 'destructive',
		description:
			'add-items-in-order. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'editOrderCombinationInterface.addProductDiscount': {
		riskLevel: 'destructive',
		description:
			'add-product-discount. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'editOrderCombinationInterface.deleteProductDiscount': {
		riskLevel: 'destructive',
		description:
			'delete-product-discount. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'editOrderCombinationInterface.setItemQuantity': {
		riskLevel: 'destructive',
		description:
			'null. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'editOrderCombinationInterface.startEditing': {
		riskLevel: 'destructive',
		description:
			'null. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'editOrderCombinationInterface.submitEditResults': {
		riskLevel: 'destructive',
		description:
			'Order Editing - Submit Interface. Editing an order is a combination of interfaces (start editing, modify product quantity, add regular product lines, add custom product lines, add product line discounts, remove product line discounts, order editing and submission). You need to call the Edit Order - Start interface to start editing once. If there is an error when calling this interface, an error will be obtained in the return value user_ errors field. If the caller calls the Order Editing and Submit interface incorrectly, they need to check whether the current editing has been updated in the returned order data. If the returned order has no value, they need to query the order list query interface to see if the order data has been updated in this editing. If the data is clear but not updated, You can retry (note: retry requires starting from the order_iditjson order editing interface and calling the entire order editing interface again) Required access scope * `write_orders`.',
	},
	'files.createAFile': {
		riskLevel: 'write',
		description:
			'Create a file. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_files`.',
	},
	'files.deleteAFile': {
		riskLevel: 'destructive',
		description:
			'Delete a file. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_files`.',
	},
	'files.deleteTempStorageFiles': {
		riskLevel: 'destructive',
		description:
			'Delete staging files. You can delete specific staging files via file URLs or perform a bulk deletion based on a file creation time range. Before executing the deletion, the system verifies whether the target files belong to the requesting app or store. Required access scope * `write_files`.',
	},
	'files.getAFile': {
		riskLevel: 'read',
		description:
			'Get information about a specific file. Required access scope * `read_files`.',
	},
	'files.getFiles': {
		riskLevel: 'read',
		description:
			'Get a list of files. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_files`.',
	},
	'files.initiateAFileStagedUpload': {
		riskLevel: 'write',
		description:
			'Initiate a staged upload for multiple files. This API will return the upload credentials necessary for future upload operations. Required access scope * `write_files`.',
	},
	'files.updateAFile': {
		riskLevel: 'write',
		description:
			'Update a file. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_files`.',
	},
	'flashSales.createAFlashSaleActivity': {
		riskLevel: 'write',
		description:
			'Create a flash sale activity. This API is only used to create the activity and configure its basic rules; it does not support setting activity SKU data. Activity SKUs must be maintained separately via the Update SKUs for a flash sale activity (https://developer.shopline.com/docs/admin-rest-api/app-open-api/flash-sales/update-flash-sale-activity-sk-us.md) API. Required access scope * `write_flash_sales`.',
	},
	'flashSales.deleteAFlashSaleActivity': {
		riskLevel: 'destructive',
		description:
			'Delete a specific flash sale activity. Once deleted, the activity and its associated SKU data cannot be recovered. Required access scope * `write_flash_sales`.',
	},
	'flashSales.getAFlashSaleActivityDetail': {
		riskLevel: 'read',
		description:
			'Get the details of a specific flash sale activity. Required access scope * `read_flash_sales`.',
	},
	'flashSales.getAsynchronousTaskFailureRecords': {
		riskLevel: 'read',
		description:
			'Get a paginated list of detailed records for SKUs that failed to update during the execution of an asynchronous SKU update task for a flash sale activity. Required access scope * `read_flash_sales`.',
	},
	'flashSales.getFlashSaleActivities': {
		riskLevel: 'read',
		description:
			'Get a list of flash sale activities. Required access scope * `read_flash_sales`.',
	},
	'flashSales.getFlashSaleActivitySkUs': {
		riskLevel: 'read',
		description:
			'Get a paginated list of SKU data for a specific flash sale activity. Required access scope * `read_flash_sales`.',
	},
	'flashSales.getFlashSaleSkuUpdateTaskResult': {
		riskLevel: 'read',
		description:
			'Get the execution progress and result of an asynchronous SKU update task for a flash sale activity. Required access scope * `read_flash_sales`.',
	},
	'flashSales.updateAFlashSaleActivity': {
		riskLevel: 'write',
		description:
			'Update the basic configuration of a specific flash sale activity. This API does not support updating SKU data. To update SKUs, call the Update SKUs for a flash sale activity (https://developer.shopline.com/docs/admin-rest-api/app-open-api/flash-sales/update-flash-sale-activity-sk-us.md) API. If you pass optional fields as `null` or omit them, the system will retain the existing data without making any updates. If you set optional fields to an empty string (`""`) or an empty array (`[]`), the system will clear the corresponding data. Required access scope * `write_flash_sales`.',
	},
	'flashSales.updateFlashSaleActivitySkUs': {
		riskLevel: 'write',
		description:
			"Update the SKUs for a specific flash sale activity. This API operates in full overwrite mode: among the provided SKUs, existing ones will be updated, and non-existing ones will be added; omitted SKUs will be removed (while the activity's own configuration remains unchanged). We recommend that you call the Get SKUs for a flash sale activity (https://developer.shopline.com/docs/admin-rest-api/app-open-api/flash-sales/get-flash-sale-activity-sk-us.md) API to retrieve and save the current SKU data before making updates. Required access scope * `write_flash_sales`.",
	},
	'fulfillmentService.createFulfillmentLocation': {
		riskLevel: 'destructive',
		description:
			'Create a fulfillment service location. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_fulfillment_service`.',
	},
	'fulfillmentService.createFulfillmentService': {
		riskLevel: 'destructive',
		description:
			'Create a new FulfillmentService Required access scope * `write_fulfillment_service`.',
	},
	'fulfillmentService.deleteFulfillmentService': {
		riskLevel: 'destructive',
		description:
			'Remove an existing FulfillmentService Required access scope * `write_fulfillment_service`.',
	},
	'fulfillmentService.fulfillmentServiceDetails': {
		riskLevel: 'read',
		description:
			'Query fulfillment service Required access scope * `read_fulfillment_service`.',
	},
	'fulfillmentService.fulfillmentServiceList': {
		riskLevel: 'read',
		description:
			'Receive a list of all FulfillmentServices Required access scope * `read_fulfillment_service`.',
	},
	'fulfillmentService.modifyFulfillmentService': {
		riskLevel: 'destructive',
		description:
			'Modify an existing FulfillmentService Required access scope * `write_fulfillment_service`.',
	},
	'fulfillments.batchShippingPlan': {
		riskLevel: 'destructive',
		description:
			'batch-shipping-plan. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_shipping`.',
	},
	'fulfillments.cancelFulfillment': {
		riskLevel: 'destructive',
		description:
			'cancel-fulfillment. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_assigned_fulfillment_orders`.',
	},
	'fulfillments.cancelShipping': {
		riskLevel: 'destructive',
		description:
			'Order shipment cancellation Required access scope * `write_orders`.',
	},
	'fulfillments.createAFulfillmentBasedOnAnOrder': {
		riskLevel: 'destructive',
		description:
			'Create a fulfillment based on a specific order. Required access scope * `write_orders`.',
	},
	'fulfillments.createANewCarrierService': {
		riskLevel: 'destructive',
		description:
			'create-a-new-carrier-service. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_shipping`.',
	},
	'fulfillments.createAnFulfillmentForTheFulfillmentOrderSingleOrBatch': {
		riskLevel: 'destructive',
		description:
			'Create an fulfillment for the fulfillment order ( single or batch ) Required access scope * `write_assigned_fulfillment_orders`.',
	},
	'fulfillments.createFulfillmentShippingLogisticsEvent': {
		riskLevel: 'destructive',
		description:
			'create-fulfillment-shipping-logistics-event. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_assigned_fulfillment_orders`.',
	},
	'fulfillments.createShippingZones': {
		riskLevel: 'destructive',
		description:
			'Bulk setting of logistics freight plans is supported and can be set based on the shipping group dimension. This operation will serve as the latest logistics freight plan, and any previous freight plans will be completely overwritten. Required access scope * `write_shipping`.',
	},
	'fulfillments.deleteFulfillmentDeliveryLogisticsEvent': {
		riskLevel: 'destructive',
		description:
			'delete-fulfillment-delivery-logistics-event. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_assigned_fulfillment_orders`.',
	},
	'fulfillments.fulfillmentAppAcceptsCancellationRequestForShipment': {
		riskLevel: 'destructive',
		description:
			'fulfillment-app-accepts-cancellation-request-for-shipment. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_assigned_fulfillment_orders`.',
	},
	'fulfillments.fulfillmentAppAcceptsRequestToShip': {
		riskLevel: 'destructive',
		description:
			'fulfillment-app-accepts-request-to-ship. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_assigned_fulfillment_orders`.',
	},
	'fulfillments.fulfillmentAppRejectsShipmentCancellationRequest': {
		riskLevel: 'destructive',
		description:
			'fulfillment-app-rejects-shipment-cancellation-request. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_assigned_fulfillment_orders`.',
	},
	'fulfillments.fulfillmentAppRejectsShipmentRequest': {
		riskLevel: 'destructive',
		description:
			'fulfillment-app-rejects-shipment-request. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_assigned_fulfillment_orders`.',
	},
	'fulfillments.fulfillmentAppRequestsShipmentCancellation': {
		riskLevel: 'destructive',
		description:
			'fulfillment-app-requests-shipment-cancellation. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_assigned_fulfillment_orders`.',
	},
	'fulfillments.fulfillmentOrderListQuery': {
		riskLevel: 'read',
		description:
			'Fulfillment order list query. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_assigned_fulfillment_orders`.',
	},
	'fulfillments.fulfillmentOrderReleaseOnholdStatus': {
		riskLevel: 'destructive',
		description:
			'fulfillment-order-release-onhold-status. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_assigned_fulfillment_orders`.',
	},
	'fulfillments.getAllFulfillmentOrders': {
		riskLevel: 'read',
		description:
			'Get all fulfillment orders for a specified order. Required access scope * `read_assigned_fulfillment_orders`.',
	},
	'fulfillments.getAllFulfillmentsForTheFulfillmentOrder': {
		riskLevel: 'read',
		description:
			'get-all-fulfillments-for-the-fulfillment-order. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_assigned_fulfillment_orders`.',
	},
	'fulfillments.getSpecifyFulfillmentOrder': {
		riskLevel: 'read',
		description:
			'Get specify fulfillment order Required access scope * `read_assigned_fulfillment_orders`.',
	},
	'fulfillments.getSpecifyFulfillmentUnderFulfillmentOrder': {
		riskLevel: 'read',
		description:
			'get-specify-fulfillment-under-fulfillment-order. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_assigned_fulfillment_orders`.',
	},
	'fulfillments.modifyAnExistingCarrierService': {
		riskLevel: 'destructive',
		description:
			'modify-an-existing-carrier-service. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_shipping`.',
	},
	'fulfillments.performanceAppointmentMarkerOnhold': {
		riskLevel: 'destructive',
		description:
			'performance-appointment-marker-onhold. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_assigned_fulfillment_orders`.',
	},
	'fulfillments.queryAllFulfillmentsForAnOrder': {
		riskLevel: 'read',
		description:
			'Retrieve all fulfillments for a specific order. Required access scope * `read_assigned_fulfillment_orders`.',
	},
	'fulfillments.queryAllLocalShippingInformation': {
		riskLevel: 'read',
		description:
			'Get all local delivery info Required access scope * `read_shipping`.',
	},
	'fulfillments.queryAllPickupInformation': {
		riskLevel: 'read',
		description:
			'Get all Pickup info. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_shipping`.',
	},
	'fulfillments.queryFulfillmentAndDeliveryLogisticsEvents': {
		riskLevel: 'read',
		description:
			'query-fulfillment-and-delivery-logistics-events. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_assigned_fulfillment_orders`.',
	},
	'fulfillments.queryInventoryAddress': {
		riskLevel: 'read',
		description:
			'query-inventory-address. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_shipping`.',
	},
	'fulfillments.queryNumberOfFulfillment': {
		riskLevel: 'read',
		description:
			'query-number-of-fulfillment. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_assigned_fulfillment_orders`.',
	},
	'fulfillments.reBookTheDateOfTheSale': {
		riskLevel: 'destructive',
		description:
			're-book-the-date-of-the-sale. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_assigned_fulfillment_orders`.',
	},
	'fulfillments.receiveAListOfAllCarrierServices': {
		riskLevel: 'read',
		description:
			'receive-a-list-of-all-carrier-services. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_shipping`.',
	},
	'fulfillments.receiveASingleCarrierService': {
		riskLevel: 'read',
		description:
			'receive-a-single-carrier-service. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_shipping`.',
	},
	'fulfillments.removeAnExistingCarrierService': {
		riskLevel: 'destructive',
		description:
			'remove-an-existing-carrier-service. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_shipping`.',
	},
	'fulfillments.setUpAFulfillmentOrderDeadline': {
		riskLevel: 'destructive',
		description:
			'set-up-a-fulfillment-order-deadline. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_assigned_fulfillment_orders`.',
	},
	'fulfillments.shipAccordingToFulfillmentOrderRequest': {
		riskLevel: 'destructive',
		description:
			'ship-according-to-fulfillment-order-request. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_assigned_fulfillment_orders`.',
	},
	'fulfillments.updateInventoryLocationForFulfillmentOrder': {
		riskLevel: 'destructive',
		description:
			'update-inventory-location-for-fulfillment-order. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_assigned_fulfillment_orders`.',
	},
	'fulfillments.updateTrackingInformation': {
		riskLevel: 'destructive',
		description:
			'Update tracking information for a specific fulfillment. Required access scope * `write_assigned_fulfillment_orders`.',
	},
	'fulfillments.updateTrackingNumber': {
		riskLevel: 'destructive',
		description:
			'Update tracking number. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'giftCards.createGiftCards': {
		riskLevel: 'destructive',
		description:
			'Create a gift card for the store. Required access scope * `write_gift_card`.',
	},
	'giftCards.disableGiftCard': {
		riskLevel: 'destructive',
		description:
			'Disable a gift card in the store. Required access scope * `write_gift_card`.',
	},
	'giftCards.getGiftCardOperationRecords': {
		riskLevel: 'read',
		description:
			'Retrieve a list of operation records for a specific gift card. Required access scope * `read_gift_card`.',
	},
	'giftCards.getGiftCards': {
		riskLevel: 'read',
		description:
			'Get the information of gift cards. Required access scope * `read_gift_card`.',
	},
	'giftCards.queryNumberOfGiftCards': {
		riskLevel: 'read',
		description:
			'Get the count of gift cards in the store. Required access scope * `read_gift_card`.',
	},
	'giftCards.querySingleGiftCard': {
		riskLevel: 'read',
		description:
			'Get the information of a single gift card. Required access scope * `read_gift_card`.',
	},
	'giftCards.sendGiftCardNotificationToPurchaser': {
		riskLevel: 'destructive',
		description:
			"Send a notification to the gift card buyer's valid email. Each gift card is limited to a maximum of one notification per minute. Required access scope * `write_gift_card`.",
	},
	'giftCards.sendGiftCardNotificationToRecipient': {
		riskLevel: 'destructive',
		description:
			"Send a notification to the gift card recipient's valid email. Each gift card is limited to a maximum of one notification per minute. Required access scope * `write_gift_card`.",
	},
	'giftCards.updateGiftCard': {
		riskLevel: 'destructive',
		description:
			'Update the information of a specified gift card in the store. Required access scope * `write_gift_card`.',
	},
	'inventory.adjust': {
		riskLevel: 'destructive',
		description:
			'Adjust the available inventory quantity for a specified inventory item at a specified location. The adjustment is added to or subtracted from the existing available inventory quantity. Required access scope * `write_inventory`.',
	},
	'inventory.basedOnIdQueryLocation': {
		riskLevel: 'read',
		description:
			'Get a location for a store Required access scope * `read_location`.',
	},
	'inventory.disconnectAnInventoryItemFromALocation': {
		riskLevel: 'destructive',
		description:
			'Disconnect an inventory item from a specific location. Required access scope * `write_inventory`.',
	},
	'inventory.getAnInventoryItem': {
		riskLevel: 'read',
		description:
			'Get the detailed information of a single inventory item. Required access scope * `read_inventory`.',
	},
	'inventory.getInventoryItems': {
		riskLevel: 'read',
		description:
			'Get a list of inventory information for specified inventory items. Required access scope * `read_inventory`.',
	},
	'inventory.getInventoryQuantities': {
		riskLevel: 'read',
		description:
			'Get available inventory quantities for the specified inventory items at locations. Required access scope * `read_inventory`.',
	},
	'inventory.getLocations': {
		riskLevel: 'read',
		description:
			'Get all locations for a store. Required access scope * `read_location`.',
	},
	'inventory.linkAnInventoryItemToALocation': {
		riskLevel: 'destructive',
		description:
			'Link an inventory item to a location. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_inventory`.',
	},
	'inventory.setItemInventory': {
		riskLevel: 'destructive',
		description:
			'Set the available inventory quantity for a specified inventory item at a specified location. The provided quantity replaces the existing available inventory quantity. Required access scope * `write_inventory`.',
	},
	'inventory.statisticsNumberOfLocations': {
		riskLevel: 'read',
		description:
			'Retrieve a count of locations Required access scope * `read_location`.',
	},
	'inventory.updateAnInventoryItem': {
		riskLevel: 'destructive',
		description:
			'Update the information of a specified inventory item. Required access scope * `write_inventory`.',
	},
	'inventoryLocation.changeTheDefaultInventoryLocation': {
		riskLevel: 'destructive',
		description:
			'Change the default inventory location of a store. Required access scope * `write_shipping`.',
	},
	'inventoryLocation.createLocation': {
		riskLevel: 'destructive',
		description:
			'Create an inventory location for product inventory management in a store. Required access scope * `write_shipping`.',
	},
	'inventoryLocation.deleteAnInventoryLocation': {
		riskLevel: 'destructive',
		description:
			'Delete a specified inventory location. Required access scope * `write_shipping`.',
	},
	'inventoryLocation.disableAnInventoryLocation': {
		riskLevel: 'destructive',
		description:
			'Disable a specified inventory location. Required access scope * `write_shipping`.',
	},
	'inventoryLocation.enableAnInventoryLocation': {
		riskLevel: 'destructive',
		description:
			'Enable a specified inventory location for inventory management. Required access scope * `write_shipping`.',
	},
	'inventoryLocation.getOneOrMoreInventoryLocations': {
		riskLevel: 'read',
		description:
			'Get the information of one or more inventory locations based on specified location IDs. Required access scope * `read_shipping`.',
	},
	'inventoryLocation.updateInventoryLocation': {
		riskLevel: 'destructive',
		description:
			'Update the information of an existing location, including location name and address. Required access scope * `write_shipping`.',
	},
	'localizations.addStoreLanguages': {
		riskLevel: 'write',
		description:
			'Add language options to the store that customers can select and use. Required access scope * `write_store_information`.',
	},
	'localizations.deleteStoreLanguages': {
		riskLevel: 'destructive',
		description:
			'Delete some store languages that are currently in use. Required access scope * `write_translation`.',
	},
	'localizations.deleteStoreTranslations': {
		riskLevel: 'destructive',
		description:
			"Delete a store's translation data. Required access scope * `write_translation`.",
	},
	'localizations.getStoreLanguages': {
		riskLevel: 'read',
		description:
			'Get store languages. You can use this API to retrieve the list of languages currently in use in the store, as well as the default language. Required access scope * `read_translation`.',
	},
	'localizations.getStoreTranslationData': {
		riskLevel: 'read',
		description:
			"Get a store's translation data. Required access scope * `read_translation`.",
	},
	'localizations.queryStoreSAvailableLanguages': {
		riskLevel: 'read',
		description:
			'Query the list of available languages for customers in the store. You can use this API to query all available languages for the store, including both currently active and inactive languages. Required access scope * `read_translation`.',
	},
	'localizations.queryStoreTranslationDataInBulk': {
		riskLevel: 'read',
		description:
			"Get a store's translation data in bulk. Required access scope * `read_translation`.",
	},
	'localizations.updateStoreTranslationData': {
		riskLevel: 'write',
		description:
			"Update a store's translation data. Required access scope * `write_translation`.",
	},
	'mainStationPromotionalActivity.queryAutomaticDiscountActivity': {
		riskLevel: 'read',
		description:
			'Get a list of automatic discounts matching the specified conditions. Required access scope * `read_discounts`.',
	},
	'mainStationPromotionalActivity.queryDiscountCode': {
		riskLevel: 'read',
		description:
			'Get a list of discount codes matching the specified conditions. Required access scope * `read_discounts`.',
	},
	'marketingAutomation.processStatisticsSynchronization': {
		riskLevel: 'write',
		description:
			'batch sync flow data. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_marketing_event`.',
	},
	'marketingEvents.createCampaignSummaryData': {
		riskLevel: 'write',
		description:
			'Create or add promotion summary data Required access scope * `write_marketing_event`.',
	},
	'marketingEvents.createMarketingEvents': {
		riskLevel: 'write',
		description:
			'create-marketing-events. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_marketing_event`.',
	},
	'marketingEvents.createMarketingExpansion': {
		riskLevel: 'write',
		description:
			'create-marketing-expansion. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_marketing_event`.',
	},
	'marketingEvents.deleteMarketingEvents': {
		riskLevel: 'destructive',
		description:
			'delete-marketing-events. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_marketing_event`.',
	},
	'marketingEvents.massSyncMarketingEventStatistics': {
		riskLevel: 'write',
		description:
			'Bulk sync marketing event statistics (Create marketing engagement) Required access scope * `write_marketing_event`.',
	},
	'marketingEvents.queryIndividualMarketingEvents': {
		riskLevel: 'read',
		description:
			'query-individual-marketing-events. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_marketing_event`.',
	},
	'marketingEvents.queryMarketingEventsList': {
		riskLevel: 'read',
		description:
			'query-marketing-events-list. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_marketing_event`.',
	},
	'marketingEvents.queryNumberOfMarketingEvents': {
		riskLevel: 'read',
		description:
			'query-number-of-marketing-events. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_marketing_event`.',
	},
	'marketingEvents.updateMarketingEvents': {
		riskLevel: 'write',
		description:
			'update-marketing-events. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_marketing_event`.',
	},
	'marketingEvents.updateMarketingExpansion': {
		riskLevel: 'write',
		description:
			'update-marketing-expansion. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_marketing_event`.',
	},
	'markets.addProductsToTheMarket': {
		riskLevel: 'write',
		description:
			'Add products to a specific market in bulk. Required access scope * `write_products`.',
	},
	'markets.getMarketLocationInventoryConfiguration': {
		riskLevel: 'read',
		description:
			'Get inventory location configurations for one or more markets, including whether market inventory is enabled and the list of specified inventory location IDs. Required access scope * `read_inventory`.',
	},
	'markets.getMarketsPublishedProducts': {
		riskLevel: 'read',
		description:
			'Get a list of published product details for a specified market. Required access scope * `read_products`.',
	},
	'markets.marketCurrencyUpdate': {
		riskLevel: 'write',
		description:
			'market-currency-update. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_markets`.',
	},
	'markets.queryMarketList': {
		riskLevel: 'read',
		description:
			'Query markets (https://help.shopline.com/hc/en-001/articles/27936284578585-Markets-Management-Overview) created for the store. Required access scope * `read_markets`.',
	},
	'markets.queryTheMarketPriceOfTheVariant': {
		riskLevel: 'read',
		description:
			'Get the product variant prices in the markets corresponding to specific countries or regions. Required access scope * `read_products`.',
	},
	'markets.queryTheMarketPriceRangesOfTheProduct': {
		riskLevel: 'read',
		description:
			'Get the product price ranges in the markets corresponding to specific countries or regions. Required access scope * `read_products`.',
	},
	'markets.queryTheMarketPublishedOfTheProduct': {
		riskLevel: 'read',
		description:
			'Get the publication status of the product in the markets corresponding to specific countries or regions. Required access scope * `read_products`.',
	},
	'markets.removeMarketProducts': {
		riskLevel: 'destructive',
		description:
			'Remove products from a specific market in bulk. Required access scope * `write_products`.',
	},
	'markets.returnsAMarketResourceById': {
		riskLevel: 'read',
		description:
			'returns-a-market-resource-by-id. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_markets`.',
	},
	'markets.updateMarketLocationInventoryConfiguration': {
		riskLevel: 'write',
		description:
			'Update inventory location configurations for a specified market, including whether market inventory is enabled and the list of specified inventory location IDs. Required access scope * `write_inventory`.',
	},
	'metafieldDefinition.createAMetafieldDefinition': {
		riskLevel: 'write',
		description:
			'Create a metafield definition for a specific resource, such as products or orders.',
	},
	'metafieldDefinition.deleteAMetafieldDefinition': {
		riskLevel: 'destructive',
		description:
			'Delete a metafield definition. SHOPLINE applies this operation to the authenticated store.',
	},
	'metafieldDefinition.getAMetafieldDefinition': {
		riskLevel: 'read',
		description:
			'Get the information of a metafield definition under a specific resource, such as products or orders.',
	},
	'metafieldDefinition.getMetafieldDefinitions': {
		riskLevel: 'read',
		description:
			'Get a list of metafield definitions. Specify query parameters to limit and filter the results.',
	},
	'metafieldDefinition.updateAMetafieldDefinition': {
		riskLevel: 'write',
		description:
			'Update a metafield definition for a specific resource, such as products or orders.',
	},
	'metafields.createAMetafieldForAResource': {
		riskLevel: 'write',
		description:
			'Create a metafield for a resource. SHOPLINE applies this operation to the authenticated store.',
	},
	'metafields.createAMetafieldForTheStore': {
		riskLevel: 'write',
		description:
			'Create a metafield for the store. SHOPLINE applies this operation to the authenticated store.',
	},
	'metafields.deleteAMetafield': {
		riskLevel: 'destructive',
		description:
			'Delete a metafield. SHOPLINE applies this operation to the authenticated store.',
	},
	'metafields.deleteAStoreMetafield': {
		riskLevel: 'destructive',
		description: 'Delete a metafield in the store.',
	},
	'metafields.getAMetafieldForAResource': {
		riskLevel: 'read',
		description:
			'Get a metafield for a resource. SHOPLINE applies this operation to the authenticated store.',
	},
	'metafields.getAStoreMetafield': {
		riskLevel: 'read',
		description: 'Get the information of a specific metafield in the store.',
	},
	'metafields.getMetafieldsForAResource': {
		riskLevel: 'read',
		description:
			'Get a list of metafields for a resource. Specify query parameters to limit and filter the results.',
	},
	'metafields.getStoreMetafields': {
		riskLevel: 'read',
		description: 'Get a list of metafields of the store.',
	},
	'metafields.getTheMetafieldCountForAResource': {
		riskLevel: 'read',
		description: 'Get the total number of metafields for a specific resource.',
	},
	'metafields.getTheStoreMetafieldCount': {
		riskLevel: 'read',
		description: 'Get the count of the metafields in the store.',
	},
	'metafields.operateMetafieldsInBulk': {
		riskLevel: 'destructive',
		description:
			'Create or update metafields in bulk. If the metafield does not exist, it will be created; if it exists, it will be updated with the new data.',
	},
	'metafields.updateAMetafieldForAResource': {
		riskLevel: 'write',
		description: 'Update a metafield for a resource with a specific ID。.',
	},
	'metafields.updateAStoreMetafield': {
		riskLevel: 'write',
		description: 'Update a metafield for the store.',
	},
	'metaobject.createAMetaobject': {
		riskLevel: 'write',
		description:
			'Create a metaobject. You must create a metaobject definition (https://developer.shopline.com/docs/admin-rest-api/metaobjects/metaobject-definition/create-metaobject-definition.md?lang=en) before calling this endpoint. Required access scope * `write_metaobjects`.',
	},
	'metaobject.deleteAMetaobject': {
		riskLevel: 'destructive',
		description:
			'Delete a metaobject. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_metaobjects`.',
	},
	'metaobject.getAMetaobject': {
		riskLevel: 'read',
		description:
			'Get a metaobject. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_metaobjects`.',
	},
	'metaobject.getMetaobjects': {
		riskLevel: 'read',
		description:
			'Get a list of metaobjects. Required access scope * `read_metaobjects`.',
	},
	'metaobject.updateAMetaobject': {
		riskLevel: 'write',
		description:
			'Update a metaobject. Optional parameters: If a parameter is omitted, the existing value is retained. If a specific value is provided, the field is updated accordingly. Note that empty values are not supported. Required access scope * `write_metaobjects`.',
	},
	'metaobjectDefinition.createMetaobjectDefinition': {
		riskLevel: 'write',
		description:
			'Create a metaobject definition. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_metaobjects`.',
	},
	'metaobjectDefinition.deleteAMetaobjectDefinition': {
		riskLevel: 'destructive',
		description:
			'Delete a metaobject definition. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_metaobjects`.',
	},
	'metaobjectDefinition.getMetaobjectDefinitions': {
		riskLevel: 'read',
		description:
			'Get a list of metaobject definitions. Required access scope * `read_metaobjects`.',
	},
	'metaobjectDefinition.queryASingleMetaObjectDefinition': {
		riskLevel: 'read',
		description:
			'Get a metaobject definition. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_metaobjects`.',
	},
	'metaobjectDefinition.updateAMetaobjectDefintion': {
		riskLevel: 'write',
		description:
			'Update a metaobject definition. Optional parameters: If omitted, the existing value is retained; if provided, the field is updated; if empty, the value is cleared. Required access scope * `write_metaobjects`.',
	},
	'orderArchives.cancelOrderArchive': {
		riskLevel: 'destructive',
		description:
			'Opens a closed order. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'orderArchives.orderArchive': {
		riskLevel: 'destructive',
		description:
			'Closes an open order. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'orders.addRiskFraud': {
		riskLevel: 'destructive',
		description:
			'add-risk-fraud. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'orders.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel order. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'orders.count': {
		riskLevel: 'read',
		description:
			'Retrieve the count of orders based on the specified parameters. Required access scope * `read_orders`.',
	},
	'orders.create': {
		riskLevel: 'destructive',
		description:
			'Create an order. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'orders.delete': {
		riskLevel: 'destructive',
		description:
			"Deletes an order. Orders that interact with an online gateway can't be deleted Required access scope * `write_orders`.",
	},
	'orders.deleteAllRiskFraudRelatedToTheOrder': {
		riskLevel: 'destructive',
		description:
			'delete-all-risk-fraud-related-to-the-order. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'orders.estimateRefund': {
		riskLevel: 'read',
		description:
			'order-refund-trial. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'orders.getFraudRisksForAnOrder': {
		riskLevel: 'read',
		description:
			'Get a list of fraud risks for a specific order. Required access scope * `read_orders`.',
	},
	'orders.getOrderAttributionInBulk': {
		riskLevel: 'read',
		description:
			'Get a list of attribution details based on the specified order IDs. Required access scope * `read_orders`.',
	},
	'orders.getRefundsAssociatedWithAnOrder': {
		riskLevel: 'read',
		description:
			'Get refunds for a specified order. Required access scope * `read_orders`.',
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			'Get order details in bulk based on specified request information. For example, you can get orders by the order creation time or update time, or specify an order ID to get details for a single order. Required access scope * `read_orders`.',
	},
	'orders.listRefunds': {
		riskLevel: 'read',
		description:
			'Get a list of refunds based on specified criteria. Required access scope * `read_orders`.',
	},
	'orders.queryOrderSpecifyOfYourMoneyBackOrder': {
		riskLevel: 'read',
		description:
			'query-order-specify-of-your-money-back-order. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_orders`.',
	},
	'orders.queryRiskFraudForOrderSpecify': {
		riskLevel: 'read',
		description:
			'query-risk-fraud-for-order-specify. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_orders`.',
	},
	'orders.refund': {
		riskLevel: 'destructive',
		description:
			'order-refund. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'orders.removeTheSpecifyOfTheOrderRiskFraud': {
		riskLevel: 'destructive',
		description:
			'remove-the-specify-of-the-order-risk-fraud. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'orders.sendAnOrderInvoiceEmail': {
		riskLevel: 'destructive',
		description:
			'Send an invoice email for a specified order. Each order is limited to five attempts within one calendar day. Required access scope * `write_orders`.',
	},
	'orders.update': {
		riskLevel: 'destructive',
		description:
			'Update information for a specified order. If the field is passed with an empty value, or not passed at all, it means the information of this field will not be updated. Required access scope * `write_orders`.',
	},
	'orders.updateOrderRiskFraud': {
		riskLevel: 'destructive',
		description:
			'update-order-risk-fraud. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'page.countTheNumberOfCustomPages': {
		riskLevel: 'read',
		description:
			'Query the number of custom pages Required access scope * `read_page`.',
	},
	'page.createACustomPage': {
		riskLevel: 'write',
		description:
			'Create a custom page for the store. Required access scope * `write_page`.',
	},
	'page.deleteACustomPage': {
		riskLevel: 'destructive',
		description:
			'Delete a specified custom page. Required access scope * `write_page`.',
	},
	'page.getCustomPages': {
		riskLevel: 'read',
		description:
			'Get a paginated list of custom pages by applying multiple filtering conditions. Required access scope * `read_page`.',
	},
	'page.queryPageSDetailInformation': {
		riskLevel: 'read',
		description:
			'Supports querying custom page details by page ID (returns custom route) Required access scope * `read_page`.',
	},
	'page.updateACustomPage': {
		riskLevel: 'write',
		description:
			'Update a specified custom page for the store. Required access scope * `write_page`.',
	},
	'payments.createPaymentSlip': {
		riskLevel: 'destructive',
		description:
			'create-payment-slip. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'payments.queryPaymentSettings': {
		riskLevel: 'read',
		description:
			'query-payment-settings. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'payments.queryStorePaymentChannels': {
		riskLevel: 'read',
		description:
			'query-store-payment-channels. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_store_information`.',
	},
	'payments.updatePaymentSlip': {
		riskLevel: 'destructive',
		description:
			'update-payment-slip. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_orders`.',
	},
	'policy.queryPolicyPageInformation': {
		riskLevel: 'read',
		description:
			'Query information of the store policies page (https://help.shopline.com/hc/en-001/articles/4406084105369-Boosting-Trust-and-Sales-with-Clear-Store-Policies). The returned list includes the main content, creation time, handle, and other details for different policy pages, such as Refund Policy and Privacy Policy. Required access scope * `read_shop_policy`.',
	},
	'policy.updateAStorePolicyPage': {
		riskLevel: 'write',
		description:
			'Update information of a store policy page (https://help.shopline.com/hc/en-001/articles/4406084105369-Boosting-Trust-and-Sales-with-Clear-Store-Policies), including the main content, handle, and other details. Required access scope * `write_shop_policy`.',
	},
	'priceRule.createAPriceRuleOfACodeDiscount': {
		riskLevel: 'write',
		description:
			'Create a discount code price rule. Supported discount types include fixed amount, percentage, Buy X Get Y, and free shipping. Required access scope * `write_discounts`.',
	},
	'priceRule.deleteExistingPriceRule': {
		riskLevel: 'destructive',
		description:
			'Remove PRICERULE according to id Required access scope * `write_price_rules`.',
	},
	'priceRule.getAPriceRuleOfACodeDiscount': {
		riskLevel: 'read',
		description:
			'Get a discount code price rule. Supported discount types include fixed amount, percentage, Buy X Get Y, and free shipping. Required access scope * `read_price_rules`.',
	},
	'priceRule.retrieveAllPriceRulesCounts': {
		riskLevel: 'read',
		description:
			'Ask PRICERULE pcs. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_price_rules`.',
	},
	'priceRule.retrievePriceRulesList': {
		riskLevel: 'read',
		description:
			'Get a paginated list of discount code price rules for the store. Required access scope * `read_discounts`.',
	},
	'priceRule.updateSalesChannelsForAPriceRule': {
		riskLevel: 'write',
		description:
			'Update the applicable sales channels for the price rule of a discount. Required access scope * `write_price_rules`.',
	},
	'priceRule.updateThePriceRuleOfACodeDiscount': {
		riskLevel: 'write',
		description:
			'Update a discount code price rule. Supported discount types include fixed amount, percentage, Buy X Get Y, and free shipping. Required access scope * `write_price_rules`.',
	},
	'productImages.createAProductImage': {
		riskLevel: 'write',
		description:
			'Create a product image associated with the specified product. Required access scope * `write_products`.',
	},
	'productImages.deleteAProductImage': {
		riskLevel: 'destructive',
		description:
			'Delete a product image. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_products`.',
	},
	'productImages.getAProductImage': {
		riskLevel: 'read',
		description:
			'Get a product image. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_products`.',
	},
	'productImages.getProductImages': {
		riskLevel: 'read',
		description:
			'Get a list of images for a product. Required access scope * `read_products`.',
	},
	'productImages.getTheCountOfImagesForAProduct': {
		riskLevel: 'read',
		description:
			'Get the count of images for a product. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_products`.',
	},
	'productImages.updateImageInformation': {
		riskLevel: 'write',
		description:
			'Update the image information about a specific product. Required access scope * `write_products`.',
	},
	'products.count': {
		riskLevel: 'read',
		description:
			'Get the quantity of all products in the store or those that meet specified conditions. If no query parameters are specified, it will query the total quantity of products in the store by default. Required access scope * `read_products`.',
	},
	'products.create': {
		riskLevel: 'write',
		description:
			'Create a new product in the store. :::tip{title="TIP"} The API does not support direct management of product SEO information. Product SEO details are managed via metafields. For operation instructions, refer to Editing SEO information for the corresponding resource page through metafield\'s Open API (https://developer.shopline.com/docs/apps/shopline-metafields/overview#metafields-seo-data-optimization). When creating a product via this API, the initial value for `seoTitle` is assigned through `title`, and the initial value for `seoDescription` is assigned through `body_html`. ::: Required access scope * `write_products`.',
	},
	'products.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a product by its ID. Required access scope * `write_products`.',
	},
	'products.get': {
		riskLevel: 'read',
		description:
			'Get the information of the specified product. Required access scope * `read_products`.',
	},
	'products.getHotProductOptions': {
		riskLevel: 'read',
		description:
			"Get the store's top-selling product options, and return the option list sorted in descending order by the total product count per option. Required access scope * `read_products`.",
	},
	'products.getStandardProductTaxonomyCategories': {
		riskLevel: 'read',
		description:
			'Get the standard product category information of SHOPLINE. The category framework is based on the Google product taxonomy (https://support.google.com/merchants/answer/6324436?hl=en). The API supports precise filtering and querying by standard product category ID or English name, and returns complete attributes such as category hierarchy, parent-child node relationships, and node type (root or leaf node), meeting the business needs of product category management. Required access scope * `read_products`.',
	},
	'products.list': {
		riskLevel: 'read',
		description:
			'Get products based on the specified conditions. Required access scope * `read_products`.',
	},
	'products.update': {
		riskLevel: 'write',
		description:
			'Update a product in the store. You can use this API to update the product status, product title, and other product-related information. Required access scope * `write_products`.',
	},
	'redirect.createARedirect': {
		riskLevel: 'write',
		description:
			'Create a redirect. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_content`.',
	},
	'redirect.getAListOfRedirect': {
		riskLevel: 'read',
		description:
			'Query redirection list. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_content`.',
	},
	'redirect.querySingleRedirectDetails': {
		riskLevel: 'read',
		description:
			'Query the details of a single redirection Required access scope * `write_content`.',
	},
	'redirect.removeARedirect': {
		riskLevel: 'destructive',
		description:
			'Remove individual redirects Required access scope * `write_content`.',
	},
	'redirect.statisticalRedirectQuantity': {
		riskLevel: 'read',
		description:
			'Redirect Count Statistics Required access scope * `write_content`.',
	},
	'redirect.updateRedirect': {
		riskLevel: 'write',
		description:
			'Update a single redirect Required access scope * `write_content`.',
	},
	'returns.closeReturn': {
		riskLevel: 'destructive',
		description:
			'close-return. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_return`.',
	},
	'returns.createAReturn': {
		riskLevel: 'destructive',
		description:
			'Open API to create return orders Required access scope * `write_return`.',
	},
	'returns.createAReturnFulfillment': {
		riskLevel: 'destructive',
		description:
			'create-a-return-fulfillment. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_return`.',
	},
	'returns.queryReturnFulfillment': {
		riskLevel: 'read',
		description:
			'Query return shipment order Required access scope * `read_returns`.',
	},
	'returns.queryReturnFulfillmentOrder': {
		riskLevel: 'read',
		description:
			'Query return fulfillment order Required access scope * `read_returns`.',
	},
	'returns.queryReturns': {
		riskLevel: 'read',
		description:
			'Query the corresponding return order details based on the provided return order ID or order ID. Required access scope * `read_returns`.',
	},
	'returns.updateLogisticsInformationForAReturnFulfillment': {
		riskLevel: 'destructive',
		description:
			'update-logistics-information-for-a-return-fulfillment. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_return`.',
	},
	'salesPlanGroup.addProductsToASalesPlanGroup': {
		riskLevel: 'write',
		description:
			'Add products to a sales plan group. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_selling_plan_group`.',
	},
	'salesPlanGroup.createASalesPlanGroup': {
		riskLevel: 'write',
		description:
			'create-a-sales-plan-group. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_selling_plan_group`.',
	},
	'salesPlanGroup.deleteASalesPlanGroup': {
		riskLevel: 'destructive',
		description:
			'Delete a sales plan group. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_selling_plan_group`.',
	},
	'salesPlanGroup.getTheSalesPlanGroupTotalNumber': {
		riskLevel: 'read',
		description:
			'get-the-sales-plan-group-total-number. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_selling_plan_group`.',
	},
	'salesPlanGroup.queryMultipleSellingPrograms': {
		riskLevel: 'read',
		description:
			'query-multiple-selling-programs. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_selling_plan_group`.',
	},
	'salesPlanGroup.querySalesProgramGroupDetails': {
		riskLevel: 'read',
		description:
			'query-sales-program-group-details. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_selling_plan_group`.',
	},
	'salesPlanGroup.removeProductsFromASalesPlanGroup': {
		riskLevel: 'destructive',
		description:
			'Remove products from a sales plan group. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_selling_plan_group`.',
	},
	'salesPlanGroup.updateSalesPlanGroup': {
		riskLevel: 'write',
		description:
			'update-sales-plan-group. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_selling_plan_group`.',
	},
	'scriptTag.createAScriptTag': {
		riskLevel: 'write',
		description:
			'Create a new SCRIPT TAG. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_script_tags`.',
	},
	'scriptTag.deleteScriptTag': {
		riskLevel: 'destructive',
		description:
			'Remove one SCRIPT TAG. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_script_tags`.',
	},
	'scriptTag.queryASingleScriptTag': {
		riskLevel: 'read',
		description:
			'Query a single script tag Required access scope * `read_script_tags`.',
	},
	'scriptTag.queryScriptTagList': {
		riskLevel: 'read',
		description:
			'Ask all SCRIPT TAG list. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_script_tags`.',
	},
	'scriptTag.queryTheNumberOfScriptTags': {
		riskLevel: 'read',
		description:
			'Ask all SCRIPT TAG quantity Required access scope * `read_script_tags`.',
	},
	'scriptTag.updateScriptTag': {
		riskLevel: 'write',
		description:
			'Update one SCRIPT TAG. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_script_tags`.',
	},
	'shoplinePayments.getAccountBalance': {
		riskLevel: 'read',
		description:
			'Get the account balance information for a SHOPLINE Payments merchant. Required access scope * `read_payment`.',
	},
	'shoplinePayments.getBillingRecords': {
		riskLevel: 'read',
		description:
			'Get billing records of the SHOPLINE Payments account. Required access scope * `read_payment`.',
	},
	'shoplinePayments.getMerchants': {
		riskLevel: 'read',
		description:
			'Get the basic information of all SHOPLINE Payments merchants activated by the store. Required access scope * `read_payment`.',
	},
	'shoplinePayments.getPayouts': {
		riskLevel: 'read',
		description:
			"Get the payout records of the store. A payout refers to the transfer of funds from the SHOPLINE Payments account to the store's bank account. Required access scope * `read_payment`.",
	},
	'shoplinePayments.payout': {
		riskLevel: 'read',
		description:
			'Query detail of specified withdraw record. Does not support POS currently. Required access scope * `read_payment`.',
	},
	'shoplinePayments.queryStoreTransactionRecords': {
		riskLevel: 'read',
		description:
			"Get a store's transaction records, including records of payments, refunds, and disputes. Required access scope * `read_payment`.",
	},
	'sizeChart.batchDeleteSizechart': {
		riskLevel: 'destructive',
		description:
			'Batch delete sizechart. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_product_sizechart`.',
	},
	'sizeChart.createASizeChart': {
		riskLevel: 'write',
		description:
			'Create a size chart to introduce the size information of your products to your customers. Required access scope * `write_product_sizechart`.',
	},
	'sizeChart.queryProductSizeDataInBatch': {
		riskLevel: 'read',
		description:
			'Query the product size data in batch maintained in the size chart app. Required access scope * `read_product_sizechart`.',
	},
	'sizeChart.updateASizeChart': {
		riskLevel: 'write',
		description:
			'Update a size chart. After the update, the product sizes will prioritize displaying the latest data. Required access scope * `write_product_sizechart`.',
	},
	'smartSearchRecommendations.queryTheDisplaySettingsForTheSearchNoResultRecommendationComponent':
		{
			riskLevel: 'read',
			description:
				'Get the product recommendation display settings configured for the zero-search-results page of the current store. Required access scope * `read_products`.',
		},
	'smartSearchRecommendations.updateTheDisplaySettingsForTheSearchNoResultRecommendationComponent':
		{
			riskLevel: 'write',
			description:
				'Update the product recommendation display settings configured for the zero-search-results page of the current store. Required access scope * `write_products`.',
		},
	'store.get': {
		riskLevel: 'read',
		description:
			"Query a store's information, including the store ID, store name, primary domain, currency, and other details. Required access scope * `read_store_information`.",
	},
	'store.getAStaffMember': {
		riskLevel: 'read',
		description:
			'Get the information of a specific staff member in the store. Required access scope * `read_store_staff`.',
	},
	'store.getAStoreOperationLog': {
		riskLevel: 'read',
		description:
			'Get information of a specific store operation log. Required access scope * `read_store_log`.',
	},
	'store.getActiveStorePlans': {
		riskLevel: 'read',
		description:
			'Get active store plans (https://www.shopline.com/pricing), including the current plan and the next period plan (if any). - Current plan: A store plan that is successfully activated and currently within its billing cycle. - Next plan: A store plan that has been successfully activated and is pending the start of its billing cycle. Required access scope * `read_store_metrics`.',
	},
	'store.getAllStoreStaffMembers': {
		riskLevel: 'read',
		description:
			'Query the information of all store members. Required access scope * `read_store_staff`.',
	},
	'store.getStoreOperationLogCount': {
		riskLevel: 'read',
		description:
			'Get the store operation log count within a specific time range. You can filter by timestamp, resource type, and event type. Required access scope * `read_store_log`.',
	},
	'store.getStoreOperationLogs': {
		riskLevel: 'read',
		description:
			'Get a list of store operation logs based on specific conditions. You can filter by timestamp, resource type, event type, and more. Required access scope * `read_store_log`.',
	},
	'store.queryStoreSettlementCurrency': {
		riskLevel: 'read',
		description:
			'Get a list of currencies enabled on a shop Required access scope * `read_orders`.',
	},
	'subscriptionOrder.cancelSubscriptionContract': {
		riskLevel: 'destructive',
		description:
			'cancel-subscription-contract. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_subscription_contracts`.',
	},
	'subscriptionOrder.createYourOrderAsSoonAsYourSubscriptionContractIsCreated':
		{
			riskLevel: 'destructive',
			description:
				'create-your-order-as-soon-as-your-subscription-contract-is-created. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_subscription_contracts`.',
		},
	'subscriptionOrder.editSubscriptionContractInformation': {
		riskLevel: 'destructive',
		description:
			'edit-subscription-contract-information. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_subscription_contracts`.',
	},
	'subscriptionOrder.querySubscriptionContractDetails': {
		riskLevel: 'read',
		description:
			'query a subscription contract Required access scope * `read_subscription_contracts`.',
	},
	'subscriptionOrder.querySubscriptionContractList': {
		riskLevel: 'read',
		description:
			'query-subscription-contract-list. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_subscription_contracts`.',
	},
	'subscriptionOrder.reviseNextBillTime': {
		riskLevel: 'destructive',
		description:
			'revise-next-bill-time. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_subscription_contracts`.',
	},
	'subscriptionOrder.skipTheNextBill': {
		riskLevel: 'destructive',
		description:
			'skip-the-next-bill. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_subscription_contracts`.',
	},
	'tax.deleteTaxChannel': {
		riskLevel: 'destructive',
		description:
			'delete-tax-channel. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_checkouts`.',
	},
	'tax.queryAllTaxInformationInTheStore': {
		riskLevel: 'read',
		description:
			'query-all-tax-information-in-the-store. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_shipping`.',
	},
	'tax.queryCountryNumberOfTaxAlreadyConfiguredInStores': {
		riskLevel: 'read',
		description:
			'query-country-number-of-tax-already-configured-in-stores. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_shipping`.',
	},
	'tax.queryQuantityOfAllStateProvincesInACountry': {
		riskLevel: 'read',
		description:
			'query-quantity-of-all-state-provinces-in-a-country. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_shipping`.',
	},
	'tax.querySpecifyAllStateProvinceInformationUnderTheCountry': {
		riskLevel: 'read',
		description:
			'query-specify-all-state-province-information-under-the-country. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_shipping`.',
	},
	'tax.querySpecifyTaxInformationFromTheCountry': {
		riskLevel: 'read',
		description:
			'query-specify-tax-information-from-the-country. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_shipping`.',
	},
	'tax.queryStateProvinceInformation': {
		riskLevel: 'read',
		description:
			'query-state-province-information. SHOPLINE applies this operation to the authenticated store. Required access scope * `read_shipping`.',
	},
	'tax.queryTaxChannel': {
		riskLevel: 'read',
		description:
			'query-tax-channel. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_checkouts`.',
	},
	'tax.updateTaxChannel': {
		riskLevel: 'destructive',
		description:
			'update-tax-channel. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_checkouts`.',
	},
	'taxonomyCollection.createATaxonomyCollectionNode': {
		riskLevel: 'write',
		description:
			'Create taxonomy collection node information based on the collection. If the parent node is not specified, the node will be used as the root node. Required access scope * `write_products`.',
	},
	'taxonomyCollection.deleteATaxonomyCollectionNode': {
		riskLevel: 'destructive',
		description:
			'Delete a taxonomy collection node. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_products`.',
	},
	'taxonomyCollection.getATaxonomyCollectionNode': {
		riskLevel: 'read',
		description:
			'Get the taxonomy collection node information based on the node ID. Required access scope * `read_products`.',
	},
	'taxonomyCollection.getAllStoreTaxonomyCollectionNodes': {
		riskLevel: 'read',
		description:
			'Get the complete list of taxonomy collection nodes for a store. Required access scope * `read_products`.',
	},
	'taxonomyCollection.getChildTaxonomyCollectionNodes': {
		riskLevel: 'read',
		description:
			'Get child taxonomy collection nodes by node ID. Required access scope * `read_products`.',
	},
	'taxonomyCollection.getTaxonomyCollectionNodes': {
		riskLevel: 'read',
		description:
			'Get the optimal taxonomy collection nodes for specific products. The selection criteria are as follows: First, select the taxonomy collection whose root node ranks first, then select the node path with the greatest depth. If multiple paths have the same depth, select the path whose child node ranks higher. Required access scope * `read_products`.',
	},
	'taxonomyCollection.updateATaxonomyCollectionNode': {
		riskLevel: 'write',
		description:
			'Update a taxonomy collection node. You can use this interface to change the taxonomy collection node associated with a collection and adjust the hierarchical relationship of nodes. If the parent node is not specified, the node will be used as the root node. Required access scope * `write_products`.',
	},
	'theme.createTheme': {
		riskLevel: 'write',
		description:
			'create theme api. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_themes`.',
	},
	'theme.deleteTheme': {
		riskLevel: 'destructive',
		description:
			'Delete existing theme. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_content`.',
	},
	'theme.getASingleTheme': {
		riskLevel: 'read',
		description:
			"Get a theme's details by its unique ID. Required access scope * `read_content`.",
	},
	'theme.getAllThemes': {
		riskLevel: 'read',
		description:
			'Get information about all themes in the store. Required access scope * `read_content`.',
	},
	'theme.updateTheme': {
		riskLevel: 'write',
		description:
			'Update the theme. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_content`.',
	},
	'thirdPartyLoginConfiguration.deleteTheThirdPartyLoginConfigurationOfStore': {
		riskLevel: 'destructive',
		description:
			'Deletes the third-party login configuration in the store. Required access scope * `write_customers`.',
	},
	'thirdPartyLoginConfiguration.retrieveAListOfThirdPartyLoginConfigurationsOfStore':
		{
			riskLevel: 'read',
			description:
				'Returns the third-party login configuration in the store. Required access scope * `read_customers`.',
		},
	'thirdPartyLoginConfiguration.updateTheThirdPartyLoginConfigurationOfStore': {
		riskLevel: 'write',
		description:
			'Creates or updates the third-party login configuration in the store. Required access scope * `write_customers`.',
	},
	'transactionList.getOrderPayment': {
		riskLevel: 'read',
		description:
			'Retrieves a list of transactions. Required access scope * `read_orders`.',
	},
	'transactionList.getOrderTransactions': {
		riskLevel: 'read',
		description:
			'Retrieve all transactions for a specific order, or retrieve a single order transaction. Required access scope * `read_orders`.',
	},
	'variants.createAVariant': {
		riskLevel: 'write',
		description:
			'Create a variant for the specified product. Required access scope * `write_products`.',
	},
	'variants.deleteAVariant': {
		riskLevel: 'destructive',
		description:
			'Delete a variant by ID. SHOPLINE applies this operation to the authenticated store. Required access scope * `write_products`.',
	},
	'variants.getAProductVariant': {
		riskLevel: 'read',
		description:
			'Get the product variant information based on the variant ID. Required access scope * `read_products`.',
	},
	'variants.getProductVariants': {
		riskLevel: 'read',
		description:
			'Get a list of variants for a specific product. Required access scope * `read_products`.',
	},
	'variants.getTheTotalCountOfProductVariants': {
		riskLevel: 'read',
		description:
			'Get the total count of variants for a product. Required access scope * `read_products`.',
	},
	'variants.updateAVariant': {
		riskLevel: 'write',
		description:
			'Update the information for a product variant. Required access scope * `write_products`.',
	},
	'variantsMultipleImages.batchUpdateVariantImages': {
		riskLevel: 'write',
		description:
			'Batch update variant images in the "Variants Multiple Images". Required access scope * `write_product_variant_images`.',
	},
	'variantsMultipleImages.queryImagesOfVariant': {
		riskLevel: 'read',
		description:
			"Retrieve a list of image resources for variants under a product created by 'Variants Multiple Images' using the product ID. Required access scope * `read_product_variant_images`.",
	},
	'webhookSubscriptions.count': {
		riskLevel: 'read',
		description:
			'Get the number of subscribed Webhooks. :::warning CAUTION: For Webhook events v20240601 and later, use this API for retrieval. For managing Webhook events in earlier versions, follow these steps: - Public and custom apps: Go to Apps > Webhook configuration in the SHOPLINE Partner Portal (https://developer.myshopline.com/). - Private apps: Go to Apps > Develop Apps > Edit > Permission configuration in the SHOPLINE Admin (https://admin.myshopline.com/user/signIn). :::.',
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Subscribe to a specific Webhook event, such as order creation or order status change. You must supply a URL for your app to receive the event notification. :::warning CAUTION: For Webhook events v20240601 and later, use this API for subscriptions. For managing Webhook events in earlier versions, follow these steps: - Public and custom apps: Go to Apps > Webhook configuration in the SHOPLINE Partner Portal (https://developer.myshopline.com/). - Private apps: Go to Apps > Develop Apps > Edit > Permission configuration in the SHOPLINE Admin (https://admin.myshopline.com/user/signIn). :::.',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Cancel an existing Webhook subscription. :::warning CAUTION: For Webhook events v20240601 and later, use this API for cancellation. For managing Webhook events in earlier versions, follow these steps: - Public and custom apps: Go to Apps > Webhook configuration in the SHOPLINE Partner Portal (https://developer.myshopline.com/). - Private apps: Go to Apps > Develop Apps > Edit > Permission configuration in the SHOPLINE Admin (https://admin.myshopline.com/user/signIn). :::.',
	},
	'webhookSubscriptions.get': {
		riskLevel: 'read',
		description:
			"Get a subscribed Webhook's information using the subscription ID. :::warning CAUTION: For Webhook events v20240601 and later, use this API for retrieval. For managing Webhook events in earlier versions, follow these steps: - Public and custom apps: Go to Apps > Webhook configuration in the SHOPLINE Partner Portal (https://developer.myshopline.com/). - Private apps: Go to Apps > Develop Apps > Edit > Permission configuration in the SHOPLINE Admin (https://admin.myshopline.com/user/signIn). :::.",
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description:
			"Get a list of subscribed Webhooks' information. :::warning CAUTION: For Webhook events v20240601 and later, use this API for retrieval. For managing Webhook events in earlier versions, follow these steps: - Public and custom apps: Go to Apps > Webhook configuration in the SHOPLINE Partner Portal (https://developer.myshopline.com/). - Private apps: Go to Apps > Develop Apps > Edit > Permission configuration in the SHOPLINE Admin (https://admin.myshopline.com/user/signIn). :::.",
	},
	'webhookSubscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Update the address to receive a specific Webhook notification. :::warning CAUTION: For Webhook events v20240601 and later, use this API for updates. For managing Webhook events in earlier versions, follow these steps: - Public and custom apps: Go to Apps > Webhook configuration in the SHOPLINE Partner Portal (https://developer.myshopline.com/). - Private apps: Go to Apps > Develop Apps > Edit > Permission configuration in the SHOPLINE Admin (https://admin.myshopline.com/user/signIn). :::.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof shoplineEndpointsNested>;
