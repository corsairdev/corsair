// Generated with endpoints/operation-types.ts from Walmart's OpenAPI spec:
// one entry per operation in walmart-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { walmartSchemaEntry } from './openapi-schema';
import { createWalmartOperation as op } from './operations';

export const walmartEndpointsNested = {
	advertising: {
		checkEligibility: op('advertising.checkEligibility'),
		createCampaign: op('advertising.createCampaign'),
		deleteCampaign: op('advertising.deleteCampaign'),
		getBillingHistory: op('advertising.getBillingHistory'),
		getCampaign: op('advertising.getCampaign'),
		getCampaignPerformance: op('advertising.getCampaignPerformance'),
		getItemPerformance: op('advertising.getItemPerformance'),
		listIssueTypes: op('advertising.listIssueTypes'),
		listRecommendedItems: op('advertising.listRecommendedItems'),
		searchCampaignRecommendations: op(
			'advertising.searchCampaignRecommendations',
		),
		searchItemIssues: op('advertising.searchItemIssues'),
		stopCampaign: op('advertising.stopCampaign'),
		updateCampaign: op('advertising.updateCampaign'),
	},
	assortment: {
		countByCategory: op('assortment.countByCategory'),
		getTrends: op('assortment.getTrends'),
		listRecommendations: op('assortment.listRecommendations'),
		listVariants: op('assortment.listVariants'),
		rejectRecommendations: op('assortment.rejectRecommendations'),
	},
	auth: {
		getTokenDetails: op('auth.getTokenDetails'),
	},
	claims: {
		addInformation: op('claims.addInformation'),
		downloadDocuments: op('claims.downloadDocuments'),
		get: op('claims.get'),
		getHistory: op('claims.getHistory'),
		list: op('claims.list'),
		submit: op('claims.submit'),
	},
	disputes: {
		getStatus: op('disputes.getStatus'),
		submit: op('disputes.submit'),
	},
	feeds: {
		downloadFitmentErrors: op('feeds.downloadFitmentErrors'),
		get: op('feeds.get'),
		list: op('feeds.list'),
		submit: op('feeds.submit'),
	},
	insights: {
		countQualityIssues: op('insights.countQualityIssues'),
		countUnpublished: op('insights.countUnpublished'),
		downloadCancellationsReport: op('insights.downloadCancellationsReport'),
		downloadCarrierAccuracyReport: op('insights.downloadCarrierAccuracyReport'),
		downloadItemNotReceivedReport: op('insights.downloadItemNotReceivedReport'),
		downloadLateShipmentReport: op('insights.downloadLateShipmentReport'),
		downloadNegativeFeedbackReport: op(
			'insights.downloadNegativeFeedbackReport',
		),
		downloadOnTimeDeliveryReport: op('insights.downloadOnTimeDeliveryReport'),
		downloadOnTimeShipmentReport: op('insights.downloadOnTimeShipmentReport'),
		downloadRefundsReport: op('insights.downloadRefundsReport'),
		downloadReturnsReport: op('insights.downloadReturnsReport'),
		downloadSellerResponseReport: op('insights.downloadSellerResponseReport'),
		downloadShipFromAccuracyReport: op(
			'insights.downloadShipFromAccuracyReport',
		),
		downloadValidTrackingReport: op('insights.downloadValidTrackingReport'),
		getCancellations: op('insights.getCancellations'),
		getCarrierAccuracy: op('insights.getCarrierAccuracy'),
		getIncentives: op('insights.getIncentives'),
		getItemNotReceived: op('insights.getItemNotReceived'),
		getLateShipment: op('insights.getLateShipment'),
		getListingQuality: op('insights.getListingQuality'),
		getNegativeFeedback: op('insights.getNegativeFeedback'),
		getOnTimeDelivery: op('insights.getOnTimeDelivery'),
		getOnTimeShipment: op('insights.getOnTimeShipment'),
		getRefunds: op('insights.getRefunds'),
		getReturns: op('insights.getReturns'),
		getSellerResponse: op('insights.getSellerResponse'),
		getShipFromAccuracy: op('insights.getShipFromAccuracy'),
		getValidTracking: op('insights.getValidTracking'),
		listQualityIssues: op('insights.listQualityIssues'),
		listUnpublished: op('insights.listUnpublished'),
	},
	inventory: {
		get: op('inventory.get'),
		getNodes: op('inventory.getNodes'),
		listLegacyWfs: op('inventory.listLegacyWfs'),
		listNodes: op('inventory.listNodes'),
		listWfs: op('inventory.listWfs'),
		update: op('inventory.update'),
		updateNodes: op('inventory.updateNodes'),
	},
	items: {
		countByGroup: op('items.countByGroup'),
		countByStatus: op('items.countByStatus'),
		get: op('items.get'),
		getAssociations: op('items.getAssociations'),
		getGtinExemption: op('items.getGtinExemption'),
		getSpec: op('items.getSpec'),
		getTaxonomy: op('items.getTaxonomy'),
		list: op('items.list'),
		retire: op('items.retire'),
		searchCatalog: op('items.searchCatalog'),
		searchWalmart: op('items.searchWalmart'),
	},
	lagTime: {
		get: op('lagTime.get'),
		updateBulk: op('lagTime.updateBulk'),
	},
	multichannel: {
		cancelOrder: op('multichannel.cancelOrder'),
		cancelReturn: op('multichannel.cancelReturn'),
		createChannel: op('multichannel.createChannel'),
		createOrder: op('multichannel.createOrder'),
		createReturn: op('multichannel.createReturn'),
		getOrderStatus: op('multichannel.getOrderStatus'),
		getPromiseOptions: op('multichannel.getPromiseOptions'),
		getReturnStatus: op('multichannel.getReturnStatus'),
		listChannels: op('multichannel.listChannels'),
		updateChannel: op('multichannel.updateChannel'),
	},
	orders: {
		acknowledge: op('orders.acknowledge'),
		cancelLines: op('orders.cancelLines'),
		get: op('orders.get'),
		list: op('orders.list'),
		listReleased: op('orders.listReleased'),
		refundLines: op('orders.refundLines'),
		shipLines: op('orders.shipLines'),
	},
	payments: {
		downloadReconciliation: op('payments.downloadReconciliation'),
		downloadReconciliationV1: op('payments.downloadReconciliationV1'),
		downloadTaxForm: op('payments.downloadTaxForm'),
		getPerformance: op('payments.getPerformance'),
		getReconciliation: op('payments.getReconciliation'),
		getStatement: op('payments.getStatement'),
		listReconciliationDates: op('payments.listReconciliationDates'),
		listReconciliationDatesV1: op('payments.listReconciliationDatesV1'),
		listTaxForms: op('payments.listTaxForms'),
	},
	prices: {
		assignStrategy: op('prices.assignStrategy'),
		createStrategy: op('prices.createStrategy'),
		deleteStrategy: op('prices.deleteStrategy'),
		enrollIncentives: op('prices.enrollIncentives'),
		enrollReducedFees: op('prices.enrollReducedFees'),
		getInsights: op('prices.getInsights'),
		listIncentives: op('prices.listIncentives'),
		listStrategies: op('prices.listStrategies'),
		update: op('prices.update'),
		updateBulk: op('prices.updateBulk'),
		updateCapEnrollment: op('prices.updateCapEnrollment'),
		updateIncentives: op('prices.updateIncentives'),
		updateStrategy: op('prices.updateStrategy'),
	},
	promotions: {
		get: op('promotions.get'),
		update: op('promotions.update'),
	},
	recommendations: {
		getFulfillWithWfs: op('recommendations.getFulfillWithWfs'),
		getRestock: op('recommendations.getRestock'),
		getShipmentQuantities: op('recommendations.getShipmentQuantities'),
		getUnpublished: op('recommendations.getUnpublished'),
	},
	reports: {
		createSchedule: op('reports.createSchedule'),
		deleteSchedule: op('reports.deleteSchedule'),
		download: op('reports.download'),
		get: op('reports.get'),
		getSchedule: op('reports.getSchedule'),
		list: op('reports.list'),
		listSchedules: op('reports.listSchedules'),
		request: op('reports.request'),
		updateSchedule: op('reports.updateSchedule'),
	},
	returns: {
		issueRefund: op('returns.issueRefund'),
		list: op('returns.list'),
	},
	reviews: {
		listCategories: op('reviews.listCategories'),
		listItems: op('reviews.listItems'),
		updateItems: op('reviews.updateItems'),
	},
	richMedia: {
		listAssets: op('richMedia.listAssets'),
		update: op('richMedia.update'),
	},
	settings: {
		associateFulfillmentCenter: op('settings.associateFulfillmentCenter'),
		createAccount: op('settings.createAccount'),
		createFulfillmentCenter: op('settings.createFulfillmentCenter'),
		createShippingTemplate: op('settings.createShippingTemplate'),
		deleteShippingTemplate: op('settings.deleteShippingTemplate'),
		getAccount: op('settings.getAccount'),
		getActivationStatus: op('settings.getActivationStatus'),
		getCoverage: op('settings.getCoverage'),
		getPartnerConfigurations: op('settings.getPartnerConfigurations'),
		getShippingConfigurations: op('settings.getShippingConfigurations'),
		getShippingTemplate: op('settings.getShippingTemplate'),
		listCarrierMethods: op('settings.listCarrierMethods'),
		listFulfillmentCenters: op('settings.listFulfillmentCenters'),
		listProviders: op('settings.listProviders'),
		listShippingTemplates: op('settings.listShippingTemplates'),
		updateAccount: op('settings.updateAccount'),
		updateFulfillmentCenter: op('settings.updateFulfillmentCenter'),
		updateShippingTemplate: op('settings.updateShippingTemplate'),
	},
	shipping: {
		createLabel: op('shipping.createLabel'),
		createScanForm: op('shipping.createScanForm'),
		discardLabel: op('shipping.discardLabel'),
		getEstimate: op('shipping.getEstimate'),
		getLabel: op('shipping.getLabel'),
		getLabelByTracking: op('shipping.getLabelByTracking'),
		getScanForm: op('shipping.getScanForm'),
		getShipOnDate: op('shipping.getShipOnDate'),
		listCarriers: op('shipping.listCarriers'),
		listPackageTypes: op('shipping.listPackageTypes'),
	},
	simplifiedShipping: {
		create: op('simplifiedShipping.create'),
		get: op('simplifiedShipping.get'),
		migrateOffers: op('simplifiedShipping.migrateOffers'),
		update: op('simplifiedShipping.update'),
		updateCenter: op('simplifiedShipping.updateCenter'),
	},
	simulations: {
		createItem: op('simulations.createItem'),
		createOrder: op('simulations.createOrder'),
		createReturn: op('simulations.createReturn'),
		deliverOrder: op('simulations.deliverOrder'),
		getItem: op('simulations.getItem'),
		listItems: op('simulations.listItems'),
		updateItem: op('simulations.updateItem'),
		updateReturn: op('simulations.updateReturn'),
	},
	subscriptions: {
		create: op('subscriptions.create'),
		delete: op('subscriptions.delete'),
		list: op('subscriptions.list'),
		listEventTypes: op('subscriptions.listEventTypes'),
		test: op('subscriptions.test'),
		update: op('subscriptions.update'),
	},
	utilities: {
		getPlatformStatus: op('utilities.getPlatformStatus'),
		getTaxonomy: op('utilities.getTaxonomy'),
		listCategories: op('utilities.listCategories'),
		listDepartments: op('utilities.listDepartments'),
	},
	walmartPlus: {
		enroll: op('walmartPlus.enroll'),
	},
	wfs: {
		bookCarrier: op('wfs.bookCarrier'),
		cancelBooking: op('wfs.cancelBooking'),
		cancelLegacyQuote: op('wfs.cancelLegacyQuote'),
		cancelShipment: op('wfs.cancelShipment'),
		confirmLegacyQuote: op('wfs.confirmLegacyQuote'),
		createLegacyQuotes: op('wfs.createLegacyQuotes'),
		createQuote: op('wfs.createQuote'),
		createShipment: op('wfs.createShipment'),
		createShipmentLabel: op('wfs.createShipmentLabel'),
		downloadBillOfLading: op('wfs.downloadBillOfLading'),
		downloadInventoryHealth: op('wfs.downloadInventoryHealth'),
		downloadLabel: op('wfs.downloadLabel'),
		downloadReconciliation: op('wfs.downloadReconciliation'),
		generateLabel: op('wfs.generateLabel'),
		getBooking: op('wfs.getBooking'),
		getInventoryLog: op('wfs.getInventoryLog'),
		getLegacyLabel: op('wfs.getLegacyLabel'),
		getLegacyQuote: op('wfs.getLegacyQuote'),
		getPickupSchedule: op('wfs.getPickupSchedule'),
		getQuotes: op('wfs.getQuotes'),
		getTracking: op('wfs.getTracking'),
		listShipmentErrors: op('wfs.listShipmentErrors'),
		listShipmentItems: op('wfs.listShipmentItems'),
		listShipments: op('wfs.listShipments'),
		previewInbound: op('wfs.previewInbound'),
		printLegacyLabel: op('wfs.printLegacyLabel'),
		searchHazmatItems: op('wfs.searchHazmatItems'),
		updatePickup: op('wfs.updatePickup'),
		updateQuantity: op('wfs.updateQuantity'),
		updateTracking: op('wfs.updateTracking'),
	},
} as const;

