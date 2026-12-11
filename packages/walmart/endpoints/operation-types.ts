// Generated from Walmart's OpenAPI spec (https://developer.walmart.com/us-marketplace/reference/getallorders,
// fetched 2026-12-11); walmart-manifest.json is the same contract as JSON.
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
	'feeds.downloadFitmentErrors',
	'feeds.get',
	'feeds.list',
	'feeds.submit',
	'inventory.get',
	'inventory.getNodes',
	'inventory.listNodes',
	'inventory.listWfs',
	'inventory.update',
	'inventory.updateNodes',
	'items.countByStatus',
	'items.get',
	'items.getSpec',
	'items.getTaxonomy',
	'items.list',
	'items.retire',
	'items.searchCatalog',
	'items.searchWalmart',
	'orders.acknowledge',
	'orders.cancelLines',
	'orders.get',
	'orders.list',
	'orders.listReleased',
	'orders.refundLines',
	'orders.shipLines',
	'prices.getInsights',
	'prices.update',
	'reports.download',
	'reports.get',
	'reports.list',
	'reports.request',
	'returns.issueRefund',
	'returns.list',
	'subscriptions.delete',
	'subscriptions.list',
	'subscriptions.listEventTypes',
] as const;

export type WalmartOperationId = (typeof WALMART_OPERATION_IDS)[number];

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

