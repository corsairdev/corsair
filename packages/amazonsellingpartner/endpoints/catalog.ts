// Generated with endpoints/operation-types.ts from Amazon SP-API's OpenAPI spec:
// one entry per operation in amazonsellingpartner-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { amazonsellingpartnerSchemaEntry } from './openapi-schema';
import { createAmazonSellingPartnerOperation as op } from './operations';

export const amazonsellingpartnerEndpointsNested = {
	actionItems: {
		dismissActionItem: op('actionItems.dismissActionItem'),
		getActionItem: op('actionItems.getActionItem'),
		listActionItems: op('actionItems.listActionItems'),
	},
	actionPlans: {
		createActionPlan: op('actionPlans.createActionPlan'),
		getActionPlan: op('actionPlans.getActionPlan'),
		listActionPlans: op('actionPlans.listActionPlans'),
	},
	aplusContent: {
		createContentDocument: op('aplusContent.createContentDocument'),
		createMedia: op('aplusContent.createMedia'),
		getContentDocument: op('aplusContent.getContentDocument'),
		getMedia: op('aplusContent.getMedia'),
		listContentDocumentAsinRelations: op(
			'aplusContent.listContentDocumentAsinRelations',
		),
		postContentDocumentApprovalSubmission: op(
			'aplusContent.postContentDocumentApprovalSubmission',
		),
		postContentDocumentAsinRelations: op(
			'aplusContent.postContentDocumentAsinRelations',
		),
		postContentDocumentSuspendSubmission: op(
			'aplusContent.postContentDocumentSuspendSubmission',
		),
		searchContentDocuments: op('aplusContent.searchContentDocuments'),
		searchContentPublishRecords: op('aplusContent.searchContentPublishRecords'),
		updateContentDocument: op('aplusContent.updateContentDocument'),
		updateMedia: op('aplusContent.updateMedia'),
		validateContentDocumentAsinRelations: op(
			'aplusContent.validateContentDocumentAsinRelations',
		),
	},
	appIntegrations: {
		createNotification: op('appIntegrations.createNotification'),
		deleteNotifications: op('appIntegrations.deleteNotifications'),
		recordActionFeedback: op('appIntegrations.recordActionFeedback'),
	},
	awd: {
		cancelInbound: op('awd.cancelInbound'),
		checkInboundEligibility: op('awd.checkInboundEligibility'),
		confirmInbound: op('awd.confirmInbound'),
		confirmOutbound: op('awd.confirmOutbound'),
		confirmReplenishmentOrder: op('awd.confirmReplenishmentOrder'),
		createInbound: op('awd.createInbound'),
		createOutbound: op('awd.createOutbound'),
		createReplenishmentOrder: op('awd.createReplenishmentOrder'),
		getInbound: op('awd.getInbound'),
		getInboundShipment: op('awd.getInboundShipment'),
		getInboundShipmentLabels: op('awd.getInboundShipmentLabels'),
		getLabelPageTypes: op('awd.getLabelPageTypes'),
		getOutbound: op('awd.getOutbound'),
		getReplenishmentOrder: op('awd.getReplenishmentOrder'),
		listInboundShipments: op('awd.listInboundShipments'),
		listInventory: op('awd.listInventory'),
		listOutbounds: op('awd.listOutbounds'),
		listReplenishmentOrders: op('awd.listReplenishmentOrders'),
		updateInbound: op('awd.updateInbound'),
		updateInboundShipmentTransportDetails: op(
			'awd.updateInboundShipmentTransportDetails',
		),
		updateOutbound: op('awd.updateOutbound'),
	},
	catalogItems: {
		getCatalogItem: op('catalogItems.getCatalogItem'),
		searchCatalogItems: op('catalogItems.searchCatalogItems'),
	},
	customerFeedback: {
		getBrowseNodeReturnTopics: op('customerFeedback.getBrowseNodeReturnTopics'),
		getBrowseNodeReturnTrends: op('customerFeedback.getBrowseNodeReturnTrends'),
		getBrowseNodeReviewTopics: op('customerFeedback.getBrowseNodeReviewTopics'),
		getBrowseNodeReviewTrends: op('customerFeedback.getBrowseNodeReviewTrends'),
		getItemBrowseNode: op('customerFeedback.getItemBrowseNode'),
		getItemReviewTopics: op('customerFeedback.getItemReviewTopics'),
		getItemReviewTrends: op('customerFeedback.getItemReviewTrends'),
	},
	dataKiosk: {
		cancelQuery: op('dataKiosk.cancelQuery'),
		createQuery: op('dataKiosk.createQuery'),
		downloadDocument: op('dataKiosk.downloadDocument'),
		getDocument: op('dataKiosk.getDocument'),
		getQueries: op('dataKiosk.getQueries'),
		getQuery: op('dataKiosk.getQuery'),
	},
	deliveryByAmazon: {
		getInvoiceStatus: op('deliveryByAmazon.getInvoiceStatus'),
		submitInvoice: op('deliveryByAmazon.submitInvoice'),
	},
	easyShip: {
		createScheduledPackage: op('easyShip.createScheduledPackage'),
		createScheduledPackageBulk: op('easyShip.createScheduledPackageBulk'),
		getScheduledPackage: op('easyShip.getScheduledPackage'),
		listHandoverSlots: op('easyShip.listHandoverSlots'),
		updateScheduledPackages: op('easyShip.updateScheduledPackages'),
	},
	externalFulfillmentInventory: {
		batchInventory: op('externalFulfillmentInventory.batchInventory'),
	},
	externalFulfillmentLocations: {
		createSandboxLocation: op(
			'externalFulfillmentLocations.createSandboxLocation',
		),
	},
	externalFulfillmentReturns: {
		getReturn: op('externalFulfillmentReturns.getReturn'),
		listReturns: op('externalFulfillmentReturns.listReturns'),
	},
	externalFulfillmentShipments: {
		createPackages: op('externalFulfillmentShipments.createPackages'),
		createSandboxShipment: op(
			'externalFulfillmentShipments.createSandboxShipment',
		),
		generateInvoice: op('externalFulfillmentShipments.generateInvoice'),
		generateShipLabels: op('externalFulfillmentShipments.generateShipLabels'),
		getShipment: op('externalFulfillmentShipments.getShipment'),
		getShipments: op('externalFulfillmentShipments.getShipments'),
		processShipment: op('externalFulfillmentShipments.processShipment'),
		retrieveInvoice: op('externalFulfillmentShipments.retrieveInvoice'),
		retrieveShippingOptions: op(
			'externalFulfillmentShipments.retrieveShippingOptions',
		),
		updatePackage: op('externalFulfillmentShipments.updatePackage'),
		updatePackageStatus: op('externalFulfillmentShipments.updatePackageStatus'),
		updateSandboxShipment: op(
			'externalFulfillmentShipments.updateSandboxShipment',
		),
	},
	fbaInboundEligibility: {
		getItemEligibilityPreview: op(
			'fbaInboundEligibility.getItemEligibilityPreview',
		),
	},
	fbaInventory: {
		addInventory: op('fbaInventory.addInventory'),
		createInventoryItem: op('fbaInventory.createInventoryItem'),
		deleteInventoryItem: op('fbaInventory.deleteInventoryItem'),
		getInventorySummaries: op('fbaInventory.getInventorySummaries'),
	},
	feeds: {
		cancelFeed: op('feeds.cancelFeed'),
		createFeed: op('feeds.createFeed'),
		createFeedDocument: op('feeds.createFeedDocument'),
		downloadFeedDocument: op('feeds.downloadFeedDocument'),
		getFeed: op('feeds.getFeed'),
		getFeedDocument: op('feeds.getFeedDocument'),
		getFeeds: op('feeds.getFeeds'),
	},
	financeRemittance: {
		getRemittance: op('financeRemittance.getRemittance'),
		getRemittanceHeaders: op('financeRemittance.getRemittanceHeaders'),
	},
	finances: {
		listBalances: op('finances.listBalances'),
		listFinancialEventGroups: op('finances.listFinancialEventGroups'),
		listSummary: op('finances.listSummary'),
		listTransactions: op('finances.listTransactions'),
	},
	financesInvoices: {
		getInvoice: op('financesInvoices.getInvoice'),
		getInvoiceHeaders: op('financesInvoices.getInvoiceHeaders'),
	},
	fulfillmentInbound: {
		cancelInboundPlan: op('fulfillmentInbound.cancelInboundPlan'),
		cancelSelfShipAppointment: op(
			'fulfillmentInbound.cancelSelfShipAppointment',
		),
		confirmDeliveryWindowOptions: op(
			'fulfillmentInbound.confirmDeliveryWindowOptions',
		),
		confirmPackingOption: op('fulfillmentInbound.confirmPackingOption'),
		confirmPlacementOption: op('fulfillmentInbound.confirmPlacementOption'),
		confirmShipmentContentUpdatePreview: op(
			'fulfillmentInbound.confirmShipmentContentUpdatePreview',
		),
		confirmTransportationOptions: op(
			'fulfillmentInbound.confirmTransportationOptions',
		),
		createInboundPlan: op('fulfillmentInbound.createInboundPlan'),
		createMarketplaceItemLabels: op(
			'fulfillmentInbound.createMarketplaceItemLabels',
		),
		generateDeliveryWindowOptions: op(
			'fulfillmentInbound.generateDeliveryWindowOptions',
		),
		generatePackingOptions: op('fulfillmentInbound.generatePackingOptions'),
		generatePlacementOptions: op('fulfillmentInbound.generatePlacementOptions'),
		generateSelfShipAppointmentSlots: op(
			'fulfillmentInbound.generateSelfShipAppointmentSlots',
		),
		generateShipmentContentUpdatePreviews: op(
			'fulfillmentInbound.generateShipmentContentUpdatePreviews',
		),
		generateTransportationOptions: op(
			'fulfillmentInbound.generateTransportationOptions',
		),
		getBillOfLading: op('fulfillmentInbound.getBillOfLading'),
		getDeliveryChallanDocument: op(
			'fulfillmentInbound.getDeliveryChallanDocument',
		),
		getInboundOperationStatus: op(
			'fulfillmentInbound.getInboundOperationStatus',
		),
		getInboundPlan: op('fulfillmentInbound.getInboundPlan'),
		getLabels: op('fulfillmentInbound.getLabels'),
		getPrepInstructions: op('fulfillmentInbound.getPrepInstructions'),
		getSelfShipAppointmentSlots: op(
			'fulfillmentInbound.getSelfShipAppointmentSlots',
		),
		getShipment: op('fulfillmentInbound.getShipment'),
		getShipmentContentUpdatePreview: op(
			'fulfillmentInbound.getShipmentContentUpdatePreview',
		),
		getShipmentItems: op('fulfillmentInbound.getShipmentItems'),
		getShipmentItemsByShipmentId: op(
			'fulfillmentInbound.getShipmentItemsByShipmentId',
		),
		getShipments: op('fulfillmentInbound.getShipments'),
		listDeliveryWindowOptions: op(
			'fulfillmentInbound.listDeliveryWindowOptions',
		),
		listInboundPlanBoxes: op('fulfillmentInbound.listInboundPlanBoxes'),
		listInboundPlanItems: op('fulfillmentInbound.listInboundPlanItems'),
		listInboundPlanPallets: op('fulfillmentInbound.listInboundPlanPallets'),
		listInboundPlans: op('fulfillmentInbound.listInboundPlans'),
		listItemComplianceDetails: op(
			'fulfillmentInbound.listItemComplianceDetails',
		),
		listPackingGroupBoxes: op('fulfillmentInbound.listPackingGroupBoxes'),
		listPackingGroupItems: op('fulfillmentInbound.listPackingGroupItems'),
		listPackingOptions: op('fulfillmentInbound.listPackingOptions'),
		listPlacementOptions: op('fulfillmentInbound.listPlacementOptions'),
		listPrepDetails: op('fulfillmentInbound.listPrepDetails'),
		listShipmentBoxes: op('fulfillmentInbound.listShipmentBoxes'),
		listShipmentContentUpdatePreviews: op(
			'fulfillmentInbound.listShipmentContentUpdatePreviews',
		),
		listShipmentItems: op('fulfillmentInbound.listShipmentItems'),
		listShipmentPallets: op('fulfillmentInbound.listShipmentPallets'),
		listTransportationOptions: op(
			'fulfillmentInbound.listTransportationOptions',
		),
		scheduleSelfShipAppointment: op(
			'fulfillmentInbound.scheduleSelfShipAppointment',
		),
		setPackingInformation: op('fulfillmentInbound.setPackingInformation'),
		setPrepDetails: op('fulfillmentInbound.setPrepDetails'),
		updateInboundPlanName: op('fulfillmentInbound.updateInboundPlanName'),
		updateItemComplianceDetails: op(
			'fulfillmentInbound.updateItemComplianceDetails',
		),
		updateShipmentName: op('fulfillmentInbound.updateShipmentName'),
		updateShipmentSourceAddress: op(
			'fulfillmentInbound.updateShipmentSourceAddress',
		),
		updateShipmentTrackingDetails: op(
			'fulfillmentInbound.updateShipmentTrackingDetails',
		),
	},
	fulfillmentOutbound: {
		cancelFulfillmentOrder: op('fulfillmentOutbound.cancelFulfillmentOrder'),
		cancelOrder: op('fulfillmentOutbound.cancelOrder'),
		createFulfillmentOrder: op('fulfillmentOutbound.createFulfillmentOrder'),
		createFulfillmentReturn: op('fulfillmentOutbound.createFulfillmentReturn'),
		createOrder: op('fulfillmentOutbound.createOrder'),
		deliveryOffers: op('fulfillmentOutbound.deliveryOffers'),
		downloadDeliveryImage: op('fulfillmentOutbound.downloadDeliveryImage'),
		downloadOrderDeliveryPhoto: op(
			'fulfillmentOutbound.downloadOrderDeliveryPhoto',
		),
		getFeatureInventory: op('fulfillmentOutbound.getFeatureInventory'),
		getFeatureSKU: op('fulfillmentOutbound.getFeatureSKU'),
		getFeatures: op('fulfillmentOutbound.getFeatures'),
		getFulfillmentOrder: op('fulfillmentOutbound.getFulfillmentOrder'),
		getFulfillmentPreview: op('fulfillmentOutbound.getFulfillmentPreview'),
		getOffers: op('fulfillmentOutbound.getOffers'),
		getOrder: op('fulfillmentOutbound.getOrder'),
		getOrderPreview: op('fulfillmentOutbound.getOrderPreview'),
		getPackageTrackingDetails: op(
			'fulfillmentOutbound.getPackageTrackingDetails',
		),
		listAllFulfillmentOrders: op(
			'fulfillmentOutbound.listAllFulfillmentOrders',
		),
		listOrders: op('fulfillmentOutbound.listOrders'),
		listReturnReasonCodes: op('fulfillmentOutbound.listReturnReasonCodes'),
		submitFulfillmentOrderStatusUpdate: op(
			'fulfillmentOutbound.submitFulfillmentOrderStatusUpdate',
		),
		updateFulfillmentOrder: op('fulfillmentOutbound.updateFulfillmentOrder'),
		updateOrder: op('fulfillmentOutbound.updateOrder'),
		updateOrderStatus: op('fulfillmentOutbound.updateOrderStatus'),
		updatePackage: op('fulfillmentOutbound.updatePackage'),
	},
	invoices: {
		createGovernmentInvoice: op('invoices.createGovernmentInvoice'),
		createInvoicesExport: op('invoices.createInvoicesExport'),
		downloadGovernmentInvoiceDocument: op(
			'invoices.downloadGovernmentInvoiceDocument',
		),
		downloadInvoicesDocument: op('invoices.downloadInvoicesDocument'),
		getGovernmentInvoiceDocument: op('invoices.getGovernmentInvoiceDocument'),
		getGovernmentInvoiceStatus: op('invoices.getGovernmentInvoiceStatus'),
		getInvoice: op('invoices.getInvoice'),
		getInvoices: op('invoices.getInvoices'),
		getInvoicesAttributes: op('invoices.getInvoicesAttributes'),
		getInvoicesDocument: op('invoices.getInvoicesDocument'),
		getInvoicesExport: op('invoices.getInvoicesExport'),
		getInvoicesExports: op('invoices.getInvoicesExports'),
	},
	listingsItems: {
		deleteListingsItem: op('listingsItems.deleteListingsItem'),
		getListingsItem: op('listingsItems.getListingsItem'),
		patchListingsItem: op('listingsItems.patchListingsItem'),
		putListingsItem: op('listingsItems.putListingsItem'),
		searchListingsItems: op('listingsItems.searchListingsItems'),
	},
	listingsRestrictions: {
		getListingsRestrictions: op('listingsRestrictions.getListingsRestrictions'),
	},
	merchantFulfillment: {
		cancelShipment: op('merchantFulfillment.cancelShipment'),
		createShipment: op('merchantFulfillment.createShipment'),
		getAdditionalSellerInputs: op(
			'merchantFulfillment.getAdditionalSellerInputs',
		),
		getEligibleShipmentServices: op(
			'merchantFulfillment.getEligibleShipmentServices',
		),
		getShipment: op('merchantFulfillment.getShipment'),
	},
	messaging: {
		confirmCustomizationDetails: op('messaging.confirmCustomizationDetails'),
		createAutomationConfiguration: op(
			'messaging.createAutomationConfiguration',
		),
		createConfirmDeliveryDetails: op('messaging.createConfirmDeliveryDetails'),
		createConfirmOrderDetails: op('messaging.createConfirmOrderDetails'),
		createConfirmServiceDetails: op('messaging.createConfirmServiceDetails'),
		createDigitalAccessKey: op('messaging.createDigitalAccessKey'),
		createLegalDisclosure: op('messaging.createLegalDisclosure'),
		createUnexpectedProblem: op('messaging.createUnexpectedProblem'),
		createWarranty: op('messaging.createWarranty'),
		getAttributes: op('messaging.getAttributes'),
		getAutomationConfiguration: op('messaging.getAutomationConfiguration'),
		getMessagingActionsForOrder: op('messaging.getMessagingActionsForOrder'),
		listAutomationConfigurations: op('messaging.listAutomationConfigurations'),
		sendInvoice: op('messaging.sendInvoice'),
		updateAutomationConfiguration: op(
			'messaging.updateAutomationConfiguration',
		),
	},
	notifications: {
		createDestination: op('notifications.createDestination'),
		createSubscription: op('notifications.createSubscription'),
		deleteDestination: op('notifications.deleteDestination'),
		deleteSubscriptionById: op('notifications.deleteSubscriptionById'),
		getDestination: op('notifications.getDestination'),
		getDestinations: op('notifications.getDestinations'),
		getSubscription: op('notifications.getSubscription'),
		getSubscriptionById: op('notifications.getSubscriptionById'),
		getSubscriptions: op('notifications.getSubscriptions'),
		sendTestNotification: op('notifications.sendTestNotification'),
	},
	orders: {
		confirmShipment: op('orders.confirmShipment'),
		getOrder: op('orders.getOrder'),
		getOrderRegulatedInfo: op('orders.getOrderRegulatedInfo'),
		searchOrders: op('orders.searchOrders'),
		updateShipmentStatus: op('orders.updateShipmentStatus'),
		updateVerificationStatus: op('orders.updateVerificationStatus'),
	},
	productFees: {
		getMyFeesEstimateForASIN: op('productFees.getMyFeesEstimateForASIN'),
		getMyFeesEstimateForSKU: op('productFees.getMyFeesEstimateForSKU'),
		getMyFeesEstimates: op('productFees.getMyFeesEstimates'),
	},
	productPricing: {
		getCompetitivePricing: op('productPricing.getCompetitivePricing'),
		getCompetitiveSummary: op('productPricing.getCompetitiveSummary'),
		getFeaturedOfferExpectedPriceBatch: op(
			'productPricing.getFeaturedOfferExpectedPriceBatch',
		),
		getItemOffers: op('productPricing.getItemOffers'),
		getItemOffersBatch: op('productPricing.getItemOffersBatch'),
		getListingOffers: op('productPricing.getListingOffers'),
		getListingOffersBatch: op('productPricing.getListingOffersBatch'),
		getPricing: op('productPricing.getPricing'),
	},
	productTypeDefinitions: {
		getDefinitionsProductType: op(
			'productTypeDefinitions.getDefinitionsProductType',
		),
		getSchema: op('productTypeDefinitions.getSchema'),
		searchDefinitionsProductTypes: op(
			'productTypeDefinitions.searchDefinitionsProductTypes',
		),
	},
	promotions: {
		getPromotion: op('promotions.getPromotion'),
		getSelection: op('promotions.getSelection'),
		searchPromotions: op('promotions.searchPromotions'),
	},
	replenishment: {
		getSellingPartnerMetrics: op('replenishment.getSellingPartnerMetrics'),
		listOfferMetrics: op('replenishment.listOfferMetrics'),
		listOffers: op('replenishment.listOffers'),
	},
	reports: {
		cancelReport: op('reports.cancelReport'),
		cancelReportSchedule: op('reports.cancelReportSchedule'),
		createReport: op('reports.createReport'),
		createReportSchedule: op('reports.createReportSchedule'),
		downloadReportDocument: op('reports.downloadReportDocument'),
		getReport: op('reports.getReport'),
		getReportDocument: op('reports.getReportDocument'),
		getReportSchedule: op('reports.getReportSchedule'),
		getReportSchedules: op('reports.getReportSchedules'),
		getReports: op('reports.getReports'),
	},
	sales: {
		getOrderMetrics: op('sales.getOrderMetrics'),
	},
	sellers: {
		getAccount: op('sellers.getAccount'),
		getMarketplaceParticipations: op('sellers.getMarketplaceParticipations'),
	},
	services: {
		addAppointmentForServiceJobByServiceJobId: op(
			'services.addAppointmentForServiceJobByServiceJobId',
		),
		assignAppointmentResources: op('services.assignAppointmentResources'),
		cancelReservation: op('services.cancelReservation'),
		cancelServiceJobByServiceJobId: op(
			'services.cancelServiceJobByServiceJobId',
		),
		completeServiceJobByServiceJobId: op(
			'services.completeServiceJobByServiceJobId',
		),
		createReservation: op('services.createReservation'),
		createServiceDocumentUploadDestination: op(
			'services.createServiceDocumentUploadDestination',
		),
		getAppointmentSlots: op('services.getAppointmentSlots'),
		getAppointmmentSlotsByJobId: op('services.getAppointmmentSlotsByJobId'),
		getFixedSlotCapacity: op('services.getFixedSlotCapacity'),
		getRangeSlotCapacity: op('services.getRangeSlotCapacity'),
		getServiceJobByServiceJobId: op('services.getServiceJobByServiceJobId'),
		getServiceJobs: op('services.getServiceJobs'),
		rescheduleAppointmentForServiceJobByServiceJobId: op(
			'services.rescheduleAppointmentForServiceJobByServiceJobId',
		),
		setAppointmentFulfillmentData: op('services.setAppointmentFulfillmentData'),
		updateReservation: op('services.updateReservation'),
		updateSchedule: op('services.updateSchedule'),
	},
	shipmentInvoicing: {
		getInvoiceStatus: op('shipmentInvoicing.getInvoiceStatus'),
		getShipmentDetails: op('shipmentInvoicing.getShipmentDetails'),
		submitInvoice: op('shipmentInvoicing.submitInvoice'),
	},
	shipping: {
		cancelShipment: op('shipping.cancelShipment'),
		createClaim: op('shipping.createClaim'),
		directPurchaseShipment: op('shipping.directPurchaseShipment'),
		generateCollectionForm: op('shipping.generateCollectionForm'),
		getAccessPoints: op('shipping.getAccessPoints'),
		getAdditionalInputs: op('shipping.getAdditionalInputs'),
		getCarrierAccountFormInputs: op('shipping.getCarrierAccountFormInputs'),
		getCarrierAccounts: op('shipping.getCarrierAccounts'),
		getCollectionForm: op('shipping.getCollectionForm'),
		getCollectionFormHistory: op('shipping.getCollectionFormHistory'),
		getRates: op('shipping.getRates'),
		getShipmentDocuments: op('shipping.getShipmentDocuments'),
		getTracking: op('shipping.getTracking'),
		getUnmanifestedShipments: op('shipping.getUnmanifestedShipments'),
		linkCarrierAccount: op('shipping.linkCarrierAccount'),
		oneClickShipment: op('shipping.oneClickShipment'),
		purchaseShipment: op('shipping.purchaseShipment'),
		submitNdrFeedback: op('shipping.submitNdrFeedback'),
		unlinkCarrierAccount: op('shipping.unlinkCarrierAccount'),
	},
	shippingV1: {
		cancelShipment: op('shippingV1.cancelShipment'),
		createShipment: op('shippingV1.createShipment'),
		getAccount: op('shippingV1.getAccount'),
		getRates: op('shippingV1.getRates'),
		getShipment: op('shippingV1.getShipment'),
		getTrackingInformation: op('shippingV1.getTrackingInformation'),
		purchaseLabels: op('shippingV1.purchaseLabels'),
		purchaseShipment: op('shippingV1.purchaseShipment'),
		retrieveShippingLabel: op('shippingV1.retrieveShippingLabel'),
	},
	solicitations: {
		createProductReviewAndSellerFeedbackSolicitation: op(
			'solicitations.createProductReviewAndSellerFeedbackSolicitation',
		),
		getSolicitationActionsForOrder: op(
			'solicitations.getSolicitationActionsForOrder',
		),
	},
	supplySources: {
		archiveSupplySource: op('supplySources.archiveSupplySource'),
		createSupplySource: op('supplySources.createSupplySource'),
		getSupplySource: op('supplySources.getSupplySource'),
		getSupplySources: op('supplySources.getSupplySources'),
		updateSupplySource: op('supplySources.updateSupplySource'),
		updateSupplySourceStatus: op('supplySources.updateSupplySourceStatus'),
	},
	support: {
		downloadAttachment: op('support.downloadAttachment'),
		getCase: op('support.getCase'),
		listCases: op('support.listCases'),
		listContacts: op('support.listContacts'),
	},
	tracking: {
		getShipmentTracking: op('tracking.getShipmentTracking'),
	},
	transfers: {
		getPaymentMethods: op('transfers.getPaymentMethods'),
		initiatePayout: op('transfers.initiatePayout'),
		listExpectedPayouts: op('transfers.listExpectedPayouts'),
		listPayouts: op('transfers.listPayouts'),
	},
	uploads: {
		createUploadDestinationForResource: op(
			'uploads.createUploadDestinationForResource',
		),
	},
	vehicles: {
		getVehicles: op('vehicles.getVehicles'),
	},
	vendorDfInventory: {
		submitInventoryUpdate: op('vendorDfInventory.submitInventoryUpdate'),
	},
	vendorDfOrders: {
		getOrder: op('vendorDfOrders.getOrder'),
		getOrders: op('vendorDfOrders.getOrders'),
		submitAcknowledgement: op('vendorDfOrders.submitAcknowledgement'),
	},
	vendorDfPayments: {
		submitInvoice: op('vendorDfPayments.submitInvoice'),
	},
	vendorDfSandbox: {
		generateOrderScenarios: op('vendorDfSandbox.generateOrderScenarios'),
		getOrderScenarios: op('vendorDfSandbox.getOrderScenarios'),
	},
	vendorDfShipping: {
		createContainerLabel: op('vendorDfShipping.createContainerLabel'),
		createShippingLabels: op('vendorDfShipping.createShippingLabels'),
		getCustomerInvoice: op('vendorDfShipping.getCustomerInvoice'),
		getCustomerInvoices: op('vendorDfShipping.getCustomerInvoices'),
		getPackingSlip: op('vendorDfShipping.getPackingSlip'),
		getPackingSlips: op('vendorDfShipping.getPackingSlips'),
		getShippingLabel: op('vendorDfShipping.getShippingLabel'),
		getShippingLabels: op('vendorDfShipping.getShippingLabels'),
		submitShipmentConfirmations: op(
			'vendorDfShipping.submitShipmentConfirmations',
		),
		submitShipmentStatusUpdates: op(
			'vendorDfShipping.submitShipmentStatusUpdates',
		),
		submitShippingLabelRequest: op(
			'vendorDfShipping.submitShippingLabelRequest',
		),
	},
	vendorDfTransactions: {
		getTransactionStatus: op('vendorDfTransactions.getTransactionStatus'),
	},
	vendorInvoices: {
		submitInvoices: op('vendorInvoices.submitInvoices'),
	},
	vendorOrders: {
		getPurchaseOrder: op('vendorOrders.getPurchaseOrder'),
		getPurchaseOrders: op('vendorOrders.getPurchaseOrders'),
		getPurchaseOrdersStatus: op('vendorOrders.getPurchaseOrdersStatus'),
		submitAcknowledgement: op('vendorOrders.submitAcknowledgement'),
	},
	vendorShipments: {
		getShipmentDetails: op('vendorShipments.getShipmentDetails'),
		getShipmentLabels: op('vendorShipments.getShipmentLabels'),
		submitShipmentConfirmations: op(
			'vendorShipments.submitShipmentConfirmations',
		),
		submitShipments: op('vendorShipments.submitShipments'),
	},
	vendorTransactionStatus: {
		getTransaction: op('vendorTransactionStatus.getTransaction'),
	},
} as const;