export const walmartEndpointSchemas = {
	'advertising.checkEligibility': walmartSchemaEntry(
		'advertising.checkEligibility',
	),
	'advertising.createCampaign': walmartSchemaEntry(
		'advertising.createCampaign',
	),
	'advertising.deleteCampaign': walmartSchemaEntry(
		'advertising.deleteCampaign',
	),
	'advertising.getBillingHistory': walmartSchemaEntry(
		'advertising.getBillingHistory',
	),
	'advertising.getCampaign': walmartSchemaEntry('advertising.getCampaign'),
	'advertising.getCampaignPerformance': walmartSchemaEntry(
		'advertising.getCampaignPerformance',
	),
	'advertising.getItemPerformance': walmartSchemaEntry(
		'advertising.getItemPerformance',
	),
	'advertising.listIssueTypes': walmartSchemaEntry(
		'advertising.listIssueTypes',
	),
	'advertising.listRecommendedItems': walmartSchemaEntry(
		'advertising.listRecommendedItems',
	),
	'advertising.searchCampaignRecommendations': walmartSchemaEntry(
		'advertising.searchCampaignRecommendations',
	),
	'advertising.searchItemIssues': walmartSchemaEntry(
		'advertising.searchItemIssues',
	),
	'advertising.stopCampaign': walmartSchemaEntry('advertising.stopCampaign'),
	'advertising.updateCampaign': walmartSchemaEntry(
		'advertising.updateCampaign',
	),
	'assortment.countByCategory': walmartSchemaEntry(
		'assortment.countByCategory',
	),
	'assortment.getTrends': walmartSchemaEntry('assortment.getTrends'),
	'assortment.listRecommendations': walmartSchemaEntry(
		'assortment.listRecommendations',
	),
	'assortment.listVariants': walmartSchemaEntry('assortment.listVariants'),
	'assortment.rejectRecommendations': walmartSchemaEntry(
		'assortment.rejectRecommendations',
	),
	'auth.getTokenDetails': walmartSchemaEntry('auth.getTokenDetails'),
	'claims.addInformation': walmartSchemaEntry('claims.addInformation'),
	'claims.downloadDocuments': walmartSchemaEntry('claims.downloadDocuments'),
	'claims.get': walmartSchemaEntry('claims.get'),
	'claims.getHistory': walmartSchemaEntry('claims.getHistory'),
	'claims.list': walmartSchemaEntry('claims.list'),
	'claims.submit': walmartSchemaEntry('claims.submit'),
	'disputes.getStatus': walmartSchemaEntry('disputes.getStatus'),
	'disputes.submit': walmartSchemaEntry('disputes.submit'),
	'feeds.downloadFitmentErrors': walmartSchemaEntry(
		'feeds.downloadFitmentErrors',
	),
	'feeds.get': walmartSchemaEntry('feeds.get'),
	'feeds.list': walmartSchemaEntry('feeds.list'),
	'feeds.submit': walmartSchemaEntry('feeds.submit'),
	'insights.countQualityIssues': walmartSchemaEntry(
		'insights.countQualityIssues',
	),
	'insights.countUnpublished': walmartSchemaEntry('insights.countUnpublished'),
	'insights.downloadCancellationsReport': walmartSchemaEntry(
		'insights.downloadCancellationsReport',
	),
	'insights.downloadCarrierAccuracyReport': walmartSchemaEntry(
		'insights.downloadCarrierAccuracyReport',
	),
	'insights.downloadItemNotReceivedReport': walmartSchemaEntry(
		'insights.downloadItemNotReceivedReport',
	),
	'insights.downloadLateShipmentReport': walmartSchemaEntry(
		'insights.downloadLateShipmentReport',
	),
	'insights.downloadNegativeFeedbackReport': walmartSchemaEntry(
		'insights.downloadNegativeFeedbackReport',
	),
	'insights.downloadOnTimeDeliveryReport': walmartSchemaEntry(
		'insights.downloadOnTimeDeliveryReport',
	),
	'insights.downloadOnTimeShipmentReport': walmartSchemaEntry(
		'insights.downloadOnTimeShipmentReport',
	),
	'insights.downloadRefundsReport': walmartSchemaEntry(
		'insights.downloadRefundsReport',
	),
	'insights.downloadReturnsReport': walmartSchemaEntry(
		'insights.downloadReturnsReport',
	),
	'insights.downloadSellerResponseReport': walmartSchemaEntry(
		'insights.downloadSellerResponseReport',
	),
	'insights.downloadShipFromAccuracyReport': walmartSchemaEntry(
		'insights.downloadShipFromAccuracyReport',
	),
	'insights.downloadValidTrackingReport': walmartSchemaEntry(
		'insights.downloadValidTrackingReport',
	),
	'insights.getCancellations': walmartSchemaEntry('insights.getCancellations'),
	'insights.getCarrierAccuracy': walmartSchemaEntry(
		'insights.getCarrierAccuracy',
	),
	'insights.getIncentives': walmartSchemaEntry('insights.getIncentives'),
	'insights.getItemNotReceived': walmartSchemaEntry(
		'insights.getItemNotReceived',
	),
	'insights.getLateShipment': walmartSchemaEntry('insights.getLateShipment'),
	'insights.getListingQuality': walmartSchemaEntry(
		'insights.getListingQuality',
	),
	'insights.getNegativeFeedback': walmartSchemaEntry(
		'insights.getNegativeFeedback',
	),
	'insights.getOnTimeDelivery': walmartSchemaEntry(
		'insights.getOnTimeDelivery',
	),
	'insights.getOnTimeShipment': walmartSchemaEntry(
		'insights.getOnTimeShipment',
	),
	'insights.getRefunds': walmartSchemaEntry('insights.getRefunds'),
	'insights.getReturns': walmartSchemaEntry('insights.getReturns'),
	'insights.getSellerResponse': walmartSchemaEntry(
		'insights.getSellerResponse',
	),
	'insights.getShipFromAccuracy': walmartSchemaEntry(
		'insights.getShipFromAccuracy',
	),
	'insights.getValidTracking': walmartSchemaEntry('insights.getValidTracking'),
	'insights.listQualityIssues': walmartSchemaEntry(
		'insights.listQualityIssues',
	),
	'insights.listUnpublished': walmartSchemaEntry('insights.listUnpublished'),
	'inventory.get': walmartSchemaEntry('inventory.get'),
	'inventory.getNodes': walmartSchemaEntry('inventory.getNodes'),
	'inventory.listLegacyWfs': walmartSchemaEntry('inventory.listLegacyWfs'),
	'inventory.listNodes': walmartSchemaEntry('inventory.listNodes'),
	'inventory.listWfs': walmartSchemaEntry('inventory.listWfs'),
	'inventory.update': walmartSchemaEntry('inventory.update'),
	'inventory.updateNodes': walmartSchemaEntry('inventory.updateNodes'),
	'items.countByGroup': walmartSchemaEntry('items.countByGroup'),
	'items.countByStatus': walmartSchemaEntry('items.countByStatus'),
	'items.get': walmartSchemaEntry('items.get'),
	'items.getAssociations': walmartSchemaEntry('items.getAssociations'),
	'items.getGtinExemption': walmartSchemaEntry('items.getGtinExemption'),
	'items.getSpec': walmartSchemaEntry('items.getSpec'),
	'items.getTaxonomy': walmartSchemaEntry('items.getTaxonomy'),
	'items.list': walmartSchemaEntry('items.list'),
	'items.retire': walmartSchemaEntry('items.retire'),
	'items.searchCatalog': walmartSchemaEntry('items.searchCatalog'),
	'items.searchWalmart': walmartSchemaEntry('items.searchWalmart'),
	'lagTime.get': walmartSchemaEntry('lagTime.get'),
	'lagTime.updateBulk': walmartSchemaEntry('lagTime.updateBulk'),
	'multichannel.cancelOrder': walmartSchemaEntry('multichannel.cancelOrder'),
	'multichannel.cancelReturn': walmartSchemaEntry('multichannel.cancelReturn'),
	'multichannel.createChannel': walmartSchemaEntry(
		'multichannel.createChannel',
	),
	'multichannel.createOrder': walmartSchemaEntry('multichannel.createOrder'),
	'multichannel.createReturn': walmartSchemaEntry('multichannel.createReturn'),
	'multichannel.getOrderStatus': walmartSchemaEntry(
		'multichannel.getOrderStatus',
	),
	'multichannel.getPromiseOptions': walmartSchemaEntry(
		'multichannel.getPromiseOptions',
	),
	'multichannel.getReturnStatus': walmartSchemaEntry(
		'multichannel.getReturnStatus',
	),
	'multichannel.listChannels': walmartSchemaEntry('multichannel.listChannels'),
	'multichannel.updateChannel': walmartSchemaEntry(
		'multichannel.updateChannel',
	),
	'orders.acknowledge': walmartSchemaEntry('orders.acknowledge'),
	'orders.cancelLines': walmartSchemaEntry('orders.cancelLines'),
	'orders.get': walmartSchemaEntry('orders.get'),
	'orders.list': walmartSchemaEntry('orders.list'),
	'orders.listReleased': walmartSchemaEntry('orders.listReleased'),
	'orders.refundLines': walmartSchemaEntry('orders.refundLines'),
	'orders.shipLines': walmartSchemaEntry('orders.shipLines'),
	'payments.downloadReconciliation': walmartSchemaEntry(
		'payments.downloadReconciliation',
	),
	'payments.downloadReconciliationV1': walmartSchemaEntry(
		'payments.downloadReconciliationV1',
	),
	'payments.downloadTaxForm': walmartSchemaEntry('payments.downloadTaxForm'),
	'payments.getPerformance': walmartSchemaEntry('payments.getPerformance'),
	'payments.getReconciliation': walmartSchemaEntry(
		'payments.getReconciliation',
	),
	'payments.getStatement': walmartSchemaEntry('payments.getStatement'),
	'payments.listReconciliationDates': walmartSchemaEntry(
		'payments.listReconciliationDates',
	),
	'payments.listReconciliationDatesV1': walmartSchemaEntry(
		'payments.listReconciliationDatesV1',
	),
	'payments.listTaxForms': walmartSchemaEntry('payments.listTaxForms'),
	'prices.assignStrategy': walmartSchemaEntry('prices.assignStrategy'),
	'prices.createStrategy': walmartSchemaEntry('prices.createStrategy'),
	'prices.deleteStrategy': walmartSchemaEntry('prices.deleteStrategy'),
	'prices.enrollIncentives': walmartSchemaEntry('prices.enrollIncentives'),
	'prices.enrollReducedFees': walmartSchemaEntry('prices.enrollReducedFees'),
	'prices.getInsights': walmartSchemaEntry('prices.getInsights'),
	'prices.listIncentives': walmartSchemaEntry('prices.listIncentives'),
	'prices.listStrategies': walmartSchemaEntry('prices.listStrategies'),
	'prices.update': walmartSchemaEntry('prices.update'),
	'prices.updateBulk': walmartSchemaEntry('prices.updateBulk'),
	'prices.updateCapEnrollment': walmartSchemaEntry(
		'prices.updateCapEnrollment',
	),
	'prices.updateIncentives': walmartSchemaEntry('prices.updateIncentives'),
	'prices.updateStrategy': walmartSchemaEntry('prices.updateStrategy'),
	'promotions.get': walmartSchemaEntry('promotions.get'),
	'promotions.update': walmartSchemaEntry('promotions.update'),
	'recommendations.getFulfillWithWfs': walmartSchemaEntry(
		'recommendations.getFulfillWithWfs',
	),
	'recommendations.getRestock': walmartSchemaEntry(
		'recommendations.getRestock',
	),
	'recommendations.getShipmentQuantities': walmartSchemaEntry(
		'recommendations.getShipmentQuantities',
	),
	'recommendations.getUnpublished': walmartSchemaEntry(
		'recommendations.getUnpublished',
	),
	'reports.createSchedule': walmartSchemaEntry('reports.createSchedule'),
	'reports.deleteSchedule': walmartSchemaEntry('reports.deleteSchedule'),
	'reports.download': walmartSchemaEntry('reports.download'),
	'reports.get': walmartSchemaEntry('reports.get'),
	'reports.getSchedule': walmartSchemaEntry('reports.getSchedule'),
	'reports.list': walmartSchemaEntry('reports.list'),
	'reports.listSchedules': walmartSchemaEntry('reports.listSchedules'),
	'reports.request': walmartSchemaEntry('reports.request'),
	'reports.updateSchedule': walmartSchemaEntry('reports.updateSchedule'),
	'returns.issueRefund': walmartSchemaEntry('returns.issueRefund'),
	'returns.list': walmartSchemaEntry('returns.list'),
	'reviews.listCategories': walmartSchemaEntry('reviews.listCategories'),
	'reviews.listItems': walmartSchemaEntry('reviews.listItems'),
	'reviews.updateItems': walmartSchemaEntry('reviews.updateItems'),
	'richMedia.listAssets': walmartSchemaEntry('richMedia.listAssets'),
	'richMedia.update': walmartSchemaEntry('richMedia.update'),
	'settings.associateFulfillmentCenter': walmartSchemaEntry(
		'settings.associateFulfillmentCenter',
	),
	'settings.createAccount': walmartSchemaEntry('settings.createAccount'),
	'settings.createFulfillmentCenter': walmartSchemaEntry(
		'settings.createFulfillmentCenter',
	),
	'settings.createShippingTemplate': walmartSchemaEntry(
		'settings.createShippingTemplate',
	),
	'settings.deleteShippingTemplate': walmartSchemaEntry(
		'settings.deleteShippingTemplate',
	),
	'settings.getAccount': walmartSchemaEntry('settings.getAccount'),
	'settings.getActivationStatus': walmartSchemaEntry(
		'settings.getActivationStatus',
	),
	'settings.getCoverage': walmartSchemaEntry('settings.getCoverage'),
	'settings.getPartnerConfigurations': walmartSchemaEntry(
		'settings.getPartnerConfigurations',
	),
	'settings.getShippingConfigurations': walmartSchemaEntry(
		'settings.getShippingConfigurations',
	),
	'settings.getShippingTemplate': walmartSchemaEntry(
		'settings.getShippingTemplate',
	),
	'settings.listCarrierMethods': walmartSchemaEntry(
		'settings.listCarrierMethods',
	),
	'settings.listFulfillmentCenters': walmartSchemaEntry(
		'settings.listFulfillmentCenters',
	),
	'settings.listProviders': walmartSchemaEntry('settings.listProviders'),
	'settings.listShippingTemplates': walmartSchemaEntry(
		'settings.listShippingTemplates',
	),
	'settings.updateAccount': walmartSchemaEntry('settings.updateAccount'),
	'settings.updateFulfillmentCenter': walmartSchemaEntry(
		'settings.updateFulfillmentCenter',
	),
	'settings.updateShippingTemplate': walmartSchemaEntry(
		'settings.updateShippingTemplate',
	),
	'shipping.createLabel': walmartSchemaEntry('shipping.createLabel'),
	'shipping.createScanForm': walmartSchemaEntry('shipping.createScanForm'),
	'shipping.discardLabel': walmartSchemaEntry('shipping.discardLabel'),
	'shipping.getEstimate': walmartSchemaEntry('shipping.getEstimate'),
	'shipping.getLabel': walmartSchemaEntry('shipping.getLabel'),
	'shipping.getLabelByTracking': walmartSchemaEntry(
		'shipping.getLabelByTracking',
	),
	'shipping.getScanForm': walmartSchemaEntry('shipping.getScanForm'),
	'shipping.getShipOnDate': walmartSchemaEntry('shipping.getShipOnDate'),
	'shipping.listCarriers': walmartSchemaEntry('shipping.listCarriers'),
	'shipping.listPackageTypes': walmartSchemaEntry('shipping.listPackageTypes'),
	'simplifiedShipping.create': walmartSchemaEntry('simplifiedShipping.create'),
	'simplifiedShipping.get': walmartSchemaEntry('simplifiedShipping.get'),
	'simplifiedShipping.migrateOffers': walmartSchemaEntry(
		'simplifiedShipping.migrateOffers',
	),
	'simplifiedShipping.update': walmartSchemaEntry('simplifiedShipping.update'),
	'simplifiedShipping.updateCenter': walmartSchemaEntry(
		'simplifiedShipping.updateCenter',
	),
	'simulations.createItem': walmartSchemaEntry('simulations.createItem'),
	'simulations.createOrder': walmartSchemaEntry('simulations.createOrder'),
	'simulations.createReturn': walmartSchemaEntry('simulations.createReturn'),
	'simulations.deliverOrder': walmartSchemaEntry('simulations.deliverOrder'),
	'simulations.getItem': walmartSchemaEntry('simulations.getItem'),
	'simulations.listItems': walmartSchemaEntry('simulations.listItems'),
	'simulations.updateItem': walmartSchemaEntry('simulations.updateItem'),
	'simulations.updateReturn': walmartSchemaEntry('simulations.updateReturn'),
	'subscriptions.create': walmartSchemaEntry('subscriptions.create'),
	'subscriptions.delete': walmartSchemaEntry('subscriptions.delete'),
	'subscriptions.list': walmartSchemaEntry('subscriptions.list'),
	'subscriptions.listEventTypes': walmartSchemaEntry(
		'subscriptions.listEventTypes',
	),
	'subscriptions.test': walmartSchemaEntry('subscriptions.test'),
	'subscriptions.update': walmartSchemaEntry('subscriptions.update'),
	'utilities.getPlatformStatus': walmartSchemaEntry(
		'utilities.getPlatformStatus',
	),
	'utilities.getTaxonomy': walmartSchemaEntry('utilities.getTaxonomy'),
	'utilities.listCategories': walmartSchemaEntry('utilities.listCategories'),
	'utilities.listDepartments': walmartSchemaEntry('utilities.listDepartments'),
	'walmartPlus.enroll': walmartSchemaEntry('walmartPlus.enroll'),
	'wfs.bookCarrier': walmartSchemaEntry('wfs.bookCarrier'),
	'wfs.cancelBooking': walmartSchemaEntry('wfs.cancelBooking'),
	'wfs.cancelLegacyQuote': walmartSchemaEntry('wfs.cancelLegacyQuote'),
	'wfs.cancelShipment': walmartSchemaEntry('wfs.cancelShipment'),
	'wfs.confirmLegacyQuote': walmartSchemaEntry('wfs.confirmLegacyQuote'),
	'wfs.createLegacyQuotes': walmartSchemaEntry('wfs.createLegacyQuotes'),
	'wfs.createQuote': walmartSchemaEntry('wfs.createQuote'),
	'wfs.createShipment': walmartSchemaEntry('wfs.createShipment'),
	'wfs.createShipmentLabel': walmartSchemaEntry('wfs.createShipmentLabel'),
	'wfs.downloadBillOfLading': walmartSchemaEntry('wfs.downloadBillOfLading'),
	'wfs.downloadInventoryHealth': walmartSchemaEntry(
		'wfs.downloadInventoryHealth',
	),
	'wfs.downloadLabel': walmartSchemaEntry('wfs.downloadLabel'),
	'wfs.downloadReconciliation': walmartSchemaEntry(
		'wfs.downloadReconciliation',
	),
	'wfs.generateLabel': walmartSchemaEntry('wfs.generateLabel'),
	'wfs.getBooking': walmartSchemaEntry('wfs.getBooking'),
	'wfs.getInventoryLog': walmartSchemaEntry('wfs.getInventoryLog'),
	'wfs.getLegacyLabel': walmartSchemaEntry('wfs.getLegacyLabel'),
	'wfs.getLegacyQuote': walmartSchemaEntry('wfs.getLegacyQuote'),
	'wfs.getPickupSchedule': walmartSchemaEntry('wfs.getPickupSchedule'),
	'wfs.getQuotes': walmartSchemaEntry('wfs.getQuotes'),
	'wfs.getTracking': walmartSchemaEntry('wfs.getTracking'),
	'wfs.listShipmentErrors': walmartSchemaEntry('wfs.listShipmentErrors'),
	'wfs.listShipmentItems': walmartSchemaEntry('wfs.listShipmentItems'),
	'wfs.listShipments': walmartSchemaEntry('wfs.listShipments'),
	'wfs.previewInbound': walmartSchemaEntry('wfs.previewInbound'),
	'wfs.printLegacyLabel': walmartSchemaEntry('wfs.printLegacyLabel'),
	'wfs.searchHazmatItems': walmartSchemaEntry('wfs.searchHazmatItems'),
	'wfs.updatePickup': walmartSchemaEntry('wfs.updatePickup'),
	'wfs.updateQuantity': walmartSchemaEntry('wfs.updateQuantity'),
	'wfs.updateTracking': walmartSchemaEntry('wfs.updateTracking'),
} satisfies RequiredPluginEndpointSchemas<typeof walmartEndpointsNested>;

