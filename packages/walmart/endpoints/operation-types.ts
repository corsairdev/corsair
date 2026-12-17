// Generated from Walmart's OpenAPI spec (see sources in walmart-manifest.json,
// fetched 2026-12-17); walmart-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type WalmartJsonValue =
	| null
	| boolean
	| number
	| string
	| WalmartJsonValue[]
	| { [key: string]: WalmartJsonValue | undefined };

export const WALMART_OPERATION_IDS = [
	'advertising.checkEligibility',
	'advertising.createCampaign',
	'advertising.deleteCampaign',
	'advertising.getBillingHistory',
	'advertising.getCampaign',
	'advertising.getCampaignPerformance',
	'advertising.getItemPerformance',
	'advertising.listIssueTypes',
	'advertising.listRecommendedItems',
	'advertising.searchCampaignRecommendations',
	'advertising.searchItemIssues',
	'advertising.stopCampaign',
	'advertising.updateCampaign',
	'assortment.countByCategory',
	'assortment.getTrends',
	'assortment.listRecommendations',
	'assortment.listVariants',
	'assortment.rejectRecommendations',
	'auth.getTokenDetails',
	'claims.addInformation',
	'claims.downloadDocuments',
	'claims.get',
	'claims.getHistory',
	'claims.list',
	'claims.submit',
	'disputes.getStatus',
	'disputes.submit',
	'feeds.downloadFitmentErrors',
	'feeds.get',
	'feeds.list',
	'feeds.submit',
	'insights.countQualityIssues',
	'insights.countUnpublished',
	'insights.downloadCancellationsReport',
	'insights.downloadCarrierAccuracyReport',
	'insights.downloadItemNotReceivedReport',
	'insights.downloadLateShipmentReport',
	'insights.downloadNegativeFeedbackReport',
	'insights.downloadOnTimeDeliveryReport',
	'insights.downloadOnTimeShipmentReport',
	'insights.downloadRefundsReport',
	'insights.downloadReturnsReport',
	'insights.downloadSellerResponseReport',
	'insights.downloadShipFromAccuracyReport',
	'insights.downloadValidTrackingReport',
	'insights.getCancellations',
	'insights.getCarrierAccuracy',
	'insights.getIncentives',
	'insights.getItemNotReceived',
	'insights.getLateShipment',
	'insights.getListingQuality',
	'insights.getNegativeFeedback',
	'insights.getOnTimeDelivery',
	'insights.getOnTimeShipment',
	'insights.getRefunds',
	'insights.getReturns',
	'insights.getSellerResponse',
	'insights.getShipFromAccuracy',
	'insights.getValidTracking',
	'insights.listQualityIssues',
	'insights.listUnpublished',
	'inventory.get',
	'inventory.getNodes',
	'inventory.listLegacyWfs',
	'inventory.listNodes',
	'inventory.listWfs',
	'inventory.update',
	'inventory.updateNodes',
	'items.countByGroup',
	'items.countByStatus',
	'items.get',
	'items.getAssociations',
	'items.getGtinExemption',
	'items.getSpec',
	'items.getTaxonomy',
	'items.list',
	'items.retire',
	'items.searchCatalog',
	'items.searchWalmart',
	'lagTime.get',
	'lagTime.updateBulk',
	'multichannel.cancelOrder',
	'multichannel.cancelReturn',
	'multichannel.createChannel',
	'multichannel.createOrder',
	'multichannel.createReturn',
	'multichannel.getOrderStatus',
	'multichannel.getPromiseOptions',
	'multichannel.getReturnStatus',
	'multichannel.listChannels',
	'multichannel.updateChannel',
	'orders.acknowledge',
	'orders.cancelLines',
	'orders.get',
	'orders.list',
	'orders.listReleased',
	'orders.refundLines',
	'orders.shipLines',
	'payments.downloadReconciliation',
	'payments.downloadReconciliationV1',
	'payments.downloadTaxForm',
	'payments.getPerformance',
	'payments.getReconciliation',
	'payments.getStatement',
	'payments.listReconciliationDates',
	'payments.listReconciliationDatesV1',
	'payments.listTaxForms',
	'prices.assignStrategy',
	'prices.createStrategy',
	'prices.deleteStrategy',
	'prices.enrollIncentives',
	'prices.enrollReducedFees',
	'prices.getInsights',
	'prices.listIncentives',
	'prices.listStrategies',
	'prices.update',
	'prices.updateBulk',
	'prices.updateCapEnrollment',
	'prices.updateIncentives',
	'prices.updateStrategy',
	'promotions.get',
	'promotions.update',
	'recommendations.getFulfillWithWfs',
	'recommendations.getRestock',
	'recommendations.getShipmentQuantities',
	'recommendations.getUnpublished',
	'reports.createSchedule',
	'reports.deleteSchedule',
	'reports.download',
	'reports.get',
	'reports.getSchedule',
	'reports.list',
	'reports.listSchedules',
	'reports.request',
	'reports.updateSchedule',
	'returns.issueRefund',
	'returns.list',
	'reviews.listCategories',
	'reviews.listItems',
	'reviews.updateItems',
	'richMedia.listAssets',
	'richMedia.update',
	'settings.associateFulfillmentCenter',
	'settings.createAccount',
	'settings.createFulfillmentCenter',
	'settings.createShippingTemplate',
	'settings.deleteShippingTemplate',
	'settings.getAccount',
	'settings.getActivationStatus',
	'settings.getCoverage',
	'settings.getPartnerConfigurations',
	'settings.getShippingConfigurations',
	'settings.getShippingTemplate',
	'settings.listCarrierMethods',
	'settings.listFulfillmentCenters',
	'settings.listProviders',
	'settings.listShippingTemplates',
	'settings.updateAccount',
	'settings.updateFulfillmentCenter',
	'settings.updateShippingTemplate',
	'shipping.createLabel',
	'shipping.createScanForm',
	'shipping.discardLabel',
	'shipping.getEstimate',
	'shipping.getLabel',
	'shipping.getLabelByTracking',
	'shipping.getScanForm',
	'shipping.getShipOnDate',
	'shipping.listCarriers',
	'shipping.listPackageTypes',
	'simplifiedShipping.create',
	'simplifiedShipping.get',
	'simplifiedShipping.migrateOffers',
	'simplifiedShipping.update',
	'simplifiedShipping.updateCenter',
	'simulations.createItem',
	'simulations.createOrder',
	'simulations.createReturn',
	'simulations.deliverOrder',
	'simulations.getItem',
	'simulations.listItems',
	'simulations.updateItem',
	'simulations.updateReturn',
	'subscriptions.create',
	'subscriptions.delete',
	'subscriptions.list',
	'subscriptions.listEventTypes',
	'subscriptions.test',
	'subscriptions.update',
	'utilities.getPlatformStatus',
	'utilities.getTaxonomy',
	'utilities.listCategories',
	'utilities.listDepartments',
	'walmartPlus.enroll',
	'wfs.bookCarrier',
	'wfs.cancelBooking',
	'wfs.cancelLegacyQuote',
	'wfs.cancelShipment',
	'wfs.confirmLegacyQuote',
	'wfs.createLegacyQuotes',
	'wfs.createQuote',
	'wfs.createShipment',
	'wfs.createShipmentLabel',
	'wfs.downloadBillOfLading',
	'wfs.downloadInventoryHealth',
	'wfs.downloadLabel',
	'wfs.downloadReconciliation',
	'wfs.generateLabel',
	'wfs.getBooking',
	'wfs.getInventoryLog',
	'wfs.getLegacyLabel',
	'wfs.getLegacyQuote',
	'wfs.getPickupSchedule',
	'wfs.getQuotes',
	'wfs.getTracking',
	'wfs.listShipmentErrors',
	'wfs.listShipmentItems',
	'wfs.listShipments',
	'wfs.previewInbound',
	'wfs.printLegacyLabel',
	'wfs.searchHazmatItems',
	'wfs.updatePickup',
	'wfs.updateQuantity',
	'wfs.updateTracking',
] as const;

export type WalmartOperationId = (typeof WALMART_OPERATION_IDS)[number];

/** Metadata for creating a campaign. */
export type WalmartCreatecampaignCampaignCreateMetadataInput = {
	/** Name of the campaign. Allowed characters: letters, digits, dashes, underscores, and spaces. Maximum 255 characters allowed. */
	name: string;
	/** Start date of the campaign in yyyy-MM-dd format. */
	startDate: string;
	/** End date of the campaign in yyyy-MM-dd format. */
	endDate?: string;
	/** Daily budget allocated for the campaign. Must be a positive value with up to two decimal places. Daily budget must be between $5.00 and $2,500.00. */
	dailyBudget: number;
	/** Total budget allocated for the campaign. Must be a positive value with up to two decimal places. Total budget must be between $5.00 and $250,000.00. Total budget must be greater than or equal to daily budget. */
	totalBudget?: number;
	/** Bidding strategy type for the campaign. */
	biddingStrategyType?: 'TARGET_ROAS' | 'MAXIMIZE_TRAFFIC';
	/** Target ROAS for the campaign. Must be a positive value between 1.00 and 20.00, with up to two decimal places. */
	targetRoas?: number;
};

/** List of operations to perform on campaign items. */
export type WalmartCreatecampaignCampaignItemsOperationInput = {
	/** Type of operation to perform on campaign items. Allowed values: `ADD` or `REMOVE`. */
	operationType: 'ADD' | 'REMOVE';
	/** List of SKUs associated with the campaign. Must contain between 1 and 10,000 SKUs. */
	skus: Array<string>;
};

/** Pagination criteria */
export type WalmartGetbillinghistoryPageInput = {
	/** The starting position for fetching records. Must be zero or a positive value. */
	offset: number;
	/** The maximum number of records to fetch per page. Must be a positive value and cannot exceed 200. */
	limit: number;
};

/** Filtering criteria */
export type WalmartGetcampaignlevelsummaryFilterInput = {
	/** Field by which the filtering is to be done. */
	field: string;
	/** List of values for the specified field. */
	values: Array<string>;
};

/** Pagination criteria */
export type WalmartGetcampaignlevelsummaryPageInput = {
	/** The starting position for fetching records. Must be zero or a positive value. */
	offset: number;
	/** The maximum number of records to fetch per page. Must be a positive value and cannot exceed 200. */
	limit: number;
};

/** Sorting criteria */
export type WalmartGetcampaignlevelsummarySortInput = {
	/** Field to sort by. */
	field: string;
	/** Order of sorting. */
	order: string;
};

/** Filtering criteria */
export type WalmartGeteligibleitemsFilterInput = {
	/** Field by which the filtering is to be done. */
	field: string;
	/** List of values for the specified field. */
	values: Array<string>;
};

/** Filtering criteria */
export type WalmartGetitemlevelsummaryFilterInput = {
	/** Field by which the filtering is to be done. */
	field: string;
	/** List of values for the specified field. */
	values: Array<string>;
};

/** Pagination criteria */
export type WalmartGetitemlevelsummaryPageInput = {
	/** The starting position for fetching records. Must be zero or a positive value. */
	offset: number;
	/** The maximum number of records to fetch per page. Must be a positive value and cannot exceed 200. */
	limit: number;
};

/** Sorting criteria */
export type WalmartGetitemlevelsummarySortInput = {
	/** Field to sort by. */
	field: string;
	/** Order of sorting. */
	order: string;
};

/** A single closed caption entry for a video asset. */
export type WalmartRichmediaoperationClosedCaptionInput = {
	/** URL of the closed caption file in `.vtt` format. */
	richMediaClosedCaptioningUrl?: string;
	/** Language of the captions. */
	richMediaCaptionLanguage?: string;
};

/** Metadata header for the rich media feed. */
export type WalmartRichmediaoperationSupplierItemFeedHeaderInput = {
	/** Feed type identifier. Allowed value: `OMNI_RICH_MEDIA`. */
	feedType: 'OMNI_RICH_MEDIA';
	/** Locale code for the feed content. */
	locale: string;
	/** Schema version string for the feed. */
	version: string;
	/** Rich media sub-category that determines the required Visible block. Allowed value: `video`. */
	subCategory: 'video';
	/** Subset that identifies the feed source or audience. Allowed value: `EXTERNAL`. */
	subset: 'EXTERNAL';
};

export type WalmartRichmediaoperationSupplierItemOrderableInput = {
	/** Product GTIN (Global Trade Item Number) — the unique product identifier. */
	productId: string;
};

export type WalmartRichmediaoperationSupplierItemPayloadInput = {
	Orderable: WalmartRichmediaoperationSupplierItemOrderableInput;
	/** The visible block for rich media. Required structure for `video` subCategory. */
	Visible: WalmartRichmediaoperationVisibleVideoPayloadInput;
};

/** Video rich media block. Required when `SupplierItemFeedHeader.subCategory` is `video`. */
export type WalmartRichmediaoperationVideoAssetInput = {
	/** Publicly accessible URL for the hosted video asset. To delink or associate additional GTINs with an existing asset, use the video URL returned in the response from the Get all assets API. */
	richMediaVideoAssetUrl: string;
	/** Display title for the video. To delink or associate additional GTINs with an existing asset, use the video title returned in the response from the Get all assets API. */
	richMediaVideoTitle: string;
	/** Publicly accessible URL for the video thumbnail image. To delink or associate additional GTINs with an existing asset, use the video thumbnail URL returned in the response from the Get all assets API. */
	richMediaVideoThumbnailUrl?: string;
	/** Video category label. Allowed value: `Product Overview`. */
	richMediaVideoCategory: 'Product Overview';
	/** Operation type. Allowed values: `Delink` and `null`(empty). Set to `Delink` to remove the GTIN association from this asset. Set to `null` (empty) for create/edit operations. */
	mediaOperations?: 'Delink' | null;
	/** Closed caption entry for the video. Maximum allowed: 1. To delink or associate additional GTINs with an existing asset, use the video caption returned in the response from the Get all assets API. */
	richMediaClosedCaption?: Array<WalmartRichmediaoperationClosedCaptionInput>;
};

/** Visible block for a video rich media asset. Discriminator for this block is set as subcategory: `VIDEO` */
export type WalmartRichmediaoperationVisibleVideoPayloadInput = {
	Video?: WalmartRichmediaoperationVideoAssetInput;
};

/** Filter configuration to narrow down campaign recommendation results. **Validation Rules**: - Both `field` and `values` are required when a filter is provided - Each filter field must be specified only once (no duplicate fields) - Filter values must contain at least one value - Multiple values… */
export type WalmartSearchcampaignrecommendationsCampaignRecommendationsFilterInput =
	{
		/** Field by which the filtering is to be done. **Supported fields**: - `campaignIds`: Filter by specific campaign identifiers - `recommendationType`: Filter by recommendation type (`BUDGET`, `BIDDING_STRATEGY`). */
		field: 'campaignIds' | 'recommendationType';
		/** List of values for the specified field. Multiple values act as an OR condition within the filter. **Valid values by field**: - `campaignIds`: Numeric string campaign IDs - `recommendationType`: `BUDGET`, `BIDDING_STRATEGY`. */
		values: Array<string>;
	};

/** Pagination configuration for campaign recommendations. **Defaults when page is not provided**: `offset=0`, `limit=10` Both `offset` and `limit` are required when the `page` object is provided. */
export type WalmartSearchcampaignrecommendationsCampaignRecommendationsPageInput =
	{
		/** The starting position for fetching records (0-based). **Constraints**: Must be zero or a positive value **Default**: 0 (when page is not provided). */
		offset: number;
		/** Maximum number of records to fetch per page. **Constraints**: Must be between 1 and 100 **Default**: 10 (when page is not provided). */
		limit: number;
	};

/** Sorting configuration for ordering search results. Both `field` and `order` are required when the `sort` object is provided. */
export type WalmartSearchcampaignrecommendationsRecommendationsSortInput = {
	/** Field by which the results should be sorted. */
	field: 'adspend';
	/** Sort direction. */
	order: 'ASC' | 'DESC';
};

/** Pagination configuration for controlling result set size and navigation. **Defaults when page is not provided**: offset=0, limit=100 Both `offset` and `limit` are required when the `page` object is provided. */
export type WalmartSearchitemissuesDiagnosticPageInput = {
	/** The starting position for fetching records (0-based). **Constraints**: Must be zero or a positive value **Default**: 0 (when page is not provided). */
	offset: number;
	/** Maximum number of records to fetch per page. **Constraints**: Must be between 1 and 100 **Default**: 100 (when page is not provided). */
	limit: number;
};

/** Filter configuration to narrow down item diagnostic results. **Validation Rules**: - Both `field` and `values` are required when a filter is provided - Each filter field must be specified only once (no duplicate fields) - Each filter field supports a maximum of 100 values - Filter values are… */
export type WalmartSearchitemissuesItemDiagnosticFilterInput = {
	/** Field by which the filtering is to be done. **Supported fields**: - `issues`: Filter by specific issue types (For example, `ITEM_OUT_OF_STOCK`, `TITLE_TOO_LONG`) - `issueCategory`: Filter by issue severity category (`LIMITED`, `BLOCKED`, `NO_ISSUES`) - `itemId`: Filter by Walmart item IDs… */
	field: 'issues' | 'issueCategory' | 'itemId';
	/** List of values for the specified field. Multiple values act as an OR condition within the filter. **Constraints**: At least 1 value required, maximum 100 values per filter. **Valid values by field**: - `issues`: Any valid `issueType` enum value (Refer to the issue types endpoint) -… */
	values: Array<string>;
};

/** Reason for initiating the return. */
export type WalmartSimulatereturnReturnReasonInput =
	| 'DEFECTIVE'
	| 'WRONG_ITEM'
	| 'BUYER_CHANGED_MIND'
	| 'SELLER_WRONG_ITEM_SHIPPED'
	| 'CANCEL_ORDER'
	| 'MISSING_PARTS'
	| 'ARRIVED_DAMAGED'
	| 'NOT_AS_DESCRIBED'
	| 'ITEM_NOT_WORKING'
	| 'ORDERED_WRONG_ITEM';

/** List of operations to perform on campaign items. */
export type WalmartUpdatecampaignCampaignItemsOperationInput = {
	/** Type of operation to perform on campaign items. Allowed values: `ADD` or `REMOVE`. */
	operationType: 'ADD' | 'REMOVE';
	/** List of SKUs associated with the campaign. Must contain between 1 and 10,000 SKUs. */
	skus: Array<string>;
};

/** Metadata for updating the campaign. */
export type WalmartUpdatecampaignCampaignUpdateMetadataInput = {
	/** Name of the campaign. Allowed characters: letters, digits, dashes, underscores, and spaces. Maximum 255 characters allowed. */
	name?: string;
	/** Start date of the campaign in yyyy-MM-dd format. */
	startDate?: string;
	/** End date of the campaign in yyyy-MM-dd format. */
	endDate?: string;
	/** Daily budget allocated for the campaign. Must be a positive value with up to two decimal places. Daily budget must be between $5.00 and $2,500.00. */
	dailyBudget?: number;
	/** Total budget allocated for the campaign. Total budget must be between $5.00 and $250,000.00. Cannot be updated to a value less than what has already been spent. */
	totalBudget?: number;
	/** Bidding strategy type for the campaign. */
	biddingStrategyType?: 'TARGET_ROAS' | 'MAXIMIZE_TRAFFIC';
	/** Target ROAS for the campaign. Must be a positive value between 1.00 and 20.00, with up to two decimal places. */
	targetRoas?: number;
};

/** An additional attribute associated with the order line that is not captured in the standard fields. */
export type WalmartAcknowledgeordersMiscAttributeDetail = {
	/** The attribute key. */
	key?: string | null;
	/** The attribute's value. */
	value?: string | null;
};

export type WalmartAcknowledgeordersMiscAttributeGroup =
	| WalmartAcknowledgeordersPetDetailsGroup
	| WalmartAcknowledgeordersVirtualPackGroup
	| WalmartAcknowledgeordersVehicleDetailsGroup;

/** A single miscellaneous attribute group. */
export type WalmartAcknowledgeordersPetDetailsGroup = {
	/** Name that identifies this group of attributes. */
	name?: string | null;
	/** The details attribute is a key part of the API response that provides additional information regarding a particular entity, such as orders, items, or fulfillment. The details attribute is generally designed to encapsulate more specific or granular data for an API request or response. */
	details?: {
		/** List of key-value pairs that define the attributes for this group. */
		detail?: Array<WalmartAcknowledgeordersMiscAttributeDetail> | null;
	} | null;
};

/** Object specifying the shipping carrier. Use the predefined carrier code or provide a custom name via `otherCarrier` (if used, `trackingURL` is required).. */
export type WalmartAcknowledgeordersShippingCarrierNameType = {
	/** Custom name for a shipping carrier when the carrier is not one of the predefined options; if used, a valid `trackingURL` must also be provided. */
	otherCarrier?: string | null;
	/** The package shipment carrier. Valid entries are: `UPS`, `USPS`, `FedEx`, `Airborne`, `OnTrac`, `DHL Ecommerce - US`, `DHL`, `LS`, `UDS`, `UPSMI`, `FDX`, `PILOT`, `ESTES`, `SAIA`, `FDS Express`, `Seko Worldwide`, `HIT Delivery`, `FEDEXSP`, `RL Carriers`, `Metropolitan Warehouse & Delivery`,… */
	carrier?: string | null;
};

/** A single miscellaneous attribute group. */
export type WalmartAcknowledgeordersVehicleDetailsGroup = {
	/** Name that identifies this group of attributes. */
	name?: string | null;
	/** The details attribute is a key part of the API response that provides additional information regarding a particular entity, such as orders, items, or fulfillment. The details attribute is generally designed to encapsulate more specific or granular data for an API request or response. */
	details?: {
		/** List of key-value pairs that define the attributes for this group. */
		detail?: Array<{
			/** The attribute key. */
			key?: string | null;
			/** The attribute's value. `VEHICLE_YEAR` is the 4-digit model year (for example, '2024'). `VEHICLE_MAKE` is the manufacturer name (for example, 'Toyota'). `VEHICLE_MODEL` is the model name (for example, 'Camry'). `VEHICLE_TRIM` is the trim level (for example, 'SE'). `VEHICLE_ENGINE` is the engine… */
			value?: string | null;
		}> | null;
	} | null;
};

/** Miscellaneous attributes for a virtual pack order line. */
export type WalmartAcknowledgeordersVirtualPackGroup = {
	/** Name of the virtual pack attribute group. */
	name?: string | null;
	/** Additional virtual pack details, including bundle quantity, component quantity, offer ID, and product URL. */
	details?: {
		/** List of key-value pairs that define the virtual pack attributes. */
		detail?: Array<{
			/** Detail key for the virtual pack. */
			key?: string | null;
			/** Detail value for the selected key. - `VIRTUAL_PACK_UNITS_ORDERED`: Total number of units ordered for the virtual pack. - `VIRTUAL_PACK_SIZE`: Number of individual items comprising the virtual pack. - `VIRTUAL_PACK_OFFER_ID`: Offer identifier for the virtual pack. - `VIRTUAL_PACK_PRODUCT_URL`:… */
			value?: string | null;
		}> | null;
	} | null;
};

/** An additional attribute associated with the order line that is not captured in the standard fields. */
export type WalmartCancelorderlinesMiscAttributeDetail = {
	/** The attribute key. */
	key?: string | null;
	/** The attribute's value. */
	value?: string | null;
};

export type WalmartCancelorderlinesMiscAttributeGroup =
	| WalmartCancelorderlinesPetDetailsGroup
	| WalmartCancelorderlinesVirtualPackGroup
	| WalmartCancelorderlinesVehicleDetailsGroup;

/** A single miscellaneous attribute group. */
export type WalmartCancelorderlinesPetDetailsGroup = {
	/** Name that identifies this group of attributes. */
	name?: string | null;
	/** The details attribute is a key part of the API response that provides additional information regarding a particular entity, such as orders, items, or fulfillment. The details attribute is generally designed to encapsulate more specific or granular data for an API request or response. */
	details?: {
		/** List of key-value pairs that define the attributes for this group. */
		detail?: Array<WalmartCancelorderlinesMiscAttributeDetail> | null;
	} | null;
};

/** Object specifying the shipping carrier. Use the predefined carrier code or provide a custom name via `otherCarrier` (if used, `trackingURL` is required).. */
export type WalmartCancelorderlinesShippingCarrierNameType = {
	/** Custom name for a shipping carrier when the carrier is not one of the predefined options; if used, a valid `trackingURL` must also be provided. */
	otherCarrier?: string | null;
	/** The package shipment carrier. Valid entries are: `UPS`, `USPS`, `FedEx`, `Airborne`, `OnTrac`, `DHL Ecommerce - US`, `DHL`, `LS`, `UDS`, `UPSMI`, `FDX`, `PILOT`, `ESTES`, `SAIA`, `FDS Express`, `Seko Worldwide`, `HIT Delivery`, `FEDEXSP`, `RL Carriers`, `Metropolitan Warehouse & Delivery`,… */
	carrier?: string | null;
};

/** A single miscellaneous attribute group. */
export type WalmartCancelorderlinesVehicleDetailsGroup = {
	/** Name that identifies this group of attributes. */
	name?: string | null;
	/** The details attribute is a key part of the API response that provides additional information regarding a particular entity, such as orders, items, or fulfillment. The details attribute is generally designed to encapsulate more specific or granular data for an API request or response. */
	details?: {
		/** List of key-value pairs that define the attributes for this group. */
		detail?: Array<{
			/** The attribute key. */
			key?: string | null;
			/** The attribute's value. `VEHICLE_YEAR` is the 4-digit model year (for example, '2024'). `VEHICLE_MAKE` is the manufacturer name (for example, 'Toyota'). `VEHICLE_MODEL` is the model name (for example, 'Camry'). `VEHICLE_TRIM` is the trim level (for example, 'SE'). `VEHICLE_ENGINE` is the engine… */
			value?: string | null;
		}> | null;
	} | null;
};

/** Miscellaneous attributes for a virtual pack order line. */
export type WalmartCancelorderlinesVirtualPackGroup = {
	/** Name of the virtual pack attribute group. */
	name?: string | null;
	/** Additional virtual pack details, including bundle quantity, component quantity, offer ID, and product URL. */
	details?: {
		/** List of key-value pairs that define the virtual pack attributes. */
		detail?: Array<{
			/** Detail key for the virtual pack. */
			key?: string | null;
			/** Detail value for the selected key. - `VIRTUAL_PACK_UNITS_ORDERED`: Total number of units ordered for the virtual pack. - `VIRTUAL_PACK_SIZE`: Number of individual items comprising the virtual pack. - `VIRTUAL_PACK_OFFER_ID`: Offer identifier for the virtual pack. - `VIRTUAL_PACK_PRODUCT_URL`:… */
			value?: string | null;
		}> | null;
	} | null;
};

export type WalmartCreateanitem1SellerItem = {
	/** Stock keeping unit (SKU) identifier assigned to the item. */
	sku?: string | null;
	/** Seller-specified, alphanumeric product name. */
	productName?: string | null;
	/** Product type. */
	productType?: string | null;
	/** Condition of the product (Such as `NEW` or `REFURBISHED`). */
	condition?: string | null;
	price?: {
		/** Product price. */
		amount?: number | string | null;
		/** Price currency. */
		currency?: string | null;
	} | null;
};

export type WalmartCreatecampaignCampaignResponse = {
	/** Unique identifier for the campaign. */
	campaignId?: string | null;
};

export type WalmartDeletecampaignCampaignResponse = {
	/** Unique identifier for the campaign. */
	campaignId?: string | null;
};

/** Rich media content for a VIDEO type asset. */
export type WalmartGetallassetsVideoAssetDetailPayload = {
	/** Discriminator field identifying this as a VIDEO asset. */
	mediaType?: string | null;
	/** Closed caption tracks associated with the video. May be empty if no captions are available. */
	richMediaClosedCaption?: Array<{
		/** Human-readable language name for this caption track. */
		richMediaCaptionLanguage?: string | null;
		/** URL of the closed caption file in `.vtt` format. */
		richMediaVideoClosedCaptionUrl?: string | null;
	}> | null;
	/** URL of the video asset file. */
	richMediaVideoAssetUrl?: string | null;
	/** Category classifying the type of video content. */
	richMediaVideoCategory?: string | null;
	/** Display title of the video. */
	richMediaVideoTitle?: string | null;
	/** URL of the video thumbnail image. */
	richMediaVideoThumbnailUrl?: string | null;
};

/** Additional variant group information if the item is of type Variant */
export type WalmartGetallitemsVariantGroupInfo = {
	/** Returns true if the item is a primary variant */
	isPrimary?: boolean | null;
	/** The list of variant attributes used to create the variant item. Walmart's spec types it as one object; the live API returns an array of { name, value }, so both are accepted. */
	groupingAttributes?:
		| (
				| Array<{
						/** Returns true if the item is a primary variant */
						name?: string | null;
						/** The list of variant attributes used to create the variant item */
						value?: string | null;
				  }>
				| {
						/** Returns true if the item is a primary variant */
						name?: string | null;
						/** The list of variant attributes used to create the variant item */
						value?: string | null;
				  }
		  )
		| null;
	primary?: boolean | null;
};

/** An additional attribute associated with the order line that is not captured in the standard fields. */
export type WalmartGetallordersMiscAttributeDetail = {
	/** The attribute key. */
	key?: string | null;
	/** The attribute's value. */
	value?: string | null;
};

export type WalmartGetallordersMiscAttributeGroup =
	| WalmartGetallordersPetDetailsGroup
	| WalmartGetallordersVirtualPackGroup
	| WalmartGetallordersVehicleDetailsGroup;

/** A single miscellaneous attribute group. */
export type WalmartGetallordersPetDetailsGroup = {
	/** Name that identifies this group of attributes. */
	name?: string | null;
	/** The details attribute is a key part of the API response that provides additional information regarding a particular entity, such as orders, items, or fulfillment. The details attribute is generally designed to encapsulate more specific or granular data for an API request or response. */
	details?: {
		/** List of key-value pairs that define the attributes for this group. */
		detail?: Array<WalmartGetallordersMiscAttributeDetail> | null;
	} | null;
};

/** Object specifying the shipping carrier. Use the predefined carrier code or provide a custom name via `otherCarrier` (if used, `trackingURL` is required).. */
export type WalmartGetallordersShippingCarrierNameType = {
	/** Custom name for a shipping carrier when the carrier is not one of the predefined options; if used, a valid `trackingURL` must also be provided. */
	otherCarrier?: string | null;
	/** The package shipment carrier. Valid entries are: `UPS`, `USPS`, `FedEx`, `Airborne`, `OnTrac`, `DHL Ecommerce - US`, `DHL`, `LS`, `UDS`, `UPSMI`, `FDX`, `PILOT`, `ESTES`, `SAIA`, `FDS Express`, `Seko Worldwide`, `HIT Delivery`, `FEDEXSP`, `RL Carriers`, `Metropolitan Warehouse & Delivery`,… */
	carrier?: string | null;
};

/** A single miscellaneous attribute group. */
export type WalmartGetallordersVehicleDetailsGroup = {
	/** Name that identifies this group of attributes. */
	name?: string | null;
	/** The details attribute is a key part of the API response that provides additional information regarding a particular entity, such as orders, items, or fulfillment. The details attribute is generally designed to encapsulate more specific or granular data for an API request or response. */
	details?: {
		/** List of key-value pairs that define the attributes for this group. */
		detail?: Array<{
			/** The attribute key. */
			key?: string | null;
			/** The attribute's value. `VEHICLE_YEAR` is the 4-digit model year (for example, '2024'). `VEHICLE_MAKE` is the manufacturer name (for example, 'Toyota'). `VEHICLE_MODEL` is the model name (for example, 'Camry'). `VEHICLE_TRIM` is the trim level (for example, 'SE'). `VEHICLE_ENGINE` is the engine… */
			value?: string | null;
		}> | null;
	} | null;
};

/** Miscellaneous attributes for a virtual pack order line. */
export type WalmartGetallordersVirtualPackGroup = {
	/** Name of the virtual pack attribute group. */
	name?: string | null;
	/** Additional virtual pack details, including bundle quantity, component quantity, offer ID, and product URL. */
	details?: {
		/** List of key-value pairs that define the virtual pack attributes. */
		detail?: Array<{
			/** Detail key for the virtual pack. */
			key?: string | null;
			/** Detail value for the selected key. - `VIRTUAL_PACK_UNITS_ORDERED`: Total number of units ordered for the virtual pack. - `VIRTUAL_PACK_SIZE`: Number of individual items comprising the virtual pack. - `VIRTUAL_PACK_OFFER_ID`: Offer identifier for the virtual pack. - `VIRTUAL_PACK_PRODUCT_URL`:… */
			value?: string | null;
		}> | null;
	} | null;
};

/** An additional attribute associated with the order line that is not captured in the standard fields. */
export type WalmartGetallreleasedordersMiscAttributeDetail = {
	/** The attribute key. */
	key?: string | null;
	/** The attribute's value. */
	value?: string | null;
};

export type WalmartGetallreleasedordersMiscAttributeGroup =
	| WalmartGetallreleasedordersPetDetailsGroup
	| WalmartGetallreleasedordersVirtualPackGroup
	| WalmartGetallreleasedordersVehicleDetailsGroup;

/** A single miscellaneous attribute group. */
export type WalmartGetallreleasedordersPetDetailsGroup = {
	/** Name that identifies this group of attributes. */
	name?: string | null;
	/** The details attribute is a key part of the API response that provides additional information regarding a particular entity, such as orders, items, or fulfillment. The details attribute is generally designed to encapsulate more specific or granular data for an API request or response. */
	details?: {
		/** List of key-value pairs that define the attributes for this group. */
		detail?: Array<WalmartGetallreleasedordersMiscAttributeDetail> | null;
	} | null;
};

/** Object specifying the shipping carrier. Use the predefined carrier code or provide a custom name via `otherCarrier` (if used, `trackingURL` is required).. */
export type WalmartGetallreleasedordersShippingCarrierNameType = {
	/** Custom name for a shipping carrier when the carrier is not one of the predefined options; if used, a valid `trackingURL` must also be provided. */
	otherCarrier?: string | null;
	/** The package shipment carrier. Valid entries are: `UPS`, `USPS`, `FedEx`, `Airborne`, `OnTrac`, `DHL Ecommerce - US`, `DHL`, `LS`, `UDS`, `UPSMI`, `FDX`, `PILOT`, `ESTES`, `SAIA`, `FDS Express`, `Seko Worldwide`, `HIT Delivery`, `FEDEXSP`, `RL Carriers`, `Metropolitan Warehouse & Delivery`,… */
	carrier?: string | null;
};

/** A single miscellaneous attribute group. */
export type WalmartGetallreleasedordersVehicleDetailsGroup = {
	/** Name that identifies this group of attributes. */
	name?: string | null;
	/** The details attribute is a key part of the API response that provides additional information regarding a particular entity, such as orders, items, or fulfillment. The details attribute is generally designed to encapsulate more specific or granular data for an API request or response. */
	details?: {
		/** List of key-value pairs that define the attributes for this group. */
		detail?: Array<{
			/** The attribute key. */
			key?: string | null;
			/** The attribute's value. `VEHICLE_YEAR` is the 4-digit model year (for example, '2024'). `VEHICLE_MAKE` is the manufacturer name (for example, 'Toyota'). `VEHICLE_MODEL` is the model name (for example, 'Camry'). `VEHICLE_TRIM` is the trim level (for example, 'SE'). `VEHICLE_ENGINE` is the engine… */
			value?: string | null;
		}> | null;
	} | null;
};

/** Miscellaneous attributes for a virtual pack order line. */
export type WalmartGetallreleasedordersVirtualPackGroup = {
	/** Name of the virtual pack attribute group. */
	name?: string | null;
	/** Additional virtual pack details, including bundle quantity, component quantity, offer ID, and product URL. */
	details?: {
		/** List of key-value pairs that define the virtual pack attributes. */
		detail?: Array<{
			/** Detail key for the virtual pack. */
			key?: string | null;
			/** Detail value for the selected key. - `VIRTUAL_PACK_UNITS_ORDERED`: Total number of units ordered for the virtual pack. - `VIRTUAL_PACK_SIZE`: Number of individual items comprising the virtual pack. - `VIRTUAL_PACK_OFFER_ID`: Offer identifier for the virtual pack. - `VIRTUAL_PACK_PRODUCT_URL`:… */
			value?: string | null;
		}> | null;
	} | null;
};

export type WalmartGetanitem2SellerItem = {
	/** Stock keeping unit (SKU) identifier assigned to the item. */
	sku?: string | null;
	/** Seller-specified, alphanumeric product name. */
	productName?: string | null;
	/** Product type. */
	productType?: string | null;
	/** Condition of the product (Such as `NEW` or `REFURBISHED`). */
	condition?: string | null;
	price?: {
		/** Product price. */
		amount?: number | string | null;
		/** Price currency. */
		currency?: string | null;
	} | null;
};

/** Additional variant group information if the item is of type Variant */
export type WalmartGetanitemVariantGroupInfo = {
	/** Returns true if the item is a primary variant */
	isPrimary?: boolean | null;
	/** The list of variant attributes used to create the variant item. Walmart's spec types it as one object; the live API returns an array of { name, value }, so both are accepted. */
	groupingAttributes?:
		| (
				| Array<{
						/** Returns true if the item is a primary variant */
						name?: string | null;
						/** The list of variant attributes used to create the variant item */
						value?: string | null;
				  }>
				| {
						/** Returns true if the item is a primary variant */
						name?: string | null;
						/** The list of variant attributes used to create the variant item */
						value?: string | null;
				  }
		  )
		| null;
	primary?: boolean | null;
};

/** An additional attribute associated with the order line that is not captured in the standard fields. */
export type WalmartGetanorderMiscAttributeDetail = {
	/** The attribute key. */
	key?: string | null;
	/** The attribute's value. */
	value?: string | null;
};

export type WalmartGetanorderMiscAttributeGroup =
	| WalmartGetanorderPetDetailsGroup
	| WalmartGetanorderVirtualPackGroup
	| WalmartGetanorderVehicleDetailsGroup;

/** A single miscellaneous attribute group. */
export type WalmartGetanorderPetDetailsGroup = {
	/** Name that identifies this group of attributes. */
	name?: string | null;
	/** The details attribute is a key part of the API response that provides additional information regarding a particular entity, such as orders, items, or fulfillment. The details attribute is generally designed to encapsulate more specific or granular data for an API request or response. */
	details?: {
		/** List of key-value pairs that define the attributes for this group. */
		detail?: Array<WalmartGetanorderMiscAttributeDetail> | null;
	} | null;
};

/** Object specifying the shipping carrier. Use the predefined carrier code or provide a custom name via `otherCarrier` (if used, `trackingURL` is required).. */
export type WalmartGetanorderShippingCarrierNameType = {
	/** Custom name for a shipping carrier when the carrier is not one of the predefined options; if used, a valid `trackingURL` must also be provided. */
	otherCarrier?: string | null;
	/** The package shipment carrier. Valid entries are: `UPS`, `USPS`, `FedEx`, `Airborne`, `OnTrac`, `DHL Ecommerce - US`, `DHL`, `LS`, `UDS`, `UPSMI`, `FDX`, `PILOT`, `ESTES`, `SAIA`, `FDS Express`, `Seko Worldwide`, `HIT Delivery`, `FEDEXSP`, `RL Carriers`, `Metropolitan Warehouse & Delivery`,… */
	carrier?: string | null;
};

/** A single miscellaneous attribute group. */
export type WalmartGetanorderVehicleDetailsGroup = {
	/** Name that identifies this group of attributes. */
	name?: string | null;
	/** The details attribute is a key part of the API response that provides additional information regarding a particular entity, such as orders, items, or fulfillment. The details attribute is generally designed to encapsulate more specific or granular data for an API request or response. */
	details?: {
		/** List of key-value pairs that define the attributes for this group. */
		detail?: Array<{
			/** The attribute key. */
			key?: string | null;
			/** The attribute's value. `VEHICLE_YEAR` is the 4-digit model year (for example, '2024'). `VEHICLE_MAKE` is the manufacturer name (for example, 'Toyota'). `VEHICLE_MODEL` is the model name (for example, 'Camry'). `VEHICLE_TRIM` is the trim level (for example, 'SE'). `VEHICLE_ENGINE` is the engine… */
			value?: string | null;
		}> | null;
	} | null;
};

/** Miscellaneous attributes for a virtual pack order line. */
export type WalmartGetanorderVirtualPackGroup = {
	/** Name of the virtual pack attribute group. */
	name?: string | null;
	/** Additional virtual pack details, including bundle quantity, component quantity, offer ID, and product URL. */
	details?: {
		/** List of key-value pairs that define the virtual pack attributes. */
		detail?: Array<{
			/** Detail key for the virtual pack. */
			key?: string | null;
			/** Detail value for the selected key. - `VIRTUAL_PACK_UNITS_ORDERED`: Total number of units ordered for the virtual pack. - `VIRTUAL_PACK_SIZE`: Number of individual items comprising the virtual pack. - `VIRTUAL_PACK_OFFER_ID`: Offer identifier for the virtual pack. - `VIRTUAL_PACK_PRODUCT_URL`:… */
			value?: string | null;
		}> | null;
	} | null;
};

/** Contains product restriction information for the recommended item. */
export type WalmartGetassortmentrecommendations1RestrictedProductTypeInfo = {
	/** Indicates whether the item's product type requires seller authorization to sell. */
	isRestricted?: boolean | null;
	/** Seller's current authorization status for the restricted Product Type. | Attribute | Description | Data Type | | --- | ----------- | ------- | | NOT_SUBMITTED | Seller has not submitted an authorization request for this product type. Approval can be requested via Seller Center → Health and… */
	restrictionStatus?: string | null;
	/** For a DENIED authorization request, returns the date when the seller's cool-off period expires and they may become eligible to reapply (for example, 15 Jan, 2027). Once the cool-off period has expired, coolOffExpiryDate is no longer returned and restrictionStatus returns DENIED_CAN_REAPPLY. */
	coolOffExpiryDate?: string | null;
};

/** Contains product restriction information for the recommended item. */
export type WalmartGetassortmentrecommendationvariantsRestrictedProductTypeInfo =
	{
		/** Indicates whether the item's product type requires seller authorization to sell. */
		isRestricted?: boolean | null;
		/** Seller's current authorization status for the restricted Product Type. | Attribute | Description | Data Type | | --- | ----------- | ------- | | NOT_SUBMITTED | Seller has not submitted an authorization request for this product type. Approval can be requested via Seller Center → Health and… */
		restrictionStatus?: string | null;
		/** For a DENIED authorization request, returns the date when the seller's cool-off period expires and they may become eligible to reapply (for example, 15 Jan, 2027). Once the cool-off period has expired, coolOffExpiryDate is no longer returned and restrictionStatus returns DENIED_CAN_REAPPLY. */
		coolOffExpiryDate?: string | null;
	};

export type WalmartGetbillinghistoryBillingHistoryResponse = {
	pagination?: WalmartGetbillinghistoryPagination | null;
	/** List of invoices. */
	data?: Array<WalmartGetbillinghistoryInvoice> | null;
};

/** List of invoices */
export type WalmartGetbillinghistoryInvoice = {
	/** The date when the invoice was generated. */
	invoiceDate?: string | null;
	/** Start date of the billing period. */
	billingDateFrom?: string | null;
	/** End date of the billing period. */
	billingDateTo?: string | null;
	/** Current status of the invoice. */
	status?: string | null;
	/** Total amount charged in the invoice. */
	amount?: number | string | null;
	/** Currency in which the invoice amount is denominated. */
	currency?: string | null;
	/** Payment method used for settling the invoice. */
	paymentMode?: string | null;
};

/** Pagination details */
export type WalmartGetbillinghistoryPagination = {
	/** Page Number */
	pageNo?: number | string | null;
	/** Page Size */
	pageSize?: number | string | null;
	/** Total Count */
	totalCount?: number | string | null;
	/** Total Pages */
	totalPages?: number | string | null;
};

export type WalmartGetcampaigndetailsCampaign = {
	/** Unique identifier for the campaign. */
	campaignId?: string | null;
	/** Name of the campaign. */
	name?: string | null;
	/** Start date of the campaign in 'yyyy-MM-dd' format. */
	startDate?: string | null;
	/** End date of the campaign in 'yyyy-MM-dd' format. */
	endDate?: string | null;
	/** Daily budget allocated for the campaign. */
	dailyBudget?: number | string | null;
	/** Total budget allocated for the campaign. */
	totalBudget?: number | string | null;
	/** Bidding strategy type for the campaign. */
	biddingStrategyType?: string | null;
	/** Target ROAS for the campaign. */
	targetRoas?: number | string | null;
	/** Current status of the campaign. */
	status?: string | null;
	/** Date when the campaign was created in 'yyyy-MM-dd' format. */
	createdDate?: string | null;
};

export type WalmartGetcampaignlevelsummaryCampaign = {
	/** Unique identifier for the campaign. */
	campaignId?: string | null;
	/** Name of the campaign. */
	name?: string | null;
	/** Start date of the campaign in 'yyyy-MM-dd' format. */
	startDate?: string | null;
	/** End date of the campaign in 'yyyy-MM-dd' format. */
	endDate?: string | null;
	/** Daily budget allocated for the campaign. */
	dailyBudget?: number | string | null;
	/** Total budget allocated for the campaign. */
	totalBudget?: number | string | null;
	/** Bidding strategy type for the campaign. */
	biddingStrategyType?: string | null;
	/** Target ROAS for the campaign. */
	targetRoas?: number | string | null;
	/** Current status of the campaign. */
	status?: string | null;
	/** Date when the campaign was created in 'yyyy-MM-dd' format. */
	createdDate?: string | null;
};

export type WalmartGetcampaignlevelsummaryCampaignLevelReportResponse = {
	pagination?: WalmartGetcampaignlevelsummaryPagination | null;
	/** List of campaigns with performance data. */
	data?: Array<WalmartGetcampaignlevelsummaryCampaignReport> | null;
};

/** List of Campaigns with performance data. */
export type WalmartGetcampaignlevelsummaryCampaignReport =
	WalmartGetcampaignlevelsummaryCampaign & {
		/** Unique identifier for the campaign. */
		campaignId?: string | null;
		/** Name of the campaign. */
		name?: string | null;
		/** Start date of the campaign in 'yyyy-MM-dd' format. */
		startDate?: string | null;
		/** End date of the campaign in 'yyyy-MM-dd' format. */
		endDate?: string | null;
		/** Daily budget allocated for the campaign. */
		dailyBudget?: number | string | null;
		/** Total budget allocated for the campaign. */
		totalBudget?: number | string | null;
		/** Bidding strategy type for the campaign. */
		biddingStrategyType?: string | null;
		/** Target ROAS for the campaign. */
		targetRoas?: number | string | null;
		/** Current status of the campaign. */
		status?: string | null;
		/** Date when the campaign was created in 'yyyy-MM-dd' format. */
		createdDate?: string | null;
		traffic?: WalmartGetcampaignlevelsummaryTraffic | null;
	};

/** Pagination details */
export type WalmartGetcampaignlevelsummaryPagination = {
	/** Page Number */
	pageNo?: number | string | null;
	/** Page Size */
	pageSize?: number | string | null;
	/** Total Count */
	totalCount?: number | string | null;
	/** Total Pages */
	totalPages?: number | string | null;
};

/** Performance data of the campaign */
export type WalmartGetcampaignlevelsummaryTraffic = {
	/** The number of times the advertisement was displayed. */
	impressions?: number | string | null;
	/** The number of times the advertisement was clicked. */
	clicks?: number | string | null;
	/** Click-Through Rate (CTR), calculated as clicks divided by impressions. */
	ctr?: number | string | null;
	/** Total amount spent on ads. */
	adspend?: number | string | null;
	/** Cost Per Click (CPC), calculated as ad spend divided by clicks. */
	cpc?: number | string | null;
	/** Gross Merchandise Value (GMV), representing total sales generated. */
	gmv?: number | string | null;
	/** Return on Ad Spend (ROAS), calculated as GMV divided by ad spend. */
	roas?: number | string | null;
};

export type WalmartGeteligibleitemsCatalogueResponse = {
	pagination?: WalmartGeteligibleitemsPagination | null;
	/** List of item details included in the catalog response. */
	data?: Array<WalmartGeteligibleitemsItemDetail> | null;
};

/** List of item details included in the catalog response. */
export type WalmartGeteligibleitemsItemDetail = {
	/** A unique ID which identifies the item. */
	itemId?: string | null;
	/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
	sku?: string | null;
	/** Product ID of the item */
	productId?: string | null;
	/** A seller-specified, alphanumeric string uniquely identifying the product name. */
	productName?: string | null;
	/** Category of the item. */
	categoryName?: string | null;
	/** URL where the item can be viewed. */
	productUrl?: string | null;
	/** URL of the image representing the item. */
	productImageUrl?: string | null;
	/** Recommendation type for the item, indicating how it is recommended for SEM campaigns. */
	recommendationType?: string | null;
};

/** Pagination details */
export type WalmartGeteligibleitemsPagination = {
	/** Page Number */
	pageNo?: number | string | null;
	/** Page Size */
	pageSize?: number | string | null;
	/** Total Count */
	totalCount?: number | string | null;
	/** Total Pages */
	totalPages?: number | string | null;
};

/** Static metadata for an issue type. Provides human-readable information for building diagnostic UIs including issue name, description, severity, remediability, and help links. This metadata is the same for every item — it describes the issue type itself, not a specific occurrence on an item. */
export type WalmartGetissuetypesIssueMetadata = {
	/** Human-readable issue name for UI short headline display. */
	issueName?: string | null;
	/** Issue severity category. - **BLOCKED**: Item cannot be advertised - **LIMITED**: Item has reduced visibility or performance - **NO_ISSUES**: Item has no SEM eligibility issues */
	issueCategory?: string | null;
	/** Whether the partner can remediate this issue. `true` = actionable by partner (show "Fix Now" UI affordance), `false` = requires Walmart or system intervention (informational only). */
	isFixable?: boolean | null;
	/** Human-readable description of the issue with remediation guidance. */
	issueDescription?: string | null;
	/** Help link (Walmart-hosted or Google support) for additional information. May be null if no help link is available for this issue type. */
	learnMoreUrl?: string | null;
};

/** Complete map of all supported issue types keyed by issue type name. Contains metadata for all 61 issue types. Partners should cache this response (TTL: 24 hours) and use it as the authoritative source for issue metadata. */
export type WalmartGetissuetypesIssueTypesResponse = Record<
	string,
	WalmartGetissuetypesIssueMetadata
>;

export type WalmartGetitemlevelsummaryItemLevelReportResponse = {
	pagination?: WalmartGetitemlevelsummaryPagination | null;
	/** List of items with performance data. */
	data?: Array<WalmartGetitemlevelsummaryItemReport> | null;
};

/** List of items with performance data */
export type WalmartGetitemlevelsummaryItemReport = {
	/** A unique ID which identifies the item. */
	itemId?: string | null;
	/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
	sku?: string | null;
	/** Product ID of the item. */
	productId?: string | null;
	/** A seller-specified, alphanumeric string uniquely identifying the product name. */
	productName?: string | null;
	/** Category of the item. */
	categoryName?: string | null;
	/** URL where the item can be viewed. */
	productUrl?: string | null;
	/** URL of the image representing the item. */
	productImageUrl?: string | null;
	/** Status of the item. */
	status?: string | null;
	/** OLQ Score of the item. */
	olqScore?: number | string | null;
	/** Offer Price */
	offerPrice?: number | string | null;
	/** Competitor Price */
	competitorPrice?: number | string | null;
	/** Google Price */
	googlePrice?: number | string | null;
	traffic?: WalmartGetitemlevelsummaryTraffic | null;
};

/** Pagination details */
export type WalmartGetitemlevelsummaryPagination = {
	/** Page Number */
	pageNo?: number | string | null;
	/** Page Size */
	pageSize?: number | string | null;
	/** Total Count */
	totalCount?: number | string | null;
	/** Total Pages */
	totalPages?: number | string | null;
};

/** Performance data of the campaign */
export type WalmartGetitemlevelsummaryTraffic = {
	/** The number of times the advertisement was displayed. */
	impressions?: number | string | null;
	/** The number of times the advertisement was clicked. */
	clicks?: number | string | null;
	/** Click-Through Rate (CTR), calculated as clicks divided by impressions. */
	ctr?: number | string | null;
	/** Total amount spent on ads. */
	adspend?: number | string | null;
	/** Cost Per Click (CPC), calculated as ad spend divided by clicks. */
	cpc?: number | string | null;
	/** Gross Merchandise Value (GMV), representing total sales generated. */
	gmv?: number | string | null;
	/** Return on Ad Spend (ROAS), calculated as GMV divided by ad spend. */
	roas?: number | string | null;
};

export type WalmartGetitemrecommendationsCatalogueResponse = {
	pagination?: WalmartGetitemrecommendationsPagination | null;
	/** List of item details included in the catalog response. */
	data?: Array<WalmartGetitemrecommendationsItemDetail> | null;
};

/** List of item details included in the catalog response. */
export type WalmartGetitemrecommendationsItemDetail = {
	/** A unique ID which identifies the item. */
	itemId?: string | null;
	/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
	sku?: string | null;
	/** Product ID of the item */
	productId?: string | null;
	/** A seller-specified, alphanumeric string uniquely identifying the product name. */
	productName?: string | null;
	/** Category of the item. */
	categoryName?: string | null;
	/** URL where the item can be viewed. */
	productUrl?: string | null;
	/** URL of the image representing the item. */
	productImageUrl?: string | null;
	/** Recommendation type for the item, indicating how it is recommended for SEM campaigns. */
	recommendationType?: string | null;
};

/** Pagination details */
export type WalmartGetitemrecommendationsPagination = {
	/** Page Number */
	pageNo?: number | string | null;
	/** Page Size */
	pageSize?: number | string | null;
	/** Total Count */
	totalCount?: number | string | null;
	/** Total Pages */
	totalPages?: number | string | null;
};

export type WalmartGetitems1SellerItem = {
	/** Stock keeping unit (SKU) identifier assigned to the item. */
	sku?: string | null;
	/** Seller-specified, alphanumeric product name. */
	productName?: string | null;
	/** Product type. */
	productType?: string | null;
	/** Condition of the product (Such as `NEW` or `REFURBISHED`). */
	condition?: string | null;
	price?: {
		/** Product price. */
		amount?: number | string | null;
		/** Price currency. */
		currency?: string | null;
	} | null;
};

export type WalmartGetshipondateAllowedShipDate = {
	/** An allowed ship-on-date in MM/dd/yyyy format. */
	date?: string | null;
	/** The order cutoff time in 24-hour `HH:mm` format (US Pacific time). Orders placed by this time are eligible to ship on the corresponding date. */
	cutoffTime?: string | null;
};

/** Common response for the ship-on-date API */
export type WalmartGetshipondateCommonResponseShipOnDateResponse = {
	data?: WalmartGetshipondateShipOnDateResponse | null;
	errors?: Array<WalmartGetshipondateProblemDetails> | null;
};

/** Problem details for HTTP APIs as defined by RFC 9457. This is the standard error envelope used by all new Ship With Walmart endpoints. */
export type WalmartGetshipondateProblemDetails = {
	/** A URI that identifies the problem type. */
	type?: string | null;
	/** A short, human-readable summary of the problem type. */
	title?: string | null;
	/** The HTTP status code returned by the origin server for this occurrence. */
	status?: number | string | null;
	/** A human-readable explanation of the problem. */
	detail?: string | null;
	/** URI reference identifying the specific occurrence of the problem. */
	instance?: string | null;
	/** A Walmart legacy error response code. This code is a backwards compatible alert and has a runbook lookup. */
	code?: string | null;
};

export type WalmartGetshipondateShipOnDateResponse = {
	/** The default ship-on-date for the order in MM/DD/YYYY format. */
	defaultShipOnDate?: string | null;
	/** The latest ship-on-date for the order in MM/DD/YYYY format. */
	maxShipOnDate?: string | null;
	/** List of allowed ship-on-dates for the fulfillment center. */
	allowedShipDates?: Array<WalmartGetshipondateAllowedShipDate> | null;
};

/** An additional attribute associated with the order line that is not captured in the standard fields. */
export type WalmartRefundorderlinesMiscAttributeDetail = {
	/** The attribute key. */
	key?: string | null;
	/** The attribute's value. */
	value?: string | null;
};

export type WalmartRefundorderlinesMiscAttributeGroup =
	| WalmartRefundorderlinesPetDetailsGroup
	| WalmartRefundorderlinesVirtualPackGroup
	| WalmartRefundorderlinesVehicleDetailsGroup;

/** A single miscellaneous attribute group. */
export type WalmartRefundorderlinesPetDetailsGroup = {
	/** Name that identifies this group of attributes. */
	name?: string | null;
	/** The details attribute is a key part of the API response that provides additional information regarding a particular entity, such as orders, items, or fulfillment. The details attribute is generally designed to encapsulate more specific or granular data for an API request or response. */
	details?: {
		/** List of key-value pairs that define the attributes for this group. */
		detail?: Array<WalmartRefundorderlinesMiscAttributeDetail> | null;
	} | null;
};

/** Object specifying the shipping carrier. Use the predefined carrier code or provide a custom name via `otherCarrier` (if used, `trackingURL` is required).. */
export type WalmartRefundorderlinesShippingCarrierNameType = {
	/** Custom name for a shipping carrier when the carrier is not one of the predefined options; if used, a valid `trackingURL` must also be provided. */
	otherCarrier?: string | null;
	/** The package shipment carrier. Valid entries are: `UPS`, `USPS`, `FedEx`, `Airborne`, `OnTrac`, `DHL Ecommerce - US`, `DHL`, `LS`, `UDS`, `UPSMI`, `FDX`, `PILOT`, `ESTES`, `SAIA`, `FDS Express`, `Seko Worldwide`, `HIT Delivery`, `FEDEXSP`, `RL Carriers`, `Metropolitan Warehouse & Delivery`,… */
	carrier?: string | null;
};

/** A single miscellaneous attribute group. */
export type WalmartRefundorderlinesVehicleDetailsGroup = {
	/** Name that identifies this group of attributes. */
	name?: string | null;
	/** The details attribute is a key part of the API response that provides additional information regarding a particular entity, such as orders, items, or fulfillment. The details attribute is generally designed to encapsulate more specific or granular data for an API request or response. */
	details?: {
		/** List of key-value pairs that define the attributes for this group. */
		detail?: Array<{
			/** The attribute key. */
			key?: string | null;
			/** The attribute's value. `VEHICLE_YEAR` is the 4-digit model year (for example, '2024'). `VEHICLE_MAKE` is the manufacturer name (for example, 'Toyota'). `VEHICLE_MODEL` is the model name (for example, 'Camry'). `VEHICLE_TRIM` is the trim level (for example, 'SE'). `VEHICLE_ENGINE` is the engine… */
			value?: string | null;
		}> | null;
	} | null;
};

/** Miscellaneous attributes for a virtual pack order line. */
export type WalmartRefundorderlinesVirtualPackGroup = {
	/** Name of the virtual pack attribute group. */
	name?: string | null;
	/** Additional virtual pack details, including bundle quantity, component quantity, offer ID, and product URL. */
	details?: {
		/** List of key-value pairs that define the virtual pack attributes. */
		detail?: Array<{
			/** Detail key for the virtual pack. */
			key?: string | null;
			/** Detail value for the selected key. - `VIRTUAL_PACK_UNITS_ORDERED`: Total number of units ordered for the virtual pack. - `VIRTUAL_PACK_SIZE`: Number of individual items comprising the virtual pack. - `VIRTUAL_PACK_OFFER_ID`: Offer identifier for the virtual pack. - `VIRTUAL_PACK_PRODUCT_URL`:… */
			value?: string | null;
		}> | null;
	} | null;
};

/** Response returned upon successful feed submission. */
export type WalmartRichmediaoperationFeedResponse = {
	/** Unique identifier for the submitted feed job. Use this to check feed processing status. */
	feedId?: string | null;
};

/** An actionable recommendation for a campaign. Includes the recommendation type, suggested value, and projected performance impact at three levels (recommended, minimum, maximum). */
export type WalmartSearchcampaignrecommendationsCampaignRecommendation = {
	/** Recommendation category. - **BUDGET**: Recommended budget adjustment (daily or total) - **BIDDING_STRATEGY**: Recommended change to bidding strategy */
	type?: string | null;
	/** Specific recommendation subtype indicating the optimization action being suggested. Example values include `INCREASE_DAILY_BUDGET` and bidding strategy adjustment actions. */
	subType?: string | null;
	/** The primary recommended value as a string representation. For budget recommendations, this is the suggested new budget amount. */
	recommendedValue?: string | null;
	recommendedValueImpact?: WalmartSearchcampaignrecommendationsRecommendedValueImpact | null;
};

/** Search response containing paginated campaign-level recommendations and pagination metadata. Each campaign in the `data` array includes its current settings (bidding strategy, target ROAS, daily budget) and an array of actionable recommendations with projected performance impact. */
export type WalmartSearchcampaignrecommendationsCampaignRecommendationsSearchResponse =
	{
		pagination?: WalmartSearchcampaignrecommendationsDiagnosticPagination | null;
		/** Paginated list of campaign-level suggestions. Each campaign appears once with all its recommendations. Empty array when no campaigns match the search criteria. */
		data?: Array<WalmartSearchcampaignrecommendationsCampaignSuggestion> | null;
	};

/** Campaign-level suggestion containing current campaign settings and an array of actionable recommendations. */
export type WalmartSearchcampaignrecommendationsCampaignSuggestion = {
	/** Unique campaign identifier. */
	campaignId?: string | null;
	/** Human-readable campaign name. */
	name?: string | null;
	/** Current bidding strategy type configured for the campaign (For example, `TARGET_ROAS`, `MAXIMIZE_CLICKS`). */
	biddingStrategyType?: string | null;
	/** Current target Return on Ad Spend (ROAS) configured for the campaign. Only applicable when `biddingStrategyType` is `TARGET_ROAS`. */
	targetRoas?: number | string | null;
	/** Current daily budget configured for the campaign (in USD). */
	dailyBudget?: number | string | null;
	/** List of actionable recommendations for this campaign. Each recommendation includes the type, recommended value, and projected performance impact. */
	campaignRecommendations?: Array<WalmartSearchcampaignrecommendationsCampaignRecommendation> | null;
};

/** Pagination metadata for navigating through search results. Includes `hasNextPage` and `hasPreviousPage` boolean flags for convenient pagination control in UIs. */
export type WalmartSearchcampaignrecommendationsDiagnosticPagination = {
	/** Current page number (0-based). Calculated as: offset / limit */
	pageNo?: number | string | null;
	/** Number of items per page (same as `limit` in request). */
	pageSize?: number | string | null;
	/** Total number of items matching the search criteria across all pages. */
	totalCount?: number | string | null;
	/** Total number of pages available. Calculated as: ceil(totalCount / pageSize). */
	totalPages?: number | string | null;
	/** `true` if more pages exist after the current page. */
	hasNextPage?: boolean | null;
	/** `true` if pages exist before the current page. */
	hasPreviousPage?: boolean | null;
};

/** A single recommendation option with its projected performance impact. */
export type WalmartSearchcampaignrecommendationsImpactOption = {
	/** The recommended value for this option (For example, suggested daily budget amount in USD). */
	value?: number | string | null;
	/** Projected change in ad spend (in USD) if this option is applied. */
	adspendChange?: number | string | null;
	/** Projected change in number of clicks if this option is applied. */
	clicksChange?: number | string | null;
	/** Projected change in number of impressions if this option is applied. */
	impressionsChange?: number | string | null;
	/** `true` if this is the primary recommended option. Only one option within a `RecommendedValueImpact` will have `isRecommended: true`. */
	isRecommended?: boolean | null;
};

/** Projected performance impact of the recommendation at three levels. - **recommended**: The optimal suggested value (marked `isRecommended: true`) - **minRecommendation**: A conservative lower-bound option. May be `null` if not applicable. - **maxRecommendation**: An aggressive upper-bound… */
export type WalmartSearchcampaignrecommendationsRecommendedValueImpact = {
	/** The optimal recommended option. Always present and marked with `isRecommended: true`. */
	recommended?: WalmartSearchcampaignrecommendationsImpactOption | null;
	/** Conservative lower-bound recommendation option. May be `null` when a minimum option is not applicable. */
	minRecommendation?: WalmartSearchcampaignrecommendationsImpactOption | null;
	/** Aggressive upper-bound recommendation option. May be `null` when a maximum option is not applicable. */
	maxRecommendation?: WalmartSearchcampaignrecommendationsImpactOption | null;
};

/** Item-level diagnostic data including product details, campaign associations, overall item status, and list of issues. Each `ActiveItemIssues` object appears **once** per unique `offerId`. The `campaignAssociations` array lists all campaigns the item belongs to. Issues are **item-level**, not… */
export type WalmartSearchitemissuesActiveItemIssues = {
	/** Unique offer identifier. Enables deep-linking, correlation with partner inventory systems, and disambiguation of items across campaigns. */
	offerId?: string | null;
	/** Walmart catalog item identifier (numeric string). Shared across sellers offering the same product. */
	itemId?: string | null;
	/** Partner-assigned Stock Keeping Unit. Always the partner's own SKU, never a Walmart-assigned value. */
	sku?: string | null;
	/** Product image URL. */
	productImageUrl?: string | null;
	/** Product display name. */
	productName?: string | null;
	/** List of all campaigns this item is associated with. A single item may participate in multiple campaigns. */
	campaignAssociations?: Array<WalmartSearchitemissuesCampaignRef> | null;
	/** Overall SEM eligibility status derived from all issues affecting this item. - **NO_ISSUES**: Item has no SEM issues and can be advertised on search engines with full visibility - **LIMITED**: Item has issues that reduce its visibility or performance in Search Engine Marketing - **BLOCKED**: Item… */
	issueCategory?: string | null;
	/** Link to item on Walmart.com. */
	productUrl?: string | null;
	/** List of issues affecting this item. Each issue contains an `issueType` that can be used as a lookup key into the issue metadata returned by the `GET /item-issues/issue-types` endpoint. Empty array when item has no issues. */
	issues?: Array<WalmartSearchitemissuesIssue> | null;
};

/** Campaign association reference. Represents a campaign that an item belongs to. A single item can appear in multiple campaigns. */
export type WalmartSearchitemissuesCampaignRef = {
	/** Campaign identifier. */
	campaignId?: string | null;
	/** Human-readable campaign name. */
	campaignName?: string | null;
};

/** Pagination metadata for navigating through search results. Includes `hasNextPage` and `hasPreviousPage` boolean flags for convenient pagination control in UIs. */
export type WalmartSearchitemissuesDiagnosticPagination = {
	/** Current page number (0-based). Calculated as: offset / limit */
	pageNo?: number | string | null;
	/** Number of items per page (same as `limit` in request). */
	pageSize?: number | string | null;
	/** Total number of items matching the search criteria across all pages. */
	totalCount?: number | string | null;
	/** Total number of pages available. Calculated as: ceil(totalCount / pageSize). */
	totalPages?: number | string | null;
	/** `true` if more pages exist after the current page. */
	hasNextPage?: boolean | null;
	/** `true` if pages exist before the current page. */
	hasPreviousPage?: boolean | null;
};

/** Issue affecting an item. Contains the issue type identifier only. The `issueType` serves as a lookup key into the issue metadata returned by the `GET /item-issues/issue-types` reference endpoint. All static metadata (name, description, category, fixability, help links) lives in that endpoint's… */
export type WalmartSearchitemissuesIssue = {
	/** Lookup key into the issue metadata returned by the `GET /item-issues/issue-types` endpoint. Maps to one of the supported issue type enum values. */
	issueType?: string | null;
};

/** Search response containing paginated item-level diagnostics and pagination metadata. Each item's `issues` array contains `issueType` values as lightweight lookup keys. Partners should use the dedicated `GET /item-issues/issue-types` endpoint to retrieve complete issue metadata (name,… */
export type WalmartSearchitemissuesItemDiagnosticSearchResponse = {
	pagination?: WalmartSearchitemissuesDiagnosticPagination | null;
	/** Paginated list of item-level diagnostics. Each item appears once per unique `offerId` with all campaign associations. Empty array when no items match the search criteria. */
	data?: Array<WalmartSearchitemissuesActiveItemIssues> | null;
};

/** An additional attribute associated with the order line that is not captured in the standard fields. */
export type WalmartShippingupdatesMiscAttributeDetail = {
	/** The attribute key. */
	key?: string | null;
	/** The attribute's value. */
	value?: string | null;
};

export type WalmartShippingupdatesMiscAttributeGroup =
	| WalmartShippingupdatesPetDetailsGroup
	| WalmartShippingupdatesVirtualPackGroup
	| WalmartShippingupdatesVehicleDetailsGroup;

/** A single miscellaneous attribute group. */
export type WalmartShippingupdatesPetDetailsGroup = {
	/** Name that identifies this group of attributes. */
	name?: string | null;
	/** The details attribute is a key part of the API response that provides additional information regarding a particular entity, such as orders, items, or fulfillment. The details attribute is generally designed to encapsulate more specific or granular data for an API request or response. */
	details?: {
		/** List of key-value pairs that define the attributes for this group. */
		detail?: Array<WalmartShippingupdatesMiscAttributeDetail> | null;
	} | null;
};

/** Object specifying the shipping carrier. Use the predefined carrier code or provide a custom name via `otherCarrier` (if used, `trackingURL` is required).. */
export type WalmartShippingupdatesShippingCarrierNameType = {
	/** Custom name for a shipping carrier when the carrier is not one of the predefined options; if used, a valid `trackingURL` must also be provided. */
	otherCarrier?: string | null;
	/** The package shipment carrier. Valid entries are: `UPS`, `USPS`, `FedEx`, `Airborne`, `OnTrac`, `DHL Ecommerce - US`, `DHL`, `LS`, `UDS`, `UPSMI`, `FDX`, `PILOT`, `ESTES`, `SAIA`, `FDS Express`, `Seko Worldwide`, `HIT Delivery`, `FEDEXSP`, `RL Carriers`, `Metropolitan Warehouse & Delivery`,… */
	carrier?: string | null;
};

/** A single miscellaneous attribute group. */
export type WalmartShippingupdatesVehicleDetailsGroup = {
	/** Name that identifies this group of attributes. */
	name?: string | null;
	/** The details attribute is a key part of the API response that provides additional information regarding a particular entity, such as orders, items, or fulfillment. The details attribute is generally designed to encapsulate more specific or granular data for an API request or response. */
	details?: {
		/** List of key-value pairs that define the attributes for this group. */
		detail?: Array<{
			/** The attribute key. */
			key?: string | null;
			/** The attribute's value. `VEHICLE_YEAR` is the 4-digit model year (for example, '2024'). `VEHICLE_MAKE` is the manufacturer name (for example, 'Toyota'). `VEHICLE_MODEL` is the model name (for example, 'Camry'). `VEHICLE_TRIM` is the trim level (for example, 'SE'). `VEHICLE_ENGINE` is the engine… */
			value?: string | null;
		}> | null;
	} | null;
};

/** Miscellaneous attributes for a virtual pack order line. */
export type WalmartShippingupdatesVirtualPackGroup = {
	/** Name of the virtual pack attribute group. */
	name?: string | null;
	/** Additional virtual pack details, including bundle quantity, component quantity, offer ID, and product URL. */
	details?: {
		/** List of key-value pairs that define the virtual pack attributes. */
		detail?: Array<{
			/** Detail key for the virtual pack. */
			key?: string | null;
			/** Detail value for the selected key. - `VIRTUAL_PACK_UNITS_ORDERED`: Total number of units ordered for the virtual pack. - `VIRTUAL_PACK_SIZE`: Number of individual items comprising the virtual pack. - `VIRTUAL_PACK_OFFER_ID`: Offer identifier for the virtual pack. - `VIRTUAL_PACK_PRODUCT_URL`:… */
			value?: string | null;
		}> | null;
	} | null;
};

export type WalmartSimulatereturnCharge = {
	/** Category of the charge. */
	chargeCategory?: string | null;
	/** Name of the charge. */
	chargeName?: string | null;
	chargePerUnit?: WalmartSimulatereturnCurrencyAmount | null;
	/** Whether this charge is a discount. */
	isDiscount?: boolean | null;
	/** Whether this charge is billable. */
	isBillable?: boolean | null;
	tax?: Array<WalmartSimulatereturnTax> | null;
	excessCharge?: WalmartSimulatereturnCurrencyAmount | null;
	references?: Array<WalmartSimulatereturnReference> | null;
};

export type WalmartSimulatereturnChargeTotal = {
	/** Name of the charge total. */
	name?: string | null;
	value?: WalmartSimulatereturnCurrencyAmount | null;
};

export type WalmartSimulatereturnCurrencyAmount = {
	/** Monetary amount. */
	currencyAmount?: number | string | null;
	/** Currency code. */
	currencyUnit?: string | null;
};

export type WalmartSimulatereturnCurrentTrackingStatus = {
	/** Tracking status. */
	status?: string | null;
	/** Timestamp of status. */
	statusTime?: string | null;
	/** Current refund status. */
	currentRefundStatus?: string | null;
	quantity?: WalmartSimulatereturnQuantity | null;
};

export type WalmartSimulatereturnCustomerName = {
	/** Customer first name. */
	firstName?: string | null;
	/** Customer last name. */
	lastName?: string | null;
};

export type WalmartSimulatereturnItem = {
	/** Stock Keeping Unit (SKU) identifier assigned to the item. */
	sku?: string | null;
	/** Item condition. */
	condition?: string | null;
	/** Name of the product. */
	productName?: string | null;
	itemWeight?: WalmartSimulatereturnItemWeight | null;
};

/** Item return settings (reserved for future use). */
export type WalmartSimulatereturnItemReturnSetting = Record<
	string,
	WalmartJsonValue
>;

export type WalmartSimulatereturnItemWeight = {
	/** Unit of weight measurement. */
	unitOfMeasure?: string | null;
	/** Weight value in the specified unit. */
	measurementValue?: number | string | null;
};

export type WalmartSimulatereturnQuantity = {
	/** Unit of measurement. */
	unitOfMeasure?: string | null;
	/** Quantity value in the specified unit. */
	measurementValue?: number | string | null;
};

export type WalmartSimulatereturnReference = {
	/** Reference name. */
	name?: string | null;
	/** Reference value. */
	value?: string | null;
};

export type WalmartSimulatereturnRefundChannel = {
	/** Name of the refund channel. */
	refundChannelName?: string | null;
	quantity?: WalmartSimulatereturnQuantity | null;
};

export type WalmartSimulatereturnReturnChannel = {
	/** Name of the return channel. */
	channelName?: string | null;
};

export type WalmartSimulatereturnReturnLineGroup = {
	/** Group number. */
	groupNo?: number | string | null;
	returnLines?: Array<Record<string, WalmartJsonValue>> | null;
	labels?: Array<Record<string, WalmartJsonValue>> | null;
	/** Whether physical return is expected for this group. */
	returnExpectedFlag?: boolean | null;
};

/** The created return order. */
export type WalmartSimulatereturnReturnOrder = {
	/** Unique identifier for the return order. */
	returnOrderId?: string | null;
	/** Customer-facing order ID. */
	customerOrderId?: string | null;
	/** Customer email address. */
	customerEmailId?: string | null;
	customerName?: WalmartSimulatereturnCustomerName | null;
	/** Associated purchase order ID. */
	purchaseOrderId?: string | null;
	/** Mode of refund. */
	refundMode?: string | null;
	/** Return order creation date (epoch millis). */
	returnOrderDate?: number | string | null;
	/** Type of return. */
	returnType?: string | null;
	/** Customer order ID for the replacement order. */
	replacementCustomerOrderId?: string | null;
	/** Deadline to complete the return. */
	returnByDate?: string | null;
	totalRefundAmount?: WalmartSimulatereturnCurrencyAmount | null;
	returnLineGroups?: Array<WalmartSimulatereturnReturnLineGroup> | null;
	returnOrderLines?: Array<WalmartSimulatereturnReturnOrderLine> | null;
	returnChannel?: WalmartSimulatereturnReturnChannel | null;
};

export type WalmartSimulatereturnReturnOrderLine = {
	/** Return order line number. */
	returnOrderLineNumber?: number | string | null;
	/** Original sales order line number */
	salesOrderLineNumber?: number | string | null;
	returnReason?: WalmartSimulatereturnReturnReason | null;
	/** Additional return description. */
	returnDescription?: string | null;
	/** Associated purchase order ID. */
	purchaseOrderId?: string | null;
	/** Seller's custom order identifier. */
	sellerOrderId?: string | null;
	/** Purchase order line number. */
	purchaseOrderLineNumber?: number | string | null;
	/** Whether this is an exception return. */
	isReturnForException?: boolean | null;
	/** Type of exception item. */
	exceptionItemType?: string | null;
	/** Reason for recharge. */
	rechargeReason?: string | null;
	/** Reason for return cancellation. */
	returnCancellationReason?: string | null;
	item?: WalmartSimulatereturnItem | null;
	charges?: Array<WalmartSimulatereturnCharge> | null;
	unitPrice?: WalmartSimulatereturnCurrencyAmount | null;
	chargeTotals?: Array<WalmartSimulatereturnChargeTotal> | null;
	/** Current delivery status of the order line. */
	currentDeliveryStatus?: string | null;
	/** Current refund status. */
	currentRefundStatus?: string | null;
	currentTrackingStatuses?: Array<WalmartSimulatereturnCurrentTrackingStatus> | null;
	refundChannels?: Array<WalmartSimulatereturnRefundChannel> | null;
	/** Quantity eligible for cancellation. */
	cancellableQty?: number | string | null;
	quantity?: WalmartSimulatereturnQuantity | null;
	/** Whether physical return of item is expected. */
	returnExpectedFlag?: boolean | null;
	/** Whether this is a fast replacement return. */
	isFastReplacement?: boolean | null;
	/** Whether customer can keep the item. */
	isKeepIt?: boolean | null;
	/** Whether this is the last item in the return. */
	lastItem?: boolean | null;
	/** Quantity already refunded. */
	refundedQty?: number | string | null;
	/** Quantity eligible for recharge. */
	rechargeableQty?: number | string | null;
	/** Entity covering the refund. */
	refundCoveredBy?: string | null;
	returnTrackingDetail?: Array<WalmartSimulatereturnReturnTrackingDetail> | null;
	/** Current status of the return line. */
	status?: string | null;
	/** Timestamp of the current status. */
	statusTime?: string | null;
	itemReturnSettings?: Array<WalmartSimulatereturnItemReturnSetting> | null;
};

/** Reason for initiating the return. */
export type WalmartSimulatereturnReturnReason = string;

export type WalmartSimulatereturnReturnTrackingDetail = {
	/** Sequence number of the tracking event. */
	sequenceNo?: number | string | null;
	/** Event tag. */
	eventTag?: string | null;
	/** Human-readable event description. */
	eventDescription?: string | null;
	/** Timestamp of the event. */
	eventTime?: string | null;
	references?: Array<WalmartSimulatereturnReference> | null;
};

export type WalmartSimulatereturnTax = {
	/** Name of the tax. */
	taxName?: string | null;
	excessTax?: WalmartSimulatereturnCurrencyAmount | null;
	taxPerUnit?: WalmartSimulatereturnCurrencyAmount | null;
};

export type WalmartStopcampaignCampaignResponse = {
	/** Unique identifier for the campaign. */
	campaignId?: string | null;
};

export type WalmartUpdatecampaignCampaignResponse = {
	/** Unique identifier for the campaign. */
	campaignId?: string | null;
};

export type WalmartUpdatereturnsimulationCharge = {
	/** Category of the charge. */
	chargeCategory?: string | null;
	/** Name of the charge. */
	chargeName?: string | null;
	chargePerUnit?: WalmartUpdatereturnsimulationCurrencyAmount | null;
	/** Whether this charge is a discount. */
	isDiscount?: boolean | null;
	/** Whether this charge is billable. */
	isBillable?: boolean | null;
	tax?: Array<WalmartUpdatereturnsimulationTax> | null;
	excessCharge?: WalmartUpdatereturnsimulationCurrencyAmount | null;
	references?: Array<WalmartUpdatereturnsimulationReference> | null;
};

export type WalmartUpdatereturnsimulationChargeTotal = {
	/** Name of the charge total. */
	name?: string | null;
	value?: WalmartUpdatereturnsimulationCurrencyAmount | null;
};

export type WalmartUpdatereturnsimulationCurrencyAmount = {
	/** Monetary amount. */
	currencyAmount?: number | string | null;
	/** Currency code. */
	currencyUnit?: string | null;
};

export type WalmartUpdatereturnsimulationCurrentTrackingStatus = {
	/** Tracking status. */
	status?: string | null;
	/** Timestamp of status. */
	statusTime?: string | null;
	/** Current refund status. */
	currentRefundStatus?: string | null;
	quantity?: WalmartUpdatereturnsimulationQuantity | null;
};

export type WalmartUpdatereturnsimulationCustomerName = {
	/** Customer first name. */
	firstName?: string | null;
	/** Customer last name. */
	lastName?: string | null;
};

export type WalmartUpdatereturnsimulationItem = {
	/** Stock Keeping Unit (SKU) identifier assigned to the item. */
	sku?: string | null;
	/** Item condition. */
	condition?: string | null;
	/** Name of the product. */
	productName?: string | null;
	itemWeight?: WalmartUpdatereturnsimulationItemWeight | null;
};

/** Item return settings (reserved for future use). */
export type WalmartUpdatereturnsimulationItemReturnSetting = Record<
	string,
	WalmartJsonValue
>;

export type WalmartUpdatereturnsimulationItemWeight = {
	/** Unit of weight measurement. */
	unitOfMeasure?: string | null;
	/** Weight value in the specified unit. */
	measurementValue?: number | string | null;
};

export type WalmartUpdatereturnsimulationQuantity = {
	/** Unit of measurement. */
	unitOfMeasure?: string | null;
	/** Quantity value in the specified unit. */
	measurementValue?: number | string | null;
};

export type WalmartUpdatereturnsimulationReference = {
	/** Reference name. */
	name?: string | null;
	/** Reference value. */
	value?: string | null;
};

export type WalmartUpdatereturnsimulationRefundChannel = {
	/** Name of the refund channel. */
	refundChannelName?: string | null;
	quantity?: WalmartUpdatereturnsimulationQuantity | null;
};

export type WalmartUpdatereturnsimulationReturnChannel = {
	/** Name of the return channel. */
	channelName?: string | null;
};

export type WalmartUpdatereturnsimulationReturnLineGroup = {
	/** Group number. */
	groupNo?: number | string | null;
	returnLines?: Array<Record<string, WalmartJsonValue>> | null;
	labels?: Array<Record<string, WalmartJsonValue>> | null;
	/** Whether physical return is expected for this group. */
	returnExpectedFlag?: boolean | null;
};

/** The created return order. */
export type WalmartUpdatereturnsimulationReturnOrder = {
	/** Unique identifier for the return order. */
	returnOrderId?: string | null;
	/** Customer-facing order ID. */
	customerOrderId?: string | null;
	/** Customer email address. */
	customerEmailId?: string | null;
	customerName?: WalmartUpdatereturnsimulationCustomerName | null;
	/** Associated purchase order ID. */
	purchaseOrderId?: string | null;
	/** Mode of refund. */
	refundMode?: string | null;
	/** Return order creation date (epoch millis). */
	returnOrderDate?: number | string | null;
	/** Type of return. */
	returnType?: string | null;
	/** Customer order ID for the replacement order. */
	replacementCustomerOrderId?: string | null;
	/** Deadline to complete the return. */
	returnByDate?: string | null;
	totalRefundAmount?: WalmartUpdatereturnsimulationCurrencyAmount | null;
	returnLineGroups?: Array<WalmartUpdatereturnsimulationReturnLineGroup> | null;
	returnOrderLines?: Array<WalmartUpdatereturnsimulationReturnOrderLine> | null;
	returnChannel?: WalmartUpdatereturnsimulationReturnChannel | null;
};

export type WalmartUpdatereturnsimulationReturnOrderLine = {
	/** Return order line number. */
	returnOrderLineNumber?: number | string | null;
	/** Original sales order line number */
	salesOrderLineNumber?: number | string | null;
	returnReason?: WalmartUpdatereturnsimulationReturnReason | null;
	/** Additional return description. */
	returnDescription?: string | null;
	/** Associated purchase order ID. */
	purchaseOrderId?: string | null;
	/** Seller's custom order identifier. */
	sellerOrderId?: string | null;
	/** Purchase order line number. */
	purchaseOrderLineNumber?: number | string | null;
	/** Whether this is an exception return. */
	isReturnForException?: boolean | null;
	/** Type of exception item. */
	exceptionItemType?: string | null;
	/** Reason for recharge. */
	rechargeReason?: string | null;
	/** Reason for return cancellation. */
	returnCancellationReason?: string | null;
	item?: WalmartUpdatereturnsimulationItem | null;
	charges?: Array<WalmartUpdatereturnsimulationCharge> | null;
	unitPrice?: WalmartUpdatereturnsimulationCurrencyAmount | null;
	chargeTotals?: Array<WalmartUpdatereturnsimulationChargeTotal> | null;
	/** Current delivery status of the order line. */
	currentDeliveryStatus?: string | null;
	/** Current refund status. */
	currentRefundStatus?: string | null;
	currentTrackingStatuses?: Array<WalmartUpdatereturnsimulationCurrentTrackingStatus> | null;
	refundChannels?: Array<WalmartUpdatereturnsimulationRefundChannel> | null;
	/** Quantity eligible for cancellation. */
	cancellableQty?: number | string | null;
	quantity?: WalmartUpdatereturnsimulationQuantity | null;
	/** Whether physical return of item is expected. */
	returnExpectedFlag?: boolean | null;
	/** Whether this is a fast replacement return. */
	isFastReplacement?: boolean | null;
	/** Whether customer can keep the item. */
	isKeepIt?: boolean | null;
	/** Whether this is the last item in the return. */
	lastItem?: boolean | null;
	/** Quantity already refunded. */
	refundedQty?: number | string | null;
	/** Quantity eligible for recharge. */
	rechargeableQty?: number | string | null;
	/** Entity covering the refund. */
	refundCoveredBy?: string | null;
	returnTrackingDetail?: Array<WalmartUpdatereturnsimulationReturnTrackingDetail> | null;
	/** Current status of the return line. */
	status?: string | null;
	/** Timestamp of the current status. */
	statusTime?: string | null;
	itemReturnSettings?: Array<WalmartUpdatereturnsimulationItemReturnSetting> | null;
};

/** Reason for initiating the return. */
export type WalmartUpdatereturnsimulationReturnReason = string;

export type WalmartUpdatereturnsimulationReturnTrackingDetail = {
	/** Sequence number of the tracking event. */
	sequenceNo?: number | string | null;
	/** Event tag. */
	eventTag?: string | null;
	/** Human-readable event description. */
	eventDescription?: string | null;
	/** Timestamp of the event. */
	eventTime?: string | null;
	references?: Array<WalmartUpdatereturnsimulationReference> | null;
};

export type WalmartUpdatereturnsimulationTax = {
	/** Name of the tax. */
	taxName?: string | null;
	excessTax?: WalmartUpdatereturnsimulationCurrencyAmount | null;
	taxPerUnit?: WalmartUpdatereturnsimulationCurrencyAmount | null;
};

export type WalmartOperationInputs = {
	'advertising.checkEligibility': {
		/** List of filters to apply when checking eligibility. */
		filters: Array<WalmartGeteligibleitemsFilterInput>;
	};
	'advertising.createCampaign': {
		metadata: WalmartCreatecampaignCampaignCreateMetadataInput;
		/** List of operations to perform on campaign items. */
		itemsOperations: Array<WalmartCreatecampaignCampaignItemsOperationInput>;
	};
	'advertising.deleteCampaign': {
		/** Campaign ID of the campaign to be deleted. */
		campaignId: string;
	};
	'advertising.getBillingHistory': {
		page?: WalmartGetbillinghistoryPageInput;
	};
	'advertising.getCampaign': {
		/** Campaign ID of the campaign whose details are to be retrieved. */
		campaignId: string;
	};
	'advertising.getCampaignPerformance': {
		page?: WalmartGetcampaignlevelsummaryPageInput;
		sort?: WalmartGetcampaignlevelsummarySortInput;
		/** Filtering criteria */
		filters?: Array<WalmartGetcampaignlevelsummaryFilterInput>;
	};
	'advertising.getItemPerformance': {
		/** Campaign ID of the campaign whose item-level performance report is to be retrieved. */
		campaignId: string;
		page?: WalmartGetitemlevelsummaryPageInput;
		sort?: WalmartGetitemlevelsummarySortInput;
		/** Filtering criteria */
		filters?: Array<WalmartGetitemlevelsummaryFilterInput>;
	};
	'advertising.listIssueTypes': Record<string, never>;
	'advertising.listRecommendedItems': {
		/** Specifies the maximum number of recommended items to be returned. This value cannot exceed 200. */
		limit?: number;
	};
	'advertising.searchCampaignRecommendations': {
		page?: WalmartSearchcampaignrecommendationsCampaignRecommendationsPageInput;
		sort?: WalmartSearchcampaignrecommendationsRecommendationsSortInput;
		/** List of filters to narrow down results. Multiple filters are combined with AND logic. Each filter field must be specified only once (no duplicates). */
		filters?: Array<WalmartSearchcampaignrecommendationsCampaignRecommendationsFilterInput>;
	};
	'advertising.searchItemIssues': {
		page?: WalmartSearchitemissuesDiagnosticPageInput;
		/** List of filters to narrow down results. Multiple filters are combined using the AND operator. Each filter field must be specified only once (no duplicates). */
		filters?: Array<WalmartSearchitemissuesItemDiagnosticFilterInput>;
	};
	'advertising.stopCampaign': {
		/** Campaign ID of the campaign to be stopped. */
		campaignId: string;
	};
	'advertising.updateCampaign': {
		/** Campaign ID of the campaign to be updated. */
		campaignId: string;
		metadata?: WalmartUpdatecampaignCampaignUpdateMetadataInput;
		/** List of operations to perform on campaign items. */
		itemsOperations?: Array<WalmartUpdatecampaignCampaignItemsOperationInput>;
	};
	'assortment.countByCategory': {
		/** The idempotency key prevents duplicate processing of a mutating request on client retry. */
		idempotencyKey?: string;
		/** | Attribute | Description | Data Type | | --- | ----------- | ------- | | BRAND | To get list of brands which are associated with the assortment recommendations | string | | CATEGORY | To get list of categories which are associated with the assortment recommendations | string | */
		categorizationType: 'BRAND' | 'CATEGORY';
		/** Meta information for the request. */
		meta?: {
			/** Number of records expected in the request */
			limit?: number;
			/** Used for pagination when more than 200 records are retrieved. The nextCursor value of the response includes a marker which needs to be passed in next call which retrieves the next page of results. */
			nextCursor?: string;
		};
		/** Different type of filters can be passed in this object. */
		filterCriteria?: {
			/** To filter with a search text having a word that can be part of the categorization data. */
			searchText?: string;
			/** Filters based on multiple values associated with a specific parameter. No parameter should be repeated. */
			multiValueFilter?: Array<{
				/** | Attribute | Description | Data Type | | --- | ----------- | ------- | | BRAND | To filter based on list of brands which are associated with the assortment recommendations. This is allowed when the categorization type is CATEGORY | string | | CATEGORY | To filter based on list of categories… */
				parameter: 'CATEGORY' | 'BRAND';
				/** A list of values corresponds to the parameter in the filter. The values in the list should not be null or blank. Maximum 7 values are allowed in the list. */
				values?: Array<string>;
			}>;
		};
	};
	'assortment.getTrends': {
		/** Unique ID that is returned in the response of the get recommendations API or in the on-request bulk CSV file */
		recommendationUniqueId: string;
		/** Comma separated list of trends | Attribute | Description | Data Type | | --- | ----------- | ------- | | PRICE_TRENDS | Indicates the price trends for the recommended item in the marketplace currency for rolling 52-weeks/12-months. The data may not be available for all weeks/months. | string | |… */
		trendTypes?: string;
	};
	'assortment.listRecommendations': {
		/** The idempotency key prevents duplicate processing of a mutating request on client retry. */
		idempotencyKey?: string;
		/** | Attribute | Description | Data Type | | --- | ----------- | ------- | | ITEM | To get list of recommended items | string | */
		recommendationType: 'ITEM';
		/** Meta information for the request. */
		meta?: {
			/** Number of records expected in the request */
			limit?: number;
			/** Used for pagination when more than 200 records are retrieved. The nextCursor value of the response includes a marker which needs to be passed in next call which retrieves the next page of results. */
			nextCursor?: string;
		};
		/** Different type of filters can be passed in this object. */
		filterCriteria?: {
			/** To filter with a search text having a word that can be part of the recommended data. */
			searchText?: string;
			/** Filters based on multiple values associated with a specific parameter. No parameter should be repeated. */
			multiValueFilter?: Array<{
				/** | Attribute | Description | Data Type | | --- | ----------- | ------- | | BRAND | To filter based on list of brands which are associated with the assortment recommendations | string | | CATEGORY | To filter based on list of categories which are associated with the assortment recommendations |… */
				parameter: 'BRAND' | 'CATEGORY' | 'PRODUCT_TYPE';
				/** A list of values corresponds to the parameter in the filter. The values in the list should not be null or blank. Maximum size of the list should be 7. */
				values?: Array<string>;
			}>;
			/** Filter based on preset parameters and their associated values is possible with EnumFilter. No parameter should be repeated. */
			enumFilter?: Array<{
				/** To apply an enum filter based on the predefined parameter. | Attribute | Description | Data Type | | --- | ----------- | ------- | | ITEM_AVAILABILITY_STATUS | To filter based on whether the items which are new to Walmart or existing in Walmart. | string | | DEMAND_SALES_TRENDS | Indicates the… */
				parameter?: 'ITEM_AVAILABILITY_STATUS' | 'DEMAND_SALES_TRENDS';
				/** Values correspond to the parameter used to apply filters to the response. The data in values[] are predefined. An OR operator is applied between multiple values. | Attribute | Associated parameter of enumFilter | Description | Data Type | | --- | ----------- | ----------- | ------- | |… */
				values?:
					| 'EXISTING_IN_WALMART'
					| 'NEW_TO_WALMART'
					| 'MOST_SEARCHED_FOR'
					| 'BEST_SELLERS'
					| 'DEAL_ITEMS'
					| 'JAN'
					| 'FEB'
					| 'MAR'
					| 'APR'
					| 'MAY'
					| 'JUN'
					| 'JUL'
					| 'AUG'
					| 'SEP'
					| 'OCT'
					| 'NOV'
					| 'DEC';
			}>;
			/** Filter based on a range with RangeFilter. You must also pass a parameter along with any of the beginning or the ending points or both. No parameter should be repeated. */
			rangeFilter?: Array<{
				/** To apply a range filter based on the predefined parameter. | Attribute | Description | Data Type | | --- | ----------- | ------- | | PRICE | To filter based on the price. | string | */
				parameter?: 'PRICE';
				/** Filter range start */
				from?: string;
				/** Filter range end */
				to?: string;
			}>;
			/** Filters the Top Go-Get Items, which are high-demand, customer-favorite items that sellers should prioritize adding to their Walmart catalog. Set to `true` to return only Top Go-Get Items. */
			isTopGoGetItem?: boolean;
			/** Filter for newly added recommendations. These are high-demand, customer-favorite items added to the recommendation set within the past 30 days. Set to `true` to return only these items. */
			isNewRecommendation?: boolean;
		};
	};
	'assortment.listVariants': {
		/** Primary variant item ID that is returned in the response of get recommendations API or in the on-request bulk CSV file */
		primaryVariantItemId: string;
		/** Used for pagination when more than 200 records are retrieved. The nextCursor value of the response includes a marker which needs to be passed in next call which retrieves the next page of results. */
		nextCursor?: string;
	};
	'assortment.rejectRecommendations': {
		/** The idempotency key prevents duplicate processing of a mutating request on client retry. */
		idempotencyKey?: string;
		/** | Attribute | Description | Data Type | | --- | ----------- | ------- | | ITEM | To reject list of recommended items | string | */
		recommendationType: 'ITEM';
		/** Different type of filters can be passed in this object. */
		filterCriteria?: {
			/** To filter with a search text having a word that can be part of the recommended data. */
			searchText?: string;
			/** Filters based on multiple values associated with a specific parameter. No parameter should be repeated. */
			multiValueFilter?: Array<{
				/** | Attribute | Description | Data Type | | --- | ----------- | ------- | | BRAND | To filter based on list of brands which are associated with the assortment recommendations | string | | CATEGORY | To filter based on list of categories which are associated with the assortment recommendations |… */
				parameter: 'BRAND' | 'CATEGORY' | 'PRODUCT_TYPE';
				/** A list of values corresponds to the parameter in the filter. The values in the list should not be null or blank. Maximum size of the list should be 7. */
				values?: Array<string>;
			}>;
			/** Filter based on preset parameters and their associated values is possible with EnumFilter. No parameter should be repeated. */
			enumFilter?: Array<{
				/** To apply an enum filter based on the predefined parameter. | Attribute | Description | Data Type | | --- | ----------- | ------- | | ITEM_AVAILABILITY_STATUS | To filter based on whether the items which are new to Walmart or existing in Walmart. | string | | DEMAND_SALES_TRENDS | Indicates the… */
				parameter?: 'ITEM_AVAILABILITY_STATUS' | 'DEMAND_SALES_TRENDS';
				/** Values correspond to the parameter for applying filter on the response. The data in values[] are predefined. OR operator is used between the values. | Attribute | Associated parameter of enumFilter | Description | Data Type | | --- | ----------- | ----------- | ------- | | EXISTING_IN_WALMART |… */
				values?:
					| 'EXISTING_IN_WALMART'
					| 'NEW_TO_WALMART'
					| 'MOST_SEARCHED_FOR'
					| 'BEST_SELLERS'
					| 'DEAL_ITEMS'
					| 'JAN'
					| 'FEB'
					| 'MAR'
					| 'APR'
					| 'MAY'
					| 'JUN'
					| 'JUL'
					| 'AUG'
					| 'SEP'
					| 'OCT'
					| 'NOV'
					| 'DEC';
			}>;
			/** Filter based on a range with RangeFilter. You must also pass a parameter along with any of the beginning or the ending points or both. No parameter should be repeated. */
			rangeFilter?: Array<{
				/** To apply a range filter based on the predefined parameter. | Attribute | Description | Data Type | | --- | ----------- | ------- | | PRICE | To filter based on the price. | string | */
				parameter?: 'PRICE';
				/** Filter range start */
				from?: string;
				/** Filter range end */
				to?: string;
			}>;
			/** Filters the Top Go-Get Items, which are high-demand, customer-favorite items that sellers should prioritize adding to their Walmart catalog. Set to `true` to return only Top Go-Get Items. */
			isTopGoGetItem?: boolean;
			/** Filter for newly added recommendations. These are high-demand, customer-favorite items added to the recommendation set within the past 30 days. Set to `true` to return only these items. */
			isNewRecommendation?: boolean;
		};
		/** List of item recommendation unique ids to reject. The size of the list should not exceed 100. You cannot add filter criteria along with the itemRecommendationUniqueIds list */
		itemRecommendationUniqueIds?: Array<string>;
		/** List of rejection codes | Attribute | Description | Data Type | | --- | ----------- | ------- | | ITEM_DISCONTINUED | As a seller, I have discontinued this SKU or stopped carrying this product line | string | | NOT_SELLING_THESE_ITEMS | As a seller, I don’t intend to sell these items on Walmart… */
		rejectionCodes:
			| 'ITEM_DISCONTINUED'
			| 'NOT_SELLING_THESE_ITEMS'
			| 'ITEM_SEASONAL_OR_NOT_RELEVANT'
			| 'COMPETITOR_ITEM'
			| 'NOT_SELLING_THESE_CATEGORIES'
			| 'NOT_AUTHORIZED'
			| 'LIMITED_TO_OTHER_MARKETPLACE'
			| 'NOT_SELLING_THESE_BRANDS'
			| 'ALREADY_SELLING_ON_WALMART'
			| 'ITEM_NOT_PROFITABLE'
			| 'INVENTORY_NOT_AVAILABLE'
			| 'HIGH_LOGISTICS_OR_FULFILLMENT_COST'
			| 'WRONG_PRODUCT_INFO'
			| 'OTHER_REASON';
		/** Custom rejection message if the rejection code is OTHER_REASON. This is required only when the rejectionCodes has OTHER_REASON in the list. Maximum length of the message is 500 */
		customRejectionMessage?: string;
	};
	'auth.getTokenDetails': Record<string, never>;
	'claims.addInformation': {
		/** Exact claim number for filtering (query) or identifying a specific claim (path). */
		claimNumber: string;
		/** One or more additional supporting files. */
		files: Array<FileInput>;
		/** Mapping for each uploaded file. */
		documentTypes: Array<{
			/** Original file name for the uploaded document. */
			fileName: string;
			/** Document category; one of PROOF_OF_DAMAGED_ITEM, INVOICE, OTHER, PPOD. */
			type: 'PROOF_OF_DAMAGED_ITEM' | 'INVOICE' | 'OTHER' | 'PPOD';
		}>;
		/** Additional information requested by Walmart */
		notes?: string;
	};
	'claims.downloadDocuments': {
		/** Exact claim number for filtering (query) or identifying a specific claim (path). */
		claimNumber: string;
		/** Array of document IDs to download */
		documentIds: Array<string>;
	};
	'claims.get': {
		/** Exact claim number for filtering (query) or identifying a specific claim (path). */
		claimNumber: string;
	};
	'claims.getHistory': {
		/** Exact claim number for filtering (query) or identifying a specific claim (path). */
		claimNumber: string;
	};
	'claims.list': {
		/** Maximum number of results to return in the response page (default 25, maximum 300). */
		limit?: number;
		/** Zero‑based index of the first result to return (default 0). Use together with `limit` for pagination. */
		offset?: number;
		/** Filter claims by broad status group: OPEN, ACTION_NEEDED, or CLOSED. */
		claimsGroup?: 'OPEN' | 'ACTION_NEEDED' | 'CLOSED';
		/** Exact claim number for filtering (query) or identifying a specific claim (path). */
		claimNumber?: string;
		/** Filter by the Walmart purchase order ID associated with the claim. */
		purchaseOrderId?: string;
		/** Filter by the package tracking number associated with the claim. */
		trackingNo?: string;
		/** Comma‑separated list of claim types to include (LIT, LAD, DAMAGED). */
		claimTypes?: string;
		/** Comma‑separated list of claim status codes to include (INITIATED, IN_REVIEW, NEED_INFO, etc.). */
		claimStatuses?: string;
		/** Field to sort by; currently supports `claimDate`. */
		sortBy?: 'claimDate';
		/** Sort direction: `ASC` for ascending or `DESC` for descending (default DESC). */
		sortOrder?: 'ASC' | 'DESC';
	};
	'claims.submit': {
		/** One or more supporting files (images, PDFs, etc.). */
		files: Array<FileInput>;
		/** Maps each uploaded file to its document category. */
		documentTypes: Array<{
			/** Original file name as uploaded. */
			fileName: string;
			/** Document category. */
			type: 'PROOF_OF_DAMAGED_ITEM' | 'INVOICE' | 'OTHER' | 'PPOD';
		}>;
		/** Claim details. */
		payload: {
			/** Marketplace purchase-order number associated with the item in this claim. */
			purchaseOrderNo: string;
			/** Line number within the purchase order that maps to the claimed SKU. */
			purchaseOrderLineNo: string;
			/** Customer sales-order number for the shipment. */
			salesOrderNo: string;
			/** Line number within the sales order that maps to the claimed SKU. */
			salesOrderLineNo: string;
			/** Identifier for the fulfiller’s line item in the warehouse/fulfillment center manifest. */
			fulfillerLineId: string;
			/** Number of units being claimed for this line. */
			quantity: number;
			/** Return-order ID that triggered or is linked to the claim. */
			returnOrderId: string;
			/** Claim category: LIT (lost in transit), LAD (lost after delivery), or DAMAGED. */
			claimType: 'LIT' | 'LAD' | 'DAMAGED';
			/** Free-form claim notes from the seller. */
			notes?: string;
		};
	};
	'disputes.getStatus': {
		/** List of items to process. */
		issues: Array<{
			/** Product ID of the item. */
			productId?: string;
			/** Type of product identifier. Allowed values may include: WPID, GTIN, UPC, EAN, SKU. */
			productIdType?: string;
		}>;
	};
	'disputes.submit': {
		/** List of items to dispute. */
		issues: Array<{
			/** Product ID of the item. */
			productId?: string;
			/** Type of product identifier. Allowed values may include: WPID, GTIN, UPC, EAN, SKU. */
			productIdType?: string;
		}>;
	};
	'feeds.downloadFitmentErrors': {
		/** Feed ID of the feed to retrieve the error report for. */
		feedId: string;
		/** Feed type for which the error report should be downloaded. Allowed values: FITMENT_ACES, FITMENT_PIES. */
		feedType: 'FITMENT_ACES' | 'FITMENT_PIES';
	};
	'feeds.get': {
		/** A unique ID returned from the Bulk Upload API, used for tracking the feed file. Special characters must be URL-escaped (for example, '...3456@789...' must be encoded as '...3456%40789'). */
		feedId: string;
		/** When true, includes detailed ingestion records for each item in the feed. */
		includeDetails?: string;
		/** Zero-based index for pagination of item details. Valid only when `includeDetails` is true. */
		offset?: string;
		/** Maximum number of item detail records to return per page. Must be ≤ 50 when `includeDetails` is true. */
		limit?: string;
	};
	'feeds.list': {
		/** A unique ID returned from the Bulk Upload API, used for tracking the feed file. Special characters must be URL-escaped (for example, '...3456@789...' must be encoded as '...3456%40789'). */
		feedId?: string;
		/** Zero-based index for pagination of detailed results. */
		offset?: string;
		/** Maximum number of entities to return per page. Cannot be greater than 50. */
		limit?: string;
	};
	'feeds.submit': {
		/** The type of feed specifies the nature of the update. Select an option from the drop-down list based on the item specification version and the type of update you need to perform. Example: MP_WFS_ITEM indicates the new WFS Item set up. */
		feedType:
			| 'MP_ITEM'
			| 'MP_MAINTENANCE'
			| 'MP_INVENTORY'
			| 'inventory'
			| 'PRICE_AND_PROMOTION'
			| 'price'
			| 'OMNI_WFS'
			| 'RETIRE_ITEM'
			| 'MP_WFS_ITEM'
			| 'MP_ITEM_MATCH'
			| 'SKU_TEMPLATE_MAP'
			| 'SHIPPING_OVERRIDES'
			| 'FITMENT_ACES'
			| 'FITMENT_PIES'
			| 'SPLIT_AND_MERGE'
			| 'DELETE_ITEM'
			| 'MP_VIRTUAL_PACK_BUNDLE'
			| 'CPT_SELLER_ELIGIBILITY'
			| 'promo'
			| 'RETURNS_OVERRIDES';
		/** Feed file matching the selected Walmart feed type. */
		file: FileInput;
	};
	'insights.countQualityIssues': {
		/** Specify whether or not to include seller's items that are trending in the Listing Quality Score. */
		viewTrendingItems?: boolean;
		/** Specify whether or not to include WFS-eligible items in the overall Listing Quality Score. */
		wfsFlag?: boolean;
		/** Specify whether or not to include items that have issues in the Listing Quality Score. */
		hasIssue?: number;
		/** Specify whether to get item count by brand or category. Category is the default value when no type is specified. */
		type?: 'brand' | 'category';
		/** Specify whether to get item count by customer favorite. */
		inDemandIndicator?: boolean;
		/** Specify number of items to return. The value is defaulted to 100 and the maximum value is 1000. */
		limit?: number;
		/** Specify the offset of item list to be returned. */
		offset?: number;
	};
	'insights.countUnpublished': {
		/** Returns all unpublished items count with reason codes since the given date */
		fromDate: string;
	};
	'insights.downloadCancellationsReport': {
		/** Report Duration in days */
		reportDuration?: number;
	};
	'insights.downloadCarrierAccuracyReport': {
		/** Report Duration in days */
		reportDuration?: number;
	};
	'insights.downloadItemNotReceivedReport': {
		/** Report Duration in days. */
		reportDuration?: number;
	};
	'insights.downloadLateShipmentReport': {
		/** The past number of days used to calculate the metrics. */
		reportDuration?: 14 | 30 | 60 | 90;
		/** The shipping method of an order. */
		shippingMethod?: 'ALL_METHODS' | 'TWO_DAY' | 'ONE_DAY';
	};
	'insights.downloadNegativeFeedbackReport': {
		/** Number of past days to include in the report duration window. If omitted, default value of 60 days is used. */
		reportDuration?: number;
	};
	'insights.downloadOnTimeDeliveryReport': {
		/** Report Duration in days */
		reportDuration?: number;
		/** Shipping Method filter */
		shippingMethod?: 'ALL_METHODS' | 'TWO_DAY' | 'ONE_DAY';
	};
	'insights.downloadOnTimeShipmentReport': {
		/** Report Duration in days */
		reportDuration?: number;
	};
	'insights.downloadRefundsReport': {
		/** Report Duration in days */
		reportDuration?: number;
	};
	'insights.downloadReturnsReport': {
		/** Report Duration in days. */
		reportDuration?: number;
		/** Refers to NEW or RESOLD conditionType. If omitted, default value is NEW */
		conditionType?: 'NEW' | 'RESOLD';
	};
	'insights.downloadSellerResponseReport': {
		/** Report Duration in days */
		reportDuration?: number;
	};
	'insights.downloadShipFromAccuracyReport': {
		/** Report Duration in days */
		reportDuration?: number;
	};
	'insights.downloadValidTrackingReport': {
		/** Report Duration in days */
		reportDuration?: number;
		/** Shipping Method filter */
		shippingMethod?: 'ALL_METHODS' | 'TWO_DAY' | 'ONE_DAY';
	};
	'insights.getCancellations': {
		/** Report Duration in days */
		reportDuration?: number;
	};
	'insights.getCarrierAccuracy': {
		/** Report Duration in days */
		reportDuration?: number;
	};
	'insights.getIncentives': Record<string, never>;
	'insights.getItemNotReceived': {
		/** Report Duration in days. */
		reportDuration?: number;
	};
	'insights.getLateShipment': {
		/** Past number of days used to calculate the metrics. */
		reportDuration?: 14 | 30 | 60 | 90;
		/** Shipping method of an order. */
		shippingMethod?: 'ALL_METHODS' | 'TWO_DAY' | 'ONE_DAY';
	};
	'insights.getListingQuality': {
		/** Specify whether or not to include seller's items that are trending in the Listing Quality Score. */
		viewTrendingItems?: boolean;
		/** Specify whether or not to include WFS-eligible items in the overall Listing Quality Score. */
		wfsFlag?: string;
	};
	'insights.getNegativeFeedback': {
		/** Number of past days to include in the report duration window. If omitted, default value of 60 days is used. */
		reportDuration?: number;
	};
	'insights.getOnTimeDelivery': {
		/** Report Duration in days */
		reportDuration?: number;
		/** Shipping Method filter */
		shippingMethod?: 'ALL_METHODS' | 'TWO_DAY' | 'ONE_DAY';
	};
	'insights.getOnTimeShipment': {
		/** Report Duration in days */
		reportDuration?: number;
	};
	'insights.getRefunds': {
		/** Report Duration in days */
		reportDuration?: number;
	};
	'insights.getReturns': {
		/** Number of past days to include in the report duration window. If omitted, default value of 60 days is used. */
		reportDuration?: number;
		/** Refers to `NEW` or `RESOLD` condition type. If omitted, default value is `ALL`. */
		conditionType?: 'ALL' | 'NEW' | 'RESOLD';
	};
	'insights.getSellerResponse': {
		/** Report Duration in days */
		reportDuration?: number;
	};
	'insights.getShipFromAccuracy': {
		/** Report Duration in days */
		reportDuration?: number;
	};
	'insights.getValidTracking': {
		/** Report Duration in days */
		reportDuration?: number;
		/** Shipping Method filter */
		shippingMethod?: 'ALL_METHODS' | 'TWO_DAY' | 'ONE_DAY';
	};
	'insights.listQualityIssues': {
		/** Specify number of items to return. If no limit is specified, API returns 200 items by default. */
		limit?: string;
		/** Specify pagination for long list of items. */
		nextCursor?: string;
		query?: {
			/** | Attribute | Description | Data Type | --- | ----------- | ------- | title | Product Title | string | | sku | An arbitrary alphanumeric unique ID, seller-specified, identifying each item | string | | itemId | Specifies the item identifier generated by Walmart | string | */
			field?: 'title' | 'sku' | 'itemId';
			value?: string;
		};
		filters?: Array<{
			/** | Attribute | Description | Data Type | --- | ----------- | ------- | contentDiscoverabilityPercentage | Item's content and discoverability score expressed as a percentage. | string | | qualityScorePercentage | Item's overall Listing Quality score, rated as a percentage. | string | |… */
			field?:
				| 'contentDiscoverabilityPercentage'
				| 'qualityScorePercentage'
				| 'offerPercentage'
				| 'ratingReviewsPercentage'
				| 'viewTrendingItems'
				| 'viewPostPurchaseItems'
				| 'wfsFlag'
				| 'categoryName'
				| 'hasIssues'
				| 'productType'
				| 'attributeList'
				| 'productTypes'
				| 'brandList'
				| 'oos'
				| 'fastAndFreeShipping'
				| 'priceMeetBeatFlag'
				| 'conditionList';
			op?: 'equals' | 'between';
			values?: Array<number>;
		}>;
	};
	'insights.listUnpublished': {
		/** Unpublished reason code */
		unpublishedReasonCode?: string;
		/** Returns all unpublished items since the given date */
		fromDate: string;
		/** The number of items to be returned. */
		limit?: string;
		/** The lifecycle status of an item describes where the item listing is in the overall lifecycle. Examples of allowed values are ACTIVE , ARCHIVED, RETIRED. */
		offerLifecycleStatus?: string;
		/** Filter the item list to return only items that are trending on Walmart.com */
		marketTrending?: string;
		/** Filter the item list to return only items that have inventory */
		itemsWithInventory?: string;
		/** Filters items by customer favorite status. When set to `true`, only customer favorites are returned. When set to `false`, only non-favorites are returned. If omitted, all items are returned.Market availability: US only */
		isCustomerFavorite?: boolean;
		/** Filter the item list to display items based on the product condition. */
		condition?:
			| 'New'
			| 'New without box'
			| 'New without tags'
			| 'New with defects'
			| 'Open Box'
			| 'Restored: Premium'
			| 'Restored: Like New'
			| 'Restored: Good'
			| 'Restored: Fair'
			| 'Remanufactured'
			| 'Pre-Owned: Like New'
			| 'Pre-Owned: Good'
			| 'Pre-Owned: Fair';
	};
	'inventory.get': {
		/** A unique alphanumeric ID you assign to each item. Use the same value in every request that references the item, including your XSD catalog file. If the SKU contains any of the following characters, encode them: ": / ? # [ ] @ ! $ & ' ( ) * + , ; = { } %" Encode spaces as "%20". You do not need… */
		sku: string;
		/** The unique ID of the ship node (fulfillment center) whose inventory you want to retrieve. If you omit this parameter, the response includes inventory for every ship node linked to your seller account. */
		shipNode?: string;
	};
	'inventory.getNodes': {
		/** The unique alphanumeric ID you assign to an item. Use the same value in every request that references the item, including your XSD catalog file. If the SKU contains any of the following characters, encode them: ": / ? # [ ] @ ! $ & ' ( ) * + , ; = { } %" Encode spaces as "%20". You do not need… */
		sku: string;
		/** The unique ID of the ship node (fulfillment center) whose inventory you want to retrieve. If you omit this parameter, the response includes inventory for every ship node linked to your seller account. */
		shipNode?: string;
	};
	'inventory.listLegacyWfs': {
		/** The unique alphanumeric ID you assign to an item. Use the same value in every request that references the item, including your XSD catalog file. If the SKU contains any of the following characters, encode them: ": / ? # [ ] @ ! $ & ' ( ) * + , ; = { } %" Encode spaces as "%20". You do not need… */
		sku?: string;
		/** The start of the last modified date range. Returns only inventory records updated **on or after** this timestamp. Use 24-hour UTC format `YYYY-MM-DD HH:mm:ss` (for example, `2025-06-01 00:00:00`). */
		fromModifiedDate?: string;
		/** The end of the last-modified date range. Returns only inventory records updated **on or before** this timestamp. Use the same `YYYY-MM-DD HH:mm:ss` format as `fromModifiedDate`. */
		toModifiedDate?: string;
		/** The maximum number of SKUs to include in the response (1–300). If you omit this parameter, Walmart returns up to 10 SKUs. */
		limit?: string;
		/** The number of SKUs to skip before Walmart starts listing results. Set to `0` to start at the first SKU. */
		offset?: string;
		/** Filter results by ship-node type. - Only supported value is `multichannel`. - Use this parameter only if you are a multi-channel seller. - When you send `shipNodeType`, you must also send `sku`. All other query parameters are ignored. - `sku` can be a single value or several SKUs separated by… */
		shipNodeType?: string;
	};
	'inventory.listNodes': {
		/** The maximum number of records to return (1–50). If you omit this parameter, Walmart returns up to 10 records. */
		limit?: string;
		/** The cursor token for pagination. Pass the `nextCursor` value that Walmart returned in your previous response to fetch the next page (up to 50 inventory items). Omit this parameter on the first request. */
		nextCursor?: string;
	};
	'inventory.listWfs': {
		/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. This will be used by the seller in the XSD file to refer to each item. Special characters in the sku needing encoding are: ':', '/', '?', '#', '[', ']', '@', '!', '$', '&', "'", '(', ')', '*', '+', ',',… */
		sku?: string;
		/** Global Trade Item Number is a unique identifier for a product that is recognized internationally. This must be 14 digits. */
		gtin?: string;
		/** Number of SKUs to be returned. Cannot be larger than 300. */
		limit?: string;
		/** Offset is the number of records you wish to skip before selecting records. */
		offset?: string;
		/** Filters items by customer favorite status. When set to `true`, only customer favorites are returned. When set to `false`, only non-favorites are returned. If omitted, all items are returned. */
		customerFavorite?: boolean;
	};
	'inventory.update': {
		/** A unique alphanumeric ID you assign to each item. Use the same value in every request that references the item, including your XSD catalog file. If the SKU contains any of the following characters, encode them: ": / ? # [ ] @ ! $ & ' ( ) * + , ; = { } %" Encode spaces as "%20". You do not need… */
		sku: string;
		/** The unique ID of the ship node (fulfillment center) where you want to update inventory. If you omit this parameter, Walmart updates inventory at your default ship node. */
		shipNode?: string;
		/** The replacement stock level for this SKU. */
		quantity: {
			/** A unit of measure. Walmart Marketplace supports only `EACH` which indicates one individual sellable item. */
			unit: 'EACH';
			/** The replacement on-hand stock level in units. */
			amount: number;
		};
		/** The date when this inventory becomes available at the ship node. Use ISO 8601 format (YYYY-MM-DD). If you omit this field, Walmart treats the inventory as available today. */
		inventoryAvailableDate?: string;
	};
	'inventory.updateNodes': {
		/** The unique alphanumeric ID you assign to an item. Use the same value in every request that references the item, including your XSD catalog file. If the SKU contains any of the following characters, encode them: ": / ? # [ ] @ ! $ & ' ( ) * + , ; = { } %" Encode spaces as "%20". You do not need… */
		sku: string;
		inventories: {
			nodes: Array<{
				/** The unique ID of the ship node (fulfillment center) whose inventory you want to retrieve. If you omit this parameter, the response includes inventory for every ship node linked to your seller account. */
				shipNode: string;
				/** The quantity that customers have ordered but you haven't shipped yet. */
				inputQty: {
					/** A unit of measure. Walmart Marketplace supports only `EACH` which indicates one individual sellable item. */
					unit: 'EACH';
					/** The number of units pending shipment. */
					amount: number;
				};
				/** The date when the inventory becomes available at the ship node. Use ISO 8601 format (YYYY-MM-DD). If you omit this field, Walmart treats the inventory as available today. */
				inventoryAvailableDate?: string;
			}>;
		};
	};
	'items.countByGroup': {
		/** Variant Id to retrieve all items with the same variant id */
		variantGroupId?: string;
	};
	'items.countByStatus': {
		/** Status of Item */
		status?:
			| 'PUBLISHED'
			| 'UNPUBLISHED'
			| 'SYSTEM_PROBLEM'
			| 'IN_PROGRESS'
			| 'ALL';
	};
	'items.get': {
		/** A unique seller-specified identifier for the item. Defaults to the SKU code. */
		id: string;
		/** Allows users to search by additional supported product identifiers (SKU, GTIN, EAN, ISBN, EAN, and Item ID). Use this parameter if you need to filter results based on a specific product ID type. If not specified, the call searches by SKU by default. */
		productIdType?: 'GTIN' | 'UPC' | 'ISBN' | 'EAN' | 'SKU' | 'ITEM_ID';
		/** Indicates the condition of the product. Specify this parameter to filter items based on their condition. */
		condition?:
			| 'New'
			| 'New without box'
			| 'New without tags'
			| 'Restored Premium'
			| 'Restored'
			| 'Remanufactured'
			| 'Open Box'
			| 'Pre-Owned: Like New'
			| 'Pre-Owned: Good'
			| 'Pre-Owned: Fair'
			| 'New with defects';
		/** Specifies the product's availability status. Use this parameter to filter items by their availability status. */
		availability?: 'In_stock' | 'Out_of_stock' | 'Preorder';
		/** Indicates whether to include details of duplicate items in the response. Set this parameter to true if you want to receive information on duplicate items. */
		showDuplicateItemDetails?: 'true' | 'false';
		/** Set to `true` to include `isCustomerFavorite` item details in the response. */
		includeCustomerFavoritesStatus?: 'true' | 'false';
	};
	'items.getAssociations': {
		/** List of items whose associations need to be fetched. It should not have more than 50 items. */
		items: Array<{
			/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
			sku: string;
		}>;
	};
	'items.getGtinExemption': {
		/** Specifies the product category for which GTIN exemption is being requested. Supports partial keyword search that is not case-sensitive. */
		category?: string;
		/** Specifies the product type for the GTIN exemption request. Supports partial keyword search that is not case-sensitive. */
		productType?: string;
		/** Specifies the brand name for the GTIN exemption request. Supports partial keyword search that is not case-sensitive. */
		brand?: string;
		/** Filters results based on the GTIN exemption status. Not case-sensitive. */
		exemptionStatus?:
			| 'APPROVED'
			| 'DENIED'
			| 'PROCESSING'
			| 'NEEDS_INFO'
			| 'CLOSED';
		/** Filters results based on a specific submission ID. Supports partial keyword search that is not case-sensitive. */
		submissionId?: string;
		/** Specifies the start of the time range used to filter GTIN exemption submissions. The timestamp should be in epoch milliseconds. */
		submissionTimeFrom?: number;
		/** Specifies the end of the time range used to filter GTIN exemption submissions. The timestamp should be in epoch milliseconds. */
		submissionTimeUpto?: number;
		/** Specifies the sort criteria for items. Not case-sensitive. */
		sortBy?:
			| 'category'
			| 'productType'
			| 'brand'
			| 'exemptionStatus'
			| 'submissionId'
			| 'submissionTime';
		/** Specifies the sort direction for the results. Valid values are ASC for ascending and DESC for descending order and are not case-sensitive. */
		sortOrder?: 'ASC' | 'DESC';
		/** Use this parameter to paginate results. Do not include nextCursor in your first request, or pass an empty value. For subsequent requests, use the cursor value returned by the API. */
		nextCursor?: string;
		/** Specifies the number of items to return. Allowed range is 1 to 1000. */
		limit?: number;
	};
	'items.getSpec': {
		/** The type of feed, which specifies the nature of the update. Examples: MP_WFS_ITEM, MP_VIRTUAL_PACK_BUNDLE. */
		feedType: string;
		/** Enter the item specification version. Example: 5.0.20250121-19_24_23-api. */
		version: string;
		/** An item type with a specific set of attributes that define the product. Required for product-type-based feeds, such as `MP_WFS_ITEM`. Do not include this field for feeds such as `MP_VIRTUAL_PACK_BUNDLE`; it is not used and should be omitted from the request. Example: Shirts, Shoes. */
		productTypes?: Array<string>;
	};
	'items.getTaxonomy': {
		/** This is an enum value. If `ProductType` hierarchy data is needed, the `version` attribute should be included in the request. The currently supported value for this attribute is 5.0. */
		version?: string;
		/** The type of feed specifies the nature of the update. Select an option from the drop-down list based on the type of update you need to perform. Example: MP_WFS_ITEM indicates the new WFS Item set up. */
		feedType?: 'MP_ITEM' | 'MP_MAINTENANCE' | 'MP_WFS_ITEM' | 'OMNI_WFS';
	};
	'items.list': {
		/** When more than 200 items are retrieved, use nextCursor for pagination. The cursor remains the same across all page requests and is valid for 2 minutes. If the cursor expires, the API returns a 400 Invalid Cursor error. */
		nextCursor?: string;
		/** Stock Keeping Unit is an arbitrary alphanumeric unique ID specified by the seller. This is used to identify an item. */
		sku?: string;
		/** Global Trade Item Number is a unique identifier for a product that is recognized internationally. This must be 14 digits. */
		gtin?: string;
		/** Zero-based index of the first entity to return (starting position of the page). Defaults to 0, must be ≤ 10,000. For large result sets, paginate using `nextCursor`. */
		offset?: string;
		/** The number of entities to be returned per request. Defaults to 20, cannot be more than 1000 entities per request. */
		limit?: string;
		/** The status of an item in the overall lifecycle. */
		lifecycleStatus?: 'ACTIVE' | 'ARCHIVED' | 'RETIRED';
		/** The status of an item in the submission process. */
		publishedStatus?: 'PUBLISHED' | 'UNPUBLISHED';
		/** Filter items by variant group ID. Returns all items that share this `variantGroupId`. */
		variantGroupId?: string;
		/** The condition of a product. */
		condition?:
			| 'New'
			| 'New without box'
			| 'New without tags'
			| 'Restored Premium'
			| 'Restored'
			| 'Remanufactured'
			| 'Open Box'
			| 'Pre-Owned: Like New'
			| 'Pre-Owned: Good'
			| 'Pre-Owned: Fair'
			| 'New with defects';
		/** The availability of a product. */
		availability?: 'In_stock' | 'Out_of_stock' | 'Preorder';
		/** Indicates whether to include details of duplicate items in the response. Set this parameter to true if you want to receive information on duplicate items. */
		showDuplicateItemInfo?: 'true' | 'false';
		/** Set to `true` to include `isCustomerFavorite` item details in the response. */
		includeCustomerFavoritesStatus?: 'true' | 'false';
		/** Filter items by bundle type. Use `VIRTUALPACK` to retrieve virtual pack bundle details. Combine with `gtin` to retrieve virtual packs for a specific component item, or omit a specific item identifier to retrieve items with virtual packs. Allowed values: VIRTUALPACK. */
		bundleType?: 'VIRTUALPACK';
	};
	'items.retire': {
		/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. Special characters in the sku needing encoding are: ':', '/', '?', '#', '[', ']', '@', '!', '$', '&', "'", '(', ')', '*', '+', ',', ';', '=', as well as '%' itself. Other characters don't need to be encoded. */
		sku: string;
	};
	'items.searchCatalog': {
		/** Indicates which page of results to return when retrieving paginated data. Use this parameter to navigate through multiple pages of results. The value should be a positive integer (for example, 1 for the first page, 2 for the second, and so on). */
		page?: number;
		/** Defines the maximum number of items to return per page when retrieving paginated data. Use this parameter to control the number of results included in a single page. The value should be a positive integer. */
		limit?: number;
		/** Used for cursor-based pagination to fetch the next set of results. Pass the cursor value returned from the previous response to retrieve subsequent pages of data. */
		nextCursor?: string;
		query?: {
			/** | Attribute | Description | Data Type | --- | ----------- | ------- | productName | Product Name, can do white card search | string | | sku | An arbitrary alphanumeric unique ID, seller-specified, identifying each item | string | | gtin | Specifies a Global Trade Item Number (GTIN) search. GTIN… */
			field?:
				| 'productName'
				| 'sku'
				| 'gtin'
				| 'wpid'
				| 'upc'
				| 'isbn'
				| 'ean'
				| 'itemId'
				| 'condition';
			value?: string;
		};
		filters?: Array<{
			/** | Attribute | Description | Data Type | --- | ----------- | ------- | num_reviews | The reviewed times for Items | string | | customerRating | Customer rating | string | | lifecycleStatus | The lifecycle status of an item describes where the item listing is in the overall lifecycle | string | |… */
			field?:
				| 'num_reviews'
				| 'customerRating'
				| 'lifecycleStatus'
				| 'publishedStatus'
				| 'unpublishedReasons'
				| 'inventoryStatus'
				| 'price'
				| 'fulfillmentType';
			op?: 'equals' | 'between' | 'greater_than' | 'less_than';
			values?: Array<string>;
		}>;
		sort?: {
			/** | Attribute | Description | Data Type | --- | ----------- | ------- | num_reviews | The revied number for Items | string | | customerRating | An arbitrary alphanumeric unique ID, seller-specified, identifying each item | string | | lifecycleStatus | The lifecycle status of an item describes… */
			field?:
				| 'num_reviews'
				| 'customerRating'
				| 'lifecycleStatus'
				| 'publishedStatus'
				| 'unpublishedReasons'
				| 'inventoryStatus';
			order?: 'ASC' | 'DESC';
		};
	};
	'items.searchWalmart': {
		/** Keyword search text to find items in the Walmart catalog by descriptive terms (e.g., "books", "fitbit"). Supported when `responseFormat=DEFAULT` or when `responseFormat` is omitted. */
		query?: string;
		/** Specifies a search by the 12-digit Universal Product Code (UPC). */
		upc?: string;
		/** Specifies a search by the 14-digit Global Trade Item Number (GTIN). */
		gtin?: string;
		/** Specifies the European Article Number (EAN) associated with the item. */
		ean?: string;
		/** Specifies the International Standard Book Number (ISBN) associated with the item. */
		isbn?: string;
		/** Specifies a search by the Amazon Standard Identification Number (ASIN). Only supported when `responseFormat=SPEC`. */
		asin?: string;
		/** Specifies the response format. Accepted values: `DEFAULT` (standard search results) or `SPEC` (spec-compliant payload for item setup workflows). Defaults to `DEFAULT` when omitted. */
		responseFormat?: 'SPEC' | 'DEFAULT';
	};
	'lagTime.get': {
		/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. This will be used by the seller in the XSD file to refer to each item. Special characters in the sku needing encoding are: ':', '/', '?', '#', '[', ']', '@', '!', '$', '&', "'", '(', ')', '*', '+', ',',… */
		sku: string;
	};
	'lagTime.updateBulk': {
		lagTimeHeader: {
			/** Feed schema version for this request. Must match the current version supported for the feed (for example: 1.1, 2.0.20240126-12_25_52-api). */
			version?: string;
			/** Date and time when the feed was created. Use ISO 8601 UTC format (for example: 2024-07-11T00:29:58Z). */
			feedDate?: string;
		};
		lagTime?: Array<{
			/** A seller-provided Product ID. Response will have decoded value. */
			sku: string;
			/** The number of days between when the item is ordered and when it is shipped */
			fulfillmentLagTime?: number;
			additionalAttributes?: Array<{
				/** Key for the additional attribute. Provide a string that identifies the attribute you’re setting. */
				name: string;
				/** Value for the additional attribute specified by `name`. Provide as a string; the valid format and meaning depend on the attribute. */
				value: string;
			}>;
		}>;
	};
	'multichannel.cancelOrder': {
		/** header to support build and martId */
		header?: {
			/** Header attributes */
			headerAttributes?: {
				/** martId of the seller. Currently supported: '202' */
				martId?: string;
				/** buId of the seller. Currently supported: '0' */
				buId?: string;
			};
		};
		/** request payload */
		payload: {
			/** The seller order ID assigned by the Walmart system used to identify the seller's transaction. */
			sellerOrderId?: string;
			/** The customer order number provided by the seller system used to identify the seller's transaction. */
			customerOrderNo: string;
			orderItems: Array<{
				sellerLineId: string;
				qty: {
					unitOfMeasure: string;
					measurementValue: number;
				};
			}>;
		};
	};
	'multichannel.cancelReturn': {
		/** Unique ID identifying each orderId. */
		orderId: string;
	};
	'multichannel.createChannel': {
		/** Service header */
		header?: {
			/** Header attributes */
			headerAttributes: {
				/** Market identifier and must be 202 for Walmart MCS US. */
				martId: string;
				/** Specifies the 'buId' to be included in the request header. Currently supported: '0'. */
				buId: string;
			};
		};
		payload: {
			/** Partner ID */
			partnerId: string;
			/** MCS Details */
			mcsDetails: Array<{
				/** Box Catalog Type */
				boxCatalogType?: string;
				/** Shipping details */
				shipping?: string;
				/** Seller Return Address */
				returnAddress: {
					/** First name */
					firstName: string;
					/** Address line 1 */
					line1: string;
					/** Address line 2 */
					line2: string;
					/** Address line 3 */
					line3: string;
					/** City */
					city: string;
					/** State */
					state: string;
					/** Country */
					country: string;
					/** Zip code */
					zip: string;
					/** Address type */
					addressType: string;
				};
				/** Active status */
				active?: string;
				/** Seller ID */
				sellerId?: string;
				/** Seller Name */
				sellerName?: string;
				/** Created Date */
				createdDate?: string;
				/** Modified Date */
				modifiedDate?: string;
				/** The name of the sales channel where the order was placed. */
				orderChannelName: string;
				/** Partial Fulfillment status */
				partialFulfillment?: string;
				/** Market identifier and must be 202 for Walmart MCS US. */
				martId?: string;
				/** Select carrier package to use for this order. Packages define preset carrier sets: Package A - FedEx, UPS, USPS, LaserShip, and OnTrac Package B - UPS, LaserShip, and OnTrac Package C - FedEx, UPS, and USPS */
				carrierPreferences?: 'packageA' | 'packageB' | 'packageC';
				rapResponse?: Record<string, Record<string, WalmartJsonValue>>;
			}>;
		};
	};
	'multichannel.createOrder': {
		/** Header to support build and martId. */
		header?: {
			/** Header attributes */
			headerAttributes?: {
				/** Specifies the martId to be included in the request header. Currently supported: '202'. */
				martId?: string;
				/** Specifies the 'buId' to be included in the request header. Currently supported: '0' */
				buId?: string;
			};
		};
		/** request payload */
		payload: {
			/** Unique ID identifying channels from where the orders have been generated. This ID is generated by Walmart at the time of on-boarding onto multichannel program and this cannot be a random number. */
			orderChannelId: string;
			/** A unique alphanumeric identifier for the customer’s order request. Prefixing this value with your seller short name is recommended. For example, sellername001ABC123. */
			customerOrderNo: string;
			/** Timestamp when the order was placed. Format: '2022-03-25T21:58:30.143Z' */
			orderPlacedTime?: string;
			/** Customer details */
			customer: {
				/** Customer contact details */
				contact: {
					/** Name of the Customer */
					name: {
						/** Customer first name */
						firstName: string;
						/** Customer last name */
						lastName: string;
					};
					/** Customer phone number */
					phone: string;
					/** Customer email address */
					email?: string;
				};
			};
			/** Order items details */
			orderItems: Array<{
				/** Unique Id for each line item, preferred sequence '1','2','3'. */
				sellerLineId: string;
				/** Details of an item. */
				itemDetail: {
					/** The SKU identifier of the item in the seller's system. */
					sku: string;
				};
				/** Item quantity details */
				qty: {
					/** Sales unit measure. Currently supported type : 'EACH'. */
					unitOfMeasure: string;
					/** Requested Quantity Information of an item. */
					measurementValue: number;
				};
				/** Shipping method for an item in the order. Currently supported type: 'EXPEDITED', 'STANDARD'. */
				shippingMethod?: 'EXPEDITED' | 'STANDARD';
				/** Shipping address details */
				shippingTo: {
					/** Customer contact details */
					contact: {
						/** Name of the Customer */
						name: {
							/** Customer first name */
							firstName: string;
							/** Customer last name */
							lastName: string;
						};
						/** Customer phone number */
						phone: string;
						/** Customer email address */
						email?: string;
					};
					/** Customer address details */
					address: {
						/** First line of the address */
						line1: string;
						/** Second line of the address */
						line2?: string;
						/** City where the address is located in */
						city: string;
						/** State (two letter) code where the address is located in, for example: 'MI' */
						state: string;
						/** Country code where the address is located in, for example: 'USA' */
						country: string;
						/** ZIP or postal code where the address is located in, for example: '48083' */
						zip: string;
						/** The address type. Currently supported: 'RESIDENTIAL' */
						addressType?: string;
					};
				};
			}>;
		};
	};
	'multichannel.createReturn': {
		/** header to support build and martId */
		header: {
			/** Header attributes */
			headerAttributes?: {
				/** martId of the seller. Currently supported: '202' */
				martId?: string;
				/** buId of the seller. Currently supported: '0' */
				buId?: string;
			};
		};
		/** request payload */
		payload: {
			/** Seller return order UUID, can retry with same UUID */
			sellerReturnOrderId?: string;
			/** Seller order id generated by walmart */
			sellerOrderId: string;
			/** Order items details */
			orderItems: Array<{
				/** Return reason of the item, Expected return reasons are: * No Longer Wanted * Tried to Cancel * Item Arrived Damaged * Defective/Broken * Missing Parts or instructions * Incorrect item received * Warranty/Service item return */
				returnReason?: string;
				/** Details of an item */
				itemDetail: {
					/** The identifier of the item in seller system (vendor sku) */
					sku: string;
				};
				/** Item quantity details */
				qty: {
					/** Sales unit measure. Currently supported type : 'EACH' */
					unitOfMeasure: string;
					/** Requested Quantity Information of an item */
					measurementValue: number;
				};
			}>;
		};
	};
	'multichannel.getOrderStatus': {
		/** Limiting the number of records fetched. Valid range is from 1 to 50 inclusive. */
		limit?: string;
		/** Setting an offset to skip records. Valid range is from 0 to 50000 inclusive. */
		offset?: string;
		/** Search the order based on an order number. */
		orderNumber?: string;
		/** Search the order based on a tracking number. */
		trackingNumber?: string;
		/** Search the order based on a shipment number. */
		shipmentNumber?: string;
		/** Search the order based on a start date (Date in YYYY-MM-DD format). */
		fromOrderDate?: string;
		/** Search the order based on an endDate date (Date in YYYY-MM-DD format). */
		toOrderDate?: string;
		/** Order of sorting (asc/desc). */
		sortOrder?: string;
		/** Key on which sorting is done (Supported Attributes: orderDate). */
		sortBy?: string;
	};
	'multichannel.getPromiseOptions': {
		/** header to support build and martId */
		header?: {
			/** Header attributes */
			headerAttributes?: {
				/** martId of the seller. Currently supported: '202' */
				martId?: string;
				/** buId of the seller. Currently supported: '0' */
				buId?: string;
			};
		};
		/** Request payload. */
		payload: {
			/** Customer order destination details. */
			destinations: Array<{
				/** Address details. */
				address: {
					/** City where the address is located in. */
					city?: string;
					/** Type of address (example: RESIDENTIAL). */
					addressType?: string;
					/** ZIP or postal code where the address is located in. */
					zip: string;
					/** First line of the address. */
					line1?: string;
					/** Second line of the address. */
					line2?: string;
					/** Country code where the address is located in. */
					country?: string;
					/** State (two letter) code where the address is located in. */
					state: string;
				};
				/** Fulfillment Type of an order. Currently supported type : 'DELIVERY' */
				fulfillmentType: string;
			}>;
			/** Offer Selection details. List of offers - number of offer inside offer selection should be less than or equal to 30. */
			offerSelections: Array<{
				/** Offer details. List of an items/vendor sku. */
				offers: Array<{
					/** The identifier of the item in seller system (vendor sku). */
					sku: string;
					/** The identifier (UUID) for each line assigned by seller systems. */
					lineId: string;
					/** Sales unit type. Currently supported type : 'EACH' */
					salesUnit: string;
					/** Requested Quantity Information of an item. */
					requestedQuantity: {
						/** Quantity of each item. */
						measurementValue: number;
						/** Unit of quantity. Currently supported type : 'EA' */
						unitOfMeasure: string;
					};
				}>;
			}>;
		};
	};
	'multichannel.getReturnStatus': {
		/** Limiting the number of records fetched. Valid range is from 1 to 50 inclusive. */
		limit?: string;
		/** Setting an offset to skip records. Valid range is from 0 to 50000 inclusive. */
		offset?: string;
		/** Search the order based on a start date (Date in YYYY-MM-DD format). */
		fromOrderDate?: string;
		/** Search the order based on an endDate date (Date in YYYY-MM-DD format). */
		toOrderDate?: string;
	};
	'multichannel.listChannels': {
		/** The unique identifier assigned to a partner. */
		partnerId: string;
		/** A unique identifier assigned to the user currently authenticated and logged into the system. */
		loggedInUser: string;
	};
	'multichannel.updateChannel': {
		/** Logged in user identifier */
		loggedInUser: string;
		/** Service header */
		header?: {
			/** Header attributes */
			headerAttributes: {
				/** Market identifier and must be 202 for Walmart MCS US. */
				martId: string;
				/** Specifies the 'buId' to be included in the request header. Currently supported: '0'. */
				buId: string;
			};
		};
		payload: {
			/** Partner ID */
			partnerId: string;
			/** MCS Details */
			mcsDetails: Array<{
				/** Order Channel ID */
				orderChannelId: string;
				/** Box Catalog Type */
				boxCatalogType?: string;
				/** Shipping details */
				shipping?: string;
				/** Seller Return Address */
				returnAddress: {
					/** First name */
					firstName: string;
					/** Address line 1 */
					line1: string;
					/** Address line 2 */
					line2: string;
					/** Address line 3 */
					line3: string;
					/** City */
					city: string;
					/** State */
					state: string;
					/** Country */
					country: string;
					/** Zip code */
					zip: string;
					/** Address type */
					addressType: string;
				};
				/** Active status */
				active?: string;
				/** Seller ID */
				sellerId?: string;
				/** Seller Name */
				sellerName?: string;
				/** Created Date */
				createdDate?: string;
				/** Modified Date */
				modifiedDate?: string;
				/** The name of the sales channel where the order was placed. */
				orderChannelName: string;
				/** Partial Fulfillment status */
				partialFulfillment?: string;
				/** Market identifier and must be 202 for Walmart MCS US. */
				martId?: string;
				/** Select carrier package to use for this order. Packages define preset carrier sets: Package A - FedEx, UPS, USPS, LaserShip, and OnTrac Package B - UPS, LaserShip, and OnTrac Package C - FedEx, UPS, and USPS */
				carrierPreferences?: 'packageA' | 'packageB' | 'packageC';
				rapResponse?: Record<string, Record<string, WalmartJsonValue>>;
			}>;
		};
	};
	'orders.acknowledge': {
		/** Unique Walmart `purchaseOrderId` that identifies the purchase order. */
		purchaseOrderId: string;
	};
	'orders.cancelLines': {
		/** Unique Walmart `purchaseOrderId` that identifies the purchase order. */
		purchaseOrderId: string;
		/** Container for cancellation details on a purchase order, including which lines to cancel and their new statuses. */
		orderCancellation: {
			/** Object grouping the list of order line cancellation entries. */
			orderLines: {
				/** Array of objects, each specifying cancellation details for an individual order line. */
				orderLine: Array<{
					/** Identifier of the specific order line to be cancelled. */
					lineNumber: string;
					/** Object containing the list of status updates for this order line cancellation. */
					orderLineStatuses: {
						/** Array of status update objects, each describing a cancellation status change. */
						orderLineStatus: Array<{
							/** Use `Cancelled` */
							status:
								| 'Created'
								| 'Acknowledged'
								| 'Shipped'
								| 'Delivered'
								| 'Cancelled'
								| 'Refund';
							/** Reason for cancellation. Example: `CUSTOMER_REQUESTED_SELLER_TO_CANCEL`. Cancellation reason should not be `CUSTOMER_REQUESTED_SELLER_TO_CANCEL` for non intent to cancel orders' Cancellation reason should not be `SELLER_CANCEL_FRAUD_STOP_SHIPMENT` for non fraudulent orders. If you suspect fraud,… */
							cancellationReason:
								| 'CUSTOMER_REQUESTED_SELLER_TO_CANCEL'
								| 'SELLER_CANCEL_PRICING_ERROR'
								| 'SELLER_CANCEL_OUT_OF_STOCK'
								| 'SELLER_CANCEL_FRAUD_STOP_SHIPMENT'
								| 'SELLER_CANCEL_ADDRESS_NOT_SERVICEABLE';
							/** Object detailing the count of units for a given status update, including the unit of measurement and the corresponding quantity. */
							statusQuantity: {
								/** Unit of measure for the status quantity (such as `EACH` or `EA`), defining how the amount is counted. */
								unitOfMeasurement: 'EACH' | 'EA';
								/** Numeric value representing how many units fall into the specified status category. */
								amount: string;
							};
						}>;
					};
				}>;
			};
		};
	};
	'orders.get': {
		/** Unique Walmart `purchaseOrderId` that identifies the purchase order. */
		purchaseOrderId: string;
		/** Include product image URL and weight in the response when `true`. Valid values are `true` or `false`. */
		productInfo?: string;
		/** Include replacement order attributes (`originalCustomerOrderID`, `orderType`) in the response when `true`. Valid values are `true` or `false`. */
		replacementInfo?: string;
		/** Include incentive attributes (`incentiveType`, `originalPrice`, `walmartFundedIncentive`, `originalReferralFee`, `reducedReferralFeeDiscount`) in the response when `true`. Valid values are `true` or `false`. */
		incentiveInfo?: string;
	};
	'orders.list': {
		/** Seller provided product identifier used to filter orders by stock keeping unit. */
		sku?: string;
		/** Unique identifier assigned by the customer to place the order. */
		customerOrderId?: string;
		/** Unique identifier of the Walmart purchase order. A single customer order can map to multiple purchase orders. */
		purchaseOrderId?: string;
		/** Status of purchase order line. Valid statuses are: `Created`, `Acknowledged`, `Shipped`, `Delivered` and `Cancelled`. */
		status?: string;
		/** Fetches all purchase orders that were created after this date. Default is current date - 7 days. Use either UTC or ISO 8601 formats. Date example: '2020-03-16'(yyyy-MM-dd). Date with Timestamp example: '2020-03-16T10:30:15Z'(yyyy-MM-dd'T'HH:mm:ssZ). */
		createdStartDate?: string;
		/** Fetches all purchase orders that were created before this date. Default is current date. Use either UTC or ISO 8601 formats. Date example: '2020-03-16'(yyyy-MM-dd). Date with Timestamp example: '2020-03-16T10:30:15Z'(yyyy-MM-dd'T'HH:mm:ssZ). */
		createdEndDate?: string;
		/** Fetches all purchase orders that have order lines with an expected ship date after this date. Use either UTC or ISO 8601 formats. Date example: '2020-03-16'(yyyy-MM-dd). Date with Timestamp example: '2020-03-16T10:30:15Z'(yyyy-MM-dd'T'HH:mm:ssZ) */
		fromExpectedShipDate?: string;
		/** Fetches all purchase orders that have order lines with an expected ship date before this date. Use either UTC or ISO 8601 formats. Date example: '2020-03-16'(yyyy-MM-dd). Date with Timestamp example: '2020-03-16T10:30:15Z'(yyyy-MM-dd'T'HH:mm:ssZ) */
		toExpectedShipDate?: string;
		/** Fetches all purchase orders that were modified after this date. Use either UTC or ISO 8601 formats. Date example: '2020-03-16'(yyyy-MM-dd). Date with Timestamp example: '2020-03-16T10:30:15Z'(yyyy-MM-dd'T'HH:mm:ssZ). */
		lastModifiedStartDate?: string;
		/** Fetches all purchase orders that were modified before this date. Use either UTC or ISO 8601 formats. Date example: '2020-03-16'(yyyy-MM-dd). Date with Timestamp example: '2020-03-16T10:30:15Z'(yyyy-MM-dd'T'HH:mm:ssZ). */
		lastModifiedEndDate?: string;
		/** Maximum number of orders to return per response. Must not exceed 200. */
		limit?: string;
		/** Include product image URL and weight in the response when `true`. Valid values are `true` or `false`. */
		productInfo?: string;
		/** Filter by fulfillment node type. Valid values are `SellerFulfilled`, `WFSFulfilled`, and `3PLFulfilled`. Default is `SellerFulfilled`. */
		shipNodeType?: string;
		/** Filter by shipping program. Valid values are `TWO_DAY` or `ONE_DAY`. */
		shippingProgramType?: string;
		/** Include replacement order attributes (`originalCustomerOrderID`, `orderType`) in the response when `true`. Valid values are `true` or `false`. */
		replacementInfo?: string;
		/** Filter by order type. Valid values are `REGULAR`, `REPLACEMENT`, `PREORDER`. Replacement orders appear only if `replacementInfo` is `true`. */
		orderType?: string;
		/** Include incentive attributes (`incentiveType`, `originalPrice`, `walmartFundedIncentive`, `originalReferralFee`, `reducedReferralFeeDiscount`) in the response when `true`. Valid values are `true` or `false`. */
		incentiveInfo?: string;
		/** The opaque next cursor from the previous page. */
		nextCursor?: string;
	};
	'orders.listReleased': {
		/** Fetches all purchase orders that were created after this date. Default is current date - 7 days. Use either UTC or ISO 8601 formats. Date example: '2020-03-16'(yyyy-MM-dd). Date with Timestamp example: '2020-03-16T10:30:15Z'(yyyy-MM-dd'T'HH:mm:ssZ). */
		createdStartDate?: string;
		/** Fetches all purchase orders that were created before this date. Default is current date. Use either UTC or ISO 8601 formats. Date example: '2020-03-16'(yyyy-MM-dd). Date with Timestamp example: '2020-03-16T10:30:15Z'(yyyy-MM-dd'T'HH:mm:ssZ). */
		createdEndDate?: string;
		/** Maximum number of orders to return per response. Must not exceed 200. */
		limit?: string;
		/** Include product image URL and weight in the response when `true`. Valid values are `true` or `false`. */
		productInfo?: string;
		/** Filter by fulfillment node type. Valid values are `SellerFulfilled`, `WFSFulfilled`, and `3PLFulfilled`. Default is `SellerFulfilled`. */
		shipNodeType?: string;
		/** Seller provided product identifier used to filter orders by stock keeping unit. */
		sku?: string;
		/** Unique identifier assigned by the customer to place the order. */
		customerOrderId?: string;
		/** Unique identifier of the Walmart purchase order. A single customer order can map to multiple purchase orders. */
		purchaseOrderId?: string;
		/** Fetches all purchase orders that have order lines with an expected ship date after this date. Use either UTC or ISO 8601 formats. Date example: '2020-03-16'(yyyy-MM-dd). Date with Timestamp example: '2020-03-16T10:30:15Z'(yyyy-MM-dd'T'HH:mm:ssZ) */
		fromExpectedShipDate?: string;
		/** Fetches all purchase orders that have order lines with an expected ship date before this date. Use either UTC or ISO 8601 formats. Date example: '2020-03-16'(yyyy-MM-dd). Date with Timestamp example: '2020-03-16T10:30:15Z'(yyyy-MM-dd'T'HH:mm:ssZ) */
		toExpectedShipDate?: string;
		/** Filter by shipping program. Valid values are `TWO_DAY` or `ONE_DAY`. */
		shippingProgramType?: string;
		/** Include replacement order attributes (`originalCustomerOrderID`, `orderType`) in the response when `true`. Valid values are `true` or `false`. */
		replacementInfo?: string;
		/** Filter by order type. Valid values are `REGULAR`, `REPLACEMENT`, `PREORDER`. Replacement orders appear only if `replacementInfo` is `true`. */
		orderType?: string;
		/** Include incentive attributes (`incentiveType`, `originalPrice`, `walmartFundedIncentive`, `originalReferralFee`, `reducedReferralFeeDiscount`) in the response when `true`. Valid values are `true` or `false`. */
		incentiveInfo?: string;
	};
	'orders.refundLines': {
		/** Unique Walmart `purchaseOrderId` that identifies the purchase order. */
		purchaseOrderId: string;
		/** Object defining refund instructions for a purchase order, including the PO identifier and detailed refund specifications for each order line. */
		orderRefund: {
			/** Container object grouping the list of order line refund entries. */
			orderLines: {
				/** Array of refund entries, each specifying the line number and refund details for an individual order line. */
				orderLine: Array<{
					/** Identifier of the specific order line to which the refund applies. */
					lineNumber: string;
					/** Flag indicating a full refund for the line: when `true`, refunds item cost, tax, and shipping; when `false`, refunds only the amounts explicitly specified. All lines in a multi-line refund request must use the same refund mode. */
					isFullRefund?: boolean;
					/** Identifier indicating the number of quantities in the line to be considered for refund. When `quantity` is not provided, default value of `1` is used. Providing `Negative`, `0`, or `value greater than allowed refundable quantity` returns with a 400 error. */
					quantity?: number;
					/** Container for one or more refund transactions applied to this order line. */
					refunds: {
						refund: Array<{
							/** The unique identifier of a specific transaction refund. */
							refundId?: string;
							/** Notes explaining the reason or context for the refund. */
							refundComments?: string;
							/** Object specifying the monetary components of the refund (such as item cost, tax or shipping). */
							refundCharges: {
								/** List of monetary charge components for a refund transaction, where each item specifies a refund amount and the reason for the refund. */
								refundCharge?: Array<{
									/** Code or short text indicating why this refund component is being issued, following Walmart’s refund reason conventions. */
									refundReason:
										| 'BillingError'
										| 'TaxExemptCustomer'
										| 'ItemNotAsAdvertised'
										| 'IncorrectItemReceived'
										| 'CancelledYetShipped'
										| 'ItemNotReceivedByCustomer'
										| 'IncorrectShippingPrice'
										| 'DamagedItem'
										| 'DefectiveItem'
										| 'CustomerChangedMind'
										| 'CustomerReceivedItemLate'
										| 'Missing Parts / Instructions'
										| 'Finance -> Goodwill'
										| 'Finance -> Rollback'
										| 'Buyer canceled'
										| 'Customer returned item'
										| 'General adjustment'
										| 'Merchandise not received'
										| 'Quality -> Missing Parts / Instructions'
										| 'Shipping & Delivery -> Damaged'
										| 'Shipping & Delivery -> Shipping Price Discrepancy'
										| 'Others';
									/** Container object grouping the details of a single monetary charge component. */
									charge: {
										/** Type of charge being refunded or assessed. Must be either `PRODUCT` (for item price–related charges) or `SHIPPING` (for shipping fees). */
										chargeType: string;
										/** Specific name of the charge. For `PRODUCT` charges use `ItemPrice` (or `SubscriptionDiscount` for discounted subscription orders); for `SHIPPING` charges use `Shipping`. */
										chargeName: string;
										/** Monetary amount details for this charge component. */
										chargeAmount: {
											/** ISO 4217 currency code for this charge (such as `USD`). */
											currency:
												| 'AED'
												| 'AFN'
												| 'ALL'
												| 'AMD'
												| 'ANG'
												| 'AOA'
												| 'ARS'
												| 'AUD'
												| 'AWG'
												| 'AZN'
												| 'BAM'
												| 'BBD'
												| 'BDT'
												| 'BGN'
												| 'BHD'
												| 'BIF'
												| 'BMD'
												| 'BND'
												| 'BOB'
												| 'BRL'
												| 'BSD'
												| 'BTN'
												| 'BWP'
												| 'BYR'
												| 'BZD'
												| 'CAD'
												| 'CDF'
												| 'CHF'
												| 'CLP'
												| 'CNY'
												| 'COP'
												| 'CRC'
												| 'CUP'
												| 'CVE'
												| 'CZK'
												| 'DJF'
												| 'DKK'
												| 'DOP'
												| 'DZD'
												| 'EGP'
												| 'ERN'
												| 'ETB'
												| 'EUR'
												| 'FJD'
												| 'FKP'
												| 'GBP'
												| 'GEL'
												| 'GHS'
												| 'GIP'
												| 'GMD'
												| 'GNF'
												| 'GTQ'
												| 'GYD'
												| 'HKD'
												| 'HNL'
												| 'HRK'
												| 'HTG'
												| 'HUF'
												| 'IDR'
												| 'ILS'
												| 'INR'
												| 'IQD'
												| 'IRR'
												| 'ISK'
												| 'JMD'
												| 'JOD'
												| 'JPY'
												| 'KES'
												| 'KGS'
												| 'KHR'
												| 'KMF'
												| 'KPW'
												| 'KRW'
												| 'KWD'
												| 'KYD'
												| 'KZT'
												| 'LAK'
												| 'LBP'
												| 'LKR'
												| 'LRD'
												| 'LSL'
												| 'LTL'
												| 'LVL'
												| 'LYD'
												| 'MAD'
												| 'MDL'
												| 'MGA'
												| 'MKD'
												| 'MMK'
												| 'MNT'
												| 'MOP'
												| 'MRO'
												| 'MUR'
												| 'MVR'
												| 'MWK'
												| 'MXN'
												| 'MYR'
												| 'MZN'
												| 'NAD'
												| 'NGN'
												| 'NIO'
												| 'NOK'
												| 'NPR'
												| 'NZD'
												| 'OMR'
												| 'PAB'
												| 'PEN'
												| 'PGK'
												| 'PHP'
												| 'PKR'
												| 'PLN'
												| 'PYG'
												| 'QAR'
												| 'RON'
												| 'RSD'
												| 'RUB'
												| 'RUR'
												| 'RWF'
												| 'SAR'
												| 'SBD'
												| 'SCR'
												| 'SDG'
												| 'SEK'
												| 'SGD'
												| 'SHP'
												| 'SLL'
												| 'SOS'
												| 'SRD'
												| 'STD'
												| 'SYP'
												| 'SZL'
												| 'THB'
												| 'TJS'
												| 'TMT'
												| 'TND'
												| 'TOP'
												| 'TRY'
												| 'TTD'
												| 'TWD'
												| 'TZS'
												| 'UAH'
												| 'UGX'
												| 'USD'
												| 'UYU'
												| 'UZS'
												| 'VEF'
												| 'VND'
												| 'VUV'
												| 'WST'
												| 'XAF'
												| 'XAG'
												| 'XAU'
												| 'XBA'
												| 'XBB'
												| 'XBC'
												| 'XBD'
												| 'XCD'
												| 'XDR'
												| 'XFU'
												| 'XOF'
												| 'XPD'
												| 'XPF'
												| 'XPT'
												| 'XTS'
												| 'XXX'
												| 'YER'
												| 'ZAR'
												| 'ZMK'
												| 'ZWL';
											/** Numeric value of the charge in the specified currency (such as 9.99). */
											amount: number;
										};
										/** Object containing tax details for the charge, including the tax name and its monetary amount. */
										tax?: {
											/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
											taxName: string;
											/** Monetary amount details for this charge component. */
											taxAmount: {
												/** ISO 4217 currency code for this charge (such as `USD`). */
												currency:
													| 'AED'
													| 'AFN'
													| 'ALL'
													| 'AMD'
													| 'ANG'
													| 'AOA'
													| 'ARS'
													| 'AUD'
													| 'AWG'
													| 'AZN'
													| 'BAM'
													| 'BBD'
													| 'BDT'
													| 'BGN'
													| 'BHD'
													| 'BIF'
													| 'BMD'
													| 'BND'
													| 'BOB'
													| 'BRL'
													| 'BSD'
													| 'BTN'
													| 'BWP'
													| 'BYR'
													| 'BZD'
													| 'CAD'
													| 'CDF'
													| 'CHF'
													| 'CLP'
													| 'CNY'
													| 'COP'
													| 'CRC'
													| 'CUP'
													| 'CVE'
													| 'CZK'
													| 'DJF'
													| 'DKK'
													| 'DOP'
													| 'DZD'
													| 'EGP'
													| 'ERN'
													| 'ETB'
													| 'EUR'
													| 'FJD'
													| 'FKP'
													| 'GBP'
													| 'GEL'
													| 'GHS'
													| 'GIP'
													| 'GMD'
													| 'GNF'
													| 'GTQ'
													| 'GYD'
													| 'HKD'
													| 'HNL'
													| 'HRK'
													| 'HTG'
													| 'HUF'
													| 'IDR'
													| 'ILS'
													| 'INR'
													| 'IQD'
													| 'IRR'
													| 'ISK'
													| 'JMD'
													| 'JOD'
													| 'JPY'
													| 'KES'
													| 'KGS'
													| 'KHR'
													| 'KMF'
													| 'KPW'
													| 'KRW'
													| 'KWD'
													| 'KYD'
													| 'KZT'
													| 'LAK'
													| 'LBP'
													| 'LKR'
													| 'LRD'
													| 'LSL'
													| 'LTL'
													| 'LVL'
													| 'LYD'
													| 'MAD'
													| 'MDL'
													| 'MGA'
													| 'MKD'
													| 'MMK'
													| 'MNT'
													| 'MOP'
													| 'MRO'
													| 'MUR'
													| 'MVR'
													| 'MWK'
													| 'MXN'
													| 'MYR'
													| 'MZN'
													| 'NAD'
													| 'NGN'
													| 'NIO'
													| 'NOK'
													| 'NPR'
													| 'NZD'
													| 'OMR'
													| 'PAB'
													| 'PEN'
													| 'PGK'
													| 'PHP'
													| 'PKR'
													| 'PLN'
													| 'PYG'
													| 'QAR'
													| 'RON'
													| 'RSD'
													| 'RUB'
													| 'RUR'
													| 'RWF'
													| 'SAR'
													| 'SBD'
													| 'SCR'
													| 'SDG'
													| 'SEK'
													| 'SGD'
													| 'SHP'
													| 'SLL'
													| 'SOS'
													| 'SRD'
													| 'STD'
													| 'SYP'
													| 'SZL'
													| 'THB'
													| 'TJS'
													| 'TMT'
													| 'TND'
													| 'TOP'
													| 'TRY'
													| 'TTD'
													| 'TWD'
													| 'TZS'
													| 'UAH'
													| 'UGX'
													| 'USD'
													| 'UYU'
													| 'UZS'
													| 'VEF'
													| 'VND'
													| 'VUV'
													| 'WST'
													| 'XAF'
													| 'XAG'
													| 'XAU'
													| 'XBA'
													| 'XBB'
													| 'XBC'
													| 'XBD'
													| 'XCD'
													| 'XDR'
													| 'XFU'
													| 'XOF'
													| 'XPD'
													| 'XPF'
													| 'XPT'
													| 'XTS'
													| 'XXX'
													| 'YER'
													| 'ZAR'
													| 'ZMK'
													| 'ZWL';
												/** Numeric value of the charge in the specified currency (such as 9.99). */
												amount: number;
											};
										};
										/** Taxes and other fees for this charge. Same structure as `tax`. */
										taxAndOtherFees?: {
											/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
											taxName: string;
											/** Monetary amount details for this charge component. */
											taxAmount: {
												/** ISO 4217 currency code for this charge (such as `USD`). */
												currency:
													| 'AED'
													| 'AFN'
													| 'ALL'
													| 'AMD'
													| 'ANG'
													| 'AOA'
													| 'ARS'
													| 'AUD'
													| 'AWG'
													| 'AZN'
													| 'BAM'
													| 'BBD'
													| 'BDT'
													| 'BGN'
													| 'BHD'
													| 'BIF'
													| 'BMD'
													| 'BND'
													| 'BOB'
													| 'BRL'
													| 'BSD'
													| 'BTN'
													| 'BWP'
													| 'BYR'
													| 'BZD'
													| 'CAD'
													| 'CDF'
													| 'CHF'
													| 'CLP'
													| 'CNY'
													| 'COP'
													| 'CRC'
													| 'CUP'
													| 'CVE'
													| 'CZK'
													| 'DJF'
													| 'DKK'
													| 'DOP'
													| 'DZD'
													| 'EGP'
													| 'ERN'
													| 'ETB'
													| 'EUR'
													| 'FJD'
													| 'FKP'
													| 'GBP'
													| 'GEL'
													| 'GHS'
													| 'GIP'
													| 'GMD'
													| 'GNF'
													| 'GTQ'
													| 'GYD'
													| 'HKD'
													| 'HNL'
													| 'HRK'
													| 'HTG'
													| 'HUF'
													| 'IDR'
													| 'ILS'
													| 'INR'
													| 'IQD'
													| 'IRR'
													| 'ISK'
													| 'JMD'
													| 'JOD'
													| 'JPY'
													| 'KES'
													| 'KGS'
													| 'KHR'
													| 'KMF'
													| 'KPW'
													| 'KRW'
													| 'KWD'
													| 'KYD'
													| 'KZT'
													| 'LAK'
													| 'LBP'
													| 'LKR'
													| 'LRD'
													| 'LSL'
													| 'LTL'
													| 'LVL'
													| 'LYD'
													| 'MAD'
													| 'MDL'
													| 'MGA'
													| 'MKD'
													| 'MMK'
													| 'MNT'
													| 'MOP'
													| 'MRO'
													| 'MUR'
													| 'MVR'
													| 'MWK'
													| 'MXN'
													| 'MYR'
													| 'MZN'
													| 'NAD'
													| 'NGN'
													| 'NIO'
													| 'NOK'
													| 'NPR'
													| 'NZD'
													| 'OMR'
													| 'PAB'
													| 'PEN'
													| 'PGK'
													| 'PHP'
													| 'PKR'
													| 'PLN'
													| 'PYG'
													| 'QAR'
													| 'RON'
													| 'RSD'
													| 'RUB'
													| 'RUR'
													| 'RWF'
													| 'SAR'
													| 'SBD'
													| 'SCR'
													| 'SDG'
													| 'SEK'
													| 'SGD'
													| 'SHP'
													| 'SLL'
													| 'SOS'
													| 'SRD'
													| 'STD'
													| 'SYP'
													| 'SZL'
													| 'THB'
													| 'TJS'
													| 'TMT'
													| 'TND'
													| 'TOP'
													| 'TRY'
													| 'TTD'
													| 'TWD'
													| 'TZS'
													| 'UAH'
													| 'UGX'
													| 'USD'
													| 'UYU'
													| 'UZS'
													| 'VEF'
													| 'VND'
													| 'VUV'
													| 'WST'
													| 'XAF'
													| 'XAG'
													| 'XAU'
													| 'XBA'
													| 'XBB'
													| 'XBC'
													| 'XBD'
													| 'XCD'
													| 'XDR'
													| 'XFU'
													| 'XOF'
													| 'XPD'
													| 'XPF'
													| 'XPT'
													| 'XTS'
													| 'XXX'
													| 'YER'
													| 'ZAR'
													| 'ZMK'
													| 'ZWL';
												/** Numeric value of the charge in the specified currency (such as 9.99). */
												amount: number;
											};
										};
									};
								}>;
							};
						}>;
					};
				}>;
			};
		};
	};
	'orders.shipLines': {
		/** Unique Walmart `purchaseOrderId` that identifies the purchase order. */
		purchaseOrderId: string;
		/** Information about a shipment, including the shipped order lines, carrier, and tracking details. */
		orderShipment: {
			/** Optional. When updating tracking details after shipment, set to `PARTIAL_UPDATE` to indicate a partial update of shipment information. */
			processMode?: string;
			/** List of order lines in the shipment. */
			orderLines: {
				/** Array of order line shipment objects. Each element contains shipment details for a single order line. */
				orderLine: Array<{
					/** Identifier of the specific order line to be cancelled. */
					lineNumber: string;
					/** Optional. If the customer has requested cancellation, set to `true` to confirm you still intend to ship the order. */
					intentToCancelOverride?: boolean;
					/** Seller-defined order ID (max 30 characters). Walmart prints this ID on return labels so the seller can reference the sales order. */
					sellerOrderId: string;
					/** List of status updates for the order line, including shipment status changes. */
					orderLineStatuses: {
						/** Array of order line status objects. Each element records a timestamped state change (for example, created, acknowledged, shipped, or cancelled). */
						orderLineStatus: Array<WalmartJsonValue>;
					};
					/** Seller’s unique purchase order number for this order, used internally when creating or updating orders. */
					sellerOrderNo?: string;
				}>;
			};
		};
	};
	'payments.downloadReconciliation': {
		/** The date for which the reconciliation file is available */
		reportDate: string;
	};
	'payments.downloadReconciliationV1': {
		/** The date for which the reconciliation file is available */
		reportDate: string;
	};
	'payments.downloadTaxForm': {
		/** The partner (seller) identifier registered in Walmart Marketplace. */
		partnerId: string;
		/** Specifies the tenant identifier. */
		tenantId: string;
		/** The tax year associated with the payout (for example, 2024). */
		payoutYear: string;
		/** The tax form type to download (for example, 1099-K). */
		taxFormType: string;
		/** The unique form ID returned by the list tax forms endpoint. */
		formId: string;
	};
	'payments.getPerformance': Record<string, never>;
	'payments.getReconciliation': {
		/** Date of the settlement report */
		reportDate: string;
		/** starting number of the bytes, initial value for the offset is zero */
		offset: number;
		/** number of records in the report (max limit 1000) */
		noOfRecords: number;
	};
	'payments.getStatement': Record<string, never>;
	'payments.listReconciliationDates': Record<string, never>;
	'payments.listReconciliationDatesV1': Record<string, never>;
	'payments.listTaxForms': {
		/** The partner (seller) identifier registered in Walmart Marketplace. */
		partnerId: string;
		/** Specifies the tenant identifier for multi-tenant contexts. */
		tenantId: string;
	};
	'prices.assignStrategy': {
		/** Defines how the feed is processed and targeted. */
		ItemFeedHeader: {
			/** Defines how to process the feed. Use `REPLACE` to replace all the assigned repricer strategies. */
			processMode?: string;
			/** Indicates the ownership. For example, `EXTERNAL` identifies this as external system data. */
			subset?: string;
			/** Specifies the target marketplace. Use `WALMART_US` for U.S. Walmart Marketplace. */
			mart?: string;
			/** Identifies the selling channel for this feed. Use `repricerstrategy` for strategy updates. */
			sellingChannel?: string;
			/** Indicates the feed schema version. This must match the current version supported by the API. */
			version?: string;
			/** Indicates the locale for the feed content. Use `en` for English. */
			locale?: string;
		};
		/** List of items to assign or unassign repricer strategies for. */
		Item: Array<{
			/** Details of the repricer strategy assignment for a specific item. */
			Strategy?: {
				/** The Stock Keeping Unit (SKU) identifier of the item being updated. */
				sku?: string;
				/** Name of the repricer strategy to assign. To unassign, omit this field. */
				repricerStrategy?: string;
				/** Minimum price you are willing to sell this item for. The repricer will not go below this value. */
				minimumSellerAllowedPrice?: number;
				/** Maximum price you are willing to sell this item for. The repricer will not exceed this value. */
				maximumSellerAllowedPrice?: number;
			};
		}>;
	};
	'prices.createStrategy': {
		/** A unique name used to identify the repricer strategy. This value helps you manage or reference the strategy in future operations. */
		repricerStrategy?: string;
		/** Indicates whether the strategy is active. Set to `true` to enable repricing for items assigned to this strategy. */
		enabled?: boolean;
		/** Specifies whether the strategy should apply to items that are currently under promotion. */
		enableRepricerForPromotion?: boolean;
		/** If `true`, reprices item prices to last submitted price when no competitive or target price is available. */
		restoreSellerPriceWithoutTarget?: boolean;
		/** Applicable only to Buy Box strategies. When `true`, attempts to match or beat external prices when staying competitive with the Buy Box price. */
		enableBuyboxMeetExternal?: boolean;
		/** Indicates whether to compare only against 3P offers. */
		compareWith3pOfferOnly?: boolean;
		/** Pricing strategies that define how item prices should be adjusted. */
		strategies?: Array<{
			/** Specifies the pricing strategy used for repricing. */
			strategyType?: 'Buy Box Price' | 'External Price' | 'Competitive Price';
			/** Specifies how the adjustment should be applied: as a fixed unit or as a percentage. */
			adjustmentType?: 'UNIT' | 'PERCENTAGE';
			/** Sets the value by which you want your offer to beat other offers. */
			adjustmentValue?: number;
		}>;
	};
	'prices.deleteStrategy': {
		/** The unique ID of the repricer strategy. This strategy collection ID is used to identify the specific repricer strategy that should be deleted. */
		strategyCollectionId: string;
	};
	'prices.enrollIncentives': {
		ProgramActionFeedHeader: {
			/** A unique identifier that identifies this feed and is used to track this request. */
			requestId?: string;
			/** The identifier used to group multiple related feed submissions. */
			requestBatchId?: string;
			/** Specifies targetPrice processing behavior for this feed. */
			processMode?: string;
			/** Specifies the ownership source for the data. */
			subset?: string;
			/** Specifies the selling channel targeted by this feed. */
			sellingChannel?: string;
			/** The feed schema version used by the payload. */
			version?: string;
			/** Specifies the locale code for the feed content. */
			locale?: string;
			/** The UTC timestamp indicating when the feed was generated. */
			feedDate?: string;
			/** The feed type recorded in the header for internal processing. */
			feedType?: string;
		};
		ProgramAction: Array<{
			ItemIdentifiers?: {
				/** Seller defined SKU for the item whose incentive enrollment is being updated. */
				sku?: string;
			};
			Programs?: {
				WalmartFundedIncentivesEnrollment?: {
					/** Enrollment action for Walmart-funded incentives. */
					walmartFundedIncentivesEnrollment?: 'Opt-in' | 'Opt-out';
				};
			};
		}>;
	};
	'prices.enrollReducedFees': {
		/** Metadata describing the feed submission. */
		ProgramActionFeedHeader: {
			/** Unique identifier for this feed submission (GUID recommended). */
			requestId?: string;
			/** Identifier for the batch of actions contained in this request. Use the same value as `requestId` for single-batch submissions. */
			requestBatchId?: string;
			/** Specifies the processing behavior for this feed. Use `REPLACE` to overwrite any previous enrollment settings for the SKUs in this feed. */
			processMode?: string;
			/** Indicates the data source used by the feed. Use `External` for partner-submitted feeds. */
			subset?: string;
			/** Indicates the target sales channel. */
			sellingChannel?: string;
			/** Specifies the feed schema version. */
			version?: string;
			/** Locale code for the feed content. */
			locale?: string;
			/** The timestamp when the feed was generated, in ISO 8601 UTC format. */
			feedDate?: string;
			/** The feed type for Reduced Referral Fee incentive enroll/unenroll actions. Must be `INCENTIVE_ENROLLMENT` */
			feedType?: string;
		};
		/** List of per-SKU enrollment updates for the Reduced Referral Fee incentives. */
		ProgramAction: Array<{
			/** Identifier(s) to the target item. */
			ItemIdentifiers?: {
				/** The seller-defined SKU that uniquely identifies the item. */
				sku?: string;
			};
			/** Container for program-specific enrollment directives. */
			Programs?: {
				/** Reduced Referral Fee incentive enrollment directive for this SKU. */
				IncentivesEnrollment?: {
					/** Set to `Y` to enroll (opt in) this SKU in the Reduced Referral Fee incentives program, or `N` to unenroll (opt out). */
					referralFeeIncentiveEnrollment?: 'Y' | 'N';
					incentiveType?: string;
					/** Optional program identifier used by Walmart for specific incentive campaigns. Provide if supplied; otherwise omit or set to `null`. */
					incentiveId?: string;
				};
			};
		}>;
	};
	'prices.getInsights': {
		filter?: Array<{
			name:
				| 'buyBoxWinRate'
				| 'priceCompetitiveness'
				| 'gmvL30D'
				| 'traffic'
				| 'itemPublishStatus'
				| 'isInDemand';
			operator: 'BETWEEN' | 'IN';
			value: Array<number> | Array<string>;
		}>;
		searchCriteria?: {
			searchField?: 'SKU';
			searchValue?: Array<string>;
		};
		sort?: {
			sortField?:
				| 'PRICE_COMPETITIVE_SCORE'
				| 'GMVL30D'
				| 'PAGE_VIEWS'
				| 'BUY_BOX_WIN_RATE'
				| 'REFERENCE_PRICE'
				| 'IS_IN_DEMAND'
				| 'TRAFFIC';
			sortOrder?: 'ASC' | 'DESC';
		};
		pageNumber: number;
	};
	'prices.listIncentives': {
		/** Specifies the number of items to return. Allowed range is 1 to 200. Default is 25. */
		limit?: number;
		/** Specifies the offset of item list to be returned. Minimum offset value is 0. */
		offset?: number;
		/** Specifies the sort criteria for items. */
		sortBy?:
			| 'ITEM_ID'
			| 'PRODUCT_NAME'
			| 'CURRENT_PRICE'
			| 'EXPIRATION_DATE'
			| 'ENROLLMENT_DATE';
		/** Specifies the sort order for given sort criteria. */
		sortOrder?: 'ASC' | 'DESC';
		/** Specifies the incentive type to filter the incentive items. */
		incentiveType?: 'REDUCED_REFERRAL' | 'WALMART_FUNDED';
		/** Specifies the incentive status to retrieve items with `ELIGIBLE` or `ENROLLED` incentives. */
		incentiveStatus: 'ELIGIBLE' | 'ENROLLED';
	};
	'prices.listStrategies': Record<string, never>;
	'prices.update': {
		/** Applicable only for promotions. Identifies the promotional offer being applied. */
		offerId?: string;
		/** The seller-defined unique SKU identifying the item whose price is being updated. */
		sku: string;
		/** Applicable only for promotions. Indicates whether to replace all existing promotions. */
		replaceAll?: 'true' | 'false';
		/** List of pricing entries. */
		pricing: Array<{
			/** Applicable only for promotions. Indicates the start date and time when the promotional price become effective. */
			effectiveDate?: string;
			/** Applicable only for promotions. Indicates the end date and time when the promotional price ends. */
			expirationDate?: string;
			/** Applicable only for promotions. A unique identifier for the promotional campaign. */
			promoId?: string;
			/** Applicable only for promotions. Indicates whether to create/delete (`UPSERT`) or remove (`DELETE`) the promotion. */
			processMode?: 'UPSERT' | 'DELETE';
			/** Applicable for both promotions and price. Specifies the type of price being updated. */
			currentPriceType: 'BASE' | 'REDUCED' | 'CLEARANCE';
			/** Defines the new price to apply to the item. */
			currentPrice: {
				/** The currency of the price. */
				currency?: 'USD' | 'CAD';
				/** The numeric value of the price in the specified currency. */
				amount?: number;
			};
			/** Applicable only for promotions. Specifies the type of reference price used for comparison. */
			comparisonPriceType?: 'BASE';
			/** Applicable only for promotions. Defines the original prices used to calculate savings. */
			comparisonPrice?: {
				/** The currency of the comparison price. */
				currency?: 'USD' | 'CAD';
				/** The numeric value of the comparison price in the specified currency. */
				amount?: number;
			};
			/** Applicable only for promotions. Controls where the promotional price is displayed to the customer, either in the cart or at checkout. */
			priceDisplayCodes?: 'CART' | 'CHECKOUT';
		}>;
		definitions?: Record<string, WalmartJsonValue>;
	};
	'prices.updateBulk': {
		MPItemFeedHeader: {
			/** The business unit for which the feed is submitted. For example, use 'Walmart_US' for U.S. Marketplace. */
			businessUnit?: string;
			/** The version of the feed schema being used. */
			version?: string;
			/** The locale code for the content in the feed. For example, 'en' for English. */
			locale?: string;
		};
		/** Pricing and promotional information for a specific item. */
		MPItem: Array<{
			'Promo&Discount'?: {
				/** The SKU of the item for which the price is being updated. */
				sku?: string;
				/** The current selling price of the item on Walmart.com. */
				price?: number;
				/** The manufacturer's suggested retail price (MSRP) for the item. */
				msrp?: number;
			};
		}>;
	};
	'prices.updateCapEnrollment': {
		/** A Boolean parameter that allows all sellers to completely enroll in or out of the Competitive Price Adjustment program */
		subsidyEnrolled?: boolean;
		/** A Boolean parameter that determines whether offer level subsidy setting override seller level subsidy setting */
		subsidyPreference?: boolean;
	};
	'prices.updateIncentives': {
		/** Specify the boolean for enabling auto enrollment. Examples of the allowed values are `true` or `false`. */
		autoEnrollEnabled: boolean;
	};
	'prices.updateStrategy': {
		/** The unique ID of the repricer strategy. This strategy collection ID is used to identify the specific repricer strategy that should be updated. */
		strategyCollectionId: string;
		/** The name of the repricer strategy collection. */
		repricerStrategy?: string;
		/** The status of the strategy collection. `Active` status indicates that the strategy collection is active. */
		enabled?: boolean;
		/** Specifies whether repricing should be applied to items that are on promotion. */
		enableRepricerForPromotion?: boolean;
		/** If `true`, restores the price to the last submitted price when no repricing target is available. */
		restoreSellerPriceWithoutTarget?: boolean;
		/** Applicable only for Buy Box Strategy. If `true`, enables pricing to match external competitors and beat the Buy Box price. */
		enableBuyboxMeetExternal?: boolean;
		/** Indicates whether to compare only against 3P offers. */
		compareWith3pOfferOnly?: boolean;
		/** List of strategy rules to apply within the repricer strategy. */
		strategies?: Array<{
			/** Specifies the type of pricing reference to use. */
			strategyType?: 'Buy Box Price' | 'External Price' | 'Competitive Price';
			/** Specifies whether the price adjustment is a fixed unit amount or a percentage. */
			adjustmentType?: 'UNIT' | 'PERCENTAGE';
			/** Specifies the value to adjust the price by, based on the `adjustmentType` */
			adjustmentValue?: number;
		}>;
	};
	'promotions.get': {
		/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. This will be used by the seller in the XSD file to refer to each item. Special characters in the sku needing encoding are: ':', '?', '#', '[', ']', '@', '!', '$', '&', "'", '(', ')', '*', '+', ',', ';',… */
		sku: string;
	};
	'promotions.update': {
		/** Applicable only for promotions. Indicates the promotional offer being applied. */
		offerId?: string;
		/** SKU of the item for which the promotional price is being updated. */
		sku: string;
		/** Applicable only for promotions. Indicates whether to replace all existing promotions for the SKU. */
		replaceAll?: 'true' | 'false';
		pricing: Array<{
			/** Applicable only for promotions. Timestamp when the promotional price becomes effective. */
			effectiveDate?: string;
			/** Applicable only for promotions. Timestamp when the promotional price ends. */
			expirationDate?: string;
			/** Applicable only for promotions. Unique identifier for the promotional campaign. */
			promoId?: string;
			/** Applicable only for promotions. Use `UPSERT` to create or update a promotion, or `DELETE` to remove one. */
			processMode?: 'UPSERT' | 'DELETE';
			currentPriceType: 'BASE' | 'REDUCED' | 'CLEARANCE';
			currentPrice: {
				currency?: 'USD' | 'CAD';
				amount?: number;
			};
			/** Applicable only for promotions. The type of reference price used for comparison. */
			comparisonPriceType?: 'BASE';
			/** Applicable only for promotions. The original price used to calculate savings. */
			comparisonPrice?: {
				currency?: 'USD' | 'CAD';
				amount?: number;
			};
			/** Applicable only for promotions. Controls where the promotional price is shown to customers. */
			priceDisplayCodes?: 'CART' | 'CHECKOUT';
		}>;
		definitions?: Record<string, WalmartJsonValue>;
	};
	'recommendations.getFulfillWithWfs': {
		/** Filters items by customer favorite status. When set to `true`, only customer favorites are returned. When set to `false`, only non-favorites are returned. If omitted, all items are returned. */
		customerFavorite?: boolean;
		/** Shows aggregate recommendation values for all items. */
		showInsights?: boolean;
		/** The maximum number of SKUs to include in the response (1–300). If you omit this parameter, Walmart returns up to 30 SKUs. */
		limit?: number;
		/** The number of SKUs to skip before Walmart starts listing results. Set to 0 to start at the first SKU. */
		offset?: number;
		/** The attribute to be used in sorting the response. */
		sort_by?: string;
		/** The order in which the response should be sorted. This can be in set to "ASC" or "DESC" order of value. Default is "DESC. */
		sort_order?: 'ACS' | 'DESC';
		/** Shows insights you have hidden. */
		showHiddenRecordsOnly?: boolean;
	};
	'recommendations.getRestock': {
		/** Filters items by customer favorite status. When set to `true`, only customer favorites are returned. When set to `false`, only non-favorites are returned. If omitted, all items are returned. */
		customerFavorite?: boolean;
		/** Shows aggregate recommendation values for all items. */
		showInsights?: boolean;
		/** The maximum number of SKUs to include in the response (1–300). If you omit this parameter, Walmart returns up to 30 SKUs. */
		limit?: number;
		/** The number of SKUs to skip before Walmart starts listing results. Set to 0 to start at the first SKU. */
		offset?: number;
		/** The attribute to be used in sorting the response. */
		sort_by?: string;
		/** The order in which the response should be sorted. This can be in set to "ASC" or "DESC" order of value. Default is "DESC. */
		sort_order?: 'ACS' | 'DESC';
		/** Shows insights you have hidden. */
		showHiddenRecordsOnly?: boolean;
	};
	'recommendations.getShipmentQuantities': {
		/** List of GTINs to request recommended shipment quantities for. */
		listOfGtins?: Array<string>;
		/** List of SKUs to request recommended shipment quantities for. */
		listOfSkus?: Array<string>;
	};
	'recommendations.getUnpublished': {
		/** Filters items by customer favorite status. When set to `true`, only customer favorites are returned. When set to `false`, only non-favorites are returned. If omitted, all items are returned. */
		customerFavorite?: boolean;
		/** Shows aggregate recommendation values for all items. */
		showInsights?: boolean;
		/** The maximum number of SKUs to include in the response (1–300). If you omit this parameter, Walmart returns up to 30 SKUs. */
		limit?: number;
		/** The number of SKUs to skip before Walmart starts listing results. Set to 0 to start at the first SKU. */
		offset?: number;
		/** The attribute to be used in sorting the response. */
		sort_by?: string;
		/** The order in which the response should be sorted. This can be in set to "ASC" or "DESC" order of value. Default is "DESC. */
		sort_order?: 'ACS' | 'DESC';
	};
	'reports.createSchedule': {
		/** Idempotency key to prevent duplicate operations on retry. */
		idempotencyKey?: string;
		/** Specifies the type of report to be generated. Example: ITEM for Item Report. */
		reportType:
			| 'ITEM'
			| 'INVENTORY'
			| 'CANCELLATION'
			| 'DELIVERY_DEFECT'
			| 'ITEM_PERFORMANCE'
			| 'PROMO'
			| 'RETURN_OVERRIDES'
			| 'WALMART_FUNDED_OPTED_OUT_REPORT'
			| 'RRF_ELIGIBLE_ENROLLED_REPORT'
			| 'INCENTIVES_ELIGIBLE_ENROLLED_REPORT'
			| 'SHIPPING_CONFIGURATION'
			| 'SHIPPING_PROGRAM'
			| 'BUYBOX'
			| 'PRICING_INSIGHTS_ISSUES'
			| 'PRICING_INSIGHTS_STALE_INVENTORY'
			| 'PRICING_INSIGHTS_IMPROVE_BUYBOX_WINS'
			| 'PRICING_INSIGHTS_IMPROVE_PCS'
			| 'PRICING_INSIGHTS_REPRICER_OPPORTUNITIES'
			| 'PRICING_INSIGHTS_UPDATE_REPRICER_PRICE'
			| 'PRICING_INSIGHTS_REDUCED_REFERRAL_FEE_OPPORTUNITIES'
			| 'ASSORTMENT_RECOMMENDATIONS'
			| 'LAGTIME'
			| 'INVENTORY_RECOMMENDATIONS'
			| 'SEM_PERFORMANCE'
			| 'CONTENT_QUALITY'
			| 'LISTING_QUALITY'
			| 'SEM_SEARCH_TERMS';
		/** Specifies the version of the report. For example, `v1`. */
		reportVersion?: string;
		/** Specifies the frequency at which the report should be generated. For example, if set to YEARLY, the report will be generated once every year. */
		frequency: 'HOURLY' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY';
		/** Defines the interval at which the report repeats based on the selected frequency. Required for HOURLY, DAILY, WEEKLY, MONTHLY, and YEARLY frequencies. */
		repeatsEvery?: number;
		/** Specifies the hour of the day at which the schedule will be triggered. Allowed values are from 0 to 23, where 0 corresponds to 12:00 AM UTC and 23 corresponds to 11:00 PM UTC. The hour selection is based on the UTC timezone. Required for DAILY, WEEKLY, MONTHLY, and YEARLY frequencies. */
		hour?: number;
		/** Specifies the day of the month on which the schedule will be triggered. Required for MONTHLY and YEARLY frequencies. */
		dayOfMonth?: number;
		/** Specifies the day of the week on which the schedule will be triggered. Allowed values are from 0 to 6, where 0 represents Monday and 6 represents Sunday. Required for WEEKLY frequency. */
		dayOfWeek?: number;
		/** Specifies the month in which the schedule will be triggered. Allowed values are from 1 to 12. Required for YEARLY frequency. */
		monthOfYear?: number;
		/** Specifies the start date for the schedule. The date should be in a valid date format (Example: YYYY-MM-DD). */
		scheduleStartDate?: string;
		filters?: {
			/** Specifies an array of filters to be applied to the rows. */
			rowFilters?: Array<
				| {
						/** Specifies the enum filter values that must be included in the report. */
						values?: Array<string>;
						/** Specifies the column to which the filter should be applied. */
						columnName: string;
						/** Specifies the type of the filter. */
						type: 'rangeFilter' | 'enumFilter' | 'multiValueFilter';
				  }
				| {
						/** Specifies the starting range for the filter. */
						from?: string;
						/** Specifies the ending range for the filter. */
						to?: string;
						/** Specifies the type of the filter. */
						rowFilterType: 'rangeFilter' | 'enumFilter' | 'multiValueFilter';
						/** Specifies the column to which the filter should be applied. */
						columnName: string;
				  }
				| {
						/** Specifies the multi-value filter values that must be included in the report. */
						values?: Array<string>;
						/** Specifies the column to which the filter should be applied. */
						columnName: string;
						/** Specifies the type of the filter. */
						type: 'rangeFilter' | 'enumFilter' | 'multiValueFilter';
				  }
			>;
			/** Specifies the columns to be excluded from the report. */
			excludeColumns?: Array<string>;
			/** Specifies the starting timestamp for the report date range. */
			dataStartTime?: string;
			/** Specifies the ending timestamp for the report date range. */
			dataEndTime?: string;
		};
	};
	'reports.deleteSchedule': {
		/** Idempotency key to prevent duplicate operations on retry. */
		idempotencyKey?: string;
		/** A unique identifier assigned to the report schedule. */
		scheduleId: string;
	};
	'reports.download': {
		/** System-generated ID that uniquely identifies the report request. */
		requestId: string;
	};
	'reports.get': {
		/** System-generated ID that uniquely identifies the report request. */
		requestId: string;
	};
	'reports.getSchedule': {
		scheduleId: string;
	};
	'reports.list': {
		/** Specifies the report type to return. For example, use `ITEM` to retrieve Item reports. */
		reportType:
			| 'ITEM'
			| 'INVENTORY'
			| 'CANCELLATION'
			| 'DELIVERY_DEFECT'
			| 'ITEM_PERFORMANCE'
			| 'PROMO'
			| 'RETURN_OVERRIDES'
			| 'WALMART_FUNDED_OPTED_OUT_REPORT'
			| 'RRF_ELIGIBLE_ENROLLED_REPORT'
			| 'INCENTIVES_ELIGIBLE_ENROLLED_REPORT'
			| 'SHIPPING_CONFIGURATION'
			| 'SHIPPING_PROGRAM'
			| 'BUYBOX'
			| 'PRICING_INSIGHTS_ISSUES'
			| 'PRICING_INSIGHTS_STALE_INVENTORY'
			| 'PRICING_INSIGHTS_IMPROVE_BUYBOX_WINS'
			| 'PRICING_INSIGHTS_IMPROVE_PCS'
			| 'PRICING_INSIGHTS_REPRICER_OPPORTUNITIES'
			| 'PRICING_INSIGHTS_UPDATE_REPRICER_PRICE'
			| 'PRICING_INSIGHTS_REDUCED_REFERRAL_FEE_OPPORTUNITIES'
			| 'ASSORTMENT_RECOMMENDATIONS'
			| 'LAGTIME'
			| 'SEARCH_INSIGHTS_PERF_REPORT'
			| 'SEARCH_INSIGHTS_SQR_REPORT'
			| 'INVENTORY_RECOMMENDATIONS'
			| 'SEM_PERFORMANCE'
			| 'SEM_SEARCH_TERMS'
			| 'INVENTORY_RECON'
			| 'SETTLEMENT'
			| 'WFS_ORDERS'
			| 'WFS_CUSTOMER_RETURNS'
			| 'CONTENT_QUALITY'
			| 'LISTING_QUALITY'
			| 'WFS_STORAGE_FEE'
			| 'WFS_INVENTORY_HEALTH'
			| 'WFS_INVENTORY_LOG';
		/** Specifies the version of the report. For example, `v1`. */
		reportVersion?: string;
		/** Filters report requests by status. Valid values are `RECEIVED`, `INPROGRESS`, `READY`, or `ERROR`. */
		requestStatus?: 'RECEIVED' | 'INPROGRESS' | 'READY' | 'ERROR';
		/** Filters report requests by their creation source. Valid values are `SC` (Seller Center), `API`, or `Scheduler`. */
		src?: 'SC' | 'API' | 'Scheduler';
		/** Returns report requests submitted on or after this timestamp. Use ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`). */
		requestSubmissionStartDate?: string;
		/** Returns report requests submitted on or before this timestamp. Use ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`). */
		requestSubmissionEndDate?: string;
	};
	'reports.listSchedules': {
		/** Specifies the type of report to be generated. Example: ITEM for Item Report. */
		reportType:
			| 'ITEM'
			| 'INVENTORY'
			| 'CANCELLATION'
			| 'DELIVERY_DEFECT'
			| 'ITEM_PERFORMANCE'
			| 'PROMO'
			| 'RETURN_OVERRIDES'
			| 'WALMART_FUNDED_OPTED_OUT_REPORT'
			| 'RRF_ELIGIBLE_ENROLLED_REPORT'
			| 'INCENTIVES_ELIGIBLE_ENROLLED_REPORT'
			| 'SHIPPING_CONFIGURATION'
			| 'SHIPPING_PROGRAM'
			| 'BUYBOX'
			| 'PRICING_INSIGHTS_ISSUES'
			| 'PRICING_INSIGHTS_STALE_INVENTORY'
			| 'PRICING_INSIGHTS_IMPROVE_BUYBOX_WINS'
			| 'PRICING_INSIGHTS_IMPROVE_PCS'
			| 'PRICING_INSIGHTS_REPRICER_OPPORTUNITIES'
			| 'PRICING_INSIGHTS_UPDATE_REPRICER_PRICE'
			| 'PRICING_INSIGHTS_REDUCED_REFERRAL_FEE_OPPORTUNITIES'
			| 'ASSORTMENT_RECOMMENDATIONS'
			| 'LAGTIME'
			| 'INVENTORY_RECOMMENDATIONS'
			| 'SEM_PERFORMANCE'
			| 'CONTENT_QUALITY'
			| 'LISTING_QUALITY'
			| 'SEM_SEARCH_TERMS';
	};
	'reports.request': {
		/** Specifies the report type. For example, use `ITEM` for item reports. */
		reportType:
			| 'ITEM'
			| 'INVENTORY'
			| 'CANCELLATION'
			| 'DELIVERY_DEFECT'
			| 'ITEM_PERFORMANCE'
			| 'PROMO'
			| 'RETURN_OVERRIDES'
			| 'WALMART_FUNDED_OPTED_OUT_REPORT'
			| 'RRF_ELIGIBLE_ENROLLED_REPORT'
			| 'INCENTIVES_ELIGIBLE_ENROLLED_REPORT'
			| 'SHIPPING_CONFIGURATION'
			| 'SHIPPING_PROGRAM'
			| 'BUYBOX'
			| 'PRICING_INSIGHTS_ISSUES'
			| 'PRICING_INSIGHTS_STALE_INVENTORY'
			| 'PRICING_INSIGHTS_IMPROVE_BUYBOX_WINS'
			| 'PRICING_INSIGHTS_IMPROVE_PCS'
			| 'PRICING_INSIGHTS_REPRICER_OPPORTUNITIES'
			| 'PRICING_INSIGHTS_UPDATE_REPRICER_PRICE'
			| 'PRICING_INSIGHTS_REDUCED_REFERRAL_FEE_OPPORTUNITIES'
			| 'ASSORTMENT_RECOMMENDATIONS'
			| 'LAGTIME'
			| 'API_traffic_report'
			| 'SEARCH_INSIGHTS_PERF_REPORT'
			| 'SEARCH_INSIGHTS_SQR_REPORT'
			| 'INVENTORY_RECOMMENDATIONS'
			| 'SEM_PERFORMANCE'
			| 'SEM_SEARCH_TERMS'
			| 'INVENTORY_RECON'
			| 'SETTLEMENT'
			| 'WFS_ORDERS'
			| 'WFS_CUSTOMER_RETURNS'
			| 'CONTENT_QUALITY'
			| 'LISTING_QUALITY'
			| 'WFS_STORAGE_FEE'
			| 'WFS_INVENTORY_HEALTH'
			| 'WFS_INVENTORY_LOG';
		/** Specifies the version of the report. For `ITEM`, supported values are `v1` through `v6`. For `ITEM_PERFORMANCE`, supported values are `v1` through `v3`. For all other `reportType` values, only `v1` is supported. */
		reportVersion: string;
		/** Row-level filters applied to the report output. */
		rowFilters?: Array<
			| {
					/** List of values to include in the report for this filter. */
					values?: Array<string>;
					/** Name of the column to apply this multiValue filter to. */
					columnName: string;
					/** Specifies the filter type. Valid values are `rangeFilter`, `enumFilter`, or `multiValueFilter`. */
					type: 'rangeFilter' | 'enumFilter' | 'multiValueFilter';
			  }
			| {
					/** Start value for the filter range. */
					from?: string;
					/** End value for the filter range. */
					to?: string;
					/** Specifies the filter type. Valid values are `rangeFilter`, `enumFilter`, or `multiValueFilter`. */
					rowFilterType: 'rangeFilter' | 'enumFilter' | 'multiValueFilter';
					/** Name of the column to apply this multiValue filter to. */
					columnName: string;
			  }
			| {
					/** List of values to include in the report for this multiValue filter. */
					values?: Array<string>;
					/** Name of the column to apply this multiValue filter to. */
					columnName: string;
					/** Specifies the filter type. Valid values are `rangeFilter`, `enumFilter`, or `multiValueFilter`. */
					type: 'rangeFilter' | 'enumFilter' | 'multiValueFilter';
			  }
		>;
		/** List of columns to exclude from the report. */
		excludeColumns?: Array<string>;
		/** Start timestamp for the report data range. Use ISO 8601 format for the date (`YYYY-MM-DDTHH:mm:ssZ`). Required when `reportType=ITEM_PERFORMANCE` and `reportVersion=v3`. The date range from `dataStartTime` to `dataEndTime` must not exceed 2 years (730 days). */
		dataStartTime?: string;
		/** End timestamp for the report data range. Use ISO 8601 format for the date (`YYYY-MM-DDTHH:mm:ssZ`). Required when `reportType=ITEM_PERFORMANCE` and `reportVersion=v3`. Must be greater than or equal to `dataStartTime`. */
		dataEndTime?: string;
		/** Specifies the date granularity for aggregating report data. Required when `reportType=ITEM_PERFORMANCE` and `reportVersion=v3`. Valid values are `DAILY`, `WEEKLY`, `MONTHLY`, or `QUARTERLY`. Ignored for all other report types and versions. */
		dateGranularity?: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY';
	};
	'reports.updateSchedule': {
		/** Idempotency key to prevent duplicate operations on retry. */
		idempotencyKey?: string;
		/** A unique identifier assigned to the report schedule. */
		scheduleId: string;
		/** Defines the interval at which the report repeats based on the selected frequency. */
		repeatsEvery?: number;
		/** Specifies the hour of the day at which the schedule will be triggered. Allowed values are from 0 to 23, where 0 corresponds to 12:00 AM UTC and 23 corresponds to 11:00 PM UTC. The hour selection is based on the UTC timezone. */
		hour?: number;
		/** Specifies the day of the month on which the schedule will be triggered. */
		dayOfMonth?: number;
		/** Specifies the day of the week on which the schedule will be triggered. Allowed values are from 0 to 6, where 0 represents Monday and 6 represents Sunday. */
		dayOfWeek?: number;
		/** Specifies the month in which the schedule will be triggered. Allowed values are from 1 to 12. */
		monthOfYear?: number;
		/** Specifies the start date for the schedule. The date should be in a valid date format (Example: YYYY-MM-DD). */
		scheduleStartDate?: string;
	};
	'returns.issueRefund': {
		/** Return order identifier also known as RMA number. Use to filter results. */
		returnOrderId: string;
		/** Customer sales order identifier. Use to filter results. */
		customerOrderId: string;
		/** List of return order lines to refund. */
		refundLines: Array<{
			/** Line number within the return order. Required when the return order contains multiple lines. If the return order contains a single line and this field is not sent, that line is selected automatically. Omitting a required line number results in a data error. */
			returnOrderLineNumber: number;
			/** Quantity to refund on this return line. */
			quantity?: {
				/** Unit of measure for the quantity. Examples include EACH or EA. */
				unitOfMeasure: string;
				/** Numeric value for the quantity in the specified unit of measure. */
				measurementValue: number;
			};
		}>;
	};
	'returns.list': {
		/** Return order identifier also known as RMA number. Use to filter results. */
		returnOrderId?: string;
		/** Customer sales order identifier. Use to filter results. */
		customerOrderId?: string;
		/** Filter by return order status. Valid values are INITIATED, DELIVERED, COMPLETED. */
		status?: string;
		/** Include replacement return attributes in the response when true. Attributes include replacementCustomerOrderID, returnType, rechargeReason, and returnCancellationReason. Valid values are true or false. */
		replacementInfo?: string;
		/** Filter by return type. Valid values are PREORDER, REPLACEMENT, REFUND. */
		returnType?: string;
		/** Filter Walmart Fulfillment Services (WFS) returns. Allowed values: Y (WFS only), N (non-WFS only). Omit to return all. */
		isWFSEnabled?: 'Y' | 'N';
		/** Return orders created on or after this date. Accepts ISO 8601 date or date time. For example 2020-03-16 or 2020-03-16T10:30:15Z. To pass a timezone offset in a query string, percent encode the plus sign. For example 2020-04-18T10:42:41.000%2B0000. */
		returnCreationStartDate?: string;
		/** Return orders created on or before this date. Accepts ISO 8601 date or date time. For example 2020-03-16 or 2020-03-16T10:30:15Z. To pass a timezone offset in a query string, percent encode the plus sign. For example 2020-04-18T10:42:41.000%2B0000. */
		returnCreationEndDate?: string;
		/** Return orders modified on or after this date. Accepts ISO 8601 date or date time. For example 2020-03-16 or 2020-03-16T10:30:15Z. To pass a timezone offset in a query string, percent encode the plus sign. For example 2020-04-18T10:42:41.000%2B0000. */
		returnLastModifiedStartDate?: string;
		/** Return orders modified on or before this date. Accepts ISO 8601 date or date time. For example 2020-03-16 or 2020-03-16T10:30:15Z. To pass a timezone offset in a query string, percent encode the plus sign. For example 2020-04-18T10:42:41.000%2B0000. */
		returnLastModifiedEndDate?: string;
		/** Maximum number of return orders per response. Must not exceed 200. */
		limit?: string;
	};
	'reviews.listCategories': {
		/** An array representing the IRP status values for the items. */
		itemStatus?: 'ENROLLED' | 'ELIGIBLE' | 'COMPLETE';
	};
	'reviews.listItems': {
		/** Scroll cursor for pagination. For the first request, pass "*" to fetch the initial page. For subsequent requests, pass the `scrollId` returned in the previous response. */
		scrollId: string;
		/** Search request criteria. Each object defines the parameters for an individual search operation. */
		search?: Array<{
			/** | Attribute | Description | Data Type | | --- | ----------- | ------- | | ITEM_NAME | Product name | string | | SKU | Specifies the item identifier. This value is defined by the seller. | string | */
			field?: 'ITEM_NAME' | 'SKU';
			value?: string;
		}>;
		/** Defines the set of filtering conditions to apply when retrieving items. Use this object to specify which items to include in the response based on their status, date range, category, and price. */
		filter: {
			/** | Attribute | Description | Data Type | | --- | ----------- | ------- | | ELIGIBLE | To get items which are eligible for the program. | string | | ENROLLED | To get items which are currently enrolled into the program. | string | | COMPLETE | To get items which have attained target reviews… */
			itemStatus: 'ELIGIBLE' | 'ENROLLED' | 'COMPLETE';
			/** Date range to filter impressions, page views, and sales. */
			dateRange?: '7DAYS' | '14DAYS' | '30DAYS';
			/** Represents the category to which an item belongs. */
			category?: Array<string>;
			/** Price range of the items. */
			price?: {
				/** Minimum price of the item. */
				minimum?: number;
				/** Maximum price of the item. */
				maximum?: number;
			};
			/** Filter items by customer favorite status. Set to true to return only customer favorite items. Set to false to return only non-customer favorite items. If omitted, all items are returned regardless of customer favorite status. */
			isCustomerFavorite?: boolean;
		};
		/** An array of sorting criteria objects. Each object specifies how the results should be ordered based on one or more item attributes. */
		sort?: Array<{
			/** The item attribute to use for sorting. | Attribute | Description | Data Type | | --- | ----------- | ------- | | ITEM_PRIORITY | Recommended priority of the item by Walmart. | integer | | PRICE | Item price | integer | */
			field?: 'ITEM_PRIORITY' | 'PRICE';
			order?: 'ASC' | 'DESC';
			/** Determines the order in which sorting rules are applied when multiple fields are specified. Lower numbers indicate higher priority. */
			priority?: number;
		}>;
	};
	'reviews.updateItems': {
		/** Action to apply to all items. - ENROLL: Enroll items into the program. Data type: String - DISENROLL: Opt out items from the program. Data type: String */
		status: 'ENROLL' | 'DISENROLL';
		/** List of items to update. */
		items: Array<{
			/** Specifies the item identifier assigned by Walmart. */
			itemId: string;
			/** Sets the target number of reviews to collect for this item during enrollment. Default is 5. Maximum allowed is 20. */
			targetReviews?: number;
		}>;
	};
	'richMedia.listAssets': {
		/** Indicates the page number to return in the paginated result set. Use this parameter to navigate through multiple pages of results. The value should be a positive integer. For example, 1 for the first page, 2 for the second, and so on. */
		page?: number;
		/** Defines the maximum number of items to return per page when retrieving paginated data. Use this parameter to control the number of results included in a single page. The value should be a positive integer. */
		limit?: number;
		/** Filters assets by linked GTIN. Provide multiple GTINs as a list. If omitted, all assets are returned. */
		linkedGtins?: Array<string>;
		/** Filters assets by rich media title or asset title. If omitted, all assets are returned. */
		richMediaTitle?: string;
		/** Filters assets by rich media type. Allowed value: `VIDEO`. */
		richMediaType?: 'VIDEO';
	};
	'richMedia.update': {
		SupplierItemFeedHeader: WalmartRichmediaoperationSupplierItemFeedHeaderInput;
		/** One or multiple rich media asset details and associated items. */
		SupplierItem: Array<WalmartRichmediaoperationSupplierItemPayloadInput>;
	};
	'settings.associateFulfillmentCenter': {
		/** Header for the ship node association request. */
		shipNodeHeader?: {
			/** Version of the request. Example: 1.2 */
			version?: string;
		};
		/** Array of ship nodes to associate with the Marketplace account. */
		shipNode?: Array<{
			/** The fulfillment center or ship node which uniquely identifies each facility and is retrieved from the Get all third-party fulfillment providers API. */
			shipNode?: string;
			/** Status of fulfillment center. Allowed values: ``ACTIVE`, `INACTIVE`. */
			status?: string;
		}>;
	};
	'settings.createAccount': {
		/** Operating Schedule for the carrier */
		carrierWeekendCalendar?: {
			/** The operating schedule for the carrier on Sundays. */
			sunday?: {
				/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
				workingDay?: boolean;
			};
			/** Operating schedule for the carrier on Saturdays. */
			saturday?: {
				/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
				workingDay?: boolean;
			};
		};
		/** Calendar Day Overrides to update override dates. Format for Date is ISO 8601. */
		calendarDayOffOverrides: {
			/** Calendar Date to be overridden */
			overrideDate: string;
			/** Action type for the override date. Can be `ADD` or `REMOVE`. */
			actionType: string;
		};
	};
	'settings.createFulfillmentCenter': {
		/** Header for the ship node creation request. */
		shipNodeHeader?: {
			/** Version of the request. Example: 1.2 */
			version?: string;
		};
		shipNode?: Array<{
			/** Name of the fulfillment center. */
			shipNodeName?: string;
			/** Status of fulfillment center. Allowed values: ACTIVE, INACTIVE.. */
			status?: string;
			/** Time zone that the seller ships from. Allowed timezones: PST, MST, CST, EST, PDT, MDT, CDT, EDT, ADT, NDT, GMT, CET, TRT, IST, CTT, HKT, SGT, ICT, JST, KST, VST, and CLT. */
			timeZone?: string;
			/** The services supported by the defined physical ship node . The allowed values: TWO_DAY_DELIVERY. */
			distributorSupportedServices?: Array<string>;
			/** Custom node identifier provided by seller. Allowed values are alphanumeric | String */
			customNodeId?: string;
			/** Postal code of the fulfillment center. */
			postalAddress?: {
				/** Street address of the fulfillment center. */
				addressLine1?: string;
				/** Street address of the fulfillment center. */
				addressLine2?: string;
				/** City of the fulfillment center. */
				city?: string;
				/** State of the fulfillment center. */
				state?: string;
				/** Time zone that the seller ships from. Allowed timezones: PST, MST, CST, EST, PDT, MDT, CDT, EDT, ADT, NDT, GMT, CET, TRT, IST, CTT, HKT, SGT, ICT, JST, KST, VST, and CLT. */
				country?: string;
				/** Postal code of the fulfillment center. */
				postalCode?: string;
			};
			/** Shipping Details. */
			shippingDetails?: Array<{
				/** Shipping type provided. */
				twoDayShipping?: Array<{
					/** Name of the shipping carrier. Carrier names can be retrieved from the Get carrier methods API. */
					carrierMethodName?: string;
					/** Shipping method. */
					carrierMethodType?: string;
				}>;
			}>;
			/** Calendar day promise details. For examples, please refer to 'Sample 2 - Calendar Day Configurations' in request & response samples. */
			calendarDayConfiguration?: {
				/** Operating Schedule for the fulfillment center */
				standardProcessingSchedule: {
					/** The processing schedule for the fulfillment center on Sundays. */
					sunday: {
						/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
						isWorkingDay: boolean;
						/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. If not provided in the request body, then by default it will be set to '14:00'. Example: '09:30'(HH:mm) */
						cutOffTime?: string;
					};
					/** The processing schedule for the fulfillment center on Mondays. */
					monday: {
						/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
						isWorkingDay: boolean;
						/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. If not provided in the request body, then by default it will be set to '14:00'. Example: '09:30'(HH:mm) */
						cutOffTime?: string;
					};
					/** The processing schedule for the fulfillment center on Tuesdays. */
					tuesday: {
						/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
						isWorkingDay: boolean;
						/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. If not provided in the request body, then by default it will be set to '14:00'. Example: '09:30'(HH:mm) */
						cutOffTime?: string;
					};
					/** The processing schedule for the fulfillment center on Wednesdays. */
					wednesday: {
						/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
						isWorkingDay: boolean;
						/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. If not provided in the request body, then by default it will be set to '14:00'. Example: '09:30'(HH:mm) */
						cutOffTime?: string;
					};
					/** The processing schedule for the fulfillment center on Thursdays. */
					thursday: {
						/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
						isWorkingDay: boolean;
						/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. If not provided in the request body, then by default it will be set to '14:00'. Example: '09:30'(HH:mm) */
						cutOffTime?: string;
					};
					/** The processing schedule for the fulfillment center on Fridays. */
					friday: {
						/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
						isWorkingDay: boolean;
						/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. If not provided in the request body, then by default it will be set to '14:00'. Example: '09:30'(HH:mm) */
						cutOffTime?: string;
					};
					/** The processing schedule for the fulfillment center on Saturdays. */
					saturday: {
						/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
						isWorkingDay: boolean;
						/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. If not provided in the request body, then by default it will be set to '14:00'. Example: '09:30'(HH:mm) */
						cutOffTime?: string;
					};
				};
				/** List of additional days on which the fulfillment center is closed. For example, if the fulfillment center is closed on New Year’s Day, then add the date in the list. If there are no additional off days, then this list will be empty. Use ISO 8601 format for date. For example: '2021-07-16'(yyyy-MM-dd) */
				additionalDaysOff: Array<string>;
			};
		}>;
	};
	'settings.createShippingTemplate': {
		/** Shipping Template Name */
		name?: string;
		/** Shipping Template Type, should be CUSTOM or 3PL Specific. */
		type?: string;
		/** This is the shipping model type. TIERED_PRICING: This model means that you charge shipping based on the price of the item PER_SHIPMENT_PRICING: This model means that you charge shipping based on the weight of your items (per pound), or you charge shipping based on the number of items purchased… */
		rateModelType?: string;
		/** Shipping Template Status, Can be `ACTIVE` or `INACTIVE` status. */
		status?: string;
		/** Array of different ship methods of a shipping template. */
		shippingMethods?: Array<{
			/** | Attribute | Description | Data Type | | ---- | ----------------- | ------- | | VALUE | All Marketplace Sellers must offer Value shipping to Walmart.com customers for items that can't ship within expected transit times for standard shipping. | string | | STANDARD | You are required to offer… */
			shipMethod:
				| 'VALUE'
				| 'STANDARD'
				| 'THREE_DAY'
				| 'TWO_DAY'
				| 'ONE_DAY'
				| 'FREIGHT';
			/** Shipping Method Status, Can be ACTIVE or INACTIVE status */
			status: 'ACTIVE' | 'INACTIVE';
			/** Contains an array of Regions, an array of Address Type, Transit Time and Per shipping charge or array of Tired Shipping Charge */
			configurations: Array<{
				/** Supported Regions includes 48 State Street, 48 State – Street Po Box/Street, AK and HI – Street etc */
				regions: Array<{
					regionCode: string;
					regionName?: string;
					subRegions?: Array<{
						subRegionCode: string;
						subRegionName?: string;
						states?: Array<{
							stateCode: string;
							stateName?: string;
							stateSubregions?: Array<{
								stateSubregionCode: string;
								stateSubregionName?: string;
							}>;
						}>;
					}>;
				}>;
				/** Supported address types like PO_BOX STREET MILITARY */
				addressTypes: Array<'PO_BOX' | 'MILITARY' | 'STREET'>;
				/** Time in transit */
				transitTime: number;
				/** Charge per shipping */
				perShippingCharge?: {
					/** Unit of Measure eg. LB */
					unitOfMeasure: string;
					/** Shipping and handling charge. */
					shippingAndHandling?: {
						/** The numerical amount for that charge. Example: 9.99 */
						amount: number;
						/** The type of currency for the charge. Example: USD for US Dollars */
						currency: string;
					};
					/** Per Item Charge */
					chargePerWeight?: {
						/** Charge Per weight, value USD */
						amount: number;
						/** Currency, eg. USD */
						currency: string;
					};
					/** Per Weight Charge */
					chargePerItem?: {
						/** Charge Per Item, value USD */
						amount: number;
						/** Currency, eg. USD */
						currency: string;
					};
				};
				/** Tiered Shipping Charges */
				tieredShippingCharges?: Array<{
					/** Minimum Limit */
					minLimit: number;
					/** Maximum Limit */
					maxLimit: number;
					/** Details of Shipping Charge */
					shipCharge?: {
						/** Charge Per Item, value USD */
						amount: number;
						/** Currency, eg. USD */
						currency: string;
					};
				}>;
			}>;
		}>;
		/** Shipping type of template. Example - INTERNATIONAL */
		shippingType?: string;
		/** List of fulfilment center ids for international template. The fulfilmentcenterIds should belong to one country. */
		fulfillmentCenterIds?: Array<string>;
	};
	'settings.deleteShippingTemplate': {
		/** Shipping template ID of the template to be deleted. */
		templateId: string;
	};
	'settings.getAccount': Record<string, never>;
	'settings.getActivationStatus': Record<string, never>;
	'settings.getCoverage': Record<string, never>;
	'settings.getPartnerConfigurations': Record<string, never>;
	'settings.getShippingConfigurations': Record<string, never>;
	'settings.getShippingTemplate': {
		/** Shipping template ID of the template to be deleted. */
		templateId: string;
	};
	'settings.listCarrierMethods': Record<string, never>;
	'settings.listFulfillmentCenters': {
		/** Flag to specify if calendarDayConfiguration block will be included in the response. Allowed values are true or false. */
		includeCalendarDayConfiguration?: boolean;
	};
	'settings.listProviders': Record<string, never>;
	'settings.listShippingTemplates': Record<string, never>;
	'settings.updateAccount': {
		/** Operating Schedule for the carrier */
		carrierWeekendCalendar?: {
			sunday?: {
				/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
				workingDay?: boolean;
			};
			saturday?: {
				/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
				workingDay?: boolean;
			};
		};
		/** Calendar Day Overrides to update override dates. Format for Date is ISO 8601. */
		calendarDayOffOverrides: {
			/** Calendar Date to be overridden */
			overrideDate: string;
			/** Action type for the override date. Can be ADD or REMOVE */
			actionType: string;
		};
	};
	'settings.updateFulfillmentCenter': {
		/** Header for the ship node update request. */
		shipNodeHeader?: {
			/** Version of the request. Example: 1.2 */
			version?: string;
		};
		/** Object containing the details of the fulfillment center to be updated. */
		shipNode?: {
			/** The fulfillment center or ship node Id which uniquely identifies each facility and is autogenerated during the creation of fulfillment center. Every time a facility is added, a new ship node id is generated. */
			shipNode?: string;
			/** Name of the fulfillment center. */
			shipNodeName?: string;
			/** Status of fulfillment center. Allowed values: ACTIVE, INACTIVE.. */
			status?: string;
			/** Time zone that the seller ships from. Allowed timezones: PST, MST, CST, EST, PDT, MDT, CDT, EDT, ADT, NDT, GMT, CET, TRT, IST, CTT, HKT, SGT, ICT, JST, KST, VST, and CLT. */
			timeZone?: string;
			/** The services supported by the defined physical ship node . The allowed values: TWO_DAY_DELIVERY. */
			distributorSupportedServices?: Array<string>;
			/** Custom node identifier provided by seller. Allowed values are alphanumeric | String */
			customNodeId?: string;
			/** Postal code of the fulfillment center. */
			postalAddress?: {
				/** Street address of the fulfillment center. */
				addressLine1?: string;
				/** Street address of the fulfillment center. */
				addressLine2?: string;
				/** City of the fulfillment center. */
				city?: string;
				/** State of the fulfillment center. */
				state?: string;
				/** Time zone that the seller ships from. Allowed timezones: PST, MST, CST, EST, PDT, MDT, CDT, EDT, ADT, NDT, GMT, CET, TRT, IST, CTT, HKT, SGT, ICT, JST, KST, VST, and CLT. */
				country?: string;
				/** Postal code of the fulfillment center. */
				postalCode?: string;
			};
			/** Shipping Details. */
			shippingDetails?: Array<{
				/** Shipping type provided. */
				twoDayShipping?: Array<{
					/** Name of the shipping carrier. Carrier names can be retrieved from the Get carrier methods API. */
					carrierMethodName?: string;
					/** Shipping method. */
					carrierMethodType?: string;
				}>;
			}>;
			/** Calendar day promise details. For examples, please refer to 'Sample 2 - Calendar Day Configurations' in request & response samples. */
			calendarDayConfiguration?: {
				/** Operating Schedule for the fulfillment center */
				standardProcessingSchedule: {
					/** The processing schedule for the fulfillment center on Sundays. */
					sunday: {
						/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
						isWorkingDay: boolean;
						/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. If not provided in the request body, then by default it will be set to '14:00'. Example: '09:30'(HH:mm) */
						cutOffTime?: string;
					};
					/** The processing schedule for the fulfillment center on Mondays. */
					monday: {
						/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
						isWorkingDay: boolean;
						/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. If not provided in the request body, then by default it will be set to '14:00'. Example: '09:30'(HH:mm) */
						cutOffTime?: string;
					};
					/** The processing schedule for the fulfillment center on Tuesdays. */
					tuesday: {
						/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
						isWorkingDay: boolean;
						/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. If not provided in the request body, then by default it will be set to '14:00'. Example: '09:30'(HH:mm) */
						cutOffTime?: string;
					};
					/** The processing schedule for the fulfillment center on Wednesdays. */
					wednesday: {
						/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
						isWorkingDay: boolean;
						/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. If not provided in the request body, then by default it will be set to '14:00'. Example: '09:30'(HH:mm) */
						cutOffTime?: string;
					};
					/** The processing schedule for the fulfillment center on Thursdays. */
					thursday: {
						/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
						isWorkingDay: boolean;
						/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. If not provided in the request body, then by default it will be set to '14:00'. Example: '09:30'(HH:mm) */
						cutOffTime?: string;
					};
					/** The processing schedule for the fulfillment center on Fridays. */
					friday: {
						/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
						isWorkingDay: boolean;
						/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. If not provided in the request body, then by default it will be set to '14:00'. Example: '09:30'(HH:mm) */
						cutOffTime?: string;
					};
					/** The processing schedule for the fulfillment center on Saturdays. */
					saturday: {
						/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
						isWorkingDay: boolean;
						/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. If not provided in the request body, then by default it will be set to '14:00'. Example: '09:30'(HH:mm) */
						cutOffTime?: string;
					};
				};
				/** List of additional days on which the fulfillment center is closed. For example, if the fulfillment center is closed on New Year’s Day, then add the date in the list. If there are no additional off days, then this list will be empty. Use ISO 8601 format for date. For example: '2021-07-16'(yyyy-MM-dd) */
				additionalDaysOff: Array<string>;
				/** Operating Schedule for the carrier */
				carrierWeekendCalendar?: {
					/** The operating schedule for the carrier on Sundays. */
					sunday?: {
						/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
						workingDay?: boolean;
					};
					/** Operating schedule for the carrier on Saturdays. */
					saturday?: {
						/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
						workingDay?: boolean;
					};
				};
			};
		};
	};
	'settings.updateShippingTemplate': {
		/** Shipping Template ID of the template to be deleted. */
		templateId: string;
		/** Shipping Template Name */
		name: string;
		/** Shipping Template Type, should be CUSTOM or 3PL Specific */
		type: 'DEFAULT' | 'CUSTOM' | 'DELIVERR';
		/** This is the shipping model type. TIERED_PRICING: This model means that you charge shipping based on the price of the item PER_SHIPMENT_PRICING: This model means that you charge shipping based on the weight of your items (per pound), or you charge shipping based on the number of items purchased… */
		rateModelType: 'TIERED_PRICING' | 'PER_SHIPMENT_PRICING';
		/** Shipping Template Status, Can be ACTIVE or INACTIVE status */
		status: 'ACTIVE' | 'INACTIVE';
		/** Array of different ship methods of a Shipping Template */
		shippingMethods: Array<{
			/** | Attribute | Description | Data Type | | ---- | ----------------- | ------- | | VALUE | All Marketplace Sellers must offer Value shipping to Walmart.com customers for items that can't ship within expected transit times for standard shipping. | string | | STANDARD | You are required to offer… */
			shipMethod:
				| 'VALUE'
				| 'STANDARD'
				| 'THREE_DAY'
				| 'TWO_DAY'
				| 'ONE_DAY'
				| 'FREIGHT';
			/** Shipping Method Status, Can be ACTIVE or INACTIVE status */
			status: 'ACTIVE' | 'INACTIVE';
			/** Contains an array of Regions, an array of Address Type, Transit Time and Per shipping charge or array of Tired Shipping Charge */
			configurations: Array<{
				/** Supported Regions includes 48 State Street, 48 State – Street Po Box/Street, AK and HI – Street etc */
				regions: Array<{
					/** For the US, the supported region code is C. Refer to the [link] */
					regionCode: string;
					/** For the US, the supported region names include 48 State Street, 48 State - Street Po Box/Street, AK and HI-Street etc. Refer to the [link] . */
					regionName?: string;
					/** List of supported sub-region names. */
					subRegions?: Array<{
						subRegionCode: string;
						subRegionName?: string;
						states?: Array<{
							stateCode: string;
							stateName?: string;
							stateSubregions?: Array<{
								stateSubregionCode: string;
								stateSubregionName?: string;
							}>;
						}>;
					}>;
				}>;
				/** Supported address types like PO_BOX STREET MILITARY */
				addressTypes: Array<'PO_BOX' | 'MILITARY' | 'STREET'>;
				/** Time in transit */
				transitTime: number;
				/** Charge per shipping */
				perShippingCharge?: {
					/** Unit of Measure eg. LB */
					unitOfMeasure: string;
					/** Shipping and Handling Charge */
					shippingAndHandling?: {
						/** The numerical amount for that charge. Example: 9.99 */
						amount: number;
						/** The type of currency for the charge. Example: USD for US Dollars */
						currency: string;
					};
					/** Per Item Charge */
					chargePerWeight?: {
						/** Charge Per weight, value USD */
						amount: number;
						/** Currency, eg. USD */
						currency: string;
					};
					/** Per Weight Charge */
					chargePerItem?: {
						/** Charge Per Item, value USD */
						amount: number;
						/** Currency, eg. USD */
						currency: string;
					};
				};
				/** Tiered Shipping Charges */
				tieredShippingCharges?: Array<{
					/** Minimum Limit */
					minLimit: number;
					/** Maximum Limit */
					maxLimit: number;
					/** Details of Shipping Charge */
					shipCharge?: {
						/** Charge Per Item, value USD */
						amount: number;
						/** Currency, eg. USD */
						currency: string;
					};
				}>;
			}>;
		}>;
		/** Shipping type of template. Example - INTERNATIONAL */
		shippingType?: string;
		/** List of fulfilment center ids for international template. The fulfilmentcenterIds should belong to one country. */
		fulfillmentCenterIds?: Array<string>;
	};
	'shipping.createLabel': {
		/** Package Type. This value maps to 'packageTypeShortName' from Supported carrier package types API response. */
		packageType: string;
		/** Box dimensions and weight for a shipping package. */
		boxDimensions: {
			/** The length of the package. Required when packageType is CUSTOM_PACKAGE, not required for other standard package types (Example: FEDEX_ENVELOPE, FEDEX_PAK) where dimensions are predetermined by the carrier.The Unit is determined by boxDimensionUnit. */
			boxLength?: number;
			/** The width of the package. Required when packageType is CUSTOM_PACKAGE, not required for other standard package types (Example: FEDEX_ENVELOPE, FEDEX_PAK) where dimensions are predetermined by the carrier.The Unit is determined by boxDimensionUnit. */
			boxWidth?: number;
			/** The height of the package. Required when packageType is CUSTOM_PACKAGE, not required for other standard package types (Example: FEDEX_ENVELOPE, FEDEX_PAK) where dimensions are predetermined by the carrier.The Unit is determined by boxDimensionUnit. */
			boxHeight?: number;
			/** The weight of the package. Required for all package types. The Unit is determined by boxWeightUnit. */
			boxWeight: number;
			/** Unit of measurement for the package length, width, and height. Allowed values: IN (inches), FT (feet), CM (centimeters). Required when packageType is CUSTOM_PACKAGE, not required for other standard package types (Example: FEDEX_ENVELOPE, FEDEX_PAK) where dimensions are predetermined by the carrier. */
			boxDimensionUnit?: 'IN' | 'FT' | 'CM';
			/** Unit of measurement for the package weight. Allowed values: LB (pounds), KG (kilograms), OZ (ounces). */
			boxWeightUnit: 'LB' | 'KG' | 'OZ';
		};
		/** Box Items */
		boxItems: Array<{
			/** The stock keeping unit of an item. */
			sku: string;
			/** Quantity of the item. */
			quantity: number;
			/** PO line number. */
			lineNumber: string;
			/** The name of the product. This parameter is required if carrier is opted as 'Yanwen' and also for shipping from India(IN) to United-States(US). */
			productName?: string;
			/** The name of the product in Mandarin. This parameter is required if carrier is opted as 'Yanwen'. */
			productNameInLocale?: string;
			/** HS Code, Harmonized System code, is a six-digit numerical identifier used for classifying traded products worldwide. This is a mandatory field for India(IN) to United-States(US) shipping. */
			hsCode?: string;
			/** Origin state. This field is mandatory for shipments from India (IN) to the United States (US). */
			originState?: string;
			/** Origin city. This field is mandatory for shipments from India (IN) to the United States (US). */
			originCity?: string;
			/** Country of origin. This field is mandatory for shipments from India (IN) to the United States (US). */
			countryOfOrigin?: string;
		}>;
		/** From address */
		fromAddress?: {
			/** Contact name */
			contactName: string;
			/** Company name */
			companyName?: string;
			/** Address Line 1 */
			addressLine1: string;
			/** Address Line 2 */
			addressLine2?: string;
			/** City of the from address location. */
			city: string;
			/** State or province of the from address. Use the standard two-letter code where applicable (example, CA, TX). */
			state: string;
			/** ZIP or postal code of the from address location. */
			postalCode: string;
			/** Country code of the from address location (example, US). */
			country: string;
			/** Phone number associated with the from address location. */
			phone: string;
			/** Email address associated with the from address location. */
			email?: string;
		};
		/** Purchase order ID */
		purchaseOrderId: string;
		/** Carrier name. This value maps to 'shortName' from the supported carriers API response. Currently, Fedex, USPS, and UPS are supported carriers. */
		carrierName: string;
		/** Carrier service type. This value maps to 'serviceTypes.name' from Shipping Estimates API response */
		carrierServiceType: string;
		/** Add-on response items. Add-ons can be opted during label generation for a shipping. Supported values for Add-ons are INSURANCE and SIGNATURE. We support standard SIGNATURE Type for now. */
		addOns?: Array<'SIGNATURE' | 'INSURANCE'>;
		/** Return Address. This is only mandatory field for yanwen. */
		returnAddress?: {
			/** Contact name */
			contactName: string;
			/** Address Line 1 */
			addressLine1: string;
			/** Address Line 2 */
			addressLine2?: string;
			/** City of the return address location. */
			city: string;
			/** State or province of the return address. Use the standard two-letter code where applicable (example, CA, TX). */
			state: string;
			/** ZIP or postal code of the return address location. */
			postalCode: string;
			/** Country code of the return address location (example, US). */
			country: string;
			/** Phone number associated with the return address location. */
			phone: string;
			/** Email address associated with the return address location. */
			email?: string;
			/** ship Node */
			shipNode?: string;
		};
		/** hasBattery flag. Pass 'true' if the shipment consists of battery. This is a mandatory field for yanwen. */
		hasBattery?: boolean;
		/** Hazmat flag. Pass `true` if the shipment contains hazardous material. */
		hazmat?: boolean;
		/** Hazmat consent type. **Required when `hazmat` is `true`.** Indicates the regulatory classification of the hazardous material being shipped. Allowed values: `FULLY_REGULATED, REGULATED`. Use the [U.S. DOT "Check the Box" guidance](https://www.transportation.gov/check-the-box) to verify if your… */
		hazmatConsent?: 'FULLY_REGULATED' | 'REGULATED';
		/** Account type. This is a mandatory field for Bring Your Own Account (BYOA). */
		accountType?: string;
		/** Optional. The ship-on date for the label in YYYY-MM-DD format. Use the [Get ship-on-date API](https://developer.walmart.com/api/us/mp/ship-with-walmart#operation/getShipOnDate) to retrieve the valid ship-on date window before creating a label. */
		shipOnDate?: string;
	};
	'shipping.createScanForm': {
		/** Client-generated unique identifier for this scan form. Acts as a natural idempotency key — submitting a second POST with the same scanFormId returns 409 Conflict without creating a duplicate. Use a deterministic value (e.g., sellerId + shipOnDate + shipNode) to enable safe retries on network… */
		scanFormId: string;
		/** Carrier short name for the scan form request. This value maps to shortName from the supported carriers API response. */
		carrierName: string;
		/** Ship-on date for the scan form. This is the date when the shipment is scheduled for carrier pickup. Format: yyyy-MM-dd. */
		shipOnDate: string;
		/** Origin address used for the scan form. */
		fromAddress: {
			/** Contact name for the origin address. */
			contactName: string;
			/** Company name for the origin address. */
			companyName?: string;
			/** First line of the origin street address. */
			addressLine1: string;
			/** Second line of the origin street address, such as suite or unit. */
			addressLine2?: string;
			/** Origin city name. */
			city: string;
			/** Origin state or province. Use the region code when available. For example, CA, AK. */
			state: string;
			/** Origin postal or ZIP code. */
			postalCode: string;
			/** Origin country code. Use a two-letter code. For example, US, CN, IN. */
			country: string;
			/** Origin contact phone number. */
			phone: string;
			/** Origin contact email address. */
			email?: string;
		};
		/** List of tracking numbers to include in the scan form. Maximum 200 tracking numbers per scan form (USPS limit). */
		trackingNumbers: Array<string>;
		/** Carrier service type. This value maps to serviceTypes.name from the shipping estimates API response. */
		carrierServiceType?: string;
		/** Requested scan form output format. Allowed values: PDF, ZPL, PNG, BLOB. Default is PDF. */
		documentFormat: string;
	};
	'shipping.discardLabel': {
		/** carrierShortName from getCarriers API */
		carrierShortName: string;
		/** trackingNo */
		trackingNo: string;
	};
	'shipping.getEstimate': {
		/** Box dimensions and weight for a shipping package. */
		boxDimensions: {
			/** Length of the package. Required when packageType is CUSTOM_PACKAGE; not required for other standard package types (e.g., FEDEX_ENVELOPE, FEDEX_PAK) where dimensions are predetermined by the carrier.The Unit is determined by boxDimensionUnit. */
			boxLength?: number;
			/** Width of the package. Required when packageType is CUSTOM_PACKAGE; not required for other standard package types (e.g., FEDEX_ENVELOPE, FEDEX_PAK) where dimensions are predetermined by the carrier.The Unit is determined by boxDimensionUnit. */
			boxWidth?: number;
			/** Height of the package. Required when packageType is CUSTOM_PACKAGE; not required for other standard package types (e.g., FEDEX_ENVELOPE, FEDEX_PAK) where dimensions are predetermined by the carrier.The Unit is determined by boxDimensionUnit. */
			boxHeight?: number;
			/** Weight of the package. Required for all package types. The Unit is determined by boxWeightUnit. */
			boxWeight: number;
			/** Unit of measurement for the package length, width, and height. Allowed values: IN (inches), FT (feet), CM (centimeters). Required when packageType is CUSTOM_PACKAGE; not required for other standard package types (e.g., FEDEX_ENVELOPE, FEDEX_PAK) where dimensions are predetermined by the carrier. */
			boxDimensionUnit?: 'IN' | 'FT' | 'CM';
			/** Unit of measurement for the package weight. Allowed values: LB (pounds), KG (kilograms), OZ (ounces). */
			boxWeightUnit: 'LB' | 'KG' | 'OZ';
		};
		/** The estimated delivery date will be fetched from purchase order provided. */
		deliverByDate?: string;
		/** The ship by date will be fetched from purchase order provided. */
		shipByDate?: string;
		/** Seller's fulfillment center address. */
		fromAddress: {
			/** ZIP or postal code of the seller's fulfillment center. */
			postalCode: string;
			/** Country code of the seller's fulfillment center (example, US). */
			countryCode: string;
			/** Street address lines for the seller's fulfillment center. */
			addressLines: Array<string>;
			/** City of the seller's fulfillment center. */
			city: string;
			/** State or province of the seller's fulfillment center. Use the standard two-letter code (example, CA, TX). */
			state: string;
		};
		/** To Address - Customer's delivery address. */
		toAddress: {
			/** ZIP or postal code of the customer's delivery address. */
			postalCode: string;
			/** Country code of the customer's delivery address (example, US). */
			countryCode: string;
			/** Street address lines for the customer's delivery address. Provide up to two lines. */
			addressLines: Array<string>;
			/** City of the customer's delivery address. */
			city: string;
			/** State or province of the customer's delivery address. Use the standard two-letter code (example, CA, TX). */
			state: string;
		};
		/** Carriers List. This value maps to 'shortName' from All carriers API response.If not provided, it will fetch response for all service types. */
		carriers?: Array<string>;
		/** Package Type. This value maps to 'packageTypeShortName' from All carrier package types API response. */
		packageType: string;
		/** Delivery promise date flag. Pass 'false' if only services meeting promised delivery dates needs to be fetched, else 'true' to fetch all supported delivery dates */
		includeServicesNotMeetingDeliveryPromise?: boolean;
		/** An unique identifier associated with the seller's purchase order. */
		purchaseOrderId: string;
		/** boxItems - A list of items that the seller will be shipping in this package. Each item must correspond to a line item in the specified purchaseOrder. The lineId and SKU fields are used to uniquely identify the specific item being shipped. */
		boxItems: Array<{
			/** sku of an item */
			sku: string;
			/** Quantity of Item */
			quantity: number;
			/** PO Line Number */
			lineNumber: string;
		}>;
		/** addOns flag. Pass 'true' to fetch all addOns cost and we support two add ons type: SIGNATURE and INSURANCE. To get Insurance Estimate, please provide purchaseOrderId and boxItems details. By default, The value of addOns will be false. */
		addOns?: boolean;
		/** hasBattery flag. Pass 'true' if the shipment consists of battery. This is a mandatory field for yanwen. */
		hasBattery?: boolean;
	};
	'shipping.getLabel': {
		/** purchaseOrderId */
		purchaseOrderId: string;
	};
	'shipping.getLabelByTracking': {
		/** carrierShortName */
		carrierShortName: string;
		/** trackingNo */
		trackingNo: string;
	};
	'shipping.getScanForm': {
		/** Manifest ID returned by the create scan form API. Use this value to download the scan form document. */
		manifestId: string;
	};
	'shipping.getShipOnDate': {
		/** Ship node identifier. */
		shipNodeId: string;
		/** The estimated ship date of the order in MM/DD/YYYY format. Example: `/v3/shipping/ship-nodes/{shipNodeId}/ship-on-date?estimatedShipDate={MM/dd/yyyy}`. */
		estimatedShipDate: string;
	};
	'shipping.listCarriers': Record<string, never>;
	'shipping.listPackageTypes': {
		/** carrierShortName fetched from carrier API response or pass 'ALL' to fetch all package types of supported carriers */
		carrierShortName: string;
	};
	'simplifiedShipping.create': {
		/** Simplified Shipping Settings */
		simplifiedShippingSettings: {
			/** Account configuration to be set for a seller, comprising of Carrier configurations and Region configurations. */
			accountConfigs?: {
				/** Flag used to migrate/not migrate all the eligible offers for a seller. */
				migrateEligibleOffers?: boolean;
				/** Provides all carrier services you use during the order execution for the respective shipping methods. You can rate shop within the recommended ship method while staying protected against carrier delays. */
				carrierConfigs?: Array<{
					/** Defines the shipping speed and associated carrier services that you typically use to fulfill the orders. SSS automatically calculates accurate transit times, reduces manual setup and keeps your OTD protected from carrier delays. */
					shippingMethod?: 'VALUE' | 'STANDARD' | 'EXPEDITED' | 'RUSH';
					/** Carrier configurations to use for shipping, including carrier details and corresponding region coverage. */
					configurations?: Array<{
						/** Region configurations specifying shipping coverage by carrier. */
						regions?: Array<{
							/** Region code for covered shipping. */
							regionCode?: 'C' | 'H' | 'P' | 'A';
							/** Region name for covered shipping. */
							regionName?:
								| '48 State'
								| 'AK and HI'
								| 'US Protectorates'
								| 'APO/FPO';
							/** Subregion configurations covered by this carrier. */
							subRegions?: Array<{
								/** Subregion code for covered shipping. */
								subRegionCode?: string;
								/** Subregion name for covered shipping. */
								subRegionName?: string;
								/** States covered in this subregion for shipping. */
								states?: Array<{
									/** State code or covered shipping. */
									stateCode?: string;
									/** State name for covered shipping. */
									stateName?: string;
								}>;
							}>;
						}>;
						/** The address types eligible for shipping within the specified region, subregion, and states. */
						addressTypes?: Array<'PO_BOX' | 'MILITARY' | 'STREET'>;
						/** Shipping charge to be applied for the given carrier service and region. */
						shippingCharge?: Array<{
							/** Type of shipping rate model. `PER_SHIPMENT_PRICING`: Charges based on item weight (per pound) or quantity per order. */
							rateModelType?: 'PER_SHIPMENT_PRICING';
							/** Charge per shipping. */
							perShippingCharge?: {
								/** Unit of measure for shipping charges (For example, LB). */
								unitOfMeasure: string;
								/** Shipping and handling charge */
								shippingAndHandling?: {
									/** Shipping and handling charge amount. */
									amount: number;
									/** The type of currency for the charge. Example: `USD` for US Dollars */
									currency: 'USD';
								};
								/** Shipping charge per unit weight (amount and currency). */
								chargePerWeight?: {
									/** Charge Per weight, value USD */
									amount: number;
									/** Currency, eg. USD */
									currency: 'USD';
								};
								/** Shipping charge per item. */
								chargePerItem?: {
									/** Charge amount per item. */
									amount: number;
									/** Currency, eg. USD */
									currency: 'USD';
								};
							};
						}>;
					}>;
					/** Carrier configurations to use for shipping, such as carrier name and carrier service. */
					carriers?: Array<{
						/** Name of the carrier to use for shipping. */
						carrierName?: 'Fedex' | 'UPS' | 'USPS';
						/** Service name of the carrier to use for shipping */
						carrierService?:
							| 'UPS_NEXTDAY_AIR'
							| 'USPS_PRIORITY_MAIL'
							| 'USPS_PRIORITY_MAIL_EXPRESS'
							| 'FEDEX_HOME_DELIVERY'
							| 'UPS_2DAY_AIR'
							| 'FEDEX_OVERNIGHT'
							| 'FEDEX_GROUND_ECONOMY'
							| 'FEDEX_EXPRESS'
							| 'FEDEX_2DAY_EXPRESS'
							| 'UPS_3DAY_SELECT'
							| 'UPS_GROUND'
							| 'UPS_SUREPOST'
							| 'USPS_GROUND';
					}>;
				}>;
			};
		};
	};
	'simplifiedShipping.get': Record<string, never>;
	'simplifiedShipping.migrateOffers': {
		/** ProgramAction feed header details */
		ProgramActionFeedHeader: {
			/** This is static spec version. */
			version: string;
			/** The associated language locale. */
			locale: string;
			/** This is is static Walmart BU. */
			businessUnit?: string;
		};
		/** This includes all the SKU ids and the type of shipping configuration to migrate. */
		ProgramAction: Array<{
			/** The type of shipping configuration to migrate. */
			Programs: {
				ShippingConfiguration: {
					/** Type of shipping configuration to where current SKU should be migrated to. Eligible values for the field are: `Simplified Shipping Settings` & `Manual Template` */
					itemShippingConfiguration: string;
				};
			};
			/** Item Identifier which needs to be migrated. */
			ItemIdentifiers: {
				/** SKU of the item which seller wants to migrate. */
				sku: string;
			};
		}>;
	};
	'simplifiedShipping.update': {
		/** Simplified Shipping Settings */
		simplifiedShippingSettings: {
			/** Account configuration to be set for a seller, comprising of Carrier configurations and Region configurations. */
			accountConfigs?: {
				/** Provides all carrier services you use during the order execution for the respective shipping methods. You can rate shop within the recommended ship method while staying protected against carrier delays. */
				carrierConfigs?: Array<{
					/** Defines the shipping speed and associated carrier services that you typically use to fulfill the orders. SSS automatically calculates accurate transit times, reduces manual setup and keeps your OTD protected from carrier delays. */
					shippingMethod?: 'VALUE' | 'STANDARD' | 'EXPEDITED' | 'RUSH';
					/** Carrier configurations to use for shipping, including carrier details and corresponding region coverage. */
					configurations?: Array<{
						/** Region configurations specifying shipping coverage by carrier. */
						regions?: Array<{
							/** Region code for covered shipping. */
							regionCode?: 'C' | 'H' | 'P' | 'A';
							/** Region name for covered shipping. */
							regionName?:
								| '48 State'
								| 'AK and HI'
								| 'US Protectorates'
								| 'APO/FPO';
							/** Subregion configurations covered by this carrier. */
							subRegions?: Array<{
								/** Subregion code for covered shipping. */
								subRegionCode?: string;
								/** Subregion name for covered shipping. */
								subRegionName?: string;
								/** States covered in this subregion for shipping. */
								states?: Array<{
									/** State code or covered shipping. */
									stateCode?: string;
									/** State name for covered shipping. */
									stateName?: string;
								}>;
							}>;
						}>;
						/** The address types eligible for shipping within the specified region, subregion, and states. */
						addressTypes?: Array<'PO_BOX' | 'MILITARY' | 'STREET'>;
						/** Shipping charge to be applied for the given carrier service and region. */
						shippingCharge?: Array<{
							/** Type of shipping rate model. `PER_SHIPMENT_PRICING`: Charges based on item weight (per pound) or quantity per order. */
							rateModelType?: 'PER_SHIPMENT_PRICING';
							/** Charge per shipping. */
							perShippingCharge?: {
								/** Unit of measure for shipping charges (For example, LB). */
								unitOfMeasure: string;
								/** Shipping and handling charge */
								shippingAndHandling?: {
									/** Shipping and handling charge amount. */
									amount: number;
									/** The type of currency for the charge. Example: `USD` for US Dollars */
									currency: 'USD';
								};
								/** Shipping charge per unit weight (amount and currency). */
								chargePerWeight?: {
									/** Charge Per weight, value USD */
									amount: number;
									/** Currency, eg. USD */
									currency: 'USD';
								};
								/** Shipping charge per item. */
								chargePerItem?: {
									/** Charge amount per item. */
									amount: number;
									/** Currency, eg. USD */
									currency: 'USD';
								};
							};
						}>;
					}>;
					/** Carrier configurations to use for shipping, such as carrier name and carrier service. */
					carriers?: Array<{
						/** Name of the carrier to use for shipping. */
						carrierName?: 'Fedex' | 'UPS' | 'USPS';
						/** Service name of the carrier to use for shipping */
						carrierService?:
							| 'UPS_NEXTDAY_AIR'
							| 'USPS_PRIORITY_MAIL'
							| 'USPS_PRIORITY_MAIL_EXPRESS'
							| 'FEDEX_HOME_DELIVERY'
							| 'UPS_2DAY_AIR'
							| 'FEDEX_OVERNIGHT'
							| 'FEDEX_GROUND_ECONOMY'
							| 'FEDEX_EXPRESS'
							| 'FEDEX_2DAY_EXPRESS'
							| 'UPS_3DAY_SELECT'
							| 'UPS_GROUND'
							| 'UPS_SUREPOST'
							| 'USPS_GROUND';
					}>;
				}>;
			};
		};
	};
	'simplifiedShipping.updateCenter': {
		/** Simplified Shipping Settings */
		simplifiedShippingSettings: {
			/** List of all fulfillment center IDs and their configurations. */
			shipNodeConfigs?: Array<{
				/** Array of fulfillment center IDs designated as shipping nodes. */
				shipNodes?: Array<string>;
				/** Indicates whether the fulfillment center configuration settings override the account-level settings. */
				isOverridden?: boolean;
				/** Custom shipping setting descriptive name. */
				customShippingRuleName?: string;
				/** Provides all carrier services you use during the order execution for the respective shipping methods. You can rate shop within the recommended ship method while staying protected against carrier delays. */
				carrierConfigs?: Array<{
					/** Defines the shipping speed and associated carrier services that you typically use to fulfill the orders. SSS automatically calculates accurate transit times, reduces manual setup and keeps your OTD protected from carrier delays. */
					shippingMethod?: 'VALUE' | 'STANDARD' | 'EXPEDITED' | 'RUSH';
					/** Carrier configurations to use for shipping, including carrier details and corresponding region coverage. */
					configurations?: Array<{
						/** Region configurations specifying shipping coverage by carrier. */
						regions?: Array<{
							/** Region code for covered shipping. */
							regionCode?: 'C' | 'H' | 'P' | 'A';
							/** Region name for covered shipping. */
							regionName?:
								| '48 State'
								| 'AK and HI'
								| 'US Protectorates'
								| 'APO/FPO';
							/** Subregion configurations covered by this carrier. */
							subRegions?: Array<{
								/** Subregion code for covered shipping. */
								subRegionCode?: string;
								/** Subregion name for covered shipping. */
								subRegionName?: string;
								/** States covered in this subregion for shipping. */
								states?: Array<{
									/** State code or covered shipping. */
									stateCode?: string;
									/** State name for covered shipping. */
									stateName?: string;
								}>;
							}>;
						}>;
						/** The address types eligible for shipping within the specified region, subregion, and states. */
						addressTypes?: Array<'PO_BOX' | 'MILITARY' | 'STREET'>;
						/** Shipping charge to be applied for the given carrier service and region. */
						shippingCharge?: Array<{
							/** Type of shipping rate model. `PER_SHIPMENT_PRICING`: Charges based on item weight (per pound) or quantity per order. */
							rateModelType?: 'PER_SHIPMENT_PRICING';
							/** Charge per shipping. */
							perShippingCharge?: {
								/** Unit of measure for shipping charges (For example, LB). */
								unitOfMeasure: string;
								/** Shipping and handling charge */
								shippingAndHandling?: {
									/** Shipping and handling charge amount. */
									amount: number;
									/** The type of currency for the charge. Example: `USD` for US Dollars */
									currency: 'USD';
								};
								/** Shipping charge per unit weight (amount and currency). */
								chargePerWeight?: {
									/** Charge Per weight, value USD */
									amount: number;
									/** Currency, eg. USD */
									currency: 'USD';
								};
								/** Shipping charge per item. */
								chargePerItem?: {
									/** Charge amount per item. */
									amount: number;
									/** Currency, eg. USD */
									currency: 'USD';
								};
							};
						}>;
					}>;
					/** Carrier configurations to use for shipping, such as carrier name and carrier service. */
					carriers?: Array<{
						/** Name of the carrier to use for shipping. */
						carrierName?: 'Fedex' | 'UPS' | 'USPS';
						/** Service name of the carrier to use for shipping */
						carrierService?:
							| 'UPS_NEXTDAY_AIR'
							| 'USPS_PRIORITY_MAIL'
							| 'USPS_PRIORITY_MAIL_EXPRESS'
							| 'FEDEX_HOME_DELIVERY'
							| 'UPS_2DAY_AIR'
							| 'FEDEX_OVERNIGHT'
							| 'FEDEX_GROUND_ECONOMY'
							| 'FEDEX_EXPRESS'
							| 'FEDEX_2DAY_EXPRESS'
							| 'UPS_3DAY_SELECT'
							| 'UPS_GROUND'
							| 'UPS_SUREPOST'
							| 'USPS_GROUND';
					}>;
				}>;
			}>;
		};
	};
	'simulations.createItem': {
		items: Array<{
			/** Stock keeping unit (SKU) identifier assigned to the item. */
			sku: string;
			/** Seller-specified, alphanumeric product name. */
			productName: string;
			/** Product type. */
			productType: string;
			/** Condition of the item. */
			condition?: 'NEW' | 'REFURBISHED' | 'USED';
			price: {
				/** Product price. */
				amount: number;
				/** Price currency. */
				currency: string;
			};
		}>;
	};
	'simulations.createOrder': {
		/** Customer email. */
		customerEmailId?: string;
		/** Shipping information for the order. */
		shippingInfo?: {
			/** Customer phone number. */
			phone?: string;
			postalAddress?: {
				/** Customer name. */
				name?: string;
				/** Street name and number. */
				address1?: string;
				/** City of the address. */
				city?: string;
				/** State of the address. */
				state?: string;
				/** Postal code of the address. */
				postalCode?: string;
				/** Country of the address. */
				country?: string;
				/** Type of address (such as `RESIDENTIAL` or `COMMERCIAL`). */
				addressType?: string;
			};
		};
		/** Order line information. */
		orderLines?: {
			/** List of one or more order line objects. */
			orderLine?: Array<{
				/** Order item information. */
				item?: {
					/** Stock keeping unit (SKU) identifier assigned to the item. */
					sku: string;
				};
				/** Order line quantity information. */
				orderLineQuantity?: {
					/** Item unit of measurement. */
					unitOfMeasurement?: string;
					/** Item amount. */
					amount?: string;
				};
			}>;
		};
	};
	'simulations.createReturn': {
		/** Service Version to access the API based on the version. */
		serviceVersion: string;
		/** Purchase order identifier for the order being used in the return simulation. */
		purchaseOrderId: string;
		/** Line number of the item within the order to return. */
		lineNumber: number;
		/** Quantity of units being returned for the specified order line. */
		qty: number;
		returnReason: WalmartSimulatereturnReturnReasonInput;
	};
	'simulations.deliverOrder': {
		/** Order identifier. */
		purchaseOrderId: string;
		orderLines?: {
			/** List of one or more order line objects. */
			orderLine?: Array<{
				/** Line number of the order. */
				lineNumber?: string;
				/** Order line status information. */
				orderLineStatuses?: {
					/** List of one or more order line status objects. */
					orderLineStatus?: Array<{
						/** Status of the order line. */
						status?: string;
					}>;
				};
			}>;
		};
	};
	'simulations.getItem': {
		/** Stock keeping unit (SKU) identifier assigned to the item. */
		sku: string;
	};
	'simulations.listItems': Record<string, never>;
	'simulations.updateItem': {
		/** Stock keeping unit (SKU) identifier assigned to the item. */
		sku: string;
		/** Mart for which the item is being updated. */
		mart?: string;
		/** Stock keeping unit (SKU) identifier assigned to the item. */
		bodySku: string;
		/** Condition of the item. */
		condition?: 'NEW' | 'REFURBISHED' | 'USED';
		/** Availability of the item. */
		availability?: string | null;
		/** Walmart Product ID of the item. */
		wpid?: string;
		/** Universal Product Code of the item. */
		upc?: string;
		/** Global Trade Item Number of the item. */
		gtin?: string;
		/** Seller-specified, alphanumeric product name. */
		productName?: string;
		/** Product type. */
		productType?: string;
		/** Shelf categories to which product belongs. */
		shelf?: Array<string>;
		price?: {
			/** Product price. */
			amount: number;
			/** Price currency. */
			currency: string;
		};
		/** Publication status of the product. */
		publishedStatus?: string;
		/** Lifecycle status of the product. */
		lifecycleStatus?: string;
		/** Indicates if the product is a duplicate listing. */
		isDuplicate?: true | false;
	};
	'simulations.updateReturn': {
		/** Service Version to access the API based on the version. */
		serviceVersion: string;
		/** Identifier of the return order created by the simulation. */
		returnOrderId: string;
		/** Line number within the return order that the update applies to. */
		lineNumber: number;
		/** Quantity of units affected by this update for the specified return line. */
		qty: number;
		/** Return simulation status to apply to the specified return line. */
		status: string;
		/** Client-defined label used to identify or group this update event for tracking. */
		eventTag: string;
	};
	'subscriptions.create': {
		/** Array of subscription definitions to create. */
		events: Array<{
			/** Event type to subscribe to. For allowed values, refer to the Event Payload section or use the GET Event Types API. */
			eventType: string;
			/** Version of the event type. For supported versions per eventType, refer to the Event Payload section or use the GET Event Types API. */
			eventVersion: string;
			/** Resource (functional category) that the event type is mapped to. For allowed values per eventType, refer to the Event Payload section or use the GET Event Types API. */
			resourceName: string;
			/** Destination URL where notifications are delivered. */
			eventUrl: string;
			/** Authentication details for accessing the destination URL, if the URL is protected. */
			authDetails?: {
				/** Authentication method for the destination URL. Allowed values: BASIC_AUTH, OAUTH, HMAC. */
				authMethod?: string;
				/** Username used to access the destination URL (required for BASIC_AUTH). */
				userName?: string;
				/** Password used to access the destination URL (required for BASIC_AUTH). */
				password?: string;
				/** Header name used to pass the authorization value to the destination URL (for example, Authorization). */
				authHeaderName?: string;
				/** OAuth server or token URL used when the authentication method is OAUTH. */
				authUrl?: string;
				/** Client secret used with the OAuth server (OAUTH) or as key material for HMAC. */
				clientSecret?: string;
				/** Client ID used with the OAuth server when the authentication method is OAUTH. */
				clientId?: string;
			};
			/** Additional HTTP headers to include when delivering notifications to the destination URL. Use for custom authentication headers, tracking identifiers, or any other headers your endpoint requires. */
			headers?: Record<string, string>;
			/** Status of the subscription. Allowed values: ACTIVE, INACTIVE. To create a subscription, use status = ACTIVE. Notifications are sent only when the subscription is ACTIVE. */
			status: string;
		}>;
	};
	'subscriptions.delete': {
		/** Unique identifier of the subscription to delete. */
		subscriptionId: string;
	};
	'subscriptions.list': {
		/** Filter results to a specific subscription by its unique identifier. */
		subscriptionId?: string;
		/** Filter results to a specific event type. Refer to the Event Payload section for the list of available event types. */
		eventType?: string;
		/** Filter results to a specific resource (functional category). Refer to the Event Payload section for the list of available resource names. */
		resourceName?: string;
		/** Filter results by subscription status. Allowed values: ACTIVE, INACTIVE. */
		status?: string;
	};
	'subscriptions.listEventTypes': Record<string, never>;
	'subscriptions.test': {
		/** Event type to test. Use the same identifier you would use to subscribe. */
		eventType: string;
		/** Version of the event type to test. */
		eventVersion: string;
		/** Resource (functional category) that the event type is mapped to. */
		resourceName: string;
		/** Destination URL where notifications are delivered. */
		eventUrl: string;
		/** Authentication details for accessing the destination URL, if the URL is protected. */
		authDetails?: {
			/** Authentication method for the destination URL. Allowed values: BASIC_AUTH, OAUTH, HMAC. */
			authMethod?: string;
			/** Username used to access the destination URL (required for BASIC_AUTH). */
			userName?: string;
			/** Password used to access the destination URL (required for BASIC_AUTH). */
			password?: string;
			/** Header name used to pass the authorization value to the destination URL (for example, Authorization). */
			authHeaderName?: string;
			/** OAuth server or token URL used when the authentication method is OAUTH. */
			authUrl?: string;
			/** Client secret used with the OAuth server (OAUTH) or as key material for HMAC. */
			clientSecret?: string;
			/** Client ID used with the OAuth server when the authentication method is OAUTH. */
			clientId?: string;
		};
		/** Additional HTTP headers to include when delivering notifications to the destination URL. Use for custom authentication headers, tracking identifiers, or any other headers your endpoint requires. */
		headers?: Record<string, string>;
	};
	'subscriptions.update': {
		/** Unique identifier of the subscription to update. */
		subscriptionId: string;
		/** Event type that is subscribed for notifications. */
		eventType?: string;
		/** Version of the event type. */
		eventVersion?: string;
		/** Resource (functional category) that the event type is mapped to. */
		resourceName?: string;
		/** Destination URL where notifications are delivered. */
		eventUrl?: string;
		/** Authentication details for accessing the destination URL, if the URL is protected. */
		authDetails?: {
			/** Authentication method for the destination URL. Allowed values: BASIC_AUTH, OAUTH, HMAC. */
			authMethod?: string;
			/** Username used to access the destination URL (required for BASIC_AUTH). */
			userName?: string;
			/** Password used to access the destination URL (required for BASIC_AUTH). */
			password?: string;
			/** Header name used to pass the authorization value to the destination URL (for example, Authorization). */
			authHeaderName?: string;
			/** OAuth server or token URL used when the authentication method is OAUTH. */
			authUrl?: string;
			/** Client secret used with the OAuth server (OAUTH) or as key material for HMAC. */
			clientSecret?: string;
			/** Client ID used with the OAuth server when the authentication method is OAUTH. */
			clientId?: string;
		};
		/** Additional HTTP headers to include when delivering notifications to the destination URL. Use for custom authentication headers, tracking identifiers, or any other headers your endpoint requires. */
		headers?: Record<string, string>;
		/** Status of the subscription. Allowed values are ACTIVE or INACTIVE. */
		status?: string;
	};
	'utilities.getPlatformStatus': Record<string, never>;
	'utilities.getTaxonomy': {
		/** Specifies the Feed Type */
		feedType?: 'item' | 'MP_ITEM' | 'MP_WFS_ITEM' | 'MP_MAINTENANCE';
		/** Specifies the version for the Feed Type */
		version?: '3.2' | '4.0' | '4.1' | '4.2';
	};
	'utilities.listCategories': {
		/** departmentId */
		departmentId: string;
	};
	'utilities.listDepartments': Record<string, never>;
	'walmartPlus.enroll': {
		/** Upload an Excel file or a JSON file containing the data for Walmart+ enrollment or unenrollment. */
		fileName: FileInput;
	};
	'wfs.bookCarrier': {
		body:
			| {
					payload?: {
						/** A unique identifier assigned to each shipment. */
						shipmentId: string;
						bookingDetails?: {
							termsAcceptedTime?: string;
							quoteType: 'Parcel';
							/** A unique identifier assigned to each quote. */
							quoteId?: string;
							unitDetails: Array<{
								noOfSingleSkuBoxes?: number;
								noOfMixedSkuBoxes?: number;
							}>;
						};
					};
			  }
			| {
					payload?: {
						/** A unique identifier assigned to each shipment. */
						shipmentId: string;
						bookingDetails?: {
							termsAcceptedTime?: string;
							/** A unique identifier assigned to each quote. */
							quoteId?: string;
							quoteType: 'LTL';
							/** Response from quote api schedule */
							pickupDetails?: {
								businessLocationName?: string;
								pickUpInstruction?: string;
								/** List of preferred pickup windows (ranked by priority) for the carrier to collect the shipment from your ship-from location. */
								pickupDateInfo?: Array<{
									/** Pickup calendar date in local time at the ship-from location in YYYY-MM-DD format. */
									pickupDate?: string;
									/** Earliest local time the shipment will be ready for carrier pickup on the pickupDate in 24-hour HH:MM:SS format. */
									readyTime?: string;
									/** Latest local time the ship-from location can accommodate the pickup on pickupDate in 24-hour HH:MM:SS format. Must be later than readyTime. */
									closeTime?: string;
									/** Ranking of this pickup window amongst the options provided; 1 represents highest priority. Use numerical values. */
									priority?: string;
								}>;
							};
							shipperInfo?: {
								contactInfo?: {
									primaryContactPhoneNumber?: string;
									primaryContactEmailAddress?: string;
								};
								Name?: string;
								FirstName?: string;
								LastName?: string;
								requesterType?: string;
							};
							locations?: {
								origin?: {
									locationType?: string;
									addressLine1: string;
									addressLine2?: string;
									city: string;
									state?: string;
									countryCode: string;
									postalCode: string;
									locationName?: string;
									operationHours?: Array<{
										dayOfWeekCode?: string;
										operationType?: string;
										openStrTime?: string;
										closeStrTime?: string;
									}>;
								};
								destination?: {
									locationType?: string;
									addressLine1: string;
									addressLine2?: string;
									city: string;
									state?: string;
									countryCode: string;
									postalCode: string;
									locationName?: string;
								};
							};
							unitDetails?: Array<{
								declaredValue?: number;
								totalPalletCount?: number;
								noOfSingleSkuBoxes?: number;
								noOfMixedSkuBoxes?: number;
								shipmentPackages?: Array<{
									isStackable?: boolean;
									/** Width */
									width?: number;
									/** Package length in inches. */
									length?: number;
									/** Weight unit of measurement, should always be "lb" */
									weightUOM?: string;
									/** Length unit of measurement, should always be "in" */
									lengthUOM?: string;
									packageType?: string;
									/** Package height in inches. */
									height?: number;
									/** The package sequence number. */
									packageSequenceNumber?: number;
									/** The number of packages you want to ship. */
									noOfPackages?: number;
									/** Weight */
									weight?: number;
								}>;
							}>;
						};
					};
			  }
			| {
					payload?: {
						/** A unique identifier assigned to each shipment. */
						shipmentId: string;
						/** Details required to request and book an FTL quote. */
						bookingDetails?: {
							/** Type of quote requested. */
							quoteType: 'FTL';
							/** A unique identifier assigned to each quote. */
							quoteId?: string;
							/** Timestamp when the FTL quote was accepted. Use ISO 8601 format with timezone offset. */
							termsAcceptedTime?: string;
							/** Pickup preferences and instructions. */
							pickupDetails?: {
								/** Provides the building or warehouse name if it differs from your business name. This helps the carrier find the right location */
								businessLocationName?: string;
								/** Preferred pickup time window. */
								pickUpWindow?: string;
								/** Pickup instructions for the driver or carrier. */
								pickUpInstruction?: string;
							};
							shipperInfo?: {
								/** Contact information for this shipper. */
								contactInfo?: {
									primaryContactPhoneNumber?: string;
									primaryContactEmailAddress?: string;
								};
								Name?: string;
								FirstName?: string;
								LastName?: string;
								requesterType?: string;
							};
							/** Requested pickup and delivery window. */
							schedule?: {
								/** Earliest acceptable pickup timestamp in ISO 8601 format in milliseconds with offset. */
								minPickupTs?: string;
								maxPickupTs?: string;
								/** Earliest acceptable delivery due timestamp in ISO 8601 format in milliseconds with offset. */
								minDueTs?: string;
								/** Latest acceptable delivery due timestamp in ISO 8601 format in milliseconds with offset. */
								maxDueTs?: string;
							};
							/** Origin and destination details for the FTL shipment. */
							locations?: {
								origin?: {
									locationType?: string;
									addressLine1: string;
									addressLine2?: string;
									city: string;
									state?: string;
									countryCode: string;
									postalCode: string;
									locationName?: string;
									/** Regular operating hours for pickup at the origin location. */
									operationHours?: Array<{
										/** Opening time in HH:MM:SS format. */
										openStrTime: string;
										/** Closing time in HH:MM:SS format. */
										closeStrTime: string;
										dayOfWeekCode: string;
										operationType: string;
									}>;
								};
								destination?: {
									locationType?: string;
									addressLine1: string;
									addressLine2?: string;
									city: string;
									state?: string;
									countryCode: string;
									postalCode: string;
									locationName?: string;
								};
							};
							/** List of equipment and package details for the shipment. */
							unitDetails?: Array<{
								/** Equipment code indicating the trailer type and size. */
								equipmentCode?: string;
								equipmentType?: string;
								/** Length */
								length?: number;
								protectionLevel?: 'DRY' | 'REF';
								/** Declared value of the shipment for liability coverage or insurance. */
								declaredValue?: number;
								/** Count of boxes containing a single SKU. */
								noOfSingleSkuBoxes?: number;
								/** Count of boxes containing mixed SKUs. */
								noOfMixedSkuBoxes?: number;
								/** Package level dimensions and counts for the shipment. */
								shipmentPackages?: Array<{
									/** Indicates whether the packages can be safely stacked. */
									isStackable?: boolean;
									/** Package width in inches. */
									width?: number;
									/** Package length in inches. */
									length?: number;
									/** Weight unit of measurement, should always be "lb" */
									weightUOM?: string;
									/** Length unit of measurement, should always be "in" */
									lengthUOM?: string;
									/** Indicates the package type. */
									packageType?: 'PALLET';
									/** Package height in inches. */
									height?: number;
									/** The number of packages you want to ship. */
									noOfPackages?: number;
									/** Weight */
									weight?: number;
								}>;
							}>;
						};
					};
			  };
	};
	'wfs.cancelBooking': {
		/** A unique identifier assigned to each shipment. */
		shipmentId: string;
		/** The classification of the shipment based on the nature of the goods and the method of transportation, such as parcel or Less Than Truckload (LTL). */
		mode: 'Parcel' | 'LTL' | 'FTL';
	};
	'wfs.cancelLegacyQuote': {
		/** Unique ID identifying each shipment. */
		shipmentId: string;
	};
	'wfs.cancelShipment': {
		/** Unique ID identifying inbound shipment request */
		inboundOrderId: string;
	};
	'wfs.confirmLegacyQuote': {
		/** Unique ID identifying each shipment */
		shipmentId: string;
		/** Quote ID */
		quoteId?: string;
		/** Mode */
		mode?: string;
	};
	'wfs.createLegacyQuotes': {
		/** Shipment ID */
		shipmentId: string;
		/** Shipment Source */
		shipmentSource?: string;
		/** Pickup window opening datetime */
		pickupFromDateTime?: string;
		/** Pickup window closing datetime */
		pickupToDateTime?: string;
		/** Delivery window opening datetime */
		deliveryFromDateTime?: string;
		/** Pickup window closing datetime */
		deliveryToDateTime?: string;
		/** Customer */
		customer?: {
			/** Customer ID */
			customerId: string;
			/** Customer Name */
			customerName: string;
		};
		/** Shipment origin location */
		originLocation: {
			locationName: string;
			address: {
				addressLine1: string;
				addressLine2?: string;
				city: string;
				stateCode: string;
				countryCode: string;
				postalCode: string;
				phone?: string;
			};
			locationId?: string;
		};
		/** Shipment destination location */
		destinationLocation?: {
			locationName: string;
			address: {
				addressLine1: string;
				addressLine2?: string;
				city: string;
				stateCode: string;
				countryCode: string;
				postalCode: string;
				phone?: string;
			};
			locationId?: string;
		};
		/** Return location */
		returnLocation?: {
			locationName: string;
			address: {
				addressLine1: string;
				addressLine2?: string;
				city: string;
				stateCode: string;
				countryCode: string;
				postalCode: string;
				phone?: string;
			};
		};
		/** Number of Shipment Packages */
		shipmentPackages: Array<{
			/** Package Sequence Number */
			packageSequenceNumber: number;
			/** Weight */
			weight: number;
			/** Weight unit of measurement, should always be "LB" */
			weightUOM: string;
			/** Length */
			length: number;
			/** Height */
			height: number;
			/** Width */
			width: number;
			/** Length unit of measurement, should always be "IN" */
			lengthUOM: string;
			labelInformation?: {
				labelData?: string;
				labelFormat?: string;
				trackingCode?: string;
				referenceTrackingCode?: string;
				epTrackerId?: string;
				shipmentId?: string;
				packageAsn?: string;
				masterTrackingCode?: string;
				master?: boolean;
			};
			/** Billing Weight */
			billingWeight?: number;
			netCharge?: number;
			nominalCharge?: number;
			assessorialCharge?: number;
			serviceCharge?: number;
			/** Package Type */
			packageType?: string;
			/** Number of Packages */
			noOfPackages?: number;
			stackable?: boolean;
		}>;
		mode: string;
		freightClass?: string;
		declaredValue?: number;
		loadTypes?: Array<{
			/** Number of boxes for this load (for `PARCEL` shipments). */
			count: string;
			/** Allowed value: `PARCEL`. This is the only supported shipment type for WFS. */
			loadType: string;
		}>;
	};
	'wfs.createQuote': {
		body:
			| {
					payload?: {
						/** A unique identifier assigned to each shipment. */
						shipmentId: string;
						quoteType: 'Parcel';
						units?: Array<{
							destination?: {
								locationType?: string;
								addressLine1?: string;
								addressLine2?: string;
								city?: string;
								stateOrProvince?: string;
								country?: string;
								postalCode?: string;
							};
							origin?: {
								addressLine1: string;
								addressLine2?: string;
								city: string;
								country: string;
								postalCode: string;
								stateOrProvince: string;
								phone?: string;
								localName?: string;
							};
							unitDetails?: {
								/** Indicates the number of shipment packages. */
								shipmentPackages?: Array<{
									/** Package Sequence Number */
									packageSequenceNumber: number;
									/** Weight */
									weight: number;
									/** Weight unit of measurement, should always be "lb" */
									weightUOM: string;
									/** Length */
									length: number;
									/** height */
									height: number;
									/** width */
									width: number;
									/** Length unit of measurement, should always be "in" */
									lengthUOM: string;
									packageType: string;
								}>;
							};
						}>;
					};
			  }
			| {
					payload?: {
						/** A unique identifier assigned to each shipment. */
						shipmentId: string;
						quoteType: 'LTL';
						/** Indicates the starting date for the pickup window. */
						pickUpFromDate?: string;
						/** Indicates the date by which the shipment must be picked up. */
						pickUpToDate?: string;
						units?: Array<{
							origin?: {
								addressLine1: string;
								addressLine2?: string;
								city: string;
								country: string;
								postalCode: string;
								stateOrProvince: string;
								phone?: string;
								locationName?: string;
								locationType?: string;
							};
							destination?: {
								locationType?: string;
								addressLine1: string;
								addressLine2?: string;
								city: string;
								stateOrProvince: string;
								country: string;
								postalCode: string;
							};
							unitDetails?: {
								freightClass?: number;
								declaredValue?: number;
								noOfSingleSkuBoxes?: number;
								noOfMixedSkuBoxes?: number;
								totalPalletCount?: number;
								/** Indicates the number of shipment packages. */
								shipmentPackages?: Array<{
									isStackable?: boolean;
									width: string;
									/** Length */
									length: number;
									/** Weight unit of measurement, should always be "lb" */
									weightUOM: string;
									/** Length unit of measurement, should always be "in" */
									lengthUOM: string;
									/** Package Type */
									packageType: string;
									height: string;
									packageSequenceNumber: number;
									/** Weight */
									weight?: number;
								}>;
							};
						}>;
					};
			  }
			| {
					payload?: {
						/** A unique identifier assigned to each shipment. */
						shipmentId: string;
						/** Type of quote requested. */
						quoteType: 'FTL';
						/** Indicates the starting date for the pickup window. */
						pickUpFromDate?: string;
						/** Indicates the ending date for the pickup window. */
						pickUpToDate?: string;
						equipmentDetails?: Array<{
							length: {
								unitOfMeasure: string;
								measurementValue: number;
							};
							protectionLevel: string;
							type: string;
						}>;
						units?: Array<{
							/** Sequence number for this unit in the shipment. */
							sequenceNbr?: number;
							mode?: string;
							serviceLevel?: string;
							origin?: {
								addressLine1?: string;
								addressLine2?: string;
								city?: string;
								country: string;
								postalCode: string;
								stateOrProvince?: string;
								phone?: string;
								locationName?: string;
								locationType: string;
							};
							destination?: {
								addressLine1?: string;
								addressLine2?: string;
								city?: string;
								country: string;
								postalCode: string;
								stateOrProvince?: string;
								phone?: string;
								locationName?: string;
								locationType: string;
							};
							unitDetails?: {
								freightClass?: number;
								declaredValue?: number;
								noOfSingleSkuBoxes?: number;
								noOfMixedSkuBoxes?: number;
								totalPalletCount?: number;
								/** Indicates the number of shipment packages. */
								shipmentPackages?: Array<{
									isStackable?: boolean;
									width: number;
									/** Length */
									length: number;
									/** Weight unit of measurement, should always be "lb" */
									weightUOM: string;
									/** Length unit of measurement, should always be "in" */
									lengthUOM: string;
									/** Package Type */
									packageType: string;
									height: number;
									noOfPackages?: number;
									packageSequenceNumber: number;
									/** Weight */
									weight?: number;
								}>;
							};
						}>;
					};
			  };
	};
	'wfs.createShipment': {
		/** Unique ID identifying inbound shipment request */
		inboundOrderId: string;
		/** Requested inbound services such as ITS */
		inboundServices?: {
			/** ITS Flag */
			inventoryTransferService?: string;
		};
		/** return address of seller */
		returnAddress: {
			/** Address details */
			addressLine1: string;
			/** Address details continuation */
			addressLine2?: string;
			/** City name */
			city: string;
			/** State Code */
			stateCode: string;
			/** Country code */
			countryCode: string;
			/** Zip code */
			postalCode: string;
		};
		/** inbound shipment request line items */
		orderItems?: Array<{
			/** Unique ID identifying product */
			productId: string;
			/** Supported product types are GTIN */
			productType: string;
			/** Seller Item ID */
			sku: string;
			/** Item description */
			itemDesc: string;
			/** Total number of sellable units */
			itemQty: number;
			/** Total number of cases */
			vendorPackQty: number;
			/** Total number of sellable units per case */
			innerPackQty: number;
			/** expected delivery date for shipment */
			expectedDeliveryDate: string;
			/** Indicate whether add-on services (e.g. item labeling or poly bagging) are needed */
			addOnServices?: Array<{
				/** Enum: "LABEL", "BAG", "TAPE", "WRAP" */
				serviceType?: string;
			}>;
			itemNbr?: number;
			dimensions?: Array<number>;
			itemWeightQty?: number;
			nonSortItem?: boolean;
			shipNode?: string;
		}>;
		/** A summary of the shipment. */
		shippingSummary?: {
			/** A list of box configurations that are included. */
			boxes?: Array<{
				/** Total number of units that are packed. */
				totalNoOfUnits?: number;
				/** The number of boxes that are in the packing configuration. */
				noOfBoxes?: number;
				/** The weight of each box. */
				weight?: number;
				/** The longest side dimension of the box. */
				longestSide?: number;
				/** The median side dimension of the box. */
				medianSide?: number;
				/** The shortest side dimension of the box. */
				shortestSide?: number;
				/** The unit of weight measurement. */
				weightUnit?: string;
				/** The unit of length measurement. */
				lengthUnit?: string;
				/** The list of items that are packed in the box. */
				items?: Array<{
					/** The product identifier of the packed item. */
					productId?: string;
					/** The type of product identifier used for the packed item. */
					productType?: string;
					/** The seller-defined SKU for the packed item. */
					sku?: string;
					/** The Global Trade Item Number (GTIN) for the packed item. */
					gtin?: string;
					/** The number of units of an item packed in each box. */
					unitsPerBox?: number;
				}>;
			}>;
		};
	};
	'wfs.createShipmentLabel': {
		shipmentId: string;
		labelSize?: 'X4_6' | 'X4_3';
		labelFormat?: 'PDF' | 'ZPL';
		loadTypes?: 'SINGLE SKU' | 'PALLET' | 'MIXED SKUS';
	};
	'wfs.downloadBillOfLading': {
		/** Unique identifier identifying each shipment. */
		shipmentId: string;
		/** The classification of the shipment based on the nature of the goods and the method of transportation, such as parcel or Less Than Truckload (LTL). */
		mode: string;
	};
	'wfs.downloadInventoryHealth': Record<string, never>;
	'wfs.downloadLabel': {
		/** Unique identifier identifying each shipment. */
		shipmentId: string;
		/** labelType. */
		labelType: string;
		/** Size options available to choose from through the labelSize. */
		labelSize: string;
	};
	'wfs.downloadReconciliation': {
		/** This is the month and year for which you are downloading this WFS Inventory Reconciliation Report. Format (mm-YYYY). */
		monthYear: string;
		/** The 14-digit Global Trade Item Number (GTIN) that identifies the product worldwide. Use digits only, with no spaces or dashes. This is only valid when you chose current month */
		gtin?: string;
	};
	'wfs.generateLabel': {
		payload: {
			/** A unique identifier assigned to each shipment. */
			shipmentId: string;
			labelType: string;
			shipDate?: string;
		};
	};
	'wfs.getBooking': {
		/** The classification of the shipment based on the nature of the goods and the method of transportation. */
		mode: string;
		/** Unique identifier identifying each shipment. */
		shipmentId: string;
	};
	'wfs.getInventoryLog': {
		/** GTIN. */
		gtin: string;
		/** Shipment Id. */
		shipmentId?: string;
		/** Transaction Type. */
		transactionType?: string;
		/** Transaction Location. */
		transactionLocation?: string;
		/** Inventory log transaction time starting range (Date in YYYY-MM-DD format). */
		startDate?: string;
		/** Inventory log transaction time ending range (Date in YYYY-MM-DD format). */
		endDate?: string;
		/** Sort By Attribute (Supported Attributes: gtin, changedUnits, transactionReasonCode, transactionType, shipmentId). */
		sort_by?: string;
		/** Sort Order (ASC or DESC). */
		sort_order?: string;
		/** Offset is the number of records you wish to skip before selecting records. */
		offset?: string;
		/** limit is the number of records to be returned. */
		limit?: string;
	};
	'wfs.getLegacyLabel': {
		/** Unique ID identifying inbound shipment */
		shipmentId: string;
	};
	'wfs.getLegacyQuote': {
		/** Unique ID identifying each shipment. */
		shipmentId: string;
		/** Shipment type. */
		mode: string;
	};
	'wfs.getPickupSchedule': {
		/** Specifies the transportation quote. */
		quoteType: string;
		/** Unique identifier identifying each shipment. */
		shipmentId: string;
		/** Unique identifier identifying each quote. */
		quoteId: string;
	};
	'wfs.getQuotes': {
		quoteType: 'Parcel' | 'LTL' | 'FTL';
		/** A unique identifier assigned to each shipment. */
		shipmentId: string;
	};
	'wfs.getTracking': {
		/** A unique identifier assigned to each shipment. */
		shipmentId: string;
		/** Limiting the number of records fetched. Valid range is from 1 to 50 inclusive. */
		limit?: number;
		/** Setting an offset to skip records. Valid range is from 0 to 50000 inclusive. */
		offset?: number;
		responseGroup?: string;
		/** The classification of the shipment based on the nature of the goods and the method of transportation, such as parcel or Less Than Truckload (LTL) or Full Truckload(FTL). */
		modeType: 'Parcel' | 'LTL' | 'FTL';
	};
	'wfs.listShipmentErrors': {
		/** offset is the number of records you wish to skip before selecting records. */
		offset?: string;
		/** The number of Purchase Orders to be returned. */
		limit?: string;
		/** Unique ID identifying inbound shipment request. */
		inboundOrderId?: string;
	};
	'wfs.listShipmentItems': {
		/** offset is the number of records you wish to skip before selecting records. */
		offset?: string;
		/** The number of Purchase Orders to be returned. */
		limit?: string;
		/** Unique ID identifying each shipment. */
		shipmentId?: string;
	};
	'wfs.listShipments': {
		/** Offset is the number of records you wish to skip before selecting records. */
		offset?: string;
		/** The number of Purchase Orders to be returned. */
		limit?: string;
		/** Unique ID identifying inbound shipment request. */
		inboundOrderId?: string;
		/** Unique ID identifying each shipment. */
		shipmentId?: string;
		/** Current shipment status */
		status?:
			| 'FAILED_GDM'
			| 'SUBMITTED'
			| 'CANCELLED'
			| 'AWAITING_DELIVERY'
			| 'CANCELLED_GDM'
			| 'MOVED'
			| 'CANCELLED_INIT'
			| 'FAILED'
			| 'CLOSED'
			| 'PROCESSED_GDM'
			| 'ALLOCATED'
			| 'PROCESSED'
			| 'RECEIVING_IN_PROGRESS'
			| 'CREATE_GDM_PUBLISH_FAILED'
			| 'RECEIVED'
			| 'TRANSFER_IN_PROGRESS';
		/** Shipment create date starting range. */
		fromCreateDate?: string;
		/** Shipment create date starting end range */
		toCreateDate?: string;
	};
	'wfs.previewInbound': {
		/** Request Multi Tenant Header Wrapper */
		header: {
			/** Multi Tenant header attributes */
			headerAttributes: {
				/** Business unit identifier and must be 0 for US market. */
				buId: string;
				/** Market identifier and must be 0 for US market. */
				martId: string;
			};
		};
		/** Request Payload */
		payload: {
			/** Unique identifier used for shipments */
			inboundOrderId: string;
			/** return address of seller */
			returnAddress: {
				/** Address details */
				addressLine1: string;
				/** Address details continuation */
				addressLine2?: string;
				/** City name */
				city: string;
				/** State Code */
				stateCode: string;
				/** Country code */
				countryCode: string;
				/** Zip code */
				postalCode: string;
			};
			/** List of Order Items */
			orderItems: Array<{
				/** Unique ID identifying product */
				productId: string;
				/** Supported product types are GTIN */
				productType: string;
				/** Seller Item ID */
				sku: string;
				/** Item description */
				itemDesc: string;
				/** Total number of sellable units */
				itemQty: number;
				/** Total number of cases */
				vendorPackQty: number;
				/** Total number of sellable units per case */
				innerPackQty: number;
				/** expected delivery date for shipment */
				expectedDeliveryDate: string;
				/** Indicate whether add-on services (e.g. item labeling or poly bagging) are needed */
				addOnServices?: Array<{
					/** Enum: "LABEL", "BAG", "TAPE", "WRAP" */
					serviceType?: string;
				}>;
				itemNbr?: number;
				dimensions?: Array<number>;
				itemWeightQty?: number;
				nonSortItem?: boolean;
				shipNode?: string;
			}>;
		};
	};
	'wfs.printLegacyLabel': {
		/** Unique ID identifying each shipment. */
		shipmentId: string;
		shipDate: string;
	};
	'wfs.searchHazmatItems': {
		query?: {
			/** | Attribute | Description | Data Type | --- | ----------- | ------- | sku | An arbitrary alphanumeric unique ID, seller-specified, identifying each item | string | gtin | Specifies a Global Trade Item Number (GTIN) search. GTIN must be 14 digits. | string */
			field?: 'sku' | 'gtin';
			value?: string;
		};
		filters?: Array<{
			/** | Attribute | Description | Data Type | --- | ----------- | ------- | status | Item status | string */
			field?: 'status';
			op?: 'equals';
			values?: Array<'PROHIBITED' | 'IN_REVIEW' | 'ACTION_NEEDED'>;
		}>;
		sort?: {
			/** | Attribute | Description | Data Type | --- | ----------- | ------- | createdAt | when the item is last submitted/updated by Seller | string | updatedAt | when the item is last updated by Seller/Walmart | string | */
			field?: 'createdAt' | 'updatedAt';
			order?: 'ASC' | 'DESC';
		};
	};
	'wfs.updatePickup': {
		payload: {
			/** A unique identifier assigned to each shipment. */
			shipmentId: string;
			/** Original quote and booking context. */
			bookingDetails?: {
				/** Transportation quote type. */
				quoteType: string;
				/** A unique identifier assigned to each quote. */
				quoteId: string;
				/** Carrier code associated with the booking. */
				carrier?: string;
				/** Proposed pickup windows and instruction for the update. */
				pickupDetails?: {
					/** List, of proposed pickup windows (ranked by priority) for the carrier to collect the shipment from your ship-from location. */
					pickupDateInfo: Array<{
						/** Pickup date in YYYY-MM-DD format. */
						pickupDate?: string;
						/** Earliest ready time in 24-hour HH:MM:SS format. */
						readyTime?: string;
						/** Latest close time in 24-hour HH:MM:SS format. */
						closeTime?: string;
						/** Ranking for this window where 1 is highest priority. */
						priority?: number;
					}>;
					/** Indicates the action to perform for the pickup. */
					pickupInstruction: string;
				};
				/** Primary contact information for the pickup appointment. */
				contactDetails?: {
					/** Contact's first name */
					firstname?: string;
					/** Contact's last name */
					lastname?: string;
					/** Primary email address for notifications. */
					email: string;
					/** Optional secondary email for notifications. */
					secondaryEmail?: string;
					/** Telephone area code. */
					areaCode?: string;
					/** Telephone number. */
					number: string;
					/** Optional telephone extension. */
					extension?: string;
				};
				/** Origin and destination addresses for the pickup. */
				locations?: {
					/** Vendor origin location where the carrier will pick up. */
					origin?: {
						/** Type of origin location. */
						locationType?: string;
						/** Street address line 1 */
						addressLine1?: string;
						/** Street address line 2 */
						addressLine2?: string;
						/** City name */
						city?: string;
						state?: string;
						/** Two letter country code. */
						countryCode?: string;
						/** Postal or zip code. */
						postalCode?: string;
					};
					/** Destination distribution center receiving the shipment. */
					destination?: {
						/** Indicates the type of destination location. */
						locationType?: string;
						/** Street address 1 */
						addressLine1?: string;
						/** Optional destination location name. */
						locationName?: string;
						/** City name */
						city?: string;
						/** Two letter country code */
						countryCode?: string;
						/** State or province code */
						state?: string;
						/** Postal or zip code */
						postalCode?: string;
					};
				};
			};
		};
	};
	'wfs.updateQuantity': {
		/** Unique ID identifying inbound shipment request */
		inboundOrderId: string;
		/** Unique ID identifying inbound shipment */
		shipmentId: string;
		/** update shipment qty line items */
		orderItems?: Array<{
			/** Seller Item ID */
			sku: string;
			/** updated quantity */
			updatedShipmentQty: number;
		}>;
	};
	'wfs.updateTracking': {
		shipmentId: string;
		carrierName: string;
		trackingInfo?: Array<string>;
	};
};

export type WalmartOperationOutputs = {
	'advertising.checkEligibility': WalmartGeteligibleitemsCatalogueResponse;
	'advertising.createCampaign': WalmartCreatecampaignCampaignResponse;
	'advertising.deleteCampaign': WalmartDeletecampaignCampaignResponse;
	'advertising.getBillingHistory': WalmartGetbillinghistoryBillingHistoryResponse;
	'advertising.getCampaign': WalmartGetcampaigndetailsCampaign;
	'advertising.getCampaignPerformance': WalmartGetcampaignlevelsummaryCampaignLevelReportResponse;
	'advertising.getItemPerformance': WalmartGetitemlevelsummaryItemLevelReportResponse;
	'advertising.listIssueTypes': WalmartGetissuetypesIssueTypesResponse;
	'advertising.listRecommendedItems': WalmartGetitemrecommendationsCatalogueResponse;
	'advertising.searchCampaignRecommendations': WalmartSearchcampaignrecommendationsCampaignRecommendationsSearchResponse;
	'advertising.searchItemIssues': WalmartSearchitemissuesItemDiagnosticSearchResponse;
	'advertising.stopCampaign': WalmartStopcampaignCampaignResponse;
	'advertising.updateCampaign': WalmartUpdatecampaignCampaignResponse;
	'assortment.countByCategory': {
		/** Payload in the response having the categorization details about the item recommendations. */
		payload?: {
			/** | Attribute | Description | Data Type | | --- | ----------- | ------- | | BRAND | To get list of brands which are associated with the assortment recommendations | string | | CATEGORY | To get list of categories which are associated with the assortment recommendations | string | */
			categorizationType?: string | null;
			/** Meta information for the response. */
			meta?: {
				/** The total number of records are present for the requested categorization type along with filters. */
				totalRecords?: number | string | null;
				/** The number of records fetched in the response. */
				recordsFetched?: number | string | null;
				/** Number of records expected in the request */
				limit?: number | string | null;
				/** The cursor value from the previous response, used to retrieve the next set of records. Returns null once there are no further pages to fetch. */
				nextCursor?: string | null;
			} | null;
			/** Information of item recommendations based on the categorizationType. */
			records?: Array<{
				/** Name of the brand or category as per the categorizationType. */
				name?: string | null;
				/** This attribute is deprecated. */
				numberOfItemRecommendations?: number | string | null;
			}> | null;
		} | null;
	};
	'assortment.getTrends': {
		/** Payload in the response having the trend details for the recommended item. */
		payload?: {
			/** Unique ID that is returned in the response of the get recommendations API or in the on-request bulk CSV file. */
			recommendationUniqueId?: string | null;
			/** Trend data for the recommended item. This will include Price trends and Demand trends. */
			trends?: Array<{
				/** Type of trend. Values: DEMAND_TRENDS, PRICE_TRENDS */
				trendType?: string | null;
				/** Trend data for the recommended item. The array will be empty if trends are not available for the item. */
				trendData?: Array<{
					/** Meta information related to the trends response. */
					meta?: {
						/** Currency associated with the price trends of the recommendation. Value: USD */
						currency?: string | null;
					} | null;
					/** Trend data at a monthly level. */
					monthlyTrends?: Array<{
						/** Month of the year. Values: JAN, FEB, MAR, APR, MAY, JUN, JUL, AUG, SEP, OCT, NOV, DEC */
						month?: string | null;
						/** Year of trend. Example: 2024 */
						year?: string | null;
						/** | Trend Type | Description | Data type of value | | --- | ----------- | ------- | | PRICE_TRENDS | Indicates the price of the item in the market specific currency for the given month and year. Example: 5.99 | double | | DEMAND_TRENDS | Normalised values to indicate relative demand for the… */
						value?: number | string | null;
					}> | null;
					/** Trend data at a weekly level. */
					weeklyTrends?: Array<{
						/** Week of the year. Example: 24 */
						week?: string | null;
						/** Year of trend. Example: 2024 */
						year?: string | null;
						/** | Trend Type | Description | Data type of value | | --- | ----------- | ------- | | PRICE_TRENDS | Indicates the price of the item in the market specific currency for the given week and year. Example: 6.54 | double | | DEMAND_TRENDS | Normalised values to indicate relative demand for the… */
						value?: number | string | null;
					}> | null;
				}> | null;
			}> | null;
		} | null;
	};
	'assortment.listRecommendations': {
		/** Payload in the response having the details about the item recommendations. */
		payload?: {
			/** | Attribute | Description | Data Type | | --- | ----------- | ------- | | ITEM | To get list of recommended items | string | */
			recommendationType?: string | null;
			/** Meta information for the response. */
			meta?: {
				/** The total number of records are present for the requested categorization type along with filters. */
				totalRecords?: number | string | null;
				/** The number of records fetched in the response. */
				recordsFetched?: number | string | null;
				/** Number of records expected in the request */
				limit?: number | string | null;
				/** The cursor value from the previous response, used to retrieve the next set of records. Returns null once there are no further pages to fetch. */
				nextCursor?: string | null;
			} | null;
			/** Information related to the item recommendations. */
			records?: Array<{
				/** Unique identifier for the recommended item. */
				itemRecommendationUniqueId?: string | null;
				/** Details of the recommended item. */
				itemDetails?: {
					/** Title of the recommended item */
					title?: string | null;
					/** Brand of the recommended item */
					brand?: string | null;
					/** Category of the recommended item */
					category?: string | null;
					/** Indicates the product type of an item that can be used to set up this item using Item Setup APIs or Item setup bulk upload. */
					productType?: string | null;
					/** GTIN of the recommended item */
					gtin?: string | null;
					/** UPC of the recommended item */
					upc?: string | null;
					/** ISBN of the recommended item */
					isbn?: string | null;
					/** EAN of the recommended item */
					ean?: string | null;
					/** Item availability status of the recommended item. | Attribute | Description | Data Type | | --- | ----------- | ------- | | EXISTING_IN_WALMART | Indicates that item is existing in Walmart. | string | | NEW_TO_WALMART | Indicates that item is new to Walmart. | string | */
					itemAvailabilityStatus?: string | null;
					/** Indicates the potential revenue the recommended item can bring in over a year. This field does not promise the numbers indicated. */
					potentialSales?: string | null;
					/** Rank of an item, from 1 to 10 (1 being highest), that indicates the relative potential sales of a product in a category. This is an estimate based on customer demand, historical category sales and other data points. */
					potentialSalesRank?: string | null;
					/** Tags that indicate why an item is in demand. These tags help sellers quickly assess customer interest and competitive trends. */
					salesInsights?: string | null;
					/** Top Go‑Get Items are customer favorite items sellers are recommended to prioritize and bring to their Walmart Catalog. */
					isTopGoGetItem?: boolean | null;
					/** This field is deprecated. */
					shoppingTrends?: Array<string> | null;
					/** Indicates the months of the year when high demand is observed for the recommended item. The sequence of month is in the decreasing order of the high demand. The values are comma separated. | Attribute | Description | Data Type | | --- | ----------- | ------- | | JAN, FEB, MAR, APR, MAY, JUN,… */
					demandSalesTrends?: string | null;
					/** List of the most popular keywords that people have searched for, where the item shows up in the result set. */
					searchKeywords?: Array<string> | null;
					/** Total number offers for this Item on Walmart. */
					offerCount?: number | string | null;
					/** Indicates if the shipping is free for a recommended item which is a buy box winner. */
					freeShipping?: string | null;
					/** Average rating of the recommended item. */
					rating?: number | string | null;
					/** Total number of ratings for the recommended item. */
					ratingCount?: number | string | null;
					/** Primary variant item ID. */
					primaryVariantItemId?: string | null;
					/** Indicates whether the item has variants. Market availability: US only */
					hasVariants?: boolean | null;
					/** Walmart's item information */
					walmart?: {
						/** Walmart item id. */
						itemId?: string | null;
						/** Walmart item url. */
						url?: string | null;
						/** Walmart fulfilment service indicator. */
						wfsIndicator?: boolean | null;
						/** Competitor's item shipping price details of the item recommendation. */
						itemPrice?: {
							/** The numerical amount of the price. Example: 9.99 */
							amount?: number | string | null;
							/** Currency associated with the price of the item recommendation. */
							currency?: string | null;
						} | null;
						/** Competitor's item shipping price details of the item recommendation. */
						shippingPrice?: {
							/** The numerical amount of the price. Example: 9.99 */
							amount?: number | string | null;
							/** Currency associated with the price of the item recommendation. */
							currency?: string | null;
						} | null;
					} | null;
					/** Competitor's item information */
					competitors?: Array<{
						/** Competitor item id. */
						itemId?: string | null;
						/** Competitor item url. */
						url?: string | null;
						/** Competitor's item shipping price details of the item recommendation. */
						itemPrice?: {
							/** The numerical amount of the price. Example: 9.99 */
							amount?: number | string | null;
							/** Currency associated with the price of the item recommendation. */
							currency?: string | null;
						} | null;
						/** Competitor's item shipping price details of the item recommendation. */
						shippingPrice?: {
							/** The numerical amount of the price. Example: 9.99 */
							amount?: number | string | null;
							/** Currency associated with the price of the item recommendation. */
							currency?: string | null;
						} | null;
					}> | null;
					restriction?: WalmartGetassortmentrecommendations1RestrictedProductTypeInfo | null;
				} | null;
			}> | null;
		} | null;
	};
	'assortment.listVariants': {
		/** Payload in the response having the details about the item recommendations. */
		payload?: {
			/** Meta information for the response. */
			meta?: {
				/** The total number of records are present for the requested variants based on the primary variant item ID. */
				totalRecords?: number | string | null;
				/** The number of records fetched in the response. */
				recordsFetched?: number | string | null;
				/** Number of records expected in the request */
				limit?: number | string | null;
				/** The cursor value from the previous response, used to retrieve the next set of records. Returns null once there are no further pages to fetch. */
				nextCursor?: string | null;
			} | null;
			/** Item ID of the primary variant item. */
			primaryVariantItemId?: string | null;
			/** Information related to the variant recommendations based on primary variant item ID. */
			records?: Array<{
				/** Unique identifier for the recommended item. */
				itemRecommendationUniqueId?: string | null;
				/** Details of the recommended item. */
				itemDetails?: {
					/** Title of the recommended item */
					title?: string | null;
					/** Brand of the recommended item */
					brand?: string | null;
					/** Category of the recommended item */
					category?: string | null;
					/** Indicates the product type of an item that can be used to set up this item using Item Setup APIs or Item setup bulk upload. */
					productType?: string | null;
					/** GTIN of the recommended item */
					gtin?: string | null;
					/** UPC of the recommended item */
					upc?: string | null;
					/** ISBN of the recommended item */
					isbn?: string | null;
					/** EAN of the recommended item */
					ean?: string | null;
					/** Item availability status of the recommended item. | Attribute | Description | Data Type | | --- | ----------- | ------- | | EXISTING_IN_WALMART | Indicates that item is existing in Walmart. | string | | NEW_TO_WALMART | Indicates that item is new to Walmart. | string | */
					itemAvailabilityStatus?: string | null;
					/** Indicates the potential revenue the recommended item can bring in over a year. This field does not promise the numbers indicated. */
					potentialSales?: string | null;
					/** Rank of an item, from 1 to 10 (1 being highest), that indicates the relative potential sales of a product in a category. This is an estimate based on customer demand, historical category sales and other data points. */
					potentialSalesRank?: string | null;
					/** Tags that indicate why an item is in demand. These tags help sellers quickly assess customer interest and competitive trends. */
					salesInsights?: string | null;
					/** Top Go‑Get Items are customer favorite items sellers are recommended to prioritize and bring to their Walmart Catalog. */
					isTopGoGetItem?: boolean | null;
					/** This field is deprecated. */
					shoppingTrends?: Array<string> | null;
					/** Indicates the months of the year when high demand is observed for the recommended item. The sequence of month is in the decreasing order of the high demand. The values are comma separated. | Attribute | Description | Data Type | | --- | ----------- | ------- | | JAN, FEB, MAR, APR, MAY, JUN,… */
					demandSalesTrends?: string | null;
					/** List of the most popular keywords that people have searched for, where the item shows up in the result set. */
					searchKeywords?: Array<string> | null;
					/** Total number offers for this Item on Walmart. */
					offerCount?: number | string | null;
					/** Indicates if the shipping is free for a recommended item which is a buy box winner. */
					freeShipping?: string | null;
					/** Average rating of the recommended item. */
					rating?: number | string | null;
					/** Total number of ratings for the recommended item. */
					ratingCount?: number | string | null;
					/** Indicates whether the item is a primary variant. */
					isPrimaryVariant?: boolean | null;
					/** List of variant details of the item. */
					variantInfo?: Array<{
						/** Indicates the item attribute name for which variants are available. Example - color, size */
						name?: string | null;
						/** Indicates the value of item attribute for which variants are available. Example - blue, small */
						value?: string | null;
					}> | null;
					/** Walmart's item information */
					walmart?: {
						/** Walmart item id. */
						itemId?: string | null;
						/** Walmart item url. */
						url?: string | null;
						/** Walmart fulfilment service indicator. */
						wfsIndicator?: boolean | null;
						/** Competitor's item shipping price details of the item recommendation. */
						itemPrice?: {
							/** The numerical amount of the price. Example: 9.99 */
							amount?: number | string | null;
							/** Currency associated with the price of the item recommendation. */
							currency?: string | null;
						} | null;
						/** Competitor's item shipping price details of the item recommendation. */
						shippingPrice?: {
							/** The numerical amount of the price. Example: 9.99 */
							amount?: number | string | null;
							/** Currency associated with the price of the item recommendation. */
							currency?: string | null;
						} | null;
					} | null;
					/** Competitor's item information */
					competitors?: Array<{
						/** Competitor item id. */
						itemId?: string | null;
						/** Competitor item url. */
						url?: string | null;
						/** Competitor's item shipping price details of the item recommendation. */
						itemPrice?: {
							/** The numerical amount of the price. Example: 9.99 */
							amount?: number | string | null;
							/** Currency associated with the price of the item recommendation. */
							currency?: string | null;
						} | null;
						/** Competitor's item shipping price details of the item recommendation. */
						shippingPrice?: {
							/** The numerical amount of the price. Example: 9.99 */
							amount?: number | string | null;
							/** Currency associated with the price of the item recommendation. */
							currency?: string | null;
						} | null;
					}> | null;
					restriction?: WalmartGetassortmentrecommendationvariantsRestrictedProductTypeInfo | null;
				} | null;
			}> | null;
		} | null;
	};
	'assortment.rejectRecommendations': {
		/** Payload in the response for rejecting recommendations. */
		payload?: {
			/** Message confirming the rejection of the recommendations. */
			message?: string | null;
		} | null;
	};
	'auth.getTokenDetails': {
		/** Walmart Marketplace API categories with their corresponding access levels. */
		scopes?: {
			/** Reports API scope. */
			reports?: string | null;
			/** Items API scope */
			item?: string | null;
			/** Shipping API scope. */
			shipping?: string | null;
			/** Pricing API scope. */
			price?: string | null;
			/** Lag time API scope. */
			lagtime?: string | null;
			/** Feeds API scope */
			feeds?: string | null;
			/** Returns API scope. */
			returns?: string | null;
			/** Orders API scope. */
			orders?: string | null;
			rules?: string | null;
			/** Inventory API scope. */
			inventory?: string | null;
			content?: string | null;
		} | null;
		/** The epoch timestamp in milliseconds when the token expires. */
		expire_at?: string | null;
		/** The epoch timestamp in milliseconds when the token was issued. */
		issued_at?: string | null;
		/** Indicates whether the token is valid. Allowed boolean value are `true` or `false`. */
		is_valid?: boolean | null;
		/** Indicates whether the keys Seller used are correctly associated. */
		is_channel_match?: boolean | null;
	};
	'claims.addInformation': {
		data?: {
			message?: string | null;
			documents?: Array<{
				id?: string | null;
				fileName?: string | null;
				fileType?: string | null;
				documentType?: string | null;
			}> | null;
		} | null;
	};
	'claims.downloadDocuments': FileOutput;
	'claims.get': {
		data?: {
			claimInfo?: {
				claimNumber?: number | string | null;
				claimsGroup?: string | null;
				claimType?: string | null;
				status?: string | null;
				returnOrderId?: string | null;
				purchaseOrderId?: string | null;
				orderNo?: string | null;
				trackingNo?: string | null;
				carrier?: string | null;
				claimAmount?: {
					amount?: number | string | null;
					currency?: string | null;
				} | null;
				paymentStatus?: string | null;
				autoRejectCountdownMessage?: string | null;
			} | null;
			orderDetails?: {
				customerName?: string | null;
				fulfillmentCenterId?: string | null;
				fulfillmentCenterName?: string | null;
				shipMethod?: string | null;
				orderedDate?: string | null;
				deliverByDate?: string | null;
				shipByDate?: string | null;
				itemsDetails?: Array<{
					quantity?: string | null;
					sku?: string | null;
					productName?: string | null;
					chargesPerItem?: {
						amount?: number | string | null;
						currency?: string | null;
					} | null;
				}> | null;
			} | null;
		} | null;
	};
	'claims.getHistory': {
		data?: {
			currentClaimStatus?: string | null;
			history?: Array<{
				author?: string | null;
				timestamp?: string | null;
				status?: string | null;
				notes?: string | null;
				documents?: Array<{
					id?: string | null;
					fileName?: string | null;
					fileType?: string | null;
					documentType?: string | null;
				}> | null;
			}> | null;
		} | null;
	};
	'claims.list': {
		data?: {
			claims?: Array<{
				claimNumber?: string | null;
				claimDate?: string | null;
				claimType?: string | null;
				purchaseOrderId?: string | null;
				claimAmount?: {
					amount?: number | string | null;
					currency?: string | null;
				} | null;
				trackingNo?: string | null;
				status?: string | null;
			}> | null;
			totalPages?: number | string | null;
			currentPage?: number | string | null;
			totalElements?: number | string | null;
		} | null;
	};
	'claims.submit': {
		data?: {
			claimNumber?: string | null;
			message?: string | null;
		} | null;
	};
	'disputes.getStatus': {
		/** Statuses for the requested items. */
		itemResponse?: Array<{
			/** Walmart product ID assigned when the item is listed on Walmart.com. */
			productId?: string | null;
			/** Type of product identifier. Allowed values may include: WPID, GTIN, UPC, EAN, SKU. */
			productIdType?: string | null;
			/** Dispute processing status for the item. Allowed values may include: IN_REVIEW, IS_DUPLICATE, NOT_DUPLICATE, ERROR, PROCESSING, COMPLETED. */
			status?: string | null;
			/** Unix epoch timestamp (milliseconds) when the item status was last updated. */
			lastUpdatedDate?: string | null;
		}> | null;
	};
	'disputes.submit': {
		/** Submission result for each item. */
		itemResponse?: Array<{
			/** Submission acknowledgment status. Allowed values: ACKNOWLEDGED. */
			status?: string | null;
		}> | null;
	};
	'feeds.downloadFitmentErrors': FileOutput;
	'feeds.get': {
		/** Array of errors, if the request was partially successful. */
		errors?: Array<{
			/** Machine-readable error code identifying the failure. */
			code?: string | null;
			/** Name of the request field or entity associated with the error, when applicable. */
			field?: string | null;
			/** Human-readable explanation of the error. */
			description?: string | null;
			/** Additional diagnostic details or a link-friendly message. */
			info?: string | null;
			/** Error severity. Allowed values: INFO, WARN, ERROR. */
			severity?: string | null;
			/** Error category. Allowed values: APPLICATION, SYSTEM, REQUEST, DATA. */
			category?: string | null;
			/** List of underlying causes contributing to the error. */
			causes?: Array<{
				/** Sub-error code indicating a specific cause. */
				code?: string | null;
				/** Field related to the sub-error, if any. */
				field?: string | null;
				/** Classification of the sub-error (implementation-specific). */
				type?: string | null;
				/** Details describing the sub-error. */
				description?: string | null;
			}> | null;
			/** Key-value container for service-specific error identifiers. */
			errorIdentifiers?: Record<
				string,
				Record<string, WalmartJsonValue>
			> | null;
			/** Originating component or subsystem name. */
			component?: string | null;
			/** High-level error type or family (implementation-specific). */
			type?: string | null;
			/** Service that produced the error. */
			serviceName?: string | null;
			/** Gateway error grouping. Allowed values: INTERNAL_DATA_ERROR, EXTERNAL_DATA_ERROR, SYSTEM_ERROR. */
			gatewayErrorCategory?: string | null;
		}> | null;
		/** Unique ID used for tracking the feed file. */
		feedId?: string | null;
		/** Overall feed processing state. Allowed values: RECEIVED, INPROGRESS, PROCESSED, ERROR. */
		feedStatus?: string | null;
		/** List of ingestion errors at the feed level. */
		ingestionErrors?: {
			ingestionError?: Array<{
				/** Error type for the item-level failure. Allowed values: DATA_ERROR, SYSTEM_ERROR, TIMEOUT_ERROR. */
				type?: string | null;
				/** Item-level error code. */
				code?: string | null;
				/** Item-level error description. */
				description?: string | null;
			}> | null;
		} | null;
		/** Number of items received in the feed. */
		itemsReceived?: number | string | null;
		/** Number of items that processed successfully. */
		itemsSucceeded?: number | string | null;
		/** Number of items that failed due to a data or system error. */
		itemsFailed?: number | string | null;
		/** Number of items still processing */
		itemsProcessing?: number | string | null;
		/** Zero-based index of the first item detail returned in this page. */
		offset?: number | string | null;
		/** Number of item detail records returned in this page. Cannot be greater than 1000. */
		limit?: number | string | null;
		/** Item-level ingestion status details in the feed. */
		itemDetails?: {
			/** Ingestion status entries for individual items in the feed. */
			itemIngestionStatus?: Array<{
				/** Mart identifier associated with the marketplace. */
				martId?: number | string | null;
				/** Seller-defined unique Stock Keeping Unit (SKU) for the item. */
				sku?: string | null;
				/** Walmart product identifier assigned after item creation. */
				wpid?: string | null;
				/** Item position within the original feed payload. */
				index?: number | string | null;
				/** Item ingestion status. Allowed values: INPROGRESS, SUCCESS, DATA_ERROR, SYSTEM_ERROR, TIMEOUT_ERROR. */
				ingestionStatus?: string | null;
				/** If the item is undergoing a compliance review, provides details about the review status, editing restrictions, and expected review timeframe. */
				pendingStatusDescription?: string | null;
				/** List of errors for the item. */
				ingestionErrors?: {
					ingestionError?: Array<{
						/** Error type for the item-level failure. Allowed values: DATA_ERROR, SYSTEM_ERROR, TIMEOUT_ERROR. */
						type?: string | null;
						/** Item-level error code. */
						code?: string | null;
						/** Item-level error description. */
						description?: string | null;
					}> | null;
				} | null;
			}> | null;
		} | null;
	};
	'feeds.list': {
		/** Array of errors, if the request was partially successful. */
		errors?: Array<{
			/** Machine-readable error code identifying the failure. */
			code?: string | null;
			/** Name of the request field or entity associated with the error, when applicable. */
			field?: string | null;
			/** Human-readable explanation of the error. */
			description?: string | null;
			/** Additional diagnostic details or a link-friendly message. */
			info?: string | null;
			/** Error severity. Allowed values: INFO, WARN, ERROR. */
			severity?: string | null;
			/** Error category. Allowed values: APPLICATION, SYSTEM, REQUEST, DATA. */
			category?: string | null;
			/** List of underlying causes contributing to the error. */
			causes?: Array<{
				/** Sub-error code indicating a specific cause. */
				code?: string | null;
				/** Field related to the sub-error, if any. */
				field?: string | null;
				/** Classification of the sub-error (implementation-specific). */
				type?: string | null;
				/** Details describing the sub-error. */
				description?: string | null;
			}> | null;
			/** Key-value container for service-specific error identifiers. */
			errorIdentifiers?: Record<
				string,
				Record<string, WalmartJsonValue>
			> | null;
			/** Originating component or subsystem name. */
			component?: string | null;
			/** High-level error type or family (implementation-specific). */
			type?: string | null;
			/** Service that produced the error. */
			serviceName?: string | null;
			/** Gateway error grouping. Allowed values: INTERNAL_DATA_ERROR, EXTERNAL_DATA_ERROR, SYSTEM_ERROR. */
			gatewayErrorCategory?: string | null;
		}> | null;
		/** Total number of feeds returned. */
		totalResults?: number | string | null;
		/** Zero-based index of the first feed returned in this page. */
		offset?: number | string | null;
		/** Maximum number of feeds returned in this page. */
		limit?: number | string | null;
		/** Feed status results. */
		results?: {
			/** Feed status records. */
			feed?: Array<{
				/** Unique ID used for tracking the feed file. */
				feedId?: string | null;
				/** Source of the feed (for example, MARKETPLACE_PARTNER or SELLER). */
				feedSource?: string | null;
				/** Type of feed submitted (for example, item, inventory, PROMO_PRICE). */
				feedType?: string | null;
				/** Seller (partner) identifier. */
				partnerId?: string | null;
				/** Number of items received in the feed. */
				itemsReceived?: number | string | null;
				/** Number of items that processed successfully. */
				itemsSucceeded?: number | string | null;
				/** Number of items that failed due to a data or system error. */
				itemsFailed?: number | string | null;
				/** Number of items still processing. */
				itemsProcessing?: number | string | null;
				/** Current feed processing state. Allowed values: RECEIVED, INPROGRESS, PROCESSED, ERROR. */
				feedStatus?: string | null;
				/** Timestamp when the feed was submitted. Format: yyyymmddThh:mm:ss.xxxz */
				feedDate?: number | string | null;
				/** Batch identifier for the feed, if provided. */
				batchId?: string | null;
				/** Timestamp of the most recent feed update. Format: yyyymmddThh:mm:ss.xxxz */
				modifiedDtm?: number | string | null;
			}> | null;
		} | null;
	};
	'feeds.submit': {
		/** A unique identifier returned by the bulk item setup API, used to track and manage the status of the feed file. */
		feedId?: string | null;
		additionalAttributes?: Record<string, WalmartJsonValue> | null;
		errors?: Record<string, WalmartJsonValue> | null;
	};
	'insights.countQualityIssues': {
		payload?: Array<{
			name?: string | null;
			count?: number | string | null;
			/** productType is only applicable for categories */
			productType?: Array<{
				name?: string | null;
				count?: number | string | null;
			}> | null;
		}> | null;
	};
	'insights.countUnpublished': {
		payload?: Array<{
			/** total count for unpublished Item */
			unpublishedCount?: string | null;
			/** total value for unpublished Item */
			unpublishedValue?: string | null;
			/** the reason why item is unpublished */
			unpublishedReasonCode?: string | null;
		}> | null;
	};
	'insights.downloadCancellationsReport': FileOutput;
	'insights.downloadCarrierAccuracyReport': FileOutput;
	'insights.downloadItemNotReceivedReport': FileOutput;
	'insights.downloadLateShipmentReport': FileOutput;
	'insights.downloadNegativeFeedbackReport': FileOutput;
	'insights.downloadOnTimeDeliveryReport': FileOutput;
	'insights.downloadOnTimeShipmentReport': FileOutput;
	'insights.downloadRefundsReport': FileOutput;
	'insights.downloadReturnsReport': FileOutput;
	'insights.downloadSellerResponseReport': FileOutput;
	'insights.downloadShipFromAccuracyReport': FileOutput;
	'insights.downloadValidTrackingReport': FileOutput;
	'insights.getCancellations': {
		payload?: {
			/** Past number of days the metrics calculated */
			reportDuration?: number | string | null;
			/** Timestamp when metrics are calculated in ISO format */
			updatedTimestamp?: string | null;
			/** Cumulative rate of orders canceled */
			cumulativeRate?: number | string | null;
			/** Cumulative rate of orders canceled trend */
			cumulativeRateTrend?: string | null;
			/** gmvLoss incurred */
			gmvLoss?: number | string | null;
			/** Number of orders impacted */
			ordersImpacted?: number | string | null;
			/** Impacted orders trend */
			ordersImpactedTrend?: string | null;
			/** [Deprecated] Use performanceStandard. Previously indicated the maximum allowed cumulative cancellations rate under Walmart performance standards. */
			standard?: string | null;
			/** Maximum allowed cumulative cancellations rate as defined by Walmart performance standards. */
			performanceStandard?: string | null;
			/** [Deprecated] Use performanceRiskLevel. Previously indicated the risk level under Walmart performance standards. */
			riskLevel?: string | null;
			/** Risk level as defined by Walmart performance standards. */
			performanceRiskLevel?: string | null;
			/** Seller accountable drivers, which impacting the cancellations rate */
			sellerAccountableDrivers?: {
				/** Rate of orders canceled due to out of stock */
				outOfStockRate?: number | string | null;
				/** Rate of orders canceled due to pricing errors */
				pricingErrorRate?: number | string | null;
				/** Rate of orders canceled due of incorrectly marked as address not serviceable */
				incMrkdAddNotSvcbleRate?: number | string | null;
				/** Rate of orders canceled due to ship window expired */
				shipWindowExpRate?: number | string | null;
			} | null;
			/** Non Accountable drivers, which impacting the cancellations rate */
			nonAccountableDrivers?: {
				/** Rate of orders canceled due customer request */
				customerReqRate?: number | string | null;
				/** Rate of orders canceled due customer fraud */
				customerFraudRate?: number | string | null;
				/** Rate of orders canceled due to miscellaneous reasons */
				miscellaneousRate?: number | string | null;
			} | null;
			/** Recommendations to decrease the cancellation rate */
			recommendations?: Array<{
				/** recommendation */
				recommendation?: string | null;
				/** More information link url */
				moreInfoLink?: string | null;
			}> | null;
		} | null;
		status?: string | null;
	};
	'insights.getCarrierAccuracy': {
		payload?: {
			/** Past number of days the metrics calculated */
			reportDuration?: number | string | null;
			/** Timestamp when metrics are calculated in ISO format */
			updatedTimestamp?: string | null;
			/** Cumulative carrier method accuracy */
			cumulativeAccuracy?: number | string | null;
			/** Cumulative carrier method accuracy trend */
			cumulativeAccuracyTrend?: string | null;
			/** Number of orders impacted */
			impactedOrderCount?: number | string | null;
			/** Indicates the trend of orders impacted. */
			impactedOrderTrend?: string | null;
			/** Recommended Carrier method accuracy value */
			recommendedAccuracy?: number | string | null;
			/** Individual carrier method accuracies */
			infractionDrivers?: Record<string, number | string> | null;
		} | null;
		status?: string | null;
	};
	'insights.getIncentives': {
		/** Specifies partner id */
		partnerId?: string | null;
		/** Specifies the current tier of the seller */
		currentTier?: string | null;
		/** Specifies the next eligible tier for the seller */
		eligibleTier?: string | null;
		/** Specifies when the seller received their badge */
		proSellerBadgeEnrolledDate?: string | null;
		/** Specifies the metadata value for each criterion */
		criteriaMetadata?: {
			/** Specifies number of orders received in the given timeframe */
			orders?: number | string | null;
			/** Specifies days active on the platform */
			activeDays?: number | string | null;
			/** Specifies on time delivery rate in the given timeframe */
			onTimeDeliveryRate?: number | string | null;
			/** Specifies cancellation rate in the given timeframe */
			cancellationRate?: number | string | null;
			/** Specifies seller's response rate */
			sellerResponseRate?: number | string | null;
			/** Specifies seller's shipping score */
			shippingScore?: number | string | null;
			/** Specifies seller's content score */
			contentScore?: number | string | null;
			/** Specifies seller's price meet/beat score */
			priceMbScore?: number | string | null;
		} | null;
		/** Specifies the tier for each criterion */
		criteriaTier?: {
			/** Specifies the eligible tier based on number of orders */
			orders?: string | null;
			/** Specifies the eligible tier based on active days */
			activeDays?: string | null;
			/** Specifies the eligible tier based on OTD */
			onTimeDeliveryRate?: string | null;
			/** Specifies the eligible tier based on cancellation rate */
			cancellationRate?: string | null;
			/** Specifies the eligible tier based on seller response rate */
			sellerResponseRate?: string | null;
			/** Specifies the eligible tier based on shipping score */
			shippingScore?: string | null;
			/** Specifies the eligible tier based on content score */
			contentScore?: string | null;
			/** Specifies the eligible tier based on price meet/beat score */
			priceMbScore?: string | null;
		} | null;
		/** Indicates if the tier has been overridden */
		isTierOverride?: boolean | null;
		/** Specifies the overridden tier */
		tierOverride?: string | null;
		/** Specifies the reason codes for tier ineligibility */
		reasonCodes?: Array<string> | null;
		/** Specifies the date of next tier refresh */
		nextRefreshDate?: string | null;
		/** Specifies the list of rewards */
		rewards?: Array<{
			/** Specifies name of the eligible reward */
			reward?: string | null;
			/** Indicates reward active status */
			isRewardActive?: boolean | null;
			/** Indicates if the reward has been overridden */
			isRewardOverride?: boolean | null;
			/** Specifies the reward override action (approve or deny) */
			rewardOverrideAction?: string | null;
		}> | null;
	};
	'insights.getItemNotReceived': {
		payload?: {
			/** Past number of days the metrics calculated. */
			reportDuration?: number | string | null;
			/** Timestamp when metrics are calculated in ISO format. */
			updatedTimestamp?: string | null;
			/** Cumulative item not received rate. */
			cumulativeRate?: number | string | null;
			/** Cumulative item not received rate trend. */
			cumulativeRateTrend?: string | null;
			/** gmvLoss incurred. */
			gmvLoss?: number | string | null;
			/** gmv Loss trend. */
			gmvLossTrend?: string | null;
			/** Number of orders impacted. */
			ordersImpacted?: number | string | null;
			/** Impacted orders trend. */
			ordersImpactedTrend?: string | null;
			/** Maximum allowed cumulative item not received rate as defined by Walmart performance standards. */
			performanceStandard?: string | null;
			/** Risk level as defined by Walmart performance standards. */
			performanceRiskLevel?: string | null;
			/** Seller accountable drivers, which impacting the item not received rate. */
			sellerAccountableDrivers?: {
				/** Item Not Received rate of Incorrect items. */
				incorrectItemsRate?: number | string | null;
				/** Item Not Received rate of lost. */
				lostRate?: number | string | null;
			} | null;
			/** Non Accountable drivers, which impacting the item not received rate. */
			nonAccountableDrivers?: {
				/** Item Not Received rate of Customer changed mind rate. */
				customerChangedMindRate?: number | string | null;
				/** Item Not Received rate of miscelleneous. */
				miscellaneousRate?: number | string | null;
			} | null;
			/** recommendations insights. */
			recommendations?: Array<{
				/** recommendation. */
				recommendation?: string | null;
				/** More information link url. */
				moreInfoLink?: string | null;
			}> | null;
		} | null;
		status?: string | null;
	};
	'insights.getLateShipment': {
		payload?: {
			/** The past number of days used to calculate the report metrics. */
			reportDuration?: number | string | null;
			/** Timestamp of when metrics are calculated in ISO format. */
			updatedTimestamp?: string | null;
			/** Overall late shipment rate. */
			overallRate?: number | string | null;
			/** Overall late shipment rate trend. */
			overallRateTrend?: string | null;
			/** Seller accountable late shipment rate. */
			sellerAccountableRate?: number | string | null;
			/** Seller accountable late shipment rate trend. */
			sellerAccountableTrend?: string | null;
			/** Number of orders impacted. */
			ordersImpacted?: number | string | null;
			/** Impacted orders trend. */
			ordersImpactedTrend?: string | null;
			/** Maximum allowed cumulative late shipment rate as defined by Walmart performance standards. */
			performanceStandard?: string | null;
			/** Risk level as defined by Walmart performance standards. */
			performanceRiskLevel?: string | null;
			/** Seller-accountable drivers that impact the late shipment rate. */
			sellerAccountableDrivers?: {
				/** Rate of orders marked as shipped after the expected ship date. */
				lateShipmentRate?: number | string | null;
				/** Rate of orders where the package was handed over to the carrier after the expected handover time. */
				lateHandoverToCarrierRate?: number | string | null;
				/** Rate of items shipped after the expected date with a missing or invalid first scan date. */
				missingOrInvalidRate?: number | string | null;
			} | null;
			/** Non-accountable drivers that impact the late shipment rate. */
			nonAccountableDrivers?: {
				/** Rate of items shipped after the expected date due to weather delay. */
				weatherDelayRate?: number | string | null;
				/** Rate of items shipped after the expected date due to miscellaneous reasons. */
				miscellaneousRate?: number | string | null;
			} | null;
			/** Recommendations to improve the late shipment rate. */
			recommendations?: Array<{
				/** Recommendation description. */
				recommendation?: string | null;
				/** More information link URL. */
				moreInfoLink?: string | null;
			}> | null;
		} | null;
		status?: string | null;
	};
	'insights.getListingQuality': {
		payload?: {
			/** Listing Quality */
			listingQuality?: number | string | null;
			/** Score */
			score?: {
				/** Offer Score */
				offerScore?: number | string | null;
				/** Content Score */
				contentScore?: number | string | null;
				/** Rating Review Score */
				ratingReviewScore?: number | string | null;
				/** Competitive Price Score */
				competitivePriceScore?: number | string | null;
				/** Shipping Score */
				shippingScore?: number | string | null;
				/** Rating Review Score */
				transactibilityScore?: number | string | null;
			} | null;
			/** Post Purchase Quality */
			postPurchaseQuality?: {
				/** Defect Ratio */
				defectRatio?: number | string | null;
				/** Item Defect Count */
				itemDefectCnt?: number | string | null;
			} | null;
		} | null;
	};
	'insights.getNegativeFeedback': {
		payload?: {
			/** Number of past days used to compute the metrics. */
			reportDuration?: number | string | null;
			/** Timestamp when metrics were last calculated, in ISO 8601 format. */
			updatedTimestamp?: string | null;
			/** Cumulative negative feedback rate for the window as a decimal. */
			cumulativeRate?: number | string | null;
			/** Trend for cumulative negative feedback rate. */
			cumulativeRateTrend?: string | null;
			/** Estimated GMV (Gross Merchandise Value) lost due to negative feedback during the window. */
			gmvLoss?: number | string | null;
			/** Trend for GMV loss. */
			gmvLossTrend?: string | null;
			/** Number of orders impacted by negative feedback in the window. */
			ordersImpacted?: number | string | null;
			/** Trend for impacted orders. */
			ordersImpactedTrend?: string | null;
			/** Maximum allowed cumulative negative feedback rate as defined by Walmart performance standards. */
			performanceStandard?: string | null;
			/** Risk level as defined by Walmart performance standards. */
			performanceRiskLevel?: string | null;
			/** Seller accountable drivers that impact the negative feedback rate. */
			sellerAccountableDrivers?: {
				/** Rate of negative feedback attributed to assembly instructions. */
				assemblyInstrRate?: number | string | null;
				/** Rate of negative feedback attributed to cancellations initiated by the seller. */
				cancellationRate?: number | string | null;
				/** Rate of negative feedback attributed to carrier issues. For example, delays. */
				carrierRate?: number | string | null;
				/** Rate of negative feedback about item size, fit, or comfort. */
				itemSizeComfortRate?: number | string | null;
				/** Rate of negative feedback about product quality. */
				productQualityRate?: number | string | null;
				/** Rate of negative feedback about packaging. */
				packagingRate?: number | string | null;
				/** Rate of negative feedback about items being damaged. */
				damagedRate?: number | string | null;
				/** Rate of negative feedback about items being defective. */
				defectiveRate?: number | string | null;
				/** Rate of negative feedback about pricing concerns. */
				pricingFeedbackRate?: number | string | null;
				/** Rate of negative feedback about receiving the wrong item. */
				incorrectItemRate?: number | string | null;
				/** Rate of negative feedback about invalid or missing tracking information. */
				invalidTrackingRate?: number | string | null;
				/** Rate of negative feedback about late deliveries. */
				lateRate?: number | string | null;
				/** Rate of negative feedback about lost shipments. */
				lostRate?: number | string | null;
				/** Rate of negative feedback about missing items or parts. */
				missingItemRate?: number | string | null;
				/** Rate of negative feedback about item not matching the item's description. */
				itemNotAsDescRate?: number | string | null;
				/** Rate of negative feedback about the support or response quality. */
				responseQualityRate?: number | string | null;
				/** Rate of negative feedback associated with returns experience. */
				returnRate?: number | string | null;
				/** Rate of negative feedback categorized as miscellaneous. */
				miscellaneousRate?: number | string | null;
				/** Rate of negative feedback categorized as other. */
				otherRate?: number | string | null;
			} | null;
			/** Non-accountable drivers that impact the negative feedback rate. */
			nonAccountableDrivers?: {
				/** Rate of negative feedback attributed to Walmart Fulfillment Services (WFS). */
				wfsRate?: number | string | null;
				/** Rate of negative feedback attributed to seller fulfilled workflows (non-WFS). */
				swwRate?: number | string | null;
			} | null;
			/** Actionable recommendations to reduce negative feedback rate. */
			recommendations?: Array<{
				/** The recommended action. */
				recommendation?: string | null;
				/** The URL for information or guidance about the recommended action. */
				moreInfoLink?: string | null;
			}> | null;
		} | null;
		status?: string | null;
	};
	'insights.getOnTimeDelivery': {
		payload?: {
			/** Past number of days the metrics calculated */
			reportDuration?: number | string | null;
			/** Timestamp when metrics are calculated in ISO format */
			updatedTimestamp?: string | null;
			/** shipping methods used to calculate these metrics */
			shippingMethod?: string | null;
			/** Overall ontime delivery rate */
			overallRate?: number | string | null;
			/** Overall On Time Delivery trand */
			overallTrend?: string | null;
			/** Seller accountable ontime delivery rate */
			sellerAccountableRate?: number | string | null;
			/** Seller accountable On Time Delivery rate trend */
			sellerAccountableTrend?: string | null;
			/** Number of customers impacted */
			impactedCustomerCount?: number | string | null;
			/** Impacted orders trend */
			impactedCustomerTrend?: string | null;
			/** [Deprecated] Use performanceStandard. Previously indicated the minimum seller accountable on-time delivery rate (OTD) under Walmart performance standards. */
			standard?: string | null;
			/** Minimum seller accountable on-time delivery rate (OTD) as defined by Walmart performance standards. */
			performanceStandard?: string | null;
			/** [Deprecated] Use performanceRiskLevel. Previously indicated the risk level under Walmart performance standards. */
			riskLevel?: string | null;
			/** Risk level as defined by Walmart performance standards. */
			performanceRiskLevel?: string | null;
			/** Seller accountable drivers, which impacting the on time delivery rate */
			sellerAccountableDrivers?: {
				/** Rate of orders impacted due to late shipment */
				lateShipmentRate?: number | string | null;
				/** Rate of orders delivered later than estimated delivery date */
				carrierEDDLaterThanEDDRate?: number | string | null;
				/** Rate of orders impacted due to late handover to carrier */
				lateHandoverToCarrierRate?: number | string | null;
				/** Rate of orders impacted due to no carrier scan */
				noCarrierScanRate?: number | string | null;
				/** Rate of orders impacted due to shipping method mismatch */
				carrierMethodMismatchRate?: number | string | null;
				/** Rate of orders impacted due to ship location mismatch */
				shipLocationMismatchRate?: number | string | null;
				/** Rate of orders impacted due to carrier delays. */
				carrierDelaysRate?: number | string | null;
			} | null;
			/** Non Accountable drivers, which impacting the on time delivery rate */
			nonAccountableDrivers?: {
				/** Rate of orders impacted due to weather delays. */
				weatherDelaysRate?: number | string | null;
				/** Rate of orders impacted due to carrier exceptions */
				carrierExceptionRate?: number | string | null;
				/** Rate of orders impacted due to miscellaneous reasons */
				miscellaneousRate?: number | string | null;
			} | null;
			/** Recommendations to improve the On Time Delivery rate */
			recommendations?: Array<{
				/** recommendation */
				recommendation?: string | null;
				/** More information link url */
				moreInfoLink?: string | null;
			}> | null;
		} | null;
		status?: string | null;
	};
	'insights.getOnTimeShipment': {
		payload?: {
			/** Past number of days the metrics calculated */
			reportDuration?: number | string | null;
			/** Timestamp when metrics are calculated in ISO format */
			updatedTimestamp?: string | null;
			/** Cumulative on time shipment rate */
			cumulativeRate?: number | string | null;
			/** Cumulative on time shipment rate trend */
			cumulativeRateTrend?: string | null;
			/** Number of orders impacted */
			impactedOrderCount?: number | string | null;
			/** Indicates the trend of orders impacted. */
			impactedOrderTrend?: string | null;
			/** Recommended on time shipment rate value */
			recommendedRate?: number | string | null;
			/** Individual drivers of on time shipment rate */
			infractionDrivers?: {
				/** Marked as shipped later rate */
				markedAsShippedLateRate?: number | string | null;
				/** Late handover to carrier rate */
				lateHandoverToCarrierRate?: number | string | null;
			} | null;
		} | null;
		status?: string | null;
	};
	'insights.getRefunds': {
		payload?: {
			/** Past number of days the metrics calculated */
			reportDuration?: number | string | null;
			/** Timestamp when metrics are calculated in ISO format */
			updatedTimestamp?: string | null;
			/** Cumulative refunds rate */
			cumulativeRate?: number | string | null;
			/** Cumulative refunds rate trend */
			cumulativeRateTrend?: string | null;
			/** gmvLoss incurred */
			gmvLoss?: number | string | null;
			/** gmv Loss trend */
			gmvLossTrend?: string | null;
			/** Number of orders impacted */
			ordersImpacted?: number | string | null;
			/** Impacted orders trend */
			ordersImpactedTrend?: string | null;
			/** [Deprecated] Use performanceStandard. Previously indicated the maximum allowed cumulative refund rate under Walmart performance standards. */
			standard?: string | null;
			/** Maximum allowed cumulative refund rate as defined by Walmart performance standards. */
			performanceStandard?: string | null;
			/** [Deprecated] Use performanceRiskLevel. Previously indicated the risk level under Walmart performance standards. */
			riskLevel?: string | null;
			/** Risk level as defined by Walmart performance standards. */
			performanceRiskLevel?: string | null;
			/** Seller accountable drivers, which impacting the refunds rate */
			sellerAccountableDrivers?: {
				/** Refund rate of incorrect items delivered */
				incorrectItemsRate?: number | string | null;
				/** Refund rate of delivered late orders */
				arrivedLateRate?: number | string | null;
				/** Refund rate of defective orders */
				defectiveRate?: number | string | null;
				/** Refund rate of damaged orders */
				damagedRate?: number | string | null;
				/** Refund rate of lost orders */
				lostRate?: number | string | null;
			} | null;
			/** Non Accountable drivers, which impacting the refunds rate */
			nonAccountableDrivers?: {
				/** Refund rate of returns due to customer changed mind */
				customerChangedMindRate?: number | string | null;
				/** Refund rate of returns due to miscellaneous reasons */
				miscellaneousRate?: number | string | null;
				/** Refund rate of undelivered orders */
				undeliveredRate?: number | string | null;
			} | null;
			/** recommendations insights */
			recommendations?: Array<{
				/** recommendation */
				recommendation?: string | null;
				/** More information link url */
				moreInfoLink?: string | null;
			}> | null;
		} | null;
		status?: string | null;
	};
	'insights.getReturns': {
		payload?: {
			/** Number of past days used to compute the metrics. */
			reportDuration?: number | string | null;
			/** Timestamp when metrics were last calculated, in ISO 8601 format. */
			updatedTimestamp?: string | null;
			/** Cumulative returns rate for the requested reporting period. */
			cumulativeRate?: number | string | null;
			/** Cumulative returns rate trend. */
			cumulativeRateTrend?: string | null;
			/** Estimated gross merchandise value (GMV) loss for the reporting period. */
			gmvLoss?: number | string | null;
			/** Trend indicator for GMV loss. */
			gmvLossTrend?: string | null;
			/** Number of orders impacted by returns in the reporting period. */
			ordersImpacted?: number | string | null;
			/** Trend indicator for impacted orders. */
			ordersImpactedTrend?: string | null;
			/** Maximum allowed cumulative returns rate as defined by Walmart performance standards. */
			performanceStandard?: string | null;
			/** Type of Return metric. ALL, NEW or RESOLD */
			conditionType?: string | null;
			/** Risk level as defined by Walmart performance standards. */
			performanceRiskLevel?: string | null;
			/** Seller accountable drivers that impact the returns rate. */
			sellerAccountableDrivers?: {
				/** Returns rate due to incorrect items. */
				incorrectItemsRate?: number | string | null;
				/** Returns rate due to late arrival of item. */
				arrivedLateRate?: number | string | null;
				/** Returns rate due to defective items. */
				defectiveRate?: number | string | null;
				/** Returns rate due to damaged items. */
				damagedRate?: number | string | null;
			} | null;
			/** Non-accountable drivers that impact the returns rate. */
			nonAccountableDrivers?: {
				/** Returns rate due to customer changed mind. */
				customerChangedMindRate?: number | string | null;
				/** Returns rate due to miscellaneous items. */
				miscellaneousRate?: number | string | null;
			} | null;
			/** Actionable recommendations to help decrease the returns rate. */
			recommendations?: Array<{
				/** The recommended action. */
				recommendation?: string | null;
				/** The URL for information or guidance about the recommended action. */
				moreInfoLink?: string | null;
			}> | null;
		} | null;
		status?: string | null;
	};
	'insights.getSellerResponse': {
		payload?: {
			/** Past number of days the metrics calculated */
			reportDuration?: number | string | null;
			/** Timestamp when metrics are calculated in ISO format */
			updatedTimestamp?: string | null;
			/** Cumulative seller response rate */
			cumulativeRate?: number | string | null;
			/** Cumulative seller response rate trend */
			cumulativeRateTrend?: string | null;
			/** Number of customers impacted */
			impactedCustomerCount?: number | string | null;
			/** Impacted orders trend */
			impactedCustomerTrend?: string | null;
			/** [Deprecated] Use performanceStandard. Previously indicated the seller response rate required under Walmart performance standards. */
			standard?: string | null;
			/** Minimum seller accountable seller response rate as defined by Walmart performance standards. */
			performanceStandard?: string | null;
			/** [Deprecated] Use performanceRiskLevel. Previously indicated the risk level under Walmart performance standards. */
			riskLevel?: string | null;
			/** Risk level as defined by Walmart performance standards. */
			performanceRiskLevel?: string | null;
			/** Seller accountable drivers, which impacting the seller response rate */
			sellerAccountableDrivers?: {
				/** Seller response rate for miscellaneous customer enquires */
				miscellaneousRate?: number | string | null;
				/** Seller response rate for customer enquires regarding cancellations */
				cancellationRate?: number | string | null;
				/** Seller response rate for customer feedback */
				feedbackRate?: number | string | null;
				/** Seller response rate for customer enquires regarding item issues */
				itemIssueRate?: number | string | null;
				/** Seller response rate for customer enquires regarding returns and refunds */
				returnsRefundsRate?: number | string | null;
				/** Seller response rate for customer enquires regarding order tracking */
				trackOrderRate?: number | string | null;
			} | null;
		} | null;
		status?: string | null;
	};
	'insights.getShipFromAccuracy': {
		payload?: {
			/** Past number of days the metrics calculated */
			reportDuration?: number | string | null;
			/** Timestamp when metrics are calculated in ISO format */
			updatedTimestamp?: string | null;
			/** Cumulative ship-from location accuracy */
			cumulativeAccuracy?: number | string | null;
			/** Cumulative ship-from location accuracy trend */
			cumulativeAccuracyTrend?: string | null;
			/** Number of orders impacted */
			impactedOrderCount?: number | string | null;
			/** Impacted orders trend */
			impactedOrderTrend?: string | null;
			/** Recommended Carrier method accuracy value */
			recommendedAccuracy?: number | string | null;
			/** Ship-from location accuracies of individual places */
			infractionDrivers?: Record<string, number | string> | null;
		} | null;
		status?: string | null;
	};
	'insights.getValidTracking': {
		payload?: {
			/** Past number of days the metrics calculated */
			reportDuration?: number | string | null;
			/** Timestamp when metrics are calculated in ISO format */
			updatedTimestamp?: string | null;
			/** shipping methods used to calculate these metrics */
			shippingMethod?: string | null;
			/** Cumulative valid tracking rate */
			cumulativeRate?: number | string | null;
			/** Cumulative valid tracking rate trend */
			cumulativeRateTrend?: string | null;
			/** Number of customers impacted */
			impactedCustomerCount?: number | string | null;
			/** Indicates the trend of customer impact. Ranges from Positive change to urgent and needs to be resolved. */
			impactedCustomerTrend?: string | null;
			/** [Deprecated] Use performanceStandard. Previously indicated the seller accountable valid tracking rate (VTR) under Walmart performance standards. */
			standard?: string | null;
			/** Minimum seller accountable valid tracking rate (VTR) as defined by Walmart performance standards. */
			performanceStandard?: string | null;
			/** [Deprecated] Use performanceRiskLevel. Previously indicated the risk level under Walmart performance standards. */
			riskLevel?: string | null;
			/** Risk level as defined by Walmart performance standards. */
			performanceRiskLevel?: string | null;
			/** Seller accountable drivers, which impacting the valid tracking rate */
			sellerAccountableDrivers?: {
				/** Total rate of orders with misleading tracking information */
				misleadingTrackingRate?: number | string | null;
				/** Total rate of orders with non Integrated Carriers */
				nonIntegratedCarrierRate?: number | string | null;
				/** Total rate of orders with invalid tracking Id */
				invalidTrackingIdRate?: number | string | null;
				/** Total rate of orders with invalid tracking url */
				invalidTrackingUrlRate?: number | string | null;
				/** Total rate of orders with no Carrier Scan */
				noCarrierScanRate?: number | string | null;
			} | null;
			/** Non Accountable drivers, which impacting the valid tracking rate */
			nonAccountableDrivers?: {
				/** Rate of orders impacted due to miscellaneous reasons */
				miscellaneousRate?: number | string | null;
			} | null;
		} | null;
		status?: string | null;
	};
	'insights.listQualityIssues': {
		nextCursor?: string | null;
		totalItems?: string | null;
		payload?: Array<{
			productId?: string | null;
			scoreDetails?: {
				offer?: {
					issueCount?: number | string | null;
					price?: {
						totalIssue?: number | string | null;
						price?:
							| (
									| number
									| string
									| {
											amount?: number | string | null;
											currency?: string | null;
									  }
							  )
							| null;
						issueTitle?: string | null;
						competitorPrice?:
							| (
									| number
									| string
									| {
											amount?: number | string | null;
											currency?: string | null;
									  }
							  )
							| null;
						walmartShipping?: number | string | null;
						competitorShipping?: number | string | null;
						competitorUrl?: string | null;
						score?: number | string | null;
						additionalDes?: string | null;
						asin?: string | null;
					} | null;
					shippingSpeed?: {
						totalIssue?: number | string | null;
						shippingType?: string | null;
						issueTitle?: string | null;
						issueDesc?: string | null;
						score?: number | string | null;
					} | null;
					publishAndTransactable?: {
						issueTitle?: string | null;
						totalIssue?: number | string | null;
						maxIssue?: number | string | null;
						issues?: Array<{
							date?: string | null;
							publishFlag?: boolean | null;
							transactableFlag?: boolean | null;
						}> | null;
						score?: number | string | null;
					} | null;
					fastShippingSpeed?: {
						issueTitle?: string | null;
						issueDesc?: string | null;
						score?: number | string | null;
					} | null;
					freeShippingSpeed?: {
						issueTitle?: string | null;
						issueDesc?: string | null;
						score?: number | string | null;
					} | null;
				} | null;
				ratingReviews?: {
					maxRating?: string | null;
					ratingCount?: string | null;
				} | null;
				postPurchase?: {
					cancellations?: {
						defectedOrder?: number | string | null;
						totalOrder?: number | string | null;
						rate?: number | string | null;
					} | null;
					returns?: Record<string, WalmartJsonValue> | null;
					issueCount?: string | null;
					otd?: {
						defectedOrder?: number | string | null;
						totalOrder?: number | string | null;
						rate?: number | string | null;
					} | null;
				} | null;
				contentAndDiscoverability?: {
					issueCount?: number | string | null;
					issues?: Array<{
						score?: number | string | null;
						isEditable?: boolean | null;
						attributeValue?: string | null;
						isSpecAttribute?: boolean | null;
						attributeName?: string | null;
						issueCount?: number | string | null;
						issues?: Array<{
							title?: string | null;
							value?: string | null;
						}> | null;
					}> | null;
				} | null;
			} | null;
			wfsEnabled?: string | null;
			priority?: string | null;
			productName?: string | null;
			itemId?: string | null;
			sellerId?: string | null;
			pageViews?: string | null;
			stats?: {
				gmv?: {
					amount?: string | null;
					currency?: string | null;
				} | null;
				pageViews?: string | null;
				orders?: string | null;
				conversionRate?: string | null;
				totalUnits?: string | null;
			} | null;
			imageUrL?: string | null;
			qualityScore?: {
				score?: number | string | null;
				values?: Array<{
					scoreType?: string | null;
					scoreValue?: number | string | null;
					impact?: string | null;
				}> | null;
			} | null;
			offerId?: string | null;
			sku?: string | null;
			category?: string | null;
			postPurchaseIssues?: string | null;
			productType?: string | null;
			condition?: string | null;
			fastShippingRegionsCount?: number | string | null;
			freeShippingRegionsCount?: number | string | null;
			fastShippingFlag?: number | string | null;
			freeShippingFlag?: number | string | null;
			last30DaysConversionRate?: number | string | null;
			last30DaysPageViews?: number | string | null;
			gmv?: number | string | null;
			isCustomerFavorites?: boolean | null;
			isInStock?: boolean | null;
			isFastAndFreeShipping?: boolean | null;
		}> | null;
		status?: string | null;
	};
	'insights.listUnpublished': {
		payload?: Array<{
			/** The GTIN-compatible Product ID (i.e. UPC or EAN) */
			gtin?: string | null;
			marketPrice?: {
				/** The numerical value of the price */
				amount?: string | null;
				/** The currency type */
				currency?: string | null;
			} | null;
			/** The Date when item becomes available to sell in Walmart */
			offerStartDate?: string | null;
			/** If item is trending in walmart */
			marketTrending?: string | null;
			/** The lifecycle status of an item describes where the item listing is in the overall lifecycle */
			lifecycleStatus?: string | null;
			/** It outlines the reason for an item when unpublished */
			unpublishReasons?: string | null;
			/** Percentage of number of items that are converted into sales */
			conversionRate?: number | string | null;
			/** A seller-specified, alphanumeric string uniquely identifying the product name */
			productName?: string | null;
			gmvAmount?: {
				/** The numerical value of the price */
				amount?: number | string | null;
				/** The currency type */
				currency?: string | null;
			} | null;
			/** Specifies the item identifier generated by Walmart */
			itemId?: string | null;
			/** An average rating number for the item from customers */
			customerRating?: string | null;
			/** number of times this item is viewed by customers */
			pageViews?: number | string | null;
			price?: {
				/** The numerical value of the price */
				amount?: string | null;
				/** The currency type */
				currency?: string | null;
			} | null;
			/** The Date item becomes to Unpublished */
			unpublishedDate?: string | null;
			/** Specifies the item brand */
			brand?: string | null;
			/** String of letters and/or numbers a partner uses to identify the item */
			sku?: string | null;
			/** Information about the condition of the product */
			condition?: string | null;
			/** A seller-specified, alphanumeric string uniquely identifying the Product Type */
			productType?: string | null;
			/** The Date when item becomes unavailable to sell in Walmart */
			offerEndDate?: string | null;
			/** The status of an item when the item is in the submission process */
			publishStatus?: string | null;
			/** Indicates whether the item is identified as a customer favorite based on customer demand. */
			isCustomerFavorite?: boolean | null;
		}> | null;
		/** total number of unpublished items */
		totalCount?: number | string | null;
		/** Gross Merchandise Value of the total result set */
		totalGmvAmount?: {
			/** The numerical value of the price */
			amount?: string | null;
			/** The currency type */
			currency?: string | null;
		} | null;
	};
	'inventory.get': {
		/** A unique alphanumeric ID you assign to each item. The response returns the decoded SKU. */
		sku?: string | null;
		/** The quantity that customers have ordered but you haven't shipped yet. */
		quantity?: {
			/** A unit of measure. Walmart Marketplace supports only `EACH`, which indicates one individual sellable item. */
			unit?: string | null;
			/** The number of units pending shipment. */
			amount?: number | string | null;
		} | null;
		/** Information about when the inventory is expected at the given ship node.Format:YYYY-MM-DD */
		inventoryAvailableDate?: string | null;
	};
	'inventory.getNodes': {
		/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
		sku?: string | null;
		nodes?: Array<{
			/** The unique ID of the ship node (fulfillment center) whose inventory you want to retrieve. If you omit this parameter, the response includes inventory for every ship node linked to your seller account. */
			shipNode?: string | null;
			/** Quantity of an item that is input by the seller */
			inputQty?: {
				/** A unit of measure. Walmart Marketplace supports only `EACH` which indicates one individual sellable item. */
				unit?: string | null;
				/** The number of units pending shipment. */
				amount?: number | string | null;
			} | null;
			/** Quantity of an item that is available to be allocated to orders */
			availToSellQty?: {
				/** A unit of measure. Walmart Marketplace supports only `EACH` which indicates one individual sellable item. */
				unit?: string | null;
				/** The number of units pending shipment. */
				amount?: number | string | null;
			} | null;
			errors?: Array<{
				code?: string | null;
				field?: string | null;
				description?: string | null;
				info?: string | null;
				severity?: string | null;
				category?: string | null;
				causes?: Array<{
					code?: string | null;
					field?: string | null;
					type?: string | null;
					description?: string | null;
				}> | null;
				errorIdentifiers?: Record<
					string,
					Record<string, WalmartJsonValue>
				> | null;
			}> | null;
			/** The date when the inventory becomes available at the ship node. Use ISO 8601 format (YYYY-MM-DD). If you omit this field, Walmart treats the inventory as available today. */
			inventoryAvailableDate?: string | null;
			/** The quantity that customers have ordered but you haven't shipped yet. */
			reservedQty?: {
				/** A unit of measure. Walmart Marketplace supports only `EACH` which indicates one individual sellable item. */
				unit?: string | null;
				/** The number of units pending shipment. */
				amount?: number | string | null;
			} | null;
		}> | null;
	};
	'inventory.listLegacyWfs': {
		headers?: {
			/** Total number of results for query. */
			totalCount?: number | string | null;
			/** Information about the quantity in inventory */
			limit?: number | string | null;
			/** Offset is the number of records you wish to skip before selecting results. */
			offset?: number | string | null;
		} | null;
		payload?: {
			inventory?: Array<{
				/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
				sku?: string | null;
				shipNodes?: Array<{
					/** Last changes date for the item. */
					modifiedDate?: string | null;
					/** The available quantity is the quantity of an item that is available to be allocated to orders. */
					availToSellQty?: number | string | null;
					/** The on-hand balance is the quantity of active inventory stored at the warehouse.Active inventory is defined as the usable amount of an item that is in the warehouse.Inventory is active if it is not damaged, expired or being inspected. */
					onHandQty?: number | string | null;
					/** Identifies fulfillment aspect of invetory. Walmart, seller or 3PL fulfilled. Possible value is 'WFSFulfilled'. In later phase we will also add seller fulfilled inventory. */
					shipNodeType?: string | null;
				}> | null;
			}> | null;
		} | null;
	};
	'inventory.listNodes': {
		meta?: {
			/** Total number of Skus of the Seller. Example: '235' */
			totalCount?: number | string | null;
			/** Used for pagination to fetch the next set of items. */
			nextCursor?: string | null;
		} | null;
		elements?: {
			inventories?: Array<{
				/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
				sku?: string | null;
				nodes?: Array<{
					/** The unique ID of the ship node (fulfillment center) whose inventory you want to retrieve. If you omit this parameter, the response includes inventory for every ship node linked to your seller account. */
					shipNode?: string | null;
					/** Quantity of an item that is input by the seller */
					inputQty?: {
						/** A unit of measure. Walmart Marketplace supports only `EACH` which indicates one individual sellable item. */
						unit?: string | null;
						/** The number of units pending shipment. */
						amount?: number | string | null;
					} | null;
					/** Quantity of an item that is available to be allocated to orders */
					availToSellQty?: {
						/** A unit of measure. Walmart Marketplace supports only `EACH` which indicates one individual sellable item. */
						unit?: string | null;
						/** The number of units pending shipment. */
						amount?: number | string | null;
					} | null;
					/** The quantity that customers have ordered but you haven't shipped yet. */
					reservedQty?: {
						/** A unit of measure. Walmart Marketplace supports only `EACH` which indicates one individual sellable item. */
						unit?: string | null;
						/** The number of units pending shipment. */
						amount?: number | string | null;
					} | null;
				}> | null;
			}> | null;
		} | null;
	};
	'inventory.listWfs': {
		headers?: {
			/** Total number of results for the query. */
			totalCount?: number | string | null;
			/** Provides details on the current quantity of items available in inventory. */
			limit?: number | string | null;
			/** Specifies the number of records to skip before selecting the results. */
			offset?: number | string | null;
		} | null;
		payload?: {
			inventory?: Array<{
				itemInformation?: {
					/** The name of the item. */
					itemName?: string | null;
					/** The Global Trade Identification Number (GTIN) associated with the item. If you provide a 12-digit UPC rather than a GTIN, the GTIN will start with two 0s followed by the UPC. */
					gtin?: string | null;
					/** The unique identifier assigned to the item by the seller. */
					sku?: string | null;
					/** The Walmart-assigned ID used to track items. This ID is located at the end of the item page URL. */
					itemID?: string | null;
					/** The unique identifier assigned to a specific product offer. It is used to distinguish between different listings of the same product, which may vary by price, condition, or seller. */
					offerID?: string | null;
					/** Identifies the company or manufacturer that markets the item. */
					brand?: string | null;
					/** The item's condition described by its appearance, quality, packaging, functionality, and previous usage. */
					itemCondition?: string | null;
				} | null;
				inventoryData?: {
					/** WFS items' publishing status can be: Published, Unpublished, Processing, Stage, Error, or WFS Ineligible. */
					publishingStatus?: string | null;
					/** Active: The item is currently in your catalog, regardless of its publishing status. Retired: The item has been removed from your catalog or has surpassed its listing end date. It can be reactivated. Archived: The item has been permanently deleted from your catalog and cannot be reactivated. */
					itemLifecycle?: string | null;
					/** Out-of-stock items have 0 units available to sell. At-risk items have fewer than 28 days of supply, including both available and inbound units. In-stock items have more than 28 days of total supply. Long term out of stock items that have been consistently out of stock for more than 30 days. New… */
					stockStatus?: string | null;
					/** Units available for customers to place orders for. */
					availableUnits?: number | string | null;
					/** The number of units from customer orders that have been placed but not yet fulfilled. Reserved units are not counted as available units, preventing overselling. Once these orders are shipped, the reserved units will decrease. If an order is canceled, the reserved units will become available… */
					reservedUnits?: number | string | null;
					/** The number of units that have been sent to WFS but have not yet been received. */
					inboundUnits?: number | string | null;
					unavailableUnits?: {
						/** Units are undergoing a standard review process to check for compliance, expiration dates, cycle counts, and other validations. This process typically takes 24–48 hours. */
						inventoryReviewUnits?: number | string | null;
						/** Units are being transferred to another WFS fulfillment center to improve item availability for more customers. This process typically takes 7–10 business days. */
						inventoryMovementUnits?: number | string | null;
					} | null;
					/** The sum of available units, reserved units, and temporarily unavailable units due to inventory review and movement to other fulfillment centers. */
					onhandUnits?: number | string | null;
					/** The breakdown of units across age buckets provides an overview of how long units have been stored in a WFS fulfillment center. For example, 365PlusDays indicates the number of units stored in a WFS fulfillment center for over 365 days. */
					inventoryAge?: {
						'0To90days'?: number | string | null;
						'91To180days'?: number | string | null;
						'181To270days'?: number | string | null;
						'271To365days'?: number | string | null;
						'365PlusDays'?: number | string | null;
					} | null;
					/** The date when an item arrives for the first time at a WFS fulfillment center. */
					firstInStockDate?: string | null;
				} | null;
				inventoryInsights?: {
					/** The number of units estimated to sell in the next 1-4 weeks, based on the item's forecasted sales demand. */
					salesForecastWeek1to4?: number | string | null;
					/** The number of units estimated to sell in the next 5-8 weeks based on the item's forecasted sales demand. */
					salesForecastWeek5to8?: number | string | null;
					/** The number of units estimated to sell in the next 9-12 weeks based on the item's forecasted sales demand. */
					salesForecastWeek9to12?: number | string | null;
					/** The number of units shipped to customers in the last 90 days divided by the average number of units stored in a WFS fulfillment center during the same period. */
					sellThroughRate?: number | string | null;
					/** The anticipated number of days your current available and inbound inventory will last, based on your daily forecasted sales demand. */
					daysOfSupply?: string | null;
					/** The estimated date when the item will run out of stock, based on its days of supply. */
					outOfStockDate?: string | null;
					/** The number of units recommended by Walmart to send to WFS based on the item's forecasted sales demand. These suggestions are generated by algorithms considering several factors including past sales, seasonality, listing, quality, pricing, and more. */
					suggestedUnits?: number | string | null;
					/** The number of units that exceed 180 days of supply, calculated based on the item's forecasted sales demand. */
					surplusUnits?: number | string | null;
					/** Indicates whether the item is identified as a customer favorite based on customer demand. */
					customerFavorite?: boolean | null;
				} | null;
			}> | null;
		} | null;
	};
	'inventory.update': {
		/** A unique alphanumeric ID you assign to each item. The response returns the decoded SKU. */
		sku?: string | null;
		/** The replacement stock level for this SKU. */
		quantity?: {
			/** A unit of measure. Walmart Marketplace supports only `EACH` which indicates one individual sellable item. */
			unit?: string | null;
			/** The replacement on-hand stock level in units. */
			amount?: number | string | null;
		} | null;
		/** Information about when the inventory is expected at the given ship node.Format:YYYY-MM-DD */
		inventoryAvailableDate?: string | null;
	};
	'inventory.updateNodes': {
		/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
		sku?: string | null;
		nodes?: Array<{
			/** The unique ID of the ship node (fulfillment center) whose inventory you want to retrieve. If you omit this parameter, the response includes inventory for every ship node linked to your seller account. */
			shipNode?: string | null;
			/** Node Update status. Example: 'Success' */
			status?: string | null;
			/** Node Update Error description. */
			errors?: Array<{
				code?: string | null;
				field?: string | null;
				description?: string | null;
				info?: string | null;
				severity?: string | null;
				category?: string | null;
				causes?: Array<{
					code?: string | null;
					field?: string | null;
					type?: string | null;
					description?: string | null;
				}> | null;
				errorIdentifiers?: Record<
					string,
					Record<string, WalmartJsonValue>
				> | null;
			}> | null;
		}> | null;
	};
	'items.countByGroup': {
		/** Response Status */
		status?: string | null;
		/** Items included in the response list */
		payload?: Array<{
			/** variant group id used to create the groups */
			variantGroupId?: string | null;
			/** count of items having the same variant group id */
			count?: string | null;
		}> | null;
	};
	'items.countByStatus': {
		published?: number | string | null;
	};
	'items.get': {
		responseRecord?: {
			/** The marketplace name. Example: Walmart_US */
			mart?: string | null;
			/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
			sku?: string | null;
			/** The condition of the product. */
			condition?: string | null;
			/** The Walmart Product ID assigned by Walmart to the item when listed on Walmart.com */
			wpid?: string | null;
			/** The 12-digit bar code used extensively for retail packaging in the United States */
			upc?: string | null;
			/** The GTIN-compatible Product ID (i.e. UPC or EAN). UPCs must be 12 or 14 digitis in length. EANs must be 13 digits in length. */
			gtin?: string | null;
			/** A seller-specified, alphanumeric string uniquely identifying the product name. Example: 'Sterling Silver Blue Diamond Heart Pendant with 18in Chain' */
			productName?: string | null;
			/** Walmart assigned an item shelf name */
			shelf?: string | null;
			/** A seller-specified, alphanumeric string uniquely identifying the Product Type. Example: 'Diamond' */
			productType?: string | null;
			/** Specifies item purchase price information, including currency and amount. */
			price?: {
				/** The currency type. Example: USD for US Dollars */
				currency?: string | null;
				/** The numerical amount of the price. Example: 9.99 */
				amount?: number | string | null;
			} | null;
			/** The status of an item when the item is in the submission process. The status can be one of the following: PUBLISHED, READY_TO_PUBLISH, IN_PROGRESS, UNPUBLISHED, STAGE, or SYSTEM_PROBLEM. */
			publishedStatus?: string | null;
			/** Bag of additional attributes */
			additionalAttributes?: {
				nameValueAttribute?: Array<{
					name?: string | null;
					type?: string | null;
					isVariant?: boolean | null;
					variantResourceType?: string | null;
					value?: Array<{
						value?: string | null;
						group?: string | null;
						source?: string | null;
						rank?: number | string | null;
						isVariant?: boolean | null;
					}> | null;
				}> | null;
			} | null;
			/** It outlines the reason for an item when unpublished ,that is, when 'publishedStatus' is set to 'UNPUBLISHED'. */
			unpublishedReasons?: {
				reason?: Array<string> | null;
			} | null;
			/** The lifecycle status of an item describes where the item listing is in the overall lifecycle. Examples of allowed values are ACTIVE , ARCHIVED, RETIRED. */
			lifecycleStatus?: string | null;
			/** ID of the variant group this item belongs to. Omitted for non-variant items. */
			variantGroupId?: string | null;
			/** Variant group details. Present only for variant items. */
			variantGroupInfo?: WalmartGetanitemVariantGroupInfo | null;
			/** This will be included by default irrespective of the query parameter set for show duplicate's info or not */
			isDuplicate?: boolean | null;
			/** Indicates if the item is a customer favorite. Included only if `includeCustomerFavoriteStatus` is set to true. */
			isCustomerFavorite?: boolean | null;
			/** Duplicate item details */
			duplicateItemdetails?: {
				/** Current Status of the item */
				status?: string | null;
				/** Date when an action was taken on the item */
				lastUpdatedDate?: string | null;
				/** Date when the item was identified duplicate */
				identifiedDate?: string | null;
				/** Duplicate item found for the given item */
				destinationItem?: {
					/** The marketplace name. Example: Walmart_US */
					mart?: string | null;
					/** The Walmart Product ID assigned by Walmart to the item when listed on Walmart.com */
					wpid?: string | null;
					/** The GTIN-compatible Product ID (i.e. UPC or EAN). UPCs must be 12 or 14 digitis in length. EANs must be 13 digits in length. */
					gtin?: string | null;
					/** The 12-digit bar code used extensively for retail packaging in the United States */
					upc?: string | null;
					/** The Item ID assigned by Walmart */
					itemId?: string | null;
					/** A seller-specified, alphanumeric string uniquely identifying the product name. Example: 'Sterling Silver Blue Diamond Heart Pendant with 18in Chain' */
					productName?: string | null;
					/** A seller-specified, alphanumeric string uniquely identifying the Product Type. Example: 'Diamond' */
					productType?: string | null;
					/** List all product attributes of the destination item */
					additionalAttributes?: Array<string> | null;
				} | null;
			} | null;
		} | null;
	};
	'items.getAssociations': {
		items?: Array<{
			/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
			sku?: string | null;
			/** Item Associations like shippingTemplate, shipNode. */
			associations?: Array<{
				/** Information about Shipping Template */
				shippingTemplate?: {
					/** Shipping Template Name */
					name?: string | null;
					/** Shipping Template Type */
					type?: string | null;
					/** Shipping Template ID */
					id?: string | null;
				} | null;
				/** Name of the fulfillment center. */
				shipNodeName?: string | null;
				/** The fulfillment center or ship node Id which uniquely identifies each facility and is autogenerated during the creation of fulfillment center. Every time a facility is added, a new ship node id is generated. */
				shipNode?: string | null;
			}> | null;
			errors?: Array<{
				code?: string | null;
				field?: string | null;
				description?: string | null;
				info?: string | null;
				severity?: string | null;
				category?: string | null;
				causes?: Array<{
					code?: string | null;
					field?: string | null;
					type?: string | null;
					description?: string | null;
				}> | null;
				errorIdentifiers?: Record<
					string,
					Record<string, WalmartJsonValue>
				> | null;
			}> | null;
		}> | null;
	};
	'items.getGtinExemption': {
		/** Total number of exemptions. */
		totalExemptions?: number | string | null;
		/** List of GTIN exemption records. */
		gtinExemptions?: Array<{
			/** The product category for which the GTIN exemption is requested. */
			category?: string | null;
			/** The product type within the category for which the GTIN exemption is requested. */
			productType?: string | null;
			/** Brand name. Brand name -- indicates a legacy category-level exemption, now transitioned to a product type–based model. */
			brand?: string | null;
			/** GTIN exemption status. */
			exemptionStatus?: string | null;
			/** Reason for the denied GTIN exemption. */
			statusReason?: string | null;
			/** Unique identifier for the exemption submission. */
			submissionId?: string | null;
			/** Submission time in epoch milliseconds. */
			submissionTime?: number | string | null;
		}> | null;
		/** Base64 (url-safe) cursor for pagination. */
		nextCursor?: string | null;
	};
	'items.getSpec':
		| {
				/** Specifies the URI and version of the JSON schema standard being used. */
				$schema?: string | null;
				/** Specifies the type of the data structure, such as object, array, string, number, etc. It indicates what kind of data is expected. */
				type?: string | null;
				/** Lists the properties that an object can have. */
				properties?: Record<string, WalmartJsonValue> | null;
				/** Provides a human-readable title for the schema or a specific property. Example: Product Specification */
				title?: string | null;
				/** Lists the properties that are mandatory in a valid object. Example: feedType */
				required?: Array<string> | null;
				/** Specifies whether an object can have properties that are not defined in the properties section. If set to false, no additional properties are allowed. */
				additionalProperties?: boolean | null;
		  }
		| {
				schema?: {
					/** Specifies the URI and version of the JSON schema standard being used. */
					$schema?: string | null;
					/** Specifies the type of the data structure, such as object, array, string, number, etc. It indicates what kind of data is expected. */
					type?: string | null;
					properties?: Record<string, Record<string, WalmartJsonValue>> | null;
					/** Specifies the type of the data structure, such as object, array, string, number, etc. It indicates what kind of data is expected. */
					title?: string | null;
					/** Lists the properties that are mandatory in a valid object. */
					required?: Array<string> | null;
					/** Specifies whether an object can have properties that are not defined in the properties section. If set to false, no additional properties are allowed. */
					additionalProperties?: boolean | null;
				} | null;
				/** An array containing error messages related to the request. */
				errors?: Array<string> | null;
		  };
	'items.getTaxonomy': {
		itemTaxonomy?:
			| (
					| {
							/** The name of the Product Category. */
							category?: string | null;
							/** The description of the Category. */
							description?: string | null;
							/** List of Product Type Groups in a Category. */
							productTypeGroup?: Array<{
								/** The name of the specific Product Type Group. */
								productTypeGroupName?: string | null;
								/** The description of the Product Type Group. */
								description?: string | null;
								/** List of Product Types in a Product Type Group. */
								productType?: Array<{
									/** The name of the specific Product Type. */
									productTypeName?: string | null;
									/** The description of the Product Type. */
									description?: string | null;
								}> | null;
								/** List of departments in a Product Type Group. */
								department?: Array<{
									/** The name of the department. */
									departmentName?: string | null;
									/** Specifies the number assigned to the department. */
									departmentNumber?: string | null;
								}> | null;
							}> | null;
					  }
					| Array<{
							/** The name of the Product Category. */
							category?: string | null;
							/** The description of the Category. */
							description?: string | null;
							/** List of Product Type Groups in a Category. */
							productTypeGroup?: Array<{
								/** The name of the specific Product Type Group. */
								productTypeGroupName?: string | null;
								/** The description of the Product Type Group. */
								description?: string | null;
								/** List of Product Types in a Product Type Group. */
								productType?: Array<{
									/** The name of the specific Product Type. */
									productTypeName?: string | null;
									/** The description of the Product Type. */
									description?: string | null;
								}> | null;
								/** List of departments in a Product Type Group. */
								department?: Array<{
									/** The name of the department. */
									departmentName?: string | null;
									/** Specifies the number assigned to the department. */
									departmentNumber?: string | null;
								}> | null;
							}> | null;
					  }>
			  )
			| null;
		/** The value SUCCESS is returned when the hierarchy data is retrieved successfully. */
		status?: string | null;
		payload?: Array<{
			/** The name of the main item category. */
			category?: string | null;
			/** A list of subcategories within the main category. */
			subcategory?: Array<{
				/** The name of the subcategory. */
				subCategoryName?: string | null;
				/** The unique identifier for the subcategory. */
				subCategoryId?: string | null;
			}> | null;
		}> | null;
	};
	'items.list': {
		/** Items included in the response list */
		ItemResponse?: Array<{
			/** The marketplace name. Example: Walmart_US */
			mart?: string | null;
			/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
			sku?: string | null;
			/** The condition of the product. */
			condition?: string | null;
			/** The availability of the product. Possible values are In_stock, Out_of_stock and Preorder */
			availability?: string | null;
			/** The Walmart Product ID assigned by Walmart to the item when listed on Walmart.com */
			wpid?: string | null;
			/** The 12-digit bar code used extensively for retail packaging in the United States */
			upc?: string | null;
			/** The GTIN-compatible Product ID (i.e. UPC or EAN). UPCs must be 12 or 14 digitis in length. EANs must be 13 digits in length. */
			gtin?: string | null;
			/** A seller-specified, alphanumeric string uniquely identifying the product name. Example: 'Sterling Silver Blue Diamond Heart Pendant with 18in Chain' */
			productName?: string | null;
			/** Walmart assigned an item shelf name */
			shelf?: string | null;
			/** A seller-specified, alphanumeric string uniquely identifying the Product Type. Example: 'Diamond' */
			productType?: string | null;
			/** Specifies item purchase price information, including currency and amount. */
			price?: {
				/** The currency type. Example: USD for US Dollars */
				currency?: string | null;
				/** The numerical amount of the price. Example: 9.99 */
				amount?: number | string | null;
			} | null;
			/** The status of an item when the item is in the submission process. The status can be one of the following: PUBLISHED, READY_TO_PUBLISH, IN_PROGRESS, UNPUBLISHED, STAGE, or SYSTEM_PROBLEM. */
			publishedStatus?: string | null;
			/** Bag of additional attributes */
			additionalAttributes?: {
				nameValueAttribute?: Array<{
					name?: string | null;
					type?: string | null;
					isVariant?: boolean | null;
					variantResourceType?: string | null;
					value?: Array<{
						value?: string | null;
						group?: string | null;
						source?: string | null;
						rank?: number | string | null;
						isVariant?: boolean | null;
					}> | null;
				}> | null;
			} | null;
			/** It outlines the reason for an item when unpublished ,that is, when 'publishedStatus' is set to 'UNPUBLISHED'. */
			unpublishedReasons?: {
				reason?: Array<string> | null;
			} | null;
			/** The lifecycle status of an item describes where the item listing is in the overall lifecycle. Examples of allowed values are ACTIVE , ARCHIVED, RETIRED. */
			lifecycleStatus?: string | null;
			/** ID of the variant group this item belongs to. Omitted for non-variant items. */
			variantGroupId?: string | null;
			/** Variant group details. Present only for variant items. */
			variantGroupInfo?: WalmartGetallitemsVariantGroupInfo | null;
			/** Indicates if the item is a customer favorite. Included only if `includeCustomerFavoriteStatus` is set to true. */
			isCustomerFavorite?: boolean | null;
			/** This will be included by default irrespective of the query parameter set for show duplicate info or not */
			isDuplicate?: boolean | null;
			/** This will include below attributes */
			duplicateItemInfo?: {
				/** Current Status of the item */
				status?: string | null;
				/** Date when an action was taken on the item */
				lastUpdatedDate?: string | null;
				/** Date when the item was identified duplicate */
				identifiedDate?: string | null;
				/** Duplicate item found for the given item */
				destinationItem?: {
					/** The marketplace name. Example: Walmart_US */
					mart?: string | null;
					/** The Walmart Product ID assigned by Walmart to the item when listed on Walmart.com */
					wpid?: string | null;
					/** The GTIN-compatible Product ID (i.e. UPC or EAN). UPCs must be 12 or 14 digitis in length. EANs must be 13 digits in length. */
					gtin?: string | null;
					/** The 12-digit bar code used extensively for retail packaging in the United States */
					upc?: string | null;
					/** The Item ID assigned by Walmart */
					itemId?: string | null;
					/** A seller-specified, alphanumeric string uniquely identifying the product name. Example: 'Sterling Silver Blue Diamond Heart Pendant with 18in Chain' */
					productName?: string | null;
					/** A seller-specified, alphanumeric string uniquely identifying the Product Type. Example: 'Diamond' */
					productType?: string | null;
				} | null;
			} | null;
			/** A list of bundle offers associated with this item. Returned when the `bundleType` query parameter is specified. Each entry represents an offer of a specific bundle type (for example, a virtual pack with two or more units of the same item). The `bundleType` field indicates the bundle type for the… */
			bundles?: Array<{
				/** Bundle type for the offer. Allowed values: VIRTUALPACK. */
				bundleType?: string | null;
				/** The display name of the virtual pack offer. */
				productName?: string | null;
				/** The publish status of the virtual pack offer on Walmart.com. Example values: PUBLISHED, UNPUBLISHED. */
				offerPublishStatus?: string | null;
				/** The Walmart-assigned item ID for this bundle offer. */
				itemId?: string | null;
				/** The SKU for this bundle offer. For virtual pack bundles, the SKU is system-generated by Walmart and matches its item ID. */
				sku?: string | null;
				/** Main image URL for the bundle offer. */
				mainImageUrl?: string | null;
				/** The bundle price. */
				price?: {
					/** Currency code for the bundle price. Example: USD. */
					currency?: string | null;
					/** The bundle price amount. */
					amount?: number | string | null;
				} | null;
				/** The number of units included in the virtual pack. Allowed values: 2 to 6. */
				quantity?: number | string | null;
				/** The date and time when the virtual pack offer becomes active on the site. */
				siteStartDate?: string | null;
				/** The date and time when the virtual pack offer expires on the site. */
				siteEndDate?: string | null;
			}> | null;
		}> | null;
		/** Bag of additional attributes */
		additionalAttributes?: {
			nameValueAttribute?: Array<{
				name?: string | null;
				type?: string | null;
				isVariant?: boolean | null;
				variantResourceType?: string | null;
				value?: Array<{
					value?: string | null;
					group?: string | null;
					source?: string | null;
					rank?: number | string | null;
					isVariant?: boolean | null;
				}> | null;
			}> | null;
		} | null;
		/** Total items for the query */
		totalItems?: number | string | null;
		/** Used for pagination to fetch the next set of items */
		nextCursor?: string | null;
	};
	'items.retire': {
		/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
		sku?: string | null;
		/** Message confirming the deletion or retirement of an item from the Walmart Catalog */
		message?: string | null;
	};
	'items.searchCatalog': {
		/** Response Status */
		status?: string | null;
		/** Items included in the response list */
		payload?: Array<{
			/** The marketplace name. Example: Walmart_US */
			mart?: string | null;
			/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
			sku?: string | null;
			/** The condition of the item. */
			condition?: string | null;
			/** The Walmart Product ID assigned by Walmart to the item when listed on Walmart.com */
			wpid?: string | null;
			/** The 12-digit bar code used extensively for retail packaging in the United States */
			upc?: string | null;
			/** International Standard Book Number */
			isbn?: string | null;
			/** Product ID, EANs must be 13 digits in length. */
			ean?: string | null;
			/** The GTIN-compatible Product ID (i.e. UPC or EAN). UPCs must be 12 or 14 digitis in length. EANs must be 13 digits in length. */
			gtin?: string | null;
			/** A unique Id which identifies the item. */
			itemId?: string | null;
			/** A seller-specified, alphanumeric string uniquely identifying the product name. Example: 'Sterling Silver Blue Diamond Heart Pendant with 18in Chain' */
			productName?: string | null;
			/** Walmart assigned an item shelf name */
			shelf?: string | null;
			/** A seller-specified, alphanumeric string uniquely identifying the Product Type. Example: 'Diamond' */
			productType?: string | null;
			/** Specifies item purchase price information, including currency and amount. */
			price?: {
				/** The currency type. Example: USD for US Dollars */
				unit?: string | null;
				/** The numerical amount of the price. Example: 9.99 */
				amount?: number | string | null;
			} | null;
			/** Brand of Item. */
			brand?: string | null;
			/** The reviewed times for Items. */
			num_reviews?: string | null;
			/** Customer rating. */
			customerRating?: string | null;
			/** manufacturer of Item. */
			manufacturer?: string | null;
			/** Fulfillment information. */
			fulfillmentType?: string | null;
			/** The status of an item when the item is in the submission process. The status can be one of the following: PUBLISHED, READY_TO_PUBLISH, IN_PROGRESS, UNPUBLISHED, STAGE, or SYSTEM_PROBLEM. */
			publishedStatus?: {
				/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
				status?: string | null;
				/** The Walmart Product ID assigned by Walmart to the item when listed on Walmart.com */
				reasons?: Array<string> | null;
			} | null;
			/** It indicates whether the product is in stock or not. */
			inventoryStatus?: string | null;
			/** The lifecycle status of an item describes where the item listing is in the overall lifecycle. Examples of allowed values are ACTIVE , ARCHIVED, RETIRED. */
			lifecycleStatus?: string | null;
			shop_ref?: string | null;
			shop_product_id?: string | null;
			shop_variant_id?: string | null;
			/** Variant Id if the item is of type Variant */
			variantGroupId?: string | null;
			/** Additional variant group information if the item is of type Variant */
			variantGroupInfo?: {
				/** Returns true if the item is a primary variant */
				isPrimary?: boolean | null;
				/** The list of variant attributes used to create the variant item. Walmart's spec types it as one object; the live API returns an array of { name, value }, so both are accepted. */
				groupingAttributes?:
					| (
							| Array<{
									/** Returns true if the item is a primary variant */
									name?: string | null;
									/** The list of variant attributes used to create the variant item */
									value?: string | null;
							  }>
							| {
									/** Returns true if the item is a primary variant */
									name?: string | null;
									/** The list of variant attributes used to create the variant item */
									value?: string | null;
							  }
					  )
					| null;
				primary?: boolean | null;
			} | null;
		}> | null;
		/** Total items for the query */
		totalItems?: number | string | null;
		/** Number of items shown in this page */
		limit?: number | string | null;
		/** Used for pagination to fetch the next set of items */
		nextCursor?: string | null;
		statuss?: string | null;
	};
	'items.searchWalmart':
		| {
				/** Array of matching items. */
				items?: Array<{
					/** Specifies the item identifier generated by Walmart. */
					itemId?: string | null;
					/** Specifies the condition of the item. */
					condition?: string | null;
					/** Specifies whether or not this item is available by other sellers in the Marketplace. */
					isMarketPlaceItem?: boolean | null;
					/** Provides images associated with the item product listing. */
					images?: Array<{
						/** Image URL for the product listing. */
						url?: string | null;
					}> | null;
					/** Average customer star rating. */
					customerRating?: string | null;
					/** Specifies item purchase price information, including currency and amount. */
					price?: {
						/** Item price amount. */
						amount?: string | null;
						/** Currency code for the item price. For example, USD. */
						currency?: string | null;
					} | null;
					/** Specifies the catalog item description. */
					description?: string | null;
					/** Provides the seller-specified alphanumeric string that uniquely identifies the product name. Example: 'Sterling Silver Blue Diamond Heart Pendant with 18in Chain'. */
					title?: string | null;
					/** Specifies the item brand. */
					brand?: string | null;
					/** Provides the seller-specified alphanumeric string that uniquely identifies the Product Type. Example: 'Diamond'. */
					productType?: string | null;
					/** Extended item properties. */
					properties?: {
						/** Number of variant items available for this listing. */
						variantItemsNum?: string | null;
						/** Total number of customer reviews for this item. */
						numReviews?: string | null;
						/** Product categories associated with this item. */
						categories?: Array<string> | null;
						/** Variant information for configurable products. */
						variants?: {
							/** Variant attribute definitions. */
							variantMeta?: Array<{
								/** Variant attribute name (e.g., "book_format", "actual_color"). */
								name?: string | null;
							}> | null;
							/** Individual variant options. */
							variantData?: Array<{
								/** Product image URL for this variant. */
								productImageUrl?: string | null;
								/** Walmart item ID for this variant. */
								itemId?: string | null;
								/** Variant availability flag. Allowed values: Y, N. */
								isAvailable?: string | null;
								/** Product title for this variant. */
								title?: string | null;
								/** Attribute name-value pairs for this variant. */
								variantValues?: Array<{
									/** Variant attribute name (e.g., "book_format", "dubbed_languages"). */
									name?: string | null;
									/** Variant attribute value (e.g., "Paperback", "English"). */
									value?: string | null;
								}> | null;
							}> | null;
						} | null;
						/** Whether the item is eligible for next-day delivery. */
						nextDayEligible?: boolean | null;
					} | null;
				}> | null;
				/** Suggested related search queries. Empty array when none available. */
				relatedQueries?: Array<{
					/** Suggested search query text. */
					suggested?: string | null;
					/** URL for the suggested search. */
					suggestedUrl?: string | null;
				}> | null;
		  }
		| {
				/** Array containing a single item with spec metadata and payload. */
				items?: Array<{
					/** Feed/spec type. `MP_ITEM` for Full Item Spec, `MP_ITEM_MATCH` for Item setup by match. */
					feedType?: string | null;
					/** Spec version from the feed header. */
					version?: string | null;
					/** Product type/category from the spec. Only present for `MP_ITEM`. Omitted for `MP_ITEM_MATCH`. */
					productType?: string | null;
					/** The spec-format item data payload structured as a feed submission. Contains `MPItemFeedHeader` metadata and `MPItem` array with item data. */
					itemSpecPayload?: {
						/** Feed header metadata. Fields present depend on spec type. */
						MPItemFeedHeader?: {
							/** Spec version. */
							version?: string | null;
							/** Locale for the spec payload. */
							locale?: string | null;
							/** Business unit. Present for MP_ITEM. */
							businessUnit?: string | null;
							/** Selling channel. Present for MP_ITEM_MATCH. */
							sellingChannel?: string | null;
							/** Feed subset. Present for MP_ITEM_MATCH. */
							subset?: string | null;
						} | null;
						/** Array of spec items (typically 1). Structure varies by feed type: MP_ITEM contains `Orderable` + `Visible` sections, MP_ITEM_MATCH contains `Item` section. */
						MPItem?: Array<Record<string, WalmartJsonValue>> | null;
					} | null;
				}> | null;
		  };
	'lagTime.get': {
		/** A seller-provided Product ID. Response will have decoded value. */
		sku?: string | null;
		/** The number of days between when the item is ordered and when it is shipped */
		fulfillmentLagTime?: number | string | null;
	};
	'lagTime.updateBulk': {
		/** A unique ID, returned from the Bulk Upload API, used for tracking the Feed File. */
		feedId?: string | null;
	};
	'multichannel.cancelOrder': {
		/** status */
		status?: string | null;
		/** header to support build and martId */
		header?: {
			/** Header attributes */
			headerAttributes?: {
				/** martId of the seller. Currently supported: '202' */
				martId?: string | null;
				/** buId of the seller. Currently supported: '0' */
				buId?: string | null;
			} | null;
		} | null;
		/** response payload */
		payload?: {
			/** Unique ID identifying each request */
			requestId?: string | null;
		} | null;
	};
	'multichannel.cancelReturn': {
		/** Header for the response */
		header?: {
			/** Header attributes for returns. */
			headerAttributes?: {
				/** Mart Id */
				martId?: string | null;
				/** Business Unit Id */
				buId?: string | null;
				/** Page count */
				pageCount?: number | string | null;
				/** Total count */
				totalCount?: number | string | null;
			} | null;
		} | null;
		/** Payload for the response */
		payload?: {
			/** A unique ID associated with the return order. */
			returnOrderId?: string | null;
		} | null;
		/** Status of the response */
		status?: string | null;
		/** Errors for the response */
		errors?: Array<{
			code?: string | null;
			field?: string | null;
			description?: string | null;
			info?: string | null;
			severity?: string | null;
			category?: string | null;
			causes?: Array<{
				code?: string | null;
				field?: string | null;
				type?: string | null;
				description?: string | null;
			}> | null;
		}> | null;
	};
	'multichannel.createChannel': {
		/** status */
		status?: string | null;
		errors?: Array<{
			/** The Walmart-specific error code. */
			code?: string | null;
			/** Request field associated with the error, when applicable. */
			field?: string | null;
			/** Human-readable description of the error. */
			description?: string | null;
			/** Additional information about the error */
			info?: string | null;
			/** Severity level of the error. */
			severity?: string | null;
			/** Category of the error */
			category?: string | null;
			causes?: Array<{
				/** Cause code */
				code?: string | null;
				/** Field causing the issue */
				field?: string | null;
				/** Type of cause */
				type?: string | null;
				/** Description of the cause */
				description?: string | null;
			}> | null;
		}> | null;
		payload?: Record<
			string,
			Array<{
				/** Order Channel ID */
				orderChannelId?: string | null;
				/** Box Catalog Type */
				boxCatalogType?: string | null;
				/** Shipping details */
				shipping?: string | null;
				/** Seller Return Address */
				returnAddress?: {
					/** First name */
					firstName?: string | null;
					/** Address line 1 */
					line1?: string | null;
					/** Address line 2 */
					line2?: string | null;
					/** Address line 3 */
					line3?: string | null;
					/** City */
					city?: string | null;
					/** State */
					state?: string | null;
					/** Country */
					country?: string | null;
					/** Zip code */
					zip?: string | null;
					/** Address type */
					addressType?: string | null;
				} | null;
				/** Active status */
				active?: string | null;
				/** Seller ID */
				sellerId?: string | null;
				/** Seller Name */
				sellerName?: string | null;
				/** Created Date */
				createdDate?: string | null;
				/** Modified Date */
				modifiedDate?: string | null;
				/** The name of the sales channel where the order was placed. */
				orderChannelName?: string | null;
				/** Partial Fulfillment status */
				partialFulfillment?: string | null;
				/** Market identifier and must be 202 for Walmart MCS US. */
				martId?: string | null;
				rapResponse?: Record<string, Record<string, WalmartJsonValue>> | null;
			}>
		> | null;
	};
	'multichannel.createOrder': {
		/** status */
		status?: string | null;
		/** Header to support build and martId. */
		header?: {
			/** Header attributes */
			headerAttributes?: {
				/** martId of the seller. Currently supported: '202'. */
				martId?: string | null;
				/** buId of the seller. Currently supported: '0'. */
				buId?: string | null;
			} | null;
		} | null;
		/** response payload */
		payload?: {
			/** Unique ID identifying each request */
			requestId?: string | null;
		} | null;
	};
	'multichannel.createReturn': {
		/** status */
		status?: string | null;
		/** header to support build and martId */
		header?: {
			/** Header attributes */
			headerAttributes?: {
				/** martId of the seller. Currently supported: '202' */
				martId?: string | null;
				/** buId of the seller. Currently supported: '0' */
				buId?: string | null;
			} | null;
		} | null;
		/** response payload */
		payload?: {
			/** Unique identifier for the return order. */
			returnOrderId?: string | null;
			/** Unique identifier for the return order in the seller's system. */
			sellerReturnOrderId?: string | null;
			/** Unique identifier for the sales order in the seller's system. */
			sellerOrderId?: string | null;
			/** Unique identifier for the order in the origin system. */
			originSystemOrderId?: string | null;
			/** Name of the channel that the return order belongs to. */
			channelName?: string | null;
			/** List of lines in the return order. */
			returnOrderLines?: Array<{
				/** Line number */
				lineNo?: string | null;
				/** Seller order id */
				sellerOrderId?: string | null;
				/** Reason for return */
				returnReason?: string | null;
				/** Reason description */
				returnReasonDesc?: string | null;
				/** Item detail */
				itemDetail?: {
					/** Unique alphanumeric code that identifies each item */
					sku?: string | null;
				} | null;
				/** Quantity for the line */
				qty?: {
					/** The unit of measure. */
					unitOfMeasure?: string | null;
					/** The measurement value. */
					measurementValue?: number | string | null;
				} | null;
				/** Line quantity information */
				lineQuantityInfo?: Array<{
					/** Status of the line */
					status?: string | null;
					/** Status code of the line */
					statusCode?: number | string | null;
					/** Description of the status */
					statusDescription?: string | null;
					/** Quantity for the line */
					statusQuantity?: {
						/** The unit of measure. */
						unitOfMeasure?: string | null;
						/** The measurement value. */
						measurementValue?: number | string | null;
					} | null;
				}> | null;
				/** Image URL */
				imageURL?: string | null;
				/** Fault category */
				faultCategory?: string | null;
				/** Inspection comments */
				inspectionComments?: string | null;
				/** Disposition code */
				dispositionCode?: {
					/** Time when the dispute was created. */
					disputeCreationTime?: string | null;
					/** Description of the dispute. */
					disputeDescription?: string | null;
					/** Reason Code of the dispute. */
					disputeReasonCode?: string | null;
					/** Current status of the dispute. */
					currentDisputeStatus?: string | null;
					/** Universal Product Code (UPC) of the item. */
					upc?: string | null;
				} | null;
				/** Current tracking statuses */
				currentTrackingStatuses?: Array<{
					/** Status of tracking */
					trackingStatus?: string | null;
					/** Quantity for the line */
					quantity?: {
						/** The unit of measure. */
						unitOfMeasure?: string | null;
						/** The measurement value. */
						measurementValue?: number | string | null;
					} | null;
					/** Current tracking status time */
					currentTrackingStatusTime?: string | null;
				}> | null;
			}> | null;
			/** List of return order line groups. */
			returnLineGroups?: Array<{
				/** The group no. */
				groupNo?: string | null;
				/** The return order group lines. */
				returnOrderGroupLines?: Array<{
					/** Unique identifier for the line */
					lineNo?: string | null;
					/** Quantity for the line */
					qty?: {
						/** The unit of measure. */
						unitOfMeasure?: string | null;
						/** The measurement value. */
						measurementValue?: number | string | null;
					} | null;
				}> | null;
				/** The label image url. */
				labelImageUrl?: string | null;
				/** The carrier info. */
				carrierInfo?: {
					/** The name of the carrier. */
					carrierName?: string | null;
					/** The tracking number. */
					trackingNo?: string | null;
					/** The URL for tracking. */
					trackingUrl?: string | null;
				} | null;
				/** The ship to address. */
				shipFrom?: {
					address?: {
						addressLine1?: string | null;
						addressLine2?: string | null;
						city?: string | null;
						stateCode?: string | null;
						countryCode?: string | null;
						postalCode?: string | null;
						phone?: string | null;
					} | null;
					/** Customer name details */
					name?: {
						completeName?: string | null;
						firstName?: string | null;
						lastName?: string | null;
					} | null;
					/** Phone of the shipment */
					phone?: string | null;
					/** Email of the shipment */
					email?: string | null;
				} | null;
				/** The ship to address. */
				shipTo?: {
					address?: {
						addressLine1?: string | null;
						addressLine2?: string | null;
						city?: string | null;
						stateCode?: string | null;
						countryCode?: string | null;
						postalCode?: string | null;
						phone?: string | null;
					} | null;
					/** Customer name details */
					name?: {
						completeName?: string | null;
						firstName?: string | null;
						lastName?: string | null;
					} | null;
					/** Phone of the shipment */
					phone?: string | null;
					/** Email of the shipment */
					email?: string | null;
				} | null;
			}> | null;
		} | null;
		/** errors for the response */
		errors?: Array<{
			code?: string | null;
			field?: string | null;
			description?: string | null;
			info?: string | null;
			severity?: string | null;
			category?: string | null;
			causes?: Array<{
				code?: string | null;
				field?: string | null;
				type?: string | null;
				description?: string | null;
			}> | null;
		}> | null;
	};
	'multichannel.getOrderStatus': {
		/** status */
		status?: string | null;
		/** Meta data of the response */
		header?: {
			/** Header attributes */
			headerAttributes?: {
				/** martId passed in header */
				martId?: string | null;
				/** buId passed in header */
				buId?: string | null;
				/** page count of the orders available with given filters */
				pageCount?: number | string | null;
				/** total count of orders available with given filters */
				totalCount?: number | string | null;
			} | null;
		} | null;
		/** Order details */
		payload?: Array<{
			/** orderChannelId of the order */
			orderChannelId?: string | null;
			/** sellerOrderId of the order */
			sellerOrderId?: string | null;
			/** order type of the order */
			orderType?: string | null;
			/** status of the order */
			status?: string | null;
			/** createDate of the order */
			orderDate?: string | null;
			/** The pre-shipment tracking number generated for the order. */
			preShipmentTrackingNumber?: string | null;
			/** The URL used to track the order using its pre-shipment tracking number. */
			wtrnTrackingURL?: string | null;
			/** buyerInfo of the order */
			buyerInfo?: {
				/** Primary contact of the order */
				primaryContact?: {
					/** Name of the Customer */
					name?: {
						/** Customer first name */
						firstName?: string | null;
						/** Customer last name */
						lastName?: string | null;
					} | null;
				} | null;
			} | null;
			/** createDate of the order */
			shipments?: Array<{
				/** Shipment status */
				status?: string | null;
				/** Shipment status description */
				statusDescription?: string | null;
				/** Shipment purchase Order Id */
				purchaseOrderId?: string | null;
				/** Shipment scac */
				scac?: string | null;
				/** Shipment tracking number */
				trackingNo?: string | null;
				/** Shipment tracking URL */
				externalTrackingURL?: string | null;
				/** The carrier-provided URL used to track the shipment. */
				carrierTrackingURL?: string | null;
				/** The identifier assigned to the shipment. */
				shipmentNo?: string | null;
				/** Actual shipment date */
				actualShipmentDate?: string | null;
				/** Shipment packageASN number */
				packageASN?: string | null;
				/** Shipment carrier description */
				carrierDescription?: string | null;
				/** Shipment carrier service code */
				carrierServiceCode?: string | null;
				/** Shipment package Id */
				packageId?: string | null;
				/** Shipment lastModified date */
				lastModified?: string | null;
				/** Shipment line details */
				shipmentLines?: Array<{
					/** Shipment line number */
					shipmentLineNo?: string | null;
					/** Shipment fulfiller LineId */
					fulfillerLineId?: string | null;
					/** Quantity of the order */
					quantity?: {
						/** The unit of measure in the item's weight (e.g., 'EACH' or 'EA') */
						unitOfMeasure?: string | null;
						/** The quantity of the unit of measure for the item */
						measurementValue?: number | string | null;
					} | null;
				}> | null;
				/** Shipment dates */
				shipmentDates?: Array<{
					/** Actual delivery date of the order */
					actualDate?: string | null;
					/** Order dateTypeId */
					dateTypeId?: string | null;
					/** Expected delivery date of the order */
					expectedDate?: string | null;
				}> | null;
			}> | null;
			/** order lines details */
			orderLines?: Array<{
				/** fulfillmentType of the order */
				fulfillmentType?: string | null;
				/** Last modified date of the order lines */
				lastModified?: string | null;
				/** Shipping method of the order lines */
				shippingMethod?: string | null;
				/** Shipping tier of the order lines */
				shippingTier?: string | null;
				/** Order line quantity information */
				orderLineQuantityInfo?: Array<{
					/** status of the order line quantity */
					status?: string | null;
					/** status description of the order line quantity */
					statusDescription?: string | null;
					/** Quantity of the order */
					statusQuantity?: {
						/** The unit of measure in the item's weight (e.g., 'EACH' or 'EA') */
						unitOfMeasure?: string | null;
						/** The quantity of the unit of measure for the item */
						measurementValue?: number | string | null;
					} | null;
				}> | null;
				/** Product details within order */
				orderProduct?: {
					/** Product name of the order */
					productName?: string | null;
				} | null;
				/** Quantity of the order */
				orderedQty?: {
					/** The unit of measure in the item's weight (e.g., 'EACH' or 'EA') */
					unitOfMeasure?: string | null;
					/** The quantity of the unit of measure for the item */
					measurementValue?: number | string | null;
				} | null;
				/** Customer shipping address */
				customerShipToAddress?: {
					address?: {
						addressLine1?: string | null;
						addressLine2?: string | null;
						city?: string | null;
						stateCode?: string | null;
						countryCode?: string | null;
						postalCode?: string | null;
						phone?: string | null;
					} | null;
					/** Customer name details */
					name?: {
						completeName?: string | null;
						firstName?: string | null;
						lastName?: string | null;
					} | null;
				} | null;
			}> | null;
		}> | null;
	};
	'multichannel.getPromiseOptions': {
		/** Response status. */
		status?: string | null;
		/** header to support build and martId */
		header?: {
			/** Header attributes */
			headerAttributes?: {
				/** martId of the seller. Currently supported: '202' */
				martId?: string | null;
				/** buId of the seller. Currently supported: '0' */
				buId?: string | null;
			} | null;
		} | null;
		/** Response payload. */
		payload?: {
			/** Offer details indicating available quantity vs required quantify for offer */
			offers?: Array<{
				/** Available Quantity Information of an item. */
				availableQuantity?: {
					/** Quantity of each item. */
					measurementValue?: number | string | null;
					/** Unit of quantity. Currently supported type : 'EA' */
					unitOfMeasure?: string | null;
				} | null;
				/** Requested Quantity Information of an item. */
				requestedQuantity?: {
					/** Quantity of each item. */
					measurementValue?: number | string | null;
					/** Unit of quantity. Currently supported type : 'EA' */
					unitOfMeasure?: string | null;
				} | null;
				/** The identifier (UUID) for each line assigned by seller systems. */
				lineId?: string | null;
				/** Sales unit type. Currently supported type : 'EACH' */
				salesUnit?: string | null;
				/** The identifier of the item in seller system (vendor sku). */
				sku?: string | null;
			}> | null;
			/** Customer order destination details. */
			destinations?: Array<{
				/** Address details. */
				address?: {
					/** City where the address is located in. */
					city?: string | null;
					/** The address type. For example: 'RESIDENTIAL' */
					addressType?: string | null;
					/** ZIP or postal code where the address is located in. */
					postalCode?: string | null;
					/** First line of the address. */
					addressLineOne?: string | null;
					/** Second line of the address. */
					addressLineTwo?: string | null;
					/** Country code where the address is located in. */
					countryCode?: string | null;
					/** State (two letter) code where the address is located in. */
					stateCode?: string | null;
					/** PO box detail. */
					isPOBox?: boolean | null;
				} | null;
				/** Fulfillment Type of an order. Currently supported type : 'DELIVERY' */
				fulfillmentType?: string | null;
			}> | null;
			/** Fulfillment plans details. */
			fulfillmentPlans?: Array<{
				/** Fulfillment module details. */
				fulfillmentModules?: Array<{
					/** Fulfillment module name. For example : 'UNSCHEDULED_DELIVERY and ERROR' */
					name?: string | null;
					/** Fulfillment Group details. */
					fulfillmentGroups?: Array<{
						/** Fulfillment options details. */
						fulfillmentOptions?: Array<{
							/** Fulfillment mode detail. For example : 'UNSCHEDULED' */
							fulfillmentMode?: string | null;
							/** Fulfillment access type. For example : 'DELIVERY_ADDRESS' */
							accessType?: string | null;
							/** Fulfillment details. */
							fulfillments?: Array<{
								/** The identifier to identify fulfillment. */
								fulfillmentId?: string | null;
								/** Line item attribute details. */
								lineItemAttributesList?: Array<{
									/** Requested Quantity Information of an item. */
									availableQuantity?: {
										/** Quantity of each item. */
										measurementValue?: number | string | null;
										/** Unit of quantity. Currently supported type : 'EA' */
										unitOfMeasure?: string | null;
									} | null;
									/** Fulfillment channel details. For example : 'WFS_FULFILLED' */
									fulfillmentChannel?: Array<string> | null;
									/** The identifier to identify each line, assigned by seller systems. */
									lineId?: string | null;
								}> | null;
								/** Fulfillment service level agreement details. */
								sla?: {
									/** Service level agreement tier details.For example : 'TWO_DAY' */
									tier?: string | null;
									/** Ship method details. For example : 'Rush, Expedited, Value and Standard' */
									speed?: string | null;
								} | null;
								/** Fulfillment node type details. For example : 'FC' */
								nodeType?: string | null;
								/** Fulfillment access mode details. */
								accessMode?: {
									/** Fulfillment access mode type. For example : 'NATIONAL_CARRIER' */
									mode?: string | null;
								} | null;
								/** Fulfillment time details. */
								fulfillmentTime?: {
									/** Fulfillment date details. */
									date?: {
										/** Fulfillment minimum promise date detail. */
										minPromiseDate?: string | null;
										/** Fulfillment maximum promise date detail. */
										maxPromiseDate?: string | null;
									} | null;
								} | null;
								/** Error list details. */
								errors?: Array<{
									code?: string | null;
									field?: string | null;
									description?: string | null;
									info?: string | null;
									severity?: string | null;
									category?: string | null;
									causes?: Array<{
										code?: string | null;
										field?: string | null;
										type?: string | null;
										description?: string | null;
									}> | null;
								}> | null;
							}> | null;
							/** Fulfillment type detail. For example : 'DELIVERY' */
							fulfillmentType?: string | null;
						}> | null;
					}> | null;
				}> | null;
			}> | null;
			/** Estimated fee details for eligible items. Present only when the request contains at least one item with a valid `offerId` or `gtin`. Absent when the request has no `offerSelections` or when no eligible items are found. When status is SUCCESS, `itemDetails` contains per-item fee breakdowns and… */
			estimatedFees?: {
				/** Fee calculator result status. `SUCCESS` indicates that estimated fees were calculated for one or more eligible items. `FAIL` indicates that fee calculation failed and errors contains failure details. */
				status?: string | null;
				/** List of errors returned when fee calculation fails. */
				errors?: Array<{
					/** Error code that identifies the failure. */
					code?: string | null;
					/** Field associated with the error, when applicable. */
					field?: string | null;
					/** Human-readable description of the error. */
					description?: string | null;
					/** Additional information about the error, when available. */
					info?: string | null;
					/** Severity level of the error. */
					severity?: string | null;
					/** Category of the error. */
					category?: string | null;
					/** Additional causes associated with the error, when available. */
					causes?: Array<{
						/** Cause-specific error code. */
						code?: string | null;
						/** Field associated with the cause, when applicable. */
						field?: string | null;
						/** Type of cause. */
						type?: string | null;
						/** Human-readable description of the cause. */
						description?: string | null;
					}> | null;
				}> | null;
				/** Item-level estimated fee details returned when fee calculation succeeds. */
				itemDetails?: Array<{
					/** Offer identifier used to calculate estimated fees. */
					offerId?: string | null;
					/** GTIN used to calculate estimated fees for the item. */
					gtin?: string | null;
					/** List of estimated fee charges calculated for the item. */
					chargeDetails?: Array<{
						/** Type of estimated fee charge. */
						chargeType?: string | null;
						/** ISO 4217 currency code for the charge amount. */
						currency?: string | null;
						/** Estimated fee amount for the charge type, expressed in the specified currency. */
						netCharge?: number | string | null;
					}> | null;
				}> | null;
			} | null;
		} | null;
	};
	'multichannel.getReturnStatus': {
		/** Header for the response */
		header?: {
			/** Header attributes for returns. */
			headerAttributes?: {
				/** Mart Id */
				martId?: string | null;
				/** Business Unit Id */
				buId?: string | null;
				/** Page count */
				pageCount?: number | string | null;
				/** Total count */
				totalCount?: number | string | null;
			} | null;
		} | null;
		/** Order details */
		payload?: Array<{
			/** The return order ID. */
			returnOrderId?: string | null;
			/** The seller order ID. */
			sellerOrderId?: string | null;
			/** The return line dispute. */
			ReturnLineDispute?: {
				/** Time when the dispute was created. */
				disputeCreationTime?: string | null;
				/** Description of the dispute. */
				disputeDescription?: string | null;
				/** Reason Code of the dispute. */
				disputeReasonCode?: string | null;
				/** Current status of the dispute. */
				currentDisputeStatus?: string | null;
				/** Universal Product Code (UPC) of the item. */
				upc?: string | null;
			} | null;
			/** The return order lines. */
			returnOrderLines?: Array<{
				/** Line number. */
				lineNo?: string | null;
				/** Seller order ID. */
				sellerOrderId?: string | null;
				/** Reason for return. */
				returnReason?: string | null;
				/** Reason description. */
				returnReasonDesc?: string | null;
				/** Item detail */
				itemDetail?: {
					/** Unique alphanumeric code that identifies each item. */
					sku?: string | null;
				} | null;
				/** Quantity for the line. */
				qty?: {
					/** The unit of measure. */
					unitOfMeasure?: string | null;
					/** The measurement value. */
					measurementValue?: number | string | null;
				} | null;
				/** Line quantity information */
				lineQuantityInfo?: Array<{
					/** Status of the line */
					status?: string | null;
					/** Status code of the line */
					statusCode?: number | string | null;
					/** Description of the status */
					statusDescription?: string | null;
					/** Quantity for the line */
					statusQuantity?: {
						/** The unit of measure. */
						unitOfMeasure?: string | null;
						/** The measurement value. */
						measurementValue?: number | string | null;
					} | null;
				}> | null;
				/** Image URL */
				imageURL?: string | null;
				/** Fault category */
				faultCategory?: string | null;
				/** Inspection comments */
				inspectionComments?: string | null;
				/** Disposition code */
				dispositionCode?: string | null;
				/** Current tracking statuses */
				currentTrackingStatuses?: Array<{
					/** Status of tracking */
					trackingStatus?: string | null;
					/** Quantity for the line */
					quantity?: {
						/** The unit of measure. */
						unitOfMeasure?: string | null;
						/** The measurement value. */
						measurementValue?: number | string | null;
					} | null;
					/** Current tracking status time */
					currentTrackingStatusTime?: string | null;
				}> | null;
			}> | null;
			/** The return line groups. */
			returnLineGroups?: Array<{
				/** The group no. */
				groupNo?: string | null;
				/** The return order group lines. */
				returnOrderGroupLines?: Array<{
					/** Unique identifier for the line */
					lineNo?: string | null;
					/** Quantity for the line */
					qty?: {
						/** The unit of measure. */
						unitOfMeasure?: string | null;
						/** The measurement value. */
						measurementValue?: number | string | null;
					} | null;
				}> | null;
				/** The label image url. */
				labelImageUrl?: string | null;
				/** The carrier info. */
				carrierInfo?: {
					/** The name of the carrier. */
					carrierName?: string | null;
					/** The tracking number. */
					trackingNo?: string | null;
					/** The URL for tracking. */
					trackingUrl?: string | null;
				} | null;
				/** The ship to address. */
				shipFrom?: {
					address?: {
						addressLineOne?: string | null;
						addressLine2?: string | null;
						addressType?: string | null;
						city?: string | null;
						stateCode?: string | null;
						countryCode?: string | null;
						postalCode?: string | null;
						stateOrProvinceCode?: string | null;
						phone?: string | null;
					} | null;
					/** Customer name details */
					name?: {
						completeName?: string | null;
						firstName?: string | null;
						lastName?: string | null;
					} | null;
					/** Phone of the shipment */
					phone?: string | null;
					/** Email of the shipment */
					email?: string | null;
				} | null;
				/** The ship to address. */
				shipTo?: {
					address?: {
						addressLineOne?: string | null;
						addressLine2?: string | null;
						addressType?: string | null;
						city?: string | null;
						countryCode?: string | null;
						postalCode?: string | null;
						stateOrProvinceCode?: string | null;
						phone?: string | null;
					} | null;
					/** Customer name details */
					name?: {
						completeName?: string | null;
						firstName?: string | null;
						lastName?: string | null;
					} | null;
					/** Phone of the shipment */
					phone?: string | null;
					/** Email of the shipment */
					email?: string | null;
				} | null;
			}> | null;
		}> | null;
		/** Status of the response */
		status?: string | null;
		/** Errors for the response */
		errors?: Array<{
			code?: string | null;
			field?: string | null;
			description?: string | null;
			info?: string | null;
			severity?: string | null;
			category?: string | null;
			causes?: Array<{
				code?: string | null;
				field?: string | null;
				type?: string | null;
				description?: string | null;
			}> | null;
		}> | null;
	};
	'multichannel.listChannels': {
		/** status */
		status?: string | null;
		errors?: Array<{
			/** The Walmart-specific error code. */
			code?: string | null;
			/** Request field associated with the error, when applicable. */
			field?: string | null;
			/** Human-readable description of the error. */
			description?: string | null;
			/** Additional information about the error */
			info?: string | null;
			/** Severity level of the error. */
			severity?: string | null;
			/** Category of the error */
			category?: string | null;
			causes?: Array<{
				/** Cause code */
				code?: string | null;
				/** Field causing the issue */
				field?: string | null;
				/** Type of cause */
				type?: string | null;
				/** Description of the cause */
				description?: string | null;
			}> | null;
		}> | null;
		/** List of multichannel solutions (MCS) channels details. */
		payload?: Array<{
			/** The unique identifier that specifies the sales channel through which the order was placed. */
			orderChannelId?: string | null;
			/** Type of box selected from the catalog for packing the order. */
			boxCatalogType?: string | null;
			/** Includes carrier related information. */
			shipping?: string | null;
			/** Return address of the seller. */
			returnAddress?: {
				/** First name */
				firstName?: string | null;
				/** Address line 1 */
				line1?: string | null;
				/** Address line 2 */
				line2?: string | null;
				/** Address line 3 */
				line3?: string | null;
				/** City */
				city?: string | null;
				/** State */
				state?: string | null;
				/** Country */
				country?: string | null;
				/** Zip code */
				zip?: string | null;
				/** Address type */
				addressType?: string | null;
			} | null;
			/** Indicates whether the item or order is currently active. */
			active?: string | null;
			/** A unique identifier assigned to the seller within the Walmart Marketplace. */
			sellerId?: string | null;
			/** The display name or registered business name of the seller on Walmart Marketplace. */
			sellerName?: string | null;
			/** Indicates when the order was created in the system. */
			createdDate?: string | null;
			/** Indicates the most recent date and time when the order or record was updated. */
			modifiedDate?: string | null;
			/** The name of the sales channel where the order was placed. */
			orderChannelName?: string | null;
			/** Indicates whether the order has been partially fulfilled. */
			partialFulfillment?: string | null;
			/** Market identifier and must be 202 for Walmart MCS US. */
			martId?: string | null;
			rapResponse?: Record<string, Record<string, WalmartJsonValue>> | null;
		}> | null;
	};
	'multichannel.updateChannel': {
		/** Status */
		status?: string | null;
		errors?: Array<{
			/** The Walmart-specific error code. */
			code?: string | null;
			/** Request field associated with the error, when applicable. */
			field?: string | null;
			/** Human-readable description of the error. */
			description?: string | null;
			/** Additional information about the error */
			info?: string | null;
			/** Severity level of the error. */
			severity?: string | null;
			/** Category of the error */
			category?: string | null;
			causes?: Array<{
				/** Cause code */
				code?: string | null;
				/** Field causing the issue */
				field?: string | null;
				/** Type of cause */
				type?: string | null;
				/** Description of the cause */
				description?: string | null;
			}> | null;
		}> | null;
		payload?: Record<
			string,
			Array<{
				/** Order Channel ID */
				orderChannelId?: string | null;
				/** Box Catalog Type */
				boxCatalogType?: string | null;
				/** Shipping details */
				shipping?: string | null;
				/** Seller Return Address */
				returnAddress?: {
					/** First name */
					firstName?: string | null;
					/** Address line 1 */
					line1?: string | null;
					/** Address line 2 */
					line2?: string | null;
					/** Address line 3 */
					line3?: string | null;
					/** City */
					city?: string | null;
					/** State */
					state?: string | null;
					/** Country */
					country?: string | null;
					/** Zip code */
					zip?: string | null;
					/** Address type */
					addressType?: string | null;
				} | null;
				/** Active status */
				active?: string | null;
				/** Seller ID */
				sellerId?: string | null;
				/** Seller Name */
				sellerName?: string | null;
				/** Created Date */
				createdDate?: string | null;
				/** Modified Date */
				modifiedDate?: string | null;
				/** The name of the sales channel where the order was placed. */
				orderChannelName?: string | null;
				/** Partial Fulfillment status */
				partialFulfillment?: string | null;
				/** Market identifier and must be 202 for Walmart MCS US. */
				martId?: string | null;
				rapResponse?: Record<string, Record<string, WalmartJsonValue>> | null;
			}>
		> | null;
	};
	'orders.acknowledge': {
		/** Information about the purchase order */
		order?: {
			/** A unique ID associated with the seller's purchase order */
			purchaseOrderId?: string | null;
			/** A unique ID associated with the sales order for specified customer */
			customerOrderId?: string | null;
			/** The email address of the customer for the sales order */
			customerEmailId?: string | null;
			/** Specifies if the order is a regular order , replacement order or preorder. Possible values are `REGULAR` , `REPLACEMENT` or `PREORDER`. Provided in response only if query parameter `replacementInfo=true`. */
			orderType?: string | null;
			/** customer order ID of the original customer order on which the replacement is created. */
			originalCustomerOrderID?: string | null;
			/** The date the customer submitted the sales order, in Unix epoch format. */
			orderDate?: number | string | null;
			/** Unique ID associated with the specified buyer */
			buyerId?: string | null;
			/** Mart information */
			mart?: string | null;
			/** Indicates a guest customer */
			isGuest?: boolean | null;
			/** The shipping information provided by the customer to the seller */
			shippingInfo?: {
				/** The customer's phone number */
				phone?: string | null;
				/** The estimated time and date for the delivery of the item, in Unix epoch format. */
				estimatedDeliveryDate?: number | string | null;
				/** The estimated time and date when the item will be shipped, in Unix epoch format. */
				estimatedShipDate?: number | string | null;
				/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
				methodCode?: string | null;
				/** The shipping information provided by the customer to the seller */
				postalAddress?: {
					/** The person or place on the shipping address */
					name?: string | null;
					/** The first line of the shipping address */
					address1?: string | null;
					/** The second line of the shipping address */
					address2?: string | null;
					/** The city of the shipping address */
					city?: string | null;
					/** The state of the shipping address */
					state?: string | null;
					/** The zip code of the shipping address */
					postalCode?: string | null;
					/** The country of the shipping address */
					country?: string | null;
					/** The address type, example: `RESIDENTIAL` */
					addressType?: string | null;
				} | null;
				/** The carrier method name can be one of the following: `FEDEX_HOME_DELIVERY`, `FEDEX_EXPRESS`, `FEDEX_2DAY_EXPRESS`, `FEDEX_OVERNIGHT`, `FEDEX_GROUND_ECONOMY`, `UPS_GROUND`, `UPS_3DAY_SELECT`, `UPS_2DAY_AIR`, `UPS_NEXTDAY_AIR`, `UPS_SUREPOST`, `USPS_GROUND`, `USPS_PRIORITY_MAIL` or… */
				carrierMethodName?: string | null;
			} | null;
			/** A list of order lines in the order */
			orderLines?: {
				/** A list of order lines in the order */
				orderLine?: Array<{
					/** Identifier of the specific order line to be cancelled. */
					lineNumber?: string | null;
					/** The information for the item on the orderLine */
					item?: {
						/** The name of the product associated with the line item. Example: 'Kenmore CF1' or '2086883 Canister Secondary Filter Generic 2 Pack' */
						productName?: string | null;
						/** An arbitrary alphanumeric unique ID, assigned to each item in the item file */
						sku?: string | null;
						/** Information about the condition of the product. */
						condition?: string | null;
						/** Optional. Web URL for the image of the item. */
						imageUrl?: string | null;
						/** Optional. Weight information for the item. */
						weight?: {
							/** Numerical amount of weight parameter. */
							value?: string | null;
							/** Standard value of measurement of the item. Example: `Pounds` */
							unit?: string | null;
						} | null;
					} | null;
					/** Information relating to the charge for the orderLine */
					charges?: {
						/** Information relating to the charge for the orderLine */
						charge?: Array<{
							/** Type of charge being refunded or assessed. Must be either `PRODUCT` (for item price–related charges) or `SHIPPING` (for shipping fees). */
							chargeType?: string | null;
							/** Specific name of the charge. For `PRODUCT` charges use `ItemPrice` (or `SubscriptionDiscount` for discounted subscription orders); for `SHIPPING` charges use `Shipping`. */
							chargeName?: string | null;
							/** Monetary amount details for this charge component. */
							chargeAmount?: {
								/** ISO 4217 currency code for this charge (such as `USD`). */
								currency?: string | null;
								/** Numeric value of the charge in the specified currency (such as 9.99). */
								amount?: number | string | null;
							} | null;
							/** Object containing tax details for the charge, including the tax name and its monetary amount. */
							tax?: {
								/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
								taxName?: string | null;
								/** Monetary amount details for this charge component. */
								taxAmount?: {
									/** ISO 4217 currency code for this charge (such as `USD`). */
									currency?: string | null;
									/** Numeric value of the charge in the specified currency (such as 9.99). */
									amount?: number | string | null;
								} | null;
							} | null;
							/** Taxes and other fees for this charge. Same structure as `tax`. */
							taxAndOtherFees?: {
								/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
								taxName?: string | null;
								/** Monetary amount details for this charge component. */
								taxAmount?: {
									/** ISO 4217 currency code for this charge (such as `USD`). */
									currency?: string | null;
									/** Numeric value of the charge in the specified currency (such as 9.99). */
									amount?: number | string | null;
								} | null;
							} | null;
						}> | null;
					} | null;
					/** Object detailing the count of units for a given status update, including the unit of measurement and the corresponding quantity. */
					orderLineQuantity?: {
						/** Unit of measure for the status quantity (such as `EACH` or `EA`), defining how the amount is counted. */
						unitOfMeasurement?: string | null;
						/** Numeric value representing how many units fall into the specified status category. */
						amount?: string | null;
					} | null;
					/** The date shown on the recent order status */
					statusDate?: number | string | null;
					/** A list of statuses for the Order line */
					orderLineStatuses?: {
						/** Array of status update objects, each describing a cancellation status change. */
						orderLineStatus?: Array<{
							/** Should be `Created` */
							status?: string | null;
							/** Object detailing the count of units for a given status update, including the unit of measurement and the corresponding quantity. */
							statusQuantity?: {
								/** Unit of measure for the status quantity (such as `EACH` or `EA`), defining how the amount is counted. */
								unitOfMeasurement?: string | null;
								/** Numeric value representing how many units fall into the specified status category. */
								amount?: string | null;
							} | null;
							/** If order is cancelled, cancellationReason will explain the reason */
							cancellationReason?: string | null;
							/** Object containing shipment and tracking details for the package, including carrier information, shipping method, shipment timestamp, tracking number, and optional tracking URL. */
							trackingInfo?: {
								/** Timestamp in UNIX epoch (int64) format representing the exact date and time the package was shipped. */
								shipDateTime?: number | string | null;
								carrierName?: WalmartAcknowledgeordersShippingCarrierNameType | null;
								/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
								methodCode?: string | null;
								/** Current alphanumeric identifier assigned by the carrier, used to update the purchase order’s tracking status. */
								trackingNumber?: string | null;
								/** The tracking URL that is mandatory when using a custom otherCarrier name. */
								trackingURL?: string | null;
							} | null;
							/** Object representing the return center’s address and contact details for processing returned shipments. */
							returnCenterAddress?: {
								/** Name of the person or facility receiving returned shipments at the return center. */
								name?: string | null;
								/** Primary street address line for the return center location. */
								address1?: string | null;
								/** A secondary street address, such as a suite, unit, or building number. */
								address2?: string | null;
								/** City where the return center is located. */
								city?: string | null;
								/** State or province where the return center is located. */
								state?: string | null;
								/** Postal or ZIP code for the return center’s address. */
								postalCode?: string | null;
								/** Country of the return center’s address, expressed in ISO 3166-1 alpha-2 format. */
								country?: string | null;
								/** Daytime contact phone number for the return center. */
								dayPhone?: string | null;
								/** Email address for inquiries or notifications related to returned shipments. */
								emailId?: string | null;
							} | null;
						}> | null;
					} | null;
					/** The ID of the return order, used to process a full refund. */
					returnOrderId?: string | null;
					/** Details about any partial refund on the order */
					refund?: {
						/** The unique identifier of a specific transaction refund. */
						refundId?: string | null;
						/** Notes explaining the reason or context for the refund. */
						refundComments?: string | null;
						/** Object specifying the monetary components of the refund (such as item cost, tax or shipping). */
						refundCharges?: {
							/** List of monetary charge components for a refund transaction, where each item specifies a refund amount and the reason for the refund. */
							refundCharge?: Array<{
								/** Code or short text indicating why this refund component is being issued, following Walmart’s refund reason conventions. */
								refundReason?: string | null;
								/** Container object grouping the details of a single monetary charge component. */
								charge?: {
									/** Type of charge being refunded or assessed. Must be either `PRODUCT` (for item price–related charges) or `SHIPPING` (for shipping fees). */
									chargeType?: string | null;
									/** Specific name of the charge. For `PRODUCT` charges use `ItemPrice` (or `SubscriptionDiscount` for discounted subscription orders); for `SHIPPING` charges use `Shipping`. */
									chargeName?: string | null;
									/** Monetary amount details for this charge component. */
									chargeAmount?: {
										/** ISO 4217 currency code for this charge (such as `USD`). */
										currency?: string | null;
										/** Numeric value of the charge in the specified currency (such as 9.99). */
										amount?: number | string | null;
									} | null;
									/** Object containing tax details for the charge, including the tax name and its monetary amount. */
									tax?: {
										/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
										taxName?: string | null;
										/** Monetary amount details for this charge component. */
										taxAmount?: {
											/** ISO 4217 currency code for this charge (such as `USD`). */
											currency?: string | null;
											/** Numeric value of the charge in the specified currency (such as 9.99). */
											amount?: number | string | null;
										} | null;
									} | null;
									/** Taxes and other fees for this charge. Same structure as `tax`. */
									taxAndOtherFees?: {
										/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
										taxName?: string | null;
										/** Monetary amount details for this charge component. */
										taxAmount?: {
											/** ISO 4217 currency code for this charge (such as `USD`). */
											currency?: string | null;
											/** Numeric value of the charge in the specified currency (such as 9.99). */
											amount?: number | string | null;
										} | null;
									} | null;
								} | null;
							}> | null;
						} | null;
					} | null;
					/** Ship method stamped at order line level when order is placed */
					originalCarrierMethod?: string | null;
					/** Reference line ID */
					referenceLineId?: string | null;
					/** fulfillment information */
					fulfillment?: {
						/** Example : `S2H`, `S2S`, etc. */
						fulfillmentOption?: string | null;
						/** Example : `Value`, `Expedited`, `Standard`, `Rush`, etc. */
						shipMethod?: string | null;
						/** Store ID */
						storeId?: string | null;
						/** Gives pick up datetime information */
						pickUpDateTime?: number | string | null;
						/** Gives pick up by information */
						pickUpBy?: string | null;
						/** Gives shipping program information. Examples: `TWO_DAY`, `THREE_DAY`. */
						shippingProgramType?: string | null;
					} | null;
					/** Unique identifier assigned by a manufacturer for an individual item. This number helps with record-keeping, accuracy and compliance in tracking the item. */
					serialNumbers?: Array<string> | null;
					intentToCancel?: string | null;
					/** Sets ConfigID for Personalised orders */
					configId?: string | null;
					/** Seller-defined order ID (max 30 characters). Walmart prints this ID on return labels so the seller can reference the sales order. */
					sellerOrderId?: string | null;
					/** Additional attributes associated with the order line that are not captured in standard fields. */
					miscAttributes?: {
						/** An additional attribute associated with the order line that is not captured in the standard fields. */
						miscAttribute?: Array<WalmartAcknowledgeordersMiscAttributeGroup> | null;
					} | null;
				}> | null;
			} | null;
			/** Payment types */
			paymentTypes?: Array<string> | null;
			/** Order summary */
			orderSummary?: {
				totalAmount?: {
					currencyAmount?: number | string | null;
					currencyUnit?: string | null;
				} | null;
				orderSubTotals?: Array<{
					subTotalType?: string | null;
					totalAmount?: {
						currencyAmount?: number | string | null;
						currencyUnit?: string | null;
					} | null;
				}> | null;
			} | null;
			/** List of pickup persons */
			pickupPersons?: Array<{
				name?: {
					completeName?: string | null;
					firstName?: string | null;
					middleName?: string | null;
					lastName?: string | null;
					generalSuffix?: string | null;
					maturitySuffix?: string | null;
					titleOfRespect?: string | null;
					empty?: boolean | null;
				} | null;
				phone?: {
					id?: string | null;
					areaCode?: string | null;
					extension?: string | null;
					completeNumber?: string | null;
					type?: string | null;
					subscriberNumber?: string | null;
					countryCode?: string | null;
					phoneValidity?: {
						validationType?: string | null;
						validationStatus?: string | null;
						validatedDate?: string | null;
						validatedBy?: string | null;
					} | null;
				} | null;
			}> | null;
			/** Specifies the type of `shipNode` */
			shipNode?: {
				/** Specifies the type of `shipNode`. Allowed values are `sellerFulfilled`, `WFSFulfilled` and `3PLFulfilled`. */
				type?: string | null;
				/** Specifies the name of the recommended ship node for order fulfillment. */
				name?: string | null;
				/** Specifies the ID of the recommended ship node for order fulfillment. */
				id?: string | null;
			} | null;
		} | null;
	};
	'orders.cancelLines': {
		/** Information about the purchase order */
		order?: {
			/** A unique ID associated with the seller's purchase order */
			purchaseOrderId?: string | null;
			/** A unique ID associated with the sales order for specified customer */
			customerOrderId?: string | null;
			/** The email address of the customer for the sales order */
			customerEmailId?: string | null;
			/** Specifies if the order is a regular order , replacement order or preorder. Possible values are `REGULAR` , `REPLACEMENT` or `PREORDER`. Provided in response only if query parameter `replacementInfo=true`. */
			orderType?: string | null;
			/** customer order ID of the original customer order on which the replacement is created. */
			originalCustomerOrderID?: string | null;
			/** The date the customer submitted the sales order, in Unix epoch format. */
			orderDate?: number | string | null;
			/** Unique ID associated with the specified buyer */
			buyerId?: string | null;
			/** Mart information */
			mart?: string | null;
			/** Indicates a guest customer */
			isGuest?: boolean | null;
			/** The shipping information provided by the customer to the seller */
			shippingInfo?: {
				/** The customer's phone number */
				phone?: string | null;
				/** The estimated time and date for the delivery of the item, in Unix epoch format. */
				estimatedDeliveryDate?: number | string | null;
				/** The estimated time and date when the item will be shipped, in Unix epoch format. */
				estimatedShipDate?: number | string | null;
				/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
				methodCode?: string | null;
				/** The shipping information provided by the customer to the seller */
				postalAddress?: {
					/** The person or place on the shipping address */
					name?: string | null;
					/** The first line of the shipping address */
					address1?: string | null;
					/** The second line of the shipping address */
					address2?: string | null;
					/** The city of the shipping address */
					city?: string | null;
					/** The state of the shipping address */
					state?: string | null;
					/** The zip code of the shipping address */
					postalCode?: string | null;
					/** The country of the shipping address */
					country?: string | null;
					/** The address type, example: `RESIDENTIAL` */
					addressType?: string | null;
				} | null;
				/** The carrier method name can be one of the following: `FEDEX_HOME_DELIVERY`, `FEDEX_EXPRESS`, `FEDEX_2DAY_EXPRESS`, `FEDEX_OVERNIGHT`, `FEDEX_GROUND_ECONOMY`, `UPS_GROUND`, `UPS_3DAY_SELECT`, `UPS_2DAY_AIR`, `UPS_NEXTDAY_AIR`, `UPS_SUREPOST`, `USPS_GROUND`, `USPS_PRIORITY_MAIL` or… */
				carrierMethodName?: string | null;
			} | null;
			/** A list of order lines in the order */
			orderLines?: {
				/** A list of order lines in the order */
				orderLine?: Array<{
					/** Identifier of the specific order line to be cancelled. */
					lineNumber?: string | null;
					/** The information for the item on the orderLine */
					item?: {
						/** The name of the product associated with the line item. Example: 'Kenmore CF1' or '2086883 Canister Secondary Filter Generic 2 Pack' */
						productName?: string | null;
						/** An arbitrary alphanumeric unique ID, assigned to each item in the item file */
						sku?: string | null;
						/** Information about the condition of the product. */
						condition?: string | null;
						/** Optional. Web URL for the image of the item. */
						imageUrl?: string | null;
						/** Optional. Weight information for the item. */
						weight?: {
							/** Numerical amount of weight parameter. */
							value?: string | null;
							/** Standard value of measurement of the item. Example: `Pounds` */
							unit?: string | null;
						} | null;
					} | null;
					/** Information relating to the charge for the orderLine */
					charges?: {
						/** Information relating to the charge for the orderLine */
						charge?: Array<{
							/** Type of charge being refunded or assessed. Must be either `PRODUCT` (for item price–related charges) or `SHIPPING` (for shipping fees). */
							chargeType?: string | null;
							/** Specific name of the charge. For `PRODUCT` charges use `ItemPrice` (or `SubscriptionDiscount` for discounted subscription orders); for `SHIPPING` charges use `Shipping`. */
							chargeName?: string | null;
							/** Monetary amount details for this charge component. */
							chargeAmount?: {
								/** ISO 4217 currency code for this charge (such as `USD`). */
								currency?: string | null;
								/** Numeric value of the charge in the specified currency (such as 9.99). */
								amount?: number | string | null;
							} | null;
							/** Object containing tax details for the charge, including the tax name and its monetary amount. */
							tax?: {
								/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
								taxName?: string | null;
								/** Monetary amount details for this charge component. */
								taxAmount?: {
									/** ISO 4217 currency code for this charge (such as `USD`). */
									currency?: string | null;
									/** Numeric value of the charge in the specified currency (such as 9.99). */
									amount?: number | string | null;
								} | null;
							} | null;
							/** Taxes and other fees for this charge. Same structure as `tax`. */
							taxAndOtherFees?: {
								/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
								taxName?: string | null;
								/** Monetary amount details for this charge component. */
								taxAmount?: {
									/** ISO 4217 currency code for this charge (such as `USD`). */
									currency?: string | null;
									/** Numeric value of the charge in the specified currency (such as 9.99). */
									amount?: number | string | null;
								} | null;
							} | null;
						}> | null;
					} | null;
					/** Object detailing the count of units for a given status update, including the unit of measurement and the corresponding quantity. */
					orderLineQuantity?: {
						/** Unit of measure for the status quantity (such as `EACH` or `EA`), defining how the amount is counted. */
						unitOfMeasurement?: string | null;
						/** Numeric value representing how many units fall into the specified status category. */
						amount?: string | null;
					} | null;
					/** The date shown on the recent order status */
					statusDate?: number | string | null;
					/** A list of statuses for the Order line */
					orderLineStatuses?: {
						/** Array of status update objects, each describing a cancellation status change. */
						orderLineStatus?: Array<{
							/** Should be `Created` */
							status?: string | null;
							/** Object detailing the count of units for a given status update, including the unit of measurement and the corresponding quantity. */
							statusQuantity?: {
								/** Unit of measure for the status quantity (such as `EACH` or `EA`), defining how the amount is counted. */
								unitOfMeasurement?: string | null;
								/** Numeric value representing how many units fall into the specified status category. */
								amount?: string | null;
							} | null;
							/** If order is cancelled, cancellationReason will explain the reason */
							cancellationReason?: string | null;
							/** Object containing shipment and tracking details for the package, including carrier information, shipping method, shipment timestamp, tracking number, and optional tracking URL. */
							trackingInfo?: {
								/** Timestamp in UNIX epoch (int64) format representing the exact date and time the package was shipped. */
								shipDateTime?: number | string | null;
								carrierName?: WalmartCancelorderlinesShippingCarrierNameType | null;
								/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
								methodCode?: string | null;
								/** Current alphanumeric identifier assigned by the carrier, used to update the purchase order’s tracking status. */
								trackingNumber?: string | null;
								/** The tracking URL that is mandatory when using a custom otherCarrier name. */
								trackingURL?: string | null;
							} | null;
							/** Object representing the return center’s address and contact details for processing returned shipments. */
							returnCenterAddress?: {
								/** Name of the person or facility receiving returned shipments at the return center. */
								name?: string | null;
								/** Primary street address line for the return center location. */
								address1?: string | null;
								/** A secondary street address, such as a suite, unit, or building number. */
								address2?: string | null;
								/** City where the return center is located. */
								city?: string | null;
								/** State or province where the return center is located. */
								state?: string | null;
								/** Postal or ZIP code for the return center’s address. */
								postalCode?: string | null;
								/** Country of the return center’s address, expressed in ISO 3166-1 alpha-2 format. */
								country?: string | null;
								/** Daytime contact phone number for the return center. */
								dayPhone?: string | null;
								/** Email address for inquiries or notifications related to returned shipments. */
								emailId?: string | null;
							} | null;
						}> | null;
					} | null;
					/** The ID of the return order, used to process a full refund. */
					returnOrderId?: string | null;
					/** Details about any partial refund on the order */
					refund?: {
						/** The unique identifier of a specific transaction refund. */
						refundId?: string | null;
						/** Notes explaining the reason or context for the refund. */
						refundComments?: string | null;
						/** Object specifying the monetary components of the refund (such as item cost, tax or shipping). */
						refundCharges?: {
							/** List of monetary charge components for a refund transaction, where each item specifies a refund amount and the reason for the refund. */
							refundCharge?: Array<{
								/** Code or short text indicating why this refund component is being issued, following Walmart’s refund reason conventions. */
								refundReason?: string | null;
								/** Container object grouping the details of a single monetary charge component. */
								charge?: {
									/** Type of charge being refunded or assessed. Must be either `PRODUCT` (for item price–related charges) or `SHIPPING` (for shipping fees). */
									chargeType?: string | null;
									/** Specific name of the charge. For `PRODUCT` charges use `ItemPrice` (or `SubscriptionDiscount` for discounted subscription orders); for `SHIPPING` charges use `Shipping`. */
									chargeName?: string | null;
									/** Monetary amount details for this charge component. */
									chargeAmount?: {
										/** ISO 4217 currency code for this charge (such as `USD`). */
										currency?: string | null;
										/** Numeric value of the charge in the specified currency (such as 9.99). */
										amount?: number | string | null;
									} | null;
									/** Object containing tax details for the charge, including the tax name and its monetary amount. */
									tax?: {
										/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
										taxName?: string | null;
										/** Monetary amount details for this charge component. */
										taxAmount?: {
											/** ISO 4217 currency code for this charge (such as `USD`). */
											currency?: string | null;
											/** Numeric value of the charge in the specified currency (such as 9.99). */
											amount?: number | string | null;
										} | null;
									} | null;
									/** Taxes and other fees for this charge. Same structure as `tax`. */
									taxAndOtherFees?: {
										/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
										taxName?: string | null;
										/** Monetary amount details for this charge component. */
										taxAmount?: {
											/** ISO 4217 currency code for this charge (such as `USD`). */
											currency?: string | null;
											/** Numeric value of the charge in the specified currency (such as 9.99). */
											amount?: number | string | null;
										} | null;
									} | null;
								} | null;
							}> | null;
						} | null;
					} | null;
					/** Ship method stamped at order line level when order is placed */
					originalCarrierMethod?: string | null;
					/** Reference line ID */
					referenceLineId?: string | null;
					/** fulfillment information */
					fulfillment?: {
						/** Example : `S2H`, `S2S`, etc. */
						fulfillmentOption?: string | null;
						/** Example : `Value`, `Expedited`, `Standard`, `Rush`, etc. */
						shipMethod?: string | null;
						/** Store ID */
						storeId?: string | null;
						/** Gives pick up datetime information */
						pickUpDateTime?: number | string | null;
						/** Gives pick up by information */
						pickUpBy?: string | null;
						/** Gives shipping program information. Examples: `TWO_DAY`, `THREE_DAY`. */
						shippingProgramType?: string | null;
					} | null;
					/** Unique identifier assigned by a manufacturer for an individual item. This number helps with record-keeping, accuracy and compliance in tracking the item. */
					serialNumbers?: Array<string> | null;
					intentToCancel?: string | null;
					/** Sets ConfigID for Personalised orders */
					configId?: string | null;
					/** Seller-defined order ID (max 30 characters). Walmart prints this ID on return labels so the seller can reference the sales order. */
					sellerOrderId?: string | null;
					/** Additional attributes associated with the order line that are not captured in standard fields. */
					miscAttributes?: {
						/** An additional attribute associated with the order line that is not captured in the standard fields. */
						miscAttribute?: Array<WalmartCancelorderlinesMiscAttributeGroup> | null;
					} | null;
				}> | null;
			} | null;
			/** Payment types */
			paymentTypes?: Array<string> | null;
			/** Order summary */
			orderSummary?: {
				totalAmount?: {
					currencyAmount?: number | string | null;
					currencyUnit?: string | null;
				} | null;
				orderSubTotals?: Array<{
					subTotalType?: string | null;
					totalAmount?: {
						currencyAmount?: number | string | null;
						currencyUnit?: string | null;
					} | null;
				}> | null;
			} | null;
			/** List of pickup persons */
			pickupPersons?: Array<{
				name?: {
					completeName?: string | null;
					firstName?: string | null;
					middleName?: string | null;
					lastName?: string | null;
					generalSuffix?: string | null;
					maturitySuffix?: string | null;
					titleOfRespect?: string | null;
					empty?: boolean | null;
				} | null;
				phone?: {
					id?: string | null;
					areaCode?: string | null;
					extension?: string | null;
					completeNumber?: string | null;
					type?: string | null;
					subscriberNumber?: string | null;
					countryCode?: string | null;
					phoneValidity?: {
						validationType?: string | null;
						validationStatus?: string | null;
						validatedDate?: string | null;
						validatedBy?: string | null;
					} | null;
				} | null;
			}> | null;
			/** Specifies the type of `shipNode` */
			shipNode?: {
				/** Specifies the type of `shipNode`. Allowed values are `sellerFulfilled`, `WFSFulfilled` and `3PLFulfilled`. */
				type?: string | null;
				/** Specifies the name of the recommended ship node for order fulfillment. */
				name?: string | null;
				/** Specifies the ID of the recommended ship node for order fulfillment. */
				id?: string | null;
			} | null;
		} | null;
	};
	'orders.get': {
		/** A unique ID associated with the seller's purchase order */
		purchaseOrderId?: string | null;
		/** A unique ID associated with the sales order for specified customer */
		customerOrderId?: string | null;
		/** The email address of the customer for the sales order */
		customerEmailId?: string | null;
		/** The date the customer submitted the sales order, in ISO 8601 format. Example: '2025-06-15T06:00:00Z' */
		orderDate?: string | null;
		/** Unique ID associated with the specified buyer */
		buyerId?: string | null;
		/** Mart information */
		mart?: string | null;
		/** Indicates a guest customer */
		isGuest?: boolean | null;
		/** Specifies if the order is a regular order, replacement order or preorder. Possible values are `REGULAR` , `REPLACEMENT` or `PREORDER` */
		orderType?: string | null;
		/** The shipping information provided by the customer to the seller */
		shippingInfo?: {
			/** The customer's phone number */
			phone?: string | null;
			/** The estimated time and date for the delivery of the item, in Unix epoch format. */
			estimatedDeliveryDate?: number | string | null;
			/** The estimated time and date when the item will be shipped, in Unix epoch format. */
			estimatedShipDate?: number | string | null;
			/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
			methodCode?: string | null;
			/** The shipping information provided by the customer to the seller */
			postalAddress?: {
				/** The person or place on the shipping address */
				name?: string | null;
				/** The first line of the shipping address */
				address1?: string | null;
				/** The second line of the shipping address */
				address2?: string | null;
				/** The city of the shipping address */
				city?: string | null;
				/** The state of the shipping address */
				state?: string | null;
				/** The zip code of the shipping address */
				postalCode?: string | null;
				/** The country of the shipping address */
				country?: string | null;
				/** The address type, example: `RESIDENTIAL` */
				addressType?: string | null;
			} | null;
			/** The carrier method name can be one of the following: `FEDEX_HOME_DELIVERY`, `FEDEX_EXPRESS`, `FEDEX_2DAY_EXPRESS`, `FEDEX_OVERNIGHT`, `FEDEX_GROUND_ECONOMY`, `UPS_GROUND`, `UPS_3DAY_SELECT`, `UPS_2DAY_AIR`, `UPS_NEXTDAY_AIR`, `UPS_SUREPOST`, `USPS_GROUND`, `USPS_PRIORITY_MAIL` or… */
			carrierMethodName?: string | null;
		} | null;
		/** A list of order lines in the order */
		orderLines?: {
			/** A list of order lines in the order */
			orderLine?: Array<{
				/** Identifier of the specific order line to be cancelled. */
				lineNumber?: string | null;
				/** The information for the item on the orderLine */
				item?: {
					/** The name of the product associated with the line item. Example: 'Kenmore CF1' or '2086883 Canister Secondary Filter Generic 2 Pack' */
					productName?: string | null;
					/** An arbitrary alphanumeric unique ID, assigned to each item in the item file */
					sku?: string | null;
					/** Information about the condition of the product. */
					condition?: string | null;
					/** Optional. Web URL for the image of the item. */
					imageUrl?: string | null;
					/** Optional. Weight information for the item. */
					weight?: {
						/** Numerical amount of weight parameter. */
						value?: string | null;
						/** Standard value of measurement of the item. Example: `Pounds` */
						unit?: string | null;
					} | null;
				} | null;
				/** Information regarding the incentives provided by Walmart. Provided in response only if query parameter `incentiveInfo=true`. */
				incentive?: {
					/** Type of incentive applied to the orderLine. Possible values are: `Walmart funded` and `Reduced referral` */
					type?: string | null;
					originalPrice?: {
						/** ISO 4217 currency code for this charge (such as `USD`). */
						currency?: string | null;
						/** Numeric value of the charge in the specified currency (such as 9.99). */
						amount?: number | string | null;
					} | null;
					walmartFundedIncentive?: {
						/** ISO 4217 currency code for this charge (such as `USD`). */
						currency?: string | null;
						/** Numeric value of the charge in the specified currency (such as 9.99). */
						amount?: number | string | null;
					} | null;
					/** The original referral fee before any discounts were applied. */
					originalReferralFee?: {
						/** The percentage of the referral fee that was applied before any discounts were applied. */
						percentageApplied?: number | string | null;
					} | null;
					/** The amount the referral fee was reduced by. */
					reducedReferralFeeDiscount?: {
						/** The percentage of the referral fee that was reduced. */
						percentageApplied?: number | string | null;
					} | null;
				} | null;
				/** Information relating to the charge for the orderLine */
				charges?: {
					/** Information relating to the charge for the orderLine */
					charge?: Array<{
						/** Type of charge being refunded or assessed. Must be either `PRODUCT` (for item price–related charges) or `SHIPPING` (for shipping fees). */
						chargeType?: string | null;
						/** Specific name of the charge. For `PRODUCT` charges use `ItemPrice` (or `SubscriptionDiscount` for discounted subscription orders); for `SHIPPING` charges use `Shipping`. */
						chargeName?: string | null;
						/** Monetary amount details for this charge component. */
						chargeAmount?: {
							/** ISO 4217 currency code for this charge (such as `USD`). */
							currency?: string | null;
							/** Numeric value of the charge in the specified currency (such as 9.99). */
							amount?: number | string | null;
						} | null;
						/** Object containing tax details for the charge, including the tax name and its monetary amount. */
						tax?: {
							/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
							taxName?: string | null;
							/** Monetary amount details for this charge component. */
							taxAmount?: {
								/** ISO 4217 currency code for this charge (such as `USD`). */
								currency?: string | null;
								/** Numeric value of the charge in the specified currency (such as 9.99). */
								amount?: number | string | null;
							} | null;
						} | null;
						/** Taxes and other fees for this charge. Same structure as `tax`. */
						taxAndOtherFees?: {
							/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
							taxName?: string | null;
							/** Monetary amount details for this charge component. */
							taxAmount?: {
								/** ISO 4217 currency code for this charge (such as `USD`). */
								currency?: string | null;
								/** Numeric value of the charge in the specified currency (such as 9.99). */
								amount?: number | string | null;
							} | null;
						} | null;
					}> | null;
				} | null;
				/** Object detailing the count of units for a given status update, including the unit of measurement and the corresponding quantity. */
				orderLineQuantity?: {
					/** Unit of measure for the status quantity (such as `EACH` or `EA`), defining how the amount is counted. */
					unitOfMeasurement?: string | null;
					/** Numeric value representing how many units fall into the specified status category. */
					amount?: string | null;
				} | null;
				/** The date shown on the recent order status */
				statusDate?: number | string | null;
				/** A list of statuses for the Order line */
				orderLineStatuses?: {
					/** Array of status update objects, each describing a cancellation status change. */
					orderLineStatus?: Array<{
						/** Should be `Created` */
						status?: string | null;
						/** Object detailing the count of units for a given status update, including the unit of measurement and the corresponding quantity. */
						statusQuantity?: {
							/** Unit of measure for the status quantity (such as `EACH` or `EA`), defining how the amount is counted. */
							unitOfMeasurement?: string | null;
							/** Numeric value representing how many units fall into the specified status category. */
							amount?: string | null;
						} | null;
						/** If order is cancelled, cancellationReason will explain the reason */
						cancellationReason?: string | null;
						/** Object containing shipment and tracking details for the package, including carrier information, shipping method, shipment timestamp, tracking number, and optional tracking URL. */
						trackingInfo?: {
							/** Timestamp in UNIX epoch (int64) format representing the exact date and time the package was shipped. */
							shipDateTime?: number | string | null;
							carrierName?: WalmartGetanorderShippingCarrierNameType | null;
							/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
							methodCode?: string | null;
							/** Carrier method code with which the shipping is done. */
							carrierMethodCode?: number | string | null;
							/** Current alphanumeric identifier assigned by the carrier, used to update the purchase order’s tracking status. */
							trackingNumber?: string | null;
							/** The tracking URL that is mandatory when using a custom otherCarrier name. */
							trackingURL?: string | null;
						} | null;
						/** Object representing the return center’s address and contact details for processing returned shipments. */
						returnCenterAddress?: {
							/** Name of the person or facility receiving returned shipments at the return center. */
							name?: string | null;
							/** Primary street address line for the return center location. */
							address1?: string | null;
							/** A secondary street address, such as a suite, unit, or building number. */
							address2?: string | null;
							/** City where the return center is located. */
							city?: string | null;
							/** State or province where the return center is located. */
							state?: string | null;
							/** Postal or ZIP code for the return center’s address. */
							postalCode?: string | null;
							/** Country of the return center’s address, expressed in ISO 3166-1 alpha-2 format. */
							country?: string | null;
							/** Daytime contact phone number for the return center. */
							dayPhone?: string | null;
							/** Email address for inquiries or notifications related to returned shipments. */
							emailId?: string | null;
						} | null;
						/** Container for multi-package tracking returned in the order response. This is populated only if it is multibox shipment */
						trackingPackages?: {
							/** List of packages in this shipment. */
							trackingPackage?: Array<{
								/** Advanced shipping notice information. */
								asn?: {
									packageASN?: string | null;
									palletASN?: string | null;
								} | null;
								/** Representing the exact date and time the package was shipped. */
								shipDateTime?: number | string | null;
								carrierName?: WalmartGetanorderShippingCarrierNameType | null;
								/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
								methodCode?: string | null;
								/** Carrier method code with which the shipping is done. */
								carrierMethodCode?: number | string | null;
								/** Alphanumeric identifier assigned by the carrier to track the shipment. */
								trackingNumber?: string | null;
								/** URL where the shipment status can be tracked online. */
								trackingURL?: string | null;
							}> | null;
						} | null;
					}> | null;
				} | null;
				/** The ID of the return order, used to process a full refund. */
				returnOrderId?: string | null;
				/** Details about any partial refund on the order */
				refund?: {
					/** The unique identifier of a specific transaction refund. */
					refundId?: string | null;
					/** Notes explaining the reason or context for the refund. */
					refundComments?: string | null;
					/** Object specifying the monetary components of the refund (such as item cost, tax or shipping). */
					refundCharges?: {
						/** List of monetary charge components for a refund transaction, where each item specifies a refund amount and the reason for the refund. */
						refundCharge?: Array<{
							/** Code or short text indicating why this refund component is being issued, following Walmart’s refund reason conventions. */
							refundReason?: string | null;
							/** Container object grouping the details of a single monetary charge component. */
							charge?: {
								/** Type of charge being refunded or assessed. Must be either `PRODUCT` (for item price–related charges) or `SHIPPING` (for shipping fees). */
								chargeType?: string | null;
								/** Specific name of the charge. For `PRODUCT` charges use `ItemPrice` (or `SubscriptionDiscount` for discounted subscription orders); for `SHIPPING` charges use `Shipping`. */
								chargeName?: string | null;
								/** Monetary amount details for this charge component. */
								chargeAmount?: {
									/** ISO 4217 currency code for this charge (such as `USD`). */
									currency?: string | null;
									/** Numeric value of the charge in the specified currency (such as 9.99). */
									amount?: number | string | null;
								} | null;
								/** Object containing tax details for the charge, including the tax name and its monetary amount. */
								tax?: {
									/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
									taxName?: string | null;
									/** Monetary amount details for this charge component. */
									taxAmount?: {
										/** ISO 4217 currency code for this charge (such as `USD`). */
										currency?: string | null;
										/** Numeric value of the charge in the specified currency (such as 9.99). */
										amount?: number | string | null;
									} | null;
								} | null;
								/** Taxes and other fees for this charge. Same structure as `tax`. */
								taxAndOtherFees?: {
									/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
									taxName?: string | null;
									/** Monetary amount details for this charge component. */
									taxAmount?: {
										/** ISO 4217 currency code for this charge (such as `USD`). */
										currency?: string | null;
										/** Numeric value of the charge in the specified currency (such as 9.99). */
										amount?: number | string | null;
									} | null;
								} | null;
							} | null;
						}> | null;
					} | null;
				} | null;
				/** Ship method stamped at order line level when order is placed */
				originalCarrierMethod?: string | null;
				/** Reference line ID */
				referenceLineId?: string | null;
				/** fulfillment information */
				fulfillment?: {
					/** Example : `S2H`, `S2S`, etc. */
					fulfillmentOption?: string | null;
					/** Example : `Value`, `Expedited`, `Standard`, `Rush`, etc. */
					shipMethod?: string | null;
					/** Store ID */
					storeId?: string | null;
					/** Gives pick up datetime information */
					pickUpDateTime?: number | string | null;
					/** Gives pick up by information */
					pickUpBy?: string | null;
					/** Gives shipping program information. Examples: `TWO_DAY`, `THREE_DAY`. */
					shippingProgramType?: string | null;
				} | null;
				/** Unique identifier assigned by a manufacturer for an individual item. This number helps with record-keeping, accuracy and compliance in tracking the item. */
				serialNumbers?: Array<string> | null;
				intentToCancel?: string | null;
				/** Sets ConfigID for Personalised orders */
				configId?: string | null;
				/** Seller-defined order ID (max 30 characters). Walmart prints this ID on return labels so the seller can reference the sales order. */
				sellerOrderId?: string | null;
				/** Additional attributes associated with the order line that are not captured in standard fields. */
				miscAttributes?: {
					/** An additional attribute associated with the order line that is not captured in the standard fields. */
					miscAttribute?: Array<WalmartGetanorderMiscAttributeGroup> | null;
				} | null;
			}> | null;
		} | null;
		/** Payment types */
		paymentTypes?: Array<string> | null;
		/** Order summary */
		orderSummary?: {
			totalAmount?: {
				currencyAmount?: number | string | null;
				currencyUnit?: string | null;
			} | null;
			orderSubTotals?: Array<{
				subTotalType?: string | null;
				totalAmount?: {
					currencyAmount?: number | string | null;
					currencyUnit?: string | null;
				} | null;
			}> | null;
		} | null;
		/** List of pickup persons */
		pickupPersons?: Array<{
			name?: {
				completeName?: string | null;
				firstName?: string | null;
				middleName?: string | null;
				lastName?: string | null;
				generalSuffix?: string | null;
				maturitySuffix?: string | null;
				titleOfRespect?: string | null;
				empty?: boolean | null;
			} | null;
			phone?: {
				id?: string | null;
				areaCode?: string | null;
				extension?: string | null;
				completeNumber?: string | null;
				type?: string | null;
				subscriberNumber?: string | null;
				countryCode?: string | null;
				phoneValidity?: {
					validationType?: string | null;
					validationStatus?: string | null;
					validatedDate?: string | null;
					validatedBy?: string | null;
				} | null;
			} | null;
		}> | null;
		/** Specifies the type of `shipNode` */
		shipNode?: {
			/** Specifies the type of `shipNode`. Allowed values are `sellerFulfilled`, `WFSFulfilled` and `3PLFulfilled`. */
			type?: string | null;
			/** Specifies the name of the recommended ship node for order fulfillment. */
			name?: string | null;
			/** Specifies the ID of the recommended ship node for order fulfillment. */
			id?: string | null;
		} | null;
	};
	'orders.list': {
		/** List of purchase orders in created state */
		list?: {
			errors?: Array<{
				code?: string | null;
				field?: string | null;
				description?: string | null;
				info?: string | null;
				severity?: string | null;
				category?: string | null;
				causes?: Array<{
					code?: string | null;
					field?: string | null;
					type?: string | null;
					description?: string | null;
				}> | null;
				errorIdentifiers?: Record<
					string,
					Record<string, WalmartJsonValue>
				> | null;
				component?: string | null;
				type?: string | null;
				serviceName?: string | null;
				gatewayErrorCategory?: string | null;
			}> | null;
			/** Meta data about the list */
			meta?: {
				/** Total no of purchase orders. */
				totalCount?: number | string | null;
				/** Number of purchase orders in the current page. */
				limit?: number | string | null;
				/** String to be used as query parameter for getting next set of purchase orders, when more than 200 orders are retrieved. */
				nextCursor?: string | null;
			} | null;
			/** Information about the purchase order */
			elements?: {
				/** Purchase Order List */
				order?: Array<{
					/** A unique ID associated with the seller's purchase order */
					purchaseOrderId?: string | null;
					/** A unique ID associated with the sales order for specified customer */
					customerOrderId?: string | null;
					/** The email address of the customer for the sales order */
					customerEmailId?: string | null;
					/** Specifies if the order is a regular order , replacement order or preorder. Possible values are `REGULAR` , `REPLACEMENT` or `PREORDER`. Provided in response only if query parameter `replacementInfo=true`. */
					orderType?: string | null;
					/** customer order ID of the original customer order on which the replacement is created. */
					originalCustomerOrderID?: string | null;
					/** The date the customer submitted the sales order, in Unix epoch format. */
					orderDate?: number | string | null;
					/** Unique ID associated with the specified buyer */
					buyerId?: string | null;
					/** Mart information */
					mart?: string | null;
					/** Indicates a guest customer */
					isGuest?: boolean | null;
					/** The shipping information provided by the customer to the seller */
					shippingInfo?: {
						/** The customer's phone number */
						phone?: string | null;
						/** The estimated time and date for the delivery of the item, in Unix epoch format. */
						estimatedDeliveryDate?: number | string | null;
						/** The estimated time and date when the item will be shipped, in Unix epoch format. */
						estimatedShipDate?: number | string | null;
						/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
						methodCode?: string | null;
						/** The shipping information provided by the customer to the seller */
						postalAddress?: {
							/** The person or place on the shipping address */
							name?: string | null;
							/** The first line of the shipping address */
							address1?: string | null;
							/** The second line of the shipping address */
							address2?: string | null;
							/** The city of the shipping address */
							city?: string | null;
							/** The state of the shipping address */
							state?: string | null;
							/** The zip code of the shipping address */
							postalCode?: string | null;
							/** The country of the shipping address */
							country?: string | null;
							/** The address type, example: `RESIDENTIAL` */
							addressType?: string | null;
						} | null;
						/** The carrier method name can be one of the following: `FEDEX_HOME_DELIVERY`, `FEDEX_EXPRESS`, `FEDEX_2DAY_EXPRESS`, `FEDEX_OVERNIGHT`, `FEDEX_GROUND_ECONOMY`, `UPS_GROUND`, `UPS_3DAY_SELECT`, `UPS_2DAY_AIR`, `UPS_NEXTDAY_AIR`, `UPS_SUREPOST`, `USPS_GROUND`, `USPS_PRIORITY_MAIL` or… */
						carrierMethodName?: string | null;
					} | null;
					/** A list of order lines in the order */
					orderLines?: {
						/** A list of order lines in the order */
						orderLine?: Array<{
							/** Identifier of the specific order line to be cancelled. */
							lineNumber?: string | null;
							/** The information for the item on the orderLine */
							item?: {
								/** The name of the product associated with the line item. Example: 'Kenmore CF1' or '2086883 Canister Secondary Filter Generic 2 Pack' */
								productName?: string | null;
								/** An arbitrary alphanumeric unique ID, assigned to each item in the item file */
								sku?: string | null;
								/** Information about the condition of the product. */
								condition?: string | null;
								/** Optional. Web URL for the image of the item. */
								imageUrl?: string | null;
								/** Optional. Weight information for the item. */
								weight?: {
									/** Numerical amount of weight parameter. */
									value?: string | null;
									/** Standard value of measurement of the item. Example: `Pounds` */
									unit?: string | null;
								} | null;
							} | null;
							/** Information regarding the incentives provided by Walmart. Provided in response only if query parameter `incentiveInfo=true`. */
							incentive?: {
								/** Type of incentive applied to the orderLine. Possible values are: `Walmart funded` and `Reduced referral` */
								type?: string | null;
								originalPrice?: {
									/** ISO 4217 currency code for this charge (such as `USD`). */
									currency?: string | null;
									/** Numeric value of the charge in the specified currency (such as 9.99). */
									amount?: number | string | null;
								} | null;
								walmartFundedIncentive?: {
									/** ISO 4217 currency code for this charge (such as `USD`). */
									currency?: string | null;
									/** Numeric value of the charge in the specified currency (such as 9.99). */
									amount?: number | string | null;
								} | null;
								/** The original referral fee before any discounts were applied. */
								originalReferralFee?: {
									/** The percentage of the referral fee that was applied before any discounts were applied. */
									percentageApplied?: number | string | null;
								} | null;
								/** The amount the referral fee was reduced by. */
								reducedReferralFeeDiscount?: {
									/** The percentage of the referral fee that was reduced. */
									percentageApplied?: number | string | null;
								} | null;
							} | null;
							/** Information relating to the charge for the orderLine */
							charges?: {
								/** Information relating to the charge for the orderLine */
								charge?: Array<{
									/** Type of charge being refunded or assessed. Must be either `PRODUCT` (for item price–related charges) or `SHIPPING` (for shipping fees). */
									chargeType?: string | null;
									/** Specific name of the charge. For `PRODUCT` charges use `ItemPrice` (or `SubscriptionDiscount` for discounted subscription orders); for `SHIPPING` charges use `Shipping`. */
									chargeName?: string | null;
									/** Monetary amount details for this charge component. */
									chargeAmount?: {
										/** ISO 4217 currency code for this charge (such as `USD`). */
										currency?: string | null;
										/** Numeric value of the charge in the specified currency (such as 9.99). */
										amount?: number | string | null;
									} | null;
									/** Object containing tax details for the charge, including the tax name and its monetary amount. */
									tax?: {
										/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
										taxName?: string | null;
										/** Monetary amount details for this charge component. */
										taxAmount?: {
											/** ISO 4217 currency code for this charge (such as `USD`). */
											currency?: string | null;
											/** Numeric value of the charge in the specified currency (such as 9.99). */
											amount?: number | string | null;
										} | null;
									} | null;
									/** Taxes and other fees for this charge. Same structure as `tax`. */
									taxAndOtherFees?: {
										/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
										taxName?: string | null;
										/** Monetary amount details for this charge component. */
										taxAmount?: {
											/** ISO 4217 currency code for this charge (such as `USD`). */
											currency?: string | null;
											/** Numeric value of the charge in the specified currency (such as 9.99). */
											amount?: number | string | null;
										} | null;
									} | null;
								}> | null;
							} | null;
							/** Object detailing the count of units for a given status update, including the unit of measurement and the corresponding quantity. */
							orderLineQuantity?: {
								/** Unit of measure for the status quantity (such as `EACH` or `EA`), defining how the amount is counted. */
								unitOfMeasurement?: string | null;
								/** Numeric value representing how many units fall into the specified status category. */
								amount?: string | null;
							} | null;
							/** The date shown on the recent order status */
							statusDate?: number | string | null;
							/** A list of statuses for the Order line */
							orderLineStatuses?: {
								/** Array of status update objects, each describing a cancellation status change. */
								orderLineStatus?: Array<{
									/** Should be `Created` */
									status?: string | null;
									/** Object detailing the count of units for a given status update, including the unit of measurement and the corresponding quantity. */
									statusQuantity?: {
										/** Unit of measure for the status quantity (such as `EACH` or `EA`), defining how the amount is counted. */
										unitOfMeasurement?: string | null;
										/** Numeric value representing how many units fall into the specified status category. */
										amount?: string | null;
									} | null;
									/** If order is cancelled, cancellationReason will explain the reason */
									cancellationReason?: string | null;
									/** Object containing shipment and tracking details for the package, including carrier information, shipping method, shipment timestamp, tracking number, and optional tracking URL. */
									trackingInfo?: {
										/** Timestamp in UNIX epoch (int64) format representing the exact date and time the package was shipped. */
										shipDateTime?: number | string | null;
										carrierName?: WalmartGetallordersShippingCarrierNameType | null;
										/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
										methodCode?: string | null;
										/** Current alphanumeric identifier assigned by the carrier, used to update the purchase order’s tracking status. */
										trackingNumber?: string | null;
										/** The tracking URL that is mandatory when using a custom otherCarrier name. */
										trackingURL?: string | null;
										/** Carrier method code with which the shipping is done. */
										carrierMethodCode?: number | string | null;
									} | null;
									/** Object representing the return center’s address and contact details for processing returned shipments. */
									returnCenterAddress?: {
										/** Name of the person or facility receiving returned shipments at the return center. */
										name?: string | null;
										/** Primary street address line for the return center location. */
										address1?: string | null;
										/** A secondary street address, such as a suite, unit, or building number. */
										address2?: string | null;
										/** City where the return center is located. */
										city?: string | null;
										/** State or province where the return center is located. */
										state?: string | null;
										/** Postal or ZIP code for the return center’s address. */
										postalCode?: string | null;
										/** Country of the return center’s address, expressed in ISO 3166-1 alpha-2 format. */
										country?: string | null;
										/** Daytime contact phone number for the return center. */
										dayPhone?: string | null;
										/** Email address for inquiries or notifications related to returned shipments. */
										emailId?: string | null;
									} | null;
									/** Container for multi-package tracking returned in the order response. This is populated only if it is multibox shipment */
									trackingPackages?: {
										/** List of packages in this shipment. */
										trackingPackage?: Array<{
											/** Advanced Shipping Notice information */
											asn?: {
												packageASN?: string | null;
												palletASN?: string | null;
											} | null;
											/** Representing the exact date and time the package was shipped. */
											shipDateTime?: number | string | null;
											carrierName?: WalmartGetallordersShippingCarrierNameType | null;
											/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
											methodCode?: string | null;
											/** Carrier method code with which the shipping is done. */
											carrierMethodCode?: number | string | null;
											/** Alphanumeric identifier assigned by the carrier to track the shipment. */
											trackingNumber?: string | null;
											/** URL where the shipment status can be tracked online. */
											trackingURL?: string | null;
										}> | null;
									} | null;
								}> | null;
							} | null;
							/** The ID of the return order, used to process a full refund. */
							returnOrderId?: string | null;
							/** Details about any partial refund on the order */
							refund?: {
								/** The unique identifier of a specific transaction refund. */
								refundId?: string | null;
								/** Notes explaining the reason or context for the refund. */
								refundComments?: string | null;
								/** Object specifying the monetary components of the refund (such as item cost, tax or shipping). */
								refundCharges?: {
									/** List of monetary charge components for a refund transaction, where each item specifies a refund amount and the reason for the refund. */
									refundCharge?: Array<{
										/** Code or short text indicating why this refund component is being issued, following Walmart’s refund reason conventions. */
										refundReason?: string | null;
										/** Container object grouping the details of a single monetary charge component. */
										charge?: {
											/** Type of charge being refunded or assessed. Must be either `PRODUCT` (for item price–related charges) or `SHIPPING` (for shipping fees). */
											chargeType?: string | null;
											/** Specific name of the charge. For `PRODUCT` charges use `ItemPrice` (or `SubscriptionDiscount` for discounted subscription orders); for `SHIPPING` charges use `Shipping`. */
											chargeName?: string | null;
											/** Monetary amount details for this charge component. */
											chargeAmount?: {
												/** ISO 4217 currency code for this charge (such as `USD`). */
												currency?: string | null;
												/** Numeric value of the charge in the specified currency (such as 9.99). */
												amount?: number | string | null;
											} | null;
											/** Object containing tax details for the charge, including the tax name and its monetary amount. */
											tax?: {
												/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
												taxName?: string | null;
												/** Monetary amount details for this charge component. */
												taxAmount?: {
													/** ISO 4217 currency code for this charge (such as `USD`). */
													currency?: string | null;
													/** Numeric value of the charge in the specified currency (such as 9.99). */
													amount?: number | string | null;
												} | null;
											} | null;
											/** Taxes and other fees for this charge. Same structure as `tax`. */
											taxAndOtherFees?: {
												/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
												taxName?: string | null;
												/** Monetary amount details for this charge component. */
												taxAmount?: {
													/** ISO 4217 currency code for this charge (such as `USD`). */
													currency?: string | null;
													/** Numeric value of the charge in the specified currency (such as 9.99). */
													amount?: number | string | null;
												} | null;
											} | null;
										} | null;
									}> | null;
								} | null;
							} | null;
							/** Ship method stamped at order line level when order is placed */
							originalCarrierMethod?: string | null;
							/** Reference line ID */
							referenceLineId?: string | null;
							/** fulfillment information */
							fulfillment?: {
								/** Example : `S2H`, `S2S`, etc. */
								fulfillmentOption?: string | null;
								/** Example : `Value`, `Expedited`, `Standard`, `Rush`, etc. */
								shipMethod?: string | null;
								/** Store ID */
								storeId?: string | null;
								/** Gives pick up datetime information */
								pickUpDateTime?: number | string | null;
								/** Gives pick up by information */
								pickUpBy?: string | null;
								/** Gives shipping program information. Examples: `TWO_DAY`, `THREE_DAY`. */
								shippingProgramType?: string | null;
							} | null;
							/** Unique identifier assigned by a manufacturer for an individual item. This number helps with record-keeping, accuracy and compliance in tracking the item. */
							serialNumbers?: Array<string> | null;
							intentToCancel?: string | null;
							/** Sets ConfigID for Personalised orders */
							configId?: string | null;
							/** Seller-defined order ID (max 30 characters). Walmart prints this ID on return labels so the seller can reference the sales order. */
							sellerOrderId?: string | null;
							/** Additional attributes associated with the order line that are not captured in standard fields. */
							miscAttributes?: {
								/** An additional attribute associated with the order line that is not captured in the standard fields. */
								miscAttribute?: Array<WalmartGetallordersMiscAttributeGroup> | null;
							} | null;
						}> | null;
					} | null;
					/** Payment types */
					paymentTypes?: Array<string> | null;
					/** Order summary */
					orderSummary?: {
						totalAmount?: {
							currencyAmount?: number | string | null;
							currencyUnit?: string | null;
						} | null;
						orderSubTotals?: Array<{
							subTotalType?: string | null;
							totalAmount?: {
								currencyAmount?: number | string | null;
								currencyUnit?: string | null;
							} | null;
						}> | null;
					} | null;
					/** List of pickup persons */
					pickupPersons?: Array<{
						name?: {
							completeName?: string | null;
							firstName?: string | null;
							middleName?: string | null;
							lastName?: string | null;
							generalSuffix?: string | null;
							maturitySuffix?: string | null;
							titleOfRespect?: string | null;
							empty?: boolean | null;
						} | null;
						phone?: {
							id?: string | null;
							areaCode?: string | null;
							extension?: string | null;
							completeNumber?: string | null;
							type?: string | null;
							subscriberNumber?: string | null;
							countryCode?: string | null;
							phoneValidity?: {
								validationType?: string | null;
								validationStatus?: string | null;
								validatedDate?: string | null;
								validatedBy?: string | null;
							} | null;
						} | null;
					}> | null;
					/** Specifies the type of `shipNode` */
					shipNode?: {
						/** Specifies the type of `shipNode`. Allowed values are `sellerFulfilled`, `WFSFulfilled` and `3PLFulfilled`. */
						type?: string | null;
						/** Specifies the name of the recommended ship node for order fulfillment. */
						name?: string | null;
						/** Specifies the ID of the recommended ship node for order fulfillment. */
						id?: string | null;
					} | null;
				}> | null;
			} | null;
		} | null;
	};
	'orders.listReleased': {
		/** List of purchase orders in created state */
		list?: {
			errors?: Array<{
				code?: string | null;
				field?: string | null;
				description?: string | null;
				info?: string | null;
				severity?: string | null;
				category?: string | null;
				causes?: Array<{
					code?: string | null;
					field?: string | null;
					type?: string | null;
					description?: string | null;
				}> | null;
				errorIdentifiers?: Record<
					string,
					Record<string, WalmartJsonValue>
				> | null;
				component?: string | null;
				type?: string | null;
				serviceName?: string | null;
				gatewayErrorCategory?: string | null;
			}> | null;
			/** Meta data about the list */
			meta?: {
				/** Total no of purchase orders. */
				totalCount?: number | string | null;
				/** Number of purchase orders in the current page. */
				limit?: number | string | null;
				/** String to be used as query parameter for getting next set of purchase orders, when more than 200 orders are retrieved. */
				nextCursor?: string | null;
			} | null;
			/** Information about the purchase order */
			elements?: {
				/** Purchase Order List */
				order?: Array<{
					/** A unique ID associated with the seller's purchase order */
					purchaseOrderId?: string | null;
					/** A unique ID associated with the sales order for specified customer */
					customerOrderId?: string | null;
					/** The email address of the customer for the sales order */
					customerEmailId?: string | null;
					/** Specifies if the order is a regular order , replacement order or preorder. Possible values are `REGULAR` , `REPLACEMENT` or `PREORDER`. Provided in response only if query parameter `replacementInfo=true`. */
					orderType?: string | null;
					/** customer order ID of the original customer order on which the replacement is created. */
					originalCustomerOrderID?: string | null;
					/** The date the customer submitted the sales order, in Unix epoch format. */
					orderDate?: number | string | null;
					/** Unique ID associated with the specified buyer */
					buyerId?: string | null;
					/** Mart information */
					mart?: string | null;
					/** Indicates a guest customer */
					isGuest?: boolean | null;
					/** The shipping information provided by the customer to the seller */
					shippingInfo?: {
						/** The customer's phone number */
						phone?: string | null;
						/** The estimated time and date for the delivery of the item, in Unix epoch format. */
						estimatedDeliveryDate?: number | string | null;
						/** The estimated time and date when the item will be shipped, in Unix epoch format. */
						estimatedShipDate?: number | string | null;
						/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
						methodCode?: string | null;
						/** The shipping information provided by the customer to the seller */
						postalAddress?: {
							/** The person or place on the shipping address */
							name?: string | null;
							/** The first line of the shipping address */
							address1?: string | null;
							/** The second line of the shipping address */
							address2?: string | null;
							/** The city of the shipping address */
							city?: string | null;
							/** The state of the shipping address */
							state?: string | null;
							/** The zip code of the shipping address */
							postalCode?: string | null;
							/** The country of the shipping address */
							country?: string | null;
							/** The address type, example: `RESIDENTIAL` */
							addressType?: string | null;
						} | null;
						/** The carrier method name can be one of the following: `FEDEX_HOME_DELIVERY`, `FEDEX_EXPRESS`, `FEDEX_2DAY_EXPRESS`, `FEDEX_OVERNIGHT`, `FEDEX_GROUND_ECONOMY`, `UPS_GROUND`, `UPS_3DAY_SELECT`, `UPS_2DAY_AIR`, `UPS_NEXTDAY_AIR`, `UPS_SUREPOST`, `USPS_GROUND`, `USPS_PRIORITY_MAIL` or… */
						carrierMethodName?: string | null;
					} | null;
					/** A list of order lines in the order */
					orderLines?: {
						/** A list of order lines in the order */
						orderLine?: Array<{
							/** Identifier of the specific order line to be cancelled. */
							lineNumber?: string | null;
							/** The information for the item on the orderLine */
							item?: {
								/** The name of the product associated with the line item. Example: 'Kenmore CF1' or '2086883 Canister Secondary Filter Generic 2 Pack' */
								productName?: string | null;
								/** An arbitrary alphanumeric unique ID, assigned to each item in the item file */
								sku?: string | null;
								/** Information about the condition of the product. */
								condition?: string | null;
								/** Optional. Web URL for the image of the item. */
								imageUrl?: string | null;
								/** Optional. Weight information for the item. */
								weight?: {
									/** Numerical amount of weight parameter. */
									value?: string | null;
									/** Standard value of measurement of the item. Example: `Pounds` */
									unit?: string | null;
								} | null;
							} | null;
							/** Information regarding the incentives provided by Walmart. Provided in response only if query parameter `incentiveInfo=true`. */
							incentive?: {
								/** Type of incentive applied to the orderLine. Possible values are: `Walmart funded` and `Reduced referral` */
								type?: string | null;
								originalPrice?: {
									/** ISO 4217 currency code for this charge (such as `USD`). */
									currency?: string | null;
									/** Numeric value of the charge in the specified currency (such as 9.99). */
									amount?: number | string | null;
								} | null;
								walmartFundedIncentive?: {
									/** ISO 4217 currency code for this charge (such as `USD`). */
									currency?: string | null;
									/** Numeric value of the charge in the specified currency (such as 9.99). */
									amount?: number | string | null;
								} | null;
								/** The original referral fee before any discounts were applied. */
								originalReferralFee?: {
									/** The percentage of the referral fee that was applied before any discounts were applied. */
									percentageApplied?: number | string | null;
								} | null;
								/** The amount the referral fee was reduced by. */
								reducedReferralFeeDiscount?: {
									/** The percentage of the referral fee that was reduced. */
									percentageApplied?: number | string | null;
								} | null;
							} | null;
							/** Information relating to the charge for the orderLine */
							charges?: {
								/** Information relating to the charge for the orderLine */
								charge?: Array<{
									/** Type of charge being refunded or assessed. Must be either `PRODUCT` (for item price–related charges) or `SHIPPING` (for shipping fees). */
									chargeType?: string | null;
									/** Specific name of the charge. For `PRODUCT` charges use `ItemPrice` (or `SubscriptionDiscount` for discounted subscription orders); for `SHIPPING` charges use `Shipping`. */
									chargeName?: string | null;
									/** Monetary amount details for this charge component. */
									chargeAmount?: {
										/** ISO 4217 currency code for this charge (such as `USD`). */
										currency?: string | null;
										/** Numeric value of the charge in the specified currency (such as 9.99). */
										amount?: number | string | null;
									} | null;
									/** Object containing tax details for the charge, including the tax name and its monetary amount. */
									tax?: {
										/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
										taxName?: string | null;
										/** Monetary amount details for this charge component. */
										taxAmount?: {
											/** ISO 4217 currency code for this charge (such as `USD`). */
											currency?: string | null;
											/** Numeric value of the charge in the specified currency (such as 9.99). */
											amount?: number | string | null;
										} | null;
									} | null;
									/** Taxes and other fees for this charge. Same structure as `tax`. */
									taxAndOtherFees?: {
										/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
										taxName?: string | null;
										/** Monetary amount details for this charge component. */
										taxAmount?: {
											/** ISO 4217 currency code for this charge (such as `USD`). */
											currency?: string | null;
											/** Numeric value of the charge in the specified currency (such as 9.99). */
											amount?: number | string | null;
										} | null;
									} | null;
								}> | null;
							} | null;
							/** Object detailing the count of units for a given status update, including the unit of measurement and the corresponding quantity. */
							orderLineQuantity?: {
								/** Unit of measure for the status quantity (such as `EACH` or `EA`), defining how the amount is counted. */
								unitOfMeasurement?: string | null;
								/** Numeric value representing how many units fall into the specified status category. */
								amount?: string | null;
							} | null;
							/** The date shown on the recent order status */
							statusDate?: number | string | null;
							/** A list of statuses for the Order line */
							orderLineStatuses?: {
								/** Array of status update objects, each describing a cancellation status change. */
								orderLineStatus?: Array<{
									/** Should be `Created` */
									status?: string | null;
									/** Object detailing the count of units for a given status update, including the unit of measurement and the corresponding quantity. */
									statusQuantity?: {
										/** Unit of measure for the status quantity (such as `EACH` or `EA`), defining how the amount is counted. */
										unitOfMeasurement?: string | null;
										/** Numeric value representing how many units fall into the specified status category. */
										amount?: string | null;
									} | null;
									/** If order is cancelled, cancellationReason will explain the reason */
									cancellationReason?: string | null;
									/** Object containing shipment and tracking details for the package, including carrier information, shipping method, shipment timestamp, tracking number, and optional tracking URL. */
									trackingInfo?: {
										/** Timestamp in UNIX epoch (int64) format representing the exact date and time the package was shipped. */
										shipDateTime?: number | string | null;
										carrierName?: WalmartGetallreleasedordersShippingCarrierNameType | null;
										/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
										methodCode?: string | null;
										/** Carrier method code with which the shipping is done. */
										carrierMethodCode?: number | string | null;
										/** Current alphanumeric identifier assigned by the carrier, used to update the purchase order’s tracking status. */
										trackingNumber?: string | null;
										/** The tracking URL that is mandatory when using a custom otherCarrier name. */
										trackingURL?: string | null;
									} | null;
									/** Object representing the return center’s address and contact details for processing returned shipments. */
									returnCenterAddress?: {
										/** Name of the person or facility receiving returned shipments at the return center. */
										name?: string | null;
										/** Primary street address line for the return center location. */
										address1?: string | null;
										/** A secondary street address, such as a suite, unit, or building number. */
										address2?: string | null;
										/** City where the return center is located. */
										city?: string | null;
										/** State or province where the return center is located. */
										state?: string | null;
										/** Postal or ZIP code for the return center’s address. */
										postalCode?: string | null;
										/** Country of the return center’s address, expressed in ISO 3166-1 alpha-2 format. */
										country?: string | null;
										/** Daytime contact phone number for the return center. */
										dayPhone?: string | null;
										/** Email address for inquiries or notifications related to returned shipments. */
										emailId?: string | null;
									} | null;
									/** Container for multi-package tracking returned in the order response. This is populated only if it is multibox shipment */
									trackingPackages?: {
										/** List of packages in this shipment. */
										trackingPackage?: Array<{
											/** Advanced shipping notice information. */
											asn?: {
												packageASN?: string | null;
												palletASN?: string | null;
											} | null;
											/** Representing the exact date and time the package was shipped. */
											shipDateTime?: number | string | null;
											carrierName?: WalmartGetallreleasedordersShippingCarrierNameType | null;
											/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
											methodCode?: string | null;
											/** Carrier method code with which the shipping is done. */
											carrierMethodCode?: number | string | null;
											/** Alphanumeric identifier assigned by the carrier to track the shipment. */
											trackingNumber?: string | null;
											/** URL where the shipment status can be tracked online. */
											trackingURL?: string | null;
										}> | null;
									} | null;
								}> | null;
							} | null;
							/** The ID of the return order, used to process a full refund. */
							returnOrderId?: string | null;
							/** Details about any partial refund on the order */
							refund?: {
								/** The unique identifier of a specific transaction refund. */
								refundId?: string | null;
								/** Notes explaining the reason or context for the refund. */
								refundComments?: string | null;
								/** Object specifying the monetary components of the refund (such as item cost, tax or shipping). */
								refundCharges?: {
									/** List of monetary charge components for a refund transaction, where each item specifies a refund amount and the reason for the refund. */
									refundCharge?: Array<{
										/** Code or short text indicating why this refund component is being issued, following Walmart’s refund reason conventions. */
										refundReason?: string | null;
										/** Container object grouping the details of a single monetary charge component. */
										charge?: {
											/** Type of charge being refunded or assessed. Must be either `PRODUCT` (for item price–related charges) or `SHIPPING` (for shipping fees). */
											chargeType?: string | null;
											/** Specific name of the charge. For `PRODUCT` charges use `ItemPrice` (or `SubscriptionDiscount` for discounted subscription orders); for `SHIPPING` charges use `Shipping`. */
											chargeName?: string | null;
											/** Monetary amount details for this charge component. */
											chargeAmount?: {
												/** ISO 4217 currency code for this charge (such as `USD`). */
												currency?: string | null;
												/** Numeric value of the charge in the specified currency (such as 9.99). */
												amount?: number | string | null;
											} | null;
											/** Object containing tax details for the charge, including the tax name and its monetary amount. */
											tax?: {
												/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
												taxName?: string | null;
												/** Monetary amount details for this charge component. */
												taxAmount?: {
													/** ISO 4217 currency code for this charge (such as `USD`). */
													currency?: string | null;
													/** Numeric value of the charge in the specified currency (such as 9.99). */
													amount?: number | string | null;
												} | null;
											} | null;
											/** Taxes and other fees for this charge. Same structure as `tax`. */
											taxAndOtherFees?: {
												/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
												taxName?: string | null;
												/** Monetary amount details for this charge component. */
												taxAmount?: {
													/** ISO 4217 currency code for this charge (such as `USD`). */
													currency?: string | null;
													/** Numeric value of the charge in the specified currency (such as 9.99). */
													amount?: number | string | null;
												} | null;
											} | null;
										} | null;
									}> | null;
								} | null;
							} | null;
							/** Ship method stamped at order line level when order is placed */
							originalCarrierMethod?: string | null;
							/** Reference line ID */
							referenceLineId?: string | null;
							/** fulfillment information */
							fulfillment?: {
								/** Example : `S2H`, `S2S`, etc. */
								fulfillmentOption?: string | null;
								/** Example : `Value`, `Expedited`, `Standard`, `Rush`, etc. */
								shipMethod?: string | null;
								/** Store ID */
								storeId?: string | null;
								/** Gives pick up datetime information */
								pickUpDateTime?: number | string | null;
								/** Gives pick up by information */
								pickUpBy?: string | null;
								/** Gives shipping program information. Examples: `TWO_DAY`, `THREE_DAY`. */
								shippingProgramType?: string | null;
							} | null;
							/** Unique identifier assigned by a manufacturer for an individual item. This number helps with record-keeping, accuracy and compliance in tracking the item. */
							serialNumbers?: Array<string> | null;
							intentToCancel?: string | null;
							/** Sets ConfigID for Personalised orders */
							configId?: string | null;
							/** Seller-defined order ID (max 30 characters). Walmart prints this ID on return labels so the seller can reference the sales order. */
							sellerOrderId?: string | null;
							/** Additional attributes associated with the order line that are not captured in standard fields. */
							miscAttributes?: {
								/** An additional attribute associated with the order line that is not captured in the standard fields. */
								miscAttribute?: Array<WalmartGetallreleasedordersMiscAttributeGroup> | null;
							} | null;
						}> | null;
					} | null;
					/** Payment types */
					paymentTypes?: Array<string> | null;
					/** Order summary */
					orderSummary?: {
						totalAmount?: {
							currencyAmount?: number | string | null;
							currencyUnit?: string | null;
						} | null;
						orderSubTotals?: Array<{
							subTotalType?: string | null;
							totalAmount?: {
								currencyAmount?: number | string | null;
								currencyUnit?: string | null;
							} | null;
						}> | null;
					} | null;
					/** List of pickup persons */
					pickupPersons?: Array<{
						name?: {
							completeName?: string | null;
							firstName?: string | null;
							middleName?: string | null;
							lastName?: string | null;
							generalSuffix?: string | null;
							maturitySuffix?: string | null;
							titleOfRespect?: string | null;
							empty?: boolean | null;
						} | null;
						phone?: {
							id?: string | null;
							areaCode?: string | null;
							extension?: string | null;
							completeNumber?: string | null;
							type?: string | null;
							subscriberNumber?: string | null;
							countryCode?: string | null;
							phoneValidity?: {
								validationType?: string | null;
								validationStatus?: string | null;
								validatedDate?: string | null;
								validatedBy?: string | null;
							} | null;
						} | null;
					}> | null;
					/** Specifies the type of `shipNode` */
					shipNode?: {
						/** Specifies the type of `shipNode`. Allowed values are `sellerFulfilled`, `WFSFulfilled` and `3PLFulfilled`. */
						type?: string | null;
						/** Specifies the name of the recommended ship node for order fulfillment. */
						name?: string | null;
						/** Specifies the ID of the recommended ship node for order fulfillment. */
						id?: string | null;
					} | null;
				}> | null;
			} | null;
		} | null;
	};
	'orders.refundLines': {
		/** Information about the purchase order */
		order?: {
			/** A unique ID associated with the seller's purchase order */
			purchaseOrderId?: string | null;
			/** A unique ID associated with the sales order for specified customer */
			customerOrderId?: string | null;
			/** The email address of the customer for the sales order */
			customerEmailId?: string | null;
			/** Specifies if the order is a regular order , replacement order or preorder. Possible values are `REGULAR` , `REPLACEMENT` or `PREORDER`. Provided in response only if query parameter `replacementInfo=true`. */
			orderType?: string | null;
			/** customer order ID of the original customer order on which the replacement is created. */
			originalCustomerOrderID?: string | null;
			/** The date the customer submitted the sales order, in Unix epoch format. */
			orderDate?: number | string | null;
			/** Unique ID associated with the specified buyer */
			buyerId?: string | null;
			/** Mart information */
			mart?: string | null;
			/** Indicates a guest customer */
			isGuest?: boolean | null;
			/** The shipping information provided by the customer to the seller */
			shippingInfo?: {
				/** The customer's phone number */
				phone?: string | null;
				/** The estimated time and date for the delivery of the item, in Unix epoch format. */
				estimatedDeliveryDate?: number | string | null;
				/** The estimated time and date when the item will be shipped, in Unix epoch format. */
				estimatedShipDate?: number | string | null;
				/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
				methodCode?: string | null;
				/** The shipping information provided by the customer to the seller */
				postalAddress?: {
					/** The person or place on the shipping address */
					name?: string | null;
					/** The first line of the shipping address */
					address1?: string | null;
					/** The second line of the shipping address */
					address2?: string | null;
					/** The city of the shipping address */
					city?: string | null;
					/** The state of the shipping address */
					state?: string | null;
					/** The zip code of the shipping address */
					postalCode?: string | null;
					/** The country of the shipping address */
					country?: string | null;
					/** The address type, example: `RESIDENTIAL` */
					addressType?: string | null;
				} | null;
				/** The carrier method name can be one of the following: `FEDEX_HOME_DELIVERY`, `FEDEX_EXPRESS`, `FEDEX_2DAY_EXPRESS`, `FEDEX_OVERNIGHT`, `FEDEX_GROUND_ECONOMY`, `UPS_GROUND`, `UPS_3DAY_SELECT`, `UPS_2DAY_AIR`, `UPS_NEXTDAY_AIR`, `UPS_SUREPOST`, `USPS_GROUND`, `USPS_PRIORITY_MAIL` or… */
				carrierMethodName?: string | null;
			} | null;
			/** A list of order lines in the order */
			orderLines?: {
				/** A list of order lines in the order */
				orderLine?: Array<{
					/** Identifier of the specific order line to be cancelled. */
					lineNumber?: string | null;
					/** The information for the item on the orderLine */
					item?: {
						/** The name of the product associated with the line item. Example: 'Kenmore CF1' or '2086883 Canister Secondary Filter Generic 2 Pack' */
						productName?: string | null;
						/** An arbitrary alphanumeric unique ID, assigned to each item in the item file */
						sku?: string | null;
						/** Information about the condition of the product. */
						condition?: string | null;
						/** Optional. Web URL for the image of the item. */
						imageUrl?: string | null;
						/** Optional. Weight information for the item. */
						weight?: {
							/** Numerical amount of weight parameter. */
							value?: string | null;
							/** Standard value of measurement of the item. Example: `Pounds` */
							unit?: string | null;
						} | null;
					} | null;
					/** Information relating to the charge for the orderLine */
					charges?: {
						/** Information relating to the charge for the orderLine */
						charge?: Array<{
							/** Type of charge being refunded or assessed. Must be either `PRODUCT` (for item price–related charges) or `SHIPPING` (for shipping fees). */
							chargeType?: string | null;
							/** Specific name of the charge. For `PRODUCT` charges use `ItemPrice` (or `SubscriptionDiscount` for discounted subscription orders); for `SHIPPING` charges use `Shipping`. */
							chargeName?: string | null;
							/** Monetary amount details for this charge component. */
							chargeAmount?: {
								/** ISO 4217 currency code for this charge (such as `USD`). */
								currency?: string | null;
								/** Numeric value of the charge in the specified currency (such as 9.99). */
								amount?: number | string | null;
							} | null;
							/** Object containing tax details for the charge, including the tax name and its monetary amount. */
							tax?: {
								/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
								taxName?: string | null;
								/** Monetary amount details for this charge component. */
								taxAmount?: {
									/** ISO 4217 currency code for this charge (such as `USD`). */
									currency?: string | null;
									/** Numeric value of the charge in the specified currency (such as 9.99). */
									amount?: number | string | null;
								} | null;
							} | null;
							/** Taxes and other fees for this charge. Same structure as `tax`. */
							taxAndOtherFees?: {
								/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
								taxName?: string | null;
								/** Monetary amount details for this charge component. */
								taxAmount?: {
									/** ISO 4217 currency code for this charge (such as `USD`). */
									currency?: string | null;
									/** Numeric value of the charge in the specified currency (such as 9.99). */
									amount?: number | string | null;
								} | null;
							} | null;
						}> | null;
					} | null;
					/** Object detailing the count of units for a given status update, including the unit of measurement and the corresponding quantity. */
					orderLineQuantity?: {
						/** Unit of measure for the status quantity (such as `EACH` or `EA`), defining how the amount is counted. */
						unitOfMeasurement?: string | null;
						/** Numeric value representing how many units fall into the specified status category. */
						amount?: string | null;
					} | null;
					/** The date shown on the recent order status */
					statusDate?: number | string | null;
					/** A list of statuses for the Order line */
					orderLineStatuses?: {
						/** Array of status update objects, each describing a cancellation status change. */
						orderLineStatus?: Array<{
							/** Should be `Created` */
							status?: string | null;
							/** Object detailing the count of units for a given status update, including the unit of measurement and the corresponding quantity. */
							statusQuantity?: {
								/** Unit of measure for the status quantity (such as `EACH` or `EA`), defining how the amount is counted. */
								unitOfMeasurement?: string | null;
								/** Numeric value representing how many units fall into the specified status category. */
								amount?: string | null;
							} | null;
							/** If order is cancelled, cancellationReason will explain the reason */
							cancellationReason?: string | null;
							/** Object containing shipment and tracking details for the package, including carrier information, shipping method, shipment timestamp, tracking number, and optional tracking URL. */
							trackingInfo?: {
								/** Timestamp in UNIX epoch (int64) format representing the exact date and time the package was shipped. */
								shipDateTime?: number | string | null;
								carrierName?: WalmartRefundorderlinesShippingCarrierNameType | null;
								/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
								methodCode?: string | null;
								/** Current alphanumeric identifier assigned by the carrier, used to update the purchase order’s tracking status. */
								trackingNumber?: string | null;
								/** The tracking URL that is mandatory when using a custom otherCarrier name. */
								trackingURL?: string | null;
							} | null;
							/** Object representing the return center’s address and contact details for processing returned shipments. */
							returnCenterAddress?: {
								/** Name of the person or facility receiving returned shipments at the return center. */
								name?: string | null;
								/** Primary street address line for the return center location. */
								address1?: string | null;
								/** A secondary street address, such as a suite, unit, or building number. */
								address2?: string | null;
								/** City where the return center is located. */
								city?: string | null;
								/** State or province where the return center is located. */
								state?: string | null;
								/** Postal or ZIP code for the return center’s address. */
								postalCode?: string | null;
								/** Country of the return center’s address, expressed in ISO 3166-1 alpha-2 format. */
								country?: string | null;
								/** Daytime contact phone number for the return center. */
								dayPhone?: string | null;
								/** Email address for inquiries or notifications related to returned shipments. */
								emailId?: string | null;
							} | null;
						}> | null;
					} | null;
					/** The ID of the return order, used to process a full refund. */
					returnOrderId?: string | null;
					/** Details about any partial refund on the order */
					refund?: {
						/** The unique identifier of a specific transaction refund. */
						refundId?: string | null;
						/** Notes explaining the reason or context for the refund. */
						refundComments?: string | null;
						/** Object specifying the monetary components of the refund (such as item cost, tax or shipping). */
						refundCharges?: {
							/** List of monetary charge components for a refund transaction, where each item specifies a refund amount and the reason for the refund. */
							refundCharge?: Array<{
								/** Code or short text indicating why this refund component is being issued, following Walmart’s refund reason conventions. */
								refundReason?: string | null;
								/** Container object grouping the details of a single monetary charge component. */
								charge?: {
									/** Type of charge being refunded or assessed. Must be either `PRODUCT` (for item price–related charges) or `SHIPPING` (for shipping fees). */
									chargeType?: string | null;
									/** Specific name of the charge. For `PRODUCT` charges use `ItemPrice` (or `SubscriptionDiscount` for discounted subscription orders); for `SHIPPING` charges use `Shipping`. */
									chargeName?: string | null;
									/** Monetary amount details for this charge component. */
									chargeAmount?: {
										/** ISO 4217 currency code for this charge (such as `USD`). */
										currency?: string | null;
										/** Numeric value of the charge in the specified currency (such as 9.99). */
										amount?: number | string | null;
									} | null;
									/** Object containing tax details for the charge, including the tax name and its monetary amount. */
									tax?: {
										/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
										taxName?: string | null;
										/** Monetary amount details for this charge component. */
										taxAmount?: {
											/** ISO 4217 currency code for this charge (such as `USD`). */
											currency?: string | null;
											/** Numeric value of the charge in the specified currency (such as 9.99). */
											amount?: number | string | null;
										} | null;
									} | null;
									/** Taxes and other fees for this charge. Same structure as `tax`. */
									taxAndOtherFees?: {
										/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
										taxName?: string | null;
										/** Monetary amount details for this charge component. */
										taxAmount?: {
											/** ISO 4217 currency code for this charge (such as `USD`). */
											currency?: string | null;
											/** Numeric value of the charge in the specified currency (such as 9.99). */
											amount?: number | string | null;
										} | null;
									} | null;
								} | null;
							}> | null;
						} | null;
					} | null;
					/** Ship method stamped at order line level when order is placed */
					originalCarrierMethod?: string | null;
					/** Reference line ID */
					referenceLineId?: string | null;
					/** fulfillment information */
					fulfillment?: {
						/** Example : `S2H`, `S2S`, etc. */
						fulfillmentOption?: string | null;
						/** Example : `Value`, `Expedited`, `Standard`, `Rush`, etc. */
						shipMethod?: string | null;
						/** Store ID */
						storeId?: string | null;
						/** Gives pick up datetime information */
						pickUpDateTime?: number | string | null;
						/** Gives pick up by information */
						pickUpBy?: string | null;
						/** Gives shipping program information. Examples: `TWO_DAY`, `THREE_DAY`. */
						shippingProgramType?: string | null;
					} | null;
					/** Unique identifier assigned by a manufacturer for an individual item. This number helps with record-keeping, accuracy and compliance in tracking the item. */
					serialNumbers?: Array<string> | null;
					intentToCancel?: string | null;
					/** Sets ConfigID for Personalised orders */
					configId?: string | null;
					/** Seller-defined order ID (max 30 characters). Walmart prints this ID on return labels so the seller can reference the sales order. */
					sellerOrderId?: string | null;
					/** Additional attributes associated with the order line that are not captured in standard fields. */
					miscAttributes?: {
						/** An additional attribute associated with the order line that is not captured in the standard fields. */
						miscAttribute?: Array<WalmartRefundorderlinesMiscAttributeGroup> | null;
					} | null;
				}> | null;
			} | null;
			/** Payment types */
			paymentTypes?: Array<string> | null;
			/** Order summary */
			orderSummary?: {
				totalAmount?: {
					currencyAmount?: number | string | null;
					currencyUnit?: string | null;
				} | null;
				orderSubTotals?: Array<{
					subTotalType?: string | null;
					totalAmount?: {
						currencyAmount?: number | string | null;
						currencyUnit?: string | null;
					} | null;
				}> | null;
			} | null;
			/** List of pickup persons */
			pickupPersons?: Array<{
				name?: {
					completeName?: string | null;
					firstName?: string | null;
					middleName?: string | null;
					lastName?: string | null;
					generalSuffix?: string | null;
					maturitySuffix?: string | null;
					titleOfRespect?: string | null;
					empty?: boolean | null;
				} | null;
				phone?: {
					id?: string | null;
					areaCode?: string | null;
					extension?: string | null;
					completeNumber?: string | null;
					type?: string | null;
					subscriberNumber?: string | null;
					countryCode?: string | null;
					phoneValidity?: {
						validationType?: string | null;
						validationStatus?: string | null;
						validatedDate?: string | null;
						validatedBy?: string | null;
					} | null;
				} | null;
			}> | null;
			/** Specifies the type of `shipNode` */
			shipNode?: {
				/** Specifies the type of `shipNode`. Allowed values are `sellerFulfilled`, `WFSFulfilled` and `3PLFulfilled`. */
				type?: string | null;
				/** Specifies the name of the recommended ship node for order fulfillment. */
				name?: string | null;
				/** Specifies the ID of the recommended ship node for order fulfillment. */
				id?: string | null;
			} | null;
		} | null;
	};
	'orders.shipLines': {
		/** Information about the purchase order */
		order?: {
			/** A unique ID associated with the seller's purchase order */
			purchaseOrderId?: string | null;
			/** A unique ID associated with the sales order for specified customer */
			customerOrderId?: string | null;
			/** The email address of the customer for the sales order */
			customerEmailId?: string | null;
			/** Specifies if the order is a regular order , replacement order or preorder. Possible values are `REGULAR` , `REPLACEMENT` or `PREORDER`. Provided in response only if query parameter `replacementInfo=true`. */
			orderType?: string | null;
			/** customer order ID of the original customer order on which the replacement is created. */
			originalCustomerOrderID?: string | null;
			/** The date the customer submitted the sales order, in Unix epoch format. */
			orderDate?: number | string | null;
			/** Unique ID associated with the specified buyer */
			buyerId?: string | null;
			/** Mart information */
			mart?: string | null;
			/** Indicates a guest customer */
			isGuest?: boolean | null;
			/** The shipping information provided by the customer to the seller */
			shippingInfo?: {
				/** The customer's phone number */
				phone?: string | null;
				/** The estimated time and date for the delivery of the item, in Unix epoch format. */
				estimatedDeliveryDate?: number | string | null;
				/** The estimated time and date when the item will be shipped, in Unix epoch format. */
				estimatedShipDate?: number | string | null;
				/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
				methodCode?: string | null;
				/** The shipping information provided by the customer to the seller */
				postalAddress?: {
					/** The person or place on the shipping address */
					name?: string | null;
					/** The first line of the shipping address */
					address1?: string | null;
					/** The second line of the shipping address */
					address2?: string | null;
					/** The city of the shipping address */
					city?: string | null;
					/** The state of the shipping address */
					state?: string | null;
					/** The zip code of the shipping address */
					postalCode?: string | null;
					/** The country of the shipping address */
					country?: string | null;
					/** The address type, example: `RESIDENTIAL` */
					addressType?: string | null;
				} | null;
				/** The carrier method name can be one of the following: `FEDEX_HOME_DELIVERY`, `FEDEX_EXPRESS`, `FEDEX_2DAY_EXPRESS`, `FEDEX_OVERNIGHT`, `FEDEX_GROUND_ECONOMY`, `UPS_GROUND`, `UPS_3DAY_SELECT`, `UPS_2DAY_AIR`, `UPS_NEXTDAY_AIR`, `UPS_SUREPOST`, `USPS_GROUND`, `USPS_PRIORITY_MAIL` or… */
				carrierMethodName?: string | null;
			} | null;
			/** A list of order lines in the order */
			orderLines?: {
				/** A list of order lines in the order */
				orderLine?: Array<{
					/** Identifier of the specific order line to be cancelled. */
					lineNumber?: string | null;
					/** The information for the item on the orderLine */
					item?: {
						/** The name of the product associated with the line item. Example: 'Kenmore CF1' or '2086883 Canister Secondary Filter Generic 2 Pack' */
						productName?: string | null;
						/** An arbitrary alphanumeric unique ID, assigned to each item in the item file */
						sku?: string | null;
						/** Information about the condition of the product. */
						condition?: string | null;
						/** Optional. Web URL for the image of the item. */
						imageUrl?: string | null;
						/** Optional. Weight information for the item. */
						weight?: {
							/** Numerical amount of weight parameter. */
							value?: string | null;
							/** Standard value of measurement of the item. Example: `Pounds` */
							unit?: string | null;
						} | null;
					} | null;
					/** Information relating to the charge for the orderLine */
					charges?: {
						/** Information relating to the charge for the orderLine */
						charge?: Array<{
							/** Type of charge being refunded or assessed. Must be either `PRODUCT` (for item price–related charges) or `SHIPPING` (for shipping fees). */
							chargeType?: string | null;
							/** Specific name of the charge. For `PRODUCT` charges use `ItemPrice` (or `SubscriptionDiscount` for discounted subscription orders); for `SHIPPING` charges use `Shipping`. */
							chargeName?: string | null;
							/** Monetary amount details for this charge component. */
							chargeAmount?: {
								/** ISO 4217 currency code for this charge (such as `USD`). */
								currency?: string | null;
								/** Numeric value of the charge in the specified currency (such as 9.99). */
								amount?: number | string | null;
							} | null;
							/** Object containing tax details for the charge, including the tax name and its monetary amount. */
							tax?: {
								/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
								taxName?: string | null;
								/** Monetary amount details for this charge component. */
								taxAmount?: {
									/** ISO 4217 currency code for this charge (such as `USD`). */
									currency?: string | null;
									/** Numeric value of the charge in the specified currency (such as 9.99). */
									amount?: number | string | null;
								} | null;
							} | null;
							/** Taxes and other fees for this charge. Same structure as `tax`. */
							taxAndOtherFees?: {
								/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
								taxName?: string | null;
								/** Monetary amount details for this charge component. */
								taxAmount?: {
									/** ISO 4217 currency code for this charge (such as `USD`). */
									currency?: string | null;
									/** Numeric value of the charge in the specified currency (such as 9.99). */
									amount?: number | string | null;
								} | null;
							} | null;
						}> | null;
					} | null;
					/** Object detailing the count of units for a given status update, including the unit of measurement and the corresponding quantity. */
					orderLineQuantity?: {
						/** Unit of measure for the status quantity (such as `EACH` or `EA`), defining how the amount is counted. */
						unitOfMeasurement?: string | null;
						/** Numeric value representing how many units fall into the specified status category. */
						amount?: string | null;
					} | null;
					/** The date shown on the recent order status */
					statusDate?: number | string | null;
					/** A list of statuses for the Order line */
					orderLineStatuses?: {
						/** Array of status update objects, each describing a cancellation status change. */
						orderLineStatus?: Array<{
							/** Should be `Created` */
							status?: string | null;
							/** Object detailing the count of units for a given status update, including the unit of measurement and the corresponding quantity. */
							statusQuantity?: {
								/** Unit of measure for the status quantity (such as `EACH` or `EA`), defining how the amount is counted. */
								unitOfMeasurement?: string | null;
								/** Numeric value representing how many units fall into the specified status category. */
								amount?: string | null;
							} | null;
							/** If order is cancelled, cancellationReason will explain the reason */
							cancellationReason?: string | null;
							/** Object containing shipment and tracking details for the package, including carrier information, shipping method, shipment timestamp, tracking number, and optional tracking URL. */
							trackingInfo?: {
								/** Timestamp in UNIX epoch (int64) format representing the exact date and time the package was shipped. */
								shipDateTime?: number | string | null;
								carrierName?: WalmartShippingupdatesShippingCarrierNameType | null;
								/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
								methodCode?: string | null;
								/** Current alphanumeric identifier assigned by the carrier, used to update the purchase order’s tracking status. */
								trackingNumber?: string | null;
								/** The tracking URL that is mandatory when using a custom otherCarrier name. */
								trackingURL?: string | null;
							} | null;
							/** Object representing the return center’s address and contact details for processing returned shipments. */
							returnCenterAddress?: {
								/** Name of the person or facility receiving returned shipments at the return center. */
								name?: string | null;
								/** Primary street address line for the return center location. */
								address1?: string | null;
								/** A secondary street address, such as a suite, unit, or building number. */
								address2?: string | null;
								/** City where the return center is located. */
								city?: string | null;
								/** State or province where the return center is located. */
								state?: string | null;
								/** Postal or ZIP code for the return center’s address. */
								postalCode?: string | null;
								/** Country of the return center’s address, expressed in ISO 3166-1 alpha-2 format. */
								country?: string | null;
								/** Daytime contact phone number for the return center. */
								dayPhone?: string | null;
								/** Email address for inquiries or notifications related to returned shipments. */
								emailId?: string | null;
							} | null;
						}> | null;
					} | null;
					/** The ID of the return order, used to process a full refund. */
					returnOrderId?: string | null;
					/** Details about any partial refund on the order */
					refund?: {
						/** The unique identifier of a specific transaction refund. */
						refundId?: string | null;
						/** Notes explaining the reason or context for the refund. */
						refundComments?: string | null;
						/** Object specifying the monetary components of the refund (such as item cost, tax or shipping). */
						refundCharges?: {
							/** List of monetary charge components for a refund transaction, where each item specifies a refund amount and the reason for the refund. */
							refundCharge?: Array<{
								/** Code or short text indicating why this refund component is being issued, following Walmart’s refund reason conventions. */
								refundReason?: string | null;
								/** Container object grouping the details of a single monetary charge component. */
								charge?: {
									/** Type of charge being refunded or assessed. Must be either `PRODUCT` (for item price–related charges) or `SHIPPING` (for shipping fees). */
									chargeType?: string | null;
									/** Specific name of the charge. For `PRODUCT` charges use `ItemPrice` (or `SubscriptionDiscount` for discounted subscription orders); for `SHIPPING` charges use `Shipping`. */
									chargeName?: string | null;
									/** Monetary amount details for this charge component. */
									chargeAmount?: {
										/** ISO 4217 currency code for this charge (such as `USD`). */
										currency?: string | null;
										/** Numeric value of the charge in the specified currency (such as 9.99). */
										amount?: number | string | null;
									} | null;
									/** Object containing tax details for the charge, including the tax name and its monetary amount. */
									tax?: {
										/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
										taxName?: string | null;
										/** Monetary amount details for this charge component. */
										taxAmount?: {
											/** ISO 4217 currency code for this charge (such as `USD`). */
											currency?: string | null;
											/** Numeric value of the charge in the specified currency (such as 9.99). */
											amount?: number | string | null;
										} | null;
									} | null;
									/** Taxes and other fees for this charge. Same structure as `tax`. */
									taxAndOtherFees?: {
										/** Name of the tax applied to this charge (such as sales tax), identifying the tax type. */
										taxName?: string | null;
										/** Monetary amount details for this charge component. */
										taxAmount?: {
											/** ISO 4217 currency code for this charge (such as `USD`). */
											currency?: string | null;
											/** Numeric value of the charge in the specified currency (such as 9.99). */
											amount?: number | string | null;
										} | null;
									} | null;
								} | null;
							}> | null;
						} | null;
					} | null;
					/** Ship method stamped at order line level when order is placed */
					originalCarrierMethod?: string | null;
					/** Reference line ID */
					referenceLineId?: string | null;
					/** fulfillment information */
					fulfillment?: {
						/** Example : `S2H`, `S2S`, etc. */
						fulfillmentOption?: string | null;
						/** Example : `Value`, `Expedited`, `Standard`, `Rush`, etc. */
						shipMethod?: string | null;
						/** Store ID */
						storeId?: string | null;
						/** Gives pick up datetime information */
						pickUpDateTime?: number | string | null;
						/** Gives pick up by information */
						pickUpBy?: string | null;
						/** Gives shipping program information. Examples: `TWO_DAY`, `THREE_DAY`. */
						shippingProgramType?: string | null;
					} | null;
					/** Unique identifier assigned by a manufacturer for an individual item. This number helps with record-keeping, accuracy and compliance in tracking the item. */
					serialNumbers?: Array<string> | null;
					intentToCancel?: string | null;
					/** Sets ConfigID for Personalised orders */
					configId?: string | null;
					/** Seller-defined order ID (max 30 characters). Walmart prints this ID on return labels so the seller can reference the sales order. */
					sellerOrderId?: string | null;
					/** Additional attributes associated with the order line that are not captured in standard fields. */
					miscAttributes?: {
						/** An additional attribute associated with the order line that is not captured in the standard fields. */
						miscAttribute?: Array<WalmartShippingupdatesMiscAttributeGroup> | null;
					} | null;
				}> | null;
			} | null;
			/** Payment types */
			paymentTypes?: Array<string> | null;
			/** Order summary */
			orderSummary?: {
				totalAmount?: {
					currencyAmount?: number | string | null;
					currencyUnit?: string | null;
				} | null;
				orderSubTotals?: Array<{
					subTotalType?: string | null;
					totalAmount?: {
						currencyAmount?: number | string | null;
						currencyUnit?: string | null;
					} | null;
				}> | null;
			} | null;
			/** List of pickup persons */
			pickupPersons?: Array<{
				name?: {
					completeName?: string | null;
					firstName?: string | null;
					middleName?: string | null;
					lastName?: string | null;
					generalSuffix?: string | null;
					maturitySuffix?: string | null;
					titleOfRespect?: string | null;
					empty?: boolean | null;
				} | null;
				phone?: {
					id?: string | null;
					areaCode?: string | null;
					extension?: string | null;
					completeNumber?: string | null;
					type?: string | null;
					subscriberNumber?: string | null;
					countryCode?: string | null;
					phoneValidity?: {
						validationType?: string | null;
						validationStatus?: string | null;
						validatedDate?: string | null;
						validatedBy?: string | null;
					} | null;
				} | null;
			}> | null;
			/** Specifies the type of `shipNode` */
			shipNode?: {
				/** Specifies the type of `shipNode`. Allowed values are `sellerFulfilled`, `WFSFulfilled` and `3PLFulfilled`. */
				type?: string | null;
				/** Specifies the name of the recommended ship node for order fulfillment. */
				name?: string | null;
				/** Specifies the ID of the recommended ship node for order fulfillment. */
				id?: string | null;
			} | null;
		} | null;
	};
	'payments.downloadReconciliation': FileOutput;
	'payments.downloadReconciliationV1': FileOutput;
	'payments.downloadTaxForm': FileOutput;
	'payments.getPerformance': {
		statusCode?: number | string | null;
		status?: string | null;
		error?: string | null;
		partnerId?: string | null;
		/** Performance metrics keyed by reporting period (7DAY, 14DAY, 30DAY, 60DAY, 90DAY). */
		payload?: {
			'7DAY'?: {
				refundRateSellerFault?: number | string | null;
				refundRateCustomerFault?: number | string | null;
				ots?: number | string | null;
				otd?: number | string | null;
				vtr?: number | string | null;
				cancellationSellerFault?: number | string | null;
				cancellationCustomerFault?: number | string | null;
			} | null;
			'14DAY'?: {
				refundRateSellerFault?: number | string | null;
				refundRateCustomerFault?: number | string | null;
				ots?: number | string | null;
				otd?: number | string | null;
				vtr?: number | string | null;
				cancellationSellerFault?: number | string | null;
				cancellationCustomerFault?: number | string | null;
			} | null;
			'30DAY'?: {
				refundRateSellerFault?: number | string | null;
				refundRateCustomerFault?: number | string | null;
				ots?: number | string | null;
				otd?: number | string | null;
				vtr?: number | string | null;
				cancellationSellerFault?: number | string | null;
				cancellationCustomerFault?: number | string | null;
			} | null;
			'60DAY'?: {
				refundRateSellerFault?: number | string | null;
				refundRateCustomerFault?: number | string | null;
				ots?: number | string | null;
				otd?: number | string | null;
				vtr?: number | string | null;
				cancellationSellerFault?: number | string | null;
				cancellationCustomerFault?: number | string | null;
			} | null;
			'90DAY'?: {
				refundRateSellerFault?: number | string | null;
				refundRateCustomerFault?: number | string | null;
				ots?: number | string | null;
				otd?: number | string | null;
				vtr?: number | string | null;
				cancellationSellerFault?: number | string | null;
				cancellationCustomerFault?: number | string | null;
			} | null;
		} | null;
	};
	'payments.getReconciliation': {
		/** content of the CSV file in the list format, each element in the list represents the row in CSV file. */
		reportData?: Array<{
			/** Indicates whether the reconciliation report row contains no data. */
			empty?: boolean | null;
		}> | null;
		/** this field will be used in subsequent calls to fetch next set of records. */
		nextOffset?: number | string | null;
		/** records returned in the current response. */
		totalRecords?: number | string | null;
		/** Describes the total number of lines in the reconciliation report file. */
		description?: string | null;
	};
	'payments.getStatement': {
		statusCode?: number | string | null;
		status?: string | null;
		error?: string | null;
		partnerId?: string | null;
		payload?: {
			outstandingMCABalance?: number | string | null;
			sellerInfo?: {
				storeFrontUrl?: string | null;
				sellerStatus?: string | null;
				paymentStatus?: string | null;
				tenure?: number | string | null;
			} | null;
			accountSummary?: {
				openingBalance?: number | string | null;
				orderActivity?: number | string | null;
				walmartFulfillmentServices?: number | string | null;
				otherActivities?: number | string | null;
				reserve?: number | string | null;
				paidToYou?: number | string | null;
				closingBalance?: number | string | null;
				scheduledSettlementDate?: string | null;
				paymentProcessor?: string | null;
				settleCycle?: string | null;
				reserveToDate?: number | string | null;
				lastUpdatedDate?: string | null;
				holdAmt?: number | string | null;
				holdDates?: string | null;
			} | null;
			transactionDetails?: {
				saleAggregate?: {
					productPrice?: number | string | null;
					shipping?: number | string | null;
					netTaxCollected?: number | string | null;
					productTaxCollected?: number | string | null;
					shippingTaxCollected?: number | string | null;
					netTaxWithheld?: number | string | null;
					productTaxWithheld?: number | string | null;
					shippingTaxWithheld?: number | string | null;
					netFeeCollected?: number | string | null;
					netFeeWithheld?: number | string | null;
					netComm?: number | string | null;
					netPayable?: number | string | null;
					aboveCap?: number | string | null;
					wfsShipping?: number | string | null;
					wfsShipppingTax?: number | string | null;
					totalBaseCommission?: number | string | null;
					commissionSavings?: number | string | null;
				} | null;
				refundDetails?: {
					productPrice?: number | string | null;
					shipping?: number | string | null;
					netTaxCollected?: number | string | null;
					productTaxCollected?: number | string | null;
					shippingTaxCollected?: number | string | null;
					netTaxWithheld?: number | string | null;
					productTaxWithheld?: number | string | null;
					shippingTaxWithheld?: number | string | null;
					netFeeCollected?: number | string | null;
					netFeeWithheld?: number | string | null;
					netComm?: number | string | null;
					netPayable?: number | string | null;
					aboveCap?: number | string | null;
					wfsShipping?: number | string | null;
					wfsShipppingTax?: number | string | null;
					totalBaseCommission?: number | string | null;
					commissionSavings?: number | string | null;
				} | null;
				adjustmentAggregate?: {
					netPayable?: number | string | null;
					disputeSettlement?: number | string | null;
					returnShipServCharge?: number | string | null;
					returnHandlingServCharge?: number | string | null;
					fwdShippingServiceFee?: number | string | null;
				} | null;
				/** Contains Walmart Fulfillment Services fee and adjustment amounts. The listed fields are representative; additional numeric fee fields may be returned based on configuration. */
				wfs?: {
					netPayable?: number | string | null;
					wfsFullfillmentFee?: number | string | null;
					wfsStorageFee?: number | string | null;
					wfsInventoryRemovalFee?: number | string | null;
					wfsReturnShippingFee?: number | string | null;
					wfsAdjustment?: number | string | null;
					wfsFee?: number | string | null;
					inventoryRemovalOrder?: number | string | null;
					inventoryDisposalOrder?: number | string | null;
					wfsPrepServiceFee?: number | string | null;
				} | null;
				partnerTxns?: {
					netPayable?: number | string | null;
					advancePayment?: number | string | null;
				} | null;
			} | null;
		} | null;
	};
	'payments.listReconciliationDates': {
		/** All available report dates are returned */
		availableApReportDates?: Array<string> | null;
	};
	'payments.listReconciliationDatesV1': {
		/** All available report dates are returned */
		availableApReportDates?: Array<string> | null;
	};
	'payments.listTaxForms': {
		payload?: {
			/** Walmart partner identifier for the seller account. */
			partnerId?: string | null;
			/** List of yearly summaries with the tax forms issued for each payout year. */
			paymentProcessorSummary?: Array<{
				/** Payout year for which tax forms were generated, formatted as YYYY. */
				payoutYear?: string | null;
				/** Tax forms available for the specified payout year. */
				taxForms?: Array<{
					/** Tax form type, for example 1099-K. */
					formType?: string | null;
					/** Identifier of the generated tax form document. */
					formId?: string | null;
				}> | null;
			}> | null;
		} | null;
		/** Request outcome, for example OK. */
		status?: string | null;
	};
	'prices.assignStrategy': {
		feedId?: string | null;
	};
	'prices.createStrategy': {
		repricerStrategy?: string | null;
		strategyCollectionId?: string | null;
		enabled?: boolean | null;
		enableRepricerForPromotion?: boolean | null;
		restoreSellerPriceWithoutTarget?: boolean | null;
		enableBuyboxMeetExternal?: boolean | null;
		compareWith3pOfferOnly?: boolean | null;
		strategies?: Array<{
			strategyType?: string | null;
			adjustmentType?: string | null;
			adjustmentValue?: number | string | null;
		}> | null;
	};
	'prices.deleteStrategy': {
		message?: string | null;
	};
	'prices.enrollIncentives': {
		/** A unique ID, returned from the Bulk Upload API, used for tracking the feed file, */
		feedId?: string | null;
		additionalAttributes?: Record<string, WalmartJsonValue> | null;
		errors?: Record<string, WalmartJsonValue> | null;
	};
	'prices.enrollReducedFees': {
		/** A unique ID, returned from the Bulk Upload API, used for tracking the feed file. */
		feedId?: string | null;
		/** Your items were successfully enrolled in the Reduced Referral Fee incentives. */
		message?: string | null;
		additionalAttributes?: Record<string, WalmartJsonValue> | null;
		errors?: Record<string, WalmartJsonValue> | null;
	};
	'prices.getInsights': {
		pageContext?: {
			pageNo?: number | string | null;
			currentPageCount?: number | string | null;
			totalCount?: number | string | null;
			totalPages?: number | string | null;
		} | null;
		pricingInsightsResponseList?: Array<{
			itemName?: string | null;
			sku?: string | null;
			currentPrice?: number | string | null;
			buyBoxBasePrice?: number | string | null;
			buyBoxTotalPrice?: number | string | null;
			buyBoxWinRate?: string | null;
			competitorPrice?: number | string | null;
			comparisonPrice?: number | string | null;
			fulfillment?: string | null;
			inventoryCount?: number | string | null;
			repricerStrategyType?: string | null;
			repricerStrategyName?: string | null;
			repricerStatus?: string | null;
			repricerMinPrice?: number | string | null;
			repricerMaxPrice?: number | string | null;
			priceCompetitiveScore?: number | string | null;
			promoStatus?: string | null;
			potentialGmvLift?: number | string | null;
			gmv30?: number | string | null;
			inDemand?: boolean | null;
			priceDifferential?: string | null;
			traffic?: string | null;
			priceCompetitive?: boolean | null;
			reducedReferralStatus?: string | null;
			walmartFundedStatus?: string | null;
			/** Walmart's recommended price for the SKU. */
			suggestedPrice?: number | string | null;
			/** Signal that drove the price suggestion. For example, Buy Box price. */
			suggestedPriceDriver?: string | null;
		}> | null;
	};
	'prices.listIncentives': {
		/** Pagination metadata for the response. */
		pageContext?: {
			/** The current page number in the result set. */
			pageNo?: number | string | null;
			/** The number of items included in this page. */
			currentPageCount?: number | string | null;
			/** The total number of items matching the filter criteria. */
			totalCount?: number | string | null;
			/** The total number of pages available for the current query. */
			totalPages?: number | string | null;
		} | null;
		items?: Array<{
			/** Walmart item identifier. */
			itemId?: string | null;
			/** Name of the item. */
			productName?: string | null;
			/** Product detail page URL */
			productUrl?: string | null;
			/** Product image url */
			productImageUrl?: string | null;
			/** Seller SKU identifier for the item. */
			skuId?: string | null;
			/** Current offer price. */
			currentPrice?: number | string | null;
			/** Target price for the incentive, when applicable. */
			targetPrice?: number | string | null;
			/** Shipping charge associated with the offer. */
			shippingPrice?: number | string | null;
			/** Type of incentive applied to the item */
			incentiveType?: string | null;
			/** Standard referral fee amount before any reduction. */
			baseReferralFee?: number | string | null;
			/** Reduced referral fee amount, when eligible. */
			reducedReferralFee?: number | string | null;
			/** Specifies how the item was enrolled in the incentive. */
			enrollmentType?: string | null;
			/** Enrollment timestamp as epoch milliseconds, represented as a string. */
			enrollmentDate?: string | null;
			/** Current incentive status for the item. */
			incentiveStatus?: string | null;
			/** Available inventory quantity. */
			inventoryCount?: number | string | null;
			/** Incentive start timestamp as epoch milliseconds. */
			startDate?: string | null;
			/** Incentive end timestamp as epoch milliseconds. */
			expirationDate?: string | null;
			/** Unique identifier of the incentive, if applicable. */
			incentiveId?: string | null;
		}> | null;
	};
	'prices.listStrategies': {
		/** The total number of strategy collections returned by this request. */
		totalElements?: number | string | null;
		strategyCollections?: Array<{
			/** Name of the repricer strategy collection. */
			repricerStrategy?: string | null;
			/** Unique identifer of the repricer strategy collection. */
			strategyCollectionId?: string | null;
			/** Indicates whether this strategy collection is currently active. */
			enabled?: boolean | null;
			/** The number of items that are assigned to this strategy collection. */
			assignedCount?: number | string | null;
			/** If `true`, the repricer can operate during promotions. */
			enableRepricerForPromotion?: boolean | null;
			/** If `true`, revert to the seller price when no target or benchmark price is available. */
			restoreSellerPriceWithoutTarget?: boolean | null;
			/** If `true`, attempt to meet the external buy box price when applicable. */
			enableBuyboxMeetExternal?: boolean | null;
			/** If `true`, compare against third-party offers only. */
			compareWith3pOfferOnly?: boolean | null;
			strategies?: Array<{
				/** The type of pricing strategy used by this strategy. */
				strategyType?: string | null;
				/** Specifies how the price adjustment is applied. */
				adjustmentType?: string | null;
				/** Specifies the value by which you want your offer to beat other offers. */
				adjustmentValue?: number | string | null;
			}> | null;
		}> | null;
	};
	'prices.update': {
		errors?: Array<{
			code?: string | null;
			field?: string | null;
			description?: string | null;
			info?: string | null;
			severity?: string | null;
			category?: string | null;
			causes?: Array<{
				code?: string | null;
				field?: string | null;
				type?: string | null;
				description?: string | null;
			}> | null;
			errorIdentifiers?: Record<
				string,
				Record<string, WalmartJsonValue>
			> | null;
			component?: string | null;
			type?: string | null;
			serviceName?: string | null;
			gatewayErrorCategory?: string | null;
		}> | null;
		statusCode?: number | string | null;
		/** Marketplace name. Example: Walmart-US */
		mart?: string | null;
		/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
		sku?: string | null;
		/** A message of acknowledgement for a price update */
		message?: string | null;
	};
	'prices.updateBulk': {
		/** A unique ID, returned from the Bulk Upload API, used for tracking the feed file. */
		feedId?: string | null;
		additionalAttributes?: Record<string, WalmartJsonValue> | null;
		errors?: Record<string, WalmartJsonValue> | null;
	};
	'prices.updateCapEnrollment': {
		/** A unique ID that a user or seller uses for a marketplace. */
		martId?: string | null;
		statusInfo?: {
			/** A Boolean parameter that allows all sellers to completely enroll in or out of the Competitive Price Adjustment program */
			subsidyEnrolled?: boolean | null;
			/** A Boolean parameter that determines whether offer level subsidy setting override seller level subsidy setting */
			subsidyPreference?: boolean | null;
		} | null;
	};
	'prices.updateIncentives': {
		/** Effective global auto-enrollment setting after the update. `True` means the Walmart-funded incentives program is on for all items. */
		autoEnrollEnabled?: boolean | null;
		/** Indicates whether the preference control is locked (disabled) from further changes, typically for about 4 hours after a change. */
		isDisabled?: boolean | null;
	};
	'prices.updateStrategy': {
		repricerStrategy?: string | null;
		strategyCollectionId?: string | null;
		enabled?: boolean | null;
		enableRepricerForPromotion?: boolean | null;
		restoreSellerPriceWithoutTarget?: boolean | null;
		enableBuyboxMeetExternal?: boolean | null;
		compareWith3pOfferOnly?: boolean | null;
		strategies?: Array<{
			strategyType?: string | null;
			adjustmentType?: string | null;
			adjustmentValue?: number | string | null;
		}> | null;
	};
	'promotions.get': {
		payload?: {
			itemIdentifier?: {
				sku?: string | null;
				offerId?: string | null;
				itemId?: string | null;
				wpid?: string | null;
				productType?: string | null;
			} | null;
			pricingList?: {
				replaceAll?: boolean | null;
				pricing?: Array<{
					currentPrice?: {
						value?: {
							value?: string | null;
							currency?: string | null;
							amount?: number | string | null;
						} | null;
						uomType?: string | null;
						minValue?: {
							value?: string | null;
							currency?: string | null;
							amount?: number | string | null;
						} | null;
						maxValue?: {
							value?: string | null;
							currency?: string | null;
							amount?: number | string | null;
						} | null;
						perUnitValue?: {
							value?: string | null;
							currency?: string | null;
							amount?: number | string | null;
						} | null;
						minUnitValue?: {
							value?: string | null;
							currency?: string | null;
							amount?: number | string | null;
						} | null;
						maxUnitValue?: {
							value?: string | null;
							currency?: string | null;
							amount?: number | string | null;
						} | null;
					} | null;
					currentPriceType?: string | null;
					comparisonPrice?: {
						value?: {
							value?: string | null;
							currency?: string | null;
							amount?: number | string | null;
						} | null;
						uomType?: string | null;
						minValue?: {
							value?: string | null;
							currency?: string | null;
							amount?: number | string | null;
						} | null;
						maxValue?: {
							value?: string | null;
							currency?: string | null;
							amount?: number | string | null;
						} | null;
						perUnitValue?: {
							value?: string | null;
							currency?: string | null;
							amount?: number | string | null;
						} | null;
						minUnitValue?: {
							value?: string | null;
							currency?: string | null;
							amount?: number | string | null;
						} | null;
						maxUnitValue?: {
							value?: string | null;
							currency?: string | null;
							amount?: number | string | null;
						} | null;
					} | null;
					comparisonPriceType?: string | null;
					savingsAmount?: number | string | null;
					savingsPercent?: number | string | null;
					priceDisplayCodes?: {
						isClearance?: boolean | null;
						hidePriceForSOI?: Record<string, WalmartJsonValue> | null;
						submapType?: Record<string, WalmartJsonValue> | null;
						isRollback?: boolean | null;
						isReducedPrice?: boolean | null;
						isEligibleForAssociateDiscount?: Record<
							string,
							WalmartJsonValue
						> | null;
						isStrikethrough?: boolean | null;
					} | null;
					pickupDiscount?: {
						isPickUpDiscountEligible?: boolean | null;
						pickupDiscountAmt?: {
							value?: string | null;
							currency?: string | null;
							amount?: number | string | null;
						} | null;
					} | null;
					effectiveDate?: number | string | null;
					expirationDate?: number | string | null;
					processMode?: string | null;
					pid?: string | null;
				}> | null;
			} | null;
			maxSalesRetailPrice?: {
				value?: string | null;
				currency?: string | null;
				amount?: number | string | null;
			} | null;
			minAdvtPrice?: {
				value?: string | null;
				currency?: string | null;
				amount?: number | string | null;
			} | null;
			rebate?: {
				rebateAmt?: {
					value?: string | null;
					currency?: string | null;
					amount?: number | string | null;
				} | null;
				infoUrl?: string | null;
				rebateType?: string | null;
				startDate?: string | null;
				endDate?: string | null;
			} | null;
			additionalAttributes?: {
				additionalAttribute?: Array<{
					name?: string | null;
					value?: string | null;
				}> | null;
			} | null;
		} | null;
		header?: {
			headerAttributes?: Record<string, WalmartJsonValue> | null;
		} | null;
		status?: string | null;
	};
	'promotions.update': {
		errors?: Array<{
			code?: string | null;
			field?: string | null;
			description?: string | null;
			info?: string | null;
			severity?: string | null;
			category?: string | null;
			causes?: Array<{
				code?: string | null;
				field?: string | null;
				type?: string | null;
				description?: string | null;
			}> | null;
			errorIdentifiers?: Record<
				string,
				Record<string, WalmartJsonValue>
			> | null;
			component?: string | null;
			type?: string | null;
			serviceName?: string | null;
			gatewayErrorCategory?: string | null;
		}> | null;
		statusCode?: number | string | null;
		/** Marketplace name. Example: Walmart-US */
		mart?: string | null;
		/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
		sku?: string | null;
		/** Acknowledgement message for a price update. The site may take a few minutes to reflect changes. */
		message?: string | null;
	};
	'recommendations.getFulfillWithWfs': {
		status?: string | null;
		payload?: {
			recommendedItems?: Array<{
				/** The Global Trade Identification Number (GTIN) associated with the item. If you provide a 12-digit UPC rather than a GTIN, the GTIN will start with two 0s followed by the UPC. */
				gtin?: string | null;
				/** The unique identifier you as the seller have assigned to your item. */
				sku?: string | null;
				/** Unique identifier assigned by Walmart for each item. */
				itemId?: string | null;
				/** The company name or manufacturer of the item. */
				brand?: string | null;
				/** The name of the item. */
				itemName?: string | null;
				insights?:
					| (
							| Array<{
									/** The sales lift we predict you’ll see after your recommended items are converted, sent to WFS and made available to sell. */
									estimatedSalesLift?: number | string | null;
									/** The number of units Walmart suggests you send to WFS based on the item's forecasted sales demand. These suggestions are generated by algorithms considering several factors including past sales, seasonality, listing, quality, pricing, and more. */
									suggestedUnits?: number | string | null;
									/** Indicates whether the item is identified as a customer favorite based on customer demand. */
									customerFavorite?: boolean | null;
							  }>
							| {
									/** The sales lift we predict you’ll see after your recommended items are converted, sent to WFS and made available to sell. */
									estimatedSalesLift?: number | string | null;
									/** The number of units Walmart suggests you send to WFS based on the item's forecasted sales demand. These suggestions are generated by algorithms considering several factors including past sales, seasonality, listing, quality, pricing, and more. */
									suggestedUnits?: number | string | null;
									/** Indicates whether the item is identified as a customer favorite based on customer demand. */
									customerFavorite?: boolean | null;
							  }
					  )
					| null;
			}> | null;
			totalInsights?:
				| (
						| Array<{
								/** What you currently earn from seller-fulfilled items, based on your weekly average sales from the past 30 days. */
								sellerFulfilledPast30DaysSales?: number | string | null;
								/** What we predict you’ll earn if you convert the following items to WFS and send the suggested quantities. This is the sum of your predicted WFS GMV in the 30 days after your items are available to sell. To leverage these suggestions, we recommend you convert and send your items to WFS within the… */
								walmartFulfilledEstimatedSales?: number | string | null;
								/** Total estimated sales lift if these items are converted to WFS and sold within the next 30 days of recommendation generation. This is your Walmart-fulfilled GMV minus seller-fulfilled GMV. */
								totalEstimatedSalesLift?: number | string | null;
						  }>
						| {
								/** What you currently earn from seller-fulfilled items, based on your weekly average sales from the past 30 days. */
								sellerFulfilledPast30DaysSales?: number | string | null;
								/** What we predict you’ll earn if you convert the following items to WFS and send the suggested quantities. This is the sum of your predicted WFS GMV in the 30 days after your items are available to sell. To leverage these suggestions, we recommend you convert and send your items to WFS within the… */
								walmartFulfilledEstimatedSales?: number | string | null;
								/** Total estimated sales lift if these items are converted to WFS and sold within the next 30 days of recommendation generation. This is your Walmart-fulfilled GMV minus seller-fulfilled GMV. */
								totalEstimatedSalesLift?: number | string | null;
						  }
				  )
				| null;
			/** Total number of Fulfill with WFS insights available to you. */
			totalRecords?: number | string | null;
		} | null;
	};
	'recommendations.getRestock': {
		status?: string | null;
		payload?: {
			recommendedItems?: Array<{
				/** The Global Trade Identification Number (GTIN) associated with the item. If you provide a 12-digit UPC rather than a GTIN, the GTIN will start with two 0s followed by the UPC. */
				gtin?: string | null;
				/** The unique identifier you as the seller have assigned to your item. */
				sku?: string | null;
				/** Unique identifier assigned by Walmart for each item. */
				itemId?: string | null;
				/** The company name or manufacturer of the item. */
				brand?: string | null;
				/** The name of the item. */
				itemName?: string | null;
				/** Out-of-stock items have 0 units available to sell. At-risk items have fewer than 28 days of supply, including both available and inbound units. In-stock items have more than 28 days of total supply. Long term out of stock items that have been consistently out of stock for more than 30 days. New… */
				stockStatus?: string | null;
				/** The item's condition described by its appearance, quality, packaging, functionality, and previous usage. */
				itemCondition?: string | null;
				insights?:
					| (
							| Array<{
									/** The anticipated number of days your current available and inbound inventory will last, based on your daily forecasted sales demand. */
									daysOfSupply?: number | string | null;
									/** The number of units Walmart suggests you send to WFS based on the item's forecasted sales demand. These suggestions are generated by algorithms considering several factors including past sales, seasonality, listing, quality, pricing, and more. */
									suggestedUnits?: number | string | null;
									/** Estimated dollar amount in sales if the suggested number of units are sent to WFS and sold within 8 weeks. */
									forecastedSalesLift?: number | string | null;
									/** Indicates whether the item is identified as a customer favorite based on customer demand. */
									customerFavorite?: boolean | null;
							  }>
							| {
									/** The anticipated number of days your current available and inbound inventory will last, based on your daily forecasted sales demand. */
									daysOfSupply?: number | string | null;
									/** The number of units Walmart suggests you send to WFS based on the item's forecasted sales demand. These suggestions are generated by algorithms considering several factors including past sales, seasonality, listing, quality, pricing, and more. */
									suggestedUnits?: number | string | null;
									/** Estimated dollar amount in sales if the suggested number of units are sent to WFS and sold within 8 weeks. */
									forecastedSalesLift?: number | string | null;
									/** Indicates whether the item is identified as a customer favorite based on customer demand. */
									customerFavorite?: boolean | null;
							  }
					  )
					| null;
			}> | null;
			totalInsights?:
				| (
						| Array<{
								/** Estimated total dollar amount you could lose in sales each day if both out-of-stock and at-risk items are not restocked. */
								totalEstimatedSalesLift?: number | string | null;
								/** Estimated dollar amount you could lose in sales each day if all out-of-stock items are not restocked. */
								totalForecastedSalesLost?: number | string | null;
								/** Estimated dollar amount you could lose in daily sales if all items with under 4 weeks of supply are not restocked. */
								totalForecastedSalesAtRisk?: number | string | null;
						  }>
						| {
								/** Estimated total dollar amount you could lose in sales each day if both out-of-stock and at-risk items are not restocked. */
								totalEstimatedSalesLift?: number | string | null;
								/** Estimated dollar amount you could lose in sales each day if all out-of-stock items are not restocked. */
								totalForecastedSalesLost?: number | string | null;
								/** Estimated dollar amount you could lose in daily sales if all items with under 4 weeks of supply are not restocked. */
								totalForecastedSalesAtRisk?: number | string | null;
						  }
				  )
				| null;
			/** The total number of item-level restock insights available to you. */
			totalRecords?: number | string | null;
		} | null;
	};
	'recommendations.getShipmentQuantities': {
		status?: string | null;
		payload?: {
			replenishments?: Array<{
				/** The Walmart-assigned ID used to track items. This ID is located at the end of the item page URL. */
				itemId?: string | null;
				/** The Global Trade Identification Number (GTIN) associated with the item. If you provide a 12-digit UPC rather than a GTIN, the GTIN will start with two 0s followed by the UPC. */
				gtin?: string | null;
				/** Universal Product Code (UPC) of the item. */
				upc?: string | null;
				/** The unique identifier assigned to the item by the seller. */
				vendorSku?: string | null;
				/** Recommended maximum quantity for the item */
				maxQty?: number | string | null;
				/** Suggested inbound quantity */
				suggestedQty?: number | string | null;
				/** Indicates whether the item is identified as a customer favorite based on customer demand. */
				customerFavorite?: boolean | null;
			}> | null;
		} | null;
	};
	'recommendations.getUnpublished': {
		status?: string | null;
		payload?: {
			recommendedItems?: Array<{
				/** The Global Trade Identification Number (GTIN) associated with the item. If you provide a 12-digit UPC rather than a GTIN, the GTIN will start with two 0s followed by the UPC. */
				gtin?: string | null;
				/** The unique identifier you as the seller have assigned to your item. */
				sku?: string | null;
				/** Unique identifier assigned by Walmart for each item. */
				itemId?: string | null;
				/** The company name or manufacturer of the item. */
				brand?: string | null;
				/** The name of the item. */
				itemName?: string | null;
				/** The item's condition described by its appearance, quality, packaging, functionality, and previous usage. */
				itemCondition?: string | null;
				/** The estimated number of units per item currently in stock at WFS fulfillment centers. */
				unitsStored?: number | string | null;
				/** The overall status of the item in your Walmart Marketplace catalog. Available statuses include: Published, Unpublished, Processing, Stage, Error, or WFS Ineligible. */
				publishingStatus?: string | null;
				insights?:
					| (
							| Array<{
									/** High-level issue type explaining why your item is unpublished. */
									unpublishedIssueType?: string | null;
									/** Based on your current inventory level, this is the estimated per-unit storage cost of your unpublished WFS items for the next 30 days. */
									estimatedStorageFee?: number | string | null;
									/** The estimated dollar value of the available inventory for each unpublished WFS item in your catalog. */
									inventoryValue?: number | string | null;
									/** Indicates whether the item is identified as a customer favorite based on customer demand. */
									customerFavorite?: boolean | null;
							  }>
							| {
									/** High-level issue type explaining why your item is unpublished. */
									unpublishedIssueType?: string | null;
									/** Based on your current inventory level, this is the estimated per-unit storage cost of your unpublished WFS items for the next 30 days. */
									estimatedStorageFee?: number | string | null;
									/** The estimated dollar value of the available inventory for each unpublished WFS item in your catalog. */
									inventoryValue?: number | string | null;
									/** Indicates whether the item is identified as a customer favorite based on customer demand. */
									customerFavorite?: boolean | null;
							  }
					  )
					| null;
			}> | null;
			totalInsights?:
				| (
						| Array<{
								/** The total number of units of all your unpublished items that are currently in stock at WFS fulfillment centers. */
								totalUnpublishedUnitsStored?: number | string | null;
								/** Based on your current inventory level, this is the estimated total cost of storing your unpublished WFS items for the next 30 days. */
								totalEstimatedStorageFee?: number | string | null;
								/** The estimated total dollar value of the available inventory for all your WFS unpublished items. */
								totalInventoryValue?: number | string | null;
						  }>
						| {
								/** The total number of units of all your unpublished items that are currently in stock at WFS fulfillment centers. */
								totalUnpublishedUnitsStored?: number | string | null;
								/** Based on your current inventory level, this is the estimated total cost of storing your unpublished WFS items for the next 30 days. */
								totalEstimatedStorageFee?: number | string | null;
								/** The estimated total dollar value of the available inventory for all your WFS unpublished items. */
								totalInventoryValue?: number | string | null;
						  }
				  )
				| null;
			/** Total number of WFS Unpublished insights available to you. */
			totalRecords?: number | string | null;
		} | null;
	};
	'reports.createSchedule': {
		/** Unique identifier for the schedule. */
		scheduleId?: string | null;
		/** The timestamp (date and time) indicating when the report request was submitted. */
		requestSubmissionDate?: string | null;
		/** Specifies the type of report to be generated. Example: ITEM for Item Report. */
		reportType?: string | null;
		/** Specifies the version of report for which the request is created. Example: v1. */
		reportVersion?: string | null;
		/** Provides a brief summary of the report. */
		reportSummary?: string | null;
		/** Specifies the start date for the schedule. The date should be in a valid date format (Example: YYYY-MM-DD). */
		scheduleStartDate?: string | null;
		/** The next scheduled time for the report. */
		nextScheduledTime?: string | null;
		payload?: {
			/** Specifies the day of the month on which the schedule will be triggered. */
			dayOfMonth?: number | string | null;
			/** Specifies the month in which the schedule will be triggered. Allowed values are from 1 to 12. */
			monthOfYear?: number | string | null;
			/** Specifies the day of the week on which the schedule will be triggered. Allowed values are from 0 to 6, where 0 represents Monday and 6 represents Sunday. */
			dayOfWeek?: number | string | null;
			/** Specifies the hour of the day at which the schedule will be triggered. Allowed values are from 0 to 23, where 0 corresponds to 12:00 AM UTC and 23 corresponds to 11:00 PM UTC. The hour selection is based on the UTC timezone. */
			hour?: number | string | null;
			/** Specifies the frequency at which the report should be generated. For example, if set to YEARLY, the report will be generated once every year. */
			frequency?: string | null;
			/** Defines the interval at which the report repeats based on the selected frequency. */
			repeatsEvery?: number | string | null;
			filters?: {
				email?: string | null;
				rowFilters?: Array<{
					type?: string | null;
					values?: Array<string> | null;
					columnName?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'reports.deleteSchedule': {
		message?: string | null;
	};
	'reports.download': FileOutput;
	'reports.get': {
		/** System-generated ID that uniquely identifies the report request. */
		requestId?: string | null;
		/** Filters report requests by status. Valid values are `RECEIVED`, `INPROGRESS`, `READY`, or `ERROR`. */
		requestStatus?: string | null;
		/** Date and time on which the report request is submitted. */
		requestSubmissionDate?: string | null;
		/** Specifies the report type to return. For example, use `ITEM` to retrieve Item reports. */
		reportType?: string | null;
		/** Version of report for which the request is created. Example, v1. */
		reportVersion?: string | null;
		/** Request Payload */
		payload?: {
			/** Row-level filters applied to the report output. */
			rowFilters?: Array<
				| {
						/** List of values to include in the report for this filter. */
						values?: Array<string> | null;
						/** Name of the column to apply this multiValue filter to. */
						columnName?: string | null;
						/** Specifies the filter type. Valid values are `rangeFilter`, `enumFilter`, or `multiValueFilter`. */
						type?: string | null;
				  }
				| {
						/** Start value for the filter range. */
						from?: string | null;
						/** End value for the filter range. */
						to?: string | null;
						/** Specifies the filter type. Valid values are `rangeFilter`, `enumFilter`, or `multiValueFilter`. */
						rowFilterType?: string | null;
						/** Name of the column to apply this multiValue filter to. */
						columnName?: string | null;
				  }
				| {
						/** List of values to include in the report for this multiValue filter. */
						values?: Array<string> | null;
						/** Name of the column to apply this multiValue filter to. */
						columnName?: string | null;
						/** Specifies the filter type. Valid values are `rangeFilter`, `enumFilter`, or `multiValueFilter`. */
						type?: string | null;
				  }
			> | null;
			/** List of columns to exclude from the report. */
			excludeColumns?: Array<string> | null;
			/** Start timestamp for the report data range. Use ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`). */
			dataStartTime?: string | null;
			/** End timestamp for the report data range. Use ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`). */
			dataEndTime?: string | null;
		} | null;
		/** Date and time on which the report is generated. Attribute is available only if report is generated. */
		reportGenerationDate?: string | null;
	};
	'reports.getSchedule': {
		/** Unique identifier for the schedule. */
		scheduleId?: string | null;
		/** The timestamp (date and time) indicating when the report request was submitted. */
		requestSubmissionDate?: string | null;
		/** Specifies the type of report to be generated. Example: ITEM for Item Report. */
		reportType?: string | null;
		/** Specifies the version of report for which the request is created. Example: v1. */
		reportVersion?: string | null;
		/** Provides a brief summary of the report. */
		reportSummary?: string | null;
		/** Specifies the start date for the schedule. The date should be in a valid date format (Example: YYYY-MM-DD). */
		scheduleStartDate?: string | null;
		/** The next scheduled time for the report. */
		nextScheduledTime?: string | null;
		payload?: {
			/** Specifies the day of the month on which the schedule will be triggered. */
			dayOfMonth?: number | string | null;
			/** Specifies the month in which the schedule will be triggered. Allowed values are from 1 to 12. */
			monthOfYear?: number | string | null;
			/** Specifies the day of the week on which the schedule will be triggered. Allowed values are from 0 to 6, where 0 represents Monday and 6 represents Sunday. */
			dayOfWeek?: number | string | null;
			/** Specifies the hour of the day at which the schedule will be triggered. Allowed values are from 0 to 23, where 0 corresponds to 12:00 AM UTC and 23 corresponds to 11:00 PM UTC. The hour selection is based on the UTC timezone. */
			hour?: number | string | null;
			/** Specifies the frequency at which the report should be generated. For example, if set to YEARLY, the report will be generated once every year. */
			frequency?: string | null;
			/** Defines the interval at which the report repeats based on the selected frequency. */
			repeatsEvery?: number | string | null;
			filters?: {
				email?: string | null;
				rowFilters?: Array<{
					type?: string | null;
					values?: Array<string> | null;
					columnName?: string | null;
				}> | null;
			} | null;
		} | null;
		/** The date and time when the report schedule was last modified. */
		requestModifiedTime?: string | null;
	};
	'reports.list': {
		/** Current page */
		page?: number | string | null;
		/** Number of records fetched. */
		totalCount?: number | string | null;
		/** Number of records to be returned. Default is 10. */
		limit?: number | string | null;
		/** Used for pagination when more than specified limit (or default 10) records are found. Use this param for next API call. Just have to use this value as query param. Need to pass only the cursor value and not the initial API call query params. For e.g. if… */
		nextCursor?: string | null;
		/** List of requests */
		requests?: Array<{
			/** System-generated ID that uniquely identifies the report request. */
			requestId?: string | null;
			/** Filters report requests by status. Valid values are `RECEIVED`, `INPROGRESS`, `READY`, or `ERROR`. */
			requestStatus?: string | null;
			/** Filters report requests by their creation source. Valid values are `SC` (Seller Center), `API`, or `Scheduler`. */
			src?: string | null;
			/** Date and time on which the report request is submitted. */
			requestSubmissionDate?: string | null;
			/** Specifies the type of report to be generated. Example: ITEM for Item Report. */
			reportType?: string | null;
			/** Version of report for which the request is created. Example, v1. */
			reportVersion?: string | null;
			/** Request Payload */
			payload?: {
				/** Row-level filters applied to the report output. */
				rowFilters?: Array<
					| {
							/** List of values to include in the report for this filter. */
							values?: Array<string> | null;
							/** Name of the column to apply this multiValue filter to. */
							columnName?: string | null;
							/** Specifies the filter type. Valid values are `rangeFilter`, `enumFilter`, or `multiValueFilter`. */
							type?: string | null;
					  }
					| {
							/** Start value for the filter range. */
							from?: string | null;
							/** End value for the filter range. */
							to?: string | null;
							/** Specifies the filter type. Valid values are `rangeFilter`, `enumFilter`, or `multiValueFilter`. */
							rowFilterType?: string | null;
							/** Name of the column to apply this multiValue filter to. */
							columnName?: string | null;
					  }
					| {
							/** List of values to include in the report for this multiValue filter. */
							values?: Array<string> | null;
							/** Name of the column to apply this multiValue filter to. */
							columnName?: string | null;
							/** Specifies the filter type. Valid values are `rangeFilter`, `enumFilter`, or `multiValueFilter`. */
							type?: string | null;
					  }
				> | null;
				/** List of columns to exclude from the report. */
				excludeColumns?: Array<string> | null;
				/** Start timestamp for the report data range. Use ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`). */
				dataStartTime?: string | null;
				/** End timestamp for the report data range. Use ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`). */
				dataEndTime?: string | null;
			} | null;
			/** Date and time on which the report is generated. Attribute is available only if report is generated. */
			reportGenerationDate?: string | null;
		}> | null;
	};
	'reports.listSchedules': {
		/** Current page */
		page?: number | string | null;
		/** Number of records fetched. */
		totalCount?: number | string | null;
		/** Number of records to be returned. Default is 10. */
		limit?: number | string | null;
		/** Specifies pagination when records exceed the specified limit (or default of 10); pass this parameter for the next API call. You only need to pass the cursor value as a query parameter, not the initial API call query parameters. For example, if… */
		nextCursor?: string | null;
		schedules?: Array<{
			/** Unique identifier for the schedule. */
			scheduleId?: string | null;
			/** The timestamp (date and time) indicating when the report request was submitted. */
			requestSubmissionDate?: string | null;
			/** Specifies the type of report to be generated. Example: ITEM for Item Report. */
			reportType?: string | null;
			/** Specifies the version of report for which the request is created. Example: v1. */
			reportVersion?: string | null;
			/** Provides a brief summary of the report. */
			reportSummary?: string | null;
			/** Specifies the start date for the schedule. The date should be in a valid date format (Example: YYYY-MM-DD). */
			scheduleStartDate?: string | null;
			/** The next scheduled time for the report. */
			nextScheduledTime?: string | null;
			payload?: {
				/** Specifies the day of the month on which the schedule will be triggered. */
				dayOfMonth?: number | string | null;
				/** Specifies the month in which the schedule will be triggered. Allowed values are from 1 to 12. */
				monthOfYear?: number | string | null;
				/** Specifies the day of the week on which the schedule will be triggered. Allowed values are from 0 to 6, where 0 represents Monday and 6 represents Sunday. */
				dayOfWeek?: number | string | null;
				/** Specifies the hour of the day at which the schedule will be triggered. Allowed values are from 0 to 23, where 0 corresponds to 12:00 AM UTC and 23 corresponds to 11:00 PM UTC. The hour selection is based on the UTC timezone. */
				hour?: number | string | null;
				/** Specifies the frequency at which the report should be generated. For example, if set to YEARLY, the report will be generated once every year. */
				frequency?: string | null;
				/** Defines the interval at which the report repeats based on the selected frequency. */
				repeatsEvery?: number | string | null;
				filters?: {
					email?: string | null;
					rowFilters?: Array<{
						type?: string | null;
						values?: Array<string> | null;
						columnName?: string | null;
					}> | null;
				} | null;
			} | null;
			/** The date and time when the report schedule was last modified. */
			requestModifiedTime?: string | null;
		}> | null;
	};
	'reports.request': {
		/** System-generated ID that uniquely identifies the report request. */
		requestId?: string | null;
		/** Filters report requests by status. Valid values are `RECEIVED`, `INPROGRESS`, `READY`, or `ERROR`. */
		requestStatus?: string | null;
		/** Date and time on which the report request is submitted. */
		requestSubmissionDate?: string | null;
		/** Specifies the report type to return. For example, use `ITEM` to retrieve Item reports. */
		reportType?: string | null;
		/** Version of report for which the request is created. Example, v1. */
		reportVersion?: string | null;
		/** Request Payload */
		payload?: {
			/** Row-level filters applied to the report output. */
			rowFilters?: Array<
				| {
						/** List of values to include in the report for this filter. */
						values?: Array<string> | null;
						/** Name of the column to apply this multiValue filter to. */
						columnName?: string | null;
						/** Specifies the filter type. Valid values are `rangeFilter`, `enumFilter`, or `multiValueFilter`. */
						type?: string | null;
				  }
				| {
						/** Start value for the filter range. */
						from?: string | null;
						/** End value for the filter range. */
						to?: string | null;
						/** Specifies the filter type. Valid values are `rangeFilter`, `enumFilter`, or `multiValueFilter`. */
						rowFilterType?: string | null;
						/** Name of the column to apply this multiValue filter to. */
						columnName?: string | null;
				  }
				| {
						/** List of values to include in the report for this multiValue filter. */
						values?: Array<string> | null;
						/** Name of the column to apply this multiValue filter to. */
						columnName?: string | null;
						/** Specifies the filter type. Valid values are `rangeFilter`, `enumFilter`, or `multiValueFilter`. */
						type?: string | null;
				  }
			> | null;
			/** List of columns to exclude from the report. */
			excludeColumns?: Array<string> | null;
			/** Start timestamp for the report data range. Use ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`). */
			dataStartTime?: string | null;
			/** End timestamp for the report data range. Use ISO 8601 format (`YYYY-MM-DDTHH:mm:ssZ`). */
			dataEndTime?: string | null;
		} | null;
	};
	'reports.updateSchedule': {
		/** Unique identifier for the schedule. */
		scheduleId?: string | null;
		/** The timestamp (date and time) indicating when the report request was submitted. */
		requestSubmissionDate?: string | null;
		/** Specifies the type of report to be generated. Example: ITEM for Item Report. */
		reportType?: string | null;
		/** Specifies the version of report for which the request is created. Example: v1. */
		reportVersion?: string | null;
		/** Provides a brief summary of the report. */
		reportSummary?: string | null;
		/** Specifies the start date for the schedule. The date should be in a valid date format (Example: YYYY-MM-DD). */
		scheduleStartDate?: string | null;
		/** The next scheduled time for the report. */
		nextScheduledTime?: string | null;
		payload?: {
			/** Specifies the day of the month on which the schedule will be triggered. */
			dayOfMonth?: number | string | null;
			/** Specifies the month in which the schedule will be triggered. Allowed values are from 1 to 12. */
			monthOfYear?: number | string | null;
			/** Specifies the day of the week on which the schedule will be triggered. Allowed values are from 0 to 6, where 0 represents Monday and 6 represents Sunday. */
			dayOfWeek?: number | string | null;
			/** Specifies the hour of the day at which the schedule will be triggered. Allowed values are from 0 to 23, where 0 corresponds to 12:00 AM UTC and 23 corresponds to 11:00 PM UTC. The hour selection is based on the UTC timezone. */
			hour?: number | string | null;
			/** Specifies the frequency at which the report should be generated. For example, if set to YEARLY, the report will be generated once every year. */
			frequency?: string | null;
			/** Defines the interval at which the report repeats based on the selected frequency. */
			repeatsEvery?: number | string | null;
			filters?: {
				email?: string | null;
				rowFilters?: Array<{
					type?: string | null;
					values?: Array<string> | null;
					columnName?: string | null;
				}> | null;
			} | null;
		} | null;
		/** The date and time when the report schedule was last modified. */
		requestModifiedTime?: string | null;
	};
	'returns.issueRefund': {
		/** Return order identifier also known as RMA number. Use to filter results. */
		returnOrderId?: string | null;
		/** Customer sales order identifier. Use to filter results. */
		customerOrderId?: string | null;
		/** Array of refund lines */
		refundLines?: Array<{
			/** Line number within the return order. Required when the return order contains multiple lines. If the return order contains a single line and this field is not sent, that line is selected automatically. Omitting a required line number results in a data error. */
			returnOrderLineNumber?: number | string | null;
			/** Quantity to refund on this return line. */
			quantity?: {
				/** Unit of measure for the quantity. Examples include EACH or EA. */
				unitOfMeasure?: string | null;
				/** Numeric value for the quantity in the specified unit of measure. */
				measurementValue?: number | string | null;
			} | null;
		}> | null;
	};
	'returns.list': {
		meta?: {
			totalCount?: number | string | null;
			limit?: number | string | null;
			nextCursor?: string | null;
		} | null;
		/** List of returns for the seller. */
		returnOrders?: Array<{
			/** Return order identifier of the return order. This is the same as RMA number. */
			returnOrderId?: string | null;
			/** Customer email address */
			customerEmailId?: string | null;
			/** Specifies if the return order is a replacement return or a regular (refund) return. Possible values are PREORDER, REPLACEMENT or REFUND. */
			returnType?: string | null;
			/** customer order ID of the original return order on which the replacement is created. */
			replacementCustomerOrderId?: string | null;
			/** Customer information */
			customerName?: {
				/** Customer first name */
				firstName?: string | null;
				/** Customer last name */
				lastName?: string | null;
			} | null;
			/** Customer sales order identifier. Use to filter results. */
			customerOrderId?: string | null;
			/** Date format for return order date */
			returnOrderDate?: string | null;
			/** Date format for return by order date */
			returnByDate?: string | null;
			/** Determines when the refund was/will be issued to the customer */
			refundMode?: string | null;
			/** Price of One unit of item, in this order line */
			totalRefundAmount?: {
				/** Amount to be refunded. It can be up to two decimal points. */
				currencyAmount?: number | string | null;
				/** Currency information */
				currencyUnit?: string | null;
			} | null;
			/** These groups are created per label or type of carrier service required. (e.g., If order has some lines that can be clubbed and mailed together as a smart post then they belong to one return group. If a line is bulky and needs a different type of carrier service, then that line will be part of… */
			returnLineGroups?: Array<{
				/** Sequence of group numbers where each returnLineGroups will represent one or more return lines */
				groupNo?: number | string | null;
				/** Array of return lines */
				returnLines?: Array<{
					/** Identifier of the return label */
					returnOrderLineNumber?: number | string | null;
				}> | null;
				/** Array of labels */
				labels?: Array<{
					/** Url to get the return label */
					labelImageURL?: string | null;
					/** Carrier information for the return */
					carrierInfoList?: Array<{
						/** ID of the carrier used for the return */
						carrierId?: string | null;
						/** Name of the carrier used */
						carrierName?: string | null;
						/** the type of service used */
						serviceType?: string | null;
						/** Tracking number of the order */
						trackingNo?: string | null;
					}> | null;
				}> | null;
				/** Is customer required to send this item back to return center */
				returnExpectedFlag?: boolean | null;
			}> | null;
			/** A list of order lines in the return order */
			returnOrderLines?: Array<{
				/** The returns order line number for that return */
				returnOrderLineNumber?: number | string | null;
				/** The sales order line number for the return created */
				salesOrderLineNumber?: number | string | null;
				/** A unique ID associated with the sales order for specified Seller; gives Sellers the ability to print their own custom order ID on the return label; limit of 30 characters */
				sellerOrderId?: string | null;
				/** Gives the reason that was selected during the return creation. Reason codes are: ARRIVED_LATE, BOUGHT_ANOTHER_SIZE_OR_COLOR, BOUGHT_SOMEWHERE_ELSE, COLOR_NOT_EXPECTED, DAMAGED, DEFECTIVE, DEVICE/PART(S)_DO_NOT_WORK, DID_NOT_LIKE_FABRIC, DIFFICULT_TO_SETUP/NOT_COMPATIBLE, DUPLICATE_ITEM,… */
				returnReason?: string | null;
				/** Gives the returnDescription for the return created. It would be empty if returnDescription is 'Fraud'. */
				returnDescription?: string | null;
				/** The purchase order ID for the return created */
				purchaseOrderId?: string | null;
				/** The purchase order line number for the return created */
				purchaseOrderLineNumber?: number | string | null;
				exceptionItemType?: string | null;
				isReturnForException?: boolean | null;
				/** reason for recharging the customer for replacement */
				rechargeReason?: string | null;
				/** reason for cancelling the return */
				returnCancellationReason?: string | null;
				/** Details of the item to be returned */
				item?: {
					/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
					sku?: string | null;
					/** Information about the condition of the product. */
					condition?: string | null;
					/** The name of the product associated with the line item. Example: 'Kenmore CF1' or '2086883 Canister Secondary Filter Generic 2 Pack' */
					productName?: string | null;
					/** Quantity to refund on this return line. */
					itemWeight?: {
						/** Unit of measure for the quantity. Examples include EACH or EA. */
						unitOfMeasure?: string | null;
						/** Numeric value for the quantity in the specified unit of measure. */
						measurementValue?: number | string | null;
					} | null;
				} | null;
				/** Information relating to the charge for the orderLine */
				charges?: Array<{
					/** The category type. (e.g., 'PRODUCT' or 'FEE') */
					chargeCategory?: string | null;
					/** If chargeType is PRODUCT, chargeName is ItemPrice. If chargeType is PRODUCT and includes a chargeName as SubscriptionDiscount, these are subscription orders with a discount. If chargeType is SHIPPING, chargeName is Shipping */
					chargeName?: string | null;
					/** Price of One unit of item, in this order line */
					chargePerUnit?: {
						/** Amount to be refunded. It can be upto two decimal points. */
						currencyAmount?: number | string | null;
						/** Currency information */
						currencyUnit?: string | null;
					} | null;
					/** Is this charge a discount, which then needs to be subtracted from the refund */
					isDiscount?: boolean | null;
					/** Should this charge be included in the refund computation */
					isBillable?: boolean | null;
					/** Taxes for each charge */
					tax?: Array<{
						/** Name of the tax */
						taxName?: string | null;
						/** Amount of excess tax in the order line */
						excessTax?: {
							/** Amount to be refunded. It can be upto two decimal points. */
							currencyAmount?: number | string | null;
							/** Currency information */
							currencyUnit?: string | null;
						} | null;
						/** Price of One unit of item, in this order line */
						taxPerUnit?: {
							/** Amount to be refunded. It can be upto two decimal points. */
							currencyAmount?: number | string | null;
							/** Currency information */
							currencyUnit?: string | null;
						} | null;
					}> | null;
					/** Price of One unit of item, in this order line */
					excessCharge?: {
						/** Amount to be refunded. It can be upto two decimal points. */
						currencyAmount?: number | string | null;
						/** Currency information */
						currencyUnit?: string | null;
					} | null;
					/** Used only for OG */
					references?: Array<{
						name?: string | null;
						value?: string | null;
					}> | null;
				}> | null;
				/** Price of One unit of item, in this order line */
				unitPrice?: {
					/** Amount to be refunded. It can be upto two decimal points. */
					currencyAmount?: number | string | null;
					/** Currency information */
					currencyUnit?: string | null;
				} | null;
				/** Contains name value pairs of calculated charges for the line. Eg: if order line has 3 Qty, this will have a shipping charge = 3 * shipping charge per unit (This is present in the line level charges). */
				itemReturnSettings?: Array<{
					name?: string | null;
					value?: string | null;
				}> | null;
				/** Contains name value pairs of calculated charges for the line. Eg: if order line has 3 Qty, this will have a shipping charge = 3 * shipping charge per unit (This is present in the line level charges). */
				chargeTotals?: Array<{
					/** Charge Names: lineUnitPrice, lineProductTaxes, lineTotalTaxes, lineRestockingFee, lineShippingFee, lineSubTotal, lineTotal, lineTaxesAndOtherFees. */
					name?: string | null;
					/** Price of One unit of item, in this order line */
					value?: {
						/** Amount to be refunded. It can be upto two decimal points. */
						currencyAmount?: number | string | null;
						/** Currency information */
						currencyUnit?: string | null;
					} | null;
				}> | null;
				/** How much quantity of this order line can be cancelled */
				cancellableQty?: number | string | null;
				/** Quantity to refund on this return line. */
				quantity?: {
					/** Unit of measure for the quantity. Examples include EACH or EA. */
					unitOfMeasure?: string | null;
					/** Numeric value for the quantity in the specified unit of measure. */
					measurementValue?: number | string | null;
				} | null;
				/** Is customer required to send this item back to return center. */
				returnExpectedFlag?: boolean | null;
				/** Applicable only for 1P. */
				isFastReplacement?: boolean | null;
				/** Is customer allowed to keep the product and not required to send it back to return center. This flag is determined by making a call to fraud system. */
				isKeepIt?: boolean | null;
				/** This return is the last item on the sales order line and all other sales order line items are already returned. Helps in last penny calculations. */
				lastItem?: boolean | null;
				/** The quantity for which customer was refunded */
				refundedQty?: number | string | null;
				/** The quantity for which customer can be charged again for */
				rechargeableQty?: number | string | null;
				/** Who paid for the refund. */
				refundCoveredBy?: string | null;
				/** Informational blocks added as the return order completes its journey from return creation to received and refunded. */
				returnTrackingDetail?: Array<{
					/** The stage the return is in. (e.g., '1' is an initiated return) */
					sequenceNo?: number | string | null;
					/** The last completed return event. (e.g., 'RETURN_IN_TRANSIT') */
					eventTag?: string | null;
					/** Description of current return status event. (e.g., 'A MARKET_PLACE Return in Transit') */
					eventDescription?: string | null;
					/** Timestamp of listed event */
					eventTime?: string | null;
					/** Used only for 1P */
					references?: Array<{
						name?: string | null;
						value?: string | null;
					}> | null;
				}> | null;
				/** Current status of return. (e.g., 'INITIATED') */
				status?: string | null;
				/** Timestamp of listed status change */
				statusTime?: string | null;
				/** Determines the current carrier tracking status of the return. */
				currentDeliveryStatus?: string | null;
				/** Determines the current refund status of the return. */
				currentRefundStatus?: string | null;
				/** Array of current tracking status of each quantity */
				currentTrackingStatuses?: Array<{
					/** Current status of return. (e.g., 'INITIATED') */
					status?: string | null;
					/** Timestamp of listed status change */
					statusTime?: string | null;
					/** Determines the current refund status of the return. */
					currentRefundStatus?: string | null;
					/** Quantity to refund on this return line. */
					quantity?: {
						/** Unit of measure for the quantity. Examples include EACH or EA. */
						unitOfMeasure?: string | null;
						/** Numeric value for the quantity in the specified unit of measure. */
						measurementValue?: number | string | null;
					} | null;
				}> | null;
				/** Array of refund channel of each quantity */
				refundChannels?: Array<{
					/** Valid values are: ONLINE, IN_STORE, and CUSTOMER_CARE */
					refundChannelName?: string | null;
					/** Quantity to refund on this return line. */
					quantity?: {
						/** Unit of measure for the quantity. Examples include EACH or EA. */
						unitOfMeasure?: string | null;
						/** Numeric value for the quantity in the specified unit of measure. */
						measurementValue?: number | string | null;
					} | null;
				}> | null;
			}> | null;
			/** The channel via order return got initiated */
			returnChannel?: {
				/** Valid values are: ONLINE, IN_STORE, and CUSTOMER_CARE */
				channelName?: string | null;
			} | null;
		}> | null;
	};
	'reviews.listCategories': {
		/** Response payload. */
		payload?: {
			/** IRP status of the items. */
			itemStatus?: string | null;
			/** Category of the items in requested item status. */
			categories?: Array<string> | null;
		} | null;
		/** Status code for the request. */
		statusCode?: number | string | null;
		errors?: Array<{
			/** A unique identifier for the type of error. This helps in quickly recognizing and categorizing the specific issue. */
			code?: string | null;
			/** A detailed message explaining what caused the error. This provides more context about the issue. */
			description?: string | null;
			/** Classifies the error into a specific group or type, which helps in organizing and managing different types of issues. */
			category?: string | null;
			/** Indicates the criticality of the error. Common values include ERROR, WARNING, or INFO. */
			severity?: string | null;
		}> | null;
	};
	'reviews.listItems': {
		/** Response payload. */
		payload?: {
			/** The total of items found. */
			totalItems?: number | string | null;
			/** The total of items fetched. */
			fetchedItems?: number | string | null;
			/** Date range to filter impressions, page views and sales. */
			dateRange?: string | null;
			items?: Array<{
				/** Specifies the item identifier assigned by Walmart. */
				itemId?: string | null;
				/** Name of the item. */
				itemName?: string | null;
				/** Units sold during the specified date range. The default date range is the last 7 days. May be null when data is unavailable for the item. */
				sales?: number | string | null;
				/** Current number of reviews on the item. */
				currentReviews?: number | string | null;
				/** The number of times the item appeared in search results during the specified date range. The default date range is the last 7 days. May be null when data is unavailable for the item. */
				impressions?: number | string | null;
				/** The number of views on the item page during the specified date range. The default date range is the last 7 days. May be null when data is unavailable for the item. */
				currentPageViews?: number | string | null;
				/** The number of reviews collected for the item through IRP. */
				reviewsCollected?: number | string | null;
				/** The Stock Keeping Unit (SKU) of an item assigned by the seller. */
				sku?: string | null;
				/** Current status of the item in IRP. */
				itemStatus?: string | null;
				/** Priority of the item as recommended by Walmart. */
				itemPriority?: number | string | null;
				/** Indicates whether the item is a customer favorite. When the isCustomerFavorite request filter is omitted, this field may be true, false, or null depending on available item data. When the filter is provided, only items matching the filter value are returned (true returns only customer favorites;… */
				isCustomerFavorite?: boolean | null;
			}> | null;
			/** Specifies the searchId to fetch the subsequent set of results. */
			scrollId?: string | null;
		} | null;
		/** Status code for the request. */
		statusCode?: number | string | null;
		errors?: Array<{
			/** A unique identifier for the type of error. This helps in quickly recognizing and categorizing the specific issue. */
			code?: string | null;
			/** A detailed message explaining what caused the error. This provides more context about the issue. */
			description?: string | null;
			/** Classifies the error into a specific group or type, which helps in organizing and managing different types of issues. */
			category?: string | null;
			/** Indicates the criticality of the error. Common values include ERROR, WARNING, or INFO. */
			severity?: string | null;
		}> | null;
	};
	'reviews.updateItems': {
		/** Response payload. */
		payload?: {
			/** Summary of items that succeeded. */
			success?: {
				/** Items processed successfully. */
				items?: Array<{
					/** Specifies the item identifier assigned by Walmart. */
					itemId?: string | null;
					/** Description of the item. */
					itemDescription?: string | null;
					/** The Stock Keeping Unit (SKU) of an item assigned by the seller. */
					sku?: string | null;
				}> | null;
			} | null;
			/** Summary of items that failed. */
			failure?: {
				/** Items that could not be processed. */
				items?: Array<{
					/** Specifies the item identifier assigned by Walmart. */
					itemId?: string | null;
					/** A unique identifier for the type of error. This helps in quickly recognizing and categorizing the specific issue. */
					errorCode?: string | null;
					/** A detailed message explaining what caused the error. This provides more context about the issue. */
					errorDescription?: string | null;
					/** Classifies the error into a specific group or type, which helps in organizing and managing different types of issues. */
					category?: string | null;
					/** Indicates the criticality of the error. Common values include ERROR, WARNING, or INFO. */
					severity?: string | null;
				}> | null;
			} | null;
		} | null;
		/** Status code for the request. */
		statusCode?: number | string | null;
		errors?: Array<{
			/** A unique identifier for the type of error. This helps in quickly recognizing and categorizing the specific issue. */
			code?: string | null;
			/** A detailed message explaining what caused the error. This provides more context about the issue. */
			description?: string | null;
			/** Classifies the error into a specific group or type, which helps in organizing and managing different types of issues. */
			category?: string | null;
			/** Indicates the criticality of the error. Common values include ERROR, WARNING, or INFO. */
			severity?: string | null;
		}> | null;
	};
	'richMedia.listAssets': {
		/** response status */
		status?: string | null;
		/** Array of rich media asset records matching the query. */
		payload?: Array<{
			/** SHA-1 hash that uniquely identifies this rich media asset. */
			hash?: string | null;
			/** Display title for the rich media asset. */
			mediaTitle?: string | null;
			/** Type of rich media asset. */
			mediaType?: string | null;
			/** Originating source of the rich media asset. Possible values: `MARKETPLACE_PARTNER`, `SELLER_API` */
			source?: string | null;
			/** List of items associated with this rich media asset. */
			items?: Array<{
				/** Walmart-generated item identifier. */
				itemId?: string | null;
				/** Global Trade Item Number (GTIN-14) for the linked item. */
				gtin?: string | null;
				/** Timestamp of the most recent item-asset linkage update, in epoch milliseconds. */
				updatedDtm?: string | null;
				/** Media type as recorded for this specific item linkage. */
				mediaType?: string | null;
				/** Locale for the item-asset association (BCP 47 format with underscore separator). */
				locale?: string | null;
				/** Publication status of this asset for the linked item. */
				status?: string | null;
			}> | null;
			/** Asset content details for `VIDEO` type assets: video URL, optional closed captions, category, and thumbnail. */
			richMediaAsset?: WalmartGetallassetsVideoAssetDetailPayload | null;
			/** Timestamp when the asset was first created, in epoch milliseconds. */
			addedDtm?: string | null;
			/** Timestamp when the asset record was last updated, in epoch milliseconds. */
			updatedDtm?: string | null;
		}> | null;
		/** Number of rich media assets returned in the current response. */
		totalRecords?: number | string | null;
		/** Additional response header metadata. Typically an empty object. */
		headerAttributes?: Record<string, WalmartJsonValue> | null;
		/** Array of error details. Empty array when no errors occurred. */
		errors?: Array<Record<string, WalmartJsonValue>> | null;
	};
	'richMedia.update': WalmartRichmediaoperationFeedResponse;
	'settings.associateFulfillmentCenter': Array<{
		/** The fulfillment center or ship node which uniquely identifies each facility and is retrieved from the Get all third-party fulfillment providers API. */
		shipNode?: string | null;
		/** Status of fulfillment center. Allowed values: ACTIVE, INACTIVE. */
		status?: string | null;
	}>;
	'settings.createAccount':
		| Array<{
				/** Operating Schedule for the carrier */
				carrierWeekendCalendar?: {
					/** The operating schedule for the carrier on Sundays. */
					sunday?: {
						/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
						workingDay?: boolean | null;
					} | null;
					/** Operating schedule for the carrier on Saturdays. */
					saturday?: {
						/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
						workingDay?: boolean | null;
					} | null;
				} | null;
				/** List of additional days on which the fulfillment center is closed. If there are no additional off days, then this list will be empty. Format for Date is ISO 8601. For example: '2021-07-16'(YYYY-MM-DD). */
				additionalDaysOff?: Array<string> | null;
		  }>
		| {
				calendarDayConfiguration?: {
					/** Operating Schedule for the carrier */
					carrierWeekendCalendar?: {
						/** The operating schedule for the carrier on Sundays. */
						sunday?: {
							/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
							workingDay?: boolean | null;
						} | null;
						/** Operating schedule for the carrier on Saturdays. */
						saturday?: {
							/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
							workingDay?: boolean | null;
						} | null;
					} | null;
					/** List of additional days on which the fulfillment center is closed. If there are no additional off days, then this list will be empty. Format for Date is ISO 8601. For example: '2021-07-16'(YYYY-MM-DD). */
					additionalDaysOff?: Array<string> | null;
				} | null;
		  };
	'settings.createFulfillmentCenter': Array<{
		/** The fulfillment center or ship node Id which uniquely identifies each facility and is autogenerated during the creation of fulfillment center. Every time a facility is added, a new ship node id is generated. */
		shipNode?: string | null;
		/** Defines if the fulfillment center is physical, virtual, seller-owned, or third-party owned. Allowed values: PHYSICAL, VIRTUAL, 3PL. */
		nodeType?: string | null;
		/** Name of the fulfillment center. */
		shipNodeName?: string | null;
		/** Status of fulfillment center. Allowed values: ACTIVE, INACTIVE.. */
		status?: string | null;
		/** Time zone that the seller ships from. Allowed timezones: PST, MST, CST, EST, PDT, MDT, CDT, EDT, ADT, NDT, GMT, CET, TRT, IST, CTT, HKT, SGT, ICT, JST, KST, VST, and CLT. */
		timeZone?: string | null;
		/** The services supported by the defined physical ship node . The allowed values: TWO_DAY_DELIVERY. */
		distributorSupportedServices?: Array<string> | null;
		/** Custom node identifier provided by seller. Allowed values are alphanumeric | String */
		customNodeId?: string | null;
		/** Postal code of the fulfillment center. */
		postalAddress?: {
			/** Street address of the fulfillment center. */
			addressLine1?: string | null;
			/** Street address of the fulfillment center. */
			addressLine2?: string | null;
			/** City of the fulfillment center. */
			city?: string | null;
			/** State of the fulfillment center. */
			state?: string | null;
			/** Time zone that the seller ships from. Allowed timezones: PST, MST, CST, EST, PDT, MDT, CDT, EDT, ADT, NDT, GMT, CET, TRT, IST, CTT, HKT, SGT, ICT, JST, KST, VST, and CLT. */
			country?: string | null;
			/** Postal code of the fulfillment center. */
			postalCode?: string | null;
		} | null;
		/** Shipping Details. */
		shippingDetails?: Array<{
			/** Shipping type provided. */
			twoDayShipping?: Array<{
				/** Name of the shipping carrier. Carrier names can be retrieved from the Get carrier methods API. */
				carrierMethodName?: string | null;
				/** Shipping method. */
				carrierMethodType?: string | null;
			}> | null;
		}> | null;
		/** Calendar day promise details. For examples, please refer to 'Sample 2 - Calendar Day Configurations' in request & response samples. */
		calendarDayConfiguration?: {
			/** Operating Schedule for the fulfillment center */
			standardProcessingSchedule?: {
				/** The processing schedule for the fulfillment center on Sundays. */
				sunday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				/** The processing schedule for the fulfillment center on Mondays. */
				monday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				/** The processing schedule for the fulfillment center on Tuesdays. */
				tuesday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				/** The processing schedule for the fulfillment center on Wednesdays. */
				wednesday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				/** The processing schedule for the fulfillment center on Thursdays. */
				thursday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				/** The processing schedule for the fulfillment center on Fridays. */
				friday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				/** The processing schedule for the fulfillment center on Saturdays. */
				saturday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
			} | null;
			/** List of additional days on which the fulfillment center is closed. If there are no additional off days, then this list will be empty. Format for Date is ISO 8601. For example: '2021-07-16'(yyyy-MM-dd) */
			additionalDaysOff?: Array<string> | null;
		} | null;
	}>;
	'settings.createShippingTemplate': {
		/** Shipping Template ID */
		id?: string | null;
		/** Shipping Template Name */
		name?: string | null;
		/** Shipping Template Type, should be CUSTOM or 3PL Specific */
		type?: string | null;
		/** This is the shipping model type. TIERED_PRICING: This model means that you charge shipping based on the price of the item PER_SHIPMENT_PRICING: This model means that you charge shipping based on the weight of your items (per pound), or you charge shipping based on the number of items purchased… */
		rateModelType?: string | null;
		/** Shipping Template Status, Can be ACTIVE or INACTIVE status */
		status?: string | null;
		/** Array of different ship methods of a Shipping Template */
		shippingMethods?: Array<{
			/** | Attribute | Description | Data Type | | ---- | ----------------- | ------- | | VALUE | All Marketplace Sellers must offer Value shipping to Walmart.com customers for items that can't ship within expected transit times for standard shipping. | string | | STANDARD | You are required to offer… */
			shipMethod?: string | null;
			/** Shipping Method Status, Can be ACTIVE or INACTIVE status */
			status?: string | null;
			/** Contains an array of Regions, an array of Address Type, Transit Time and Per shipping charge or array of Tired Shipping Charge */
			configurations?: Array<{
				/** Supported Regions includes 48 State Street, 48 State – Street Po Box/Street, AK and HI – Street etc */
				regions?: Array<{
					/** For the US, the supported region code is C. Refer to the [link] */
					regionCode?: string | null;
					/** For the US, the supported region names include 48 State Street, 48 State - Street Po Box/Street, AK and HI-Street etc. Refer to the [link] . */
					regionName?: string | null;
					/** List of supported sub-region names. */
					subRegions?: Array<{
						/** Supported sub-region code. */
						subRegionCode?: string | null;
						/** Supported sub-region name. */
						subRegionName?: string | null;
						/** An array of states within a sub-region. */
						states?: Array<{
							/** The state code for a specific US state. Example: SD for South Dakota. */
							stateCode?: string | null;
							/** The full name of the US state. Example: South Dakota. */
							stateName?: string | null;
							/** An array of sub-regions within a state, designed for more precise shipping zone management. Example: SD_EAST, SD_WEST for South Dakota. */
							stateSubregions?: Array<{
								/** The code identifying a sub-region within a state. Example: SD1 for South Dakota East. */
								stateSubregionCode?: string | null;
								/** The name of a sub-region within a state. Example: SD_EAST. */
								stateSubregionName?: string | null;
							}> | null;
						}> | null;
					}> | null;
				}> | null;
				/** Supported address types like PO_BOX STREET MILITARY */
				addressTypes?: Array<string> | null;
				/** Time in transit */
				transitTime?: number | string | null;
				/** Charge per shipping */
				perShippingCharge?: {
					/** Unit of Measure eg. LB */
					unitOfMeasure?: string | null;
					/** Shipping and Handling Charge */
					shippingAndHandling?: {
						/** The numerical amount for that charge. Example: 9.99 */
						amount?: number | string | null;
						/** The type of currency for the charge. Example: USD for US Dollars */
						currency?: string | null;
					} | null;
					/** Per Item Charge */
					chargePerWeight?: {
						/** Charge Per weight, value USD */
						amount?: number | string | null;
						/** Currency, eg. USD */
						currency?: string | null;
					} | null;
					/** Per Weight Charge */
					chargePerItem?: {
						/** Charge Per Item, value USD */
						amount?: number | string | null;
						/** Currency, eg. USD */
						currency?: string | null;
					} | null;
				} | null;
				/** Tiered Shipping Charges */
				tieredShippingCharges?: Array<{
					/** Minimum Limit */
					minLimit?: number | string | null;
					/** Maximum Limit */
					maxLimit?: number | string | null;
					/** Details of Shipping Charge */
					shipCharge?: {
						/** Charge Per Item, value USD */
						amount?: number | string | null;
						/** Currency, eg. USD */
						currency?: string | null;
					} | null;
				}> | null;
			}> | null;
		}> | null;
		/** The identifier of the user or service that created the shipping template. Example: seller@example.com */
		createdBy?: string | null;
		/** The identifier of the user or service that last modified the shipping template. Example: seller@example.com */
		modifiedBy?: string | null;
		/** The timestamp in milliseconds since the Unix epoch (January 1, 1970, 00:00:00 UTC) was created. Example: 1599589180814 */
		createdDate?: number | string | null;
		/** The timestamp in milliseconds since the Unix epoch (January 1, 1970, 00:00:00 UTC) was modified. Example: 1599589209694 */
		modifiedDate?: number | string | null;
		/** Shipping type of template. Example - INTERNATIONAL */
		shippingType?: string | null;
		/** List of fulfilment center ids for international template. */
		fcDetails?: {
			/** Country name for which template has been created. */
			countryName?: string | null;
			/** Country code for which template has been created. */
			isoCountryCode?: string | null;
			/** Fulfilment center Ids for which template has been created. The fulfilmentcenterIds should belong to one country. */
			fulfillmentCenterIds?: Array<string> | null;
		} | null;
	};
	'settings.deleteShippingTemplate': {
		/** Shipping template ID */
		id?: string | null;
	};
	'settings.getAccount':
		| Array<{
				/** Operating Schedule for the carrier */
				carrierWeekendCalendar?: {
					/** The operating schedule for the carrier on Sundays. */
					sunday?: {
						/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
						workingDay?: boolean | null;
					} | null;
					/** Operating schedule for the carrier on Saturdays. */
					saturday?: {
						/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
						workingDay?: boolean | null;
					} | null;
				} | null;
				/** List of additional days on which the fulfillment center is closed. If there are no additional off days, then this list will be empty. Format for Date is ISO 8601. For example: '2021-07-16'(yyyy-MM-dd) */
				additionalDaysOff?: Array<string> | null;
		  }>
		| {
				calendarDayConfiguration?: {
					/** Operating Schedule for the carrier */
					carrierWeekendCalendar?: {
						/** The operating schedule for the carrier on Sundays. */
						sunday?: {
							/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
							workingDay?: boolean | null;
						} | null;
						/** Operating schedule for the carrier on Saturdays. */
						saturday?: {
							/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
							workingDay?: boolean | null;
						} | null;
					} | null;
					/** List of additional days on which the fulfillment center is closed. If there are no additional off days, then this list will be empty. Format for Date is ISO 8601. For example: '2021-07-16'(yyyy-MM-dd) */
					additionalDaysOff?: Array<string> | null;
				} | null;
		  };
	'settings.getActivationStatus': {
		/** Shipping Template Activation Status, possible values can be `NOT_ACTIVATED` or `ACTIVATED`. */
		activationStatus?: string | null;
		/** Activation Date */
		createdDate?: number | string | null;
		/** Activation Status Last Modified Date */
		modifiedDate?: number | string | null;
	};
	'settings.getCoverage': Array<{
		/** The fulfillment center or ship node Id which uniquely identifies each facility and is autogenerated during the creation of fulfillment center. Every time a facility is added, a new ship node id is generated. */
		shipNode?: string | null;
		/** Name of the fulfillment center. */
		shipNodeName?: string | null;
		/** Two day shipping regions defined by Walmart for sellers. */
		coverageArea?: Array<string> | null;
	}>;
	'settings.getPartnerConfigurations': {
		/** Details of partner */
		partner?: {
			/** The seller ID */
			partnerId?: string | null;
			/** The seller's legal name */
			partnerName?: string | null;
			/** The seller name shown on walmart.com */
			partnerDisplayName?: string | null;
			/** Partner/Seller ID for Walmart store URL */
			partnerStoreId?: string | null;
			/** A registered distinct identifier such as US Tax ID / Foreign Tax ID */
			businessRegNumber?: string | null;
			/** The country from where seller conducts their business | ISO 3166 Country code */
			countryOfIncorporation?: string | null;
		} | null;
		/** List of seller configurations like Seller Account & feed throttling values */
		configurations?: Array<
			| {
					/** Name of the configuration. Allowed value is ACCOUNT */
					configurationName?: string | null;
					configuration?: {
						/** Status of Seller Account */
						status?: string | null;
					} | null;
			  }
			| {
					/** Name of the configuration. Allowed value is FEED */
					configurationName?: string | null;
					configuration?: {
						/** List of feed throttling configurations */
						values?: Array<{
							/** The feed Type */
							feedType?: string | null;
							/** Details of throttling configurations */
							throttleConfigurations?: Array<{
								/** Type of the throttling configuration. Example 'SELLER' means throttling configurations at Seller level only. */
								type?: string | null;
								/** API call Rate */
								rate?: {
									/** Number of API calls that can be made in every replenish time window */
									count?: number | string | null;
									/** A time period set for throttling of number of API calls */
									replenishTimeWindow?: {
										/** The number representing size of time window */
										value?: number | string | null;
										/** The unit of measurement. Example: 'SECOND' */
										unitOfMeasurement?: string | null;
									} | null;
								} | null;
								/** The maximum allowed size of the feed file */
								fileSize?: {
									/** The number representing file size */
									value?: number | string | null;
									/** The unit of measurement. Example: 'BYTES' */
									unitOfMeasurement?: string | null;
								} | null;
							}> | null;
						}> | null;
					} | null;
			  }
		> | null;
	};
	'settings.getShippingConfigurations': {
		/** Details of partner */
		partner?: {
			/** The seller ID */
			partnerId?: string | null;
			/** The seller's legal name. */
			partnerName?: string | null;
			/** The seller name shown on walmart.com. */
			partnerDisplayName?: string | null;
			/** Partner/Seller ID for Walmart store URL. */
			partnerStoreId?: string | null;
			/** A registered distinct identifier such as US Tax ID / Foreign Tax ID. */
			businessRegNumber?: string | null;
			/** The country from where seller conducts their business | ISO 3166 Country code. */
			countryOfIncorporation?: string | null;
		} | null;
		/** List of seller configurations like lag time. */
		configurations?: Array<{
			/** Name of the configuration */
			configurationName?: string | null;
			configuration?: {
				/** List of item setup category level lag time exceptions configured for seller */
				categories?: Array<{
					/** Name of the item setup category which was used to request lag time exception */
					name?: string | null;
					/** Maximum lag time configured for the item setup category */
					fulfillmentLagTime?: number | string | null;
				}> | null;
			} | null;
		}> | null;
	};
	'settings.getShippingTemplate': {
		/** Shipping template ID */
		id?: string | null;
		/** Shipping template name */
		name?: string | null;
		/** Shipping template type, should be CUSTOM or 3PL Specific */
		type?: string | null;
		/** This is the shipping model type. TIERED_PRICING: This model means that you charge shipping based on the price of the item PER_SHIPMENT_PRICING: This model means that you charge shipping based on the weight of your items (per pound), or you charge shipping based on the number of items purchased… */
		rateModelType?: string | null;
		/** Shipping Template Status, Can be ACTIVE or INACTIVE status */
		status?: string | null;
		/** Array of different ship methods of a shipping template */
		shippingMethods?: Array<{
			/** | Attribute | Description | Data Type | | ---- | ----------------- | ------- | | VALUE | All Marketplace Sellers must offer Value shipping to Walmart.com customers for items that can't ship within expected transit times for standard shipping. | string | | STANDARD | You are required to offer… */
			shipMethod?: string | null;
			/** Shipping Method Status, Can be ACTIVE or INACTIVE status */
			status?: string | null;
			/** Contains an array of Regions, an array of Address Type, Transit Time and Per shipping charge or array of Tired Shipping Charge */
			configurations?: Array<{
				/** Supported Regions includes 48 State Street, 48 State – Street Po Box/Street, AK and HI – Street etc */
				regions?: Array<{
					/** For the US, the supported region code is C. Refer to the [link] */
					regionCode?: string | null;
					/** For the US, the supported region names include 48 State Street, 48 State - Street Po Box/Street, AK and HI-Street etc. Refer to the [link] . */
					regionName?: string | null;
					/** List of supported sub-region names. */
					subRegions?: Array<{
						/** Supported sub-region code. */
						subRegionCode?: string | null;
						/** Supported sub-region name. */
						subRegionName?: string | null;
						/** An array of states within a sub-region. */
						states?: Array<{
							/** The state code for a specific US state. Example: SD for South Dakota. */
							stateCode?: string | null;
							/** The full name of the US state. Example: South Dakota. */
							stateName?: string | null;
							/** An array of sub-regions within a state, designed for more precise shipping zone management. Example: SD_EAST, SD_WEST for South Dakota. */
							stateSubregions?: Array<{
								/** The code identifying a sub-region within a state. Example: SD1 for South Dakota East. */
								stateSubregionCode?: string | null;
								/** The name of a sub-region within a state. Example: SD_EAST. */
								stateSubregionName?: string | null;
							}> | null;
						}> | null;
					}> | null;
				}> | null;
				/** Supported address types like PO_BOX STREET MILITARY */
				addressTypes?: Array<string> | null;
				/** Time in transit */
				transitTime?: number | string | null;
				/** Charge per shipping */
				perShippingCharge?: {
					/** Unit of Measure eg. LB */
					unitOfMeasure?: string | null;
					/** Shipping and Handling Charge */
					shippingAndHandling?: {
						/** The numerical amount for that charge. Example: 9.99 */
						amount?: number | string | null;
						/** The type of currency for the charge. Example: USD for US Dollars */
						currency?: string | null;
					} | null;
					/** Per Item Charge */
					chargePerWeight?: {
						/** Charge Per weight, value USD */
						amount?: number | string | null;
						/** Currency, eg. USD */
						currency?: string | null;
					} | null;
					/** Per Weight Charge */
					chargePerItem?: {
						/** Charge Per Item, value USD */
						amount?: number | string | null;
						/** Currency, eg. USD */
						currency?: string | null;
					} | null;
				} | null;
				/** Tiered shipping charges */
				tieredShippingCharges?: Array<{
					/** Minimum limit */
					minLimit?: number | string | null;
					/** Maximum limit */
					maxLimit?: number | string | null;
					/** Details of shipping charge */
					shipCharge?: {
						/** Charge Per Item, value USD */
						amount?: number | string | null;
						/** Currency, eg. USD */
						currency?: string | null;
					} | null;
				}> | null;
			}> | null;
		}> | null;
		/** The identifier of the user or service that created the shipping template. Example: seller@example.com */
		createdBy?: string | null;
		/** The identifier of the user or service that last modified the shipping template. Example: seller@example.com */
		modifiedBy?: string | null;
		/** The timestamp in milliseconds since the Unix epoch (January 1, 1970, 00:00:00 UTC) was created. Example: 1599589180814 */
		createdDate?: number | string | null;
		/** The timestamp in milliseconds since the Unix epoch (January 1, 1970, 00:00:00 UTC) was modified. Example: 1599589209694 Example: 1599589209694 */
		modifiedDate?: number | string | null;
		/** Shipping type of template. Example - INTERNATIONAL */
		shippingType?: string | null;
		/** List of fulfilment center ids for international template. */
		fcDetails?: {
			/** Country name for which template has been created. */
			countryName?: string | null;
			/** Country code for which template has been created. */
			isoCountryCode?: string | null;
			/** Fulfilment center Ids for which template has been created. The fulfilmentcenterIds should belong to one country. */
			fulfillmentCenterIds?: Array<string> | null;
		} | null;
	};
	'settings.listCarrierMethods': Array<{
		/** Carrier Id */
		carrierMethodId?: string | null;
		/** Carrier Name */
		carrierMethodName?: string | null;
		/** Shipping method. Allowed Value is `GROUND`. */
		carrierMethodType?: string | null;
		/** A description for the method carrier. */
		carrierMethodDescription?: string | null;
	}>;
	'settings.listFulfillmentCenters': Array<{
		/** The fulfillment center or ship node Id which uniquely identifies each facility and is autogenerated during the creation of fulfillment center. Every time a facility is added, a new ship node id is generated. */
		shipNode?: string | null;
		/** Defines if the fulfillment center is physical, virtual, seller-owned, or third-party owned. Allowed values: PHYSICAL, VIRTUAL, 3PL. */
		nodeType?: string | null;
		/** Name of the fulfillment center. */
		shipNodeName?: string | null;
		/** Status of fulfillment center. Allowed values: ACTIVE, INACTIVE.. */
		status?: string | null;
		/** Time zone that the seller ships from. Allowed timezones: PST, MST, CST, EST, PDT, MDT, CDT, EDT, ADT, NDT, GMT, CET, TRT, IST, CTT, HKT, SGT, ICT, JST, KST, VST, and CLT. */
		timeZone?: string | null;
		/** The services supported by the defined physical ship node . The allowed values: TWO_DAY_DELIVERY, ONE_DAY_DELIVERY. */
		distributorSupportedServices?: Array<string> | null;
		/** Custom node identifier provided by seller. Allowed values are alphanumeric | String */
		customNodeId?: string | null;
		/** Postal code of the fulfillment center. */
		postalAddress?: {
			/** Street address of the fulfillment center. */
			addressLine1?: string | null;
			/** Street address of the fulfillment center. */
			addressLine2?: string | null;
			/** City of the fulfillment center. */
			city?: string | null;
			/** State of the fulfillment center. */
			state?: string | null;
			/** Time zone that the seller ships from. Allowed timezones: PST, MST, CST, EST, PDT, MDT, CDT, EDT, ADT, NDT, GMT, CET, TRT, IST, CTT, HKT, SGT, ICT, JST, KST, VST, and CLT. */
			country?: string | null;
			/** Postal code of the fulfillment center. */
			postalCode?: string | null;
		} | null;
		/** Shipping Details. */
		shippingDetails?: Array<{
			/** Shipping type provided. */
			twoDayShipping?: Array<{
				/** Name of the shipping carrier. Carrier names can be retrieved from the Get carrier methods API. */
				carrierMethodName?: string | null;
				/** Shipping method. */
				carrierMethodType?: string | null;
			}> | null;
		}> | null;
		/** Calendar day promise details. For examples, please refer to 'Sample 2 - Calendar Day Configurations' in request & response samples. */
		calendarDayConfiguration?: {
			/** Operating Schedule for the fulfillment center */
			standardProcessingSchedule?: {
				sunday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				monday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				tuesday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				wednesday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				thursday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				friday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				saturday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
			} | null;
			/** List of additional days on which the fulfillment center is closed. If there are no additional off days, then this list will be empty. Format for Date is ISO 8601. For example: '2021-07-16'(yyyy-MM-dd) */
			additionalDaysOff?: Array<string> | null;
			/** Operating Schedule for the carrier */
			carrierWeekendCalendar?: {
				sunday?: {
					/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
					workingDay?: boolean | null;
				} | null;
				saturday?: {
					/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
					workingDay?: boolean | null;
				} | null;
			} | null;
		} | null;
	}>;
	'settings.listProviders': Array<{
		/** The fulfillment center or ship node Id which uniquely identifies each facility and is autogenerated during the creation of fulfillment center. Every time a facility is added, a new ship node id is generated. */
		shipNode?: string | null;
		/** Name of the fulfillment center. */
		shipNodeName?: string | null;
	}>;
	'settings.listShippingTemplates': {
		/** Array of Shipping Templates */
		shippingTemplates?: Array<{
			/** Shipping Template ID */
			id?: string | null;
			/** Shipping Template Name */
			name?: string | null;
			/** Shipping Template Type */
			type?: string | null;
			/** Shipping Template/ Configurations active or inactive status */
			status?: string | null;
			rateModelType?: string | null;
			/** The identifier of the user or service that created the shipping template. Example: seller@example.com */
			createdBy?: string | null;
			/** The identifier of the user or service that last modified the shipping template. */
			modifiedBy?: string | null;
			/** Template Creation Date */
			createdDate?: number | string | null;
			/** Template Modified Date */
			modifiedDate?: number | string | null;
			/** Shipping type of template. Example - INTERNATIONAL */
			shippingType?: string | null;
		}> | null;
		/** Total Number of records in the response of the API */
		totalRecords?: number | string | null;
	};
	'settings.updateAccount': {
		/** Operating Schedule for the carrier */
		carrierWeekendCalendar?: {
			sunday?: {
				/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
				workingDay?: boolean | null;
			} | null;
			saturday?: {
				/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
				workingDay?: boolean | null;
			} | null;
		} | null;
		/** List of additional days on which the fulfillment center is closed. If there are no additional off days, then this list will be empty. Format for Date is ISO 8601. For example: '2021-07-16'(yyyy-MM-dd) */
		additionalDaysOff?: Array<string> | null;
	};
	'settings.updateFulfillmentCenter': {
		/** The fulfillment center or ship node Id which uniquely identifies each facility and is autogenerated during the creation of fulfillment center. Every time a facility is added, a new ship node id is generated. */
		shipNode?: string | null;
		/** Defines if the fulfillment center is physical,virtual, seller-owned, or third-party owned. Allowed values: PHYSICAL, VIRTUAL, 3PL. */
		nodeType?: string | null;
		/** Name of the fulfillment center. */
		shipNodeName?: string | null;
		/** Status of fulfillment center. Allowed values: ACTIVE, INACTIVE.. */
		status?: string | null;
		/** Time zone that the seller ships from. Allowed timezones: PST, MST, CST, EST, PDT, MDT, CDT, EDT, ADT, NDT, GMT, CET, TRT, IST, CTT, HKT, SGT, ICT, JST, KST, VST, and CLT. */
		timeZone?: string | null;
		/** The services supported by the defined physical ship node . The allowed values: TWO_DAY_DELIVERY, ONE_DAY_DELIVERY. */
		distributorSupportedServices?: Array<string> | null;
		/** Custom node identifier provided by seller. Allowed values are alphanumeric | String */
		customNodeId?: string | null;
		/** Postal code of the fulfillment center. */
		postalAddress?: {
			/** Street address of the fulfillment center. */
			addressLine1?: string | null;
			/** Street address of the fulfillment center. */
			addressLine2?: string | null;
			/** City of the fulfillment center. */
			city?: string | null;
			/** State of the fulfillment center. */
			state?: string | null;
			/** Time zone that the seller ships from. Allowed timezones: PST, MST, CST, EST, PDT, MDT, CDT, EDT, ADT, NDT, GMT, CET, TRT, IST, CTT, HKT, SGT, ICT, JST, KST, VST, and CLT. */
			country?: string | null;
			/** Postal code of the fulfillment center. */
			postalCode?: string | null;
		} | null;
		/** Shipping Details. */
		shippingDetails?: Array<{
			/** Shipping type provided. */
			twoDayShipping?: Array<{
				/** Name of the shipping carrier. Carrier names can be retrieved from the Get carrier methods API. */
				carrierMethodName?: string | null;
				/** Shipping method. */
				carrierMethodType?: string | null;
			}> | null;
		}> | null;
		/** Calendar day promise details. For examples, please refer to 'Sample 2 - Calendar Day Configurations' in request & response samples. */
		calendarDayConfiguration?: {
			/** Operating Schedule for the fulfillment center */
			standardProcessingSchedule?: {
				/** The processing schedule for the fulfillment center on Sundays. */
				sunday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				/** The processing schedule for the fulfillment center on Mondays. */
				monday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				/** The processing schedule for the fulfillment center on Tuesdays. */
				tuesday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				/** The processing schedule for the fulfillment center on Wednesdays. */
				wednesday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				/** The processing schedule for the fulfillment center on Thursdays. */
				thursday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				/** The processing schedule for the fulfillment center on Fridays. */
				friday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
				/** The processing schedule for the fulfillment center on Saturdays. */
				saturday?: {
					/** Flag to specify if shipNode is operational on the specified day of each week. Allowed values are true or false. */
					isWorkingDay?: boolean | null;
					/** Order processing cutoff time. Please note that cutoff time is respective of the seller’s time zone. Example: '09:30'(HH:mm) */
					cutOffTime?: string | null;
				} | null;
			} | null;
			/** List of additional days on which the fulfillment center is closed. If there are no additional off days, then this list will be empty. Format for Date is ISO 8601. For example: '2021-07-16'(yyyy-MM-dd) */
			additionalDaysOff?: Array<string> | null;
			/** Operating Schedule for the carrier */
			carrierWeekendCalendar?: {
				sunday?: {
					/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
					workingDay?: boolean | null;
				} | null;
				saturday?: {
					/** Flag to specify if carrier is operational on the specified day of each week. Allowed values are true or false. */
					workingDay?: boolean | null;
				} | null;
			} | null;
		} | null;
	};
	'settings.updateShippingTemplate': {
		/** Shipping template ID */
		id?: string | null;
		/** Shipping template name */
		name?: string | null;
		/** Shipping template type, should be CUSTOM or 3PL specific. */
		type?: string | null;
		/** This is the shipping model type. TIERED_PRICING: Shipping charges are based on the price of the item PER_SHIPMENT_PRICING: Shipping charges are based on the weight of your items (per pound), or the number of items purchased in an order */
		rateModelType?: string | null;
		/** Shipping template status. Can be ACTIVE or INACTIVE status */
		status?: string | null;
		/** Array of different shipping methods of a shipping template. */
		shippingMethods?: Array<{
			/** | Attribute | Description | Data Type |\n| ---- | ----------------- | ------- |\n| VALUE | All Marketplace sellers must offer value shipping to Walmart.com customers for items that can't ship within expected transit times for standard shipping. | string |\n| STANDARD | You are required to offer… */
			shipMethod?: string | null;
			/** Shipping method status. Can be ACTIVE or INACTIVE status. */
			status?: string | null;
			/** Contains an array of regions, address types, transit times and per shipping charge or an array of tired shipping charges. */
			configurations?: Array<{
				/** Array of shipping regions (for example, 48 contiguous states, AK, and HI), each with optional sub-regions and states. */
				regions?: Array<{
					/** For the US, the supported region code is C. Refer to the [link] */
					regionCode?: string | null;
					/** For the US, the supported region names include 48 State Street, 48 State - Street Po Box/Street, AK and HI-Street etc. Refer to the [link] . */
					regionName?: string | null;
					/** List of supported sub-region names. */
					subRegions?: Array<{
						/** Supported sub-region code. */
						subRegionCode?: string | null;
						/** Supported sub-region name. */
						subRegionName?: string | null;
						/** An array of states within a sub-region. */
						states?: Array<{
							/** The state code for a specific US state. Example: SD for South Dakota. */
							stateCode?: string | null;
							/** The full name of the US state. Example: South Dakota. */
							stateName?: string | null;
							/** An array of sub-regions within a state, designed for more precise shipping zone management. Example: SD_EAST, SD_WEST for South Dakota. */
							stateSubregions?: Array<{
								/** The code identifying a sub-region within a state. Example: SD1 for South Dakota East. */
								stateSubregionCode?: string | null;
								/** The name of a sub-region within a state. Example: SD_EAST. */
								stateSubregionName?: string | null;
							}> | null;
						}> | null;
					}> | null;
				}> | null;
				/** Supported address types like PO_BOX STREET MILITARY */
				addressTypes?: Array<string> | null;
				/** Time in transit */
				transitTime?: number | string | null;
				/** Charge per shipping */
				perShippingCharge?: {
					/** Unit of Measure, for example LB. */
					unitOfMeasure?: string | null;
					/** Shipping and handling charge. */
					shippingAndHandling?: {
						/** The numerical amount for that charge. Example: 9.99 */
						amount?: number | string | null;
						/** The type of currency for the charge. Example: USD for US Dollars */
						currency?: string | null;
					} | null;
					/** Per item charge. */
					chargePerWeight?: {
						/** Charge per weight in USD. */
						amount?: number | string | null;
						/** Currency, for example, USD. */
						currency?: string | null;
					} | null;
					/** Per Weight Charge */
					chargePerItem?: {
						/** Charge per item, in USD */
						amount?: number | string | null;
						/** Currency, eg. USD */
						currency?: string | null;
					} | null;
				} | null;
				/** Tiered Shipping Charges */
				tieredShippingCharges?: Array<{
					/** Minimum Limit */
					minLimit?: number | string | null;
					/** Maximum Limit */
					maxLimit?: number | string | null;
					/** Details of Shipping Charge */
					shipCharge?: {
						/** Charge per item, in USD */
						amount?: number | string | null;
						/** Currency, eg. USD */
						currency?: string | null;
					} | null;
				}> | null;
			}> | null;
		}> | null;
		/** The identifier of the user or service that created the shipping template. Example: seller@example.com */
		createdBy?: string | null;
		/** The identifier of the user or service that last modified the shipping template. Example: seller@example.com */
		modifiedBy?: string | null;
		/** The timestamp in milliseconds since the Unix epoch (January 1, 1970, 00:00:00 UTC) was created. Example: 1599589180814 */
		createdDate?: number | string | null;
		/** The timestamp in milliseconds since the Unix epoch (January 1, 1970, 00:00:00 UTC) was modified. Example: 1599589209694 */
		modifiedDate?: number | string | null;
		/** Shipping type of template. Example - INTERNATIONAL */
		shippingType?: string | null;
		/** List of fulfilment center ids for international template. */
		fcDetails?: {
			/** Country name for which template has been created. */
			countryName?: string | null;
			/** Country code for which template has been created. */
			isoCountryCode?: string | null;
			/** Fulfilment center Ids for which template has been created. The fulfilmentcenterIds should belong to one country. */
			fulfillmentCenterIds?: Array<string> | null;
		} | null;
	};
	'shipping.createLabel': {
		/** Response payload containing the generated label tracking details. */
		data?: {
			/** Purchase Order Id */
			purchaseOrderId?: string | null;
			/** Tracking Number */
			trackingNo?: string | null;
			/** Box Items */
			boxItems?: Array<{
				/** sku of an item */
				sku?: string | null;
				/** Quantity of Item */
				quantity?: number | string | null;
				/** PO Line Number */
				lineNumber?: string | null;
				/** The name of the product. This parameter is required if carrier is opted as 'Yanwen' and also for shipping from India(IN) to United-States(US). */
				productName?: string | null;
				/** The name of the product in Mandarin. This parameter is required if carrier is opted as 'Yanwen'. */
				productNameInLocale?: string | null;
				/** HS Code. This is a mandatory field for India(IN) to United-States(US) shipping */
				hsCode?: string | null;
				/** Origin State. This is a mandatory field for India(IN) to United-States(US) shipping */
				originState?: string | null;
				/** Origin City. This is a mandatory field for India(IN) to United-States(US) shipping */
				originCity?: string | null;
				/** Country of Origin. This is a mandatory field for India(IN) to United-States(US) shipping */
				countryOfOrigin?: string | null;
			}> | null;
			/** Carrier Short Name */
			carrierName?: string | null;
			/** Carrier Full Name */
			carrierFullName?: string | null;
			/** Carrier Service Type */
			carrierServiceType?: string | null;
			/** Tracking URL */
			trackingUrl?: string | null;
			/** Add Ons Response */
			addOns?: Array<{
				/** Name of the AddOn type. */
				name?: string | null;
				/** Charge of add-on type. */
				charge?: {
					/** Amount */
					amount?: number | string | null;
					/** Currency */
					currency?: string | null;
				} | null;
				/** Declared value of shipment. This value is applicable in case of INSURANCE add-on type only. */
				declaredValue?: {
					/** Amount */
					amount?: number | string | null;
					/** Currency */
					currency?: string | null;
				} | null;
				/** Reference link for the add-on type. */
				refLink?: string | null;
				/** Status of the add-on type. */
				status?: string | null;
			}> | null;
		} | null;
		/** List of error details describing why the request failed. */
		errors?: Array<{
			/** Additional contextual information about the error. */
			info?: string | null;
			/** Error code identifying the failure reason. */
			code?: string | null;
			/** Name of the request field that triggered this error, when applicable. */
			field?: string | null;
			/** Human-readable description of the error. */
			description?: string | null;
			/** Severity level of the error. */
			severity?: string | null;
			/** Category classifying the origin of the error. */
			category?: string | null;
			/** HTTP status code associated with this error. */
			httpStatus?: number | string | null;
		}> | null;
	};
	'shipping.createScanForm': {
		/** Response payload for the operation. */
		data?: {
			/** Manifest ID returned by the create scan form API. Use this value to download the scan form or for future reference. */
			manifestId?: string | null;
			/** Status of the scan form request. Example: SUCCESS. */
			status?: string | null;
		} | null;
	};
	'shipping.discardLabel': {
		/** Returns `true` if the label was successfully discarded. */
		data?: boolean | null;
		/** List of error details describing why the request failed. */
		errors?: Array<{
			/** Additional contextual information about the error. */
			info?: string | null;
			/** Error code identifying the failure reason. */
			code?: string | null;
			/** Name of the request field that triggered this error, when applicable. */
			field?: string | null;
			/** Human-readable description of the error. */
			description?: string | null;
			/** Severity level of the error. */
			severity?: string | null;
			/** Category classifying the origin of the error. */
			category?: string | null;
			/** HTTP status code associated with this error. */
			httpStatus?: number | string | null;
		}> | null;
	};
	'shipping.getEstimate': {
		/** Response payload containing the list of shipping cost estimates for available services. */
		data?: {
			/** List of estimates. */
			estimates?: Array<{
				/** Service type group name. */
				serviceTypeGroupName?: string | null;
				/** Service type group display name. */
				serviceTypeGroupDisplayName?: string | null;
				/** Carrier service type. */
				name?: string | null;
				/** Carrier service type display name. */
				displayName?: string | null;
				/** Estimated Rate */
				estimatedRate?: {
					amount?: number | string | null;
					currency?: string | null;
				} | null;
				/** Delivery Date */
				deliveryDate?: string | null;
				/** Carrier Short Name */
				carrierName?: string | null;
				/** Carrier Display Name */
				carrierDisplayName?: string | null;
				/** Delivery Promise Fulfilled */
				isDeliveryPromiseFulfilled?: boolean | null;
				/** Add Ons Response */
				addOns?: Array<{
					/** Name of the AddOn type. */
					name?: string | null;
					/** Charge of add-on type. */
					charge?: {
						/** Amount */
						amount?: number | string | null;
						/** Currency */
						currency?: string | null;
					} | null;
					/** Declared value of shipment. This value is applicable in case of INSURANCE add-on type only. */
					declaredValue?: {
						/** Amount */
						amount?: number | string | null;
						/** Currency */
						currency?: string | null;
					} | null;
					/** Reference link for the add-on type. */
					refLink?: string | null;
					/** Status of the add-on type. */
					status?: string | null;
				}> | null;
			}> | null;
			/** Alert message displayed when there are issues fetching estimates for the carrier service type. */
			alertMessage?: string | null;
		} | null;
		/** List of error details describing why the request failed. */
		errors?: Array<{
			/** Additional contextual information about the error. */
			info?: string | null;
			/** Error code identifying the failure reason. */
			code?: string | null;
			/** Name of the request field that triggered this error, when applicable. */
			field?: string | null;
			/** Human-readable description of the error. */
			description?: string | null;
			/** Severity level of the error. */
			severity?: string | null;
			/** Category classifying the origin of the error. */
			category?: string | null;
			/** HTTP status code associated with this error. */
			httpStatus?: number | string | null;
		}> | null;
	};
	'shipping.getLabel': {
		/** List of label details generated for the specified purchase order ID. */
		data?: Array<{
			/** Purchase Order Id */
			purchaseOrderId?: string | null;
			/** Tracking Number */
			trackingNo?: string | null;
			/** Box Items */
			boxItems?: Array<{
				/** sku of an item */
				sku?: string | null;
				/** Quantity of Item */
				quantity?: number | string | null;
				/** PO Line Number */
				lineNumber?: string | null;
				/** Name of the Product. This is a mandatory field if carrier is opted as 'Yanwen' and also for India(IN) to United-States(US) shipping */
				productName?: string | null;
				/** Name of the Product in Mandarin. This is a mandatory field if carrier is opted as 'Yanwen' */
				productNameInLocale?: string | null;
				/** HS Code. This is a mandatory field for India(IN) to United-States(US) shipping */
				hsCode?: string | null;
				/** Origin State. This is a mandatory field for India(IN) to United-States(US) shipping */
				originState?: string | null;
				/** Origin City. This is a mandatory field for India(IN) to United-States(US) shipping */
				originCity?: string | null;
				/** Country of Origin. This is a mandatory field for India(IN) to United-States(US) shipping */
				countryOfOrigin?: string | null;
			}> | null;
			/** Carrier Short Name */
			carrierName?: string | null;
			/** Carrier Full Name */
			carrierFullName?: string | null;
			/** Carrier Service Type */
			carrierServiceType?: string | null;
			/** Tracking URL */
			trackingUrl?: string | null;
			/** Add Ons Response */
			addOns?: Array<{
				/** Name of the AddOn type. */
				name?: string | null;
				/** Charge of add-on type. */
				charge?: {
					/** Amount */
					amount?: number | string | null;
					/** Currency */
					currency?: string | null;
				} | null;
				/** Declared value of shipment. This value is applicable in case of INSURANCE add-on type only. */
				declaredValue?: {
					/** Amount */
					amount?: number | string | null;
					/** Currency */
					currency?: string | null;
				} | null;
				/** Reference link for the add-on type. */
				refLink?: string | null;
				/** Status of the add-on type. */
				status?: string | null;
			}> | null;
		}> | null;
		/** List of error details describing why the request failed. */
		errors?: Array<{
			/** Additional contextual information about the error. */
			info?: string | null;
			/** Error code identifying the failure reason. */
			code?: string | null;
			/** Name of the request field that triggered this error, when applicable. */
			field?: string | null;
			/** Human-readable description of the error. */
			description?: string | null;
			/** Severity level of the error. */
			severity?: string | null;
			/** Category classifying the origin of the error. */
			category?: string | null;
			/** HTTP status code associated with this error. */
			httpStatus?: number | string | null;
		}> | null;
	};
	'shipping.getLabelByTracking': FileOutput;
	'shipping.getScanForm': FileOutput;
	'shipping.getShipOnDate': WalmartGetshipondateCommonResponseShipOnDateResponse;
	'shipping.listCarriers': {
		/** carriers */
		carriers?: Array<{
			/** The carrier ID. A unique identifier for the carrier. */
			carrierId?: string | null;
			/** The carrier short name. */
			shortName?: string | null;
			/** The carrier name. */
			carrierName?: string | null;
		}> | null;
		/** List of error details describing why the request failed. */
		errors?: Array<{
			/** Additional contextual information about the error. */
			info?: string | null;
			/** Error code identifying the failure reason. */
			code?: string | null;
			/** Name of the request field that triggered this error, when applicable. */
			field?: string | null;
			/** Human-readable description of the error. */
			description?: string | null;
			/** Severity level of the error. */
			severity?: string | null;
			/** Category classifying the origin of the error. */
			category?: string | null;
			/** HTTP status code associated with this error. */
			httpStatus?: number | string | null;
		}> | null;
	};
	'shipping.listPackageTypes': {
		/** List of supported carrier package types. */
		data?: Array<{
			/** The carrier package Id */
			id?: string | null;
			/** The carrier package short name */
			packageTypeShortName?: string | null;
			/** The carrier package display name */
			packageTypeDisplayName?: string | null;
			/** The package length.The Unit is determined by dimensionUnit. */
			length?: number | string | null;
			/** The package width.The Unit is determined by dimensionUnit. */
			width?: number | string | null;
			/** The package height.The Unit is determined by dimensionUnit. */
			height?: number | string | null;
			/** The package dimension unit. Allowed values: IN (inches), FT (feet), CM (centimeters). */
			dimensionUnit?: string | null;
		}> | null;
		/** List of error details describing why the request failed. */
		errors?: Array<{
			/** Additional contextual information about the error. */
			info?: string | null;
			/** Error code identifying the failure reason. */
			code?: string | null;
			/** Name of the request field that triggered this error, when applicable. */
			field?: string | null;
			/** Human-readable description of the error. */
			description?: string | null;
			/** Severity level of the error. */
			severity?: string | null;
			/** Category classifying the origin of the error. */
			category?: string | null;
			/** HTTP status code associated with this error. */
			httpStatus?: number | string | null;
		}> | null;
	};
	'simplifiedShipping.create':
		| Array<{
				/** Simplified Shipping Settings */
				simplifiedShippingSettings?: {
					/** Account configuration to be set for a seller, comprising of Carrier configurations and Region configurations. */
					accountConfigs?: {
						/** Flag used to migrate/not migrate all the eligible offers for a seller. */
						migrateEligibleOffers?: boolean | null;
						/** Provides all carrier services you use during the order execution for the respective shipping methods. You can rate shop within the recommended ship method while staying protected against carrier delays. */
						carrierConfigs?: Array<{
							/** Defines the shipping speed and associated carrier services that you typically use to fulfill the orders. SSS automatically calculates accurate transit times, reduces manual setup and keeps your OTD protected from carrier delays. */
							shippingMethod?: string | null;
							/** Carrier configurations to use for shipping, including carrier details and corresponding region coverage. */
							configurations?: Array<{
								/** Region configurations specifying shipping coverage by carrier. */
								regions?: Array<{
									/** Region code for covered shipping. */
									regionCode?: string | null;
									/** Region name for covered shipping. */
									regionName?: string | null;
									/** Subregion configurations covered by this carrier. */
									subRegions?: Array<{
										/** Subregion code for covered shipping. */
										subRegionCode?: string | null;
										/** Subregion name for covered shipping. */
										subRegionName?: string | null;
										/** States covered in this subregion for shipping. */
										states?: Array<{
											/** State code or covered shipping. */
											stateCode?: string | null;
											/** State name for covered shipping. */
											stateName?: string | null;
										}> | null;
									}> | null;
								}> | null;
								/** The address types eligible for shipping within the specified region, subregion, and states. */
								addressTypes?: Array<string> | null;
								/** Shipping charge to be applied for the given carrier service and region. */
								shippingCharge?: Array<{
									/** Type of shipping rate model. `PER_SHIPMENT_PRICING`: Charges based on item weight (per pound) or quantity per order. */
									rateModelType?: string | null;
									/** Charge per shipping. */
									perShippingCharge?: {
										/** Unit of measure for shipping charges (For example, LB). */
										unitOfMeasure?: string | null;
										/** Shipping and handling charge */
										shippingAndHandling?: {
											/** Shipping and handling charge amount. */
											amount?: number | string | null;
											/** The type of currency for the charge. Example: `USD` for US Dollars */
											currency?: string | null;
										} | null;
										/** Shipping charge per unit weight (amount and currency). */
										chargePerWeight?: {
											/** Charge Per weight, value USD */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
										/** Shipping charge per item. */
										chargePerItem?: {
											/** Charge amount per item. */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
									} | null;
								}> | null;
							}> | null;
							/** Carrier configurations to use for shipping, such as carrier name and carrier service. */
							carriers?: Array<{
								/** Name of the carrier to use for shipping. */
								carrierName?: string | null;
								/** Service name of the carrier to use for shipping */
								carrierService?: string | null;
							}> | null;
						}> | null;
					} | null;
				} | null;
		  }>
		| {
				/** Simplified Shipping Settings */
				simplifiedShippingSettings?: {
					/** Account configuration to be set for a seller, comprising of Carrier configurations and Region configurations. */
					accountConfigs?: {
						/** Flag used to migrate/not migrate all the eligible offers for a seller. */
						migrateEligibleOffers?: boolean | null;
						/** Provides all carrier services you use during the order execution for the respective shipping methods. You can rate shop within the recommended ship method while staying protected against carrier delays. */
						carrierConfigs?: Array<{
							/** Defines the shipping speed and associated carrier services that you typically use to fulfill the orders. SSS automatically calculates accurate transit times, reduces manual setup and keeps your OTD protected from carrier delays. */
							shippingMethod?: string | null;
							/** Carrier configurations to use for shipping, including carrier details and corresponding region coverage. */
							configurations?: Array<{
								/** Region configurations specifying shipping coverage by carrier. */
								regions?: Array<{
									/** Region code for covered shipping. */
									regionCode?: string | null;
									/** Region name for covered shipping. */
									regionName?: string | null;
									/** Subregion configurations covered by this carrier. */
									subRegions?: Array<{
										/** Subregion code for covered shipping. */
										subRegionCode?: string | null;
										/** Subregion name for covered shipping. */
										subRegionName?: string | null;
										/** States covered in this subregion for shipping. */
										states?: Array<{
											/** State code or covered shipping. */
											stateCode?: string | null;
											/** State name for covered shipping. */
											stateName?: string | null;
										}> | null;
									}> | null;
								}> | null;
								/** The address types eligible for shipping within the specified region, subregion, and states. */
								addressTypes?: Array<string> | null;
								/** Shipping charge to be applied for the given carrier service and region. */
								shippingCharge?: Array<{
									/** Type of shipping rate model. `PER_SHIPMENT_PRICING`: Charges based on item weight (per pound) or quantity per order. */
									rateModelType?: string | null;
									/** Charge per shipping. */
									perShippingCharge?: {
										/** Unit of measure for shipping charges (For example, LB). */
										unitOfMeasure?: string | null;
										/** Shipping and handling charge */
										shippingAndHandling?: {
											/** Shipping and handling charge amount. */
											amount?: number | string | null;
											/** The type of currency for the charge. Example: `USD` for US Dollars */
											currency?: string | null;
										} | null;
										/** Shipping charge per unit weight (amount and currency). */
										chargePerWeight?: {
											/** Charge Per weight, value USD */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
										/** Shipping charge per item. */
										chargePerItem?: {
											/** Charge amount per item. */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
									} | null;
								}> | null;
							}> | null;
							/** Carrier configurations to use for shipping, such as carrier name and carrier service. */
							carriers?: Array<{
								/** Name of the carrier to use for shipping. */
								carrierName?: string | null;
								/** Service name of the carrier to use for shipping */
								carrierService?: string | null;
							}> | null;
						}> | null;
					} | null;
				} | null;
		  };
	'simplifiedShipping.get':
		| Array<{
				/** Simplified Shipping Settings */
				simplifiedShippingSettings?: {
					/** Account configuration to be set for a seller, comprising of Carrier configurations and Region configurations. */
					accountConfigs?: {
						/** Flag used to migrate/not migrate all the eligible offers for a seller. */
						migrateEligibleOffers?: boolean | null;
						/** Provides all carrier services you use during the order execution for the respective shipping methods. You can rate shop within the recommended ship method while staying protected against carrier delays. */
						carrierConfigs?: Array<{
							/** Defines the shipping speed and associated carrier services that you typically use to fulfill the orders. SSS automatically calculates accurate transit times, reduces manual setup and keeps your OTD protected from carrier delays. */
							shippingMethod?: string | null;
							/** Carrier configurations to use for shipping, including carrier details and corresponding region coverage. */
							configurations?: Array<{
								/** Region configurations specifying shipping coverage by carrier. */
								regions?: Array<{
									/** Region code for covered shipping. */
									regionCode?: string | null;
									/** Region name for covered shipping. */
									regionName?: string | null;
									/** Subregion configurations covered by this carrier. */
									subRegions?: Array<{
										/** Subregion code for covered shipping. */
										subRegionCode?: string | null;
										/** Subregion name for covered shipping. */
										subRegionName?: string | null;
										/** States covered in this subregion for shipping. */
										states?: Array<{
											/** State code or covered shipping. */
											stateCode?: string | null;
											/** State name for covered shipping. */
											stateName?: string | null;
										}> | null;
									}> | null;
								}> | null;
								/** The address types eligible for shipping within the specified region, subregion, and states. */
								addressTypes?: Array<string> | null;
								/** Shipping charge to be applied for the given carrier service and region. */
								shippingCharge?: Array<{
									/** Type of shipping rate model. `PER_SHIPMENT_PRICING`: Charges based on item weight (per pound) or quantity per order. */
									rateModelType?: string | null;
									/** Charge per shipping. */
									perShippingCharge?: {
										/** Unit of measure for shipping charges (For example, LB). */
										unitOfMeasure?: string | null;
										/** Shipping and handling charge */
										shippingAndHandling?: {
											/** Shipping and handling charge amount. */
											amount?: number | string | null;
											/** The type of currency for the charge. Example: `USD` for US Dollars */
											currency?: string | null;
										} | null;
										/** Shipping charge per unit weight (amount and currency). */
										chargePerWeight?: {
											/** Charge Per weight, value USD */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
										/** Shipping charge per item. */
										chargePerItem?: {
											/** Charge amount per item. */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
									} | null;
								}> | null;
							}> | null;
							/** Carrier configurations to use for shipping, such as carrier name and carrier service. */
							carriers?: Array<{
								/** Name of the carrier to use for shipping. */
								carrierName?: string | null;
								/** Service name of the carrier to use for shipping */
								carrierService?: string | null;
							}> | null;
						}> | null;
					} | null;
					/** List of all fulfillment center IDs and their configurations. */
					shipNodeConfigs?: Array<{
						/** Array of fulfillment center IDs designated as shipping nodes. */
						shipNodes?: Array<string> | null;
						/** Indicates whether the fulfillment center configuration settings override the account-level settings. */
						isOverridden?: boolean | null;
						/** Custom shipping setting descriptive name. */
						customShippingRuleName?: string | null;
						/** Provides all carrier services you use during the order execution for the respective shipping methods. You can rate shop within the recommended ship method while staying protected against carrier delays. */
						carrierConfigs?: Array<{
							/** Defines the shipping speed and associated carrier services that you typically use to fulfill the orders. SSS automatically calculates accurate transit times, reduces manual setup and keeps your OTD protected from carrier delays. */
							shippingMethod?: string | null;
							/** Carrier configurations to use for shipping, including carrier details and corresponding region coverage. */
							configurations?: Array<{
								/** Region configurations specifying shipping coverage by carrier. */
								regions?: Array<{
									/** Region code for covered shipping. */
									regionCode?: string | null;
									/** Region name for covered shipping. */
									regionName?: string | null;
									/** Subregion configurations covered by this carrier. */
									subRegions?: Array<{
										/** Subregion code for covered shipping. */
										subRegionCode?: string | null;
										/** Subregion name for covered shipping. */
										subRegionName?: string | null;
										/** States covered in this subregion for shipping. */
										states?: Array<{
											/** State code or covered shipping. */
											stateCode?: string | null;
											/** State name for covered shipping. */
											stateName?: string | null;
										}> | null;
									}> | null;
								}> | null;
								/** The address types eligible for shipping within the specified region, subregion, and states. */
								addressTypes?: Array<string> | null;
								/** Shipping charge to be applied for the given carrier service and region. */
								shippingCharge?: Array<{
									/** This is the shipping model type. `PER_SHIPMENT_PRICING`: This model means that you charge shipping based on the weight of your items (per pound), or you charge shipping based on the number of items purchased in an order */
									rateModelType?: string | null;
									/** Charge per shipping. */
									perShippingCharge?: {
										/** Unit of measure for shipping charges (For example, LB). */
										unitOfMeasure?: string | null;
										/** Shipping and handling charge */
										shippingAndHandling?: {
											/** Shipping and handling charge amount. */
											amount?: number | string | null;
											/** The type of currency for the charge. Example: `USD` for US Dollars */
											currency?: string | null;
										} | null;
										/** Shipping charge per unit weight (amount and currency). */
										chargePerWeight?: {
											/** Charge Per weight, value USD */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
										/** Shipping charge per item. */
										chargePerItem?: {
											/** Charge amount per item. */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
									} | null;
								}> | null;
							}> | null;
							/** Carrier configurations to use for shipping, such as carrier name and carrier service. */
							carriers?: Array<{
								/** Name of the carrier to use for shipping. */
								carrierName?: string | null;
								/** Service name of the carrier to use for shipping */
								carrierService?: string | null;
							}> | null;
						}> | null;
					}> | null;
				} | null;
		  }>
		| {
				/** Simplified Shipping Settings */
				simplifiedShippingSettings?: {
					/** Account configuration to be set for a seller, comprising of Carrier configurations and Region configurations. */
					accountConfigs?: {
						/** Flag used to migrate/not migrate all the eligible offers for a seller. */
						migrateEligibleOffers?: boolean | null;
						/** Provides all carrier services you use during the order execution for the respective shipping methods. You can rate shop within the recommended ship method while staying protected against carrier delays. */
						carrierConfigs?: Array<{
							/** Defines the shipping speed and associated carrier services that you typically use to fulfill the orders. SSS automatically calculates accurate transit times, reduces manual setup and keeps your OTD protected from carrier delays. */
							shippingMethod?: string | null;
							/** Carrier configurations to use for shipping, including carrier details and corresponding region coverage. */
							configurations?: Array<{
								/** Region configurations specifying shipping coverage by carrier. */
								regions?: Array<{
									/** Region code for covered shipping. */
									regionCode?: string | null;
									/** Region name for covered shipping. */
									regionName?: string | null;
									/** Subregion configurations covered by this carrier. */
									subRegions?: Array<{
										/** Subregion code for covered shipping. */
										subRegionCode?: string | null;
										/** Subregion name for covered shipping. */
										subRegionName?: string | null;
										/** States covered in this subregion for shipping. */
										states?: Array<{
											/** State code or covered shipping. */
											stateCode?: string | null;
											/** State name for covered shipping. */
											stateName?: string | null;
										}> | null;
									}> | null;
								}> | null;
								/** The address types eligible for shipping within the specified region, subregion, and states. */
								addressTypes?: Array<string> | null;
								/** Shipping charge to be applied for the given carrier service and region. */
								shippingCharge?: Array<{
									/** Type of shipping rate model. `PER_SHIPMENT_PRICING`: Charges based on item weight (per pound) or quantity per order. */
									rateModelType?: string | null;
									/** Charge per shipping. */
									perShippingCharge?: {
										/** Unit of measure for shipping charges (For example, LB). */
										unitOfMeasure?: string | null;
										/** Shipping and handling charge */
										shippingAndHandling?: {
											/** Shipping and handling charge amount. */
											amount?: number | string | null;
											/** The type of currency for the charge. Example: `USD` for US Dollars */
											currency?: string | null;
										} | null;
										/** Shipping charge per unit weight (amount and currency). */
										chargePerWeight?: {
											/** Charge Per weight, value USD */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
										/** Shipping charge per item. */
										chargePerItem?: {
											/** Charge amount per item. */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
									} | null;
								}> | null;
							}> | null;
							/** Carrier configurations to use for shipping, such as carrier name and carrier service. */
							carriers?: Array<{
								/** Name of the carrier to use for shipping. */
								carrierName?: string | null;
								/** Service name of the carrier to use for shipping */
								carrierService?: string | null;
							}> | null;
						}> | null;
					} | null;
					/** List of all fulfillment center IDs and their configurations. */
					shipNodeConfigs?: Array<{
						/** Array of fulfillment center IDs designated as shipping nodes. */
						shipNodes?: Array<string> | null;
						/** Indicates whether the fulfillment center configuration settings override the account-level settings. */
						isOverridden?: boolean | null;
						/** Custom shipping setting descriptive name. */
						customShippingRuleName?: string | null;
						/** Provides all carrier services you use during the order execution for the respective shipping methods. You can rate shop within the recommended ship method while staying protected against carrier delays. */
						carrierConfigs?: Array<{
							/** Defines the shipping speed and associated carrier services that you typically use to fulfill the orders. SSS automatically calculates accurate transit times, reduces manual setup and keeps your OTD protected from carrier delays. */
							shippingMethod?: string | null;
							/** Carrier configurations to use for shipping, including carrier details and corresponding region coverage. */
							configurations?: Array<{
								/** Region configurations specifying shipping coverage by carrier. */
								regions?: Array<{
									/** Region code for covered shipping. */
									regionCode?: string | null;
									/** Region name for covered shipping. */
									regionName?: string | null;
									/** Subregion configurations covered by this carrier. */
									subRegions?: Array<{
										/** Subregion code for covered shipping. */
										subRegionCode?: string | null;
										/** Subregion name for covered shipping. */
										subRegionName?: string | null;
										/** States covered in this subregion for shipping. */
										states?: Array<{
											/** State code or covered shipping. */
											stateCode?: string | null;
											/** State name for covered shipping. */
											stateName?: string | null;
										}> | null;
									}> | null;
								}> | null;
								/** The address types eligible for shipping within the specified region, subregion, and states. */
								addressTypes?: Array<string> | null;
								/** Shipping charge to be applied for the given carrier service and region. */
								shippingCharge?: Array<{
									/** This is the shipping model type. `PER_SHIPMENT_PRICING`: This model means that you charge shipping based on the weight of your items (per pound), or you charge shipping based on the number of items purchased in an order */
									rateModelType?: string | null;
									/** Charge per shipping. */
									perShippingCharge?: {
										/** Unit of measure for shipping charges (For example, LB). */
										unitOfMeasure?: string | null;
										/** Shipping and handling charge */
										shippingAndHandling?: {
											/** Shipping and handling charge amount. */
											amount?: number | string | null;
											/** The type of currency for the charge. Example: `USD` for US Dollars */
											currency?: string | null;
										} | null;
										/** Shipping charge per unit weight (amount and currency). */
										chargePerWeight?: {
											/** Charge Per weight, value USD */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
										/** Shipping charge per item. */
										chargePerItem?: {
											/** Charge amount per item. */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
									} | null;
								}> | null;
							}> | null;
							/** Carrier configurations to use for shipping, such as carrier name and carrier service. */
							carriers?: Array<{
								/** Name of the carrier to use for shipping. */
								carrierName?: string | null;
								/** Service name of the carrier to use for shipping */
								carrierService?: string | null;
							}> | null;
						}> | null;
					}> | null;
				} | null;
		  };
	'simplifiedShipping.migrateOffers': {
		/** A unique ID, returned from the Bulk Migration API, used for tracking the Feed File. */
		feedId?: string | null;
	};
	'simplifiedShipping.update':
		| Array<{
				/** Simplified Shipping Settings */
				simplifiedShippingSettings?: {
					/** Account configuration to be set for a seller, comprising of Carrier configurations and Region configurations. */
					accountConfigs?: {
						/** Flag used to migrate/not migrate all the eligible offers for a seller. */
						migrateEligibleOffers?: boolean | null;
						/** Provides all carrier services you use during the order execution for the respective shipping methods. You can rate shop within the recommended ship method while staying protected against carrier delays. */
						carrierConfigs?: Array<{
							/** Defines the shipping speed and associated carrier services that you typically use to fulfill the orders. SSS automatically calculates accurate transit times, reduces manual setup and keeps your OTD protected from carrier delays. */
							shippingMethod?: string | null;
							/** Carrier configurations to use for shipping, including carrier details and corresponding region coverage. */
							configurations?: Array<{
								/** Region configurations specifying shipping coverage by carrier. */
								regions?: Array<{
									/** Region code for covered shipping. */
									regionCode?: string | null;
									/** Region name for covered shipping. */
									regionName?: string | null;
									/** Subregion configurations covered by this carrier. */
									subRegions?: Array<{
										/** Subregion code for covered shipping. */
										subRegionCode?: string | null;
										/** Subregion name for covered shipping. */
										subRegionName?: string | null;
										/** States covered in this subregion for shipping. */
										states?: Array<{
											/** State code or covered shipping. */
											stateCode?: string | null;
											/** State name for covered shipping. */
											stateName?: string | null;
										}> | null;
									}> | null;
								}> | null;
								/** The address types eligible for shipping within the specified region, subregion, and states. */
								addressTypes?: Array<string> | null;
								/** Shipping charge to be applied for the given carrier service and region. */
								shippingCharge?: Array<{
									/** Type of shipping rate model. `PER_SHIPMENT_PRICING`: Charges based on item weight (per pound) or quantity per order. */
									rateModelType?: string | null;
									/** Charge per shipping. */
									perShippingCharge?: {
										/** Unit of measure for shipping charges (For example, LB). */
										unitOfMeasure?: string | null;
										/** Shipping and handling charge */
										shippingAndHandling?: {
											/** Shipping and handling charge amount. */
											amount?: number | string | null;
											/** The type of currency for the charge. Example: `USD` for US Dollars */
											currency?: string | null;
										} | null;
										/** Shipping charge per unit weight (amount and currency). */
										chargePerWeight?: {
											/** Charge Per weight, value USD */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
										/** Shipping charge per item. */
										chargePerItem?: {
											/** Charge amount per item. */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
									} | null;
								}> | null;
							}> | null;
							/** Carrier configurations to use for shipping, such as carrier name and carrier service. */
							carriers?: Array<{
								/** Name of the carrier to use for shipping. */
								carrierName?: string | null;
								/** Service name of the carrier to use for shipping */
								carrierService?: string | null;
							}> | null;
						}> | null;
					} | null;
				} | null;
		  }>
		| {
				/** Simplified Shipping Settings */
				simplifiedShippingSettings?: {
					/** Account configuration to be set for a seller, comprising of Carrier configurations and Region configurations. */
					accountConfigs?: {
						/** Flag used to migrate/not migrate all the eligible offers for a seller. */
						migrateEligibleOffers?: boolean | null;
						/** Provides all carrier services you use during the order execution for the respective shipping methods. You can rate shop within the recommended ship method while staying protected against carrier delays. */
						carrierConfigs?: Array<{
							/** Defines the shipping speed and associated carrier services that you typically use to fulfill the orders. SSS automatically calculates accurate transit times, reduces manual setup and keeps your OTD protected from carrier delays. */
							shippingMethod?: string | null;
							/** Carrier configurations to use for shipping, including carrier details and corresponding region coverage. */
							configurations?: Array<{
								/** Region configurations specifying shipping coverage by carrier. */
								regions?: Array<{
									/** Region code for covered shipping. */
									regionCode?: string | null;
									/** Region name for covered shipping. */
									regionName?: string | null;
									/** Subregion configurations covered by this carrier. */
									subRegions?: Array<{
										/** Subregion code for covered shipping. */
										subRegionCode?: string | null;
										/** Subregion name for covered shipping. */
										subRegionName?: string | null;
										/** States covered in this subregion for shipping. */
										states?: Array<{
											/** State code or covered shipping. */
											stateCode?: string | null;
											/** State name for covered shipping. */
											stateName?: string | null;
										}> | null;
									}> | null;
								}> | null;
								/** The address types eligible for shipping within the specified region, subregion, and states. */
								addressTypes?: Array<string> | null;
								/** Shipping charge to be applied for the given carrier service and region. */
								shippingCharge?: Array<{
									/** Type of shipping rate model. `PER_SHIPMENT_PRICING`: Charges based on item weight (per pound) or quantity per order. */
									rateModelType?: string | null;
									/** Charge per shipping. */
									perShippingCharge?: {
										/** Unit of measure for shipping charges (For example, LB). */
										unitOfMeasure?: string | null;
										/** Shipping and handling charge */
										shippingAndHandling?: {
											/** Shipping and handling charge amount. */
											amount?: number | string | null;
											/** The type of currency for the charge. Example: `USD` for US Dollars */
											currency?: string | null;
										} | null;
										/** Shipping charge per unit weight (amount and currency). */
										chargePerWeight?: {
											/** Charge Per weight, value USD */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
										/** Shipping charge per item. */
										chargePerItem?: {
											/** Charge amount per item. */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
									} | null;
								}> | null;
							}> | null;
							/** Carrier configurations to use for shipping, such as carrier name and carrier service. */
							carriers?: Array<{
								/** Name of the carrier to use for shipping. */
								carrierName?: string | null;
								/** Service name of the carrier to use for shipping */
								carrierService?: string | null;
							}> | null;
						}> | null;
					} | null;
				} | null;
		  };
	'simplifiedShipping.updateCenter':
		| Array<{
				/** Simplified Shipping Settings */
				simplifiedShippingSettings?: {
					/** List of all fulfillment center IDs and their configurations. */
					shipNodeConfigs?: Array<{
						/** Array of fulfillment center IDs designated as shipping nodes. */
						shipNodes?: Array<string> | null;
						/** Indicates whether the fulfillment center configuration settings override the account-level settings. */
						isOverridden?: boolean | null;
						/** Custom shipping setting descriptive name. */
						customShippingRuleName?: string | null;
						/** Provides all carrier services you use during the order execution for the respective shipping methods. You can rate shop within the recommended ship method while staying protected against carrier delays. */
						carrierConfigs?: Array<{
							/** Defines the shipping speed and associated carrier services that you typically use to fulfill the orders. SSS automatically calculates accurate transit times, reduces manual setup and keeps your OTD protected from carrier delays. */
							shippingMethod?: string | null;
							/** Carrier configurations to use for shipping, including carrier details and corresponding region coverage. */
							configurations?: Array<{
								/** Region configurations specifying shipping coverage by carrier. */
								regions?: Array<{
									/** Region code for covered shipping. */
									regionCode?: string | null;
									/** Region name for covered shipping. */
									regionName?: string | null;
									/** Subregion configurations covered by this carrier. */
									subRegions?: Array<{
										/** Subregion code for covered shipping. */
										subRegionCode?: string | null;
										/** Subregion name for covered shipping. */
										subRegionName?: string | null;
										/** States covered in this subregion for shipping. */
										states?: Array<{
											/** State code or covered shipping. */
											stateCode?: string | null;
											/** State name for covered shipping. */
											stateName?: string | null;
										}> | null;
									}> | null;
								}> | null;
								/** The address types eligible for shipping within the specified region, subregion, and states. */
								addressTypes?: Array<string> | null;
								/** Shipping charge to be applied for the given carrier service and region. */
								shippingCharge?: Array<{
									/** Type of shipping rate model. `PER_SHIPMENT_PRICING`: Charges based on item weight (per pound) or quantity per order. */
									rateModelType?: string | null;
									/** Charge per shipping. */
									perShippingCharge?: {
										/** Unit of measure for shipping charges (For example, LB). */
										unitOfMeasure?: string | null;
										/** Shipping and handling charge */
										shippingAndHandling?: {
											/** Shipping and handling charge amount. */
											amount?: number | string | null;
											/** The type of currency for the charge. Example: `USD` for US Dollars */
											currency?: string | null;
										} | null;
										/** Shipping charge per unit weight (amount and currency). */
										chargePerWeight?: {
											/** Charge Per weight, value USD */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
										/** Shipping charge per item. */
										chargePerItem?: {
											/** Charge amount per item. */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
									} | null;
								}> | null;
							}> | null;
							/** Carrier configurations to use for shipping, such as carrier name and carrier service. */
							carriers?: Array<{
								/** Name of the carrier to use for shipping. */
								carrierName?: string | null;
								/** Service name of the carrier to use for shipping */
								carrierService?: string | null;
							}> | null;
						}> | null;
					}> | null;
				} | null;
		  }>
		| {
				/** Simplified Shipping Settings */
				simplifiedShippingSettings?: {
					/** List of all fulfillment center IDs and their configurations. */
					shipNodeConfigs?: Array<{
						/** Array of fulfillment center IDs designated as shipping nodes. */
						shipNodes?: Array<string> | null;
						/** Indicates whether the fulfillment center configuration settings override the account-level settings. */
						isOverridden?: boolean | null;
						/** Custom shipping setting descriptive name. */
						customShippingRuleName?: string | null;
						/** Provides all carrier services you use during the order execution for the respective shipping methods. You can rate shop within the recommended ship method while staying protected against carrier delays. */
						carrierConfigs?: Array<{
							/** Defines the shipping speed and associated carrier services that you typically use to fulfill the orders. SSS automatically calculates accurate transit times, reduces manual setup and keeps your OTD protected from carrier delays. */
							shippingMethod?: string | null;
							/** Carrier configurations to use for shipping, including carrier details and corresponding region coverage. */
							configurations?: Array<{
								/** Region configurations specifying shipping coverage by carrier. */
								regions?: Array<{
									/** Region code for covered shipping. */
									regionCode?: string | null;
									/** Region name for covered shipping. */
									regionName?: string | null;
									/** Subregion configurations covered by this carrier. */
									subRegions?: Array<{
										/** Subregion code for covered shipping. */
										subRegionCode?: string | null;
										/** Subregion name for covered shipping. */
										subRegionName?: string | null;
										/** States covered in this subregion for shipping. */
										states?: Array<{
											/** State code or covered shipping. */
											stateCode?: string | null;
											/** State name for covered shipping. */
											stateName?: string | null;
										}> | null;
									}> | null;
								}> | null;
								/** The address types eligible for shipping within the specified region, subregion, and states. */
								addressTypes?: Array<string> | null;
								/** Shipping charge to be applied for the given carrier service and region. */
								shippingCharge?: Array<{
									/** Type of shipping rate model. `PER_SHIPMENT_PRICING`: Charges based on item weight (per pound) or quantity per order. */
									rateModelType?: string | null;
									/** Charge per shipping. */
									perShippingCharge?: {
										/** Unit of measure for shipping charges (For example, LB). */
										unitOfMeasure?: string | null;
										/** Shipping and handling charge */
										shippingAndHandling?: {
											/** Shipping and handling charge amount. */
											amount?: number | string | null;
											/** The type of currency for the charge. Example: `USD` for US Dollars */
											currency?: string | null;
										} | null;
										/** Shipping charge per unit weight (amount and currency). */
										chargePerWeight?: {
											/** Charge Per weight, value USD */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
										/** Shipping charge per item. */
										chargePerItem?: {
											/** Charge amount per item. */
											amount?: number | string | null;
											/** Currency, eg. USD */
											currency?: string | null;
										} | null;
									} | null;
								}> | null;
							}> | null;
							/** Carrier configurations to use for shipping, such as carrier name and carrier service. */
							carriers?: Array<{
								/** Name of the carrier to use for shipping. */
								carrierName?: string | null;
								/** Service name of the carrier to use for shipping */
								carrierService?: string | null;
							}> | null;
						}> | null;
					}> | null;
				} | null;
		  };
	'simulations.createItem': Array<WalmartCreateanitem1SellerItem>;
	'simulations.createOrder': {
		/** Order identifier. */
		purchaseOrderId?: string | null;
	};
	'simulations.createReturn': WalmartSimulatereturnReturnOrder;
	'simulations.deliverOrder': {
		success?: boolean | null;
		message?: string | null;
	};
	'simulations.getItem': WalmartGetanitem2SellerItem;
	'simulations.listItems': Array<WalmartGetitems1SellerItem>;
	'simulations.updateItem': {
		success?: boolean | null;
		message?: string | null;
	};
	'simulations.updateReturn': WalmartUpdatereturnsimulationReturnOrder;
	'subscriptions.create': {
		event?: Array<{
			/** Event type for which the subscription was created. */
			eventType?: string | null;
			/** Unique identifier for the subscription. Use this ID to retrieve, update, or delete the subscription. */
			subscriptionId?: string | null;
			/** Partner ID of the seller who created the subscription. */
			partnerId?: string | null;
			/** Version of the event type for which the subscription was created. */
			eventVersion?: string | null;
			/** Resource (functional category) that the event type is mapped to (for example, ITEM, ORDER, PRICE). */
			resourceName?: string | null;
			/** Subscription status. Allowed values: ACTIVE, INACTIVE. */
			status?: string | null;
			/** Destination URL where notifications are delivered. */
			eventUrl?: string | null;
			/** Authentication details for accessing the destination URL, if the URL is protected. */
			authDetails?: {
				/** Authentication method for the destination URL. Allowed values: BASIC_AUTH, OAUTH, HMAC. */
				authMethod?: string | null;
				/** Username used to access the destination URL (required for BASIC_AUTH). */
				userName?: string | null;
				/** Password used to access the destination URL (required for BASIC_AUTH). */
				password?: string | null;
				/** Header name used to pass the authorization value to the destination URL (for example, Authorization). */
				authHeaderName?: string | null;
				/** OAuth server or token URL used when the authentication method is OAUTH. */
				authUrl?: string | null;
				/** Client secret used with the OAuth server (OAUTH) or as key material for HMAC. */
				clientSecret?: string | null;
				/** Client ID used with the OAuth server when the authentication method is OAUTH. */
				clientId?: string | null;
			} | null;
			/** Additional HTTP headers to include when delivering notifications to the destination URL. Use for custom authentication headers, tracking identifiers, or any other headers your endpoint requires. */
			headers?: Record<string, string> | null;
		}> | null;
	};
	'subscriptions.delete': {
		/** Unique identifier of the deleted subscription. */
		subscriptionId?: string | null;
		/** Confirmation message indicating the subscription was deleted. */
		message?: string | null;
	};
	'subscriptions.list': {
		/** List of subscriptions that match the request filters. */
		events?: Array<{
			/** Array of subscription objects returned by the service. */
			event?: Array<{
				/** Event type for which the subscription was created. */
				eventType?: string | null;
				/** Unique identifier for the subscription. Use this ID to retrieve, update, or delete the subscription. */
				subscriptionId?: string | null;
				/** Partner ID of the seller who created the subscription. */
				partnerId?: string | null;
				/** Version of the event type for which the subscription was created. */
				eventVersion?: string | null;
				/** Resource (functional category) that the event type is mapped to (for example, ITEM, ORDER, PRICE). */
				resourceName?: string | null;
				/** Subscription status. Allowed values: ACTIVE, INACTIVE. */
				status?: string | null;
				/** Destination URL where notifications are delivered. */
				eventUrl?: string | null;
				/** Authentication details for accessing the destination URL, if the URL is protected. */
				authDetails?: {
					/** Authentication method for the destination URL. Allowed values: BASIC_AUTH, OAUTH, HMAC. */
					authMethod?: string | null;
					/** Username used to access the destination URL (required for BASIC_AUTH). */
					userName?: string | null;
					/** Password used to access the destination URL (required for BASIC_AUTH). */
					password?: string | null;
					/** Header name used to pass the authorization value to the destination URL (for example, Authorization). */
					authHeaderName?: string | null;
					/** OAuth server or token URL used when the authentication method is OAUTH. */
					authUrl?: string | null;
					/** Client secret used with the OAuth server (OAUTH) or as key material for HMAC. */
					clientSecret?: string | null;
					/** Client ID used with the OAuth server when the authentication method is OAUTH. */
					clientId?: string | null;
				} | null;
				/** Additional HTTP headers to include when delivering notifications to the destination URL. Use for custom authentication headers, tracking identifiers, or any other headers your endpoint requires. */
				headers?: Record<string, string> | null;
			}> | null;
		}> | null;
	};
	'subscriptions.listEventTypes': {
		/** List of event type definitions available for subscription. */
		eventTypes?: Array<{
			/** Resource (functional category) that the event type is mapped to (for example, ITEM, PRICE, ORDER). */
			resourceName?: string | null;
			/** Event type available for subscription. */
			eventType?: string | null;
			/** Version identifier of the event type. */
			eventVersion?: string | null;
			/** Description of the specific event type. */
			description?: string | null;
		}> | null;
	};
	'subscriptions.test': {
		/** Message confirming that the eventUrl was validated and a test notification was sent. */
		message?: string | null;
	};
	'subscriptions.update': {
		event?: Array<{
			/** Event type for which the subscription was created. */
			eventType?: string | null;
			/** Unique identifier for the subscription. Use this ID to retrieve, update, or delete the subscription. */
			subscriptionId?: string | null;
			/** Partner ID of the seller who created the subscription. */
			partnerId?: string | null;
			/** Version of the event type for which the subscription was created. */
			eventVersion?: string | null;
			/** Resource (functional category) that the event type is mapped to (for example, ITEM, ORDER, PRICE). */
			resourceName?: string | null;
			/** Subscription status. Allowed values: ACTIVE, INACTIVE. */
			status?: string | null;
			/** Destination URL where notifications are delivered. */
			eventUrl?: string | null;
			/** Authentication details for accessing the destination URL, if the URL is protected. */
			authDetails?: {
				/** Authentication method for the destination URL. Allowed values: BASIC_AUTH, OAUTH, HMAC. */
				authMethod?: string | null;
				/** Username used to access the destination URL (required for BASIC_AUTH). */
				userName?: string | null;
				/** Password used to access the destination URL (required for BASIC_AUTH). */
				password?: string | null;
				/** Header name used to pass the authorization value to the destination URL (for example, Authorization). */
				authHeaderName?: string | null;
				/** OAuth server or token URL used when the authentication method is OAUTH. */
				authUrl?: string | null;
				/** Client secret used with the OAuth server (OAUTH) or as key material for HMAC. */
				clientSecret?: string | null;
				/** Client ID used with the OAuth server when the authentication method is OAUTH. */
				clientId?: string | null;
			} | null;
			/** Additional HTTP headers to include when delivering notifications to the destination URL. Use for custom authentication headers, tracking identifiers, or any other headers your endpoint requires. */
			headers?: Record<string, string> | null;
		}> | null;
	};
	'utilities.getPlatformStatus': {
		/** A-List of all API statuses */
		apiStatuses?: Array<{
			/** The marketplace api group */
			apiGroup?: string | null;
			/** The current status of marketplace api group */
			status?: string | null;
			/** The time at which the status of api group collected. This datetime field is in the ISO 8601 format. */
			lastUpdatedTime?: string | null;
		}> | null;
	};
	'utilities.getTaxonomy': {
		status?: string | null;
		payload?: Array<{
			/** Type of item */
			category?: string | null;
			/** Specific kind of category */
			subcategory?: Array<{
				/** Name of specific kind of category */
				subCategoryName?: string | null;
				/** ID of specific kind of category */
				subCategoryId?: string | null;
			}> | null;
		}> | null;
	};
	'utilities.listCategories': {
		status?: string | null;
		response?: {
			/** The department name for which the categories have to be fetched */
			departmentName?: string | null;
			/** The department id for which the categories have to be fetched */
			departmentId?: string | null;
			category?: Array<{
				/** The category name for which the top trending items have to be fetched */
				categoryName?: string | null;
				/** The category id for which the top trending items have to be fetched */
				categoryId?: string | null;
			}> | null;
		} | null;
	};
	'utilities.listDepartments': {
		status?: string | null;
		payload?: Array<{
			/** The super-department name for which the department have to be fetched */
			superDepartment?: string | null;
			/** The super-department id for which the department have to be fetched */
			superDepartmentId?: string | null;
			departments?: Array<{
				/** The department name for which the categories have to be fetched */
				departmentName?: string | null;
				/** The department id for which the categories have to be fetched */
				departmentId?: string | null;
			}> | null;
		}> | null;
	};
	'walmartPlus.enroll': {
		/** Overall status of the request. */
		status?: string | null;
		/** Response header information. */
		header?: {
			/** Contains additional header attributes with information relevant to the API response. */
			headerAttributes?: Record<string, WalmartJsonValue> | null;
		} | null;
		/** Contains a list of high-level errors encountered during the operation. */
		errors?: Array<WalmartJsonValue> | null;
		/** Response payload containing operation results. */
		payload?: {
			/** A unique ID returned from the Bulk Upload API, used for tracking the feed file. */
			feedId?: string | null;
			/** Number of errors encountered during processing. */
			errorCount?: number | string | null;
		} | null;
	};
	'wfs.bookCarrier': {
		status?: string | null;
	};
	'wfs.cancelBooking': {
		status?: string | null;
	};
	'wfs.cancelLegacyQuote': {
		status?: string | null;
		header?: {
			headerAttributes?: Record<
				string,
				Record<string, WalmartJsonValue>
			> | null;
		} | null;
		errors?: Array<{
			code?: string | null;
			field?: string | null;
			description?: string | null;
			info?: string | null;
			severity?: string | null;
			category?: string | null;
			causes?: Array<{
				code?: string | null;
				field?: string | null;
				type?: string | null;
				description?: string | null;
			}> | null;
		}> | null;
		payload?: Record<string, WalmartJsonValue> | null;
	};
	'wfs.cancelShipment': {
		status?: string | null;
		header?: {
			headerAttributes?: Record<
				string,
				Record<string, WalmartJsonValue>
			> | null;
		} | null;
		errors?: Array<{
			code?: string | null;
			field?: string | null;
			description?: string | null;
			info?: string | null;
			severity?: string | null;
			category?: string | null;
			causes?: Array<{
				code?: string | null;
				field?: string | null;
				type?: string | null;
				description?: string | null;
			}> | null;
		}> | null;
		payload?: Record<string, WalmartJsonValue> | null;
	};
	'wfs.confirmLegacyQuote': {
		status?: string | null;
		header?: {
			headerAttributes?: Record<
				string,
				Record<string, WalmartJsonValue>
			> | null;
		} | null;
		errors?: Array<{
			code?: string | null;
			field?: string | null;
			description?: string | null;
			info?: string | null;
			severity?: string | null;
			category?: string | null;
			causes?: Array<{
				code?: string | null;
				field?: string | null;
				type?: string | null;
				description?: string | null;
			}> | null;
		}> | null;
		payload?: Record<string, WalmartJsonValue> | null;
	};
	'wfs.createLegacyQuotes': {
		/** Unique ID identifying each shipment */
		shipmentId?: string | null;
		/** The identifier assigned to the shipment. */
		shipmentNumber?: string | null;
		/** Rate Quotes */
		rateQuotes?: Array<{
			quoteId?: string | null;
			estimatedDeliveryDateTime?: string | null;
			carrier?: {
				carrierId?: string | null;
				carrierName?: string | null;
			} | null;
			currency?: string | null;
			discountCharge?: number | string | null;
			netCharge?: number | string | null;
			surchargeType?: string | null;
			surchargeValue?: string | null;
			totalBillingWeight?: number | string | null;
			status?: string | null;
			transitDays?: string | null;
			effectiveDate?: string | null;
			expiryDate?: string | null;
			mode?: string | null;
			sellerFreightClassCode?: string | null;
			freightCharge?: number | string | null;
			fuelCharge?: number | string | null;
			totalWeight?: number | string | null;
			totalVolume?: number | string | null;
			equipmentTypeCode?: string | null;
			serviceCode?: string | null;
			numberOfPallets?: number | string | null;
			nominalCharge?: number | string | null;
			assessorialCharge?: number | string | null;
			serviceCharge?: number | string | null;
			minimumCharge?: number | string | null;
			declaredValue?: string | null;
			mixedSKUs?: number | string | null;
			singleSKUs?: number | string | null;
			freightReadyDate?: string | null;
		}> | null;
	};
	'wfs.createQuote':
		| {
				payload?: {
					/** Unique identifier identifying inbound shipment */
					shipmentId?: string | null;
					/** The identifier assigned to the shipment. */
					shipmentNumber?: number | string | null;
					/** Rate Quotes */
					rateQuotes?: Array<{
						quoteId?: string | null;
						estimatedDeliveryDateTime?: string | null;
						carrier?: {
							carrierId?: string | null;
							carrierName?: string | null;
						} | null;
						currency?: string | null;
						discountCharge?: number | string | null;
						netCharge?: number | string | null;
						totalBillingWeight?: number | string | null;
						status?: string | null;
						rateZoneId?: number | string | null;
						fedExFreightCharge?: number | string | null;
						effectiveDate?: string | null;
						freightCharge?: number | string | null;
						fuelCharge?: number | string | null;
						totalWeight?: number | string | null;
						totalVolume?: number | string | null;
						numberOfPallets?: number | string | null;
						nominalCharge?: number | string | null;
						assessorialCharge?: number | string | null;
						serviceCharge?: number | string | null;
						minimumCharge?: number | string | null;
						mixedSKUs?: number | string | null;
						singleSKUs?: number | string | null;
						totalCharge?: number | string | null;
					}> | null;
					netCharge?: number | string | null;
					fedExFreightCharge?: number | string | null;
					serviceCharge?: number | string | null;
					mpsShipment?: boolean | null;
					eligibleForITS?: boolean | null;
				} | null;
				status?: string | null;
		  }
		| {
				payload?: {
					/** Unique identifier identifying inbound shipment */
					shipmentId?: string | null;
					/** The identifier assigned to the shipment. */
					shipmentNumber?: string | null;
					/** Rate Quotes */
					rateQuotes?: Array<{
						quoteId?: string | null;
						estimatedDeliveryDateTime?: string | null;
						carrier?: {
							carrierId?: string | null;
						} | null;
						currency?: string | null;
						discountCharge?: number | string | null;
						netCharge?: number | string | null;
						totalBillingWeight?: number | string | null;
						status?: string | null;
						fedExFreightCharge?: number | string | null;
						transitTime?: string | null;
						effectiveDate?: string | null;
						mode?: string | null;
						sellerFreightClassCode?: string | null;
						freightCharge?: number | string | null;
						fuelCharge?: number | string | null;
						totalWeight?: number | string | null;
						totalVolume?: number | string | null;
						equipmentTypeCode?: string | null;
						serviceCode?: string | null;
						numberOfPallets?: number | string | null;
						nominalCharge?: number | string | null;
						assessorialCharge?: number | string | null;
						serviceCharge?: number | string | null;
						minimumCharge?: number | string | null;
						declaredValue?: string | null;
						mixedSKUs?: number | string | null;
						singleSKUs?: number | string | null;
						calculatedClassCode?: string | null;
						totalCharge?: number | string | null;
					}> | null;
					netCharge?: number | string | null;
					fedExFreightCharge?: number | string | null;
					serviceCharge?: number | string | null;
					mpsShipment?: boolean | null;
					eligibleForITS?: boolean | null;
				} | null;
				status?: string | null;
		  }
		| {
				payload?: {
					/** Transit Details */
					transitDetails?: Array<{
						stopOrigin?: number | string | null;
						stopDestination?: number | string | null;
						type?: string | null;
						transitTime?: Array<{
							unitOfMeasure?: string | null;
							measurementValue?: number | string | null;
							type?: string | null;
						}> | null;
					}> | null;
					mode?: string | null;
					quoteId?: string | null;
					effectiveDate?: string | null;
					expiryDate?: string | null;
					/** aggregates */
					aggregates?: Array<{
						totalCharge?: {
							unitOfMeasure?: string | null;
							measurementValue?: number | string | null;
						} | null;
						totalDiscount?: {
							unitOfMeasure?: string | null;
							measurementValue?: number | string | null;
						} | null;
						/** charges */
						charges?: Array<{
							type?: string | null;
							price?: {
								unitOfMeasure?: string | null;
								measurementValue?: number | string | null;
								type?: string | null;
							} | null;
							count?: number | string | null;
							isCapApplied?: boolean | null;
						}> | null;
					}> | null;
					/** Schedule */
					schedule?: Array<{
						minPickupTs?: string | null;
						maxPickupTs?: string | null;
						minDueTs?: string | null;
						maxDueTs?: string | null;
					}> | null;
					netCharge?: number | string | null;
					fedExFreightCharge?: number | string | null;
					serviceCharge?: number | string | null;
					quoteStatus?: string | null;
					mpsShipment?: boolean | null;
					eligibleForITS?: boolean | null;
				} | null;
				status?: string | null;
		  };
	'wfs.createShipment': {
		status?: string | null;
		/** response payload */
		payload?: Array<{
			/** Unique ID identifying each shipment */
			shipmentId?: string | null;
			/** The address to which sellers need to inbound items */
			shipToAddress?: {
				/** Facility name */
				fcName?: string | null;
				/** Address details */
				addressLine1?: string | null;
				/** Address details continuation */
				addressLine2?: string | null;
				/** City name */
				city?: string | null;
				/** State code */
				stateCode?: string | null;
				/** Country code */
				countryCode?: string | null;
				/** Zip code */
				postalCode?: string | null;
			} | null;
			/** The items which needs to be send in the shipment */
			shipmentItems?: Array<{
				/** Seller Item ID */
				vendorSku?: string | null;
				/** Total number of sellable units */
				itemQty?: number | string | null;
			}> | null;
			/** expected delivery date for inbounding shipment. Can be different from provided in the rquest based on network capacity */
			expectedDeliveryDate?: string | null;
		}> | null;
	};
	'wfs.createShipmentLabel': FileOutput;
	'wfs.downloadBillOfLading': FileOutput;
	'wfs.downloadInventoryHealth': FileOutput;
	'wfs.downloadLabel': FileOutput;
	'wfs.downloadReconciliation': FileOutput;
	'wfs.generateLabel': FileOutput;
	'wfs.getBooking': {
		payload?: {
			/** A unique identifier assigned to each shipment. */
			shipmentId?: string | null;
			/** Original quote and booking context. */
			bookingDetails?: {
				/** The classification of the shipment based on the nature of the goods and the method of transportation. */
				mode?: string | null;
				/** Booking Status. */
				status?: string | null;
				/** A unique identifier assigned to each quote. */
				quoteId?: string | null;
				cargoReadyDate?: string | null;
				bookingSubmittedDate?: string | null;
				totalAmount?: number | string | null;
				discountedAmount?: number | string | null;
				carrierInfo?: {
					contactInfo?: Record<string, WalmartJsonValue> | null;
				} | null;
				locations?: {
					origin?: {
						locationName?: string | null;
						addressLine1?: string | null;
						addressLine2?: string | null;
						city?: string | null;
						countryCode?: string | null;
						state?: string | null;
						stateCode?: string | null;
						postalCode?: string | null;
					} | null;
					destination?: {
						addressLine1?: string | null;
						city?: string | null;
						countryCode?: string | null;
						stateCode?: string | null;
						postalCode?: string | null;
					} | null;
				} | null;
				unitDetails?: Array<{
					shipmentPackages?: Array<{
						quoteId?: string | null;
						packageSequenceNumber?: number | string | null;
						isStackable?: boolean | null;
						/** Width */
						width?: number | string | null;
						/** Length */
						length?: number | string | null;
						packageType?: string | null;
						/** Height */
						height?: number | string | null;
						/** The number of packages you want to ship. */
						noOfPackages?: number | string | null;
						/** Weight */
						weight?: number | string | null;
						volume?: number | string | null;
						totalMasterCases?: number | string | null;
						totalUnitsPerMasterCases?: number | string | null;
						totalUnits?: number | string | null;
						/** Billing Weight */
						billingWeight?: number | string | null;
						netCharge?: number | string | null;
						nominalCharge?: number | string | null;
						assessorialCharge?: number | string | null;
						serviceCharge?: number | string | null;
						fedExFreightCharge?: number | string | null;
						discountCharge?: number | string | null;
						carrierFreightCharge?: number | string | null;
						billableWeight?: number | string | null;
					}> | null;
					declaredValue?: number | string | null;
					noOfSingleSkuBoxes?: number | string | null;
					noOfMixedSkuBoxes?: number | string | null;
					shipmentId?: string | null;
					isHazmat?: boolean | null;
					isSort?: boolean | null;
				}> | null;
				/** Primary contact information for the pickup appointment. */
				contactDetails?: {
					/** Contact's first name */
					firstname?: string | null;
					/** Email address for notifications. */
					email?: string | null;
					/** Telephone number. */
					phoneNo?: string | null;
				} | null;
			} | null;
		} | null;
		status?: string | null;
	};
	'wfs.getInventoryLog': {
		/** Headers Section */
		headers?: {
			/** Number of records to be returned */
			limit?: number | string | null;
			/** Number of records you wish to skip before selecting records */
			offset?: number | string | null;
			/** Total Count of records this request yields */
			totalCount?: number | string | null;
		} | null;
		/** Payload Section */
		payload?: {
			/** GTIN */
			gtin?: string | null;
			/** Vendor SKU */
			vendorSku?: string | null;
			/** Product Name */
			productName?: string | null;
			/** Inventory Log records */
			inventoryLog?: Array<{
				/** Unique Event Id */
				id?: string | null;
				/** Fulfillment Center Short Name */
				fcName?: string | null;
				/** Number of inventory units changed +/- in FC as a result of this transaction */
				changedUnits?: number | string | null;
				/** Timestamp of transaction */
				transactionTime?: string | null;
				/** Transaction Location */
				transactionLocation?: string | null;
				/** Transaction Reason Code */
				transactionReasonCode?: string | null;
				/** Transaction Reason Description */
				transactionReasonDesc?: string | null;
				/** Transaction Type */
				transactionType?: string | null;
				/** Shipment Id */
				shipmentId?: string | null;
			}> | null;
		} | null;
	};
	'wfs.getLegacyLabel': FileOutput;
	'wfs.getLegacyQuote': {
		/** Unique ID identifying each shipment */
		shipmentId?: string | null;
		/** Unique ID identifying each quote */
		quoteId?: string | null;
		/** Estimated delivery date and time */
		estimatedDeliveryDateTime?: string | null;
		/** Creation date of quote */
		quoteCreationDate?: string | null;
		carrier?: {
			carrierId?: string | null;
			carrierName?: string | null;
		} | null;
		/** Rate quote */
		rateQuote?: {
			quoteId?: string | null;
			estimatedDeliveryDateTime?: string | null;
			carrier?: {
				carrierId?: string | null;
				carrierName?: string | null;
			} | null;
			currency?: string | null;
			discountCharge?: number | string | null;
			netCharge?: number | string | null;
			surchargeType?: string | null;
			surchargeValue?: string | null;
			totalBillingWeight?: number | string | null;
			status?: string | null;
		} | null;
		/** List of packages being shipped */
		shipmentPackages?: Array<{
			/** Package Sequence Number */
			packageSequenceNumber?: number | string | null;
			/** Weight */
			weight?: number | string | null;
			/** Weight unit of measurement, should always be "LB" */
			weightUOM?: string | null;
			/** Length */
			length?: number | string | null;
			/** Height */
			height?: number | string | null;
			/** Width */
			width?: number | string | null;
			/** Length unit of measurement, should always be "IN" */
			lengthUOM?: string | null;
			labelInformation?: {
				labelData?: string | null;
				labelFormat?: string | null;
				trackingCode?: string | null;
				referenceTrackingCode?: string | null;
				epTrackerId?: string | null;
				shipmentId?: string | null;
				packageAsn?: string | null;
				masterTrackingCode?: string | null;
				master?: boolean | null;
			} | null;
			/** Billing Weight */
			billingWeight?: number | string | null;
			netCharge?: number | string | null;
			nominalCharge?: number | string | null;
			assessorialCharge?: number | string | null;
			serviceCharge?: number | string | null;
			/** Package Type */
			packageType?: string | null;
			/** Number of Packages */
			noOfPackages?: number | string | null;
			stackable?: boolean | null;
		}> | null;
		/** Shipment origin location */
		originLocation?: {
			locationName?: string | null;
			address?: {
				addressLine1?: string | null;
				addressLine2?: string | null;
				city?: string | null;
				stateCode?: string | null;
				countryCode?: string | null;
				postalCode?: string | null;
				phone?: string | null;
			} | null;
			locationId?: string | null;
		} | null;
		/** Shipment destination location */
		destinationLocation?: {
			locationName?: string | null;
			address?: {
				addressLine1?: string | null;
				addressLine2?: string | null;
				city?: string | null;
				stateCode?: string | null;
				countryCode?: string | null;
				postalCode?: string | null;
				phone?: string | null;
			} | null;
			locationId?: string | null;
		} | null;
		/** Return location */
		returnLocation?: {
			locationName?: string | null;
			address?: {
				addressLine1?: string | null;
				addressLine2?: string | null;
				city?: string | null;
				stateCode?: string | null;
				countryCode?: string | null;
				postalCode?: string | null;
				phone?: string | null;
			} | null;
		} | null;
	};
	'wfs.getPickupSchedule': {
		payload?: {
			/** pickup confirmation number. */
			pickupConfirmationNumber?: string | null;
			/** Scheduled pickup date in YYYY-MM-DD format. */
			pickupDate?: string | null;
			/** Facility ready time when the carrier can arrive in HH:MM:SS format. */
			readyTime?: string | null;
			/** Facility close time for pickup in 24-hour HH:MM:SS format. */
			closeTime?: string | null;
			/** Pickup scheduling status. */
			status?: string | null;
		} | null;
		status?: string | null;
	};
	'wfs.getQuotes':
		| {
				payload?: {
					/** Unique identifier identifying each shipment */
					shipmentId?: string | null;
					/** List of packages being shipped */
					shipmentPackages?: Array<{
						/** Package Sequence Number */
						packageSequenceNumber?: number | string | null;
						isStackable?: boolean | null;
						/** Width */
						width?: number | string | null;
						/** Length */
						length?: number | string | null;
						/** Weight unit of measurement, should always be "lb" */
						weightUOM?: string | null;
						/** Length unit of measurement, should always be "in" */
						lengthUOM?: string | null;
						/** Height */
						height?: number | string | null;
						/** Number of Packages */
						noOfPackages?: number | string | null;
						/** Weight */
						weight?: number | string | null;
						volume?: number | string | null;
						totalMasterCases?: number | string | null;
						totalUnitsPerMasterCases?: number | string | null;
						totalUnits?: number | string | null;
						/** Billing Weight */
						billingWeight?: number | string | null;
						netCharge?: number | string | null;
						nominalCharge?: number | string | null;
						assessorialCharge?: number | string | null;
						serviceCharge?: number | string | null;
						fedExFreightCharge?: number | string | null;
						discountCharge?: number | string | null;
					}> | null;
					quoteType?: string | null;
					/** Unique identifier identifying each quote */
					quoteId?: string | null;
					/** Creation date of quote */
					quoteCreationDate?: string | null;
					carrier?: {
						carrierId?: string | null;
						carrierName?: string | null;
					} | null;
					/** Shipment origin location */
					originLocation?: {
						locationName?: string | null;
						address?: {
							phone?: string | null;
							addressLine1?: string | null;
							city?: string | null;
							countryCode?: string | null;
							stateCode?: string | null;
							postalCode?: string | null;
						} | null;
					} | null;
					/** Specifies the final delivery address or Walmart fulfillment center where the inbound inventory is to be shipped. */
					destinationLocation?: {
						locationName?: string | null;
						address?: {
							phone?: string | null;
							addressLine1?: string | null;
							city?: string | null;
							countryCode?: string | null;
							stateCode?: string | null;
							postalCode?: string | null;
						} | null;
					} | null;
					/** Rate quote */
					rateQuote?: {
						quoteId?: string | null;
						estimatedDeliveryDateTime?: string | null;
						carrier?: {
							carrierId?: string | null;
							carrierName?: string | null;
						} | null;
						currency?: string | null;
						discountCharge?: number | string | null;
						netCharge?: number | string | null;
						totalBillingWeight?: number | string | null;
						status?: string | null;
						rateZoneId?: number | string | null;
						fedExFreightCharge?: number | string | null;
						effectiveDate?: string | null;
						freightCharge?: number | string | null;
						fuelCharge?: number | string | null;
						totalWeight?: number | string | null;
						totalVolume?: number | string | null;
						numberOfPallets?: number | string | null;
						nominalCharge?: number | string | null;
						assessorialCharge?: number | string | null;
						serviceCharge?: number | string | null;
						minimumCharge?: number | string | null;
						mixedSKUs?: number | string | null;
						singleSKUs?: number | string | null;
						totalCharge?: number | string | null;
					} | null;
					aggregates?: {
						totalCharge?: {
							unitOfMeasure?: string | null;
							measurementValue?: number | string | null;
						} | null;
						totalDiscount?: {
							unitOfMeasure?: string | null;
							measurementValue?: number | string | null;
						} | null;
						totalBillingWeight?: {
							unitOfMeasure?: string | null;
							measurementValue?: number | string | null;
						} | null;
						totalWeight?: {
							unitOfMeasure?: string | null;
							measurementValue?: number | string | null;
						} | null;
						totalVolume?: {
							unitOfMeasure?: string | null;
							measurementValue?: number | string | null;
						} | null;
					} | null;
					netCharge?: number | string | null;
					fedExFreightCharge?: number | string | null;
					serviceCharge?: number | string | null;
					quoteStatus?: string | null;
					mpsShipment?: boolean | null;
					estimatedDeliveryDateTime?: string | null;
					eligibleForITS?: boolean | null;
					status?: string | null;
				} | null;
		  }
		| {
				payload?: {
					/** Unique identifier identifying each shipment */
					shipmentId?: string | null;
					/** The list of packages being shipped. */
					shipmentPackages?: Array<{
						/** The package sequence number. */
						packageSequenceNumber?: number | string | null;
						isStackable?: boolean | null;
						/** Width */
						width?: number | string | null;
						/** Length */
						length?: number | string | null;
						/** Weight unit of measurement, should always be "lb" */
						weightUOM?: string | null;
						/** Length unit of measurement, should always be "in" */
						lengthUOM?: string | null;
						/** Height */
						height?: number | string | null;
						/** The number of packages that were shipped. */
						noOfPackages?: number | string | null;
						/** Weight */
						weight?: number | string | null;
						volume?: number | string | null;
						totalMasterCases?: number | string | null;
						totalUnitsPerMasterCases?: number | string | null;
						totalUnits?: number | string | null;
						/** Billing Weight */
						billingWeight?: number | string | null;
						netCharge?: number | string | null;
						nominalCharge?: number | string | null;
						assessorialCharge?: number | string | null;
						serviceCharge?: number | string | null;
						fedExFreightCharge?: number | string | null;
						discountCharge?: number | string | null;
					}> | null;
					quoteType?: string | null;
					/** Unique identifier identifying each quote */
					quoteId?: string | null;
					/** The timestamp indicating when the carrier rate quote was generated. */
					quoteCreationDate?: string | null;
					carrier?: {
						carrierId?: string | null;
						carrierName?: string | null;
					} | null;
					/** The address or facility from which the shipment is picked up. */
					originLocation?: {
						locationName?: string | null;
						address?: {
							phone?: string | null;
							addressLine1?: string | null;
							city?: string | null;
							countryCode?: string | null;
							stateCode?: string | null;
							postalCode?: string | null;
						} | null;
					} | null;
					/** Specifies the final delivery address or Walmart fulfillment center where the inbound inventory is to be shipped. */
					destinationLocation?: {
						locationName?: string | null;
						address?: {
							phone?: string | null;
							addressLine1?: string | null;
							city?: string | null;
							countryCode?: string | null;
							stateCode?: string | null;
							postalCode?: string | null;
						} | null;
					} | null;
					/** Rate quote */
					rateQuote?: {
						quoteId?: string | null;
						estimatedDeliveryDateTime?: string | null;
						carrier?: {
							carrierId?: string | null;
							carrierName?: string | null;
						} | null;
						currency?: string | null;
						discountCharge?: number | string | null;
						netCharge?: number | string | null;
						totalBillingWeight?: number | string | null;
						status?: string | null;
						rateZoneId?: number | string | null;
						fedExFreightCharge?: number | string | null;
						effectiveDate?: string | null;
						freightCharge?: number | string | null;
						fuelCharge?: number | string | null;
						totalWeight?: number | string | null;
						totalVolume?: number | string | null;
						numberOfPallets?: number | string | null;
						nominalCharge?: number | string | null;
						assessorialCharge?: number | string | null;
						serviceCharge?: number | string | null;
						minimumCharge?: number | string | null;
						mixedSKUs?: number | string | null;
						singleSKUs?: number | string | null;
						totalCharge?: number | string | null;
					} | null;
					aggregates?: {
						totalCharge?: {
							unitOfMeasure?: string | null;
							measurementValue?: number | string | null;
						} | null;
						totalDiscount?: {
							unitOfMeasure?: string | null;
							measurementValue?: number | string | null;
						} | null;
						totalBillingWeight?: {
							unitOfMeasure?: string | null;
							measurementValue?: number | string | null;
						} | null;
						totalWeight?: {
							unitOfMeasure?: string | null;
							measurementValue?: number | string | null;
						} | null;
						totalVolume?: {
							unitOfMeasure?: string | null;
							measurementValue?: number | string | null;
						} | null;
					} | null;
					netCharge?: number | string | null;
					fedExFreightCharge?: number | string | null;
					serviceCharge?: number | string | null;
					quoteStatus?: string | null;
					estimatedDeliveryDateTime?: string | null;
					status?: string | null;
				} | null;
		  }
		| {
				payload?: {
					transitDetails?: Array<{
						stopOrigin?: number | string | null;
						stopDestination?: number | string | null;
						type?: string | null;
						transitTime?: Array<{
							unitOfMeasure?: string | null;
							measurementValue?: string | null;
							type?: string | null;
						}> | null;
					}> | null;
					mode?: string | null;
					quoteId?: string | null;
					effectiveDate?: string | null;
					expiryDate?: string | null;
					aggregates?: {
						totalCharge?: {
							unitOfMeasure?: string | null;
							measurementValue?: number | string | null;
						} | null;
						totalDiscount?: {
							unitOfMeasure?: string | null;
							measurementValue?: number | string | null;
						} | null;
						charges?: Array<{
							type?: string | null;
							price?: {
								unitOfMeasure?: string | null;
								measurementValue?: number | string | null;
								type?: string | null;
							} | null;
							count?: number | string | null;
							isCapApplied?: boolean | null;
							isBookingLevel?: boolean | null;
						}> | null;
					} | null;
					schedule?: {
						minPickupTs?: string | null;
						maxPickupTs?: string | null;
						minDueTs?: string | null;
						maxDueTs?: string | null;
					} | null;
					netCharge?: number | string | null;
					fedExFreightCharge?: number | string | null;
					serviceCharge?: number | string | null;
					quoteStatus?: string | null;
					mpsShipment?: boolean | null;
					eligibleForITS?: boolean | null;
				} | null;
				status?: string | null;
		  };
	'wfs.getTracking':
		| {
				payload?: {
					modeType?: string | null;
					/** List of deliverables */
					trackingList?: Array<{
						shipmentId?: string | null;
						trackingNo?: string | null;
						status?: string | null;
						carrierName?: string | null;
					}> | null;
				} | null;
		  }
		| {
				payload?: {
					modeType?: string | null;
					/** List of deliverables */
					trackingList?: Array<{
						shipmentId?: string | null;
						trackingNo?: string | null;
						status?: string | null;
						currentLocation?: string | null;
						estimatedDeliveryDate?: string | null;
						actualDeliveryDate?: string | null;
						carrierName?: string | null;
						proNumber?: string | null;
						eventDateTime?: string | null;
						mode?: string | null;
					}> | null;
				} | null;
		  }
		| {
				payload?: {
					modeType?: string | null;
					/** List of deliverables */
					trackingList?: Array<{
						shipmentId?: string | null;
						trackingNo?: string | null;
						status?: string | null;
						currentLocation?: string | null;
						carrierName?: string | null;
						proNumber?: string | null;
						eventDateTime?: string | null;
						eventTimeZone?: string | null;
						mode?: string | null;
					}> | null;
				} | null;
		  };
	'wfs.listShipmentErrors': {
		headers?: {
			/** total number of POs for provided GET request. */
			totalCount?: number | string | null;
			/** provided limit value in the request */
			limit?: number | string | null;
			/** provided offset value in the request. */
			offset?: number | string | null;
		} | null;
		/** response payload */
		payload?: Array<{
			/** Unique ID identifying inbound shipment requests */
			inboundOrderId?: string | null;
			/** created date for the request */
			createdDate?: string | null;
			/** return address of seller */
			returnAddress?: {
				/** Address details */
				addressLine1?: string | null;
				/** Address details continuation */
				addressLine2?: string | null;
				/** City name */
				city?: string | null;
				/** State Code */
				stateCode?: string | null;
				/** Country code */
				countryCode?: string | null;
				/** Zip code */
				postalCode?: string | null;
			} | null;
			/** inbound shipment request line items */
			orderItems?: Array<{
				/** Unique ID identifying product */
				productId?: string | null;
				/** Supported product types are GTIN */
				productType?: string | null;
				/** Seller Item ID */
				sku?: string | null;
				/** Item description */
				itemDesc?: string | null;
				/** Total number of sellable units */
				itemQty?: number | string | null;
				/** Total number of cases */
				vendorPackQty?: number | string | null;
				/** Total number of sellable units per case */
				innerPackQty?: number | string | null;
				/** expected delivery date for shipment */
				expectedDeliveryDate?: string | null;
				/** Indicate whether add-on services (e.g. item labeling or poly bagging) are needed */
				addOnServices?: Array<{
					/** Enum: "LABEL", "BAG", "TAPE", "WRAP" */
					serviceType?: string | null;
				}> | null;
				itemNbr?: number | string | null;
				dimensions?: Array<number | string> | null;
				itemWeightQty?: number | string | null;
				nonSortItem?: boolean | null;
				shipNode?: string | null;
			}> | null;
			/** Error in inbound shipment creation */
			errors?: Array<{
				code?: string | null;
				field?: string | null;
				description?: string | null;
				info?: string | null;
				severity?: string | null;
				category?: string | null;
				causes?: Array<{
					code?: string | null;
					field?: string | null;
					type?: string | null;
					description?: string | null;
				}> | null;
			}> | null;
		}> | null;
	};
	'wfs.listShipmentItems': {
		headers?: {
			/** total number of POs for provided GET request. */
			totalCount?: number | string | null;
			/** provided limit value in the request */
			limit?: number | string | null;
			/** provided offset value in the request. */
			offset?: number | string | null;
		} | null;
		/** response payload */
		payload?: Array<{
			/** Unique ID identifying inbound shipment request */
			inboundOrderId?: string | null;
			/** Unique ID identifying each shipment */
			shipmentId?: string | null;
			/** Item barcode */
			gtin?: string | null;
			/** Seller Item ID */
			sku?: string | null;
			/** Item description */
			itemDesc?: string | null;
			/** Total number of sellable units */
			itemQty?: number | string | null;
			/** Total number of cases */
			vendorPackQty?: number | string | null;
			/** Total number of sellable units per case */
			innerPackQty?: number | string | null;
			/** Qty received in FC */
			receivedQty?: number | string | null;
			/** Qty damaged while receiving in FC */
			damagedQty?: number | string | null;
			/** Fill rate for this shipment item */
			fillRate?: number | string | null;
			/** expected delivery date provided by seller */
			expectedDeliveryDate?: string | null;
			/** update expected delivery date based on network capacity */
			updatedExpectedDeliveryDate?: string | null;
			/** FC name */
			shipNodeName?: string | null;
		}> | null;
	};
	'wfs.listShipments': {
		headers?: {
			/** total number of POs for provided GET request. */
			totalCount?: number | string | null;
			/** provided limit value in the request */
			limit?: number | string | null;
			/** provided offset value in the request. */
			offset?: number | string | null;
		} | null;
		/** response payload */
		payload?: Array<{
			/** Unique ID identifying inbound shipment request */
			inboundOrderId?: string | null;
			/** Unique ID identifying inbound shipment */
			shipmentId?: string | null;
			/** The address to which sellers need to inbound items */
			shipToAddress?: {
				/** Facility name */
				fcName?: string | null;
				/** Address details */
				addressLine1?: string | null;
				/** Address details continuation */
				addressLine2?: string | null;
				/** City name */
				city?: string | null;
				/** State code */
				stateCode?: string | null;
				/** Country code */
				countryCode?: string | null;
				/** Zip code */
				postalCode?: string | null;
			} | null;
			/** return address of seller */
			returnAddress?: {
				/** Address details */
				addressLine1?: string | null;
				/** Address details continuation */
				addressLine2?: string | null;
				/** City name */
				city?: string | null;
				/** State Code */
				stateCode?: string | null;
				/** Country code */
				countryCode?: string | null;
				/** Zip code */
				postalCode?: string | null;
			} | null;
			/** Current status of the shipment */
			status?: string | null;
			/** creation date for shipment */
			createdDate?: string | null;
			/** Total number of units in the shipment */
			shipmentUnits?: number | string | null;
			/** Total number of units received in FC for the shipment including overage */
			receivedUnits?: number | string | null;
			/** expected delivery date provided by seller */
			expectedDeliveryDate?: string | null;
			/** update expected delivery date based on network capacity */
			updatedExpectedDeliveryDate?: string | null;
			/** Actual delivery date of the shipment at FC */
			actualDeliveryDate?: string | null;
			/** Tracking info for the shipment */
			trackingNo?: Array<string> | null;
			/** Carrier of the shipment */
			carrierName?: string | null;
		}> | null;
	};
	'wfs.previewInbound': {
		/** Response status. */
		status?: string | null;
		/** Response payload. */
		payload?: Array<{
			/** Unique shipment identifier */
			inboundOrderId?: string | null;
			/** List of preview responses */
			previews?: Array<{
				/** Use "inbound" if you are using WFS Inventory Transfer Service (ITS). Use "selfMirroring" if you are not using ITS and shipping directly to Walmart fulfillment centers. */
				previewType?: string | null;
				/** Preview */
				preview?: Array<{
					/** Ship Node */
					shipNode?: string | null;
					/** Flag indicating if the dimensions of the item make it sortable */
					isSortable?: boolean | null;
					/** Flag indicating if the dimensions of the item make it non-sortable */
					isNonSortable?: boolean | null;
					/** Node Type: FC/ICC */
					nodeType?: string | null;
					/** The address to which sellers need to inbound items */
					shipToAddress?: {
						/** Facility name */
						fcName?: string | null;
						/** Address details */
						addressLine1?: string | null;
						/** Address details continuation */
						addressLine2?: string | null;
						/** City name */
						city?: string | null;
						/** State code */
						stateCode?: string | null;
						/** Country code */
						countryCode?: string | null;
						/** Zip code */
						postalCode?: string | null;
					} | null;
					/** Total charge if you are using ITS. */
					totalNetTransferCharge?: number | string | null;
					/** Currency in which transfer charge is estimated */
					currencyUnit?: string | null;
					/** Shipment items */
					shipmentItems?: Array<{
						/** Vendor SKU */
						vendorSku?: string | null;
						/** Product type: GTIN/UPC/EAN */
						productType?: string | null;
						/** Unique product identifier */
						productId?: string | null;
						/** Item quantity */
						itemQty?: number | string | null;
						/** Total charge if you are using ITS. */
						netTransferCharge?: number | string | null;
						/** Currency in which transfer charge is estimated */
						currencyUnit?: string | null;
					}> | null;
				}> | null;
			}> | null;
		}> | null;
	};
	'wfs.printLegacyLabel': FileOutput;
	'wfs.searchHazmatItems': {
		status?: string | null;
		header?: {
			headerAttributes?: Record<
				string,
				Record<string, WalmartJsonValue>
			> | null;
		} | null;
		errors?: Array<{
			code?: string | null;
			field?: string | null;
			description?: string | null;
			info?: string | null;
			severity?: string | null;
			category?: string | null;
			causes?: Array<{
				code?: string | null;
				field?: string | null;
				type?: string | null;
				description?: string | null;
			}> | null;
		}> | null;
		payload?: Record<string, WalmartJsonValue> | null;
	};
	'wfs.updatePickup': {
		/** Confirmed pickup details after the reschedule. */
		payload?: {
			/** pickup confirmation number. */
			pickupConfirmationNumber?: string | null;
			/** Schedule pickup date in YYYY-MM-DD format. */
			pickupDate?: string | null;
			/** Scheduled earliest ready time in HH:MM:SS format. */
			readyTime?: string | null;
			/** Scheduled latest close time in HH:MM:SS format. */
			closeTime?: string | null;
		} | null;
		status?: string | null;
	};
	'wfs.updateQuantity': {
		status?: string | null;
		header?: {
			headerAttributes?: Record<
				string,
				Record<string, WalmartJsonValue>
			> | null;
		} | null;
		errors?: Array<{
			code?: string | null;
			field?: string | null;
			description?: string | null;
			info?: string | null;
			severity?: string | null;
			category?: string | null;
			causes?: Array<{
				code?: string | null;
				field?: string | null;
				type?: string | null;
				description?: string | null;
			}> | null;
		}> | null;
		payload?: Record<string, WalmartJsonValue> | null;
	};
	'wfs.updateTracking': {
		status?: string | null;
		header?: {
			headerAttributes?: Record<
				string,
				Record<string, WalmartJsonValue>
			> | null;
		} | null;
		errors?: Array<{
			code?: string | null;
			field?: string | null;
			description?: string | null;
			info?: string | null;
			severity?: string | null;
			category?: string | null;
			causes?: Array<{
				code?: string | null;
				field?: string | null;
				type?: string | null;
				description?: string | null;
			}> | null;
		}> | null;
		payload?: Record<string, WalmartJsonValue> | null;
	};
};