export const amazonsellingpartnerEndpointSchemas = {
	'actionItems.dismissActionItem': amazonsellingpartnerSchemaEntry(
		'actionItems.dismissActionItem',
	),
	'actionItems.getActionItem': amazonsellingpartnerSchemaEntry(
		'actionItems.getActionItem',
	),
	'actionItems.listActionItems': amazonsellingpartnerSchemaEntry(
		'actionItems.listActionItems',
	),
	'actionPlans.createActionPlan': amazonsellingpartnerSchemaEntry(
		'actionPlans.createActionPlan',
	),
	'actionPlans.getActionPlan': amazonsellingpartnerSchemaEntry(
		'actionPlans.getActionPlan',
	),
	'actionPlans.listActionPlans': amazonsellingpartnerSchemaEntry(
		'actionPlans.listActionPlans',
	),
	'aplusContent.createContentDocument': amazonsellingpartnerSchemaEntry(
		'aplusContent.createContentDocument',
	),
	'aplusContent.createMedia': amazonsellingpartnerSchemaEntry(
		'aplusContent.createMedia',
	),
	'aplusContent.getContentDocument': amazonsellingpartnerSchemaEntry(
		'aplusContent.getContentDocument',
	),
	'aplusContent.getMedia': amazonsellingpartnerSchemaEntry(
		'aplusContent.getMedia',
	),
	'aplusContent.listContentDocumentAsinRelations':
		amazonsellingpartnerSchemaEntry(
			'aplusContent.listContentDocumentAsinRelations',
		),
	'aplusContent.postContentDocumentApprovalSubmission':
		amazonsellingpartnerSchemaEntry(
			'aplusContent.postContentDocumentApprovalSubmission',
		),
	'aplusContent.postContentDocumentAsinRelations':
		amazonsellingpartnerSchemaEntry(
			'aplusContent.postContentDocumentAsinRelations',
		),
	'aplusContent.postContentDocumentSuspendSubmission':
		amazonsellingpartnerSchemaEntry(
			'aplusContent.postContentDocumentSuspendSubmission',
		),
	'aplusContent.searchContentDocuments': amazonsellingpartnerSchemaEntry(
		'aplusContent.searchContentDocuments',
	),
	'aplusContent.searchContentPublishRecords': amazonsellingpartnerSchemaEntry(
		'aplusContent.searchContentPublishRecords',
	),
	'aplusContent.updateContentDocument': amazonsellingpartnerSchemaEntry(
		'aplusContent.updateContentDocument',
	),
	'aplusContent.updateMedia': amazonsellingpartnerSchemaEntry(
		'aplusContent.updateMedia',
	),
	'aplusContent.validateContentDocumentAsinRelations':
		amazonsellingpartnerSchemaEntry(
			'aplusContent.validateContentDocumentAsinRelations',
		),
	'appIntegrations.createNotification': amazonsellingpartnerSchemaEntry(
		'appIntegrations.createNotification',
	),
	'appIntegrations.deleteNotifications': amazonsellingpartnerSchemaEntry(
		'appIntegrations.deleteNotifications',
	),
	'appIntegrations.recordActionFeedback': amazonsellingpartnerSchemaEntry(
		'appIntegrations.recordActionFeedback',
	),
	'awd.cancelInbound': amazonsellingpartnerSchemaEntry('awd.cancelInbound'),
	'awd.checkInboundEligibility': amazonsellingpartnerSchemaEntry(
		'awd.checkInboundEligibility',
	),
	'awd.confirmInbound': amazonsellingpartnerSchemaEntry('awd.confirmInbound'),
	'awd.confirmOutbound': amazonsellingpartnerSchemaEntry('awd.confirmOutbound'),
	'awd.confirmReplenishmentOrder': amazonsellingpartnerSchemaEntry(
		'awd.confirmReplenishmentOrder',
	),
	'awd.createInbound': amazonsellingpartnerSchemaEntry('awd.createInbound'),
	'awd.createOutbound': amazonsellingpartnerSchemaEntry('awd.createOutbound'),
	'awd.createReplenishmentOrder': amazonsellingpartnerSchemaEntry(
		'awd.createReplenishmentOrder',
	),
	'awd.getInbound': amazonsellingpartnerSchemaEntry('awd.getInbound'),
	'awd.getInboundShipment': amazonsellingpartnerSchemaEntry(
		'awd.getInboundShipment',
	),
	'awd.getInboundShipmentLabels': amazonsellingpartnerSchemaEntry(
		'awd.getInboundShipmentLabels',
	),
	'awd.getLabelPageTypes': amazonsellingpartnerSchemaEntry(
		'awd.getLabelPageTypes',
	),
	'awd.getOutbound': amazonsellingpartnerSchemaEntry('awd.getOutbound'),
	'awd.getReplenishmentOrder': amazonsellingpartnerSchemaEntry(
		'awd.getReplenishmentOrder',
	),
	'awd.listInboundShipments': amazonsellingpartnerSchemaEntry(
		'awd.listInboundShipments',
	),
	'awd.listInventory': amazonsellingpartnerSchemaEntry('awd.listInventory'),
	'awd.listOutbounds': amazonsellingpartnerSchemaEntry('awd.listOutbounds'),
	'awd.listReplenishmentOrders': amazonsellingpartnerSchemaEntry(
		'awd.listReplenishmentOrders',
	),
	'awd.updateInbound': amazonsellingpartnerSchemaEntry('awd.updateInbound'),
	'awd.updateInboundShipmentTransportDetails': amazonsellingpartnerSchemaEntry(
		'awd.updateInboundShipmentTransportDetails',
	),
	'awd.updateOutbound': amazonsellingpartnerSchemaEntry('awd.updateOutbound'),
	'catalogItems.getCatalogItem': amazonsellingpartnerSchemaEntry(
		'catalogItems.getCatalogItem',
	),
	'catalogItems.searchCatalogItems': amazonsellingpartnerSchemaEntry(
		'catalogItems.searchCatalogItems',
	),
	'customerFeedback.getBrowseNodeReturnTopics': amazonsellingpartnerSchemaEntry(
		'customerFeedback.getBrowseNodeReturnTopics',
	),
	'customerFeedback.getBrowseNodeReturnTrends': amazonsellingpartnerSchemaEntry(
		'customerFeedback.getBrowseNodeReturnTrends',
	),
	'customerFeedback.getBrowseNodeReviewTopics': amazonsellingpartnerSchemaEntry(
		'customerFeedback.getBrowseNodeReviewTopics',
	),
	'customerFeedback.getBrowseNodeReviewTrends': amazonsellingpartnerSchemaEntry(
		'customerFeedback.getBrowseNodeReviewTrends',
	),
	'customerFeedback.getItemBrowseNode': amazonsellingpartnerSchemaEntry(
		'customerFeedback.getItemBrowseNode',
	),
	'customerFeedback.getItemReviewTopics': amazonsellingpartnerSchemaEntry(
		'customerFeedback.getItemReviewTopics',
	),
	'customerFeedback.getItemReviewTrends': amazonsellingpartnerSchemaEntry(
		'customerFeedback.getItemReviewTrends',
	),
	'dataKiosk.cancelQuery': amazonsellingpartnerSchemaEntry(
		'dataKiosk.cancelQuery',
	),
	'dataKiosk.createQuery': amazonsellingpartnerSchemaEntry(
		'dataKiosk.createQuery',
	),
	'dataKiosk.downloadDocument': amazonsellingpartnerSchemaEntry(
		'dataKiosk.downloadDocument',
	),
	'dataKiosk.getDocument': amazonsellingpartnerSchemaEntry(
		'dataKiosk.getDocument',
	),
	'dataKiosk.getQueries': amazonsellingpartnerSchemaEntry(
		'dataKiosk.getQueries',
	),
	'dataKiosk.getQuery': amazonsellingpartnerSchemaEntry('dataKiosk.getQuery'),
	'deliveryByAmazon.getInvoiceStatus': amazonsellingpartnerSchemaEntry(
		'deliveryByAmazon.getInvoiceStatus',
	),
	'deliveryByAmazon.submitInvoice': amazonsellingpartnerSchemaEntry(
		'deliveryByAmazon.submitInvoice',
	),
	'easyShip.createScheduledPackage': amazonsellingpartnerSchemaEntry(
		'easyShip.createScheduledPackage',
	),
	'easyShip.createScheduledPackageBulk': amazonsellingpartnerSchemaEntry(
		'easyShip.createScheduledPackageBulk',
	),
	'easyShip.getScheduledPackage': amazonsellingpartnerSchemaEntry(
		'easyShip.getScheduledPackage',
	),
	'easyShip.listHandoverSlots': amazonsellingpartnerSchemaEntry(
		'easyShip.listHandoverSlots',
	),
	'easyShip.updateScheduledPackages': amazonsellingpartnerSchemaEntry(
		'easyShip.updateScheduledPackages',
	),
	'externalFulfillmentInventory.batchInventory':
		amazonsellingpartnerSchemaEntry(
			'externalFulfillmentInventory.batchInventory',
		),
	'externalFulfillmentLocations.createSandboxLocation':
		amazonsellingpartnerSchemaEntry(
			'externalFulfillmentLocations.createSandboxLocation',
		),
	'externalFulfillmentReturns.getReturn': amazonsellingpartnerSchemaEntry(
		'externalFulfillmentReturns.getReturn',
	),
	'externalFulfillmentReturns.listReturns': amazonsellingpartnerSchemaEntry(
		'externalFulfillmentReturns.listReturns',
	),
	'externalFulfillmentShipments.createPackages':
		amazonsellingpartnerSchemaEntry(
			'externalFulfillmentShipments.createPackages',
		),
	'externalFulfillmentShipments.createSandboxShipment':
		amazonsellingpartnerSchemaEntry(
			'externalFulfillmentShipments.createSandboxShipment',
		),
	'externalFulfillmentShipments.generateInvoice':
		amazonsellingpartnerSchemaEntry(
			'externalFulfillmentShipments.generateInvoice',
		),
	'externalFulfillmentShipments.generateShipLabels':
		amazonsellingpartnerSchemaEntry(
			'externalFulfillmentShipments.generateShipLabels',
		),
	'externalFulfillmentShipments.getShipment': amazonsellingpartnerSchemaEntry(
		'externalFulfillmentShipments.getShipment',
	),
	'externalFulfillmentShipments.getShipments': amazonsellingpartnerSchemaEntry(
		'externalFulfillmentShipments.getShipments',
	),
	'externalFulfillmentShipments.processShipment':
		amazonsellingpartnerSchemaEntry(
			'externalFulfillmentShipments.processShipment',
		),
	'externalFulfillmentShipments.retrieveInvoice':
		amazonsellingpartnerSchemaEntry(
			'externalFulfillmentShipments.retrieveInvoice',
		),
	'externalFulfillmentShipments.retrieveShippingOptions':
		amazonsellingpartnerSchemaEntry(
			'externalFulfillmentShipments.retrieveShippingOptions',
		),
	'externalFulfillmentShipments.updatePackage': amazonsellingpartnerSchemaEntry(
		'externalFulfillmentShipments.updatePackage',
	),
	'externalFulfillmentShipments.updatePackageStatus':
		amazonsellingpartnerSchemaEntry(
			'externalFulfillmentShipments.updatePackageStatus',
		),
	'externalFulfillmentShipments.updateSandboxShipment':
		amazonsellingpartnerSchemaEntry(
			'externalFulfillmentShipments.updateSandboxShipment',
		),
	'fbaInboundEligibility.getItemEligibilityPreview':
		amazonsellingpartnerSchemaEntry(
			'fbaInboundEligibility.getItemEligibilityPreview',
		),
	'fbaInventory.addInventory': amazonsellingpartnerSchemaEntry(
		'fbaInventory.addInventory',
	),
	'fbaInventory.createInventoryItem': amazonsellingpartnerSchemaEntry(
		'fbaInventory.createInventoryItem',
	),
	'fbaInventory.deleteInventoryItem': amazonsellingpartnerSchemaEntry(
		'fbaInventory.deleteInventoryItem',
	),
	'fbaInventory.getInventorySummaries': amazonsellingpartnerSchemaEntry(
		'fbaInventory.getInventorySummaries',
	),
	'feeds.cancelFeed': amazonsellingpartnerSchemaEntry('feeds.cancelFeed'),
	'feeds.createFeed': amazonsellingpartnerSchemaEntry('feeds.createFeed'),
	'feeds.createFeedDocument': amazonsellingpartnerSchemaEntry(
		'feeds.createFeedDocument',
	),
	'feeds.downloadFeedDocument': amazonsellingpartnerSchemaEntry(
		'feeds.downloadFeedDocument',
	),
	'feeds.getFeed': amazonsellingpartnerSchemaEntry('feeds.getFeed'),
	'feeds.getFeedDocument': amazonsellingpartnerSchemaEntry(
		'feeds.getFeedDocument',
	),
	'feeds.getFeeds': amazonsellingpartnerSchemaEntry('feeds.getFeeds'),
	'financeRemittance.getRemittance': amazonsellingpartnerSchemaEntry(
		'financeRemittance.getRemittance',
	),
	'financeRemittance.getRemittanceHeaders': amazonsellingpartnerSchemaEntry(
		'financeRemittance.getRemittanceHeaders',
	),
	'finances.listBalances': amazonsellingpartnerSchemaEntry(
		'finances.listBalances',
	),
	'finances.listFinancialEventGroups': amazonsellingpartnerSchemaEntry(
		'finances.listFinancialEventGroups',
	),
	'finances.listSummary': amazonsellingpartnerSchemaEntry(
		'finances.listSummary',
	),
	'finances.listTransactions': amazonsellingpartnerSchemaEntry(
		'finances.listTransactions',
	),
	'financesInvoices.getInvoice': amazonsellingpartnerSchemaEntry(
		'financesInvoices.getInvoice',
	),
	'financesInvoices.getInvoiceHeaders': amazonsellingpartnerSchemaEntry(
		'financesInvoices.getInvoiceHeaders',
	),
	'fulfillmentInbound.cancelInboundPlan': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.cancelInboundPlan',
	),
	'fulfillmentInbound.cancelSelfShipAppointment':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.cancelSelfShipAppointment',
		),
	'fulfillmentInbound.confirmDeliveryWindowOptions':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.confirmDeliveryWindowOptions',
		),
	'fulfillmentInbound.confirmPackingOption': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.confirmPackingOption',
	),
	'fulfillmentInbound.confirmPlacementOption': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.confirmPlacementOption',
	),
	'fulfillmentInbound.confirmShipmentContentUpdatePreview':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.confirmShipmentContentUpdatePreview',
		),
	'fulfillmentInbound.confirmTransportationOptions':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.confirmTransportationOptions',
		),
	'fulfillmentInbound.createInboundPlan': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.createInboundPlan',
	),
	'fulfillmentInbound.createMarketplaceItemLabels':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.createMarketplaceItemLabels',
		),
	'fulfillmentInbound.generateDeliveryWindowOptions':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.generateDeliveryWindowOptions',
		),
	'fulfillmentInbound.generatePackingOptions': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.generatePackingOptions',
	),
	'fulfillmentInbound.generatePlacementOptions':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.generatePlacementOptions',
		),
	'fulfillmentInbound.generateSelfShipAppointmentSlots':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.generateSelfShipAppointmentSlots',
		),
	'fulfillmentInbound.generateShipmentContentUpdatePreviews':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.generateShipmentContentUpdatePreviews',
		),
	'fulfillmentInbound.generateTransportationOptions':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.generateTransportationOptions',
		),
	'fulfillmentInbound.getBillOfLading': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.getBillOfLading',
	),
	'fulfillmentInbound.getDeliveryChallanDocument':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.getDeliveryChallanDocument',
		),
	'fulfillmentInbound.getInboundOperationStatus':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.getInboundOperationStatus',
		),
	'fulfillmentInbound.getInboundPlan': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.getInboundPlan',
	),
	'fulfillmentInbound.getLabels': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.getLabels',
	),
	'fulfillmentInbound.getPrepInstructions': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.getPrepInstructions',
	),
	'fulfillmentInbound.getSelfShipAppointmentSlots':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.getSelfShipAppointmentSlots',
		),
	'fulfillmentInbound.getShipment': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.getShipment',
	),
	'fulfillmentInbound.getShipmentContentUpdatePreview':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.getShipmentContentUpdatePreview',
		),
	'fulfillmentInbound.getShipmentItems': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.getShipmentItems',
	),
	'fulfillmentInbound.getShipmentItemsByShipmentId':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.getShipmentItemsByShipmentId',
		),
	'fulfillmentInbound.getShipments': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.getShipments',
	),
	'fulfillmentInbound.listDeliveryWindowOptions':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.listDeliveryWindowOptions',
		),
	'fulfillmentInbound.listInboundPlanBoxes': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.listInboundPlanBoxes',
	),
	'fulfillmentInbound.listInboundPlanItems': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.listInboundPlanItems',
	),
	'fulfillmentInbound.listInboundPlanPallets': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.listInboundPlanPallets',
	),
	'fulfillmentInbound.listInboundPlans': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.listInboundPlans',
	),
	'fulfillmentInbound.listItemComplianceDetails':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.listItemComplianceDetails',
		),
	'fulfillmentInbound.listPackingGroupBoxes': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.listPackingGroupBoxes',
	),
	'fulfillmentInbound.listPackingGroupItems': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.listPackingGroupItems',
	),
	'fulfillmentInbound.listPackingOptions': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.listPackingOptions',
	),
	'fulfillmentInbound.listPlacementOptions': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.listPlacementOptions',
	),
	'fulfillmentInbound.listPrepDetails': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.listPrepDetails',
	),
	'fulfillmentInbound.listShipmentBoxes': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.listShipmentBoxes',
	),
	'fulfillmentInbound.listShipmentContentUpdatePreviews':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.listShipmentContentUpdatePreviews',
		),
	'fulfillmentInbound.listShipmentItems': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.listShipmentItems',
	),
	'fulfillmentInbound.listShipmentPallets': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.listShipmentPallets',
	),
	'fulfillmentInbound.listTransportationOptions':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.listTransportationOptions',
		),
	'fulfillmentInbound.scheduleSelfShipAppointment':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.scheduleSelfShipAppointment',
		),
	'fulfillmentInbound.setPackingInformation': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.setPackingInformation',
	),
	'fulfillmentInbound.setPrepDetails': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.setPrepDetails',
	),
	'fulfillmentInbound.updateInboundPlanName': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.updateInboundPlanName',
	),
	'fulfillmentInbound.updateItemComplianceDetails':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.updateItemComplianceDetails',
		),
	'fulfillmentInbound.updateShipmentName': amazonsellingpartnerSchemaEntry(
		'fulfillmentInbound.updateShipmentName',
	),
	'fulfillmentInbound.updateShipmentSourceAddress':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.updateShipmentSourceAddress',
		),
	'fulfillmentInbound.updateShipmentTrackingDetails':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentInbound.updateShipmentTrackingDetails',
		),
	'fulfillmentOutbound.cancelFulfillmentOrder': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.cancelFulfillmentOrder',
	),
	'fulfillmentOutbound.cancelOrder': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.cancelOrder',
	),
	'fulfillmentOutbound.createFulfillmentOrder': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.createFulfillmentOrder',
	),
	'fulfillmentOutbound.createFulfillmentReturn':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentOutbound.createFulfillmentReturn',
		),
	'fulfillmentOutbound.createOrder': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.createOrder',
	),
	'fulfillmentOutbound.deliveryOffers': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.deliveryOffers',
	),
	'fulfillmentOutbound.downloadDeliveryImage': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.downloadDeliveryImage',
	),
	'fulfillmentOutbound.downloadOrderDeliveryPhoto':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentOutbound.downloadOrderDeliveryPhoto',
		),
	'fulfillmentOutbound.getFeatureInventory': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.getFeatureInventory',
	),
	'fulfillmentOutbound.getFeatureSKU': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.getFeatureSKU',
	),
	'fulfillmentOutbound.getFeatures': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.getFeatures',
	),
	'fulfillmentOutbound.getFulfillmentOrder': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.getFulfillmentOrder',
	),
	'fulfillmentOutbound.getFulfillmentPreview': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.getFulfillmentPreview',
	),
	'fulfillmentOutbound.getOffers': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.getOffers',
	),
	'fulfillmentOutbound.getOrder': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.getOrder',
	),
	'fulfillmentOutbound.getOrderPreview': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.getOrderPreview',
	),
	'fulfillmentOutbound.getPackageTrackingDetails':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentOutbound.getPackageTrackingDetails',
		),
	'fulfillmentOutbound.listAllFulfillmentOrders':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentOutbound.listAllFulfillmentOrders',
		),
	'fulfillmentOutbound.listOrders': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.listOrders',
	),
	'fulfillmentOutbound.listReturnReasonCodes': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.listReturnReasonCodes',
	),
	'fulfillmentOutbound.submitFulfillmentOrderStatusUpdate':
		amazonsellingpartnerSchemaEntry(
			'fulfillmentOutbound.submitFulfillmentOrderStatusUpdate',
		),
	'fulfillmentOutbound.updateFulfillmentOrder': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.updateFulfillmentOrder',
	),
	'fulfillmentOutbound.updateOrder': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.updateOrder',
	),
	'fulfillmentOutbound.updateOrderStatus': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.updateOrderStatus',
	),
	'fulfillmentOutbound.updatePackage': amazonsellingpartnerSchemaEntry(
		'fulfillmentOutbound.updatePackage',
	),
	'invoices.createGovernmentInvoice': amazonsellingpartnerSchemaEntry(
		'invoices.createGovernmentInvoice',
	),
	'invoices.createInvoicesExport': amazonsellingpartnerSchemaEntry(
		'invoices.createInvoicesExport',
	),
	'invoices.downloadGovernmentInvoiceDocument': amazonsellingpartnerSchemaEntry(
		'invoices.downloadGovernmentInvoiceDocument',
	),
	'invoices.downloadInvoicesDocument': amazonsellingpartnerSchemaEntry(
		'invoices.downloadInvoicesDocument',
	),
	'invoices.getGovernmentInvoiceDocument': amazonsellingpartnerSchemaEntry(
		'invoices.getGovernmentInvoiceDocument',
	),
	'invoices.getGovernmentInvoiceStatus': amazonsellingpartnerSchemaEntry(
		'invoices.getGovernmentInvoiceStatus',
	),
	'invoices.getInvoice': amazonsellingpartnerSchemaEntry('invoices.getInvoice'),
	'invoices.getInvoices': amazonsellingpartnerSchemaEntry(
		'invoices.getInvoices',
	),
	'invoices.getInvoicesAttributes': amazonsellingpartnerSchemaEntry(
		'invoices.getInvoicesAttributes',
	),
	'invoices.getInvoicesDocument': amazonsellingpartnerSchemaEntry(
		'invoices.getInvoicesDocument',
	),
	'invoices.getInvoicesExport': amazonsellingpartnerSchemaEntry(
		'invoices.getInvoicesExport',
	),
	'invoices.getInvoicesExports': amazonsellingpartnerSchemaEntry(
		'invoices.getInvoicesExports',
	),
	'listingsItems.deleteListingsItem': amazonsellingpartnerSchemaEntry(
		'listingsItems.deleteListingsItem',
	),
	'listingsItems.getListingsItem': amazonsellingpartnerSchemaEntry(
		'listingsItems.getListingsItem',
	),
	'listingsItems.patchListingsItem': amazonsellingpartnerSchemaEntry(
		'listingsItems.patchListingsItem',
	),
	'listingsItems.putListingsItem': amazonsellingpartnerSchemaEntry(
		'listingsItems.putListingsItem',
	),
	'listingsItems.searchListingsItems': amazonsellingpartnerSchemaEntry(
		'listingsItems.searchListingsItems',
	),
	'listingsRestrictions.getListingsRestrictions':
		amazonsellingpartnerSchemaEntry(
			'listingsRestrictions.getListingsRestrictions',
		),
	'merchantFulfillment.cancelShipment': amazonsellingpartnerSchemaEntry(
		'merchantFulfillment.cancelShipment',
	),
	'merchantFulfillment.createShipment': amazonsellingpartnerSchemaEntry(
		'merchantFulfillment.createShipment',
	),
	'merchantFulfillment.getAdditionalSellerInputs':
		amazonsellingpartnerSchemaEntry(
			'merchantFulfillment.getAdditionalSellerInputs',
		),
	'merchantFulfillment.getEligibleShipmentServices':
		amazonsellingpartnerSchemaEntry(
			'merchantFulfillment.getEligibleShipmentServices',
		),
	'merchantFulfillment.getShipment': amazonsellingpartnerSchemaEntry(
		'merchantFulfillment.getShipment',
	),
	'messaging.confirmCustomizationDetails': amazonsellingpartnerSchemaEntry(
		'messaging.confirmCustomizationDetails',
	),
	'messaging.createAutomationConfiguration': amazonsellingpartnerSchemaEntry(
		'messaging.createAutomationConfiguration',
	),
	'messaging.createConfirmDeliveryDetails': amazonsellingpartnerSchemaEntry(
		'messaging.createConfirmDeliveryDetails',
	),
	'messaging.createConfirmOrderDetails': amazonsellingpartnerSchemaEntry(
		'messaging.createConfirmOrderDetails',
	),
	'messaging.createConfirmServiceDetails': amazonsellingpartnerSchemaEntry(
		'messaging.createConfirmServiceDetails',
	),
	'messaging.createDigitalAccessKey': amazonsellingpartnerSchemaEntry(
		'messaging.createDigitalAccessKey',
	),
	'messaging.createLegalDisclosure': amazonsellingpartnerSchemaEntry(
		'messaging.createLegalDisclosure',
	),
	'messaging.createUnexpectedProblem': amazonsellingpartnerSchemaEntry(
		'messaging.createUnexpectedProblem',
	),
	'messaging.createWarranty': amazonsellingpartnerSchemaEntry(
		'messaging.createWarranty',
	),
	'messaging.getAttributes': amazonsellingpartnerSchemaEntry(
		'messaging.getAttributes',
	),
	'messaging.getAutomationConfiguration': amazonsellingpartnerSchemaEntry(
		'messaging.getAutomationConfiguration',
	),
	'messaging.getMessagingActionsForOrder': amazonsellingpartnerSchemaEntry(
		'messaging.getMessagingActionsForOrder',
	),
	'messaging.listAutomationConfigurations': amazonsellingpartnerSchemaEntry(
		'messaging.listAutomationConfigurations',
	),
	'messaging.sendInvoice': amazonsellingpartnerSchemaEntry(
		'messaging.sendInvoice',
	),
	'messaging.updateAutomationConfiguration': amazonsellingpartnerSchemaEntry(
		'messaging.updateAutomationConfiguration',
	),
	'notifications.createDestination': amazonsellingpartnerSchemaEntry(
		'notifications.createDestination',
	),
	'notifications.createSubscription': amazonsellingpartnerSchemaEntry(
		'notifications.createSubscription',
	),
	'notifications.deleteDestination': amazonsellingpartnerSchemaEntry(
		'notifications.deleteDestination',
	),
	'notifications.deleteSubscriptionById': amazonsellingpartnerSchemaEntry(
		'notifications.deleteSubscriptionById',
	),
	'notifications.getDestination': amazonsellingpartnerSchemaEntry(
		'notifications.getDestination',
	),
	'notifications.getDestinations': amazonsellingpartnerSchemaEntry(
		'notifications.getDestinations',
	),
	'notifications.getSubscription': amazonsellingpartnerSchemaEntry(
		'notifications.getSubscription',
	),
	'notifications.getSubscriptionById': amazonsellingpartnerSchemaEntry(
		'notifications.getSubscriptionById',
	),
	'notifications.getSubscriptions': amazonsellingpartnerSchemaEntry(
		'notifications.getSubscriptions',
	),
	'notifications.sendTestNotification': amazonsellingpartnerSchemaEntry(
		'notifications.sendTestNotification',
	),
	'orders.confirmShipment': amazonsellingpartnerSchemaEntry(
		'orders.confirmShipment',
	),
	'orders.getOrder': amazonsellingpartnerSchemaEntry('orders.getOrder'),
	'orders.getOrderRegulatedInfo': amazonsellingpartnerSchemaEntry(
		'orders.getOrderRegulatedInfo',
	),
	'orders.searchOrders': amazonsellingpartnerSchemaEntry('orders.searchOrders'),
	'orders.updateShipmentStatus': amazonsellingpartnerSchemaEntry(
		'orders.updateShipmentStatus',
	),
	'orders.updateVerificationStatus': amazonsellingpartnerSchemaEntry(
		'orders.updateVerificationStatus',
	),
	'productFees.getMyFeesEstimateForASIN': amazonsellingpartnerSchemaEntry(
		'productFees.getMyFeesEstimateForASIN',
	),
	'productFees.getMyFeesEstimateForSKU': amazonsellingpartnerSchemaEntry(
		'productFees.getMyFeesEstimateForSKU',
	),
	'productFees.getMyFeesEstimates': amazonsellingpartnerSchemaEntry(
		'productFees.getMyFeesEstimates',
	),
	'productPricing.getCompetitivePricing': amazonsellingpartnerSchemaEntry(
		'productPricing.getCompetitivePricing',
	),
	'productPricing.getCompetitiveSummary': amazonsellingpartnerSchemaEntry(
		'productPricing.getCompetitiveSummary',
	),
	'productPricing.getFeaturedOfferExpectedPriceBatch':
		amazonsellingpartnerSchemaEntry(
			'productPricing.getFeaturedOfferExpectedPriceBatch',
		),
	'productPricing.getItemOffers': amazonsellingpartnerSchemaEntry(
		'productPricing.getItemOffers',
	),
	'productPricing.getItemOffersBatch': amazonsellingpartnerSchemaEntry(
		'productPricing.getItemOffersBatch',
	),
	'productPricing.getListingOffers': amazonsellingpartnerSchemaEntry(
		'productPricing.getListingOffers',
	),
	'productPricing.getListingOffersBatch': amazonsellingpartnerSchemaEntry(
		'productPricing.getListingOffersBatch',
	),
	'productPricing.getPricing': amazonsellingpartnerSchemaEntry(
		'productPricing.getPricing',
	),
	'productTypeDefinitions.getDefinitionsProductType':
		amazonsellingpartnerSchemaEntry(
			'productTypeDefinitions.getDefinitionsProductType',
		),
	'productTypeDefinitions.getSchema': amazonsellingpartnerSchemaEntry(
		'productTypeDefinitions.getSchema',
	),
	'productTypeDefinitions.searchDefinitionsProductTypes':
		amazonsellingpartnerSchemaEntry(
			'productTypeDefinitions.searchDefinitionsProductTypes',
		),
	'promotions.getPromotion': amazonsellingpartnerSchemaEntry(
		'promotions.getPromotion',
	),
	'promotions.getSelection': amazonsellingpartnerSchemaEntry(
		'promotions.getSelection',
	),
	'promotions.searchPromotions': amazonsellingpartnerSchemaEntry(
		'promotions.searchPromotions',
	),
	'replenishment.getSellingPartnerMetrics': amazonsellingpartnerSchemaEntry(
		'replenishment.getSellingPartnerMetrics',
	),
	'replenishment.listOfferMetrics': amazonsellingpartnerSchemaEntry(
		'replenishment.listOfferMetrics',
	),
	'replenishment.listOffers': amazonsellingpartnerSchemaEntry(
		'replenishment.listOffers',
	),
	'reports.cancelReport': amazonsellingpartnerSchemaEntry(
		'reports.cancelReport',
	),
	'reports.cancelReportSchedule': amazonsellingpartnerSchemaEntry(
		'reports.cancelReportSchedule',
	),
	'reports.createReport': amazonsellingpartnerSchemaEntry(
		'reports.createReport',
	),
	'reports.createReportSchedule': amazonsellingpartnerSchemaEntry(
		'reports.createReportSchedule',
	),
	'reports.downloadReportDocument': amazonsellingpartnerSchemaEntry(
		'reports.downloadReportDocument',
	),
	'reports.getReport': amazonsellingpartnerSchemaEntry('reports.getReport'),
	'reports.getReportDocument': amazonsellingpartnerSchemaEntry(
		'reports.getReportDocument',
	),
	'reports.getReportSchedule': amazonsellingpartnerSchemaEntry(
		'reports.getReportSchedule',
	),
	'reports.getReportSchedules': amazonsellingpartnerSchemaEntry(
		'reports.getReportSchedules',
	),
	'reports.getReports': amazonsellingpartnerSchemaEntry('reports.getReports'),
	'sales.getOrderMetrics': amazonsellingpartnerSchemaEntry(
		'sales.getOrderMetrics',
	),
	'sellers.getAccount': amazonsellingpartnerSchemaEntry('sellers.getAccount'),
	'sellers.getMarketplaceParticipations': amazonsellingpartnerSchemaEntry(
		'sellers.getMarketplaceParticipations',
	),
	'services.addAppointmentForServiceJobByServiceJobId':
		amazonsellingpartnerSchemaEntry(
			'services.addAppointmentForServiceJobByServiceJobId',
		),
	'services.assignAppointmentResources': amazonsellingpartnerSchemaEntry(
		'services.assignAppointmentResources',
	),
	'services.cancelReservation': amazonsellingpartnerSchemaEntry(
		'services.cancelReservation',
	),
	'services.cancelServiceJobByServiceJobId': amazonsellingpartnerSchemaEntry(
		'services.cancelServiceJobByServiceJobId',
	),
	'services.completeServiceJobByServiceJobId': amazonsellingpartnerSchemaEntry(
		'services.completeServiceJobByServiceJobId',
	),
	'services.createReservation': amazonsellingpartnerSchemaEntry(
		'services.createReservation',
	),
	'services.createServiceDocumentUploadDestination':
		amazonsellingpartnerSchemaEntry(
			'services.createServiceDocumentUploadDestination',
		),
	'services.getAppointmentSlots': amazonsellingpartnerSchemaEntry(
		'services.getAppointmentSlots',
	),
	'services.getAppointmmentSlotsByJobId': amazonsellingpartnerSchemaEntry(
		'services.getAppointmmentSlotsByJobId',
	),
	'services.getFixedSlotCapacity': amazonsellingpartnerSchemaEntry(
		'services.getFixedSlotCapacity',
	),
	'services.getRangeSlotCapacity': amazonsellingpartnerSchemaEntry(
		'services.getRangeSlotCapacity',
	),
	'services.getServiceJobByServiceJobId': amazonsellingpartnerSchemaEntry(
		'services.getServiceJobByServiceJobId',
	),
	'services.getServiceJobs': amazonsellingpartnerSchemaEntry(
		'services.getServiceJobs',
	),
	'services.rescheduleAppointmentForServiceJobByServiceJobId':
		amazonsellingpartnerSchemaEntry(
			'services.rescheduleAppointmentForServiceJobByServiceJobId',
		),
	'services.setAppointmentFulfillmentData': amazonsellingpartnerSchemaEntry(
		'services.setAppointmentFulfillmentData',
	),
	'services.updateReservation': amazonsellingpartnerSchemaEntry(
		'services.updateReservation',
	),
	'services.updateSchedule': amazonsellingpartnerSchemaEntry(
		'services.updateSchedule',
	),
	'shipmentInvoicing.getInvoiceStatus': amazonsellingpartnerSchemaEntry(
		'shipmentInvoicing.getInvoiceStatus',
	),
	'shipmentInvoicing.getShipmentDetails': amazonsellingpartnerSchemaEntry(
		'shipmentInvoicing.getShipmentDetails',
	),
	'shipmentInvoicing.submitInvoice': amazonsellingpartnerSchemaEntry(
		'shipmentInvoicing.submitInvoice',
	),
	'shipping.cancelShipment': amazonsellingpartnerSchemaEntry(
		'shipping.cancelShipment',
	),
	'shipping.createClaim': amazonsellingpartnerSchemaEntry(
		'shipping.createClaim',
	),
	'shipping.directPurchaseShipment': amazonsellingpartnerSchemaEntry(
		'shipping.directPurchaseShipment',
	),
	'shipping.generateCollectionForm': amazonsellingpartnerSchemaEntry(
		'shipping.generateCollectionForm',
	),
	'shipping.getAccessPoints': amazonsellingpartnerSchemaEntry(
		'shipping.getAccessPoints',
	),
	'shipping.getAdditionalInputs': amazonsellingpartnerSchemaEntry(
		'shipping.getAdditionalInputs',
	),
	'shipping.getCarrierAccountFormInputs': amazonsellingpartnerSchemaEntry(
		'shipping.getCarrierAccountFormInputs',
	),
	'shipping.getCarrierAccounts': amazonsellingpartnerSchemaEntry(
		'shipping.getCarrierAccounts',
	),
	'shipping.getCollectionForm': amazonsellingpartnerSchemaEntry(
		'shipping.getCollectionForm',
	),
	'shipping.getCollectionFormHistory': amazonsellingpartnerSchemaEntry(
		'shipping.getCollectionFormHistory',
	),
	'shipping.getRates': amazonsellingpartnerSchemaEntry('shipping.getRates'),
	'shipping.getShipmentDocuments': amazonsellingpartnerSchemaEntry(
		'shipping.getShipmentDocuments',
	),
	'shipping.getTracking': amazonsellingpartnerSchemaEntry(
		'shipping.getTracking',
	),
	'shipping.getUnmanifestedShipments': amazonsellingpartnerSchemaEntry(
		'shipping.getUnmanifestedShipments',
	),
	'shipping.linkCarrierAccount': amazonsellingpartnerSchemaEntry(
		'shipping.linkCarrierAccount',
	),
	'shipping.oneClickShipment': amazonsellingpartnerSchemaEntry(
		'shipping.oneClickShipment',
	),
	'shipping.purchaseShipment': amazonsellingpartnerSchemaEntry(
		'shipping.purchaseShipment',
	),
	'shipping.submitNdrFeedback': amazonsellingpartnerSchemaEntry(
		'shipping.submitNdrFeedback',
	),
	'shipping.unlinkCarrierAccount': amazonsellingpartnerSchemaEntry(
		'shipping.unlinkCarrierAccount',
	),
	'shippingV1.cancelShipment': amazonsellingpartnerSchemaEntry(
		'shippingV1.cancelShipment',
	),
	'shippingV1.createShipment': amazonsellingpartnerSchemaEntry(
		'shippingV1.createShipment',
	),
	'shippingV1.getAccount': amazonsellingpartnerSchemaEntry(
		'shippingV1.getAccount',
	),
	'shippingV1.getRates': amazonsellingpartnerSchemaEntry('shippingV1.getRates'),
	'shippingV1.getShipment': amazonsellingpartnerSchemaEntry(
		'shippingV1.getShipment',
	),
	'shippingV1.getTrackingInformation': amazonsellingpartnerSchemaEntry(
		'shippingV1.getTrackingInformation',
	),
	'shippingV1.purchaseLabels': amazonsellingpartnerSchemaEntry(
		'shippingV1.purchaseLabels',
	),
	'shippingV1.purchaseShipment': amazonsellingpartnerSchemaEntry(
		'shippingV1.purchaseShipment',
	),
	'shippingV1.retrieveShippingLabel': amazonsellingpartnerSchemaEntry(
		'shippingV1.retrieveShippingLabel',
	),
	'solicitations.createProductReviewAndSellerFeedbackSolicitation':
		amazonsellingpartnerSchemaEntry(
			'solicitations.createProductReviewAndSellerFeedbackSolicitation',
		),
	'solicitations.getSolicitationActionsForOrder':
		amazonsellingpartnerSchemaEntry(
			'solicitations.getSolicitationActionsForOrder',
		),
	'supplySources.archiveSupplySource': amazonsellingpartnerSchemaEntry(
		'supplySources.archiveSupplySource',
	),
	'supplySources.createSupplySource': amazonsellingpartnerSchemaEntry(
		'supplySources.createSupplySource',
	),
	'supplySources.getSupplySource': amazonsellingpartnerSchemaEntry(
		'supplySources.getSupplySource',
	),
	'supplySources.getSupplySources': amazonsellingpartnerSchemaEntry(
		'supplySources.getSupplySources',
	),
	'supplySources.updateSupplySource': amazonsellingpartnerSchemaEntry(
		'supplySources.updateSupplySource',
	),
	'supplySources.updateSupplySourceStatus': amazonsellingpartnerSchemaEntry(
		'supplySources.updateSupplySourceStatus',
	),
	'support.downloadAttachment': amazonsellingpartnerSchemaEntry(
		'support.downloadAttachment',
	),
	'support.getCase': amazonsellingpartnerSchemaEntry('support.getCase'),
	'support.listCases': amazonsellingpartnerSchemaEntry('support.listCases'),
	'support.listContacts': amazonsellingpartnerSchemaEntry(
		'support.listContacts',
	),
	'tracking.getShipmentTracking': amazonsellingpartnerSchemaEntry(
		'tracking.getShipmentTracking',
	),
	'transfers.getPaymentMethods': amazonsellingpartnerSchemaEntry(
		'transfers.getPaymentMethods',
	),
	'transfers.initiatePayout': amazonsellingpartnerSchemaEntry(
		'transfers.initiatePayout',
	),
	'transfers.listExpectedPayouts': amazonsellingpartnerSchemaEntry(
		'transfers.listExpectedPayouts',
	),
	'transfers.listPayouts': amazonsellingpartnerSchemaEntry(
		'transfers.listPayouts',
	),
	'uploads.createUploadDestinationForResource': amazonsellingpartnerSchemaEntry(
		'uploads.createUploadDestinationForResource',
	),
	'vehicles.getVehicles': amazonsellingpartnerSchemaEntry(
		'vehicles.getVehicles',
	),
	'vendorDfInventory.submitInventoryUpdate': amazonsellingpartnerSchemaEntry(
		'vendorDfInventory.submitInventoryUpdate',
	),
	'vendorDfOrders.getOrder': amazonsellingpartnerSchemaEntry(
		'vendorDfOrders.getOrder',
	),
	'vendorDfOrders.getOrders': amazonsellingpartnerSchemaEntry(
		'vendorDfOrders.getOrders',
	),
	'vendorDfOrders.submitAcknowledgement': amazonsellingpartnerSchemaEntry(
		'vendorDfOrders.submitAcknowledgement',
	),
	'vendorDfPayments.submitInvoice': amazonsellingpartnerSchemaEntry(
		'vendorDfPayments.submitInvoice',
	),
	'vendorDfSandbox.generateOrderScenarios': amazonsellingpartnerSchemaEntry(
		'vendorDfSandbox.generateOrderScenarios',
	),
	'vendorDfSandbox.getOrderScenarios': amazonsellingpartnerSchemaEntry(
		'vendorDfSandbox.getOrderScenarios',
	),
	'vendorDfShipping.createContainerLabel': amazonsellingpartnerSchemaEntry(
		'vendorDfShipping.createContainerLabel',
	),
	'vendorDfShipping.createShippingLabels': amazonsellingpartnerSchemaEntry(
		'vendorDfShipping.createShippingLabels',
	),
	'vendorDfShipping.getCustomerInvoice': amazonsellingpartnerSchemaEntry(
		'vendorDfShipping.getCustomerInvoice',
	),
	'vendorDfShipping.getCustomerInvoices': amazonsellingpartnerSchemaEntry(
		'vendorDfShipping.getCustomerInvoices',
	),
	'vendorDfShipping.getPackingSlip': amazonsellingpartnerSchemaEntry(
		'vendorDfShipping.getPackingSlip',
	),
	'vendorDfShipping.getPackingSlips': amazonsellingpartnerSchemaEntry(
		'vendorDfShipping.getPackingSlips',
	),
	'vendorDfShipping.getShippingLabel': amazonsellingpartnerSchemaEntry(
		'vendorDfShipping.getShippingLabel',
	),
	'vendorDfShipping.getShippingLabels': amazonsellingpartnerSchemaEntry(
		'vendorDfShipping.getShippingLabels',
	),
	'vendorDfShipping.submitShipmentConfirmations':
		amazonsellingpartnerSchemaEntry(
			'vendorDfShipping.submitShipmentConfirmations',
		),
	'vendorDfShipping.submitShipmentStatusUpdates':
		amazonsellingpartnerSchemaEntry(
			'vendorDfShipping.submitShipmentStatusUpdates',
		),
	'vendorDfShipping.submitShippingLabelRequest':
		amazonsellingpartnerSchemaEntry(
			'vendorDfShipping.submitShippingLabelRequest',
		),
	'vendorDfTransactions.getTransactionStatus': amazonsellingpartnerSchemaEntry(
		'vendorDfTransactions.getTransactionStatus',
	),
	'vendorInvoices.submitInvoices': amazonsellingpartnerSchemaEntry(
		'vendorInvoices.submitInvoices',
	),
	'vendorOrders.getPurchaseOrder': amazonsellingpartnerSchemaEntry(
		'vendorOrders.getPurchaseOrder',
	),
	'vendorOrders.getPurchaseOrders': amazonsellingpartnerSchemaEntry(
		'vendorOrders.getPurchaseOrders',
	),
	'vendorOrders.getPurchaseOrdersStatus': amazonsellingpartnerSchemaEntry(
		'vendorOrders.getPurchaseOrdersStatus',
	),
	'vendorOrders.submitAcknowledgement': amazonsellingpartnerSchemaEntry(
		'vendorOrders.submitAcknowledgement',
	),
	'vendorShipments.getShipmentDetails': amazonsellingpartnerSchemaEntry(
		'vendorShipments.getShipmentDetails',
	),
	'vendorShipments.getShipmentLabels': amazonsellingpartnerSchemaEntry(
		'vendorShipments.getShipmentLabels',
	),
	'vendorShipments.submitShipmentConfirmations':
		amazonsellingpartnerSchemaEntry(
			'vendorShipments.submitShipmentConfirmations',
		),
	'vendorShipments.submitShipments': amazonsellingpartnerSchemaEntry(
		'vendorShipments.submitShipments',
	),
	'vendorTransactionStatus.getTransaction': amazonsellingpartnerSchemaEntry(
		'vendorTransactionStatus.getTransaction',
	),
} satisfies RequiredPluginEndpointSchemas<
	typeof amazonsellingpartnerEndpointsNested