export const walmartEndpointMeta = {
	'advertising.checkEligibility': {
		riskLevel: 'read',
		description:
			'Check whether an item from your catalog meets the required conditions for Search Engine Marketing ads.',
	},
	'advertising.createCampaign': {
		riskLevel: 'destructive',
		description:
			'Create a new campaign by providing the required details in the request.',
	},
	'advertising.deleteCampaign': {
		riskLevel: 'destructive',
		description: 'Permanently remove an existing campaign from the system.',
	},
	'advertising.getBillingHistory': {
		riskLevel: 'read',
		description: 'Fetch your billing history.',
	},
	'advertising.getCampaign': {
		riskLevel: 'read',
		description: 'Retrieve detailed information about a specific campaign.',
	},
	'advertising.getCampaignPerformance': {
		riskLevel: 'read',
		description:
			'Fetch comprehensive performance metrics for all campaigns, allowing you to analyze key performance indicators based on specified filtering and sorting criteria.',
	},
	'advertising.getItemPerformance': {
		riskLevel: 'read',
		description:
			'Fetch comprehensive performance metrics for all the items in a specific campaign, allowing you to analyze key performance indicators based on specified filtering and sorting criteria.',
	},
	'advertising.listIssueTypes': {
		riskLevel: 'read',
		description:
			'Returns the complete, authoritative metadata for all SEM eligibility issue types (~61 issue types, ~5KB).',
	},
	'advertising.listRecommendedItems': {
		riskLevel: 'read',
		description: 'Fetch a list of top recommended items from your catalog.',
	},
	'advertising.searchCampaignRecommendations': {
		riskLevel: 'read',
		description:
			'Search for campaign-level recommendations to improve SEM campaign performance.',
	},
	'advertising.searchItemIssues': {
		riskLevel: 'read',
		description:
			'Search for item-level diagnostic issues that block or limit items from being used in Search Engine Marketing (SEM).',
	},
	'advertising.stopCampaign': {
		riskLevel: 'write',
		description: 'Stop an active campaign.',
	},
	'advertising.updateCampaign': {
		riskLevel: 'destructive',
		description:
			"Modify an existing campaign's details and manage its associated items.",
	},
	'assortment.countByCategory': {
		riskLevel: 'read',
		description:
			'You can get the list of brands or categories associated with the items recommendations that are recommended for you.',
	},
	'assortment.getTrends': {
		riskLevel: 'read',
		description:
			'You can fetch the monthly and weekly trends for both demand and price, for the assortment recommendations that are recommended for you.',
	},
	'assortment.listRecommendations': {
		riskLevel: 'read',
		description:
			'You can fetch the list of recommendations that are recommended for you.',
	},
	'assortment.listVariants': {
		riskLevel: 'read',
		description:
			'You can fetch variant items corresponding to a recommended primary variant item.',
	},
	'assortment.rejectRecommendations': {
		riskLevel: 'destructive',
		description:
			'You can reject a list of recommendations that are recommended for you.',
	},
	'auth.getTokenDetails': {
		riskLevel: 'read',
		description:
			'Returns OAuth token metadata and scopes granted by the seller to your application.',
	},
	'claims.addInformation': {
		riskLevel: 'destructive',
		description:
			'Adds documents or notes to an existing claim when Walmart requests more details.',
	},
	'claims.downloadDocuments': {
		riskLevel: 'read',
		description:
			'Returns a ZIP file containing one or more uploaded claim documents.',
	},
	'claims.get': {
		riskLevel: 'read',
		description: 'Retrieves detailed information for a single claim.',
	},
	'claims.getHistory': {
		riskLevel: 'read',
		description:
			'Returns a chronological log of status changes, notes, and uploaded documents.',
	},
	'claims.list': {
		riskLevel: 'read',
		description: 'Returns a paginated list of claims, with optional filters.',
	},
	'claims.submit': {
		riskLevel: 'destructive',
		description: 'Creates a shipment-protection claim.',
	},
	'disputes.getStatus': {
		riskLevel: 'read',
		description: 'Retrieve the duplicate dispute status for up to 100 items.',
	},
	'disputes.submit': {
		riskLevel: 'destructive',
		description: 'Submit duplicate-listing disputes for up to 100 items.',
	},
	'feeds.downloadFitmentErrors': {
		riskLevel: 'read',
		description: 'Download a fitment feed’s processing error report as a file.',
	},
	'feeds.get': {
		riskLevel: 'read',
		description:
			'Check a bulk feed’s status and optionally retrieve submission results for its items.',
	},
	'feeds.list': {
		riskLevel: 'read',
		description: 'List bulk feed submissions with status and time filters.',
	},
	'feeds.submit': {
		riskLevel: 'destructive',
		description:
			'Submit a catalog, price or inventory feed file. The selected feed type determines which records the queued job changes.',
	},
	'insights.countQualityIssues': {
		riskLevel: 'read',
		description:
			'Get a list of all item categories that have items with listing quality issues or brands for a seller.',
	},
	'insights.countUnpublished': {
		riskLevel: 'read',
		description: 'Get Count for Unpubished Item.',
	},
	'insights.downloadCancellationsReport': {
		riskLevel: 'read',
		description:
			'Returns the report of all the orders impacting Cancellations metrics.',
	},
	'insights.downloadCarrierAccuracyReport': {
		riskLevel: 'read',
		description:
			'Returns the report of all the orders impacting Simplified Shipping Settings Metrics.',
	},
	'insights.downloadItemNotReceivedReport': {
		riskLevel: 'read',
		description:
			'Retrieves a Microsoft Excel (.xlsx) report of all orders contributing to item not received metrics.',
	},
	'insights.downloadLateShipmentReport': {
		riskLevel: 'read',
		description:
			'Get a Microsoft Excel (.xlsx) report of all orders contributing to late shipment metrics.',
	},
	'insights.downloadNegativeFeedbackReport': {
		riskLevel: 'read',
		description:
			'Retrieves a Microsoft Excel (.xlsx) report of all orders contributing to negative feedback metrics.',
	},
	'insights.downloadOnTimeDeliveryReport': {
		riskLevel: 'read',
		description:
			'Returns the report of all the orders impacting On-Time Delivery metrics.',
	},
	'insights.downloadOnTimeShipmentReport': {
		riskLevel: 'read',
		description:
			'Returns the report of all the orders impacting Simplified Shipping Settings Metrics.',
	},
	'insights.downloadRefundsReport': {
		riskLevel: 'read',
		description:
			'Returns the report of all the orders impacting Refunds metrics.',
	},
	'insights.downloadReturnsReport': {
		riskLevel: 'read',
		description:
			'Retrieves a Microsoft Excel (.xlsx) report of all orders contributing to returns metrics.',
	},
	'insights.downloadSellerResponseReport': {
		riskLevel: 'read',
		description:
			'Returns the report of all the orders impacting Seller Response Rate metrics.',
	},
	'insights.downloadShipFromAccuracyReport': {
		riskLevel: 'read',
		description:
			'Returns the report of all the orders impacting Simplified Shipping Settings Metrics - Ship-from location accuracy.',
	},
	'insights.downloadValidTrackingReport': {
		riskLevel: 'read',
		description:
			'Returns the report of all the orders impacting Valid Tracking Rate metrics.',
	},
	'insights.getCancellations': {
		riskLevel: 'read',
		description:
			'Returns cancellations metrics, like percentage of orders canceled.',
	},
	'insights.getCarrierAccuracy': {
		riskLevel: 'read',
		description:
			'Returns Carrier Method Accuracy from Simplified Shipping Settings Metrics.',
	},
	'insights.getIncentives': {
		riskLevel: 'read',
		description:
			'Call this endpoint to retrieve your Pro Seller tier and rewards status based on your account’s current standing in Walmart’s Pro Seller program.',
	},
	'insights.getItemNotReceived': {
		riskLevel: 'read',
		description:
			'Item Not Received Metrics , for orders which have Item Not Received.',
	},
	'insights.getLateShipment': {
		riskLevel: 'read',
		description:
			'This endpoint summarizes the late shipment metrics for orders that have been shipped after the expected date.',
	},
	'insights.getListingQuality': {
		riskLevel: 'read',
		description:
			"Get the total Listing Quality Score for a seller's entire item catalog.",
	},
	'insights.getNegativeFeedback': {
		riskLevel: 'read',
		description:
			'Returns the negative feedback performance summary for the past N days (defaults to 60).',
	},
	'insights.getOnTimeDelivery': {
		riskLevel: 'read',
		description:
			'Returns On-Time Delivery metrics, like orders shipped on expected delivery time, not shipped on edt.',
	},
	'insights.getOnTimeShipment': {
		riskLevel: 'read',
		description:
			'Returns On-time Shipment rates from Simplified Shipping Settings Metrics.',
	},
	'insights.getRefunds': {
		riskLevel: 'read',
		description: 'Returns refunds metrics, for orders which were returned.',
	},
	'insights.getReturns': {
		riskLevel: 'read',
		description:
			"Returns the seller's returns performance summary for the past N days (defaults to 60 days).",
	},
	'insights.getSellerResponse': {
		riskLevel: 'read',
		description:
			'Returns Seller Response Rate metrics,like percentage of customer inquiries responded to within 48 hours of receipt.',
	},
	'insights.getShipFromAccuracy': {
		riskLevel: 'read',
		description:
			'Returns Ship-from location accuracies from Simplified Shipping Settings Metrics.',
	},
	'insights.getValidTracking': {
		riskLevel: 'read',
		description:
			'Returns Valid Tracking Rate metrics,like percent of orders with valid tracking information provided.',
	},
	'insights.listQualityIssues': {
		riskLevel: 'read',
		description:
			"Get each item's listing quality details including: item quality score, offer score, content score and issues, and item performance.",
	},
	'insights.listUnpublished': {
		riskLevel: 'read',
		description: 'Get Unpublished Items.',
	},
	'inventory.get': {
		riskLevel: 'read',
		description:
			'Read inventory for one SKU and its specified or default ship node.',
	},
	'inventory.getNodes': {
		riskLevel: 'read',
		description:
			'Retrieve inventory balances by ship node for the requested SKU.',
	},
	'inventory.listLegacyWfs': {
		riskLevel: 'read',
		description: 'Returns Available-to-Sell quantities for your WFS items.',
	},
	'inventory.listNodes': {
		riskLevel: 'read',
		description: 'List seller inventory balances across SKUs and ship nodes.',
	},
	'inventory.listWfs': {
		riskLevel: 'read',
		description:
			'List stock data for items managed by Walmart Fulfillment Services.',
	},
	'inventory.update': {
		riskLevel: 'write',
		description:
			'Set available inventory for a SKU at the specified or default ship node.',
	},
	'inventory.updateNodes': {
		riskLevel: 'write',
		description:
			'Set inventory quantities for the specified SKU across selected ship nodes.',
	},
	'items.countByGroup': {
		riskLevel: 'read',
		description:
			'This API retrieves the total number of items based on variant group information.',
	},
	'items.countByStatus': {
		riskLevel: 'read',
		description:
			'Count seller catalog records grouped or filtered by lifecycle and publishing status.',
	},
	'items.get': {
		riskLevel: 'read',
		description:
			'Get one Marketplace catalog item using a SKU or another supported product identifier.',
	},
	'items.getAssociations': {
		riskLevel: 'read',
		description:
			'The get item associations API allows you to retrieve the Shipping Templates and Fulfillment Centers associated with your item SKUs.',
	},
	'items.getGtinExemption': {
		riskLevel: 'read',
		description:
			'Sellers can query the details and status of their GTIN exemption submissions using various filter criteria.',
	},
	'items.getSpec': {
		riskLevel: 'read',
		description:
			'Retrieve the item setup schema for a feed type, product types and schema version.',
	},
	'items.getTaxonomy': {
		riskLevel: 'read',
		description:
			'Read the catalog taxonomy and available product types for the selected feed definition.',
	},
	'items.list': {
		riskLevel: 'read',
		description:
			'List the seller catalog and filter items by SKU, GTIN, or listing status.',
	},
	'items.retire': {
		riskLevel: 'destructive',
		description:
			'Retire a Marketplace item by SKU, removing the offer from sale.',
	},
	'items.searchCatalog': {
		riskLevel: 'read',
		description:
			'Search the merchant catalog by keyword or structured catalog filters.',
	},
	'items.searchWalmart': {
		riskLevel: 'read',
		description:
			'Look up matching items in the public Walmart catalog using supported search terms.',
	},
	'lagTime.get': {
		riskLevel: 'read',
		description:
			'This API allows the retrieval of Lag Time for an item with a given SKU.',
	},
	'lagTime.updateBulk': {
		riskLevel: 'destructive',
		description:
			'Update fulfillment lag time for multiple items in a single feed.',
	},
	'multichannel.cancelOrder': {
		riskLevel: 'destructive',
		description:
			'Cancels a customer fulfillment order that was created through Walmart Multichannel Solutions (MCS).',
	},
	'multichannel.cancelReturn': {
		riskLevel: 'destructive',
		description:
			'Cancels a customer return order created through Walmart Multichannel Solutions (MCS).',
	},
	'multichannel.createChannel': {
		riskLevel: 'write',
		description:
			'Set up a new sales channel for Walmart Multichannel Solutions (MCS).',
	},
	'multichannel.createOrder': {
		riskLevel: 'destructive',
		description:
			'Create a fulfillment order for a customer through Walmart Multichannel Solutions (MCS).',
	},
	'multichannel.createReturn': {
		riskLevel: 'destructive',
		description:
			'Creates a return order for a customer through Walmart Multichannel Solutions (MCS).',
	},
	'multichannel.getOrderStatus': {
		riskLevel: 'read',
		description:
			'Returns a list of Walmart Multichannel Solutions (MCS) fulfillment orders with their current status and associated details.',
	},
	'multichannel.getPromiseOptions': {
		riskLevel: 'read',
		description:
			'Returns fulfillment options, delivery promise details, and estimated MCS fulfillment fees for an eligible item and offer.',
	},
	'multichannel.getReturnStatus': {
		riskLevel: 'read',
		description:
			'Returns a list of customer return orders created through Walmart Multichannel Solutions (MCS), with the current status and associated details for each return.',
	},
	'multichannel.listChannels': {
		riskLevel: 'read',
		description:
			'Returns all sales channels configured for Walmart Multichannel Solutions (MCS) for a given partner ID, including sales channel name, ship-from address, return address, and carrier preferences for each channel.',
	},
	'multichannel.updateChannel': {
		riskLevel: 'write',
		description:
			'Updates an existing Multichannel Solutions (MCS) sales channel details.',
	},
	'orders.acknowledge': {
		riskLevel: 'write',
		description:
			'Acknowledge receipt of a released purchase order so it can be fulfilled.',
	},
	'orders.cancelLines': {
		riskLevel: 'destructive',
		description:
			'Cancel selected order lines with cancellation reasons and quantities.',
	},
	'orders.get': {
		riskLevel: 'read',
		description:
			'Get a purchase order and its line items using the Walmart purchase order ID.',
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			'List seller orders with date and status filters. Preserve the opaque nextCursor from the order-list metadata.',
	},
	'orders.listReleased': {
		riskLevel: 'read',
		description:
			'List new orders in Released status ready for seller fulfillment.',
	},
	'orders.refundLines': {
		riskLevel: 'destructive',
		description:
			'Issue refunds for selected order lines and charges. This moves money to the customer.',
	},
	'orders.shipLines': {
		riskLevel: 'destructive',
		description:
			'Mark selected order lines shipped and record the carrier and tracking details.',
	},
	'payments.downloadReconciliation': {
		riskLevel: 'read',
		description:
			'Seller can download the reconciliation report for a specific date using this API.',
	},
	'payments.downloadReconciliationV1': {
		riskLevel: 'read',
		description:
			'Seller can download the reconciliation report for a specific date using this API.',
	},
	'payments.downloadTaxForm': {
		riskLevel: 'read',
		description:
			'The Download Tax Form API downloads the selected tax form document as a byte stream.',
	},
	'payments.getPerformance': {
		riskLevel: 'read',
		description: "This API will get a partner's current cycle performance.",
	},
	'payments.getReconciliation': {
		riskLevel: 'read',
		description:
			'This API will get a partner’s transaction details in JSON format for a specific date range (available only for v1 reports).',
	},
	'payments.getStatement': {
		riskLevel: 'read',
		description: "This API will get a partner's current cycle statement.",
	},
	'payments.listReconciliationDates': {
		riskLevel: 'read',
		description:
			'This API will list all the available Marketplace reconciliation report dates for the Seller.',
	},
	'payments.listReconciliationDatesV1': {
		riskLevel: 'read',
		description:
			'This API will list all the available Marketplace reconciliation report dates for the Seller.',
	},
	'payments.listTaxForms': {
		riskLevel: 'read',
		description:
			'The Get Tax Forms API returns available tax forms for the authenticated seller, including form type and form ID.',
	},
	'prices.assignStrategy': {
		riskLevel: 'destructive',
		description: 'Adds or removes one or more items from a repricer strategy.',
	},
	'prices.createStrategy': {
		riskLevel: 'write',
		description: 'Creates a new repricing strategy on Walmart Marketplace.',
	},
	'prices.deleteStrategy': {
		riskLevel: 'destructive',
		description: 'Deletes a repricer strategy.',
	},
	'prices.enrollIncentives': {
		riskLevel: 'destructive',
		description:
			'Updates the enrollment status of specific items in the Walmart-funded incentives program.',
	},
	'prices.enrollReducedFees': {
		riskLevel: 'destructive',
		description:
			'You can use this API endpoint to enroll any eligible item to Reduced Referral Fee incentive.',
	},
	'prices.getInsights': {
		riskLevel: 'read',
		description:
			'Retrieve Walmart pricing recommendations and seller offer insights using the supplied filters.',
	},
	'prices.listIncentives': {
		riskLevel: 'read',
		description: 'List pricing incentives by enrollment status.',
	},
	'prices.listStrategies': {
		riskLevel: 'read',
		description: 'Get the seller’s repricing strategies and pricing rules.',
	},
	'prices.update': {
		riskLevel: 'destructive',
		description:
			'Replace the Marketplace price on the offer for the selected SKU.',
	},
	'prices.updateBulk': {
		riskLevel: 'destructive',
		description: 'Updates prices and promotions in bulk for multiple items.',
	},
	'prices.updateCapEnrollment': {
		riskLevel: 'destructive',
		description:
			'This API helps Sellers to completely opt-in or opt-out from CAP program.',
	},
	'prices.updateIncentives': {
		riskLevel: 'destructive',
		description:
			'Updates the enrollment status of all items in the Walmart-funded incentives program.',
	},
	'prices.updateStrategy': {
		riskLevel: 'destructive',
		description: 'Updates an existing repricer strategy.',
	},
	'promotions.get': {
		riskLevel: 'read',
		description: 'Retrieves a list of promotional prices for a single SKU.',
	},
	'promotions.update': {
		riskLevel: 'destructive',
		description: 'Updates the promotional price.',
	},
	'recommendations.getFulfillWithWfs': {
		riskLevel: 'read',
		description: 'Fulfill with WFS Recommendations (Recommendations API).',
	},
	'recommendations.getRestock': {
		riskLevel: 'read',
		description: 'Restock Recommendations (Recommendations API).',
	},
	'recommendations.getShipmentQuantities': {
		riskLevel: 'read',
		description:
			'Get recommended shipment quantities for the items that you plan to send to Walmart Fulfillment Services (WFS) in order to achieve optimal inventory levels.',
	},
	'recommendations.getUnpublished': {
		riskLevel: 'read',
		description:
			'This call helps you identify the estimated storage fees with Walmart for your unpublished WFS items.',
	},
	'reports.createSchedule': {
		riskLevel: 'write',
		description:
			'Create a new report schedule based on the necessary parameters specified in the request body.',
	},
	'reports.deleteSchedule': {
		riskLevel: 'destructive',
		description: 'Remove an existing report schedule.',
	},
	'reports.download': {
		riskLevel: 'read',
		description:
			'Fetch the generated report bytes using the provider’s temporary download URL.',
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			'Check a report generation request using the provider-issued request ID.',
	},
	'reports.getSchedule': {
		riskLevel: 'read',
		description:
			'This API retrieves the details of a single report schedule based on the specified scheduleId.',
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			'List report requests for the selected report type and optional status and submission time filters.',
	},
	'reports.listSchedules': {
		riskLevel: 'read',
		description:
			'This endpoint retrieves a list of all existing report schedules.',
	},
	'reports.request': {
		riskLevel: 'write',
		description:
			'Queue a report of the requested type and keep the returned request ID for polling.',
	},
	'reports.updateSchedule': {
		riskLevel: 'write',
		description: 'Modify an existing report schedule.',
	},
	'returns.issueRefund': {
		riskLevel: 'destructive',
		description:
			'Issue a refund against a return order and selected refund lines. This moves money to the customer.',
	},
	'returns.list': {
		riskLevel: 'read',
		description:
			'List Marketplace returns, with optional order, status and time filters.',
	},
	'reviews.listCategories': {
		riskLevel: 'read',
		description: 'List categories for items in the Review Accelerator program.',
	},
	'reviews.listItems': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve items by RAP status (ELIGIBLE, ENROLLED, COMPLETE).',
	},
	'reviews.updateItems': {
		riskLevel: 'destructive',
		description:
			'Enroll or disenroll items in the Review Accelerator Program (RAP).',
	},
	'richMedia.listAssets': {
		riskLevel: 'read',
		description:
			'Retrieve rich media assets, including videos, from the seller catalog.',
	},
	'richMedia.update': {
		riskLevel: 'destructive',
		description:
			'Create, update, or delink rich media assets for items in the seller catalog.',
	},
	'settings.associateFulfillmentCenter': {
		riskLevel: 'write',
		description:
			'The Third-party fulfillment center association API allows sellers to activate or update the status of 3PL (third-party logistics) ship nodes associated with your Marketplace account.',
	},
	'settings.createAccount': {
		riskLevel: 'write',
		description:
			'The Create account level settings API lets you establish account level calendar configuration for your shipping operations.',
	},
	'settings.createFulfillmentCenter': {
		riskLevel: 'write',
		description:
			'The Create fulfillment center API sets up new fulfillment centers (also known as ship nodes) in Walmart Marketplace Settings.',
	},
	'settings.createShippingTemplate': {
		riskLevel: 'write',
		description:
			'The Create shipping templates API allows sellers to create custom shipping templates that define shipping methods, transit times, pricing logic, and geographic coverage.',
	},
	'settings.deleteShippingTemplate': {
		riskLevel: 'destructive',
		description:
			'The Delete shipping templates API lets you permanently remove existing shipping templates from Walmart Marketplace settings.',
	},
	'settings.getAccount': {
		riskLevel: 'read',
		description:
			'The Get account level settings API retrieves account-level shipping settings such as calendar day configurations, weekends, and additional days off.',
	},
	'settings.getActivationStatus': {
		riskLevel: 'read',
		description:
			'The Get shipping template activation status API allows sellers to retrieve the current activation state of shipping templates at the account level.',
	},
	'settings.getCoverage': {
		riskLevel: 'read',
		description:
			'The Get coverage for fulfillment centers API retrieves the geographic coverage areas associated with each fulfillment center (ship node) configured under a seller account.',
	},
	'settings.getPartnerConfigurations': {
		riskLevel: 'read',
		description:
			'The Get partner configurations API retrieves seller-level profile information and system configuration settings associated with a Marketplace partner account.',
	},
	'settings.getShippingConfigurations': {
		riskLevel: 'read',
		description:
			'The Get shipping configurations API retrieves account-level shipping profile settings associated on your account.',
	},
	'settings.getShippingTemplate': {
		riskLevel: 'read',
		description:
			'The Get shipping template details API gives you specific shipping configurations for a single shipping template.',
	},
	'settings.listCarrierMethods': {
		riskLevel: 'read',
		description:
			'The Get carrier methods API retrieves the list of carrier methods available for use in Marketplace shipping configurations.',
	},
	'settings.listFulfillmentCenters': {
		riskLevel: 'read',
		description:
			'The Get all fulfillment centers API retrieves fulfillment centers (also known as ship nodes) information on your account.',
	},
	'settings.listProviders': {
		riskLevel: 'read',
		description:
			'The Get all third-party fulfillment providers API retrieves all third-party fulfillment providers (3PLs) available on the Walmart marketplace.',
	},
	'settings.listShippingTemplates': {
		riskLevel: 'read',
		description:
			'The Get all shipping templates API retrieves a list of all shipping templates configured on your account.',
	},
	'settings.updateAccount': {
		riskLevel: 'write',
		description:
			'The Update account level settings API allows you to configure account-level calendar settings that impact shipping calculations and delivery promise logic.',
	},
	'settings.updateFulfillmentCenter': {
		riskLevel: 'write',
		description:
			'The Update fulfillment center API helps you update your existing fulfillment centers (also known as a ship nodes) configuration in Marketplace Settings.',
	},
	'settings.updateShippingTemplate': {
		riskLevel: 'write',
		description:
			'The Update shipping templates API lets you modify configurations on an existing shipping template, such as shipping methods, regions, transit times, and pricing rules.',
	},
	'shipping.createLabel': {
		riskLevel: 'destructive',
		description:
			'This API generates shipping labels using the shipment information provided.',
	},
	'shipping.createScanForm': {
		riskLevel: 'destructive',
		description:
			'This API generates a scan form using the provided tracking numbers.',
	},
	'shipping.discardLabel': {
		riskLevel: 'destructive',
		description: 'This API marks a generated label as discarded.',
	},
	'shipping.getEstimate': {
		riskLevel: 'read',
		description:
			'This API retrieves shipping cost estimates for available shipping services based on address and package (example, customer address, packaged weight.).',
	},
	'shipping.getLabel': {
		riskLevel: 'read',
		description:
			'This API retrieves all label details generated for a purchase order ID.',
	},
	'shipping.getLabelByTracking': {
		riskLevel: 'read',
		description:
			'This API retrieves label for a carrier & tracking number combination.The response to a successful call contains the tracking number with the pdf or image type based on the media type passed in Accept header.',
	},
	'shipping.getScanForm': {
		riskLevel: 'read',
		description: 'This API retrieves a scan form for a given manifest ID.',
	},
	'shipping.getShipOnDate': {
		riskLevel: 'read',
		description:
			'This API retrieves the default ship-on-date, max ship-on-date, allowed ship dates, and estimated ship date (in MM/dd/yyyy format) for the given ship node.',
	},
	'shipping.listCarriers': {
		riskLevel: 'read',
		description:
			'This API retrieves all carriers supported by Ship With Walmart.',
	},
	'shipping.listPackageTypes': {
		riskLevel: 'read',
		description:
			'This API retrieves all supported package types for the selected carrier.',
	},
	'simplifiedShipping.create': {
		riskLevel: 'write',
		description:
			'This API is used for creating the Account level configuration.',
	},
	'simplifiedShipping.get': {
		riskLevel: 'read',
		description:
			'This API helps seller to fetch the Simplified Shipping Settings for a seller account and FC level configurations.',
	},
	'simplifiedShipping.migrateOffers': {
		riskLevel: 'destructive',
		description:
			'Move offers between manual shipping templates and simplified shipping settings.',
	},
	'simplifiedShipping.update': {
		riskLevel: 'write',
		description:
			'This API is used for updating the Account level configuration.',
	},
	'simplifiedShipping.updateCenter': {
		riskLevel: 'write',
		description: 'Override configurations for one or more fulfillment centers.',
	},
	'simulations.createItem': {
		riskLevel: 'write',
		description:
			'This request creates new items in the Marketplace dynamic sandbox.',
	},
	'simulations.createOrder': {
		riskLevel: 'write',
		description:
			'This request creates a new order in the Marketplace dynamic sandbox.',
	},
	'simulations.createReturn': {
		riskLevel: 'write',
		description:
			'Simulates return creation for a given customer order and line item.',
	},
	'simulations.deliverOrder': {
		riskLevel: 'write',
		description:
			'This request updates an order with delivery information in the Marketplace dynamic sandbox.',
	},
	'simulations.getItem': {
		riskLevel: 'read',
		description:
			'This request retrieves a specific item by SKU in your Marketplace simulation environment.',
	},
	'simulations.listItems': {
		riskLevel: 'read',
		description:
			'This request lists all items in the Marketplace dynamic sandbox.',
	},
	'simulations.updateItem': {
		riskLevel: 'write',
		description:
			'This request updates existing items in the Marketplace dynamic sandbox.',
	},
	'simulations.updateReturn': {
		riskLevel: 'write',
		description:
			'Updates the return status and event tag for a simulated return.',
	},
	'subscriptions.create': {
		riskLevel: 'write',
		description:
			'Subscribe a destination URL to Marketplace event notifications.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing Marketplace event subscription and stop delivery.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'List the seller’s notification subscriptions with delivery authentication details masked.',
	},
	'subscriptions.listEventTypes': {
		riskLevel: 'read',
		description:
			'List notification event types and supported resource categories and versions.',
	},
	'subscriptions.test': {
		riskLevel: 'destructive',
		description:
			'Send a test notification to a destination URL using a sample payload.',
	},
	'subscriptions.update': {
		riskLevel: 'write',
		description:
			'Change a notification subscription, its destination or its status.',
	},
	'utilities.getPlatformStatus': {
		riskLevel: 'read',
		description: 'Check the availability of Marketplace APIs.',
	},
	'utilities.getTaxonomy': {
		riskLevel: 'read',
		description:
			'The Taxonomy by Item spec API exposes the category taxonomy that Walmart.com uses to categorize items for each Item spec version.',
	},
	'utilities.listCategories': {
		riskLevel: 'read',
		description: 'Get list of categories for a specific department.',
	},
	'utilities.listDepartments': {
		riskLevel: 'read',
		description: 'Get list of departments.',
	},
	'walmartPlus.enroll': {
		riskLevel: 'destructive',
		description:
			'This API endpoint allows you to efficiently manage item participation in the Walmart+ program.',
	},
	'wfs.bookCarrier': {
		riskLevel: 'destructive',
		description:
			'Accept the quoted shipping charges and book a carrier for a WFS inbound shipment.',
	},
	'wfs.cancelBooking': {
		riskLevel: 'destructive',
		description:
			'Cancel carrier shipping charges within 24 hours for small parcel shipments and within 1 hour for LTL and FTL shipments, after accepting the estimated charges.',
	},
	'wfs.cancelLegacyQuote': {
		riskLevel: 'destructive',
		description:
			'The purpose of this service is for seller to void the carrier shipping charges, within 24 hours after the estimated carrier charges have been accepted by the seller.',
	},
	'wfs.cancelShipment': {
		riskLevel: 'destructive',
		description: 'The purpose of this service is to cancel an inbound order.',
	},
	'wfs.confirmLegacyQuote': {
		riskLevel: 'destructive',
		description: 'Accept a legacy WFS carrier quote and its shipping charges.',
	},
	'wfs.createLegacyQuotes': {
		riskLevel: 'write',
		description:
			'The purpose of this service is to get the carrier rate quotes for WFS Preferred Carrier Program - FedEx parcel solution, when inbounding seller items from seller pickup point to Walmart fulfillment centers.',
	},
	'wfs.createQuote': {
		riskLevel: 'write',
		description:
			'This API service provides carrier rate quotes for the Walmart Fulfillment Services (WFS) Preferred Carrier Program.',
	},
	'wfs.createShipment': {
		riskLevel: 'destructive',
		description:
			'Once you’ve converted items to WFS, you are ready to start shipping items inbound to Walmart.',
	},
	'wfs.createShipmentLabel': {
		riskLevel: 'write',
		description:
			'The purpose of this service is to generate WFS Receiving Labels in various formats for receiving purposes.',
	},
	'wfs.downloadBillOfLading': {
		riskLevel: 'read',
		description:
			'Generates a Bill of Lading (BOL) PDF for a successfully booked LTL shipment.',
	},
	'wfs.downloadInventoryHealth': {
		riskLevel: 'read',
		description:
			"Returns all the information associated with Seller's items that are set up on Walmart Fulfillment Services (WFS) platform.",
	},
	'wfs.downloadLabel': {
		riskLevel: 'read',
		description: 'Download the labels of booked shipments.',
	},
	'wfs.downloadReconciliation': {
		riskLevel: 'read',
		description:
			'The Inventory Reconciliation Report API provides a summary of your net inventory changes during a selected time frame.',
	},
	'wfs.generateLabel': {
		riskLevel: 'write',
		description: 'Produce labels for booked shipments.',
	},
	'wfs.getBooking': {
		riskLevel: 'read',
		description:
			'Check the status of a booking or to retrieve booking details after accepting the estimated charges.',
	},
	'wfs.getInventoryLog': {
		riskLevel: 'read',
		description:
			"Returns inventory activity logs for a seller's items stored in Walmart Fulfillment Services (WFS) fulfillment centers.",
	},
	'wfs.getLegacyLabel': {
		riskLevel: 'read',
		description:
			'The purpose of this service is to generate WFS shipping labels in pdf format for receiving purpose.',
	},
	'wfs.getLegacyQuote': {
		riskLevel: 'read',
		description:
			'The purpose of this service is to get the carrier rate quotes for WFS Preferred Carrier Program - FedEx parcel solution, when inbounding seller items from seller pickup point to Walmart fulfillment centers.',
	},
	'wfs.getPickupSchedule': {
		riskLevel: 'read',
		description:
			'Use this endpoint to retrieve scheduled pickup details of the booked shipment.',
	},
	'wfs.getQuotes': {
		riskLevel: 'read',
		description:
			'This API provides carrier rate quotes for the Walmart Fulfillment Services (WFS) Preferred Carrier Program.',
	},
	'wfs.getTracking': {
		riskLevel: 'read',
		description:
			'This API provides real-time updates and status information for shipments, deliveries.',
	},
	'wfs.listShipmentErrors': {
		riskLevel: 'read',
		description:
			'After Sellers request to create an Inbound Order, WFS may return error responses with error codes.',
	},
	'wfs.listShipmentItems': {
		riskLevel: 'read',
		description: 'List the items in a WFS inbound shipment.',
	},
	'wfs.listShipments': {
		riskLevel: 'read',
		description: 'List WFS inbound shipments and their current status.',
	},
	'wfs.previewInbound': {
		riskLevel: 'read',
		description:
			'The new Fetch Inbound Preview API allows you to preview the shipment destinations for Inventory Transfer Services, self-distribution, or single destination shipments.',
	},
	'wfs.printLegacyLabel': {
		riskLevel: 'read',
		description:
			'The purpose of this service is for sellers to print carrier shipping label.',
	},
	'wfs.searchHazmatItems': {
		riskLevel: 'read',
		description:
			'See a list of items that are on hold for hazmat compliance review, including items with an In Review, Action Needed, and Prohibited status.',
	},
	'wfs.updatePickup': {
		riskLevel: 'write',
		description:
			'Use this endpoint to adjust the scheduled date for a confirmed carrier pickup of an inbound Walmart Preferred Carrier (WPC) shipments.',
	},
	'wfs.updateQuantity': {
		riskLevel: 'write',
		description:
			'Modify the shipment quantity before the shipment arrives at the Walmart Fulfillment Centers (WFS).',
	},
	'wfs.updateTracking': {
		riskLevel: 'write',
		description:
			'The purpose of this service is to capture tracking information from sellers.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof walmartEndpointsNested>;