/** Additional variant group information if the item is of type Variant */
export type WalmartGetallitemsVariantGroupInfo = {
	/** Returns true if the item is a primary variant */
	isPrimary?: boolean | null;
	/** The list of variant attributes used to create the variant item */
	groupingAttributes?: {
		/** Returns true if the item is a primary variant */
		name?: string | null;
		/** The list of variant attributes used to create the variant item */
		value?: string | null;
	} | null;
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

/** Additional variant group information if the item is of type Variant */
export type WalmartGetanitemVariantGroupInfo = {
	/** Returns true if the item is a primary variant */
	isPrimary?: boolean | null;
	/** The list of variant attributes used to create the variant item */
	groupingAttributes?: {
		/** Returns true if the item is a primary variant */
		name?: string | null;
		/** The list of variant attributes used to create the variant item */
		value?: string | null;
	} | null;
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

export type WalmartOperationInputs = {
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
			| 'price';
		/** Feed file matching the selected Walmart feed type. */
		file: FileInput;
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
		/** The quantity that customers have ordered but you haven't shipped yet. */
		quantity: {
			/** A unit of measure. Walmart Marketplace supports only `EACH` which indicates one individual sellable item. */
			unit: 'EACH';
			/** The number of units pending shipment. */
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
	'reports.download': {
		/** System-generated ID that uniquely identifies the report request. */
		requestId: string;
	};
	'reports.get': {
		/** System-generated ID that uniquely identifies the report request. */
		requestId: string;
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
};

/** Completion for a successful write with an unexpected response body. */
export type WalmartWriteCompletion = {
	success: true;
	status: number;
	body?: unknown;
};

export type WalmartOperationOutputs = {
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
		itemsReceived?: number | null;
		/** Number of items that processed successfully. */
		itemsSucceeded?: number | null;
		/** Number of items that failed due to a data or system error. */
		itemsFailed?: number | null;
		/** Number of items still processing */
		itemsProcessing?: number | null;
		/** Zero-based index of the first item detail returned in this page. */
		offset?: number | null;
		/** Number of item detail records returned in this page. Cannot be greater than 1000. */
		limit?: number | null;
		/** Item-level ingestion status details in the feed. */
		itemDetails?: {
			/** Ingestion status entries for individual items in the feed. */
			itemIngestionStatus?: Array<{
				/** Mart identifier associated with the marketplace. */
				martId?: number | null;
				/** Seller-defined unique Stock Keeping Unit (SKU) for the item. */
				sku?: string | null;
				/** Walmart product identifier assigned after item creation. */
				wpid?: string | null;
				/** Item position within the original feed payload. */
				index?: number | null;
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
		totalResults?: number | null;
		/** Zero-based index of the first feed returned in this page. */
		offset?: number | null;
		/** Maximum number of feeds returned in this page. */
		limit?: number | null;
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
				itemsReceived?: number | null;
				/** Number of items that processed successfully. */
				itemsSucceeded?: number | null;
				/** Number of items that failed due to a data or system error. */
				itemsFailed?: number | null;
				/** Number of items still processing. */
				itemsProcessing?: number | null;
				/** Current feed processing state. Allowed values: RECEIVED, INPROGRESS, PROCESSED, ERROR. */
				feedStatus?: string | null;
				/** Timestamp when the feed was submitted. Format: yyyymmddThh:mm:ss.xxxz */
				feedDate?: number | null;
				/** Batch identifier for the feed, if provided. */
				batchId?: string | null;
				/** Timestamp of the most recent feed update. Format: yyyymmddThh:mm:ss.xxxz */
				modifiedDtm?: number | null;
			}> | null;
		} | null;
	};
	'feeds.submit':
		| {
				/** A unique identifier returned by the bulk item setup API, used to track and manage the status of the feed file. */
				feedId?: string | null;
				additionalAttributes?: Record<string, WalmartJsonValue> | null;
				errors?: Record<string, WalmartJsonValue> | null;
		  }
		| WalmartWriteCompletion;
	'inventory.get': {
		/** A unique alphanumeric ID you assign to each item. The response returns the decoded SKU. */
		sku?: string | null;
		/** The quantity that customers have ordered but you haven't shipped yet. */
		quantity?: {
			/** A unit of measure. Walmart Marketplace supports only `EACH`, which indicates one individual sellable item. */
			unit?: string | null;
			/** The number of units pending shipment. */
			amount?: number | null;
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
				amount?: number | null;
			} | null;
			/** Quantity of an item that is available to be allocated to orders */
			availToSellQty?: {
				/** A unit of measure. Walmart Marketplace supports only `EACH` which indicates one individual sellable item. */
				unit?: string | null;
				/** The number of units pending shipment. */
				amount?: number | null;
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
				amount?: number | null;
			} | null;
		}> | null;
	};
	'inventory.listNodes': {
		meta?: {
			/** Total number of Skus of the Seller. Example: '235' */
			totalCount?: number | null;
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
						amount?: number | null;
					} | null;
					/** Quantity of an item that is available to be allocated to orders */
					availToSellQty?: {
						/** A unit of measure. Walmart Marketplace supports only `EACH` which indicates one individual sellable item. */
						unit?: string | null;
						/** The number of units pending shipment. */
						amount?: number | null;
					} | null;
					/** The quantity that customers have ordered but you haven't shipped yet. */
					reservedQty?: {
						/** A unit of measure. Walmart Marketplace supports only `EACH` which indicates one individual sellable item. */
						unit?: string | null;
						/** The number of units pending shipment. */
						amount?: number | null;
					} | null;
				}> | null;
			}> | null;
		} | null;
	};
	'inventory.listWfs': {
		headers?: {
			/** Total number of results for the query. */
			totalCount?: number | null;
			/** Provides details on the current quantity of items available in inventory. */
			limit?: number | null;
			/** Specifies the number of records to skip before selecting the results. */
			offset?: number | null;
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
					availableUnits?: number | null;
					/** The number of units from customer orders that have been placed but not yet fulfilled. Reserved units are not counted as available units, preventing overselling. Once these orders are shipped, the reserved units will decrease. If an order is canceled, the reserved units will become available… */
					reservedUnits?: number | null;
					/** The number of units that have been sent to WFS but have not yet been received. */
					inboundUnits?: number | null;
					unavailableUnits?: {
						/** Units are undergoing a standard review process to check for compliance, expiration dates, cycle counts, and other validations. This process typically takes 24–48 hours. */
						inventoryReviewUnits?: number | null;
						/** Units are being transferred to another WFS fulfillment center to improve item availability for more customers. This process typically takes 7–10 business days. */
						inventoryMovementUnits?: number | null;
					} | null;
					/** The sum of available units, reserved units, and temporarily unavailable units due to inventory review and movement to other fulfillment centers. */
					onhandUnits?: number | null;
					/** The breakdown of units across age buckets provides an overview of how long units have been stored in a WFS fulfillment center. For example, 365PlusDays indicates the number of units stored in a WFS fulfillment center for over 365 days. */
					inventoryAge?: {
						'0To90days'?: number | null;
						'91To180days'?: number | null;
						'181To270days'?: number | null;
						'271To365days'?: number | null;
						'365PlusDays'?: number | null;
					} | null;
					/** The date when an item arrives for the first time at a WFS fulfillment center. */
					firstInStockDate?: string | null;
				} | null;
				inventoryInsights?: {
					/** The number of units estimated to sell in the next 1-4 weeks, based on the item's forecasted sales demand. */
					salesForecastWeek1to4?: number | null;
					/** The number of units estimated to sell in the next 5-8 weeks based on the item's forecasted sales demand. */
					salesForecastWeek5to8?: number | null;
					/** The number of units estimated to sell in the next 9-12 weeks based on the item's forecasted sales demand. */
					salesForecastWeek9to12?: number | null;
					/** The number of units shipped to customers in the last 90 days divided by the average number of units stored in a WFS fulfillment center during the same period. */
					sellThroughRate?: number | null;
					/** The anticipated number of days your current available and inbound inventory will last, based on your daily forecasted sales demand. */
					daysOfSupply?: string | null;
					/** The estimated date when the item will run out of stock, based on its days of supply. */
					outOfStockDate?: string | null;
					/** The number of units recommended by Walmart to send to WFS based on the item's forecasted sales demand. These suggestions are generated by algorithms considering several factors including past sales, seasonality, listing, quality, pricing, and more. */
					suggestedUnits?: number | null;
					/** The number of units that exceed 180 days of supply, calculated based on the item's forecasted sales demand. */
					surplusUnits?: number | null;
					/** Indicates whether the item is identified as a customer favorite based on customer demand. */
					customerFavorite?: boolean | null;
				} | null;
			}> | null;
		} | null;
	};
	'inventory.update':
		| {
				/** A unique alphanumeric ID you assign to each item. The response returns the decoded SKU. */
				sku?: string | null;
				/** The quantity that customers have ordered but you haven't shipped yet. */
				quantity?: {
					/** A unit of measure. Walmart Marketplace supports only `EACH` which indicates one individual sellable item. */
					unit?: string | null;
					/** The number of units pending shipment. */
					amount?: number | null;
				} | null;
				/** Information about when the inventory is expected at the given ship node.Format:YYYY-MM-DD */
				inventoryAvailableDate?: string | null;
		  }
		| WalmartWriteCompletion;
	'inventory.updateNodes':
		| {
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
		  }
		| WalmartWriteCompletion;
	'items.countByStatus': {
		published?: number | null;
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
				amount?: number | null;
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
						rank?: number | null;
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
	'items.getSpec':
		| (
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
							properties?: Record<
								string,
								Record<string, WalmartJsonValue>
							> | null;
							/** Specifies the type of the data structure, such as object, array, string, number, etc. It indicates what kind of data is expected. */
							title?: string | null;
							/** Lists the properties that are mandatory in a valid object. */
							required?: Array<string> | null;
							/** Specifies whether an object can have properties that are not defined in the properties section. If set to false, no additional properties are allowed. */
							additionalProperties?: boolean | null;
						} | null;
						/** An array containing error messages related to the request. */
						errors?: Array<string> | null;
				  }
		  )
		| WalmartWriteCompletion;
	'items.getTaxonomy': {
		/** This contains the Item Taxonomy. */
		itemTaxonomy?: {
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
		} | null;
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
				amount?: number | null;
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
						rank?: number | null;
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
					amount?: number | null;
				} | null;
				/** The number of units included in the virtual pack. Allowed values: 2 to 6. */
				quantity?: number | null;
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
					rank?: number | null;
					isVariant?: boolean | null;
				}> | null;
			}> | null;
		} | null;
		/** Total items for the query */
		totalItems?: number | null;
		/** Used for pagination to fetch the next set of items */
		nextCursor?: string | null;
	};
	'items.retire':
		| {
				/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
				sku?: string | null;
				/** Message confirming the deletion or retirement of an item from the Walmart Catalog */
				message?: string | null;
		  }
		| WalmartWriteCompletion;
	'items.searchCatalog':
		| {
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
						amount?: number | null;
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
						/** The list of variant attributes used to create the variant item */
						groupingAttributes?: {
							/** Returns true if the item is a primary variant */
							name?: string | null;
							/** The list of variant attributes used to create the variant item */
							value?: string | null;
						} | null;
						primary?: boolean | null;
					} | null;
				}> | null;
				/** Total items for the query */
				totalItems?: number | null;
				/** Number of items shown in this page */
				limit?: number | null;
				/** Used for pagination to fetch the next set of items */
				nextCursor?: string | null;
				statuss?: string | null;
		  }
		| WalmartWriteCompletion;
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
	'orders.acknowledge':
		| {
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
					orderDate?: number | null;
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
						estimatedDeliveryDate?: number | null;
						/** The estimated time and date when the item will be shipped, in Unix epoch format. */
						estimatedShipDate?: number | null;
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
										amount?: number | null;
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
											amount?: number | null;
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
											amount?: number | null;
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
							statusDate?: number | null;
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
										shipDateTime?: number | null;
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
												amount?: number | null;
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
													amount?: number | null;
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
													amount?: number | null;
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
								pickUpDateTime?: number | null;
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
							currencyAmount?: number | null;
							currencyUnit?: string | null;
						} | null;
						orderSubTotals?: Array<{
							subTotalType?: string | null;
							totalAmount?: {
								currencyAmount?: number | null;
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
		  }
		| WalmartWriteCompletion;
	'orders.cancelLines':
		| {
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
					orderDate?: number | null;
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
						estimatedDeliveryDate?: number | null;
						/** The estimated time and date when the item will be shipped, in Unix epoch format. */
						estimatedShipDate?: number | null;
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
										amount?: number | null;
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
											amount?: number | null;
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
											amount?: number | null;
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
							statusDate?: number | null;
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
										shipDateTime?: number | null;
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
												amount?: number | null;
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
													amount?: number | null;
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
													amount?: number | null;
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
								pickUpDateTime?: number | null;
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
							currencyAmount?: number | null;
							currencyUnit?: string | null;
						} | null;
						orderSubTotals?: Array<{
							subTotalType?: string | null;
							totalAmount?: {
								currencyAmount?: number | null;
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
		  }
		| WalmartWriteCompletion;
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
			estimatedDeliveryDate?: number | null;
			/** The estimated time and date when the item will be shipped, in Unix epoch format. */
			estimatedShipDate?: number | null;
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
						amount?: number | null;
					} | null;
					walmartFundedIncentive?: {
						/** ISO 4217 currency code for this charge (such as `USD`). */
						currency?: string | null;
						/** Numeric value of the charge in the specified currency (such as 9.99). */
						amount?: number | null;
					} | null;
					/** The original referral fee before any discounts were applied. */
					originalReferralFee?: {
						/** The percentage of the referral fee that was applied before any discounts were applied. */
						percentageApplied?: number | null;
					} | null;
					/** The amount the referral fee was reduced by. */
					reducedReferralFeeDiscount?: {
						/** The percentage of the referral fee that was reduced. */
						percentageApplied?: number | null;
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
							amount?: number | null;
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
								amount?: number | null;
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
								amount?: number | null;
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
				statusDate?: number | null;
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
							shipDateTime?: number | null;
							carrierName?: WalmartGetanorderShippingCarrierNameType | null;
							/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
							methodCode?: string | null;
							/** Carrier method code with which the shipping is done. */
							carrierMethodCode?: number | null;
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
								shipDateTime?: number | null;
								carrierName?: WalmartGetanorderShippingCarrierNameType | null;
								/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
								methodCode?: string | null;
								/** Carrier method code with which the shipping is done. */
								carrierMethodCode?: number | null;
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
									amount?: number | null;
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
										amount?: number | null;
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
										amount?: number | null;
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
					pickUpDateTime?: number | null;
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
				currencyAmount?: number | null;
				currencyUnit?: string | null;
			} | null;
			orderSubTotals?: Array<{
				subTotalType?: string | null;
				totalAmount?: {
					currencyAmount?: number | null;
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
				totalCount?: number | null;
				/** Number of purchase orders in the current page. */
				limit?: number | null;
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
					orderDate?: number | null;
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
						estimatedDeliveryDate?: number | null;
						/** The estimated time and date when the item will be shipped, in Unix epoch format. */
						estimatedShipDate?: number | null;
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
									amount?: number | null;
								} | null;
								walmartFundedIncentive?: {
									/** ISO 4217 currency code for this charge (such as `USD`). */
									currency?: string | null;
									/** Numeric value of the charge in the specified currency (such as 9.99). */
									amount?: number | null;
								} | null;
								/** The original referral fee before any discounts were applied. */
								originalReferralFee?: {
									/** The percentage of the referral fee that was applied before any discounts were applied. */
									percentageApplied?: number | null;
								} | null;
								/** The amount the referral fee was reduced by. */
								reducedReferralFeeDiscount?: {
									/** The percentage of the referral fee that was reduced. */
									percentageApplied?: number | null;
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
										amount?: number | null;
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
											amount?: number | null;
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
											amount?: number | null;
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
							statusDate?: number | null;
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
										shipDateTime?: number | null;
										carrierName?: WalmartGetallordersShippingCarrierNameType | null;
										/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
										methodCode?: string | null;
										/** Current alphanumeric identifier assigned by the carrier, used to update the purchase order’s tracking status. */
										trackingNumber?: string | null;
										/** The tracking URL that is mandatory when using a custom otherCarrier name. */
										trackingURL?: string | null;
										/** Carrier method code with which the shipping is done. */
										carrierMethodCode?: number | null;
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
											shipDateTime?: number | null;
											carrierName?: WalmartGetallordersShippingCarrierNameType | null;
											/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
											methodCode?: string | null;
											/** Carrier method code with which the shipping is done. */
											carrierMethodCode?: number | null;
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
												amount?: number | null;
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
													amount?: number | null;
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
													amount?: number | null;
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
								pickUpDateTime?: number | null;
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
							currencyAmount?: number | null;
							currencyUnit?: string | null;
						} | null;
						orderSubTotals?: Array<{
							subTotalType?: string | null;
							totalAmount?: {
								currencyAmount?: number | null;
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
				totalCount?: number | null;
				/** Number of purchase orders in the current page. */
				limit?: number | null;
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
					orderDate?: number | null;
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
						estimatedDeliveryDate?: number | null;
						/** The estimated time and date when the item will be shipped, in Unix epoch format. */
						estimatedShipDate?: number | null;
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
									amount?: number | null;
								} | null;
								walmartFundedIncentive?: {
									/** ISO 4217 currency code for this charge (such as `USD`). */
									currency?: string | null;
									/** Numeric value of the charge in the specified currency (such as 9.99). */
									amount?: number | null;
								} | null;
								/** The original referral fee before any discounts were applied. */
								originalReferralFee?: {
									/** The percentage of the referral fee that was applied before any discounts were applied. */
									percentageApplied?: number | null;
								} | null;
								/** The amount the referral fee was reduced by. */
								reducedReferralFeeDiscount?: {
									/** The percentage of the referral fee that was reduced. */
									percentageApplied?: number | null;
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
										amount?: number | null;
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
											amount?: number | null;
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
											amount?: number | null;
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
							statusDate?: number | null;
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
										shipDateTime?: number | null;
										carrierName?: WalmartGetallreleasedordersShippingCarrierNameType | null;
										/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
										methodCode?: string | null;
										/** Carrier method code with which the shipping is done. */
										carrierMethodCode?: number | null;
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
											shipDateTime?: number | null;
											carrierName?: WalmartGetallreleasedordersShippingCarrierNameType | null;
											/** Shipping service level for the package (such as `Standard`, `Express`, `OneDay`, `WhiteGlove`, `Value`, or `Freight`), indicating delivery speed or handling. */
											methodCode?: string | null;
											/** Carrier method code with which the shipping is done. */
											carrierMethodCode?: number | null;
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
												amount?: number | null;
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
													amount?: number | null;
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
													amount?: number | null;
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
								pickUpDateTime?: number | null;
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
							currencyAmount?: number | null;
							currencyUnit?: string | null;
						} | null;
						orderSubTotals?: Array<{
							subTotalType?: string | null;
							totalAmount?: {
								currencyAmount?: number | null;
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
	'orders.refundLines':
		| {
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
					orderDate?: number | null;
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
						estimatedDeliveryDate?: number | null;
						/** The estimated time and date when the item will be shipped, in Unix epoch format. */
						estimatedShipDate?: number | null;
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
										amount?: number | null;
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
											amount?: number | null;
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
											amount?: number | null;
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
							statusDate?: number | null;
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
										shipDateTime?: number | null;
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
												amount?: number | null;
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
													amount?: number | null;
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
													amount?: number | null;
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
								pickUpDateTime?: number | null;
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
							currencyAmount?: number | null;
							currencyUnit?: string | null;
						} | null;
						orderSubTotals?: Array<{
							subTotalType?: string | null;
							totalAmount?: {
								currencyAmount?: number | null;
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
		  }
		| WalmartWriteCompletion;
	'orders.shipLines':
		| {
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
					orderDate?: number | null;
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
						estimatedDeliveryDate?: number | null;
						/** The estimated time and date when the item will be shipped, in Unix epoch format. */
						estimatedShipDate?: number | null;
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
										amount?: number | null;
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
											amount?: number | null;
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
											amount?: number | null;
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
							statusDate?: number | null;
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
										shipDateTime?: number | null;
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
												amount?: number | null;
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
													amount?: number | null;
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
													amount?: number | null;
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
								pickUpDateTime?: number | null;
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
							currencyAmount?: number | null;
							currencyUnit?: string | null;
						} | null;
						orderSubTotals?: Array<{
							subTotalType?: string | null;
							totalAmount?: {
								currencyAmount?: number | null;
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
		  }
		| WalmartWriteCompletion;
	'prices.getInsights':
		| {
				pageContext?: {
					pageNo?: number | null;
					currentPageCount?: number | null;
					totalCount?: number | null;
					totalPages?: number | null;
				} | null;
				pricingInsightsResponseList?: Array<{
					itemName?: string | null;
					sku?: string | null;
					currentPrice?: number | null;
					buyBoxBasePrice?: number | null;
					buyBoxTotalPrice?: number | null;
					buyBoxWinRate?: string | null;
					competitorPrice?: number | null;
					comparisonPrice?: number | null;
					fulfillment?: string | null;
					inventoryCount?: number | null;
					repricerStrategyType?: string | null;
					repricerStrategyName?: string | null;
					repricerStatus?: string | null;
					repricerMinPrice?: number | null;
					repricerMaxPrice?: number | null;
					priceCompetitiveScore?: number | null;
					promoStatus?: string | null;
					potentialGmvLift?: number | null;
					gmv30?: number | null;
					inDemand?: boolean | null;
					priceDifferential?: string | null;
					traffic?: string | null;
					priceCompetitive?: boolean | null;
					reducedReferralStatus?: string | null;
					walmartFundedStatus?: string | null;
					/** Walmart's recommended price for the SKU. */
					suggestedPrice?: number | null;
					/** Signal that drove the price suggestion. For example, Buy Box price. */
					suggestedPriceDriver?: string | null;
				}> | null;
		  }
		| WalmartWriteCompletion;
	'prices.update':
		| {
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
				statusCode?: number | null;
				/** Marketplace name. Example: Walmart-US */
				mart?: string | null;
				/** An arbitrary alphanumeric unique ID, specified by the seller, which identifies each item. */
				sku?: string | null;
				/** A message of acknowledgement for a price update */
				message?: string | null;
		  }
		| WalmartWriteCompletion;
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
	'reports.list': {
		/** Current page */
		page?: number | null;
		/** Number of records fetched. */
		totalCount?: number | null;
		/** Number of records to be returned. Default is 10. */
		limit?: number | null;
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
	'reports.request':
		| {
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
		  }
		| WalmartWriteCompletion;
	'returns.issueRefund':
		| {
				/** Return order identifier also known as RMA number. Use to filter results. */
				returnOrderId?: string | null;
				/** Customer sales order identifier. Use to filter results. */
				customerOrderId?: string | null;
				/** Array of refund lines */
				refundLines?: Array<{
					/** Line number within the return order. Required when the return order contains multiple lines. If the return order contains a single line and this field is not sent, that line is selected automatically. Omitting a required line number results in a data error. */
					returnOrderLineNumber?: number | null;
					/** Quantity to refund on this return line. */
					quantity?: {
						/** Unit of measure for the quantity. Examples include EACH or EA. */
						unitOfMeasure?: string | null;
						/** Numeric value for the quantity in the specified unit of measure. */
						measurementValue?: number | null;
					} | null;
				}> | null;
		  }
		| WalmartWriteCompletion;
	'returns.list': {
		meta?: {
			totalCount?: number | null;
			limit?: number | null;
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
				currencyAmount?: number | null;
				/** Currency information */
				currencyUnit?: string | null;
			} | null;
			/** These groups are created per label or type of carrier service required. (e.g., If order has some lines that can be clubbed and mailed together as a smart post then they belong to one return group. If a line is bulky and needs a different type of carrier service, then that line will be part of… */
			returnLineGroups?: Array<{
				/** Sequence of group numbers where each returnLineGroups will represent one or more return lines */
				groupNo?: number | null;
				/** Array of return lines */
				returnLines?: Array<{
					/** Identifier of the return label */
					returnOrderLineNumber?: number | null;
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
				returnOrderLineNumber?: number | null;
				/** The sales order line number for the return created */
				salesOrderLineNumber?: number | null;
				/** A unique ID associated with the sales order for specified Seller; gives Sellers the ability to print their own custom order ID on the return label; limit of 30 characters */
				sellerOrderId?: string | null;
				/** Gives the reason that was selected during the return creation. Reason codes are: ARRIVED_LATE, BOUGHT_ANOTHER_SIZE_OR_COLOR, BOUGHT_SOMEWHERE_ELSE, COLOR_NOT_EXPECTED, DAMAGED, DEFECTIVE, DEVICE/PART(S)_DO_NOT_WORK, DID_NOT_LIKE_FABRIC, DIFFICULT_TO_SETUP/NOT_COMPATIBLE, DUPLICATE_ITEM,… */
				returnReason?: string | null;
				/** Gives the returnDescription for the return created. It would be empty if returnDescription is 'Fraud'. */
				returnDescription?: string | null;
				/** The purchase order ID for the return created */
				purchaseOrderId?: string | null;
				/** The purchase order line number for the return created */
				purchaseOrderLineNumber?: number | null;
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
						measurementValue?: number | null;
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
						currencyAmount?: number | null;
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
							currencyAmount?: number | null;
							/** Currency information */
							currencyUnit?: string | null;
						} | null;
						/** Price of One unit of item, in this order line */
						taxPerUnit?: {
							/** Amount to be refunded. It can be upto two decimal points. */
							currencyAmount?: number | null;
							/** Currency information */
							currencyUnit?: string | null;
						} | null;
					}> | null;
					/** Price of One unit of item, in this order line */
					excessCharge?: {
						/** Amount to be refunded. It can be upto two decimal points. */
						currencyAmount?: number | null;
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
					currencyAmount?: number | null;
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
						currencyAmount?: number | null;
						/** Currency information */
						currencyUnit?: string | null;
					} | null;
				}> | null;
				/** How much quantity of this order line can be cancelled */
				cancellableQty?: number | null;
				/** Quantity to refund on this return line. */
				quantity?: {
					/** Unit of measure for the quantity. Examples include EACH or EA. */
					unitOfMeasure?: string | null;
					/** Numeric value for the quantity in the specified unit of measure. */
					measurementValue?: number | null;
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
				refundedQty?: number | null;
				/** The quantity for which customer can be charged again for */
				rechargeableQty?: number | null;
				/** Who paid for the refund. */
				refundCoveredBy?: string | null;
				/** Informational blocks added as the return order completes its journey from return creation to received and refunded. */
				returnTrackingDetail?: Array<{
					/** The stage the return is in. (e.g., '1' is an initiated return) */
					sequenceNo?: number | null;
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
						measurementValue?: number | null;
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
						measurementValue?: number | null;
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
	'subscriptions.delete':
		| {
				/** Unique identifier of the deleted subscription. */
				subscriptionId?: string | null;
				/** Confirmation message indicating the subscription was deleted. */
				message?: string | null;
		  }
		| WalmartWriteCompletion;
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
};