>;

export const amazonsellingpartnerEndpointMeta = {
	'actionItems.dismissActionItem': {
		riskLevel: 'write',
		description:
			'Dismiss the specified action item. An optional reason can be provided. Body: reason.',
	},
	'actionItems.getActionItem': {
		riskLevel: 'read',
		description:
			'Retrieve a single action item by ID with full detail. Query: locale, includedData.',
	},
	'actionItems.listActionItems': {
		riskLevel: 'read',
		description:
			'Retrieve a paginated, filterable list of action items for the selling partner. When you specify multiple filters, only action items that match all of them are returned. When you specify multiple values for one filter, action items that match any of those values are returned. Query: statuses, classifications, typeDefinitionIds, marketplaceIds, updatedAfter, updatedBefore, includedData, sortBy, sortOrder, pageSize, and more.',
	},
	'actionPlans.createActionPlan': {
		riskLevel: 'destructive',
		description:
			"Creates an action plan from a template. Use `mode=PREVIEW` to return the plan without creating or executing it. Omit `mode` to create the plan and submit it for execution. Query: mode, locale. Body: planTemplateId (required), actionItem, inputs. Without mode=PREVIEW it submits the plan and Amazon runs its actions on the seller's account.",
	},
	'actionPlans.getActionPlan': {
		riskLevel: 'read',
		description:
			"Returns an action plan by ID. Use `includedData=steps` to include the plan's steps with their resolved input and output values. Query: locale, includedData.",
	},
	'actionPlans.listActionPlans': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of the seller's action plans, sorted newest first by `createdDate`. Multiple filters are combined with a logical AND. Multiple values in a single filter are combined with a logical OR. Query: statuses, planTemplateIds, actionItemIds, createdAfter, createdBefore, pageSize, pageToken, locale, includedData.",
	},
	'aplusContent.createContentDocument': {
		riskLevel: 'write',
		description:
			'Create a new A+ Content document. Query: marketplaceId (required). Body: contentDocument (required). Amazon allows createContentDocument 10 calls a second (burst 10).',
	},
	'aplusContent.createMedia': {
		riskLevel: 'destructive',
		description:
			"Create a media asset record. The `mediaType` field determines the type of asset to create. This operation is idempotent; if the asset or pairing already exists with identical metadata, this operation returns a `200` response with existing data. Returns `201` when a new asset or pairing is created. Returns `409` if the asset or pairing already exists but the metadata fields differ. If an `uploadDestinationId` is provided, it is resolved to its `mediaId` before any further processing. A request that references an asset by `uploadDestinationId` and a subsequent request that uses the resulting `mediaId` are treated as referring to the same identity. Body: mediaType (required), uploadDestinationId, mediaId, title, descriptions, relatedMedia. Registers an uploaded image for A+ Content on the seller's products. Amazon allows createMedia 10 calls a second (burst 10).",
	},
	'aplusContent.getContentDocument': {
		riskLevel: 'read',
		description:
			'Retrieve an A+ Content document, if available. Query: marketplaceId (required), includedDataSet (required). Amazon allows getContentDocument 10 calls a second (burst 10).',
	},
	'aplusContent.getMedia': {
		riskLevel: 'read',
		description:
			'Retrieve media metadata and related media for a given media ID. The response uses the unified Media shape. Related media associations are also included in the response. When `associatedMediaId` is provided, `relatedMedia` is filtered to the specific pairing. When omitted, all related media are returned. Query: associatedMediaId. Amazon allows getMedia 10 calls a second (burst 10).',
	},
	'aplusContent.listContentDocumentAsinRelations': {
		riskLevel: 'read',
		description:
			'Retrieve a list of ASINs related to the specified A+ Content document, if available. If you do not include the `asinSet` parameter, the operation returns all ASINs related to the content document. Query: marketplaceId (required), includedDataSet, asinSet, pageToken. Amazon allows listContentDocumentAsinRelations 10 calls a second (burst 10).',
	},
	'aplusContent.postContentDocumentApprovalSubmission': {
		riskLevel: 'destructive',
		description:
			"Submits an A+ Content document for review, approval, and publishing. Query: marketplaceId (required). Submits the A+ Content for review; once approved it is published on the products' detail pages. Amazon allows postContentDocumentApprovalSubmission 10 calls a second (burst 10).",
	},
	'aplusContent.postContentDocumentAsinRelations': {
		riskLevel: 'destructive',
		description:
			'Replaces all ASINs related to the specified A+ Content document, if available. This may add or remove ASINs, depending on the current set of related ASINs. Removing an ASIN has the side effect of suspending the content document from that ASIN. Query: marketplaceId (required). Body: asinSet (required). Replaces the products the content shows on; approved content is published on the new ones. Amazon allows postContentDocumentAsinRelations 10 calls a second (burst 10).',
	},
	'aplusContent.postContentDocumentSuspendSubmission': {
		riskLevel: 'destructive',
		description:
			"Submits a request to suspend visible A+ Content. This neither deletes the content document nor the ASIN relations. Query: marketplaceId (required). Hides the A+ Content from the products' detail pages. Amazon allows postContentDocumentSuspendSubmission 10 calls a second (burst 10).",
	},
	'aplusContent.searchContentDocuments': {
		riskLevel: 'read',
		description:
			'Retrieve a list of all A+ Content documents assigned to a selling partner. This operation returns only the metadata of the A+ Content documents. Call the `getContentDocument` operation to get the actual contents of the A+ Content documents. Query: marketplaceId (required), pageToken. Amazon allows searchContentDocuments 10 calls a second (burst 10).',
	},
	'aplusContent.searchContentPublishRecords': {
		riskLevel: 'read',
		description:
			'Searches for A+ Content publishing records, if available. Query: marketplaceId (required), asin (required), pageToken. Amazon allows searchContentPublishRecords 10 calls a second (burst 10).',
	},
	'aplusContent.updateContentDocument': {
		riskLevel: 'write',
		description:
			'Update an existing A+ Content document. Query: marketplaceId (required). Body: contentDocument (required). Amazon allows updateContentDocument 10 calls a second (burst 10).',
	},
	'aplusContent.updateMedia': {
		riskLevel: 'write',
		description:
			'Update metadata on an existing media asset. The `mediaId` path parameter identifies the target asset. For video-image pairing title updates, provide `associatedMediaId` as a query parameter. For video-level description updates or standalone image title updates, omit `associatedMediaId`. Each request updates either title or descriptions, but not both. Descriptions are upserted by locale; only provided locales are modified, and existing locales not in the request are preserved. The response contains the full unified Media shape. When `associatedMediaId` is provided, `relatedMedia` contains only the specified pairing. When `associatedMediaId` is absent, `relatedMedia` contains all affected pairings. Query: associatedMediaId. Body: title, descriptions. Amazon allows updateMedia 10 calls a second (burst 10).',
	},
	'aplusContent.validateContentDocumentAsinRelations': {
		riskLevel: 'read',
		description:
			'Checks if the A+ Content document is valid for use on a set of ASINs. Query: marketplaceId (required), asinSet. Body: contentDocument (required). Amazon allows validateContentDocumentAsinRelations 10 calls a second (burst 10).',
	},
	'appIntegrations.createNotification': {
		riskLevel: 'destructive',
		description:
			'Create a notification for sellers in Seller Central. Body: templateId (required), notificationParameters (required), marketplaceId. Shows the notification to the seller in Seller Central. Amazon allows createNotification 1 call a second (burst 5).',
	},
	'appIntegrations.deleteNotifications': {
		riskLevel: 'destructive',
		description:
			"Remove your application's notifications from the Appstore notifications dashboard. Body: templateId (required), deletionReason (required). Removes the app's notifications from the seller's Seller Central. Amazon allows deleteNotifications 1 call a second (burst 5).",
	},
	'appIntegrations.recordActionFeedback': {
		riskLevel: 'write',
		description:
			"Records the seller's response to a notification. Body: feedbackActionCode (required). Amazon allows recordActionFeedback 1 call a second (burst 5).",
	},
	'awd.cancelInbound': {
		riskLevel: 'destructive',
		description:
			'Cancels an AWD Inbound order and its associated shipment. Cancels the inbound order and its shipments. Amazon allows cancelInbound 1 call a second (burst 1).',
	},
	'awd.checkInboundEligibility': {
		riskLevel: 'read',
		description:
			'Determines if the packages you specify are eligible for an AWD inbound order and contains error details for ineligible packages. Body: packagesToInbound (required). Amazon allows checkInboundEligibility 1 call a second (burst 1).',
	},
	'awd.confirmInbound': {
		riskLevel: 'destructive',
		description:
			'Confirms an AWD inbound order in `DRAFT` status. Commits the inbound order to Amazon Warehousing and Distribution; storage and processing fees apply. Amazon allows confirmInbound 1 call a second (burst 1).',
	},
	'awd.confirmOutbound': {
		riskLevel: 'destructive',
		description:
			"Confirms an AWD outbound order for a set of shipments that contain items that must be outbound to a destination node. You can confirm the order only if it's in an`ELIGIBLE` state. Commits the outbound order: AWD ships the inventory out, with fees. Amazon allows confirmOutbound 1 call a second (burst 1).",
	},
	'awd.confirmReplenishmentOrder': {
		riskLevel: 'destructive',
		description:
			'Confirms an AWD replenishment order in ELIGIBLE state with a set of shipments containing items that are needed to be replenished to an FBA node. Order can only be confirmed in ELIGIBLE state. Commits the replenishment: AWD moves the inventory to FBA, with fees.',
	},
	'awd.createInbound': {
		riskLevel: 'write',
		description:
			'Creates a draft AWD inbound order with a list of packages for inbound shipment. The operation creates one shipment per order. Body: externalReferenceId, originAddress (required), packagesToInbound (required), preferences. Amazon allows createInbound 1 call a second (burst 1).',
	},
	'awd.createOutbound': {
		riskLevel: 'write',
		description:
			'Creates a draft AWD outbound order with the specified products. The API returns the order ID for the newly created order and starts an async validation check on the outbound products. After the validation check, the order status transitions from `VALIDATING` to `ELIGIBLE/INELIGIBLE`. Body: orderPreferences, packagesToOutbound, productsToOutbound. Amazon allows createOutbound 1 call a second (burst 1).',
	},
	'awd.createReplenishmentOrder': {
		riskLevel: 'destructive',
		description:
			'Creates an AWD replenishment order with given products to replenish. The API will return the order ID of the newly created order and also start an async validation check on the products to e. The order status will transition to ELIGIBLE/INELIGIBLE status from VALIDATING post validation check. Body: preferences, products. With `preferences.confirmation` AUTO, Amazon confirms the order once it is eligible and moves the inventory to FBA, which carries fees, as awd.confirmReplenishmentOrder does; MANUAL (the default) leaves a draft.',
	},
	'awd.getInbound': {
		riskLevel: 'read',
		description:
			'Retrieves an AWD inbound order. Amazon allows getInbound 2 calls a second (burst 2).',
	},
	'awd.getInboundShipment': {
		riskLevel: 'read',
		description:
			'Retrieves an AWD inbound shipment. Query: skuQuantities. Amazon allows getInboundShipment 2 calls a second (burst 2).',
	},
	'awd.getInboundShipmentLabels': {
		riskLevel: 'destructive',
		description:
			'Retrieves the box labels for a shipment ID that you specify. This is an asynchronous operation. If the label status is `GENERATED`, then the label URL is available. Query: pageType, formatType. The answer holds a presigned link to the document that works for whoever has it until it expires. Amazon allows getInboundShipmentLabels 1 call a second (burst 2).',
	},
	'awd.getLabelPageTypes': {
		riskLevel: 'read',
		description:
			'Retrieves the available label page types for a shipment ID that you specify. This is an asynchronous operation. If the label status is `GENERATED`, then the pageTypes are available. Amazon allows getLabelPageTypes 1 call a second (burst 2).',
	},
	'awd.getOutbound': {
		riskLevel: 'read',
		description:
			'Retrieves an AWD outbound order with a set of shipments that contain items that are outbound into a destination channel. If the order is not eligible, the validation errors field is included in the order response. The API returns the order ID for the newly created order and starts an async validation check on the outbound products. After the validation check, the order status transitions from `VALIDATING` to `ELIGIBLE/INELIGIBLE`. Amazon allows getOutbound 1 call a second (burst 1).',
	},
	'awd.getReplenishmentOrder': {
		riskLevel: 'read',
		description:
			'Retrieves an AWD Replenishment order with a set of shipments containing items that is/was planned to be replenished into an FBA node.',
	},
	'awd.listInboundShipments': {
		riskLevel: 'read',
		description:
			'Retrieves a summary of all the inbound AWD shipments associated with a merchant, with the ability to apply optional filters. Query: sortBy, sortOrder, shipmentStatus, updatedAfter, updatedBefore, maxResults, nextToken. Amazon allows listInboundShipments 1 call a second (burst 1).',
	},
	'awd.listInventory': {
		riskLevel: 'read',
		description:
			'Lists AWD inventory associated with a merchant with the ability to apply optional filters. Query: sku, sortOrder, details, nextToken, maxResults. Amazon allows listInventory 2 calls a second (burst 2).',
	},
	'awd.listOutbounds': {
		riskLevel: 'read',
		description:
			'Retrieves all outbound AWD orders (with optional filters) that pertain to a merchant. By default, orders are sorted by the `updatedAt` attribute in descending order. Query: updatedAfter, updatedBefore, sortOrder, maxResults, nextToken. Amazon allows listOutbounds 1 call a second (burst 1).',
	},
	'awd.listReplenishmentOrders': {
		riskLevel: 'read',
		description:
			'Retrieves all the AWD replenishment orders pertaining to a merchant with optional filters. API by default will sort orders by updatedAt attribute in descending order. Query: updatedAfter, updatedBefore, sortOrder, maxResults, nextToken.',
	},
	'awd.updateInbound': {
		riskLevel: 'write',
		description:
			'Updates an AWD inbound order that is in `DRAFT` status and not yet confirmed. Use this operation to update the `packagesToInbound`, `originAddress` and `preferences` attributes. Body: inboundOrder (required). Amazon allows updateInbound 1 call a second (burst 1).',
	},
	'awd.updateInboundShipmentTransportDetails': {
		riskLevel: 'write',
		description:
			'Updates transport details for an AWD shipment. Body: trackingDetails (required). Amazon allows updateInboundShipmentTransportDetails 1 call a second (burst 1).',
	},
	'awd.updateOutbound': {
		riskLevel: 'write',
		description:
			'Updates an AWD outbound order that is in `DRAFT`, `ELIGIBLE`, or `INELIGIBLE` status. This API allows updates on `productsToOutbound` and `orderPreferences` attributes only. Any updates will restart the outbound order validation. Body: outboundOrder (required). Amazon allows updateOutbound 1 call a second (burst 1).',
	},
	'catalogItems.getCatalogItem': {
		riskLevel: 'read',
		description:
			'Retrieves details for an item in the Amazon catalog. Query: marketplaceIds (required), includedData, locale. Amazon allows getCatalogItem 2 calls a second (burst 2).',
	},
	'catalogItems.searchCatalogItems': {
		riskLevel: 'read',
		description:
			'Search for a list of Amazon catalog items and item-related information. You can search by identifier or by keywords. Query: identifiers, identifiersType, marketplaceIds (required), includedData, locale, sellerId, keywords, brandNames, classificationIds, pageSize, and more. Amazon allows searchCatalogItems 2 calls a second (burst 2).',
	},
	'customerFeedback.getBrowseNodeReturnTopics': {
		riskLevel: 'read',
		description:
			'Retrieve the topics that customers mention when they return items in a browse node. Query: marketplaceId (required).',
	},
	'customerFeedback.getBrowseNodeReturnTrends': {
		riskLevel: 'read',
		description:
			'Retrieve the trends of topics that customers mention when they return items in a browse node. Query: marketplaceId (required).',
	},
	'customerFeedback.getBrowseNodeReviewTopics': {
		riskLevel: 'read',
		description:
			"Retrieve a browse node's ten most positive and ten most negative review topics. Query: marketplaceId (required), sortBy (required).",
	},
	'customerFeedback.getBrowseNodeReviewTrends': {
		riskLevel: 'read',
		description:
			'Retrieve the positive and negative review trends of items in a browse node for the past six months. Query: marketplaceId (required).',
	},
	'customerFeedback.getItemBrowseNode': {
		riskLevel: 'read',
		description:
			'This API returns the associated browse node of the requested ASIN. A browse node is a location in a browse tree that is used for navigation, product classification, and website content on the Amazon retail website. Query: marketplaceId (required).',
	},
	'customerFeedback.getItemReviewTopics': {
		riskLevel: 'read',
		description:
			"Retrieve an item's ten most positive and ten most negative review topics. Query: marketplaceId (required), sortBy (required).",
	},
	'customerFeedback.getItemReviewTrends': {
		riskLevel: 'read',
		description:
			"Retrieve an item's positive and negative review trends for the past six months. Query: marketplaceId (required).",
	},
	'dataKiosk.cancelQuery': {
		riskLevel: 'destructive',
		description:
			'Cancels the query specified by the `queryId` parameter. Only queries with a non-terminal `processingStatus` (`IN_QUEUE`, `IN_PROGRESS`) can be cancelled. Cancelling a query that already has a `processingStatus` of `CANCELLED` will no-op. Cancelled queries are returned in subsequent calls to the `getQuery` and `getQueries` operations. Only queries not yet done can be cancelled. Amazon allows cancelQuery 1.3 calls a minute (burst 10).',
	},
	'dataKiosk.createQuery': {
		riskLevel: 'write',
		description:
			"Creates a Data Kiosk query request. Note: The retention of a query varies based on the fields requested. Each field within a schema is annotated with a `@resultRetention` directive that defines how long a query containing that field will be retained. When a query contains multiple fields with different retentions, the shortest (minimum) retention is applied. The retention of a query's resulting documents always matches the retention of the query. Body: query (required), paginationToken. Amazon allows createQuery 1 call a minute (burst 15).",
	},
	'dataKiosk.downloadDocument': {
		riskLevel: 'read',
		description:
			"Reads a Data Kiosk query's result document (dataDocumentId or errorDocumentId from dataKiosk.getQuery) and downloads it through its link (which expires in 5 minutes and is never returned), and returns it as text (JSON Lines). Documents over 25 MB are refused: narrow the query. Amazon allows downloadDocument 1 call a minute (burst 15).",
	},
	'dataKiosk.getDocument': {
		riskLevel: 'destructive',
		description:
			"Returns the information required for retrieving a Data Kiosk document's contents. See the `createQuery` operation for details about document retention. The link expires in 5 minutes. dataKiosk.downloadDocument downloads it server side and returns the content. The answer holds a presigned link to the document that works for whoever has it until it expires. Amazon allows getDocument 1 call a minute (burst 15).",
	},
	'dataKiosk.getQueries': {
		riskLevel: 'read',
		description:
			'Returns details for the Data Kiosk queries that match the specified filters. See the `createQuery` operation for details about query retention. Query: processingStatuses, pageSize, createdSince, createdUntil, paginationToken. Amazon allows getQueries 1.3 calls a minute (burst 10).',
	},
	'dataKiosk.getQuery': {
		riskLevel: 'read',
		description:
			'Returns query details for the query specified by the `queryId` parameter. See the `createQuery` operation for details about query retention. Amazon allows getQuery 2 calls a second (burst 15).',
	},
	'deliveryByAmazon.getInvoiceStatus': {
		riskLevel: 'read',
		description:
			'Returns the invoice status for the order or shipment you specify. You must specify either an `orderId`, `shipmentId`, or `invoiceId` as a query parameter. If multiple parameters are supplied, `orderId` takes precedence over `shipmentId`, which takes precedence over `invoiceId`. Query: orderId, shipmentId, invoiceId, marketplaceId (required), invoiceType (required), programType (required). Amazon allows getInvoiceStatus 1.133 calls a second (burst 25).',
	},
	'deliveryByAmazon.submitInvoice': {
		riskLevel: 'destructive',
		description:
			'Submits a shipment invoice for a given order or shipment. You must specify either an `orderId` or `shipmentId` as query parameter. If both parameters are supplied, `orderId` takes precedence over `shipmentId`. Query: orderId, shipmentId. Body: invoiceContent (required), marketplaceId (required), contentMD5Value (required), invoiceType (required), programType (required). Submits the tax invoice Amazon gives the buyer with the delivery. Amazon allows submitInvoice 1.133 calls a second (burst 25).',
	},
	'easyShip.createScheduledPackage': {
		riskLevel: 'destructive',
		description:
			'Schedules an Easy Ship order and returns the scheduled package information. This operation does the following: * Specifies the time slot and handover method for the order to be scheduled for delivery. * Updates the Easy Ship order status. * Generates a shipping label and an invoice. Calling `createScheduledPackage` also generates a warranty document if you specify a `SerialNumber` value. To get these documents, see How to get invoice, shipping label, and warranty documents. * Shows the status of Easy Ship orders when you call the `getOrders` operation of the Selling Partner API for Orders and examine the `EasyShipShipmentStatus` property in the response body. See the Shipping Label, Invoice, and Warranty columns in the Marketplace Support Table to see which documents are supported in each marketplace. Body: amazonOrderId (required), marketplaceId (required), packageDetails (required). Books the Amazon carrier pickup or drop-off slot and creates the label. Amazon allows createScheduledPackage 1 call a second (burst 5).',
	},
	'easyShip.createScheduledPackageBulk': {
		riskLevel: 'destructive',
		description:
			"This operation automatically schedules a time slot for all the `amazonOrderId`s given as input, generating the associated shipping labels, along with other compliance documents according to the marketplace (refer to the marketplace document support table). Developers calling this operation may optionally assign a `packageDetails` object, allowing them to input a preferred time slot for each order in ther request. In this case, Amazon will try to schedule the respective packages using their optional settings. On the other hand, *i.e.*, if the time slot is not provided, Amazon will then pick the earliest time slot possible. Regarding the shipping label's file format, external developers are able to choose between PDF or ZPL, and Amazon will create the label accordingly. This operation returns an array composed of the scheduled packages, and a short-lived URL pointing to a zip file containing the generated shipping labels and the other documents enabled for your marketplace. If at least an order couldn't be scheduled, then Amazon adds the `rejectedOrders` list into the response, which contains an entry for each order Amazon couldn't process. Each entry is composed of an error message describing the reason of the failure, so that sellers can take action. Body: marketplaceId (required), orderScheduleDetailsList (required), labelFormat (required). Restricted data (easyShip API): the answer has buyer personal data, so the app needs Amazon's restricted role; the plugin gets a Restricted Data Token for the call and never returns it. Books a carrier slot and creates labels for every order given; the answer holds a presigned link to the labels that works for whoever has it. Amazon allows createScheduledPackageBulk 1 call a second (burst 5).",
	},
	'easyShip.getScheduledPackage': {
		riskLevel: 'read',
		description:
			'Returns information about a package, including dimensions, weight, time slot information for handover, invoice and item information, and status. Query: amazonOrderId (required), marketplaceId (required). Amazon allows getScheduledPackage 1 call a second (burst 5).',
	},
	'easyShip.listHandoverSlots': {
		riskLevel: 'read',
		description:
			'Returns time slots available for Easy Ship orders to be scheduled based on the package weight and dimensions that the seller specifies. This operation is available for scheduled and unscheduled orders based on marketplace support. See Get Time Slots in the Marketplace Support Table. This operation can return time slots that have either pickup or drop-off handover methods - see Supported Handover Methods in the Marketplace Support Table. Body: marketplaceId (required), amazonOrderId (required), packageDimensions (required), packageWeight (required). Amazon allows listHandoverSlots 1 call a second (burst 5).',
	},
	'easyShip.updateScheduledPackages': {
		riskLevel: 'destructive',
		description:
			'Updates the time slot for handing over the package indicated by the specified `scheduledPackageId`. You can get the new `slotId` value for the time slot by calling the `listHandoverSlots` operation before making another `patch` call. See the Update Package column in the Marketplace Support Table to see which marketplaces this operation is supported in. Body: marketplaceId (required), updatePackageDetailsList (required). Moves the carrier pickup or drop-off to the new slot. Amazon allows updateScheduledPackages 1 call a second (burst 5).',
	},
	'externalFulfillmentInventory.batchInventory': {
		riskLevel: 'destructive',
		description:
			"Make up to 10 inventory requests. The response includes the set of responses that correspond to requests. The response for each successful request in the set includes the inventory count for the provided `sku` and `locationId` pair. Body: requests. Sets the quantities Amazon sells from the seller's locations.",
	},
	'externalFulfillmentLocations.createSandboxLocation': {
		riskLevel: 'write',
		description:
			'Creates a sandbox location and merchant in the test environment. This operation is available only in the sandbox environment and is used for onboarding test locations. Idempotency is ensured on locationName. Body: merchantIds (required), marketplaceId (required), channels, locationName (required). Sandbox only (externalFulfillmentLocations API): answers only with environment sandbox; the plugin refuses it in production.',
	},
	'externalFulfillmentReturns.getReturn': {
		riskLevel: 'read',
		description: 'Retrieve the return item with the specified ID.',
	},
	'externalFulfillmentReturns.listReturns': {
		riskLevel: 'read',
		description:
			'Retrieve a list of return items. You can filter results by location, RMA ID, status, or time. Query: returnLocationId, rmaId, status, reverseTrackingId, createdSince, createdUntil, lastUpdatedSince, lastUpdatedUntil, lastUpdatedAfter, lastUpdatedBefore, and more.',
	},
	'externalFulfillmentShipments.createPackages': {
		riskLevel: 'write',
		description:
			'Provide details about the packages in the specified shipment. Body: packages (required).',
	},
	'externalFulfillmentShipments.createSandboxShipment': {
		riskLevel: 'write',
		description:
			'Creates a sandbox shipment to simulate order creation in the test environment. This operation is available only in the sandbox environment. The shipment is created with the specified configuration including shipping type and order type. Body: locationId (required), marketplaceId (required), marketplaceChannel (required), shippingType (required), orderType, lineItemCount, quantityCount. Sandbox only (externalFulfillmentShipments API): answers only with environment sandbox; the plugin refuses it in production.',
	},
	'externalFulfillmentShipments.generateInvoice': {
		riskLevel: 'destructive',
		description:
			"Get invoices for the shipment you specify. Generates the shipment's tax invoice for the buyer, as the other invoice submissions do.",
	},
	'externalFulfillmentShipments.generateShipLabels': {
		riskLevel: 'destructive',
		description:
			"Generate and retrieve all shipping labels for one or more packages in the shipment you specify. Query: shippingOptionId, operation (required). Body: packageIds (required), courierSupportedAttributes. Buys the shipment's labels; the answer holds presigned links to them that work for whoever has them.",
	},
	'externalFulfillmentShipments.getShipment': {
		riskLevel: 'read',
		description: 'Get a single shipment with the ID you specify.',
	},
	'externalFulfillmentShipments.getShipments': {
		riskLevel: 'read',
		description:
			"Get a list of shipments created for the seller in the status you specify. Shipments can be further filtered based on the fulfillment node or the time of the shipments' last update. Query: locationId, marketplaceId, channelName, status (required), lastUpdatedAfter, lastUpdatedBefore, maxResults, paginationToken.",
	},
	'externalFulfillmentShipments.processShipment': {
		riskLevel: 'destructive',
		description:
			"Confirm or reject the specified shipment. Query: operation (required). Body: referenceId, lineItems (required). Confirms the shipment, or rejects it, which cancels the buyer's order.",
	},
	'externalFulfillmentShipments.retrieveInvoice': {
		riskLevel: 'read',
		description: 'Retrieve invoices for the shipment you specify.',
	},
	'externalFulfillmentShipments.retrieveShippingOptions': {
		riskLevel: 'read',
		description:
			"Get a list of shipping options for a package in a shipment given the shipment's marketplace and channel. If the marketplace and channel have a pre-determined shipping option, then this operation returns an empty response. Query: packageId (required).",
	},
	'externalFulfillmentShipments.updatePackage': {
		riskLevel: 'destructive',
		description:
			'Updates the details about the packages that will be used to fulfill the specified shipment. Body: id (required), dimensions (required), weight (required), hazmatLabels, packageLineItems (required), status, packageHandlingRequirements, trackingDetails. Its `status` takes CANCELLED, which cancels the package for the shipment.',
	},
	'externalFulfillmentShipments.updatePackageStatus': {
		riskLevel: 'destructive',
		description:
			'Updates the status of the packages. Query: status. Body: deliveryStatus, subStatus, reason. Marks packages shipped or delivered: Amazon tells the buyer.',
	},
	'externalFulfillmentShipments.updateSandboxShipment': {
		riskLevel: 'write',
		description:
			'Updates a sandbox shipment on marketplace behalf. Supports status changes, invoice availability, and transport capacity updates. Body: updateType (required), updates. Sandbox only (externalFulfillmentShipments API): answers only with environment sandbox; the plugin refuses it in production.',
	},
	'fbaInboundEligibility.getItemEligibilityPreview': {
		riskLevel: 'read',
		description:
			"This operation gets an eligibility preview for an item that you specify. You can specify the type of eligibility preview that you want (INBOUND or COMMINGLING). For INBOUND previews, you can specify the marketplace in which you want to determine the item's eligibility. Query: marketplaceIds, asin (required), program (required). Amazon allows getItemEligibilityPreview 1 call a second (burst 1).",
	},
	'fbaInventory.addInventory': {
		riskLevel: 'write',
		description:
			'Requests that Amazon add items to the Sandbox Inventory with desired amount of quantity in the sandbox environment. Refer to Selling Partner API sandbox for more information. Body: inventoryItems. Sandbox only (fbaInventory API): answers only with environment sandbox; the plugin refuses it in production.',
	},
	'fbaInventory.createInventoryItem': {
		riskLevel: 'write',
		description:
			'Requests that Amazon create product-details in the Sandbox Inventory in the sandbox environment. Refer to Selling Partner API sandbox for more information. Body: sellerSku (required), marketplaceId (required), productName (required). Sandbox only (fbaInventory API): answers only with environment sandbox; the plugin refuses it in production.',
	},
	'fbaInventory.deleteInventoryItem': {
		riskLevel: 'destructive',
		description:
			'Requests that Amazon Deletes an item from the Sandbox Inventory in the sandbox environment. Refer to Selling Partner API sandbox for more information. Query: marketplaceId (required). Sandbox only (fbaInventory API): answers only with environment sandbox; the plugin refuses it in production. Sandbox inventory only.',
	},
	'fbaInventory.getInventorySummaries': {
		riskLevel: 'read',
		description:
			'Returns a list of inventory summaries. The summaries returned depend on the presence or absence of the startDateTime, sellerSkus and sellerSku parameters: - All inventory summaries with available details are returned when the startDateTime, sellerSkus and sellerSku parameters are omitted. - When startDateTime is provided, the operation returns inventory summaries that have had changes after the date and time specified. The sellerSkus and sellerSku parameters are ignored. Important: To avoid errors, use both startDateTime and nextToken to get the next page of inventory summaries that have changed after the date and time specified. - When the sellerSkus parameter is provided, the operation returns inventory summaries for only the specified sellerSkus. The sellerSku parameter is ignored. - When the sellerSku parameter is provided, the operation returns inventory summaries for only the specified sellerSku. Note: The parameters associated with this operation may contain special characters that must be encoded to successfully call the API. Query: details, granularityType (required), granularityId (required), startDateTime, sellerSkus, sellerSku, nextToken, marketplaceIds (required). Amazon allows getInventorySummaries 2 calls a second (burst 2).',
	},
	'feeds.cancelFeed': {
		riskLevel: 'destructive',
		description:
			'Cancels the feed that you specify. Only feeds with `processingStatus=IN_QUEUE` can be cancelled. Cancelled feeds are returned in subsequent calls to the `getFeed` and `getFeeds` operations. Only feeds still IN_QUEUE can be cancelled. Amazon allows cancelFeed 2 calls a second (burst 15).',
	},
	'feeds.createFeed': {
		riskLevel: 'destructive',
		description:
			'Creates a feed. Upload the contents of the feed document before calling this operation. Body: feedType (required), marketplaceIds (required), inputFeedDocumentId (required), feedOptions. Amazon applies the uploaded feed: feeds change listings, prices, inventory and order fulfillment in bulk. Amazon allows createFeed 29.9 calls an hour (burst 15).',
	},
	'feeds.createFeedDocument': {
		riskLevel: 'destructive',
		description:
			'Creates a feed document for the feed type that you specify. This operation returns a presigned URL for uploading the feed document contents. It also returns a `feedDocumentId` value that you can pass in with a subsequent call to the `createFeed` operation. Body: contentType (required). Upload the feed with an HTTP PUT of its content to the returned url, with the same Content-Type as contentType, within 5 minutes; then call feeds.createFeed with the feedDocumentId. The answer holds a presigned upload URL that writes the feed document for whoever has it; upload the feed there, then call feeds.createFeed. Amazon allows createFeedDocument 30 calls a minute (burst 15).',
	},
	'feeds.downloadFeedDocument': {
		riskLevel: 'read',
		description:
			"Reads a feed document, usually a feed's processing report (resultFeedDocumentId from feeds.getFeed), and downloads it through its link (which expires in 5 minutes and is never returned), decompressing a GZIP document, and returns it as text, or base64-encoded when it is not text. Documents over 25 MB are refused. Amazon allows downloadFeedDocument 1.3 calls a minute (burst 10).",
	},
	'feeds.getFeed': {
		riskLevel: 'read',
		description:
			'Returns feed details (including the `feedDocumentId`, if available) for the feed that you specify. Amazon allows getFeed 2 calls a second (burst 15).',
	},
	'feeds.getFeedDocument': {
		riskLevel: 'destructive',
		description:
			"Returns the information required for retrieving a feed document's contents. Query: enableContentEncodingUrlHeader. The link expires in 5 minutes; when compressionAlgorithm is GZIP the file must be gunzipped. feeds.downloadFeedDocument downloads it server side and returns the content. The answer holds a presigned link to the document that works for whoever has it until it expires. Amazon allows getFeedDocument 1.3 calls a minute (burst 10).",
	},
	'feeds.getFeeds': {
		riskLevel: 'read',
		description:
			'Returns feed details for the feeds that match the filters that you specify. Query: feedTypes, marketplaceIds, pageSize, processingStatuses, createdSince, createdUntil, nextToken. Amazon allows getFeeds 1.3 calls a minute (burst 10).',
	},
	'financeRemittance.getRemittance': {
		riskLevel: 'read',
		description:
			'Returns detailed line items for a specific remittance. Results are paginated. Query: marketplaceId (required), nextTokenForLineItems.',
	},
	'financeRemittance.getRemittanceHeaders': {
		riskLevel: 'read',
		description:
			'Returns a list of remittance summaries for the specified Amazon store, filtered by date range. Results are paginated. Query: marketplaceId (required), startDate, endDate, nextToken.',
	},
	'finances.listBalances': {
		riskLevel: 'read',
		description:
			'Retrieve a balance. This balance can be a past balances at a specified date, or a current balance. Sub-balances are listed by account type and marketplace. Query: marketplaceIds, balanceType, accountType, asOfDate, nextToken. Amazon allows listBalances 30 calls a minute (burst 10).',
	},
	'finances.listFinancialEventGroups': {
		riskLevel: 'read',
		description:
			'Returns financial event groups for a given date range. Orders from the last 48 hours might not be included in financial events. Query: MaxResultsPerPage, FinancialEventGroupStartedBefore, FinancialEventGroupStartedAfter, NextToken. Amazon allows listFinancialEventGroups 30 calls a minute (burst 30).',
	},
	'finances.listSummary': {
		riskLevel: 'read',
		description:
			'Retrieve the financial summary for the specified time period or settlement period. Query: marketplaceIds, accountType, relatedIdentifierName, relatedIdentifierValue, periodStart, periodEnd, nextToken. Amazon allows listSummary 30 calls a minute (burst 10).',
	},
	'finances.listTransactions': {
		riskLevel: 'read',
		description:
			'Returns transactions for the given parameters. Financial events might not include orders from the last 48 hours. Note: If you want to retrieve MFN orders in the US store, do not supply the `marketplaceId` parameter. Usage plan:. Query: postedAfter, postedBefore, marketplaceId, transactionStatus, relatedIdentifierName, relatedIdentifierValue, nextToken. Amazon allows listTransactions 30 calls a minute (burst 10).',
	},
	'financesInvoices.getInvoice': {
		riskLevel: 'read',
		description:
			'Returns invoice details, including header and line items, for the specified invoice. Query: marketplaceId (required), nextTokenForLineItems.',
	},
	'financesInvoices.getInvoiceHeaders': {
		riskLevel: 'read',
		description:
			'Returns invoice headers for all invoices matching filters that you specify. Query: nextToken, marketplaceId (required), fromIssueDate, toIssueDate, invoicesModifiedAfter.',
	},
	'fulfillmentInbound.cancelInboundPlan': {
		riskLevel: 'destructive',
		description:
			'Cancels an Inbound Plan. Charges may apply if the cancellation is performed outside of a void window. The window for Amazon Partnered Carriers is 24 hours for Small Parcel Delivery (SPD) and one hour for Less-Than-Truckload (LTL) carrier shipments. Cancels the inbound plan; Amazon charges a fee outside the free cancellation window. Amazon allows cancelInboundPlan 2 calls a second (burst 2).',
	},
	'fulfillmentInbound.cancelSelfShipAppointment': {
		riskLevel: 'destructive',
		description:
			'Cancels a self-ship appointment slot against a shipment. Only available in the following marketplaces: MX, BR, EG, SA, AE, IN. Body: reasonComment. Cancels the delivery appointment at the fulfillment center.',
	},
	'fulfillmentInbound.confirmDeliveryWindowOptions': {
		riskLevel: 'destructive',
		description:
			'Confirms the delivery window option for chosen shipment within an inbound plan. A placement option must be confirmed prior to use of this API. Once confirmed, new delivery window options cannot be generated, but the chosen delivery window option can be updated before shipment closure. The window is used to provide the expected time when a shipment will arrive at the warehouse. All transportation options which have the program `CONFIRMED_DELIVERY_WINDOW` require a delivery window to be confirmed prior to transportation option confirmation. Commits the shipment to that delivery window. Amazon allows confirmDeliveryWindowOptions 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.confirmPackingOption': {
		riskLevel: 'destructive',
		description:
			'Confirms the packing option for an inbound plan. Commits the inbound plan to that packing option. Amazon allows confirmPackingOption 2 calls a second (burst 2).',
	},
	'fulfillmentInbound.confirmPlacementOption': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Confirms the placement option for an inbound plan. Once confirmed, it cannot be changed for the Inbound Plan. Commits the inbound plan to that placement and its placement fee; it cannot be changed after. Amazon allows confirmPlacementOption 2 calls a second (burst 2).',
	},
	'fulfillmentInbound.confirmShipmentContentUpdatePreview': {
		riskLevel: 'destructive',
		description:
			'Confirm a shipment content update preview and accept the changes in transportation cost. Accepts the new box contents and the change in transportation cost. Amazon allows confirmShipmentContentUpdatePreview 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.confirmTransportationOptions': {
		riskLevel: 'destructive',
		description:
			'Confirms all the transportation options for an inbound plan. A placement option must be confirmed prior to use of this API. Once confirmed, new transportation options can not be generated or confirmed for the Inbound Plan. Body: transportationSelections (required). Books the carriers chosen; Amazon-partnered carrier costs are charged to the seller. Amazon allows confirmTransportationOptions 2 calls a second (burst 2).',
	},
	'fulfillmentInbound.createInboundPlan': {
		riskLevel: 'write',
		description:
			"Creates an inbound plan. An inbound plan contains all the necessary information to send shipments into Amazon's fufillment network. Body: destinationMarketplaces (required), items (required), name, sourceAddress (required). Amazon allows createInboundPlan 2 calls a second (burst 2).",
	},
	'fulfillmentInbound.createMarketplaceItemLabels': {
		riskLevel: 'destructive',
		description:
			'For a given marketplace - creates labels for a list of MSKUs. Body: height, labelType (required), localeCode, marketplaceId (required), mskuQuantities (required), pageType, width. The answer holds presigned links to the label PDFs that work for whoever has them. Amazon allows createMarketplaceItemLabels 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.generateDeliveryWindowOptions': {
		riskLevel: 'write',
		description:
			'Generates available delivery window options for a given shipment. Amazon allows generateDeliveryWindowOptions 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.generatePackingOptions': {
		riskLevel: 'write',
		description:
			'Generates available packing options for the inbound plan. Amazon allows generatePackingOptions 2 calls a second (burst 2).',
	},
	'fulfillmentInbound.generatePlacementOptions': {
		riskLevel: 'write',
		description:
			'Generates placement options for the inbound plan. Body: customPlacement. Amazon allows generatePlacementOptions 2 calls a second (burst 2).',
	},
	'fulfillmentInbound.generateSelfShipAppointmentSlots': {
		riskLevel: 'write',
		description:
			'Initiates the process of generating the appointment slots list. Only available in the following marketplaces: MX, BR, EG, SA, AE, IN. Body: desiredEndDate, desiredStartDate.',
	},
	'fulfillmentInbound.generateShipmentContentUpdatePreviews': {
		riskLevel: 'write',
		description:
			'Generate a shipment content update preview given a set of intended boxes and/or items for a shipment with a confirmed carrier. The shipment content update preview will be viewable with the updated costs and contents prior to confirmation. Body: boxes (required), items (required). Amazon allows generateShipmentContentUpdatePreviews 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.generateTransportationOptions': {
		riskLevel: 'write',
		description:
			'Generates available transportation options for a given placement option. Body: placementOptionId (required), shipmentTransportationConfigurations (required). Amazon allows generateTransportationOptions 2 calls a second (burst 2).',
	},
	'fulfillmentInbound.getBillOfLading': {
		riskLevel: 'destructive',
		description:
			'Returns a bill of lading for a Less Than Truckload/Full Truckload (LTL/FTL) shipment. The getBillOfLading operation returns PDF document data for printing a bill of lading for an Amazon-partnered Less Than Truckload/Full Truckload (LTL/FTL) inbound shipment. The answer holds a presigned link to the document that works for whoever has it until it expires. Amazon allows getBillOfLading 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.getDeliveryChallanDocument': {
		riskLevel: 'destructive',
		description:
			'Provide delivery challan document for PCP transportation in IN marketplace. The answer holds a presigned link to the document that works for whoever has it until it expires. Amazon allows getDeliveryChallanDocument 2 calls a second (burst 6).',
	},
	'fulfillmentInbound.getInboundOperationStatus': {
		riskLevel: 'read',
		description:
			'Gets the status of the processing of an asynchronous API call. Amazon allows getInboundOperationStatus 2 calls a second (burst 6).',
	},
	'fulfillmentInbound.getInboundPlan': {
		riskLevel: 'read',
		description:
			'Fetches the top level information about an inbound plan. Amazon allows getInboundPlan 2 calls a second (burst 6).',
	},
	'fulfillmentInbound.getLabels': {
		riskLevel: 'destructive',
		description:
			'Returns package/pallet labels for faster and more accurate shipment processing at the Amazon fulfillment center. Query: PageType (required), LabelType (required), NumberOfPackages, PackageLabelsToPrint, NumberOfPallets, PageSize, PageStartIndex. The answer holds a presigned link to the document that works for whoever has it until it expires. Amazon allows getLabels 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.getPrepInstructions': {
		riskLevel: 'read',
		description:
			"Returns labeling requirements and item preparation instructions to help prepare items for shipment to Amazon's fulfillment network. Query: ShipToCountryCode (required), SellerSKUList, ASINList. Amazon allows getPrepInstructions 2 calls a second (burst 30).",
	},
	'fulfillmentInbound.getSelfShipAppointmentSlots': {
		riskLevel: 'read',
		description:
			'Retrieves a list of available self-ship appointment slots used to drop off a shipment at a warehouse. Only available in the following marketplaces: MX, BR, EG, SA, AE, IN. Query: pageSize, paginationToken.',
	},
	'fulfillmentInbound.getShipment': {
		riskLevel: 'read',
		description:
			'Provides the full details for a specific shipment within an inbound plan. The `transportationOptionId` inside `acceptedTransportationSelection` can be used to retrieve the transportation details for the shipment. Amazon allows getShipment 2 calls a second (burst 6).',
	},
	'fulfillmentInbound.getShipmentContentUpdatePreview': {
		riskLevel: 'read',
		description:
			'Retrieve a shipment content update preview which provides a summary of the requested shipment content changes along with the transportation cost implications of the change that can only be confirmed prior to the expiry date specified. Amazon allows getShipmentContentUpdatePreview 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.getShipmentItems': {
		riskLevel: 'read',
		description:
			'Returns a list of items in a specified inbound shipment, or a list of items that were updated within a specified time frame. Query: LastUpdatedAfter, LastUpdatedBefore, QueryType (required), NextToken, MarketplaceId (required). Amazon allows getShipmentItems 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.getShipmentItemsByShipmentId': {
		riskLevel: 'read',
		description:
			'Returns a list of items in a specified inbound shipment. Query: MarketplaceId. Amazon allows getShipmentItemsByShipmentId 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.getShipments': {
		riskLevel: 'read',
		description:
			'Returns a list of inbound shipments based on criteria that you specify. Query: ShipmentStatusList, ShipmentIdList, LastUpdatedAfter, LastUpdatedBefore, QueryType (required), NextToken, MarketplaceId (required). Amazon allows getShipments 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.listDeliveryWindowOptions': {
		riskLevel: 'read',
		description:
			'Retrieves all delivery window options for a shipment. Delivery window options must first be generated by the `generateDeliveryWindowOptions` operation before becoming available. Query: pageSize, paginationToken. Amazon allows listDeliveryWindowOptions 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.listInboundPlanBoxes': {
		riskLevel: 'read',
		description:
			'Provides a paginated list of box packages in an inbound plan. Query: pageSize, paginationToken. Amazon allows listInboundPlanBoxes 2 calls a second (burst 6).',
	},
	'fulfillmentInbound.listInboundPlanItems': {
		riskLevel: 'read',
		description:
			'Provides a paginated list of item packages in an inbound plan. Query: pageSize, paginationToken. Amazon allows listInboundPlanItems 2 calls a second (burst 6).',
	},
	'fulfillmentInbound.listInboundPlanPallets': {
		riskLevel: 'read',
		description:
			'Provides a paginated list of pallet packages in an inbound plan. An inbound plan will have pallets when the related details are provided after generating Less-Than-Truckload (LTL) carrier shipments. Query: pageSize, paginationToken. Amazon allows listInboundPlanPallets 2 calls a second (burst 6).',
	},
	'fulfillmentInbound.listInboundPlans': {
		riskLevel: 'read',
		description:
			'Provides a list of inbound plans with minimal information. Query: pageSize, paginationToken, status, sortBy, sortOrder. Amazon allows listInboundPlans 2 calls a second (burst 6).',
	},
	'fulfillmentInbound.listItemComplianceDetails': {
		riskLevel: 'read',
		description:
			'List the inbound compliance details for MSKUs in a given marketplace. Note: MSKUs that contain certain characters must be encoded. The following characters must be double percent encoded: - `%` - `+` - `,` Examples: An MSKU value of `test%msku` is encoded as `test%2525msku`. An MSKU value of `test,msku` is encoded as `test%252Cmsku`. Query: mskus (required), marketplaceId (required). Amazon allows listItemComplianceDetails 2 calls a second (burst 6).',
	},
	'fulfillmentInbound.listPackingGroupBoxes': {
		riskLevel: 'read',
		description:
			'Retrieves a page of boxes from a given packing group. These boxes were previously provided through the `setPackingInformation` operation. This API is used for workflows where boxes are packed before Amazon determines shipment splits. Query: pageSize, paginationToken. Amazon allows listPackingGroupBoxes 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.listPackingGroupItems': {
		riskLevel: 'read',
		description:
			'Retrieves a page of items in a given packing group. Packing options must first be generated by the corresponding operation before packing group items can be listed. Query: pageSize, paginationToken. Amazon allows listPackingGroupItems 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.listPackingOptions': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all packing options for an inbound plan. Packing options must first be generated by the corresponding operation before becoming available. Query: pageSize, paginationToken. Amazon allows listPackingOptions 2 calls a second (burst 6).',
	},
	'fulfillmentInbound.listPlacementOptions': {
		riskLevel: 'read',
		description:
			'Provides a list of all placement options for an inbound plan. Placement options must first be generated by the corresponding operation before becoming available. Query: pageSize, paginationToken. Amazon allows listPlacementOptions 2 calls a second (burst 6).',
	},
	'fulfillmentInbound.listPrepDetails': {
		riskLevel: 'read',
		description:
			'Get preparation details for a list of MSKUs in a specified marketplace. Note: MSKUs that contain certain characters must be encoded. The following characters must be double percent encoded: - `%` - `+` - `,` Examples: An MSKU value of `test%msku` is encoded as `test%2525msku`. An MSKU value of `test,msku` is encoded as `test%252Cmsku`. Query: marketplaceId (required), mskus (required).',
	},
	'fulfillmentInbound.listShipmentBoxes': {
		riskLevel: 'read',
		description:
			'Provides a paginated list of box packages in a shipment. Query: pageSize, paginationToken. Amazon allows listShipmentBoxes 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.listShipmentContentUpdatePreviews': {
		riskLevel: 'read',
		description:
			'Retrieve a paginated list of shipment content update previews for a given shipment. The shipment content update preview is a summary of the requested shipment content changes along with the transportation cost implications of the change that can only be confirmed prior to the expiry date specified. Query: pageSize, paginationToken. Amazon allows listShipmentContentUpdatePreviews 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.listShipmentItems': {
		riskLevel: 'read',
		description:
			'Provides a paginated list of item packages in a shipment. Query: pageSize, paginationToken. Amazon allows listShipmentItems 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.listShipmentPallets': {
		riskLevel: 'read',
		description:
			'Provides a paginated list of pallet packages in a shipment. A palletized shipment will have pallets when the related details are provided after generating Less-Than-Truckload (LTL) carrier shipments. Query: pageSize, paginationToken. Amazon allows listShipmentPallets 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.listTransportationOptions': {
		riskLevel: 'read',
		description:
			'Retrieves all transportation options for a shipment. Transportation options must first be generated by the `generateTransportationOptions` operation before becoming available. Query: pageSize, paginationToken, placementOptionId, shipmentId. Amazon allows listTransportationOptions 2 calls a second (burst 6).',
	},
	'fulfillmentInbound.scheduleSelfShipAppointment': {
		riskLevel: 'destructive',
		description:
			'Confirms or reschedules a self-ship appointment slot against a shipment. Only available in the following marketplaces: MX, BR, EG, SA, AE, IN. Body: reasonComment. Books (or moves) a delivery appointment at the Amazon fulfillment center.',
	},
	'fulfillmentInbound.setPackingInformation': {
		riskLevel: 'write',
		description:
			'Sets packing information for an inbound plan. This should be called after an inbound plan is created to populate the box level information required for planning and transportation estimates. Body: packageGroupings (required). Amazon allows setPackingInformation 2 calls a second (burst 2).',
	},
	'fulfillmentInbound.setPrepDetails': {
		riskLevel: 'write',
		description:
			'Set the preparation details for a list of MSKUs in a specified marketplace. Body: marketplaceId (required), mskuPrepDetails (required). Amazon allows setPrepDetails 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.updateInboundPlanName': {
		riskLevel: 'write',
		description:
			'Updates the name of an existing inbound plan. Body: name (required). Amazon allows updateInboundPlanName 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.updateItemComplianceDetails': {
		riskLevel: 'write',
		description:
			'Update compliance details for a list of MSKUs. The details provided here are only used for the India (IN - A21TJRUUN4KGV) marketplace compliance validation. Query: marketplaceId (required). Body: msku (required), taxDetails (required). Amazon allows updateItemComplianceDetails 2 calls a second (burst 6).',
	},
	'fulfillmentInbound.updateShipmentName': {
		riskLevel: 'write',
		description:
			'Updates the name of an existing shipment. Body: name (required). Amazon allows updateShipmentName 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.updateShipmentSourceAddress': {
		riskLevel: 'write',
		description:
			'Updates the source address of an existing shipment. The shipment source address can only be updated prior to the confirmation of the shipment carriers. As a result of the updated source address, existing transportation options will be invalidated and will need to be regenerated to capture the potential difference in transportation options and quotes due to the new source address. Body: address (required). Amazon allows updateShipmentSourceAddress 2 calls a second (burst 30).',
	},
	'fulfillmentInbound.updateShipmentTrackingDetails': {
		riskLevel: 'write',
		description:
			"Updates a shipment's tracking details. Body: trackingDetails (required). Amazon allows updateShipmentTrackingDetails 2 calls a second (burst 2).",
	},
	'fulfillmentOutbound.cancelFulfillmentOrder': {
		riskLevel: 'destructive',
		description:
			'Requests that Amazon stop attempting to fulfill the fulfillment order indicated by the specified order identifier. Stops Amazon from fulfilling the order. Amazon allows cancelFulfillmentOrder 2 calls a second (burst 30).',
	},
	'fulfillmentOutbound.cancelOrder': {
		riskLevel: 'destructive',
		description:
			'Request that Amazon stop attempting to fulfill a fulfillment order. Stops Amazon from fulfilling the order. Amazon allows cancelOrder 2 calls a second (burst 30).',
	},
	'fulfillmentOutbound.createFulfillmentOrder': {
		riskLevel: 'destructive',
		description:
			"Requests that Amazon ship items from the seller's inventory in Amazon's fulfillment network to a destination address. Body: marketplaceId, sellerFulfillmentOrderId (required), displayableOrderId (required), displayableOrderDate (required), displayableOrderComment (required), shippingSpeedCategory (required), deliveryWindow, destinationAddress (required), deliveryPreferences, fulfillmentAction, and more. Amazon ships the items from the seller's FBA inventory to the address given, with fulfillment fees. Amazon allows createFulfillmentOrder 2 calls a second (burst 30).",
	},
	'fulfillmentOutbound.createFulfillmentReturn': {
		riskLevel: 'destructive',
		description:
			"Creates a fulfillment return. Body: items (required). Authorizes the buyer's return of the items to Amazon. Amazon allows createFulfillmentReturn 2 calls a second (burst 30).",
	},
	'fulfillmentOutbound.createOrder': {
		riskLevel: 'destructive',
		description:
			"Request that Amazon ship items from the seller's inventory in Amazon's fulfillment network to a destination address. Body: orderId (required), channel, fulfillmentConfiguration, origin, destination (required), lineItems (required), paymentInformation. Amazon ships the items from the seller's FBA inventory to the address given, with fulfillment fees. Amazon allows createOrder 2 calls a second (burst 30).",
	},
	'fulfillmentOutbound.deliveryOffers': {
		riskLevel: 'read',
		description:
			'Returns delivery options that include an estimated delivery date and offer expiration, based on criteria that you specify. Body: product (required), terms (required). Amazon allows deliveryOffers 5 calls a second (burst 30).',
	},
	'fulfillmentOutbound.downloadDeliveryImage': {
		riskLevel: 'read',
		description:
			"Downloads the delivery image (the carrier's photo at drop-off) of one package of a Multi-Channel Fulfillment order and returns its bytes, base64-encoded, with its media type. Amazon has it only after delivery, for some carriers and marketplaces. Files over 25 MB are refused. Query: packageNumber (required). Amazon allows downloadDeliveryImage 2 calls a second (burst 30).",
	},
	'fulfillmentOutbound.downloadOrderDeliveryPhoto': {
		riskLevel: 'read',
		description:
			'Downloads the proof-of-delivery photo of one package of a Multi-Channel Fulfillment order (Fulfillment Outbound 2026-07-04) and returns its bytes, base64-encoded, with its media type. Amazon has one only after delivery, for some carriers. Files over 25 MB are refused. Query: packageId (required). Amazon allows downloadOrderDeliveryPhoto 2 calls a second (burst 30).',
	},
	'fulfillmentOutbound.getFeatureInventory': {
		riskLevel: 'read',
		description:
			'Returns a list of inventory items that are eligible for the fulfillment feature you specify. Query: marketplaceId (required), nextToken, queryStartDate. Amazon allows getFeatureInventory 2 calls a second (burst 30).',
	},
	'fulfillmentOutbound.getFeatureSKU': {
		riskLevel: 'read',
		description:
			"Returns the number of items with the `sellerSku` you specify that can have orders fulfilled using the specified feature. Note that if the `sellerSku` isn't eligible, the response will contain an empty `skuInfo` object. The parameters for this operation may contain special characters that require URL encoding. Query: marketplaceId (required). Amazon allows getFeatureSKU 2 calls a second (burst 30).",
	},
	'fulfillmentOutbound.getFeatures': {
		riskLevel: 'read',
		description:
			'Returns a list of features available for Multi-Channel Fulfillment orders in the marketplace you specify, and whether the seller for which you made the call is enrolled for each feature. Query: marketplaceId (required). Amazon allows getFeatures 2 calls a second (burst 30).',
	},
	'fulfillmentOutbound.getFulfillmentOrder': {
		riskLevel: 'read',
		description:
			'Returns the fulfillment order indicated by the specified order identifier. Amazon allows getFulfillmentOrder 2 calls a second (burst 30).',
	},
	'fulfillmentOutbound.getFulfillmentPreview': {
		riskLevel: 'read',
		description:
			'Returns a list of fulfillment order previews based on shipping criteria that you specify. Body: marketplaceId, address (required), items (required), shippingSpeedCategories, includeCODFulfillmentPreview, includeDeliveryWindows, featureConstraints. Amazon allows getFulfillmentPreview 2 calls a second (burst 30).',
	},
	'fulfillmentOutbound.getOffers': {
		riskLevel: 'read',
		description:
			'Retrieve delivery options that include an estimated delivery date and offer expiration, based on criteria that you specify. Body: fulfillmentConfiguration, origin (required), destination, items (required). Amazon allows getOffers 5 calls a second (burst 30).',
	},
	'fulfillmentOutbound.getOrder': {
		riskLevel: 'read',
		description:
			'Retrieve a fulfillment order. Query: shipments. Amazon allows getOrder 2 calls a second (burst 30).',
	},
	'fulfillmentOutbound.getOrderPreview': {
		riskLevel: 'read',
		description:
			'Retrieve a list of fulfillment order previews based on shipping criteria that you specify. Body: channel, fulfillmentConfiguration, origin, destination (required), lineItems (required), excludeEstimatedFees, includePaymentOnDelivery. Amazon allows getOrderPreview 2 calls a second (burst 30).',
	},
	'fulfillmentOutbound.getPackageTrackingDetails': {
		riskLevel: 'read',
		description:
			'Returns delivery tracking information for a package in an outbound shipment for a Multi-Channel Fulfillment order. Query: packageNumber (required). Amazon allows getPackageTrackingDetails 2 calls a second (burst 30).',
	},
	'fulfillmentOutbound.listAllFulfillmentOrders': {
		riskLevel: 'read',
		description:
			'Returns a list of fulfillment orders fulfilled after (or at) a specified date-time, or indicated by the `nextToken` parameter. Query: queryStartDate, nextToken. Amazon allows listAllFulfillmentOrders 2 calls a second (burst 30).',
	},
	'fulfillmentOutbound.listOrders': {
		riskLevel: 'read',
		description:
			'Retrieve a list of fulfillment orders that match the criteria you specify. Query: updatedAfter, pageToken, shipments. Amazon allows listOrders 2 calls a second (burst 30).',
	},
	'fulfillmentOutbound.listReturnReasonCodes': {
		riskLevel: 'read',
		description:
			'Returns a list of return reason codes for a seller SKU in a given marketplace. The parameters for this operation may contain special characters that require URL encoding. Query: sellerSku (required), marketplaceId, sellerFulfillmentOrderId, language. Amazon allows listReturnReasonCodes 2 calls a second (burst 30).',
	},
	'fulfillmentOutbound.submitFulfillmentOrderStatusUpdate': {
		riskLevel: 'write',
		description:
			'Requests that Amazon update the status of an order in the sandbox testing environment. Refer to Fulfillment Outbound Dynamic Sandbox Guide and Selling Partner API sandbox for more information. Body: fulfillmentOrderStatus. Sandbox only (fulfillmentOutbound API): answers only with environment sandbox; the plugin refuses it in production.',
	},
	'fulfillmentOutbound.updateFulfillmentOrder': {
		riskLevel: 'destructive',
		description:
			'Updates and/or requests shipment for a fulfillment order with an order hold on it. Body: marketplaceId, displayableOrderId, displayableOrderDate, displayableOrderComment, shippingSpeedCategory, destinationAddress, fulfillmentAction, fulfillmentPolicy, shipFromCountryCode, notificationEmails, and more. Can release a held order for shipping or change it. Amazon allows updateFulfillmentOrder 2 calls a second (burst 30).',
	},
	'fulfillmentOutbound.updateOrder': {
		riskLevel: 'destructive',
		description:
			'Update and/or request shipment for a fulfillment order with an order hold on it. Body: fulfillmentConfiguration. Can release a held order for shipping or change it. Amazon allows updateOrder 2 calls a second (burst 30).',
	},
	'fulfillmentOutbound.updateOrderStatus': {
		riskLevel: 'write',
		description:
			'Request that Amazon update the status of an order in the sandbox testing environment. Refer to Fulfillment Outbound Dynamic Sandbox Guide and Selling Partner API sandbox for more information. Body: status (required). Sandbox only (fulfillmentOutbound API): answers only with environment sandbox; the plugin refuses it in production.',
	},
	'fulfillmentOutbound.updatePackage': {
		riskLevel: 'write',
		description:
			'Update package information for a specific package in a fulfillment order. Refer to Fulfillment Outbound Dynamic Sandbox Guide and Selling Partner API sandbox for more information. Body: status (required), deliveryTime, tracking. Sandbox only (fulfillmentOutbound API): answers only with environment sandbox; the plugin refuses it in production.',
	},
	'invoices.createGovernmentInvoice': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Submit an asynchronous request to create a government invoice. Body: contexts, inboundPlanId, invoiceType (required), marketplaceId (required), shipmentId (required), transactionType (required). Asks Amazon to issue a government (fiscal) invoice for the shipment.',
	},
	'invoices.createInvoicesExport': {
		riskLevel: 'write',
		description:
			'Creates an invoice export request. Body: dateEnd, dateStart, externalInvoiceId, fileFormat, invoiceType, marketplaceId (required), series, statuses, transactionIdentifier, transactionType, and more.',
	},
	'invoices.downloadGovernmentInvoiceDocument': {
		riskLevel: 'read',
		description:
			"Reads a shipment's government (fiscal) invoice and downloads it through its link, which expires after 30 seconds and is never returned, and returns its bytes, base64-encoded, with its media type. Request the invoice first with invoices.createGovernmentInvoice and wait until invoices.getGovernmentInvoiceStatus reports it. Files over 25 MB are refused. Query: marketplaceId (required), transactionType (required), invoiceType (required), inboundPlanId, fileFormat.",
	},
	'invoices.downloadInvoicesDocument': {
		riskLevel: 'read',
		description:
			'Reads an invoices export document (invoicesDocumentId from invoices.getInvoicesExport once its status is DONE) and downloads the ZIP through its link, which expires after 30 seconds and is never returned, and returns its bytes, base64-encoded, with its media type. Files over 25 MB are refused: export a shorter date range. Query: warehouseCode.',
	},
	'invoices.getGovernmentInvoiceDocument': {
		riskLevel: 'destructive',
		description:
			'Retrieve the URL of an invoice document. Query: marketplaceId (required), transactionType (required), invoiceType (required), inboundPlanId, fileFormat. The link expires after 30 seconds. invoices.downloadGovernmentInvoiceDocument downloads the file server side and returns its bytes. The answer holds a presigned link to the document that works for whoever has it until it expires.',
	},
	'invoices.getGovernmentInvoiceStatus': {
		riskLevel: 'read',
		description:
			'Retrieve the status of an invoice generation request. Query: marketplaceId (required), transactionType (required), shipmentId (required), invoiceType (required), inboundPlanId.',
	},
	'invoices.getInvoice': {
		riskLevel: 'read',
		description:
			'Returns invoice data for the specified invoice. This operation returns only a subset of the invoices data; refer to the response definition to get all the possible attributes. To get the full invoice, use the `createInvoicesExport` operation to start an export request. Query: marketplaceId (required), warehouseCode.',
	},
	'invoices.getInvoices': {
		riskLevel: 'read',
		description:
			'Returns invoice details for the invoices that match the filters that you specify. Query: transactionIdentifierName, pageSize, dateEnd, marketplaceId (required), transactionType, transactionIdentifierId, dateStart, series, nextToken, sortOrder, and more.',
	},
	'invoices.getInvoicesAttributes': {
		riskLevel: 'read',
		description:
			'Returns marketplace-dependent schemas and their respective set of possible values. Query: marketplaceId (required), warehouseCode.',
	},
	'invoices.getInvoicesDocument': {
		riskLevel: 'destructive',
		description:
			"Returns the invoice document's ID and URL. Use the URL to download the ZIP file, which contains the invoices from the corresponding `createInvoicesExport` request. Query: warehouseCode. The link expires after 30 seconds. invoices.downloadInvoicesDocument downloads the ZIP server side and returns its bytes. The answer holds a presigned link to the document that works for whoever has it until it expires.",
	},
	'invoices.getInvoicesExport': {
		riskLevel: 'read',
		description:
			'Returns invoice export details (including the `exportDocumentId`, if available) for the export that you specify. Query: warehouseCode.',
	},
	'invoices.getInvoicesExports': {
		riskLevel: 'read',
		description:
			'Returns invoice exports details for exports that match the filters that you specify. Query: marketplaceId (required), dateStart, nextToken, pageSize, dateEnd, status, warehouseCode.',
	},
	'listingsItems.deleteListingsItem': {
		riskLevel: 'destructive',
		description:
			'Deletes a listings item for a selling partner. Query: marketplaceIds (required), issueLocale. Removes the listing from sale on Amazon. Amazon allows deleteListingsItem 5 calls a second (burst 5).',
	},
	'listingsItems.getListingsItem': {
		riskLevel: 'read',
		description:
			'Returns details about a listings item for a selling partner. Query: marketplaceIds (required), issueLocale, includedData. Amazon allows getListingsItem 5 calls a second (burst 10).',
	},
	'listingsItems.patchListingsItem': {
		riskLevel: 'destructive',
		description:
			'Partially update (patch) a listings item for a selling partner. Only top-level listings item attributes can be patched. Patching nested attributes is not supported. Query: marketplaceIds (required), includedData, mode, issueLocale. Body: productType (required), patches (required). Changes a live listing (price, quantity, content) for buyers. Amazon allows patchListingsItem 5 calls a second (burst 5).',
	},
	'listingsItems.putListingsItem': {
		riskLevel: 'destructive',
		description:
			'Creates a new or fully updates an existing listings item for a selling partner. Query: marketplaceIds (required), includedData, mode, issueLocale. Body: productType (required), requirements, attributes (required). Creates or replaces the listing: its price, quantity and content go live on Amazon for buyers. Amazon allows putListingsItem 5 calls a second (burst 10).',
	},
	'listingsItems.searchListingsItems': {
		riskLevel: 'read',
		description:
			'Search for and return a list of selling partner listings items and their respective details. Query: marketplaceIds (required), issueLocale, includedData, identifiers, identifiersType, variationParentSku, packageHierarchySku, createdAfter, createdBefore, lastUpdatedAfter, and more. Amazon allows searchListingsItems 5 calls a second (burst 5).',
	},
	'listingsRestrictions.getListingsRestrictions': {
		riskLevel: 'read',
		description:
			'Returns listing restrictions for an item in the Amazon Catalog. Query: asin (required), conditionType, sellerId (required), marketplaceIds (required), reasonLocale, productType. Amazon allows getListingsRestrictions 5 calls a second (burst 10).',
	},
	'merchantFulfillment.cancelShipment': {
		riskLevel: 'destructive',
		description:
			"Cancel the shipment indicated by the specified shipment identifier. Restricted data (merchantFulfillment API): the answer has buyer personal data, so the app needs Amazon's restricted role; the plugin gets a Restricted Data Token for the call and never returns it. Cancels the purchased label. Amazon allows cancelShipment 1 call a second (burst 1).",
	},
	'merchantFulfillment.createShipment': {
		riskLevel: 'destructive',
		description:
			"Create a shipment with the information provided. Body: ShipmentRequestDetails (required), ShippingServiceId (required), ShippingServiceOfferId, HazmatType, LabelFormatOption, ShipmentLevelSellerInputsList. Restricted data (merchantFulfillment API): the answer has buyer personal data, so the app needs Amazon's restricted role; the plugin gets a Restricted Data Token for the call and never returns it. Buys the shipping label (Merchant Fulfillment) and charges the seller. Amazon allows createShipment 2 calls a second (burst 2).",
	},
	'merchantFulfillment.getAdditionalSellerInputs': {
		riskLevel: 'read',
		description:
			'Gets a list of additional seller inputs required for a ship method. This is generally used for international shipping. Body: ShippingServiceId (required), ShipFromAddress (required), OrderId (required). Amazon allows getAdditionalSellerInputs 1 call a second (burst 1).',
	},
	'merchantFulfillment.getEligibleShipmentServices': {
		riskLevel: 'read',
		description:
			'Returns a list of shipping service offers that satisfy the specified shipment request details. Body: ShipmentRequestDetails (required), ShippingOfferingFilter. Amazon allows getEligibleShipmentServices 6 calls a second (burst 12).',
	},
	'merchantFulfillment.getShipment': {
		riskLevel: 'read',
		description:
			"Returns the shipment information for an existing shipment. Restricted data (merchantFulfillment API): the answer has buyer personal data, so the app needs Amazon's restricted role; the plugin gets a Restricted Data Token for the call and never returns it. Amazon allows getShipment 1 call a second (burst 1).",
	},
	'messaging.confirmCustomizationDetails': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sends a message asking a buyer to provide or verify customization details such as name spelling, images, initials, etc. Query: marketplaceIds (required). Body: text, attachments. Sends a message to the buyer through Amazon's Buyer-Seller Messaging; it cannot be unsent. Amazon allows confirmCustomizationDetails 1 call a second (burst 5).",
	},
	'messaging.createAutomationConfiguration': {
		riskLevel: 'destructive',
		description:
			'Creates a new automation configuration for automated buyer-seller messaging. The configuration is `ACTIVE` as soon as it is created. The response returns the full automation configuration resource, including the server-generated `automationId`. Query: marketplaceIds (required). Body: automationDisplayName (required), automationType (required), automationSubType, marketplaceAutomations (required). Amazon sends the configured messages to buyers automatically from then on.',
	},
	'messaging.createConfirmDeliveryDetails': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sends a message to a buyer to arrange a delivery or to confirm contact information for making a delivery. Query: marketplaceIds (required). Body: text. Sends a message to the buyer through Amazon's Buyer-Seller Messaging; it cannot be unsent. Amazon allows createConfirmDeliveryDetails 1 call a second (burst 5).",
	},
	'messaging.createConfirmOrderDetails': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sends a message to ask a buyer an order-related question prior to shipping their order. Query: marketplaceIds (required). Body: text. Sends a message to the buyer through Amazon's Buyer-Seller Messaging; it cannot be unsent. Amazon allows createConfirmOrderDetails 1 call a second (burst 5).",
	},
	'messaging.createConfirmServiceDetails': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sends a message to contact a Home Service customer to arrange a service call or to gather information prior to a service call. Query: marketplaceIds (required). Body: text. Sends a message to the buyer through Amazon's Buyer-Seller Messaging; it cannot be unsent. Amazon allows createConfirmServiceDetails 1 call a second (burst 5).",
	},
	'messaging.createDigitalAccessKey': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sends a buyer a message to share a digital access key that is required to utilize digital content in their order. Query: marketplaceIds (required). Body: text, attachments. Sends a message to the buyer through Amazon's Buyer-Seller Messaging; it cannot be unsent. Amazon allows createDigitalAccessKey 1 call a second (burst 5).",
	},
	'messaging.createLegalDisclosure': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sends a critical message that contains documents that a seller is legally obligated to provide to the buyer. This message should only be used to deliver documents that are required by law. Query: marketplaceIds (required). Body: attachments. Sends a message to the buyer through Amazon's Buyer-Seller Messaging; it cannot be unsent. Amazon allows createLegalDisclosure 1 call a second (burst 5).",
	},
	'messaging.createUnexpectedProblem': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sends a critical message to a buyer that an unexpected problem was encountered affecting the completion of the order. Query: marketplaceIds (required). Body: text. Sends a message to the buyer through Amazon's Buyer-Seller Messaging; it cannot be unsent. Amazon allows createUnexpectedProblem 1 call a second (burst 5).",
	},
	'messaging.createWarranty': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sends a message to a buyer to provide details about warranty information on a purchase in their order. Query: marketplaceIds (required). Body: attachments, coverageStartDate, coverageEndDate. Sends a message to the buyer through Amazon's Buyer-Seller Messaging; it cannot be unsent. Amazon allows createWarranty 1 call a second (burst 5).",
	},
	'messaging.getAttributes': {
		riskLevel: 'read',
		description:
			'Returns a response containing attributes related to an order. This includes buyer preferences. Query: marketplaceIds (required). Amazon allows getAttributes 1 call a second (burst 5).',
	},
	'messaging.getAutomationConfiguration': {
		riskLevel: 'read',
		description:
			'Returns the details of a specific automation configuration, including its store-specific automation entries with response content and trigger conditions. Query: marketplaceIds (required).',
	},
	'messaging.getMessagingActionsForOrder': {
		riskLevel: 'read',
		description:
			'Returns a list of message types that are available for an order that you specify. A message type is represented by an actions object, which contains a path and query parameter(s). You can use the path and parameter(s) to call an operation that sends a message. Query: marketplaceIds (required). Amazon allows getMessagingActionsForOrder 1 call a second (burst 5).',
	},
	'messaging.listAutomationConfigurations': {
		riskLevel: 'read',
		description:
			'Returns a list of automation configurations that include the specified Amazon store. Results may include configurations that also apply to other stores, since a single configuration can span multiple stores. Query: marketplaceIds (required), automationType, automationSubType, includeMarketplaceAutomations, pageSize, paginationToken.',
	},
	'messaging.sendInvoice': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sends a message providing the buyer an invoice. Query: marketplaceIds (required). Body: attachments. Sends a message to the buyer through Amazon's Buyer-Seller Messaging; it cannot be unsent.",
	},
	'messaging.updateAutomationConfiguration': {
		riskLevel: 'destructive',
		description:
			"Updates an existing automation configuration. This is a full replacement operation using `PUT` semantics; you must provide the complete desired state, including `automationDisplayName`, `automationStatus`, and `marketplaceAutomations`. The `marketplaceAutomations` entries you provide replace all of the configuration's existing Amazon store entries; any store that you omit is removed from the configuration. To deactivate a configuration, send its complete current state with `automationStatus` set to `DEACTIVATED`. Query: marketplaceIds (required). Body: automationDisplayName (required), automationStatus (required), marketplaceAutomations (required). Changes the messages Amazon sends to buyers automatically.",
	},
	'notifications.createDestination': {
		riskLevel: 'destructive',
		description:
			"Creates a destination resource to receive notifications. Body: resourceSpecification (required), name (required). Grantless: called with the app's own token (client credentials, scope sellingpartnerapi::notifications), not the seller's, so it needs the app's client secret on the integration. App-wide: any seller's subscription can then send its events to this SQS queue or EventBridge bus. Amazon allows createDestination 1 call a second (burst 5).",
	},
	'notifications.createSubscription': {
		riskLevel: 'destructive',
		description:
			"Creates a subscription for the specified notification type to be delivered to the specified destination. Before you can subscribe, you must first create the destination by calling the `createDestination` operation. If the notification type that you specify supports multiple payload versions, you can use this operation to subscribe to a different payload version if you already have an existing subscription for a different payload version. Body: payloadVersion (required), destinationId (required), processingDirective. Amazon sends the seller's events of that type (order, listing and report data) to the destination from then on. Amazon allows createSubscription 1 call a second (burst 5).",
	},
	'notifications.deleteDestination': {
		riskLevel: 'destructive',
		description:
			"Deletes the destination that you specify. Grantless: called with the app's own token (client credentials, scope sellingpartnerapi::notifications), not the seller's, so it needs the app's client secret on the integration. App-wide: every seller's subscriptions to it stop delivering. Amazon allows deleteDestination 1 call a second (burst 5).",
	},
	'notifications.deleteSubscriptionById': {
		riskLevel: 'destructive',
		description:
			"Deletes the subscription indicated by the subscription identifier and notification type that you specify. The subscription identifier can be for any subscription associated with your application. After you successfully call this operation, notifications will stop being sent for the associated subscription. Grantless: called with the app's own token (client credentials, scope sellingpartnerapi::notifications), not the seller's, so it needs the app's client secret on the integration. App-wide token: any subscription of the app can be deleted with its id, and its events stop. Amazon allows deleteSubscriptionById 1 call a second (burst 5).",
	},
	'notifications.getDestination': {
		riskLevel: 'read',
		description:
			"Returns information about the destination that you specify. Grantless: called with the app's own token (client credentials, scope sellingpartnerapi::notifications), not the seller's, so it needs the app's client secret on the integration. Amazon allows getDestination 1 call a second (burst 5).",
	},
	'notifications.getDestinations': {
		riskLevel: 'read',
		description:
			"Returns information about all destinations. Grantless: called with the app's own token (client credentials, scope sellingpartnerapi::notifications), not the seller's, so it needs the app's client secret on the integration. Amazon allows getDestinations 1 call a second (burst 5).",
	},
	'notifications.getSubscription': {
		riskLevel: 'read',
		description:
			"Returns information about subscription of the specified notification type and payload version. `payloadVersion` is an optional parameter. When you do not provide `payloadVersion`, the operation returns the latest payload version subscription's information. You can use this API to get subscription information when you do not have a subscription identifier. Query: payloadVersion. Amazon allows getSubscription 1 call a second (burst 5).",
	},
	'notifications.getSubscriptionById': {
		riskLevel: 'read',
		description:
			"Returns information about a subscription for the specified notification type. Grantless: called with the app's own token (client credentials, scope sellingpartnerapi::notifications), not the seller's, so it needs the app's client secret on the integration. Amazon allows getSubscriptionById 1 call a second (burst 5).",
	},
	'notifications.getSubscriptions': {
		riskLevel: 'read',
		description:
			"Returns information about subscriptions of the specified notification type. You can use this API to retrieve all subscriptions when multiple subscriptions exist for a notification type (for example, when using filter expressions). The operation returns all subscriptions for the caller's party. `payloadVersion` is an optional parameter. When you do not provide `payloadVersion`, the operation returns subscriptions across all payload versions. Query: notificationTypes (required), payloadVersion, pageSize, nextToken. Amazon allows getSubscriptions 1 call a second (burst 5).",
	},
	'notifications.sendTestNotification': {
		riskLevel: 'destructive',
		description:
			"Sends a mock notification of the specified type to your SQS. Body: destinationId, testNotification. Grantless: called with the app's own token (client credentials, scope sellingpartnerapi::notifications), not the seller's, so it needs the app's client secret on the integration. Sends a mock notification to the app's SQS destination, as Amazon would a real one. Amazon allows sendTestNotification 1 call a second (burst 5).",
	},
	'orders.confirmShipment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates the shipment confirmation status for a specified order. Body: packageDetail (required), codCollectionMethod, marketplaceId (required). Confirms the order shipped (carrier and tracking): Amazon tells the buyer. Amazon allows confirmShipment 2 calls a second (burst 10).',
	},
	'orders.getOrder': {
		riskLevel: 'read',
		description:
			'Returns the order that you specify. Query: includedData. Amazon allows getOrder 30 calls a minute (burst 30).',
	},
	'orders.getOrderRegulatedInfo': {
		riskLevel: 'read',
		description:
			"Returns regulated information for the order that you specify. Restricted data (orders API): the answer has buyer personal data, so the app needs Amazon's restricted role; the plugin gets a Restricted Data Token for the call and never returns it. Amazon allows getOrderRegulatedInfo 30 calls a minute (burst 30).",
	},
	'orders.searchOrders': {
		riskLevel: 'read',
		description:
			'Returns orders created or updated during the time period that you specify. You can filter the response for specific types of orders. Query: createdAfter, createdBefore, lastUpdatedAfter, lastUpdatedBefore, fulfillmentStatuses, marketplaceIds, fulfilledBy, maxResultsPerPage, paginationToken, includedData. Amazon allows searchOrders 20.2 calls an hour (burst 20).',
	},
	'orders.updateShipmentStatus': {
		riskLevel: 'destructive',
		description:
			'Update the shipment status for an order that you specify. Body: marketplaceId (required), shipmentStatus (required), orderItems. Marks the order ready for pickup or picked up: Amazon tells the buyer. Amazon allows updateShipmentStatus 5 calls a second (burst 15).',
	},
	'orders.updateVerificationStatus': {
		riskLevel: 'destructive',
		description:
			'Updates (approves or rejects) the verification status of an order containing regulated products. Body: regulatedOrderVerificationStatus (required). Approves or rejects a regulated-product order; a rejected order is cancelled. Amazon allows updateVerificationStatus 30 calls a minute (burst 30).',
	},
	'productFees.getMyFeesEstimateForASIN': {
		riskLevel: 'read',
		description:
			'Returns the estimated fees for the item indicated by the specified ASIN in the marketplace specified in the request body. You can call `getMyFeesEstimateForASIN` for an item on behalf of a selling partner before the selling partner sets the item\'s price. The selling partner can then take estimated fees into account. Each fees request must include an original identifier. This identifier is included in the fees estimate so you can correlate a fees estimate with the original request. Note: This identifier value is used to identify an estimate. Actual costs may vary. Search "fees" in Seller Central and consult the store-specific fee schedule for the most up-to-date information. Note: When using the `getMyFeesEstimateForASIN` operation with an ASIN, the fee estimates might be different. This is because these estimates use the item\'s catalog size, which might not always match the actual size of the item sent to Amazon. Body: FeesEstimateRequest. Amazon allows getMyFeesEstimateForASIN 1 call a second (burst 2).',
	},
	'productFees.getMyFeesEstimateForSKU': {
		riskLevel: 'read',
		description:
			'Returns the estimated fees for the item indicated by the specified seller SKU in the marketplace specified in the request body. Note: The parameters associated with this operation may contain special characters that require URL encoding to call the API. You can call `getMyFeesEstimateForSKU` for an item on behalf of a selling partner before the selling partner sets the item\'s price. The selling partner can then take any estimated fees into account. Each fees estimate request must include an original identifier. This identifier is included in the fees estimate so that you can correlate a fees estimate with the original request. Note: This identifier value is used to identify an estimate. Actual costs may vary. Search "fees" in Seller Central and consult the store-specific fee schedule for the most up-to-date information. Note: When sellers use the `getMyFeesEstimateForSKU` operation with their `SellerSKU`, they get accurate fees based on real item measurements, but only after they\'ve sent their items to Amazon. Body: FeesEstimateRequest. Amazon allows getMyFeesEstimateForSKU 1 call a second (burst 2).',
	},
	'productFees.getMyFeesEstimates': {
		riskLevel: 'read',
		description:
			'Returns the estimated fees for a list of products. Body: requests (required). Amazon allows getMyFeesEstimates 30 calls a minute (burst 1).',
	},
	'productPricing.getCompetitivePricing': {
		riskLevel: 'read',
		description:
			"Returns competitive pricing information for a seller's offer listings based on seller SKU or ASIN. Note: The parameters associated with this operation may contain special characters that require URL encoding to call the API. Query: MarketplaceId (required), Asins, Skus, ItemType (required), CustomerType. Amazon allows getCompetitivePricing 30 calls a minute (burst 1).",
	},
	'productPricing.getCompetitiveSummary': {
		riskLevel: 'read',
		description:
			'Returns the competitive summary response, including featured buying options for the ASIN and `marketplaceId` combination. Body: requests (required). Amazon allows getCompetitiveSummary 2 calls a minute (burst 1).',
	},
	'productPricing.getFeaturedOfferExpectedPriceBatch': {
		riskLevel: 'read',
		description:
			'Returns the set of responses that correspond to the batched list of up to 40 requests defined in the request body. The response for each successful (HTTP status code 200) request in the set includes the computed listing price at or below which a seller can expect to become the featured offer (before applicable promotions). This is called the featured offer expected price (FOEP). Featured offer is not guaranteed because competing offers might change. Other offers might be featured based on factors such as fulfillment capabilities to a specific customer. The response to an unsuccessful request includes the available error text. Body: requests. Amazon allows getFeaturedOfferExpectedPriceBatch 2 calls a minute (burst 1).',
	},
	'productPricing.getItemOffers': {
		riskLevel: 'read',
		description:
			'Returns the lowest priced offers for a single item based on ASIN. Query: MarketplaceId (required), ItemCondition (required), CustomerType. Amazon allows getItemOffers 30 calls a minute (burst 1).',
	},
	'productPricing.getItemOffersBatch': {
		riskLevel: 'read',
		description:
			'Returns the lowest priced offers for a batch of items based on ASIN. Body: requests. Amazon allows getItemOffersBatch 6 calls a minute (burst 1).',
	},
	'productPricing.getListingOffers': {
		riskLevel: 'read',
		description:
			'Returns the lowest priced offers for a single SKU listing. Note: The parameters associated with this operation may contain special characters that require URL encoding to call the API. Query: MarketplaceId (required), ItemCondition (required), CustomerType. Amazon allows getListingOffers 1 call a second (burst 2).',
	},
	'productPricing.getListingOffersBatch': {
		riskLevel: 'read',
		description:
			'Returns the lowest priced offers for a batch of listings by SKU. Body: requests. Amazon allows getListingOffersBatch 30 calls a minute (burst 1).',
	},
	'productPricing.getPricing': {
		riskLevel: 'read',
		description:
			"Returns pricing information for a seller's offer listings based on seller SKU or ASIN. Note: The parameters associated with this operation may contain special characters that require URL encoding to call the API. Query: MarketplaceId (required), Asins, Skus, ItemType (required), ItemCondition, OfferType. Amazon allows getPricing 30 calls a minute (burst 1).",
	},
	'productTypeDefinitions.getDefinitionsProductType': {
		riskLevel: 'read',
		description:
			"Retrieve an Amazon product type definition. Query: sellerId, marketplaceIds (required), productTypeVersion, requirements, requirementsEnforced, locale, parentageLevel. The schema link's signing parameters are removed; productTypeDefinitions.getSchema returns the schema itself. Amazon allows getDefinitionsProductType 5 calls a second (burst 10).",
	},
	'productTypeDefinitions.getSchema': {
		riskLevel: 'read',
		description:
			"Reads a product type definition and downloads its product type schema, the JSON Schema that listingsItems.putListingsItem, patchListingsItem and JSON listings feeds check `attributes` against, and returns it parsed. The definition's own link is valid for seven days and is never returned. Full schemas can pass 5 MB: pass parentageLevel (NONE for a standalone listing, CHILD or PARENT for a variation family) or requirements LISTING_OFFER_ONLY for a smaller one. Schemas over 25 MB are refused. Query: sellerId, marketplaceIds (required), productTypeVersion, requirements, requirementsEnforced, locale, parentageLevel. Amazon allows getSchema 5 calls a second (burst 10).",
	},
	'productTypeDefinitions.searchDefinitionsProductTypes': {
		riskLevel: 'read',
		description:
			'Search for and return a list of Amazon product types that have definitions available. Query: keywords, marketplaceIds (required), itemName, locale, searchLocale. Amazon allows searchDefinitionsProductTypes 5 calls a second (burst 10).',
	},
	'promotions.getPromotion': {
		riskLevel: 'read',
		description:
			'Retrieve details of a specified promotion. Query: includedData, locale. Amazon allows getPromotion 6 calls a minute (burst 2).',
	},
	'promotions.getSelection': {
		riskLevel: 'read',
		description:
			'Retrieve up to 100 product items that are associated with a specified promotion. This operation only supports items found in `SelectionType.ITEMS`. Items found in `SelectionType.CATALOG` are not supported. Selection objects always include `selectionDetails` with item information. Query: revisionId (required), locale, paginationToken, limit, includedData. Amazon allows getSelection 6 calls a minute (burst 2).',
	},
	'promotions.searchPromotions': {
		riskLevel: 'read',
		description:
			'Search and filter promotions based on various criteria. Returns a paginated list of promotion summaries. Query: marketplaceIds (required), locale, statuses, asins, skus, promotionTypes, startDateBefore, startDateAfter, endDateBefore, endDateAfter, and more. Amazon allows searchPromotions 6 calls a minute (burst 4).',
	},
	'replenishment.getSellingPartnerMetrics': {
		riskLevel: 'read',
		description:
			'Returns aggregated replenishment program metrics for a selling partner. Body: aggregationFrequency, timeInterval (required), metrics, filters, timePeriodType (required), marketplaceId (required), programTypes (required). Amazon allows getSellingPartnerMetrics 1 call a second (burst 1).',
	},
	'replenishment.listOfferMetrics': {
		riskLevel: 'read',
		description:
			"Returns aggregated replenishment program metrics for a selling partner's offers. Body: pagination (required), sort, filters (required). Amazon allows listOfferMetrics 1 call a second (burst 1).",
	},
	'replenishment.listOffers': {
		riskLevel: 'read',
		description:
			"Returns the details of a selling partner's replenishment program offers. Body: pagination (required), filters (required), sort. Amazon allows listOffers 1 call a second (burst 1).",
	},
	'reports.cancelReport': {
		riskLevel: 'destructive',
		description:
			'Cancels the report that you specify. Only reports with `processingStatus=IN_QUEUE` can be cancelled. Cancelled reports are returned in subsequent calls to the `getReport` and `getReports` operations. Only reports still IN_QUEUE can be cancelled. Amazon allows cancelReport 1.3 calls a minute (burst 10).',
	},
	'reports.cancelReportSchedule': {
		riskLevel: 'destructive',
		description:
			'Cancels the report schedule that you specify. No more reports are made on that schedule. Amazon allows cancelReportSchedule 1.3 calls a minute (burst 10).',
	},
	'reports.createReport': {
		riskLevel: 'write',
		description:
			'Requests a report of the given reportType for the marketplaces given (optionally for a date range and with reportOptions). Amazon builds it asynchronously: poll reports.getReport until processingStatus is DONE, then reports.downloadReportDocument returns the document. Body: reportOptions, reportType (required), dataStartTime, dataEndTime, marketplaceIds (required). Amazon allows createReport 1 call a minute (burst 15).',
	},
	'reports.createReportSchedule': {
		riskLevel: 'destructive',
		description:
			'Creates a report schedule. If a report schedule with the same report type and marketplace IDs already exists, it will be cancelled and replaced with this one. Body: reportType (required), marketplaceIds (required), reportOptions, period (required), nextReportCreationTime. A schedule for the same report type and marketplaces is cancelled and replaced by this one, as reports.cancelReportSchedule would cancel it. Amazon allows createReportSchedule 1.3 calls a minute (burst 10).',
	},
	'reports.downloadReportDocument': {
		riskLevel: 'read',
		description:
			'Reads a report document and downloads it through its link (which expires in 5 minutes and is never returned), decompressing a GZIP document, and returns it as text, or base64-encoded when it is not text. Get the reportDocumentId from reports.getReport once its processingStatus is DONE. Documents over 25 MB are refused: request a shorter date range. Query: restricted. Amazon allows downloadReportDocument 1 call a minute (burst 15).',
	},
	'reports.getReport': {
		riskLevel: 'read',
		description:
			'Returns report details (including the `reportDocumentId`, if available) for the report that you specify. Amazon allows getReport 2 calls a second (burst 15).',
	},
	'reports.getReportDocument': {
		riskLevel: 'destructive',
		description:
			"Returns the information required for retrieving a report document's contents. Query: enableContentEncodingUrlHeader, restricted. The link expires in 5 minutes; when compressionAlgorithm is GZIP the file must be gunzipped. reports.downloadReportDocument downloads it server side and returns the content. The answer holds a presigned link to the document that works for whoever has it until it expires. Amazon allows getReportDocument 1 call a minute (burst 15).",
	},
	'reports.getReportSchedule': {
		riskLevel: 'read',
		description:
			'Returns report schedule details for the report schedule that you specify. Amazon allows getReportSchedule 1.3 calls a minute (burst 10).',
	},
	'reports.getReportSchedules': {
		riskLevel: 'read',
		description:
			'Returns report schedule details that match the filters that you specify. Query: reportTypes (required). Amazon allows getReportSchedules 1.3 calls a minute (burst 10).',
	},
	'reports.getReports': {
		riskLevel: 'read',
		description:
			'Returns report details for the reports that match the filters that you specify. Query: reportTypes, processingStatuses, marketplaceIds, pageSize, createdSince, createdUntil, nextToken. Amazon allows getReports 1.3 calls a minute (burst 10).',
	},
	'sales.getOrderMetrics': {
		riskLevel: 'read',
		description:
			'Returns aggregated order metrics for given interval, broken down by granularity, for given buyer type. Query: marketplaceIds (required), interval (required), granularityTimeZone, granularity (required), buyerType, fulfillmentNetwork, firstDayOfWeek, asin, sku, amazonProgram. Amazon allows getOrderMetrics 30 calls a minute (burst 15).',
	},
	'sellers.getAccount': {
		riskLevel: 'read',
		description:
			'Returns information about a seller account and its marketplaces. Amazon allows getAccount 57.6 calls an hour (burst 15).',
	},
	'sellers.getMarketplaceParticipations': {
		riskLevel: 'read',
		description:
			"Returns a list of marketplaces where the seller can list items and information about the seller's participation in those marketplaces. Amazon allows getMarketplaceParticipations 57.6 calls an hour (burst 15).",
	},
	'services.addAppointmentForServiceJobByServiceJobId': {
		riskLevel: 'destructive',
		description:
			'Adds an appointment to the service job indicated by the service job identifier specified. Body: appointmentTime (required). Books an appointment with the customer. Amazon allows addAppointmentForServiceJobByServiceJobId 5 calls a second (burst 20).',
	},
	'services.assignAppointmentResources': {
		riskLevel: 'destructive',
		description:
			'Assigns new resource(s) or overwrite/update the existing one(s) to a service job appointment. Body: resources (required). Overwrites the technicians already assigned to the appointment with `resources`. Amazon allows assignAppointmentResources 1 call a second (burst 2).',
	},
	'services.cancelReservation': {
		riskLevel: 'destructive',
		description:
			'Cancel a reservation. Query: marketplaceIds (required). Frees the reserved capacity. Amazon allows cancelReservation 5 calls a second (burst 20).',
	},
	'services.cancelServiceJobByServiceJobId': {
		riskLevel: 'destructive',
		description:
			"Cancels the service job indicated by the service job identifier specified. Query: cancellationReasonCode (required). Cancels the customer's service job. Amazon allows cancelServiceJobByServiceJobId 5 calls a second (burst 20).",
	},
	'services.completeServiceJobByServiceJobId': {
		riskLevel: 'destructive',
		description:
			"Completes the service job indicated by the service job identifier specified. Marks the customer's service job done. Amazon allows completeServiceJobByServiceJobId 5 calls a second (burst 20).",
	},
	'services.createReservation': {
		riskLevel: 'write',
		description:
			'Create a reservation. Query: marketplaceIds (required). Body: resourceId (required), reservation (required). Amazon allows createReservation 5 calls a second (burst 20).',
	},
	'services.createServiceDocumentUploadDestination': {
		riskLevel: 'destructive',
		description:
			'Creates an upload destination. Body: contentType (required), contentLength (required), contentMD5. The answer holds a presigned upload URL and its encryption key, which write the document for whoever has them. Amazon allows createServiceDocumentUploadDestination 5 calls a second (burst 20).',
	},
	'services.getAppointmentSlots': {
		riskLevel: 'read',
		description:
			'Gets appointment slots as per the service context specified. Query: asin (required), storeId (required), marketplaceIds (required), startTime, endTime. Amazon allows getAppointmentSlots 20 calls a second (burst 40).',
	},
	'services.getAppointmmentSlotsByJobId': {
		riskLevel: 'read',
		description:
			'Gets appointment slots for the service associated with the service job id specified. Query: marketplaceIds (required), startTime, endTime. Amazon allows getAppointmmentSlotsByJobId 5 calls a second (burst 20).',
	},
	'services.getFixedSlotCapacity': {
		riskLevel: 'read',
		description:
			'Provides capacity in fixed-size slots. Query: marketplaceIds (required), nextPageToken. Body: capacityTypes, slotDuration, startDateTime (required), endDateTime (required). Amazon allows getFixedSlotCapacity 5 calls a second (burst 20).',
	},
	'services.getRangeSlotCapacity': {
		riskLevel: 'read',
		description:
			'Provides capacity slots in a format similar to availability records. Query: marketplaceIds (required), nextPageToken. Body: capacityTypes, startDateTime (required), endDateTime (required). Amazon allows getRangeSlotCapacity 5 calls a second (burst 20).',
	},
	'services.getServiceJobByServiceJobId': {
		riskLevel: 'read',
		description:
			'Gets details of service job indicated by the provided `serviceJobID`. Amazon allows getServiceJobByServiceJobId 20 calls a second (burst 40).',
	},
	'services.getServiceJobs': {
		riskLevel: 'read',
		description:
			'Gets service job details for the specified filter query. Query: serviceOrderIds, productOrderIds, trackingIds, serviceJobStatus, pageToken, pageSize, sortField, sortOrder, createdAfter, createdBefore, and more. Amazon allows getServiceJobs 10 calls a second (burst 40).',
	},
	'services.rescheduleAppointmentForServiceJobByServiceJobId': {
		riskLevel: 'destructive',
		description:
			"Reschedules an appointment for the service job indicated by the service job identifier specified. Body: appointmentTime (required), rescheduleReasonCode (required). Moves the customer's appointment. Amazon allows rescheduleAppointmentForServiceJobByServiceJobId 5 calls a second (burst 20).",
	},
	'services.setAppointmentFulfillmentData': {
		riskLevel: 'write',
		description:
			'Updates the appointment fulfillment data related to a given `jobID` and `appointmentID`. Body: estimatedArrivalTime, fulfillmentTime, appointmentResources, fulfillmentDocuments. Amazon allows setAppointmentFulfillmentData 5 calls a second (burst 20).',
	},
	'services.updateReservation': {
		riskLevel: 'write',
		description:
			'Update a reservation. Query: marketplaceIds (required). Body: resourceId (required), reservation (required). Amazon allows updateReservation 5 calls a second (burst 20).',
	},
	'services.updateSchedule': {
		riskLevel: 'write',
		description:
			'Update the schedule of the given resource. Query: marketplaceIds (required). Body: schedules (required). Amazon allows updateSchedule 5 calls a second (burst 20).',
	},
	'shipmentInvoicing.getInvoiceStatus': {
		riskLevel: 'read',
		description:
			'Returns the invoice status for the shipment you specify. Amazon allows getInvoiceStatus 1.133 calls a second (burst 25).',
	},
	'shipmentInvoicing.getShipmentDetails': {
		riskLevel: 'read',
		description:
			"Returns the shipment details required to issue an invoice for the specified shipment. Restricted data (shipmentInvoicing API): the answer has buyer personal data, so the app needs Amazon's restricted role; the plugin gets a Restricted Data Token for the call and never returns it. Amazon allows getShipmentDetails 1.133 calls a second (burst 25).",
	},
	'shipmentInvoicing.submitInvoice': {
		riskLevel: 'destructive',
		description:
			'Submits a shipment invoice document for a given shipment. Body: InvoiceContent (required), MarketplaceId, ContentMD5Value (required). Submits the invoice Amazon gives the buyer for the FBA shipment. Amazon allows submitInvoice 1.133 calls a second (burst 25).',
	},
	'shipping.cancelShipment': {
		riskLevel: 'destructive',
		description:
			'Cancels a purchased shipment. Returns an empty object if the shipment is successfully cancelled. Cancels a purchased label; the shipment can no longer ship with it. Amazon allows cancelShipment 80 calls a second (burst 100).',
	},
	'shipping.createClaim': {
		riskLevel: 'destructive',
		description:
			'This API will be used to create claim for single eligible shipment. Body: trackingId (required), declaredValue, claimReason (required), isReplacementPackageSent, proofs, settlementType (required). Files a claim with the carrier for a lost or damaged shipment. Amazon allows createClaim 80 calls a second (burst 100).',
	},
	'shipping.directPurchaseShipment': {
		riskLevel: 'destructive',
		description:
			'Purchases the shipping service for a shipment using the best fit service offering. Returns purchase related details and documents. Body: shipTo, shipFrom, returnTo, packages, channelDetails (required), labelSpecifications. Buys a shipping label at the best-fit rate and charges the seller. Amazon allows directPurchaseShipment 80 calls a second (burst 100).',
	},
	'shipping.generateCollectionForm': {
		riskLevel: 'write',
		description:
			'This API Call to generate the collection form. Body: clientReferenceDetails, carrierId (required), shipFromAddress. Amazon allows generateCollectionForm 80 calls a second (burst 100).',
	},
	'shipping.getAccessPoints': {
		riskLevel: 'read',
		description:
			'Returns a list of access points in proximity of input postal code. Query: accessPointTypes (required), countryCode (required), postalCode (required). Amazon allows getAccessPoints 80 calls a second (burst 100).',
	},
	'shipping.getAdditionalInputs': {
		riskLevel: 'read',
		description:
			'Returns the JSON schema to use for providing additional inputs when needed to purchase a shipping offering. Call the getAdditionalInputs operation when the response to a previous call to the getRates operation indicates that additional inputs are required for the rate (shipping offering) that you want to purchase. Query: requestToken (required), rateId (required). Amazon allows getAdditionalInputs 80 calls a second (burst 100).',
	},
	'shipping.getCarrierAccountFormInputs': {
		riskLevel: 'read',
		description:
			'This API will return a list of input schema required to register a shipper account with the carrier. Amazon allows getCarrierAccountFormInputs 80 calls a second (burst 100).',
	},
	'shipping.getCarrierAccounts': {
		riskLevel: 'read',
		description:
			'This API will return Get all carrier accounts for a merchant. Body: clientReferenceDetails. Amazon allows getCarrierAccounts 80 calls a second (burst 100).',
	},
	'shipping.getCollectionForm': {
		riskLevel: 'read',
		description:
			'This API reprint a collection form. Amazon allows getCollectionForm 80 calls a second (burst 100).',
	},
	'shipping.getCollectionFormHistory': {
		riskLevel: 'read',
		description:
			'This API Call to get the history of the previously generated collection forms. Body: clientReferenceDetails, maxResults, carrierId, shipFromAddress, dateRange. Amazon allows getCollectionFormHistory 80 calls a second (burst 100).',
	},
	'shipping.getRates': {
		riskLevel: 'read',
		description:
			'Returns the available shipping service offerings. Body: shipTo, shipFrom (required), returnTo, shipDate, shipperInstruction, packages (required), valueAddedServices, taxDetails, channelDetails (required), clientReferenceDetails, and more. Amazon allows getRates 80 calls a second (burst 100).',
	},
	'shipping.getShipmentDocuments': {
		riskLevel: 'read',
		description:
			'Returns the shipping documents associated with a package in a shipment. Query: packageClientReferenceId (required), format, dpi. Amazon allows getShipmentDocuments 80 calls a second (burst 100).',
	},
	'shipping.getTracking': {
		riskLevel: 'read',
		description:
			'Returns tracking information for a purchased shipment. Query: trackingId (required), carrierId (required). Amazon allows getTracking 80 calls a second (burst 100).',
	},
	'shipping.getUnmanifestedShipments': {
		riskLevel: 'read',
		description:
			'This API Get all unmanifested carriers with shipment locations. Any locations which has unmanifested shipments with an eligible carrier for manifesting shall be returned. Body: clientReferenceDetails. Amazon allows getUnmanifestedShipments 80 calls a second (burst 100).',
	},
	'shipping.linkCarrierAccount': {
		riskLevel: 'destructive',
		description:
			"This API associates/links the specified carrier account with the merchant. Body: clientReferenceDetails, carrierAccountType (required), carrierAccountAttributes (required), encryptedCarrierAccountAttributes. Links the seller's own carrier account: Amazon Shipping can buy its labels with it from then on. Amazon allows linkCarrierAccount 80 calls a second (burst 100).",
	},
	'shipping.oneClickShipment': {
		riskLevel: 'destructive',
		description:
			'Purchases a shipping service identifier and returns purchase-related details and documents. Body: shipTo, shipFrom (required), returnTo, shipDate, goodsOwner, packages (required), valueAddedServicesDetails, taxDetails, channelDetails (required), labelSpecifications (required), and more. Buys the shipping service named and charges the seller. Amazon allows oneClickShipment 80 calls a second (burst 100).',
	},
	'shipping.purchaseShipment': {
		riskLevel: 'destructive',
		description:
			'Purchases a shipping service and returns purchase related details and documents. Note: You must complete the purchase within 10 minutes of rate creation by the shipping service provider. If you make the request after the 10 minutes have expired, you will receive an error response with the error code equal to "TOKEN_EXPIRED". If you receive this error response, you must get the rates for the shipment again. Body: requestToken (required), rateId (required), requestedDocumentSpecification (required), requestedValueAddedServices, additionalInputs. Buys the shipping label at the rate chosen and charges the seller. Amazon allows purchaseShipment 80 calls a second (burst 100).',
	},
	'shipping.submitNdrFeedback': {
		riskLevel: 'destructive',
		description:
			'This API submits the NDR (Non-delivery Report) Feedback for any eligible shipment. Body: trackingId (required), ndrAction (required), ndrRequestData. Tells the carrier to reattempt delivery or return the package to the seller. Amazon allows submitNdrFeedback 80 calls a second (burst 100).',
	},
	'shipping.unlinkCarrierAccount': {
		riskLevel: 'destructive',
		description:
			'This API Unlink the specified carrier account with the merchant. Body: clientReferenceDetails, accountId. Unlinks a carrier account: its rates and labels stop being offered. Amazon allows unlinkCarrierAccount 80 calls a second (burst 100).',
	},
	'shippingV1.cancelShipment': {
		riskLevel: 'destructive',
		description:
			'Cancel a shipment by the given shipmentId. Cancels the shipment and its purchased label. Amazon allows cancelShipment 5 calls a second (burst 15).',
	},
	'shippingV1.createShipment': {
		riskLevel: 'write',
		description:
			'Create a new shipment. Body: clientReferenceId (required), shipTo (required), shipFrom (required), containers (required). Amazon allows createShipment 5 calls a second (burst 15).',
	},
	'shippingV1.getAccount': {
		riskLevel: 'read',
		description:
			'Verify if the current account is valid. Amazon allows getAccount 5 calls a second (burst 15).',
	},
	'shippingV1.getRates': {
		riskLevel: 'read',
		description:
			'Returns the Amazon Shipping rates for a shipment between the addresses given, with the service types and ship date asked for. Body: shipTo (required), shipFrom (required), serviceTypes (required), shipDate, containerSpecifications (required). Amazon allows getRates 5 calls a second (burst 15).',
	},
	'shippingV1.getShipment': {
		riskLevel: 'read',
		description:
			"Return the entire shipment object for the shipmentId. Restricted data (shippingV1 API): the answer has buyer personal data, so the app needs Amazon's restricted role; the plugin gets a Restricted Data Token for the call and never returns it. Amazon allows getShipment 5 calls a second (burst 15).",
	},
	'shippingV1.getTrackingInformation': {
		riskLevel: 'read',
		description:
			'Return the tracking information of a shipment. Amazon allows getTrackingInformation 1 call a second (burst 1).',
	},
	'shippingV1.purchaseLabels': {
		riskLevel: 'destructive',
		description:
			'Purchase shipping labels based on a given rate. Body: rateId (required), labelSpecification (required). Buys the labels at the rate chosen and charges the seller. Amazon allows purchaseLabels 5 calls a second (burst 15).',
	},
	'shippingV1.purchaseShipment': {
		riskLevel: 'destructive',
		description:
			'Purchase shipping labels. Body: clientReferenceId (required), shipTo (required), shipFrom (required), shipDate, serviceType (required), containers (required), labelSpecification (required). Creates the shipment and buys its label in one call, charging the seller. Amazon allows purchaseShipment 5 calls a second (burst 15).',
	},
	'shippingV1.retrieveShippingLabel': {
		riskLevel: 'read',
		description:
			'Retrieve shipping label based on the shipment id and tracking id. Body: labelSpecification (required). Amazon allows retrieveShippingLabel 5 calls a second (burst 15).',
	},
	'solicitations.createProductReviewAndSellerFeedbackSolicitation': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Sends a solicitation to a buyer asking for seller feedback and a product review for the specified order. Send only one productReviewAndSellerFeedback or free form proactive message per order. Query: marketplaceIds (required). Emails the buyer asking for a review; it cannot be unsent. Amazon allows createProductReviewAndSellerFeedbackSolicitation 1 call a second (burst 5).',
	},
	'solicitations.getSolicitationActionsForOrder': {
		riskLevel: 'read',
		description:
			'Returns a list of solicitation types that are available for an order that you specify. A solicitation type is represented by an actions object, which contains a path and query parameter(s). You can use the path and parameter(s) to call an operation that sends a solicitation. Currently only the productReviewAndSellerFeedbackSolicitation solicitation type is available. Query: marketplaceIds (required). Amazon allows getSolicitationActionsForOrder 1 call a second (burst 5).',
	},
	'supplySources.archiveSupplySource': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Archive a supply source, making it inactive. Cannot be undone. The supply source stops fulfilling orders.',
	},
	'supplySources.createSupplySource': {
		riskLevel: 'write',
		description:
			'Create a new supply source. Body: supplySourceCode (required), alias (required), address (required).',
	},
	'supplySources.getSupplySource': {
		riskLevel: 'read',
		description: 'Retrieve a supply source.',
	},
	'supplySources.getSupplySources': {
		riskLevel: 'read',
		description:
			'The path to retrieve paginated supply sources. Query: nextPageToken, pageSize.',
	},
	'supplySources.updateSupplySource': {
		riskLevel: 'destructive',
		description:
			'Update the configuration and capabilities of a supply source. Body: alias, configuration, capabilities. Its capabilities switch outbound fulfillment and pickup on or off for the location, which changes where Amazon fulfills orders from.',
	},
	'supplySources.updateSupplySourceStatus': {
		riskLevel: 'destructive',
		description:
			'Update the status of a supply source. Body: status. Inactive takes the location out of order fulfillment (as archiving does, but it can be switched back); Active puts it into fulfillment.',
	},
	'support.downloadAttachment': {
		riskLevel: 'read',
		description:
			"Downloads one attachment of a support case's contacts by its name (as support.listContacts lists it) and returns its bytes, base64-encoded, with its media type. It reads one page of 50 contacts: pass the nextToken from support.listContacts to look on a later page. When two contacts on the page hold files of the same name, pass the contactId too; it never guesses. Files over 25 MB are refused; open those in Seller Central. Query: nextToken, attachmentName (required), contactId. Amazon allows downloadAttachment 6 calls a minute (burst 10).",
	},
	'support.getCase': {
		riskLevel: 'read',
		description:
			'Retrieve a specific support case. Amazon allows getCase 6 calls a minute (burst 10).',
	},
	'support.listCases': {
		riskLevel: 'read',
		description:
			'Retrieve support cases for a selling partner. Body: sortOrder, maxResults, nextToken. Amazon allows listCases 6 calls a minute (burst 10).',
	},
	'support.listContacts': {
		riskLevel: 'read',
		description:
			'Retrieve contacts for a specific support case. Query: maxResults, nextToken, sortOrder. Amazon allows listContacts 6 calls a minute (burst 10).',
	},
	'tracking.getShipmentTracking': {
		riskLevel: 'read',
		description:
			"Returns tracking information for a shipment. Query: id, acsin, aftn, containerNumber, houseBillOfLadingNumber, proNumber, carrierTracking.trackingNumber, carrierTracking.carrierCode. Grantless: called with the app's own token (client credentials, scope sellingpartnerapi::shipments:track), not the seller's, so it needs the app's client secret on the integration.",
	},
	'transfers.getPaymentMethods': {
		riskLevel: 'read',
		description:
			'Returns the list of payment methods for the seller, which can be filtered by method type. Query: marketplaceId (required), paymentMethodTypes. Amazon allows getPaymentMethods 30 calls a minute (burst 30).',
	},
	'transfers.initiatePayout': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Initiates an on-demand payout to the seller's default deposit method in Seller Central for the given `marketplaceId` and `accountType`, if eligible. You can only initiate one on-demand payout for each marketplace and account type within a 24-hour period. Body: marketplaceId (required), accountType (required). Sends the seller's available balance to their deposit account now; one payout per marketplace and account type a day. Amazon allows initiatePayout 1 call a minute (burst 2).",
	},
	'transfers.listExpectedPayouts': {
		riskLevel: 'read',
		description:
			"Returns the upcoming expected payouts from Amazon associated with a partner's account for the specified parameters. Query: marketplaceIds, accountType, nextToken. Amazon allows listExpectedPayouts 30 calls a minute (burst 10).",
	},
	'transfers.listPayouts': {
		riskLevel: 'read',
		description:
			"Retrieve a list of payouts for the selling partner's account. You can filter results by `marketplaceIds`, `accountType`, date range (`createdAfter` and `createdBefore`), or a specific `payoutId`. By default, the response includes payouts for all available marketplaces and account types. Results are grouped by the seller's account groups. Within each account group results are sorted by their creation date, with the most recent appearing first. Query: marketplaceIds, createdAfter, createdBefore, payoutId, accountType, nextToken. Amazon allows listPayouts 30 calls a minute (burst 10).",
	},
	'uploads.createUploadDestinationForResource': {
		riskLevel: 'destructive',
		description:
			'Creates an upload destination, returning the information required to upload a file to the destination and to programmatically access the file. Query: marketplaceIds (required), contentMD5 (required), contentType. The answer holds a presigned upload URL that writes the file for whoever has it. Amazon allows createUploadDestinationForResource 10 calls a second (burst 10).',
	},
	'vehicles.getVehicles': {
		riskLevel: 'read',
		description:
			'Get the latest collection of vehicles. Query: pageToken, marketplaceId (required), vehicleType (required), updatedAfter.',
	},
	'vendorDfInventory.submitInventoryUpdate': {
		riskLevel: 'destructive',
		description:
			"Submits inventory updates for the specified warehouse for either a partial or full feed of inventory items. Body: inventory. Sets the quantities Amazon sells from the vendor's warehouse. Amazon allows submitInventoryUpdate 10 calls a second (burst 10).",
	},
	'vendorDfOrders.getOrder': {
		riskLevel: 'read',
		description:
			"Returns purchase order information for the purchaseOrderNumber that you specify. Restricted data (vendorDfOrders API): the answer has buyer personal data, so the app needs Amazon's restricted role; the plugin gets a Restricted Data Token for the call and never returns it. Amazon allows getOrder 10 calls a second (burst 10).",
	},
	'vendorDfOrders.getOrders': {
		riskLevel: 'read',
		description:
			"Returns a list of purchase orders created during the time frame that you specify. You define the time frame using the createdAfter and createdBefore parameters. You must use both parameters. You can choose to get only the purchase order numbers by setting the includeDetails parameter to false. In that case, the operation returns a list of purchase order numbers. You can then call the getOrder operation to return the details of a specific order. Query: shipFromPartyId, status, limit, createdAfter (required), createdBefore (required), sortOrder, nextToken, includeDetails. Restricted data (vendorDfOrders API): the answer has buyer personal data, so the app needs Amazon's restricted role; the plugin gets a Restricted Data Token for the call and never returns it. Amazon allows getOrders 10 calls a second (burst 10).",
	},
	'vendorDfOrders.submitAcknowledgement': {
		riskLevel: 'destructive',
		description:
			'Submits acknowledgements for one or more purchase orders. Body: orderAcknowledgements. Accepts or rejects the purchase orders; accepted orders must ship. Amazon allows submitAcknowledgement 10 calls a second (burst 10).',
	},
	'vendorDfPayments.submitInvoice': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Submits one or more invoices for a vendor's direct fulfillment orders. Body: invoices. Bills Amazon for direct fulfillment orders: submitted invoices enter Amazon's payment run. Amazon allows submitInvoice 10 calls a second (burst 10).",
	},
	'vendorDfSandbox.generateOrderScenarios': {
		riskLevel: 'write',
		description:
			'Submits a request to generate test order data for Vendor Direct Fulfillment API entities. Body: orders. Sandbox only (vendorDfSandbox API): answers only with environment sandbox; the plugin refuses it in production.',
	},
	'vendorDfSandbox.getOrderScenarios': {
		riskLevel: 'read',
		description:
			'Returns the status of the transaction indicated by the specified transactionId. If the transaction was successful, also returns the requested test order data. Sandbox only (vendorDfSandbox API): answers only with environment sandbox; the plugin refuses it in production.',
	},
	'vendorDfShipping.createContainerLabel': {
		riskLevel: 'destructive',
		description:
			'Creates a container (pallet) label for packages of a direct fulfillment shipment and returns it. Body: sellingParty (required), shipFromParty (required), carrierId (required), vendorContainerId (required), packages (required). Creates the carrier label for a container (pallet) of the shipment, as the shipping labels are. Amazon allows createContainerLabel 10 calls a second (burst 10).',
	},
	'vendorDfShipping.createShippingLabels': {
		riskLevel: 'destructive',
		description:
			'Creates the shipping labels for a direct fulfillment purchase order and returns them. Body: sellingParty (required), shipFromParty (required), containers. Buys the shipping labels for the purchase order. Amazon allows createShippingLabels 10 calls a second (burst 10).',
	},
	'vendorDfShipping.getCustomerInvoice': {
		riskLevel: 'read',
		description:
			"Returns a customer invoice based on the purchaseOrderNumber that you specify. Restricted data (vendorDfShipping API): the answer has buyer personal data, so the app needs Amazon's restricted role; the plugin gets a Restricted Data Token for the call and never returns it. Amazon allows getCustomerInvoice 10 calls a second (burst 10).",
	},
	'vendorDfShipping.getCustomerInvoices': {
		riskLevel: 'read',
		description:
			"Returns a list of customer invoices created during a time frame that you specify. You define the time frame using the createdAfter and createdBefore parameters. You must use both of these parameters. The date range to search must be no more than 7 days. Query: shipFromPartyId, limit, createdAfter (required), createdBefore (required), sortOrder, nextToken. Restricted data (vendorDfShipping API): the answer has buyer personal data, so the app needs Amazon's restricted role; the plugin gets a Restricted Data Token for the call and never returns it. Amazon allows getCustomerInvoices 10 calls a second (burst 10).",
	},
	'vendorDfShipping.getPackingSlip': {
		riskLevel: 'read',
		description:
			"Returns a packing slip based on the purchaseOrderNumber that you specify. Restricted data (vendorDfShipping API): the answer has buyer personal data, so the app needs Amazon's restricted role; the plugin gets a Restricted Data Token for the call and never returns it. Amazon allows getPackingSlip 10 calls a second (burst 10).",
	},
	'vendorDfShipping.getPackingSlips': {
		riskLevel: 'read',
		description:
			"Returns a list of packing slips for the purchase orders that match the criteria specified. Date range to search must not be more than 7 days. Query: shipFromPartyId, limit, createdAfter (required), createdBefore (required), sortOrder, nextToken. Restricted data (vendorDfShipping API): the answer has buyer personal data, so the app needs Amazon's restricted role; the plugin gets a Restricted Data Token for the call and never returns it. Amazon allows getPackingSlips 10 calls a second (burst 10).",
	},
	'vendorDfShipping.getShippingLabel': {
		riskLevel: 'read',
		description:
			"Returns a shipping label for the `purchaseOrderNumber` that you specify. Restricted data (vendorDfShipping API): the answer has buyer personal data, so the app needs Amazon's restricted role; the plugin gets a Restricted Data Token for the call and never returns it. Amazon allows getShippingLabel 10 calls a second (burst 10).",
	},
	'vendorDfShipping.getShippingLabels': {
		riskLevel: 'read',
		description:
			'Returns a list of shipping labels created during the time frame that you specify. Use the `createdAfter` and `createdBefore` parameters to define the time frame. You must use both of these parameters. The date range to search must not be more than seven days. Query: shipFromPartyId, limit, createdAfter (required), createdBefore (required), sortOrder, nextToken. Amazon allows getShippingLabels 10 calls a second (burst 10).',
	},
	'vendorDfShipping.submitShipmentConfirmations': {
		riskLevel: 'destructive',
		description:
			'Submits shipment confirmations (carrier, tracking, items) for direct fulfillment orders and returns a transactionId. Body: shipmentConfirmations. Confirms the orders shipped: Amazon tells the buyers. Amazon allows submitShipmentConfirmations 10 calls a second (burst 10).',
	},
	'vendorDfShipping.submitShipmentStatusUpdates': {
		riskLevel: 'destructive',
		description:
			"Submits status updates for direct fulfillment shipments (for vendors who use their own carriers) and returns a transactionId. Body: shipmentStatusUpdates. Updates the shipments' delivery status shown to the buyers. Amazon allows submitShipmentStatusUpdates 10 calls a second (burst 10).",
	},
	'vendorDfShipping.submitShippingLabelRequest': {
		riskLevel: 'destructive',
		description:
			'Asks Amazon to create shipping labels for direct fulfillment purchase orders and returns a transactionId; vendorTransactionStatus.getTransaction reports the result. Body: shippingLabelRequests. Buys the shipping labels for the purchase orders. Amazon allows submitShippingLabelRequest 10 calls a second (burst 10).',
	},
	'vendorDfTransactions.getTransactionStatus': {
		riskLevel: 'read',
		description:
			'Returns the status of the transaction indicated by the specified transactionId. Amazon allows getTransactionStatus 10 calls a second (burst 10).',
	},
	'vendorInvoices.submitInvoices': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Submit new invoices to Amazon. Body: invoices. Bills Amazon for the vendor's goods: submitted invoices enter Amazon's payment run. Amazon allows submitInvoices 10 calls a second (burst 10).",
	},
	'vendorOrders.getPurchaseOrder': {
		riskLevel: 'read',
		description:
			'Returns a purchase order based on the `purchaseOrderNumber` value that you specify. Amazon allows getPurchaseOrder 10 calls a second (burst 10).',
	},
	'vendorOrders.getPurchaseOrders': {
		riskLevel: 'read',
		description:
			'Returns a list of purchase orders created or changed during the time frame that you specify. You define the time frame using the `createdAfter`, `createdBefore`, `changedAfter` and `changedBefore` parameters. The date range must not exceed 7 days and is available to pull data from the past 6 months. You can choose to get only the purchase order numbers by setting `includeDetails` to false. You can then use the `getPurchaseOrder` operation to receive details for a specific purchase order. Query: limit, createdAfter, createdBefore, sortOrder, nextToken, includeDetails, changedAfter, changedBefore, poItemState, isPOChanged, and more. Amazon allows getPurchaseOrders 10 calls a second (burst 10).',
	},
	'vendorOrders.getPurchaseOrdersStatus': {
		riskLevel: 'read',
		description:
			'Returns purchase order statuses based on the filters that you specify. Date range to search must not be more than 7 days. You can return a list of purchase order statuses using the available filters, or a single purchase order status by providing the purchase order number. Query: limit, sortOrder, nextToken, createdAfter, createdBefore, updatedAfter, updatedBefore, purchaseOrderNumber, purchaseOrderStatus, itemConfirmationStatus, and more. Amazon allows getPurchaseOrdersStatus 10 calls a second (burst 10).',
	},
	'vendorOrders.submitAcknowledgement': {
		riskLevel: 'destructive',
		description:
			'Submits acknowledgements for one or more purchase orders. Body: acknowledgements. Accepts or rejects the purchase orders and their quantities; Amazon plans on the accepted ones. Amazon allows submitAcknowledgement 10 calls a second (burst 10).',
	},
	'vendorShipments.getShipmentDetails': {
		riskLevel: 'read',
		description:
			'Returns the Details about Shipment, Carrier Details, status of the shipment, container details and other details related to shipment based on the filter parameters value that you specify. Query: limit, sortOrder, nextToken, createdAfter, createdBefore, shipmentConfirmedBefore, shipmentConfirmedAfter, packageLabelCreatedBefore, packageLabelCreatedAfter, shippedBefore, and more. Amazon allows getShipmentDetails 10 calls a second (burst 10).',
	},
	'vendorShipments.getShipmentLabels': {
		riskLevel: 'read',
		description:
			'Returns small parcel shipment labels based on the filters that you specify. Query: limit, sortOrder, nextToken, labelCreatedAfter, labelCreatedBefore, buyerReferenceNumber, vendorShipmentIdentifier, sellerWarehouseCode. Amazon allows getShipmentLabels 10 calls a second (burst 10).',
	},
	'vendorShipments.submitShipmentConfirmations': {
		riskLevel: 'destructive',
		description:
			'Submits shipment confirmations (advance shipment notices) for vendor purchase orders and returns a transactionId. Body: shipmentConfirmations. Sends Amazon the advance shipment notices it receives against. Amazon allows submitShipmentConfirmations 10 calls a second (burst 10).',
	},
	'vendorShipments.submitShipments': {
		riskLevel: 'destructive',
		description:
			'Submits shipment requests for vendor orders (with the carrier, containers and items) and returns a transactionId. Body: shipments. Sends Amazon the shipments to receive against. Amazon allows submitShipments 10 calls a second (burst 10).',
	},
	'vendorTransactionStatus.getTransaction': {
		riskLevel: 'read',
		description:
			'Returns the status of the transaction that you specify. Amazon allows getTransaction 10 calls a second (burst 20).',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof amazonsellingpartnerEndpointsNested
>;
