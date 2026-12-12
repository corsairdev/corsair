// Generated from Firstbase's OpenAPI spec (https://apipub.firstbasehq.com/v3/api-docs/api,
// fetched 2026-12-12); firstbase-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type FirstbaseJsonValue =
	| null
	| boolean
	| number
	| string
	| FirstbaseJsonValue[]
	| { [key: string]: FirstbaseJsonValue | undefined };

export const FIRSTBASE_OPERATION_IDS = [
	'assets.create',
	'brands.list',
	'bundles.archive',
	'bundles.create',
	'bundles.duplicate',
	'bundles.get',
	'bundles.list',
	'bundles.replace',
	'bundles.resolve',
	'carriers.list',
	'categories.list',
	'dispositionAssets.list',
	'dispositionRequests.create',
	'dispositionRequests.get',
	'dispositionRequests.list',
	'inventory.get',
	'inventory.list',
	'inventory.update',
	'inventoryLevels.create',
	'inventoryLevels.delete',
	'inventoryLevels.list',
	'inventoryLevels.update',
	'inventoryOrders.cancel',
	'inventoryOrders.create',
	'inventoryOrders.get',
	'inventoryOrders.list',
	'inventoryOrders.update',
	'inventoryTags.add',
	'inventoryTags.remove',
	'newJoiners.getStats',
	'newJoiners.list',
	'newJoiners.remind',
	'offices.get',
	'offices.list',
	'offices.update',
	'orders.approve',
	'orders.create',
	'orders.decline',
	'orders.get',
	'orders.list',
	'orders.update',
	'packageNotes.update',
	'packages.create',
	'packages.duplicate',
	'packages.get',
	'packages.list',
	'packages.update',
	'people.create',
	'people.delete',
	'people.get',
	'people.list',
	'people.offboard',
	'people.reactivate',
	'people.replace',
	'people.sendEmail',
	'regions.get',
	'regions.list',
	'replacements.cancel',
	'replacements.create',
	'replacements.get',
	'replacements.list',
	'returnItems.update',
	'returns.cancel',
	'returns.create',
	'returns.get',
	'returns.list',
	'shipmentNotices.cancel',
	'shipmentNotices.create',
	'shipmentNotices.get',
	'shipmentNotices.list',
	'shipmentNotices.update',
	'shipments.list',
	'skus.get',
	'skus.list',
	'warehouses.get',
	'warehouses.list',
] as const;

export type FirstbaseOperationId = (typeof FIRSTBASE_OPERATION_IDS)[number];

export type FirstbaseAddressInput = {
	/** The country name component. The value MUST be in ISO 3166-1 "alpha-2" code format. */
	country: string;
	/** The city or locality component. */
	locality?: string;
	/** The zip code or postal code component. */
	postalCode?: string;
	/** The state or region component. */
	region?: string;
	/** The full street address component, which may include house number, street name, P.O. box, and multi-line extended street address information. This attribute MAY contain newlines. Only the first 2 lines will be used. */
	streetAddress?: string;
	/** When true, the address will be the user's mailing address. */
	primary?: boolean;
	/** SCIM address classification such as home, work, or other. */
	type?: string;
};

/** Update the assignment of the inventory */
export type FirstbaseAssigneeInput = {
	/** The ID of the person/office to assign the item to */
	id: string;
	/** Type of assignee */
	type: 'PERSON' | 'OFFICE';
};

/** Member SKU line on a bundle write */
export type FirstbaseBundleComponentWriteInput = {
	/** Catalog SKU UUID */
	skuId: string;
	/** Quantity of this SKU */
	quantity?: number;
	/** When true, an unfulfillable line blocks the whole bundle */
	required?: boolean;
	fulfillmentMode:
		| 'WAREHOUSE_ONLY'
		| 'WAREHOUSE_FIRST_THEN_PROCURE'
		| 'ALWAYS_PROCURE_NEW';
	/** Required unless fulfillmentMode is ALWAYS_PROCURE_NEW (defaults to NEW_FIRST) */
	warehouseCondition?: 'NEW_ONLY' | 'NEW_FIRST' | 'USED_FIRST';
	/** Sort order within the bundle */
	sortOrder?: number;
};

/** Shipping or return kit address */
export type FirstbaseCreateAddressRequestInput = {
	/** Street address line 1 */
	addressLine1: string;
	/** Street address line 2 */
	addressLine2?: string;
	/** City */
	city: string;
	/** State or province */
	state?: string;
	/** Postal / ZIP code */
	zipCode: string;
	/** ISO 3166-1 alpha-2 country code */
	country: string;
	/** Phone number */
	phoneNumber?: string;
};

/** An item to include in an inventory order */
export type FirstbaseCreateInventoryOrderItemRequestInput = {
	/** SKU ID of the product to order */
	skuId: string;
	/** Quantity to order */
	quantity: number;
};

/** An item to include in a return or replacement */
export type FirstbaseCreateReturnItemRequestInput = {
	/** Inventory ID of the item to return. Required if serialNumber is not provided */
	inventoryId?: string;
	/** Serial number of the item to return. Required if inventoryId is not provided */
	serialNumber?: string;
	/** Reason for the return. OFFBOARDING is not allowed via API */
	returnReason:
		| 'OFFBOARDING'
		| 'UNKNOWN'
		| 'OFF_CYCLE'
		| 'DAMAGED'
		| 'UPGRADE'
		| 'STANDARD_LIFECYCLE'
		| 'PRODUCT_CHANGE'
		| 'OTHER'
		| 'LOST_BY_WORKER'
		| 'LOST_BY_PARTNER'
		| 'FULFILLMENT_ERROR';
	/** Additional comment about the return reason */
	returnReasonComment?: string;
	/** Return method: SHIPMENT (default) or DROP_OFF. DROP_OFF is only allowed for office returns (when officeId is specified). Warehouse returns must use SHIPMENT */
	returnMethod: 'DROP_OFF' | 'SHIPMENT' | 'MULTIPLE';
	/** Whether to elect this item for ITAD (IT Asset Disposition). Only valid for warehouse returns (not office returns) and ITAD-eligible categories (COMPUTER, MOBILE_PHONE, DRAWING_TABLET, TABLET, EXTERNAL_HDD). */
	itad?: boolean;
	/** Whether to request a machine retention hold for this item. Only available when this capability is enabled for your organization. When available and the organization's retention policy for the person's region is AD_HOC, set to true to request a hold. Omitted or null is treated as false. Sending… */
	holdRequested?: boolean | null;
};

export type FirstbaseEmailInput = {
	/** Email address. The primary email must match `userName`. */
	value: string;
	/** When true, this is the user's primary email address. */
	primary?: boolean;
};

/** Firstbase SCIM user extension attributes. */
export type FirstbaseFirstbaseUserInput = {
	/** UUID of the equipment package to assign. If automatic ordering is enabled on the package, Firstbase may create equipment orders when the person is provisioned. */
	packageId?: string;
	/** Person start date (ISO-8601 date, YYYY-MM-DD). Used for new-joiner scheduling and related onboarding workflows. */
	startDate?: string;
	/** Lifecycle status for the person (for example ACTIVE, INVITED, OFFBOARDING). */
	status?:
		| 'INVITED'
		| 'ACTIVE'
		| 'INACTIVE'
		| 'DELETED'
		| 'OFFBOARDING'
		| 'CANNOT_REACTIVATE';
	/** When true, creates the person without App User access / Okta login provisioning (ordering and inventory only). When false (default), activates the person as an App User. */
	skipUserActivation: boolean;
	/** Brazilian CPF tax identifier when required for shipping or compliance in supported regions. Digits only; omit when not applicable. */
	cpfNumber?: string;
	/** Which email addresses receive notifications for the user. IDENTITY = personal email only, COMPANY = corporate email only, BOTH = both (default when omitted on create). */
	notificationType?: 'IDENTITY' | 'COMPANY' | 'BOTH';
};

export type FirstbaseNameInput = {
	/** Family name / last name of the person. */
	familyName: string;
	/** Given name / first name of the person. */
	givenName: string;
};

export type FirstbaseOffboardAddressInfoInput = {
	/** Street address line 1 */
	addressLine1?: string;
	/** Street address line 2 */
	addressLine2?: string;
	/** the state or county */
	administrativeArea?: string;
	/** ISO 3166-1 alpha-2 country code */
	countryCode: string;
	/** the city */
	locality?: string;
	/** the postal code or zip code */
	postalCode?: string;
	/** Phone number for the return shipping address. When omitted, the person's existing phone number is preserved. */
	phoneNumber?: string | null;
};

export type FirstbaseOffboardItemToNotReturnInput = {
	/** Inventory ID NOT being returned. */
	inventoryId: string;
	/** Reason this item is not being returned. */
	deployReason:
		| 'ASSIGNED_TO_ADMIN'
		| 'AWAITING_INFORMATION'
		| 'BOUGHT_OUT'
		| 'CANCELLED_BY_FIRSTBASE'
		| 'CANCELLED_BY_VENDOR'
		| 'CHURNED_CUSTOMER'
		| 'DATA_ERROR'
		| 'DATA_HOLD'
		| 'DECOMMISSIONED_BY_EMPLOYER'
		| 'DECOMMISSIONED_BY_FIRSTBASE'
		| 'END_OF_USEFUL_LIFE_DESTROYED'
		| 'END_OF_USEFUL_LIFE_DONATED'
		| 'PENDING_FULFILLMENT'
		| 'GIFTED_BY_EMPLOYER'
		| 'GIFTED_BY_FIRSTBASE'
		| 'IN_TRANSIT'
		| 'LOCKED_APPLE_ACTIVATION'
		| 'LOCKED_FMD_REPORTED_LOST_STOLEN'
		| 'LOCKED_MDM'
		| 'LOCKED_PIN'
		| 'LOST_BY_FIRSTBASE'
		| 'LOST_IN_TRANSIT'
		| 'LOST_BY_WORKER'
		| 'MARKED_FOR_DESTRUCTION'
		| 'NA'
		| 'NEVER_RECEIVED_BY_WORKER'
		| 'NEVER_RETURNED_BY_WORKER'
		| 'OTHER'
		| 'OUT_FOR_DESTRUCTION'
		| 'OUT_FOR_REPAIR'
		| 'PENDING_BUY_OUT'
		| 'PENDING_HOLD_RELEASE'
		| 'RECYCLING_REQUESTED'
		| 'REQUIRES_CLEANING'
		| 'REQUIRES_REPAIR'
		| 'RETURN_IN_PROGRESS'
		| 'SENT_TO_OFFICE'
		| 'STAGED_FOR_3RD_PARTY'
		| 'STOLEN'
		| 'UNRESPONSIVE_WORKER'
		| 'UNSUPPORTED_REGION'
		| 'PERSONAL_DEVICE';
	/** Free-text detail. Required when deployReason is OTHER. Maximum 35 characters. */
	deployReasonDetail?: string | null;
};

export type FirstbaseOffboardItemToReturnInput = {
	/** Inventory ID being returned or dropped off at office. */
	inventoryId: string;
	/** Optional free-text comment about the return. Only used for ship return types (SHIP_TO_FIRSTBASE, SHIP_TO_OFFICE). Rejected when non-blank on DROPPED_TO_OFFICE. */
	returnReasonComment?: string | null;
	/** Whether to elect ITAD (IT Asset Disposition) for this item. Only used for ship return types. Not allowed for subscription/HaaS items. Rejected when true on DROPPED_TO_OFFICE. */
	itad?: boolean | null;
	/** Whether to request a machine retention hold for this item. Only used for ship return types. Only available when this capability is enabled for your organization. When available and the organization's retention policy for the person's region is AD_HOC, set to true to request a hold. Omitted or… */
	holdRequested?: boolean | null;
};

/** Bundle reference for a package (product group id + display sort order). */
export type FirstbasePackageBundleRefV2RequestInput = {
	/** Product group UUID of type BUNDLE in the authenticated organization. */
	productGroupId: string;
	/** Display order within the package. Defaults to 0. */
	sortOrder: number;
};

/** Package-level settings under `rules.package` on create. All fields optional; omitted fields use the documented defaults. */
export type FirstbasePackagePackageRulesV2CreateRequestInput = {
	/** When true, orders created from this package require admin approval before fulfillment. */
	approvalRequired: boolean;
	/** When true, requesters must provide a justification when ordering from this package. */
	requireJustification: boolean;
	/** When true, assigning this package to a person can trigger automatic equipment ordering. */
	automaticOrder: boolean;
	/** Default office UUID used when the package delivery setting targets an office. */
	defaultOfficeId?: string;
	/** Where package equipment should be delivered (PERSON, OFFICE, or FLEXIBLE). */
	deliverySetting: 'PERSON' | 'OFFICE' | 'FLEXIBLE';
};

/** Partial package-level settings under `rules.package` on PATCH. Only fields present in the JSON are updated. Explicit null is rejected for each field. */
export type FirstbasePackagePackageRulesV2PatchRequestInput = {
	/** Whether package orders require approval */
	approvalRequired?: boolean;
	/** Whether order items in this package require justification */
	requireJustification?: boolean;
	/** Whether orders for this package are placed automatically */
	automaticOrder?: boolean;
	/** Default office UUID for OFFICE/FLEXIBLE delivery */
	defaultOfficeId?: string;
	/** Package delivery setting (PERSON, OFFICE, FLEXIBLE) */
	deliverySetting?: 'PERSON' | 'OFFICE' | 'FLEXIBLE';
};

/** A category rule under `rules.categories` (create or patch). Uses camelCase `categoryCode`. */
export type FirstbasePackageRuleV2RequestInput = {
	/** Product category code this rule applies to. */
	categoryCode: string;
	/** Number of items allowed or required for this category. Must be >= 1. */
	quantity: number;
	/** When true, this category rule is optional for people on the package. */
	optional: boolean;
};

/** Nested create rules for Packages V2. Both children are optional: omit `package` to use defaults; omit `categories` for no category rules. */
export type FirstbasePackageRulesV2CreateRequestInput = {
	/** Package-level order, approval, justification, and delivery settings */
	package?: FirstbasePackagePackageRulesV2CreateRequestInput;
	/** Per-category quantity / optional rules. Each entry uses camelCase `categoryCode` (not `category_code`). */
	categories?: Array<FirstbasePackageRuleV2RequestInput>;
};

/** Nested PATCH rules for Packages V2. Omit `package` to leave package settings unchanged. Omit `categories` to leave category rules unchanged. Present `categories` list replaces all category rules. */
export type FirstbasePackageRulesV2PatchRequestInput = {
	/** Partial package-level settings. Include only the fields to update. Omitted fields keep their current values. */
	package?: FirstbasePackagePackageRulesV2PatchRequestInput;
	/** Category rules. Omitted means no change; present list replaces package category rules. */
	categories?: Array<FirstbasePackageRuleV2RequestInput>;
};

/** Per-SKU region selection for a package line (V2) */
export type FirstbasePackageSkuLineV2RequestInput = {
	/** Vendor code for the SKU. */
	vendorCode: string;
	/** Vendor SKU identifier. */
	vendorSku: string;
	/** Region UUIDs selected for this SKU line. */
	regionIds: Array<string>;
};

export type FirstbasePatchShipmentNoticeItemRequestInput =
	| {
			/** Existing item ID. Required for update or delete; omit for additions. */
			id: string;
			delete: true;
	  }
	| {
			/** SKU ID for this item. */
			skuId: string;
			/** Expected quantity. Maps to domain expectedQuantity. */
			quantity: number;
			/** Region ID. Required when the org has MULTI_ENTITY_M1 enabled and regional transfer is disallowed. Enforcement of regional-transfer rules is handled by the domain layer (post-reconcile); violations are returned as a 400 with source 'shipmentNotice' rather than a field-level path. */
			regionId?: string;
			delete?: false;
	  }
	| {
			/** SKU ID for this item. */
			skuId?: string;
			/** Expected quantity. Maps to domain expectedQuantity. */
			quantity?: number;
			/** Region ID. Required when the org has MULTI_ENTITY_M1 enabled and regional transfer is disallowed. Enforcement of regional-transfer rules is handled by the domain layer (post-reconcile); violations are returned as a 400 with source 'shipmentNotice' rather than a field-level path. */
			regionId?: string;
			/** Existing item ID. Required for update or delete; omit for additions. */
			id: string;
			delete?: false;
	  };

export type FirstbasePatchShipmentNoticeShipmentRequestInput =
	| {
			/** Existing shipment ID. Required for update or delete; omit for additions. */
			id: string;
			delete: true;
	  }
	| {
			/** Shipping carrier. Required together with trackingCode when either is present. Both are required when adding a shipment (omit id). */
			shippingCarrier: string;
			/** Tracking code. Required together with shippingCarrier when either is present. Both are required when adding a shipment (omit id). tracking_url is server-derived. */
			trackingCode: string;
			/** Per-item instructions inside this package. Same add/update/delete semantics as `shipmentNoticePackages[]`. */
			items: Array<FirstbasePatchShipmentNoticeItemRequestInput>;
			delete?: false;
	  }
	| {
			/** Per-item instructions inside this package. Same add/update/delete semantics as `shipmentNoticePackages[]`. */
			items?: Array<FirstbasePatchShipmentNoticeItemRequestInput>;
			/** Existing shipment ID. Required for update or delete; omit for additions. */
			id: string;
			delete?: false;
	  }
	| {
			/** Shipping carrier. Required together with trackingCode when either is present. Both are required when adding a shipment (omit id). */
			shippingCarrier: string;
			/** Tracking code. Required together with shippingCarrier when either is present. Both are required when adding a shipment (omit id). tracking_url is server-derived. */
			trackingCode: string;
			/** Per-item instructions inside this package. Same add/update/delete semantics as `shipmentNoticePackages[]`. */
			items?: Array<FirstbasePatchShipmentNoticeItemRequestInput>;
			/** Existing shipment ID. Required for update or delete; omit for additions. */
			id: string;
			delete?: false;
	  };

export type FirstbasePhoneNumberInput = {
	/** Phone number. Prefer E.164 / RFC3966 format (for example `tel:+1-201-555-0123`). */
	value: string;
	/** When true, this is the user's primary phone number. */
	primary?: boolean;
};

/** Shipping address */
export type FirstbasePublicAPICreateShippingAddressInput = {
	/** The primary line of the address (e.g., house number and street name) */
	addressLine1?: string;
	/** Additional address information (e.g., apartment or suite number) */
	addressLine2?: string | null;
	/** The state, province, or region within the country */
	administrativeArea?: string | null;
	/** A two-letter ISO 3166-1 alpha-2 code representing the country */
	countryCode: string;
	/** A smaller subdivision within the locality, often used for neighborhoods or districts */
	dependentLocality?: string | null;
	/** The city or town within the administrative area */
	locality?: string | null;
	/** The ZIP code or equivalent postal code */
	postalCode?: string | null;
	/** A code used for routing or sorting mail, often specific to postal systems. */
	sortingCode?: string | null;
	/** A contact phone number, including the international dialing code */
	phoneNumber?: string | null;
};

export type FirstbasePublicAPIPatchInventoryOrderItemInput =
	| {
			/** Existing line id. Omit to add a new line; include to update or delete. */
			id: string;
			delete: true;
			/** SKU id. Required when adding. */
			skuId?: string;
			/** Pricing id. Required when adding. */
			pricingId?: string;
			/** Quantity (>= 1). Required when adding. */
			quantity?: number;
			/** Discounted unit price. Optional; defaults to pricing's discount. */
			discountedPrice?: number | null;
			/** Warranty pricing id, if applicable. */
			warrantyPricingId?: string | null;
			/** Item type. Defaults to PHYSICAL. */
			inventoryOrderItemType?: 'PHYSICAL' | 'SERVICE' | null;
	  }
	| {
			/** SKU id. Required when adding. */
			skuId: string;
			/** Pricing id. Required when adding. */
			pricingId: string;
			/** Quantity (>= 1). Required when adding. */
			quantity: number;
			/** Discounted unit price. Optional; defaults to pricing's discount. */
			discountedPrice?: number | null;
			/** Warranty pricing id, if applicable. */
			warrantyPricingId?: string | null;
			/** Item type. Defaults to PHYSICAL. */
			inventoryOrderItemType?: 'PHYSICAL' | 'SERVICE' | null;
			delete?: false | null;
	  }
	| {
			/** SKU id. Required when adding. */
			skuId?: string;
			/** Pricing id. Required when adding. */
			pricingId?: string;
			/** Quantity (>= 1). Required when adding. */
			quantity?: number;
			/** Discounted unit price. Optional; defaults to pricing's discount. */
			discountedPrice?: number | null;
			/** Warranty pricing id, if applicable. */
			warrantyPricingId?: string | null;
			/** Item type. Defaults to PHYSICAL. */
			inventoryOrderItemType?: 'PHYSICAL' | 'SERVICE' | null;
			/** Existing line id. Omit to add a new line; include to update or delete. */
			id: string;
			delete?: false | null;
	  };

export type FirstbasePublicAPIPatchOrderItemInput =
	| {
			/** Vendor SKU when adding a new line (required together with vendorCode). */
			vendorSku?: string | null;
			/** Vendor code when adding a new line (required together with vendorSku). */
			vendorCode?: string | null;
			/** Expedited shipping option for an order line. EXPEDITED_STANDARD = 2-Day Air (US) / expedited (other regions); EXPEDITED_OVERNIGHT = Next Day Air. Availability depends on the shipping destination, SKU category and warehouse coverage (currently US destinations); unavailable combinations are… */
			expeditedShippingOption?:
				| 'EXPEDITED_STANDARD'
				| 'EXPEDITED_OVERNIGHT'
				| null;
			/** Physical condition for this line. Allowed values: NEW, USED. */
			preferredCondition?: 'NEW' | 'USED' | null;
			/** Order-item justification text. Omit to leave unchanged; explicit null is treated as unchanged. */
			justification?: string | null;
			/** Create/modify-time fulfillment intent (WAREHOUSE or DROPSHIP). Distinct from fulfill-time fulfillmentMethod on GET. Omit to leave unchanged / legacy. Honored when feature flag fbs-4375-one-off-fulfillment-source is on. For DROPSHIP the server resolves catalog pricing, warranty pricing, and… */
			intendedFulfillmentMethod?: 'WAREHOUSE' | 'DROPSHIP' | null;
			/** Existing order item id when updating that line's expedited shipping or preferred condition. */
			id: string;
			cancelled: true;
	  }
	| {
			/** Vendor SKU when adding a new line (required together with vendorCode). */
			vendorSku: string;
			/** Vendor code when adding a new line (required together with vendorSku). */
			vendorCode: string;
			/** Expedited shipping option for an order line. EXPEDITED_STANDARD = 2-Day Air (US) / expedited (other regions); EXPEDITED_OVERNIGHT = Next Day Air. Availability depends on the shipping destination, SKU category and warehouse coverage (currently US destinations); unavailable combinations are… */
			expeditedShippingOption?:
				| 'EXPEDITED_STANDARD'
				| 'EXPEDITED_OVERNIGHT'
				| null;
			/** Physical condition for this line. Allowed values: NEW, USED. */
			preferredCondition?: 'NEW' | 'USED' | null;
			/** Order-item justification text. Omit to leave unchanged; explicit null is treated as unchanged. */
			justification?: string | null;
			/** Create/modify-time fulfillment intent (WAREHOUSE or DROPSHIP). Distinct from fulfill-time fulfillmentMethod on GET. Omit to leave unchanged / legacy. Honored when feature flag fbs-4375-one-off-fulfillment-source is on. For DROPSHIP the server resolves catalog pricing, warranty pricing, and… */
			intendedFulfillmentMethod?: 'WAREHOUSE' | 'DROPSHIP' | null;
			cancelled?: false | null;
	  }
	| {
			/** Vendor SKU when adding a new line (required together with vendorCode). */
			vendorSku?: string | null;
			/** Vendor code when adding a new line (required together with vendorSku). */
			vendorCode?: string | null;
			/** Expedited shipping option for an order line. EXPEDITED_STANDARD = 2-Day Air (US) / expedited (other regions); EXPEDITED_OVERNIGHT = Next Day Air. Availability depends on the shipping destination, SKU category and warehouse coverage (currently US destinations); unavailable combinations are… */
			expeditedShippingOption?:
				| 'EXPEDITED_STANDARD'
				| 'EXPEDITED_OVERNIGHT'
				| null;
			/** Physical condition for this line. Allowed values: NEW, USED. */
			preferredCondition?: 'NEW' | 'USED' | null;
			/** Order-item justification text. Omit to leave unchanged; explicit null is treated as unchanged. */
			justification?: string | null;
			/** Create/modify-time fulfillment intent (WAREHOUSE or DROPSHIP). Distinct from fulfill-time fulfillmentMethod on GET. Omit to leave unchanged / legacy. Honored when feature flag fbs-4375-one-off-fulfillment-source is on. For DROPSHIP the server resolves catalog pricing, warranty pricing, and… */
			intendedFulfillmentMethod?: 'WAREHOUSE' | 'DROPSHIP' | null;
			/** Existing order item id when updating that line's expedited shipping or preferred condition. */
			id: string;
			cancelled?: false | null;
	  };

/** Update payload for a single return order item (org-app Process Return flow). When `status` is NOT_RETURNED, send `notReturnedDisposition`: DEPLOYED (keep inventory deployed, no deploy fields) or ARCHIVE (requires `deployReason`; non-blank `deployReasonDetails` when deployReason is OTHER). When… */
export type FirstbasePublicAPIPatchReturnOrderItemInput = {
	/** Return order item ID. */
	id: string;
	/** New status for the item. */
	status: 'RETURNED' | 'NOT_RETURNED';
	/** When status is NOT_RETURNED: DEPLOYED = keep deployed (omit deployReason); ARCHIVE = archive inventory (deployReason required). Omit when status is RETURNED. */
	notReturnedDisposition?: 'DEPLOYED' | 'ARCHIVE';
	/** Required when notReturnedDisposition is ARCHIVE. Omit when DEPLOYED. */
	deployReason?:
		| 'ASSIGNED_TO_ADMIN'
		| 'AWAITING_INFORMATION'
		| 'BOUGHT_OUT'
		| 'CANCELLED_BY_FIRSTBASE'
		| 'CANCELLED_BY_VENDOR'
		| 'CHURNED_CUSTOMER'
		| 'DATA_ERROR'
		| 'DATA_HOLD'
		| 'DECOMMISSIONED_BY_EMPLOYER'
		| 'DECOMMISSIONED_BY_FIRSTBASE'
		| 'END_OF_USEFUL_LIFE_DESTROYED'
		| 'END_OF_USEFUL_LIFE_DONATED'
		| 'PENDING_FULFILLMENT'
		| 'GIFTED_BY_EMPLOYER'
		| 'GIFTED_BY_FIRSTBASE'
		| 'IN_TRANSIT'
		| 'LOCKED_APPLE_ACTIVATION'
		| 'LOCKED_FMD_REPORTED_LOST_STOLEN'
		| 'LOCKED_MDM'
		| 'LOCKED_PIN'
		| 'LOST_BY_FIRSTBASE'
		| 'LOST_IN_TRANSIT'
		| 'LOST_BY_WORKER'
		| 'MARKED_FOR_DESTRUCTION'
		| 'NA'
		| 'NEVER_RECEIVED_BY_WORKER'
		| 'NEVER_RETURNED_BY_WORKER'
		| 'OTHER'
		| 'OUT_FOR_DESTRUCTION'
		| 'OUT_FOR_REPAIR'
		| 'PENDING_BUY_OUT'
		| 'RECYCLING_REQUESTED'
		| 'REQUIRES_CLEANING'
		| 'REQUIRES_REPAIR'
		| 'RETURN_IN_PROGRESS'
		| 'SENT_TO_OFFICE'
		| 'STOLEN'
		| 'UNRESPONSIVE_WORKER'
		| 'UNSUPPORTED_REGION'
		| 'PERSONAL_DEVICE';
	/** When deployReason is OTHER, required non-blank text. Maximum length: 45 characters. */
	deployReasonDetails?: string;
};

/** Used-equipment preference entry. Shared by the V1 create/patch bodies and the V2 create/patch bodies. */
export type FirstbasePublicAPIPatchUsedEquipmentPrefRequestInput = {
	/** Category code identifying which preference to set (e.g. LAPTOP) */
	category_code: string;
	/** Used-equipment preference value */
	preference: 'NEW_FIRST' | 'NEW_ONLY' | 'USED_FIRST' | 'USED_ONLY';
	/** When true, people on this package only see products in stock for their warehouse region. On create, omitted defaults to false; on PATCH, omitted leaves the stored value unchanged. */
	in_stock_only?: boolean;
};

/** A SKU (product variant) to include in an order, with optional shipping, condition, and create-time fulfillment intent. Clients send sku id + optional intendedFulfillmentMethod only — do not send pricingId, warrantyPricingId, or discountedPrice. When intendedFulfillmentMethod is DROPSHIP and… */
export type FirstbasePublicAPISkuInformationInput = {
	/** ID of the SKU to order */
	id: string;
	/** Expedited shipping option for an order line. EXPEDITED_STANDARD = 2-Day Air (US) / expedited (other regions); EXPEDITED_OVERNIGHT = Next Day Air. Availability depends on the shipping destination, SKU category and warehouse coverage (currently US destinations); unavailable combinations are… */
	expeditedShippingOption?: 'EXPEDITED_STANDARD' | 'EXPEDITED_OVERNIGHT' | null;
	/** Preferred item condition: NEW (new-only) or USED (used preferred). Omit to default to NEW-only preference */
	preferredCondition?: 'NEW' | 'USED';
	/** Create-time fulfillment intent for this line (WAREHOUSE or DROPSHIP). Distinct from fulfill-time fulfillmentMethod on GET responses. Honored when feature flag fbs-4375-one-off-fulfillment-source is on; ignored when the flag is off. Omit/null = legacy create. For DROPSHIP the server resolves… */
	intendedFulfillmentMethod?: 'WAREHOUSE' | 'DROPSHIP' | null;
};

/** Shipping address for an order modification request */
export type FirstbasePublicAPIUpdateShippingAddressInput = {
	/** The primary line of the address (e.g., house number and street name) */
	addressLine1?: string | null;
	/** Additional address information (e.g., apartment or suite number) */
	addressLine2?: string | null;
	/** The state, province, or region within the country */
	administrativeArea?: string | null;
	/** A two-letter ISO 3166-1 alpha-2 code representing the country */
	countryCode: string;
	/** A smaller subdivision within the locality, often used for neighborhoods or districts */
	dependentLocality?: string | null;
	/** The city or town within the administrative area */
	locality?: string | null;
	/** The ZIP code or equivalent postal code */
	postalCode?: string | null;
	/** A code used for routing or sorting mail, often specific to postal systems. */
	sortingCode?: string | null;
	/** A contact phone number, including the international dialing code */
	phoneNumber?: string | null;
};

/** Details of the replacement order (new equipment to ship) */
export type FirstbaseReplacementOrderRequestInput = {
	/** SKUs to order as replacements. At least one of `skus` or `productGroupIds` must be non-empty. */
	skus?: Array<FirstbasePublicAPISkuInformationInput>;
	/** Product-group bundle UUIDs to order as replacements. Each expands to SKU lines with the same fulfillability rules as the admin UI. At least one of `skus` or `productGroupIds` must be non-empty. Repeating an id orders another instance of that bundle. Requires the product-groups-bundles feature… */
	productGroupIds?: Array<string>;
	/** Shipping address for the replacement order. Required when requestAddressConfirmation is false (the default). May be omitted when requestAddressConfirmation is true, in which case the person is prompted to confirm their address before the replacement ships. */
	shippingAddress?: FirstbaseCreateAddressRequestInput;
};

/** A line item within a shipment package, identifying a SKU and how many units are included */
export type FirstbaseShipmentItemRequestInput = {
	/** ID of the SKU (product variant) being shipped */
	sku_id: string;
	/** Number of units of this SKU included in the shipment (minimum: 1) */
	quantity: number;
	/** Region ID to associate with this inventory when it arrives; defaults to the organization's default region when omitted */
	region_id?: string;
	/** Free-text description for generic (non-catalogued) SKUs; required when the SKU does not have a product title in the catalog */
	description?: string;
};

/** A single shipment package within a shipment notice — one box or consignment with its own tracking code */
export type FirstbaseShipmentRequestInput = {
	/** Name of the shipping carrier handling this package (e.g. UPS, FedEx, DHL) */
	shipping_carrier?: string;
	/** Carrier tracking number for this package */
	tracking_code?: string;
	/** Items (SKUs) included in this shipment package */
	items: Array<FirstbaseShipmentItemRequestInput>;
};

export type FirstbaseUpdateAddressInput = {
	countryCode?: string;
	addressLine1?: string;
	addressLine2?: string;
	administrativeArea?: string;
	dependentLocality?: string;
	locality?: string;
	postalCode?: string;
	sortingCode?: string;
	phoneNumber?: string;
	integrations?: FirstbaseUpdateAddressIntegrationsInput;
	validate?: boolean;
};

export type FirstbaseUpdateAddressIntegrationsInput = {
	provider?:
		| 'MERGE'
		| 'WEBHOOK'
		| 'JUMPCLOUD'
		| 'JAMF'
		| 'KANDJI'
		| 'INTUNE'
		| 'SAILPOINT';
	integrationAddressId?: string;
	mergeTenant?: 'US' | 'EU';
};

export type FirstbaseAddress = {
	/** The country name component. The value MUST be in ISO 3166-1 "alpha-2" code format. */
	country?: string | null;
	/** The city or locality component. */
	locality?: string | null;
	/** The zip code or postal code component. */
	postalCode?: string | null;
	/** The state or region component. */
	region?: string | null;
	/** The full street address component, which may include house number, street name, P.O. box, and multi-line extended street address information. This attribute MAY contain newlines. Only the first 2 lines will be used. */
	streetAddress?: string | null;
	/** When true, the address will be the user's mailing address. */
	primary?: boolean | null;
	/** SCIM address classification such as home, work, or other. */
	type?: string | null;
};

export type FirstbaseAddressInfo = {
	/** Street address line 1 */
	addressLine1?: string | null;
	/** Street address line 2 */
	addressLine2?: string | null;
	/** State, province, or county */
	administrativeArea?: string | null;
	/** ISO 3166-1 alpha-2 country code */
	countryCode?: string | null;
	/** City or locality */
	locality?: string | null;
	/** Postal code or ZIP code */
	postalCode?: string | null;
};

/** Office address */
export type FirstbaseAddressResponse = {
	/** Street address line 1 */
	street1?: string | null;
	/** Street address line 2 */
	street2?: string | null;
	/** City */
	city?: string | null;
	/** State or province */
	province?: string | null;
	/** Postal / ZIP code */
	postalCode?: string | null;
	/** ISO 3166-1 alpha-2 country code */
	countryCode?: string | null;
	/** Contact phone number for the office */
	phoneNumber?: string | null;
};

/** Apple Business Manager assignment status for a serialized Apple inventory item */
export type FirstbaseAppleBusiness = {
	/** Whether the device is assigned in Apple Business Manager */
	assignmentStatus?: string | null;
	/** UTC timestamp of the last successful ABM sync for this device; null when never synced */
	lastSyncTimestamp?: string | null;
	/** UTC timestamp of the next scheduled ABM full sync */
	nextSyncTimestamp?: string | null;
};

/** Apple Business Manager assignment status */
export type FirstbaseAssetAppleBusiness = {
	/** Whether the device is assigned in Apple Business Manager */
	assignment_status?: string | null;
	/** UTC timestamp of the last successful ABM sync; null when never synced */
	last_sync_timestamp?: string | null;
	/** UTC timestamp of the next scheduled ABM full sync */
	next_sync_timestamp?: string | null;
};

/** Newly created inventory asset item response */
export type FirstbaseAssetResponse = {
	/** Unique identifier for the created inventory item */
	id?: string | null;
	/** ID of the SKU (product variant) this item is associated with; null for custom/generic assets */
	sku_id?: string | null;
	/** Brand code of the SKU vendor; null when the asset has no associated SKU vendor */
	brand_code?: string | null;
	/** Hardware serial number of the device; null when not provided at creation */
	serial_number?: string | null;
	/** Physical condition of the item at creation time (NEW or USED) */
	condition?: string | null;
	/** Current lifecycle state of the item after creation (typically DEPLOYED when assigned to a person, AVAILABLE when assigned to an office) */
	deploy_status?: string | null;
	/** Free-text product description; populated for custom/generic SKUs when sku_id is null */
	description?: string | null;
	/** Date when this item is scheduled for renewal or replacement */
	renewal_date?: string | null;
	/** ID of the person this item is assigned to; null when assigned to an office */
	person_id?: string | null;
	/** ID of the office this item is assigned to; null when assigned to a person */
	office_id?: string | null;
	/** Timestamp (UTC) when this inventory item was created */
	created_at?: string | null;
	/** Apple Business Manager assignment for serialized Apple assets. Omitted for non-Apple or non-serialized items. */
	apple_business?: FirstbaseAssetAppleBusiness | null;
};

/** A package assigned to the new joiner. */
export type FirstbaseAssignedPackage = {
	/** Package ID */
	id?: string | null;
	/** Package name */
	name?: string | null;
};

export type FirstbaseAvailabilityDTO = {
	/** The condition of the item */
	condition?: string | null;
	/** The number of available items in this condition */
	count?: number | null;
};

/** Product group bundle and its members */
export type FirstbaseBundle = {
	/** Bundle UUID */
	id?: string | null;
	type?: string | null;
	/** Human-friendly identifier (GRP-*) */
	friendlyId?: string | null;
	/** Display name */
	name?: string | null;
	/** Optional short description; null when unset */
	description?: string | null;
	/** Cover image SKU id (a current member); null when unset (default icon) */
	coverSkuId?: string | null;
	/** Catalog category code this bundle sits under in a package */
	primaryCategoryCode?: string | null;
	region?: FirstbaseBundleRegion | null;
	status?: string | null;
	components?: Array<FirstbaseBundleComponent> | null;
	/** Distinct packages currently including this bundle. Archiving detaches the bundle from all of them, so this is the number of packages that will lose it. */
	referencedPackageCount?: number | null;
	createdBy?: FirstbaseBundlePerson | null;
	updatedBy?: FirstbaseBundlePerson | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

/** Member line of a bundle */
export type FirstbaseBundleComponent = {
	/** Component UUID */
	id?: string | null;
	sku?: FirstbaseBundleSku | null;
	/** Quantity of this SKU in the bundle */
	quantity?: number | null;
	/** When true, an unfulfillable line blocks the whole bundle */
	required?: boolean | null;
	fulfillmentMode?: string | null;
	warehouseCondition?: string | null;
	/** Sort order of this member within the bundle */
	sortOrder?: number | null;
};

/** What a bundle member would order */
export type FirstbaseBundleComponentResolve = {
	/** Component UUID */
	componentId?: string | null;
	/** SKU UUID */
	skuId?: string | null;
	quantity?: number | null;
	required?: boolean | null;
	fulfillmentMode?: string | null;
	warehouseCondition?: string | null;
	sortOrder?: number | null;
	status?: string | null;
	source?: string | null;
	warehouseQuantity?: number | null;
	procurementQuantity?: number | null;
	unfulfillableReason?: string | null;
	previewCopy?: string | null;
};

/** Person who created or last updated the bundle */
export type FirstbaseBundlePerson = {
	/** Person UUID */
	id?: string | null;
	/** Given name */
	forename?: string | null;
	/** Family name */
	surname?: string | null;
};

/** Region a bundle is scoped to */
export type FirstbaseBundleRegion = {
	/** Region UUID */
	id?: string | null;
	/** Human-readable region name */
	name?: string | null;
	/** Short region code */
	code?: string | null;
};

/** Order-time fulfillability of a bundle for a person */
export type FirstbaseBundleResolve = {
	/** Bundle UUID */
	productGroupId?: string | null;
	/** Region used for fulfillability */
	regionId?: string | null;
	status?: string | null;
	previewCopy?: string | null;
	components?: Array<FirstbaseBundleComponentResolve> | null;
};

/** Catalog SKU referenced by a bundle member */
export type FirstbaseBundleSku = {
	/** SKU UUID */
	id?: string | null;
	/** Manufacturer part number (MPN) */
	mpn?: string | null;
	/** Product title */
	productTitle?: string | null;
	/** Product category code */
	categoryCode?: string | null;
};

export type FirstbaseCarrierTypeDto = {
	/** The carrier code to use with shipment tracking requests */
	carrier?: string | null;
	/** Carrier display name */
	displayName?: string | null;
};

/** Office to which the order is delivered */
export type FirstbaseDeliverToOfficeInfo = {
	/** Office ID */
	id?: string | null;
	/** Office name */
	name?: string | null;
	/** Office address */
	address?: FirstbaseAddressInfo | null;
};

/** Person to whom the order is delivered */
export type FirstbaseDeliverToPersonInfo = {
	/** Person ID */
	id?: string | null;
	/** First name */
	firstName?: string | null;
	/** Last name */
	lastName?: string | null;
	/** Email address */
	email?: string | null;
};

export type FirstbaseEmail = {
	/** Email address. The primary email must match `userName`. */
	value?: string | null;
	/** When true, this is the user's primary email address. */
	primary?: boolean | null;
};

/** Firstbase SCIM user extension attributes. */
export type FirstbaseFirstbaseUser = {
	/** UUID of the equipment package to assign. If automatic ordering is enabled on the package, Firstbase may create equipment orders when the person is provisioned. */
	packageId?: string | null;
	/** Person start date (ISO-8601 date, YYYY-MM-DD). Used for new-joiner scheduling and related onboarding workflows. */
	startDate?: string | null;
	/** Person Last Day (ISO-8601 date, YYYY-MM-DD), recorded when the person is offboarded. Omitted when not set. */
	endDate?: string | null;
	/** Lifecycle status for the person (for example ACTIVE, INVITED, OFFBOARDING). */
	status?: string | null;
	/** When true, creates the person without App User access / Okta login provisioning (ordering and inventory only). When false (default), activates the person as an App User. */
	skipUserActivation?: boolean | null;
	/** Brazilian CPF tax identifier when required for shipping or compliance in supported regions. Digits only; omit when not applicable. */
	cpfNumber?: string | null;
	/** Platform access level. BASIC is a standard employee, ADMIN is a full org admin, ADMIN_READ_ONLY is a read-only org admin. Omitted when the person has no access level. */
	accessLevel?: string | null;
	/** Which email addresses receive notifications for the user. IDENTITY = personal email only, COMPANY = corporate email only, BOTH = both (default when omitted on create). */
	notificationType?: string | null;
};

/** Package details returned by get/list package endpoints */
export type FirstbaseGetPackageResponse = {
	/** Unique identifier of the package */
	id?: string | null;
	/** Display name of the package */
	name?: string | null;
	/** When true, assigning this package can trigger automatic equipment ordering */
	automaticOrder?: boolean | null;
	/** When true, orders from this package require admin approval */
	approvalRequired?: boolean | null;
	/** When true, requesters must provide a justification when ordering */
	requireJustification?: boolean | null;
	/** URL-safe unique identifier for the package */
	slug?: string | null;
	/** Whether the package is active */
	active?: boolean | null;
	/** SKU UUIDs included in this package */
	skuIds?: Array<string> | null;
	/** People currently assigned to this package */
	assignedTo?: FirstbasePackageAssignedToResponse | null;
	/** Instructions for the package (called notes in the API). */
	notes?: Array<FirstbasePackageNoteResponse> | null;
	/** Where package equipment should be delivered */
	deliverySetting?: string | null;
	/** Default office UUID used when the delivery setting targets an office */
	defaultOfficeId?: string | null;
	/** Regions stored on this package. Persisted in `package_region` rows and maintained when the package's SKU lines change — not derived at read time. */
	regions?: Array<FirstbasePackageRegionResponse> | null;
	/** Category SKU lines with per-SKU region scoping */
	skuLines?: Array<FirstbasePackageSkuLineResponse> | null;
	/** Category quantity rules for the package */
	rules?: Array<FirstbasePackageRuleResponse> | null;
	/** Bundle references attached to this package */
	bundleLines?: Array<FirstbasePackageBundleLineResponse> | null;
	/** Used-equipment preferences per category */
	usedEquipmentPreferences?: Array<FirstbaseUsedEquipmentPrefResponse> | null;
};

/** An ITAD (IT Asset Disposition) request */
export type FirstbaseITADRequest = {
	/** Unique request ID */
	id?: string | null;
	/** Current request status */
	status?: string | null;
	/** Timestamp when the request was created */
	createdAt?: string | null;
	/** Timestamp when the request was completed */
	completedAt?: string | null;
	/** Timestamp when the request was cancelled */
	cancelledAt?: string | null;
	/** Total estimated resale value of all items */
	totalEstimatedResaleValue?: number | null;
	/** Total actual resale value of all items */
	totalResaleValue?: number | null;
	/** How the request was submitted */
	submittedVia?: string | null;
	/** Actor who created the request */
	createdByActor?: string | null;
	/** ID of the warehouse */
	warehouseId?: string | null;
	/** Name of the warehouse */
	warehouseName?: string | null;
	/** ID of the organization */
	organizationId?: string | null;
	/** Name of the organization */
	organizationName?: string | null;
	/** ID of the person who created the request */
	createdById?: string | null;
	/** Name of the person who created the request */
	createdByName?: string | null;
	/** Lot Certificate of Destruction document ID */
	lotCodDocumentId?: string | null;
	/** Timestamp when the lot CoD was uploaded */
	lotCodUploadedAt?: string | null;
	/** Settlement report document ID */
	settlementReportDocumentId?: string | null;
	/** Timestamp when the settlement report was generated */
	settlementReportGeneratedAt?: string | null;
	/** Parent ITAD request ID for multi-warehouse bulk submissions */
	parentItadRequestId?: string | null;
	/** Items in this request (included in detail responses only) */
	items?: Array<FirstbaseITADRequestItem> | null;
};

/** An item within an ITAD request */
export type FirstbaseITADRequestItem = {
	/** Unique item ID */
	id?: string | null;
	/** ID of the inventory asset */
	inventoryId?: string | null;
	/** Serial number of the asset */
	serialNumber?: string | null;
	/** Product title of the SKU */
	skuTitle?: string | null;
	/** Category code of the SKU */
	categoryCode?: string | null;
	/** Estimated resale value */
	estimatedResaleValue?: number | null;
	/** Actual resale value */
	resaleValue?: number | null;
	/** Estimated max credit value at time of request */
	estimatedMaxCreditValueAtRequest?: number | null;
	/** RMS enrollment status */
	rmsStatus?: string | null;
	/** Item status */
	status?: string | null;
	/** Settled amount after disposition */
	settledAmount?: number | null;
	/** Gross sale amount */
	grossSaleAmount?: number | null;
	/** Currency code for monetary values */
	currencyCode?: string | null;
	/** Timestamp when the item was cancelled */
	cancelledAt?: string | null;
};

/** Inbound label retrieval: a pre-paid shipping label is sent to the employee to pack and ship the equipment */
export type FirstbaseInboundRetrievalInfo = FirstbaseRetrievalMethodInfo & {
	/** Unique identifier for this retrieval method record */
	id?: string | null;
	/** Current status of the inbound label retrieval process */
	status?: string | null;
	/** Tracking code for the inbound return shipment */
	inboundTrackingCode?: string | null;
	/** URL to track the inbound return shipment */
	inboundTrackingLink?: string | null;
	/** Timestamp when this retrieval record was last updated */
	updatedAt?: string | null;
};

/** A single inventory item (piece of equipment) belonging to the organization */
export type FirstbaseInventory = {
	/** Unique identifier for this inventory item */
	id?: string | null;
	/** The SKU (product variant) ID this inventory item is associated with */
	skuId?: string | null;
	/** Hardware serial number of the device; null for non-serialized items */
	serialNumber?: string | null;
	/** IMEI(s) for cellular devices. GSMA-allocated 14- or 15-digit numeric strings. Empty array when not applicable. */
	imei?: Array<string> | null;
	/** Current lifecycle state of the inventory item. DEPLOYED = assigned to a person; AVAILABLE = in a warehouse ready to ship; ARCHIVED = permanently decommissioned; UNAVAILABLE = in warehouse but not ready to ship; AWAITING_ARRIVAL = in transit to a warehouse. */
	deployStatus?: string | null;
	/** Reason code explaining why the item is in its current deployStatus. Required when transitioning to UNAVAILABLE or ARCHIVED; null when DEPLOYED or AVAILABLE. */
	deployReason?: string | null;
	/** Physical condition of the item (NEW or USED) */
	condition?: string | null;
	/** Category code of the SKU (e.g. COMPUTER, MONITOR, HEADSET) */
	categoryCode?: string | null;
	/** Human-readable category name for the SKU */
	categoryNameOfSku?: string | null;
	/** Display title of the SKU (product variant name) */
	skuTitle?: string | null;
	/** Vendor/brand code for the SKU */
	vendorCode?: string | null;
	/** Vendor-specific SKU or model identifier */
	vendorSku?: string | null;
	/** Timestamp when this inventory item was created in Firstbase */
	createdAt?: string | null;
	/** Timestamp when this inventory item was last updated */
	updatedAt?: string | null;
	/** Date when this item is scheduled for renewal or replacement */
	renewalDate?: string | null;
	/** Who or what last set the renewalDate (e.g. organization policy vs. manual override) */
	renewalDateUpdatedBy?: string | null;
	/** Date when billing began for this inventory item */
	billingStartDate?: string | null;
	/** Date when billing ended or is scheduled to end for this inventory item */
	billingEndDate?: string | null;
	/** Human-readable label indicating how this item was procured (e.g. via an inventory order ID) */
	procurementMethod?: string | null;
	/** Details of the return order associated with this inventory item, if a return has been initiated. */
	returnOrder?: FirstbaseInventoryReturnInfo | null;
	/** Information about the person this inventory item is currently assigned to, if applicable. */
	assignedTo?: FirstbaseInventoryAssignedToInfo | null;
	/** List of key-value tags attached to this inventory item for organization and filtering. */
	tags?: Array<FirstbaseInventoryTag> | null;
	/** Pricing details */
	pricing?: FirstbaseSimplifiedProductPriceDTO | null;
	/** Custom description for the inventory item */
	description?: string | null;
	/** NetSuite invoice ID for Firstbase-supplied inventory */
	netsuiteInvoiceId?: string | null;
	/** Date when the machine retention hold started (set at warehouse receive). Null when no hold is active. */
	holdStartDate?: string | null;
	/** Date when the machine retention hold expires (holdStartDate + holdPeriodDays). Null when no hold is active. */
	unlockDate?: string | null;
	/** Whether ITAD was requested for this item. Copied from the return order item at hold-stamp time. */
	itadRequested?: boolean | null;
	/** Apple Business Manager assignment for serialized Apple inventory. Omitted for non-Apple or non-serialized items. */
	appleBusiness?: FirstbaseAppleBusiness | null;
	/** Assigned country/region code (inventory region code, same as Client App Assigned country). Present, including JSON null when unset, only when the organization does not allow regional transfer. Omitted when regional transfer is allowed. */
	assignedCountryCode?: string | null;
	/** Windows hardware hash (Hash ID) captured for this device, used to enroll it into Windows Autopilot. Read-only. Omitted when not captured or not applicable (e.g. non-Windows devices). */
	hashId?: string | null;
};

/** Details about who or what the inventory item is currently assigned to */
export type FirstbaseInventoryAssignedToInfo = {
	/** ID of the person, office, or warehouse this item is assigned to */
	id?: string | null;
	/** Type of the assignee: PERSON, OFFICE, or WAREHOUSE */
	type?: string | null;
	/** Human-readable identifier for the assignee — email address for a person, name for an office or warehouse */
	label?: string | null;
	/** Timestamp when this item was assigned to the current assignee; null when the assignment date is unknown */
	assignedAt?: string | null;
};

/** Inventory level configuration with current stock details for a specific SKU, warehouse, and region */
export type FirstbaseInventoryLevelResponse = {
	/** Unique identifier for this inventory level configuration */
	id?: string | null;
	/** ID of the SKU whose stock level this configuration controls */
	skuId?: string | null;
	/** ID of the warehouse where this inventory level applies */
	warehouseId?: string | null;
	/** ID of the region scope for this inventory level; null means the organization's default region */
	regionId?: string | null;
	/** Minimum quantity threshold */
	minQuantity?: number | null;
	/** Maximum quantity threshold */
	maxQuantity?: number | null;
	/** Whether used inventory is included in stock calculations */
	includeUsed?: boolean | null;
	/** Whether inventory orders are automatically created when stock is low */
	autoCreate?: boolean | null;
	/** Whether this inventory level is active */
	active?: boolean | null;
	/** Optional customer PO number copied to restock orders created from this level */
	customerPoNumber?: string | null;
	/** Current stock details for this inventory level */
	stockDetails?: FirstbaseStockDetails | null;
	/** Inventory order id created by autoCreate; null when no restock was triggered. */
	createdInventoryOrderId?: string | null;
};

/** Inventory information for a shipment item */
export type FirstbaseInventoryOrderInventoryResponse = {
	/** Inventory ID */
	id?: string | null;
	/** Serial number */
	serialNumber?: string | null;
	/** Deploy status */
	deployStatus?: string | null;
	/** Warehouse name */
	warehouse?: FirstbaseWarehouseInfo | null;
};

/** Reference to inventory order item */
export type FirstbaseInventoryOrderItemReference = {
	/** Inventory order item ID */
	id?: string | null;
};

/** Inventory order item information */
export type FirstbaseInventoryOrderItemResponse = {
	/** Order item ID */
	id?: string | null;
	/** Order item status */
	status?: string | null;
	/** SKU ID */
	sku?: FirstbaseSkuReference | null;
	/** Pricing information. Null when the parent inventory order is Firstbase Managed (vendor pricing). */
	pricing?: FirstbasePricingInfo | null;
	/** Quantity */
	quantity?: number | null;
	/** Discounted price. Null when the parent inventory order is Firstbase Managed (vendor pricing). */
	discountedPrice?: number | null;
	/** Warranty item if this is a physical item with warranty */
	warranty?: FirstbaseInventoryOrderItemResponse | null;
	/** Item type */
	type?: string | null;
	/** Expected ship date */
	expectedShipDate?: string | null;
};

/** Inventory order information */
export type FirstbaseInventoryOrderResponse = {
	/** Order ID */
	id?: string | null;
	/** Human-readable friendly order ID (order number shown to customers). Null for orders created before this field was populated. */
	friendlyOrderId?: string | null;
	/** Order status */
	status?: string | null;
	/** Warehouse information */
	warehouse?: FirstbaseWarehouseReference | null;
	/** Customer PO number */
	customerPoNumber?: string | null;
	/** Order reason */
	reason?: string | null;
	/** Billing type */
	billingType?: string | null;
	/** Whether this order is Firstbase Managed (snapshotted at create from region FM config and firstbase supplied). When true, item and warranty pricing is omitted (vendor pricing). */
	firstbaseManaged?: boolean | null;
	/** Person who submitted the order */
	submittedBy?: FirstbasePersonReference | null;
	/** Inventory order items */
	inventoryOrderItems?: Array<FirstbaseInventoryOrderItemResponse> | null;
	/** Inventory order shipments */
	inventoryOrderShipments?: Array<FirstbaseInventoryOrderShipmentResponse> | null;
	/** UTC ISO-8601 timestamp when the inventory order was created. */
	createdAt?: string | null;
	/** UTC ISO-8601 timestamp when the inventory order was last updated. */
	updatedAt?: string | null;
	/** Date by which the inventory order is expected to ship (calendar date, no time component). */
	expectedShipDate?: string | null;
};

/** Shipment item information */
export type FirstbaseInventoryOrderShipmentItemResponse = {
	/** Shipment item ID */
	id?: string | null;
	/** Inventory order item ID */
	inventoryOrderItem?: FirstbaseInventoryOrderItemReference | null;
	/** Quantity */
	quantity?: number | null;
	/** Shipment item status */
	status?: string | null;
	/** Inventories associated with this shipment item */
	inventories?: Array<FirstbaseInventoryOrderInventoryResponse> | null;
};

/** Shipment information for an inventory order */
export type FirstbaseInventoryOrderShipmentResponse = {
	/** Shipment ID */
	id?: string | null;
	/** Shipment status */
	status?: string | null;
	/** Shipping carrier */
	shippingCarrier?: string | null;
	/** Tracking code */
	trackingCode?: string | null;
	/** Tracking URL */
	trackingUrl?: string | null;
	/** Tracking status */
	trackingStatus?: string | null;
	/** Tracking shipment ID */
	trackingShipmentId?: string | null;
	/** Estimated delivery date */
	estimatedDeliveryDate?: string | null;
	/** Estimated delivery start date from tracking provider */
	etaStart?: string | null;
	/** Estimated delivery end date from tracking provider */
	etaEnd?: string | null;
	/** Shipment items */
	inventoryOrderShipmentItems?: Array<FirstbaseInventoryOrderShipmentItemResponse> | null;
};

/** Return order information associated with this inventory item; null when the item has no active return order */
export type FirstbaseInventoryReturnInfo = {
	/** Return order ID */
	id?: string | null;
	/** Overall status of the return order */
	status?: string | null;
	/** Timestamp when the return order was created */
	createdAt?: string | null;
	/** ID of the individual return order item for this inventory piece */
	returnOrderItemId?: string | null;
	/** Status of this specific item within the return order */
	returnOrderItemStatus?: string | null;
	/** How the item is being retrieved (e.g. return kit, prepaid label, or in-person drop-off) */
	retrievalMethod?:
		| (
				| FirstbaseInboundRetrievalInfo
				| FirstbasePhysicalRetrievalInfo
				| FirstbaseReturnKitRetrievalInfo
		  )
		| null;
};

/** A label tag associated with an inventory item, used for grouping and filtering */
export type FirstbaseInventoryTag = {
	/** Unique identifier for this tag */
	id?: string | null;
	/** Display label for the tag */
	label?: string | null;
};

export type FirstbaseName = {
	/** Family name / last name of the person. */
	familyName?: string | null;
	/** Given name / first name of the person. */
	givenName?: string | null;
};

export type FirstbaseOfficeRef = {
	/** Office ID */
	id?: string | null;
	/** Office name */
	name?: string | null;
};

/** An office location belonging to the organization */
export type FirstbaseOfficeResponse = {
	/** Unique identifier for this office */
	id?: string | null;
	/** Display name of the office */
	name?: string | null;
	/** Name of the contact person at this office, used for shipping and logistics */
	contactName?: string | null;
	/** Physical address of this office, used for equipment deliveries and returns */
	address?: FirstbaseAddressResponse | null;
	/** Whether this office is currently active. Inactive offices cannot receive new orders or returns */
	active?: boolean | null;
};

/** Reference to the most recent equipment order for this new joiner. Null when the new joiner has not been ordered for yet. Fetch GET /api/orders/{id} for full order details. */
export type FirstbaseOrderRef = {
	/** Order ID */
	id?: string | null;
	/** Order status */
	status?: string | null;
	/** Calendar date the order was created (organization-local date, same basis as internal order lists). */
	createdAt?: string | null;
};

/** An equipment package (onboarding bundle) that can be assigned to a person */
export type FirstbasePackage = {
	/** Unique identifier for this package */
	id?: string | null;
	/** Display name of the package */
	name?: string | null;
	/** URL-safe unique identifier; use it to fetch this package's detail */
	slug?: string | null;
	/** When true, an equipment order is placed automatically when a person with this package is onboarded */
	automaticOrder?: boolean | null;
	/** When true, orders from this package require manager approval before being processed */
	approvalRequired?: boolean | null;
	/** When true, order items in this package require a justification */
	requireJustification?: boolean | null;
	/** Whether this package is currently active. Inactive packages cannot be used for new assignments */
	active?: boolean | null;
	/** List of SKU IDs included in this package; null when no SKUs are configured */
	skuIds?: Array<string> | null;
	/** People and groups currently assigned to this package */
	assignedTo?: FirstbasePackageAssignedToInformation | null;
};

export type FirstbasePackageAssignedToInformation = {
	/** List of people assigned to this package. Each entry contains identifying information for a person linked to this package assignment. */
	people?: Array<string> | null;
};

/** People assigned to a package */
export type FirstbasePackageAssignedToResponse = {
	/** Person UUIDs assigned to this package */
	people?: Array<string> | null;
};

/** People assigned to a package */
export type FirstbasePackageAssignedToV2Response = {
	/** Person UUIDs assigned to this package */
	people?: Array<string> | null;
	/** Count of people assigned to this package */
	peopleCount?: number | null;
};

/** Bundle reference line on a package */
export type FirstbasePackageBundleLineResponse = {
	/** Product group UUID */
	productGroupId?: string | null;
	/** Human-friendly product group identifier (GRP-*) */
	friendlyId?: string | null;
	/** Display name of the bundle */
	name?: string | null;
	/** Sort order of this bundle within the package */
	sortOrder?: number | null;
};

/** Bundle reference line on a package */
export type FirstbasePackageBundleLineV2Response = {
	/** Product group UUID */
	productGroupId?: string | null;
	/** Human-friendly product group identifier (GRP-*) */
	friendlyId?: string | null;
	/** Display name of the bundle */
	name?: string | null;
	/** Sort order of this bundle within the package */
	sortOrder?: number | null;
};

/** Category quantity rule under `rules.categories` (V2 camelCase) */
export type FirstbasePackageCategoryRuleV2Response = {
	/** Unique identifier of the rule */
	id?: string | null;
	/** Product category code this rule applies to */
	categoryCode?: string | null;
	/** Number of items allowed or required for this category */
	quantity?: number | null;
	/** When true, this category rule is optional */
	optional?: boolean | null;
	/** Product UUIDs allowed by this rule; null/empty means no product restriction */
	allowedProductIds?: Array<string> | null;
};

/** Package note details */
export type FirstbasePackageNoteResponse = {
	/** Package note unique identifier */
	id?: string | null;
	/** Note text */
	note?: string | null;
	/** Whether the note is active */
	active?: boolean | null;
};

/** Package-level rule settings under `rules.package` on V2 detail responses */
export type FirstbasePackagePackageRulesV2Response = {
	/** When true, assigning this package can trigger automatic equipment ordering */
	automaticOrder?: boolean | null;
	/** When true, orders from this package require admin approval */
	approvalRequired?: boolean | null;
	/** When true, requesters must provide a justification when ordering */
	requireJustification?: boolean | null;
	/** Where package equipment should be delivered */
	deliverySetting?: string | null;
	/** Default office UUID when delivery targets an office */
	defaultOfficeId?: string | null;
};

/** Region summary stored on a package */
export type FirstbasePackageRegionResponse = {
	/** Unique identifier of the region */
	id?: string | null;
	/** Human-readable name of the region */
	name?: string | null;
	/** Short code identifying the region */
	code?: string | null;
};

/** Region summary stored on a package */
export type FirstbasePackageRegionV2Response = {
	/** Unique identifier of the region */
	id?: string | null;
	/** Human-readable name of the region */
	name?: string | null;
	/** Short code identifying the region */
	code?: string | null;
};

/** A rule within a package */
export type FirstbasePackageRuleResponse = {
	/** Unique identifier of the rule */
	id?: string | null;
	/** Product category code this rule applies to */
	category_code?: string | null;
	/** Number of items allowed or required for this category */
	quantity?: number | null;
	/** When true, this category rule is optional */
	optional?: boolean | null;
	/** Product UUIDs allowed by this rule; empty means no product restriction */
	allowed_product_ids?: Array<string> | null;
};

/** Nested package + category rules returned on V2 detail. JSON key `package` is a reserved keyword in Kotlin but serializes as "package". */
export type FirstbasePackageRulesV2Response = {
	/** Package-level order, approval, justification, and delivery settings */
	package?: FirstbasePackagePackageRulesV2Response | null;
	/** Per-category quantity / optional rules. Empty list when the package has no category rules. Field names are camelCase (`categoryCode`), not snake_case. */
	categories?: Array<FirstbasePackageCategoryRuleV2Response> | null;
};

/** SKU line with region scoping for a package */
export type FirstbasePackageSkuLineResponse = {
	/** SKU UUID */
	skuId?: string | null;
	/** Vendor code for the SKU; null when the SKU has no vendor */
	vendorCode?: string | null;
	/** Vendor SKU identifier */
	vendorSku?: string | null;
	/** Regions selected for this SKU line */
	regions?: Array<FirstbasePackageRegionResponse> | null;
};

/** SKU line with region scoping for a package */
export type FirstbasePackageSkuLineV2Response = {
	/** SKU UUID */
	skuId?: string | null;
	/** Vendor code for the SKU; null when the SKU has no vendor */
	vendorCode?: string | null;
	/** Vendor SKU identifier */
	vendorSku?: string | null;
	/** Regions selected for this SKU line */
	regions?: Array<FirstbasePackageRegionV2Response> | null;
};

/** Full package returned by V2 get / create / patch. Package settings and category rules are nested under `rules` (not top-level). Shape: `rules.package` (automaticOrder, approvalRequired, requireJustification, deliverySetting, defaultOfficeId) and `rules.categories` (categoryCode, quantity,… */
export type FirstbasePackageV2DetailResponse = {
	/** Unique identifier of the package */
	id?: string | null;
	/** Human-friendly package identifier (PKG-*) */
	friendlyId?: string | null;
	/** URL-safe unique identifier for the package */
	slug?: string | null;
	/** Display name of the package */
	name?: string | null;
	/** Whether the package is active */
	active?: boolean | null;
	/** When true, the package is intended for IT closet / office stock */
	itCloset?: boolean | null;
	/** Stored regions for this package (from package_region) */
	regions?: Array<FirstbasePackageRegionV2Response> | null;
	/** Category SKU lines with per-SKU region scoping */
	skuLines?: Array<FirstbasePackageSkuLineV2Response> | null;
	/** Bundle references attached to this package */
	bundleLines?: Array<FirstbasePackageBundleLineV2Response> | null;
	/** Nested rules object. Always present on detail. `package` holds order/approval/justification/delivery settings; `categories` holds per-category quantity rules (empty list when none). */
	rules?: FirstbasePackageRulesV2Response | null;
	/** Used-equipment preferences per category */
	usedEquipmentPreferences?: Array<FirstbaseUsedEquipmentPrefResponse> | null;
	/** Optional employee-facing instructions shown at order time (max 2000 characters). Null on the detail response when the package has none. */
	instructions?: string | null;
	/** People assigned to this package */
	assignedTo?: FirstbasePackageAssignedToV2Response | null;
	/** Timestamp when the package was created */
	createdAt?: string | null;
	/** Timestamp when the package was last updated */
	updatedAt?: string | null;
};

/** Package summary for the V2 list endpoint. Package settings (`automaticOrder`, `approvalRequired`, `requireJustification`) remain flat on list for filter/display convenience. Full nested `rules` appear only on detail / write. */
export type FirstbasePackageV2SummaryResponse = {
	/** Unique identifier of the package */
	id?: string | null;
	/** Human-friendly package identifier (PKG-*) */
	friendlyId?: string | null;
	/** URL-safe unique identifier for the package */
	slug?: string | null;
	/** Display name of the package */
	name?: string | null;
	/** Whether the package is active */
	active?: boolean | null;
	/** When true, assigning this package can trigger automatic equipment ordering */
	automaticOrder?: boolean | null;
	/** When true, orders from this package require admin approval */
	approvalRequired?: boolean | null;
	/** When true, requesters must provide a justification when ordering */
	requireJustification?: boolean | null;
	/** Stored regions for this package (from package_region) */
	regions?: Array<FirstbasePackageRegionV2Response> | null;
	/** People assigned to this package */
	assignedTo?: FirstbasePackageAssignedToV2Response | null;
};

/** Standard paginated response wrapper used by all list endpoints. Use `pageNumber` and `size` to paginate; stop when `pageNumber >= totalPages`. */
export type FirstbasePageDTO = {
	/** Maximum number of items per page as requested */
	size?: number | null;
	/** Total number of items matching the query across all pages */
	totalElements?: number | null;
	/** Total number of pages based on totalElements / size */
	totalPages?: number | null;
	/** Current page number, 1-based (first page = 1) */
	pageNumber?: number | null;
	/** Items in the current page; may be fewer than `size` on the last page */
	data?: Array<FirstbaseJsonValue> | null;
};

export type FirstbasePaginatedShipmentDetailsDto = {
	size?: number | null;
	totalElements?: number | null;
	totalPages?: number | null;
	pageNumber?: number | null;
	data?: Array<FirstbaseShipmentOrderItemDto> | null;
};

/** A person (employee) record in Firstbase */
export type FirstbasePerson = {
	/** Unique identifier for this person */
	id?: string | null;
	/** Role of this person within the organization (BASIC = standard employee, ADMIN = org admin) */
	role?: string | null;
	/** First name of the person */
	firstName?: string | null;
	/** Last name of the person */
	lastName?: string | null;
	/** Identity email address, used for platform login and notifications */
	identityEmail?: string | null;
	/** Primary email address, used for platform login and notifications */
	email?: string | null;
	/** Secondary email address; null when not provided */
	secondaryEmail?: string | null;
	/** Phone number from the person's home address; null when not provided */
	phoneNumber?: string | null;
	/** Employment start date, used to trigger onboarding timelines */
	startDate?: string | null;
	/** Home address of the person, used for equipment deliveries */
	homeAddress?: FirstbaseAddressInfo | null;
	/** Equipment package currently assigned to this person; null when no package is assigned */
	package?: FirstbasePackage | null;
	/** Current lifecycle status of the person in Firstbase (e.g. INVITED, ACTIVE, OFFBOARDING) */
	status?: string | null;
	/** Brazilian CPF tax number; null for non-Brazilian employees */
	cpfNumber?: string | null;
	/** Platform access level. BASIC is a standard employee, ADMIN is a full org admin, ADMIN_READ_ONLY is a read-only org admin. Omitted when the person has no access level. */
	accessLevel?: string | null;
	/** Last working day recorded at offboarding (platform "Last Day"), ISO 8601 date. Omitted when the person has no Last Day. */
	lastDay?: string | null;
};

/** Person fields tailored to the new-joiner dashboard view. See GET /api/people/{id} for the canonical, richer Person representation. */
export type FirstbasePersonInfo = {
	/** Person ID */
	id?: string | null;
	/** First name */
	firstName?: string | null;
	/** Last name */
	lastName?: string | null;
	/** Primary email */
	email?: string | null;
	/** Start date with the organization */
	startDate?: string | null;
	/** ISO 3166-1 alpha-2 country code (from the person's address) */
	countryCode?: string | null;
	/** Person lifecycle status */
	status?: string | null;
};

/** Reference to person */
export type FirstbasePersonReference = {
	/** Person ID */
	id?: string | null;
	/** Person's given/first name. */
	forename?: string | null;
	/** Person's surname/last name. */
	surname?: string | null;
};

export type FirstbasePhoneNumber = {
	/** Phone number. Prefer E.164 / RFC3966 format (for example `tel:+1-201-555-0123`). */
	value?: string | null;
	/** When true, this is the user's primary phone number. */
	primary?: boolean | null;
};

/** Physical retrieval: the equipment is dropped off in person or collected by a courier at the employee's location */
export type FirstbasePhysicalRetrievalInfo = FirstbaseRetrievalMethodInfo & {
	/** Unique identifier for this retrieval method record */
	id?: string | null;
	/** Current status of the physical retrieval process */
	status?: string | null;
	/** Timestamp when this retrieval record was last updated */
	updatedAt?: string | null;
};

/** Pricing information for an inventory order item */
export type FirstbasePricingInfo = {
	/** Pricing ID */
	id?: string | null;
	/** Price in cents (deprecated, use unitPrice). Null when the parent inventory order is Firstbase Managed (vendor pricing). */
	price?: number | null;
	/** Unit price in major currency units. Null when the parent inventory order is Firstbase Managed (vendor pricing). */
	unitPrice?: number | null;
};

export type FirstbaseProductPriceDetails = {
	/** Region where this product is available */
	regionCode?: string | null;
	/** The billing type */
	priceOption?: string | null;
	/** The price. Null when firstbaseManaged is true (vendor pricing). */
	price?: number | null;
	/** The currency code for the price */
	currencyCode?: string | null;
	/** The country codes for this region */
	countryCodes?: Array<string> | null;
	/** Tells if SKU is Firstbase supplied */
	firstBaseSupplied?: boolean | null;
	/** True when this price row is Firstbase Managed for the caller's organization (FM region and Firstbase supplied). When true, price is omitted (vendor pricing). */
	firstbaseManaged?: boolean | null;
};

/** Response after creating an order */
export type FirstbasePublicAPICreateOrderResponse = {
	/** UUID of the created order */
	orderId?: string | null;
	/** UUIDs of PHYSICAL order line items created with this order. SERVICE warranty lines are omitted; they appear nested under orderedWarrantyItem on GET. */
	itemIds?: Array<string> | null;
};

/** Response after creating a replacement */
export type FirstbasePublicAPICreateReplacementResponse = {
	/** Replacement ID */
	id?: string | null;
	/** ID of the replacement order (new equipment) */
	orderId?: string | null;
	/** ID of the return order */
	returnOrderId?: string | null;
	/** Current status of the replacement */
	status?: string | null;
};

export type FirstbasePublicAPIGetOrderResponse = {
	/** Order's ID */
	id?: string | null;
	/** The ID of the Person */
	personId?: string | null;
	/** The ID of the Office */
	officeId?: string | null;
	/** Order's status */
	status?: string | null;
	/** All order item rows on the order, including lines in terminal states such as CANCELLED. Replacing products via PATCH cancels superseded rows rather than deleting them, so consumers should filter by each item's `status` when they care only about active lines. */
	orderItems?: Array<FirstbasePublicAPIOrderItemResponse> | null;
	/** Chronological history of status changes */
	statusHistory?: Array<FirstbaseStatusHistoryEntry> | null;
	/** Order item's shipping address */
	shippingAddress?: FirstbaseAddressInfo | null;
	/** Type of order based on lifecycle context */
	orderType?: string | null;
	/** Name of the person who submitted the order */
	submittedBy?: string | null;
	/** Name of the person who approved the order */
	approvedBy?: string | null;
	/** Date when the order was approved */
	approvedAt?: string | null;
	/** Office to which the order is delivered, when different from the assigned office */
	deliverToOffice?: FirstbaseDeliverToOfficeInfo | null;
	/** Person to whom the order is delivered, when different from the assigned person */
	deliverToPerson?: FirstbaseDeliverToPersonInfo | null;
	/** UTC ISO-8601 timestamp when the order was created. */
	createdAt?: string | null;
	/** UTC ISO-8601 timestamp when the order was last updated. */
	updatedAt?: string | null;
	/** Date by which the order is expected to be delivered (calendar date, no time component). */
	expectedBy?: string | null;
	/** Slug of the product package this order was created from, if any. */
	packageSlug?: string | null;
	/** The order's delivery location type (mirrors the FE Orders 'Delivery location' column, where PERSON is shown as 'Employee'). Derived from `deliverToOffice` / `deliverToPerson`: OFFICE when `deliverToOffice` is set, otherwise PERSON when `deliverToPerson` is set. */
	deliveryLocation?: string | null;
};

/** Replacement details */
export type FirstbasePublicAPIGetReplacementResponse = {
	/** Replacement ID */
	id?: string | null;
	/** Replacement status */
	status?: string | null;
	/** Date the replacement was created */
	createdAt?: string | null;
	/** Person associated with the replacement */
	person?: FirstbasePublicApiPersonRef | null;
	/** Person who submitted the replacement */
	submittedBy?: FirstbasePublicApiPersonRef | null;
	/** Replacement order details */
	order?: FirstbasePublicAPIGetOrderResponse | null;
	/** Return order details. Shipment tracking is populated on return order items when the item has an associated shipment (e.g. the return kit); retrieval-based return tracking is also available through the Returns endpoints. */
	returnOrder?: FirstbasePublicAPIGetOrderResponse | null;
};

/** Last reminder sent to the new joiner */
export type FirstbasePublicAPINewJoinerLastReminderResponse = {
	/** When the reminder was sent */
	sentAt?: string | null;
	/** Person ID of who sent the reminder, null if triggered via API */
	sentByPersonId?: string | null;
};

/** A single row in the new joiner provisioning pipeline. */
export type FirstbasePublicAPINewJoinerRowResponse = {
	/** The person (new joiner) this onboarding row belongs to. */
	person?: FirstbasePersonInfo | null;
	/** Indicates whether the equipment for this new joiner is ready for deployment. */
	equipmentReadiness?: string | null;
	/** Lightweight reference to this new joiner's equipment provisioning order (maps to the internal GraphQL `order` field). Null when the joiner has not been ordered yet; use GET /api/orders/{id} for full order details. */
	orderRef?: FirstbaseOrderRef | null;
	/** Urgency classification for this new joiner's equipment pipeline. ON_TRACK, AT_RISK, or LATE when the pipeline is still in progress. Null once provisioningOutcome is set — the pipeline has resolved and urgency no longer applies. */
	urgency?: string | null;
	/** The outcome of the equipment provisioning process for this new joiner. */
	provisioningOutcome?: string | null;
	/** Calendar date when equipment was delivered (order path) or inventory was assigned (inventory path). Same date the backend used to compute provisioningOutcome. Null when equipmentReadiness is not READY or no date could be derived. */
	provisioningOutcomeDate?: string | null;
	/** Identifies which data source produced provisioningOutcomeDate. ORDER_DELIVERY: date comes from the latest deliveryDate on a computer order line. INVENTORY_ASSIGNMENT: date comes from the audit-derived deployedAt for deployed computer inventory. Null when provisioningOutcomeDate is null. */
	provisioningOutcomeSource?: string | null;
	/** The estimated date on which the new joiner's equipment will be delivered. */
	estimatedDeliveryDate?: string | null;
	/** The date and time the last onboarding reminder notification was sent. */
	lastReminder?: FirstbasePublicAPINewJoinerLastReminderResponse | null;
	/** The total number of onboarding reminder notifications sent for this new joiner. */
	reminderCount?: number | null;
	/** How this new joiner's equipment is fulfilled. WAREHOUSE when all computer lines are sourced from inventory, DROPSHIP when all are shipped directly from a vendor, MIXED when both methods are used. Null when no computer lines have a fulfilment record yet. */
	procurementMethod?: string | null;
	/** First package assigned to this person. Null when unassigned. When a person has more than one package, this is the first one, matching the People CSV. */
	assignedPackage?: FirstbaseAssignedPackage | null;
};

/** Aggregate counts for the new joiner dashboard status cards and provisioning outcomes */
export type FirstbasePublicAPINewJoinerStatsResponse = {
	/** Total upcoming new joiners (active pipeline only) */
	totalUpcoming?: number | null;
	/** New joiners with no order placed yet */
	notStarted?: number | null;
	/** New joiners with an order placed but not yet ready */
	orderPlaced?: number | null;
	/** New joiners whose equipment is ready */
	ready?: number | null;
	/** New joiners at risk (start date approaching, equipment not ready) */
	atRisk?: number | null;
	/** New joiners who are late (start date passed, equipment not ready) */
	late?: number | null;
	/** Count of new joiners provisioned on time */
	onTimeProvisioningCount?: number | null;
	/** Count of new joiners provisioned late */
	lateProvisioningCount?: number | null;
};

export type FirstbasePublicAPIOrderItemResponse = {
	/** Order item's ID */
	id?: string | null;
	/** SKU ID */
	skuId?: string | null;
	/** Product title */
	title?: string | null;
	/** Product category code */
	categoryCode?: string | null;
	/** Order item's status */
	status?: string | null;
	/** Order item's shipment details */
	shipment?: FirstbasePublicAPIOrderItemShipmentResponse | null;
	/** Chronological history of status changes */
	statusHistory?: Array<FirstbaseStatusHistoryEntry> | null;
	/** Fulfill-time actual fulfillment method set by operations when the line is fulfilled (WAREHOUSE or DROPSHIP). Distinct from create-time intendedFulfillmentMethod. */
	fulfillmentMethod?: string | null;
	/** Vendor's own SKU identifier. Populated only when the underlying SKU has a vendor SKU on file. */
	vendorSku?: string | null;
	/** Vendor code of the SKU's vendor. Populated only when the SKU's vendor is known. */
	vendorCode?: string | null;
	/** Serial number assigned to this order item, if any. */
	serialNumber?: string | null;
	/** Justification text recorded for this order item, if any. */
	justification?: string | null;
	/** Regional purchase order number stamped on this order item when applicable. */
	purchaseOrderNumber?: string | null;
	/** Order item type (PHYSICAL or SERVICE). Top-level order products are PHYSICAL only; SERVICE warranty lines appear nested under orderedWarrantyItem. Populated when feature flag fbs-4375-one-off-fulfillment-source is on; otherwise null. */
	type?: string | null;
	/** Create-time fulfillment intent (WAREHOUSE or DROPSHIP). Distinct from fulfill-time fulfillmentMethod. Populated when feature flag fbs-4375-one-off-fulfillment-source is on; otherwise null. */
	intendedFulfillmentMethod?: string | null;
	/** Sticky catalog pricing snapshot when the line was created/modified with DROPSHIP intent. Populated when feature flag fbs-4375-one-off-fulfillment-source is on; otherwise null. Warehouse lines have no sticky money. Null when the line is Firstbase Managed (vendor pricing). */
	orderedPricing?: FirstbasePublicAPIOrderedPricing | null;
	/** Server-computed discounted unit price in major currency units when a catalog discount applies. Populated when feature flag fbs-4375-one-off-fulfillment-source is on; otherwise null. Null when the line is Firstbase Managed (vendor pricing). */
	discountedPrice?: number | null;
	/** Nested SERVICE warranty order item created with the PHYSICAL line when catalog warranty pricing applied under DROPSHIP. Nested warranty has no further orderedWarrantyItem. Populated when feature flag fbs-4375-one-off-fulfillment-source is on; otherwise null. */
	orderedWarrantyItem?: FirstbasePublicAPIOrderItemResponse | null;
	/** True when this procurement (DROPSHIP) line was snapshotted as Firstbase Managed at create/modify. Populated when feature flag fbs-4192-firstbase-managed-regions is on; otherwise null. Warehouse lines are false when the flag is on. */
	firstbaseManaged?: boolean | null;
	/** Product group UUID when this line was expanded from a bundle. Null for standalone SKU lines. */
	productGroupId?: string | null;
	/** Product group component UUID for this expanded bundle line. Null for standalone SKU lines. */
	productGroupComponentId?: string | null;
	/** Shared id grouping all SKU lines from the same bundle selection on this order. */
	productGroupInstanceId?: string | null;
	/** Snapshot of the bundle friendly id (GRP-*) at order time. */
	productGroupFriendlyId?: string | null;
	/** Snapshot of the bundle name at order time. */
	productGroupName?: string | null;
};

export type FirstbasePublicAPIOrderItemShipmentResponse = {
	/** The carrier's tracking URL for this shipment. Open in a browser to view live shipment status. */
	trackingUrl?: string | null;
	/** Tracking code */
	trackingCode?: string | null;
	/** The carrier name */
	carrier?: string | null;
	/** The current status of the shipment */
	status?: string | null;
	/** A history of recorded shipment status updates in order of date received */
	trackingHistory?: Array<FirstbasePublicAPIOrderItemShipmentStatusDTO> | null;
};

export type FirstbasePublicAPIOrderItemShipmentStatusDTO = {
	/** The status of the shipment */
	status?: string | null;
	/** Timestamp at which the event was received */
	timestamp?: string | null;
};

/** Sticky catalog pricing snapshot on a person-order item when create-time intent was DROPSHIP. Populated on GET/list when feature flag fbs-4375-one-off-fulfillment-source is on; otherwise null. */
export type FirstbasePublicAPIOrderedPricing = {
	/** Catalog pricing row id */
	id?: string | null;
	/** Unit price in major currency units */
	unitPrice?: number | null;
	/** ISO 4217 currency code */
	currencyCode?: string | null;
};

/** Returned after return-order items were processed successfully. */
export type FirstbasePublicAPIPatchReturnOrderItemsResponse = {
	/** Return order ID from the request path. */
	returnOrderId?: string | null;
	/** Number of items actually updated by the domain service. */
	updatedItemCount?: number | null;
	/** All return order items for this return order after the patch (same shape as GET return retrievals[].items). */
	items?: Array<FirstbaseReturnOrderItemInfo> | null;
};

export type FirstbasePublicApiPersonRef = {
	/** Person ID */
	id?: string | null;
	/** Person's forename / first name */
	forename?: string | null;
	/** Person's surname / last name */
	surname?: string | null;
};

/** A country belonging to a region */
export type FirstbaseRegionCountryDto = {
	/** Unique identifier for this country */
	id?: string | null;
	/** ISO country code */
	countryCode?: string | null;
	/** Human-readable name of the country */
	name?: string | null;
};

/** A geographic region that scopes inventory levels and warehouse coverage for the organization */
export type FirstbaseRegionResponseDto = {
	/** Unique identifier for this region; use this ID when creating inventory levels or inventory orders */
	id?: string | null;
	/** Short code identifying the region (e.g. ISO country code or custom org-defined code) */
	regionCode?: string | null;
	/** Human-readable name of the region */
	name?: string | null;
	/** Enabled countries in this region, sorted by name. Only present when includeCountries=true */
	countries?: Array<FirstbaseRegionCountryDto> | null;
};

/** Replacement summary included on return responses */
export type FirstbaseReplacementInfo = {
	/** Unique identifier of the replacement */
	id?: string | null;
	/** Replacement order details, when available */
	order?: FirstbasePublicAPIGetOrderResponse | null;
	/** Date the replacement was created */
	createdAt?: string | null;
	/** Current status of the replacement */
	status?: string | null;
};

/** The method used to retrieve (collect) the equipment for a return order. The `type` discriminator indicates which concrete type this is: RETURN_KIT, INBOUND_LABEL, or PHYSICAL. */
export type FirstbaseRetrievalMethodInfo = {
	type?: string | null;
};

/** Return kit retrieval: Firstbase ships a pre-paid return kit to the employee who packs and ships the equipment back */
export type FirstbaseReturnKitRetrievalInfo = FirstbaseRetrievalMethodInfo & {
	/** Unique identifier for this retrieval method record */
	id?: string | null;
	/** Current status of the return kit retrieval process */
	status?: string | null;
	/** Tracking code for the inbound shipment (kit being sent to the employee) */
	inboundTrackingCode?: string | null;
	/** URL to track the inbound kit shipment */
	inboundTrackingLink?: string | null;
	/** Tracking code for the outbound return shipment (equipment coming back to the warehouse) */
	outboundTrackingCode?: string | null;
	/** URL to track the outbound return shipment */
	outboundTrackingLink?: string | null;
	/** Timestamp when this retrieval record was last updated */
	updatedAt?: string | null;
};

export type FirstbaseReturnOrderInfo = {
	/** Return order ID */
	id?: string | null;
	/** Person ID */
	personId?: string | null;
	/** Support ticket ID */
	supportTicketId?: number | null;
	/** Created date */
	createdAt?: string | null;
	/** Updated date */
	updatedAt?: string | null;
	/** Confirmed timestamp (UTC) */
	confirmedAtTimestamp?: string | null;
	/** Shipping address */
	shippingAddress?: FirstbaseAddressInfo | null;
	/** Return order status */
	status?: string | null;
	/** Retrieval methods grouped by type. Always contains 4 entries: PL, RETURN_KIT, INBOUND, NOT_MAPPED */
	retrievals?: Array<FirstbaseReturnRetrievalMethodInfo> | null;
	/** Replacement order if applicable */
	replacement?: FirstbaseReplacementInfo | null;
	/** Return lifecycle type */
	returnLifecycleType?: string | null;
	/** Person who submitted the return order. */
	submittedBy?: FirstbasePublicApiPersonRef | null;
	/** Office associated with the return, if any. */
	office?: FirstbaseOfficeRef | null;
	/** Affected person reference (sibling to legacy personId). */
	person?: FirstbasePublicApiPersonRef | null;
	/** The return's delivery location (mirrors the FE Returns 'Delivery location' column). Allowed values: FIRSTBASE, OFFICE, MULTIPLE. */
	deliveryLocation?: string | null;
	/** Last Day of the person associated with this return, in ISO 8601 date format. Omitted when the person has no Last Day. */
	personLastDay?: string | null;
};

export type FirstbaseReturnOrderItemInfo = {
	/** Return order item's ID */
	id?: string | null;
	/** SKU ID */
	skuId?: string | null;
	/** Product title */
	title?: string | null;
	/** Product category code */
	categoryCode?: string | null;
	/** Order item's status */
	status?: string | null;
	/** Order item's shipment details */
	shipment?: FirstbasePublicAPIOrderItemShipmentResponse | null;
	/** Order item's return reason */
	returnReason?: string | null;
	/** Order item's inventory id */
	inventoryId?: string | null;
	/** Retrieval method status */
	retrievalMethodStatus?: string | null;
	/** Inbound tracking link for return kit */
	inboundTrackingLink?: string | null;
	/** Inbound carrier for return kit */
	inboundCarrier?: string | null;
	/** Inbound tracking code for return kit */
	inboundTrackingCode?: string | null;
	/** Outbound tracking link for return kit */
	outboundTrackingLink?: string | null;
	/** Outbound carrier for return kit */
	outboundCarrier?: string | null;
	/** Outbound tracking code for return kit */
	outboundTrackingCode?: string | null;
	/** Whether this item was elected for ITAD (IT Asset Disposition) */
	itad?: boolean | null;
	/** Vendor's own SKU identifier. */
	vendorSku?: string | null;
	/** Vendor short code. */
	vendorCode?: string | null;
	/** Serial number assigned to the inventory unit, if any. */
	serialNumber?: string | null;
	/** Whether a machine retention hold was requested for this item at return creation. Null when not applicable or enhanced fields are not enabled. */
	holdRequested?: boolean | null;
};

/** Retrieval method with associated return items */
export type FirstbaseReturnRetrievalMethodInfo = {
	/** Type of retrieval method */
	methodType?: string | null;
	/** List of return items using this retrieval method. Empty array if no items use this method. */
	items?: Array<FirstbaseReturnOrderItemInfo> | null;
};

/** Item in a shipment */
export type FirstbaseShipmentItemResponse = {
	/** Package item ID */
	id?: string | null;
	/** SKU ID */
	sku_id?: string | null;
	/** Expected quantity */
	expected_quantity?: number | null;
	/** Description */
	description?: string | null;
};

/** Inventory associated with a shipment notice package item (V1) */
export type FirstbaseShipmentNoticeInventoryResponseV1 = {
	/** Inventory ID */
	id?: string | null;
	/** Serial number */
	serialNumber?: string | null;
	/** Deploy status */
	deployStatus?: string | null;
	/** Warehouse where the inventory is located */
	warehouse?: FirstbaseWarehouseRef | null;
};

/** Shipment notice order item */
export type FirstbaseShipmentNoticeOrderItemResponse = {
	/** Item ID */
	id?: string | null;
	/** SKU reference */
	sku?: FirstbaseSkuRef | null;
	/** Item status */
	status?: string | null;
	/** Quantity */
	quantity?: number | null;
	/** Item description */
	description?: string | null;
	/** Created timestamp */
	createdAt?: string | null;
	/** Last updated timestamp */
	updatedAt?: string | null;
};

/** Shipment notice order (V1) */
export type FirstbaseShipmentNoticeOrderResponseV1 = {
	/** Shipment notice order ID */
	id?: string | null;
	/** Order status */
	status?: string | null;
	/** Source type */
	sourceType?: string | null;
	/** Condition of items */
	condition?: string | null;
	/** Purchase order number */
	purchaseOrderNumber?: string | null;
	/** Expected ship date */
	expectedShipDate?: string | null;
	/** Created timestamp */
	createdAt?: string | null;
	/** Last updated timestamp */
	updatedAt?: string | null;
	/** Destination warehouse */
	warehouse?: FirstbaseWarehouseRef | null;
	/** Order line items */
	shipmentNoticeOrderItems?: Array<FirstbaseShipmentNoticeOrderItemResponse> | null;
	/** Packages in this shipment notice */
	shipmentNoticePackages?: Array<FirstbaseShipmentNoticePackageResponseV1> | null;
	/** Person who submitted the shipment notice. */
	submittedBy?: FirstbasePublicApiPersonRef | null;
};

/** Shipment notice package item (V1) */
export type FirstbaseShipmentNoticePackageItemResponseV1 = {
	/** Package item ID */
	id?: string | null;
	/** Package item status */
	status?: string | null;
	/** Expected quantity */
	expectedQuantity?: number | null;
	/** Received quantity */
	receivedQuantity?: number | null;
	/** Created timestamp */
	createdAt?: string | null;
	/** Last updated timestamp */
	updatedAt?: string | null;
	/** SKU ID for this package item */
	skuId?: string | null;
	/** Vendor SKU code */
	vendorSku?: string | null;
	/** Inventories associated with this package item, ordered by createdAt asc */
	inventories?: Array<FirstbaseShipmentNoticeInventoryResponseV1> | null;
};

/** Shipment notice package (V1) */
export type FirstbaseShipmentNoticePackageResponseV1 = {
	/** Package ID */
	id?: string | null;
	/** Package status */
	status?: string | null;
	/** Tracking code */
	trackingCode?: string | null;
	/** Shipping carrier */
	shippingCarrier?: string | null;
	/** Tracking URL */
	trackingUrl?: string | null;
	/** Created timestamp */
	createdAt?: string | null;
	/** Last updated timestamp */
	updatedAt?: string | null;
	/** Package items */
	shipmentNoticePackageItems?: Array<FirstbaseShipmentNoticePackageItemResponseV1> | null;
};

/** Shipment notice response */
export type FirstbaseShipmentNoticeResponse = {
	/** Shipment notice order ID */
	id?: string | null;
	/** Source type */
	source_type?: string | null;
	/** Status */
	status?: string | null;
	/** Condition */
	condition?: string | null;
	/** Warehouse ID */
	warehouse_id?: string | null;
	/** Purchase order number */
	purchase_order_number?: string | null;
	/** Shipments (packages) */
	shipments?: Array<FirstbaseShipmentResponse> | null;
	/** Creation timestamp */
	created_at?: string | null;
};

export type FirstbaseShipmentOrderItemDto = {
	/** Shipment ID */
	id?: string | null;
	/** Tracking code */
	trackingCode?: string | null;
	/** The carrier name */
	carrier?: string | null;
	/** The current status of the shipment */
	status?: string | null;
	/** A history of recorded shipment status updates in order of date received */
	trackingHistory?: Array<FirstbaseShipmentStatusDTO> | null;
	/** Timestamp at which the record was created */
	createdAt?: string | null;
	/** A list of associated Order item IDs */
	orderItemIds?: Array<string> | null;
	/** Tracking link */
	trackingUrl?: string | null;
};

/** Shipment (package) in a shipment notice */
export type FirstbaseShipmentResponse = {
	/** Package ID */
	id?: string | null;
	/** Shipping carrier */
	shipping_carrier?: string | null;
	/** Tracking code */
	tracking_code?: string | null;
	/** Tracking URL */
	tracking_url?: string | null;
	/** Items in this shipment */
	items?: Array<FirstbaseShipmentItemResponse> | null;
};

export type FirstbaseShipmentStatusDTO = {
	/** Internal id of the tracker status */
	id?: string | null;
	/** The status of the shipment */
	status?: string | null;
	/** Timestamp at which the event was received */
	createdAt?: string | null;
};

export type FirstbaseSimplifiedProductItemDTO = {
	/** SKU's internal ID */
	id?: string | null;
	/** Presigned URL for the product image */
	imageUrl?: string | null;
	/** SKU's title */
	title?: string | null;
	/** SKU's vendor SKU value */
	vendorSku?: string | null;
	/** SKU's vendor's code */
	vendorCode?: string | null;
	/** SKU's part number */
	partNumber?: string | null;
	/** Tells if the SKU is part of org's standard catalog */
	isStandardCatalog?: boolean | null;
	/** SKU's structured metadata */
	metadata?: Record<string, string> | null;
	/** SKU's pricing details */
	pricing?: Array<FirstbaseProductPriceDetails> | null;
	/** List of regions where this product is available */
	stock?: Array<FirstbaseStockDetailsDTO> | null;
	/** The category code for this product */
	categoryCode?: string | null;
	/** The category name for this product */
	categoryNameOfSku?: string | null;
};

export type FirstbaseSimplifiedProductPriceDTO = {
	regionCode?: string | null;
	priceOption?: string | null;
	price?: number | null;
	currencyCode?: string | null;
	discountedPrice?: number | null;
	discountPercentage?: number | null;
};

/** SKU reference */
export type FirstbaseSkuRef = {
	/** SKU ID */
	id?: string | null;
	/** Vendor SKU code */
	vendorSku?: string | null;
	/** Vendor code */
	vendorCode?: string | null;
	/** Category code */
	categoryCode?: string | null;
	/** Product title */
	productTitle?: string | null;
};

/** Reference to SKU */
export type FirstbaseSkuReference = {
	/** SKU ID */
	id?: string | null;
	/** Vendor's own SKU identifier. Populated only when the SKU has a vendor SKU on file. */
	vendorSku?: string | null;
	/** Vendor code of the SKU's vendor. Populated only when the SKU's vendor is known. */
	vendorCode?: string | null;
	/** Category code of the SKU's category. Populated only when the SKU's category is known. */
	categoryCode?: string | null;
	/** Product title from the SKU's embedded SKU information. */
	productTitle?: string | null;
};

export type FirstbaseStatusHistoryEntry = {
	/** Order status at time of change */
	status?: string | null;
	/** Timestamp of status change in UTC */
	timestamp?: string | null;
};

/** Current stock availability details */
export type FirstbaseStockDetails = {
	/** Count of new-condition inventory items available */
	newInventories?: number | null;
	/** Count of used-condition inventory items available */
	usedInventories?: number | null;
	/** Count of pending inventory order items */
	pendingInventoryOrders?: number | null;
	/** Total effective available stock (new + pending, plus used if includeUsed) */
	totalAvailable?: number | null;
	/** Number of items to order to reach max level */
	totalItemsToOrder?: number | null;
};

export type FirstbaseStockDetailsDTO = {
	/** Region where this product is available */
	regionCode?: string | null;
	/** List of countries where this product is available */
	countryCodes?: Array<string> | null;
	/** List of stock availability details */
	availability?: Array<FirstbaseAvailabilityDTO> | null;
};

/** Used-equipment preference for a category */
export type FirstbaseUsedEquipmentPrefResponse = {
	/** Product category code */
	categoryCode?: string | null;
	/** Used-equipment preference value */
	preference?: string | null;
	/** When true, only in-stock products are shown for this category */
	inStockOnly?: boolean | null;
};

export type FirstbaseUserSchema = {
	/** SCIM id of the person (Firstbase person UUID). Read-only on responses. */
	id?: string | null;
	/** A physical mailing address for this user. If multiple addresses are present, the element that will be used as the user's Firstbase address will be selected by the following precedence: type `home` marked as `primary`, the first `home` address, the `primary` address, otherwise the first provided… */
	addresses?: Array<FirstbaseAddress> | null;
	/** The userName must match the `primary` email address. */
	userName?: string | null;
	/** Email addresses for the user. If multiple addresses are present, the `primary` will be used, otherwise the first element will be the user's Firstbase primary email AND userName. */
	emails?: Array<FirstbaseEmail> | null;
	/** The components of the user's name. */
	name?: FirstbaseName | null;
	/** Phone numbers for the user. The value SHOULD be specified according to the format defined in [RFC3966], e.g., 'tel:+1-201-555-0123' If multiple phone numbers are present, the `primary` otherwise the first element will be the user's Firstbase phone number. */
	phoneNumbers?: Array<FirstbasePhoneNumber> | null;
	/** Firstbase onboarding attributes for the user (package, start date, status, CPF, activation, notification preference). */
	'urn:ietf:params:scim:schemas:extension:firstbase:1.0:User'?: FirstbaseFirstbaseUser | null;
	/** The schemas defining the attributes of the resources. */
	schemas?: Array<string> | null;
};

export type FirstbaseUsersSchema = {
	/** The total number of users available */
	totalResults?: number | null;
	/** The number of users in the returned page */
	itemsPerPage?: number | null;
	/** The 1-based index of the first user in the returned page */
	startIndex?: number | null;
	/** A page of users */
	Resources?: Array<FirstbaseUserSchema> | null;
	/** The schemas defining the attributes of the user resources list. */
	schemas?: Array<string> | null;
};

/** Warehouse information */
export type FirstbaseWarehouseInfo = {
	/** Warehouse name */
	name?: string | null;
};

/** Warehouse reference */
export type FirstbaseWarehouseRef = {
	/** Warehouse ID */
	id?: string | null;
	/** Warehouse name */
	name?: string | null;
};

/** Reference to warehouse */
export type FirstbaseWarehouseReference = {
	/** Warehouse ID */
	id?: string | null;
	/** Warehouse display name. */
	name?: string | null;
};

/** A Firstbase warehouse location where inventory can be stocked and shipment notices directed */
export type FirstbaseWarehouseResponseDto = {
	/** Unique identifier for this warehouse; use this ID when creating inventory orders or shipment notices */
	id?: string | null;
	/** Display name of the warehouse */
	name?: string | null;
	/** Physical address of the warehouse; null when not yet configured */
	address?: FirstbaseAddressResponse | null;
};

export type FirstbaseOperationInputs = {
	'assets.create': {
		/** SKU ID for known products. Mutually exclusive with category_code+description. */
		sku_id?: string;
		/** Category code for custom/legacy products. Mutually exclusive with sku_id. */
		category_code?: string;
		/** Brand code. Optional, used with category_code. Accepts legacy vendor_code. */
		brand_code?: string;
		/** Brand ID. Optional alternative to brand_code. Accepts legacy vendor_id. */
		brand_id?: string;
		/** Product description. Required when category_code is provided. */
		description?: string;
		/** Serial number of the asset. */
		serial_number?: string;
		/** Condition of the asset. */
		condition:
			| 'NEW'
			| 'USED_LIKE_NEW'
			| 'USED_GOOD'
			| 'USED_FAIR'
			| 'USED'
			| 'USED_POOR'
			| 'UNUSABLE';
		/** Renewal date for the asset. Defaults to a calculated date based on the organization's refresh policy if not provided. */
		renewal_date?: string;
		/** Person ID to assign the asset to. Mutually exclusive with office_id. */
		person_id?: string;
		/** Office ID to assign the asset to. Mutually exclusive with person_slug. */
		office_id?: string;
	};
	'brands.list': {
		page?: number;
		size?: number;
		code?: string;
		name?: string;
		active?: boolean;
	};
	'bundles.archive': {
		productGroupId: string;
	};
	'bundles.create': {
		/** Display name */
		name: string;
		/** Region UUID the bundle is scoped to */
		regionId: string;
		/** Member SKU lines (at least one) */
		components: Array<FirstbaseBundleComponentWriteInput>;
		/** Optional short description (max 120 characters). Null/omit keeps the stored value on update; an empty or blank string clears it. */
		description?: string;
		/** Optional cover image: SKU id of a current member whose product image is used as the bundle cover. Must be one of the supplied member SKUs. Null/omit keeps the stored value on update; once set it can be replaced but not removed. */
		coverSkuId?: string;
		/** Catalog category code this bundle sits under in a package. Valid codes are open-ended; list them via GET /api/v1/categories. Null/omit derives from members on create and keeps the stored value on update. Blank is rejected. */
		primaryCategoryCode?: string;
	};
	'bundles.duplicate': {
		productGroupId: string;
	};
	'bundles.get': {
		productGroupId: string;
	};
	'bundles.list': {
		page?: number;
		size?: number;
		status?: 'ACTIVE' | 'ARCHIVED';
		regionId?: string;
		categoryCode?: string;
		fulfillmentMode?:
			| 'WAREHOUSE_ONLY'
			| 'WAREHOUSE_FIRST_THEN_PROCURE'
			| 'ALWAYS_PROCURE_NEW';
		search?: string;
	};
	'bundles.replace': {
		productGroupId: string;
		/** Display name */
		name: string;
		/** Region UUID the bundle is scoped to */
		regionId: string;
		/** Member SKU lines (at least one) */
		components: Array<FirstbaseBundleComponentWriteInput>;
		/** Optional short description (max 120 characters). Null/omit keeps the stored value on update; an empty or blank string clears it. */
		description?: string;
		/** Optional cover image: SKU id of a current member whose product image is used as the bundle cover. Must be one of the supplied member SKUs. Null/omit keeps the stored value on update; once set it can be replaced but not removed. */
		coverSkuId?: string;
		/** Catalog category code this bundle sits under in a package. Valid codes are open-ended; list them via GET /api/v1/categories. Null/omit derives from members on create and keeps the stored value on update. Blank is rejected. */
		primaryCategoryCode?: string;
	};
	'bundles.resolve': {
		productGroupId: string;
		personId: string;
	};
	'carriers.list': {
		/** Optional tracking platform to filter carriers by. One of: EASYPOST, AFTERSHIP. */
		platform?: 'EASYPOST' | 'AFTERSHIP';
	};
	'categories.list': {
		page?: number;
		size?: number;
		code?: string;
		name?: string;
		active?: boolean;
	};
	'dispositionAssets.list': {
		/** Page number (1-based) */
		page?: number;
		/** Number of results per page */
		size?: number;
		/** Filter by warehouse ID */
		warehouseId?: string;
		/** Filter by category code (e.g. COMPUTER, TABLET) */
		categoryCode?: string;
	};
	'dispositionRequests.create': {
		/** List of inventory IDs to include in the ITAD request(s). Items will be grouped by warehouse. */
		inventoryIds: Array<string>;
		/** ID of the person creating the request (must belong to the organization) */
		createdById: string;
	};
	'dispositionRequests.get': {
		requestId: string;
	};
	'dispositionRequests.list': {
		/** Page number (1-based) */
		page?: number;
		/** Number of results per page */
		size?: number;
		/** Filter by request status */
		status?:
			| 'PENDING_DATA_DESTRUCTION'
			| 'REQUIRES_ACTION'
			| 'AWAITING_RECHECK'
			| 'PENDING_SETTLEMENT'
			| 'COMPLETED'
			| 'CANCELLED';
		/** Filter by warehouse ID */
		warehouseId?: string;
	};
	'inventory.get': {
		inventoryId: string;
	};
	'inventory.list': {
		/** The page number to request (1 based) */
		page?: number;
		/** The number of results to return in a page */
		size?: number;
		/** Id of a person to which inventory is assigned */
		personId?: string;
		/** Id of a warehouse to which inventory is assigned */
		warehouseId?: string;
		/** Id of an office to which inventory is assigned */
		officeId?: string;
		/** The code of the categories */
		categories?: Array<string>;
		/** Assigned country/region codes such as DE or EU. Ignored when regional transfer is allowed. */
		assignedCountryCode?: Array<string>;
		/** The deployment statuses */
		deployStatuses?: Array<
			| 'ARCHIVED'
			| 'AVAILABLE'
			| 'AWAITING_ARRIVAL'
			| 'DEPLOYED'
			| 'GIFTED'
			| 'LOCKED'
			| 'ON_HOLD'
			| 'OUT_FOR_REPAIR'
			| 'UNAVAILABLE'
			| 'VOIDED'
		>;
		/** Ids of SKU */
		skuIds?: Array<string>;
		/** Keyword to search for - This searches the description, the name of the manufacturer, the category, the item's title, and the serial number. */
		searchString?: string;
		/** UTC Date-time to filter inventory updated after (ISO-8601 without timezone) */
		updatedAtFrom?: string;
		/** UTC Date-time to filter inventory updated before (ISO-8601 without timezone) */
		updatedAtTo?: string;
		/** Email address of the person to which inventory is assigned. Alternative to personId — cannot be combined with personId. */
		assignedEmail?: string;
		/** Filter by inventory serial numbers */
		serialNumber?: Array<string>;
		/** Filter by vendor SKUs */
		vendorSku?: Array<string>;
		/** Field to sort by (product, skuId, createdAt, updatedAt, serialNumber, deployStatus, deployReason, assignee, condition, renewalDate, category, suppliedBy) */
		sortBy?: string;
		/** Sort direction (ASC, DESC) */
		sortDirection?: string;
	};
	'inventory.update': {
		inventoryId: string;
		/** Allowed values: - `UNAVAILABLE`, only applies to inventory assigned to an office. - `AVAILABLE`, only applies to inventory assigned to an office. - `DEPLOYED`, only applies to inventory assigned to a person. - `ARCHIVED`, applies to inventory assigned to a person or an office. */
		deployStatus?: 'ARCHIVED' | 'DEPLOYED' | 'UNAVAILABLE' | 'AVAILABLE';
		/** Reason for the deployment change. Allowed values vary based on `deployStatus`: - For `UNAVAILABLE`, valid reasons are [AWAITING_INFORMATION, DATA_HOLD, LOCKED_APPLE_ACTIVATION, LOCKED_FMD_REPORTED_LOST_STOLEN, LOCKED_MDM, LOCKED_PIN, REQUIRES_REPAIR, OUT_FOR_REPAIR]. - For `ARCHIVED`, valid… */
		deployReason?:
			| 'GIFTED_BY_EMPLOYER'
			| 'LOST_BY_WORKER'
			| 'BOUGHT_OUT'
			| 'PERSONAL_DEVICE'
			| 'END_OF_USEFUL_LIFE_DESTROYED'
			| 'END_OF_USEFUL_LIFE_DONATED'
			| 'DECOMMISSIONED_BY_EMPLOYER'
			| 'AWAITING_INFORMATION'
			| 'DATA_HOLD'
			| 'LOCKED_APPLE_ACTIVATION'
			| 'LOCKED_FMD_REPORTED_LOST_STOLEN'
			| 'LOCKED_MDM'
			| 'LOCKED_PIN'
			| 'REQUIRES_REPAIR'
			| 'OUT_FOR_REPAIR'
			| null;
		assignedTo?: FirstbaseAssigneeInput;
		/** Optional IMEI(s) for cellular/mobile inventory only. Omit this field when updating other attributes (for example renewalDate on laptops). Omit or send null to leave unchanged; send [] to clear all IMEIs. When provided, each value must be a 14- or 15-digit ASCII numeric string (GSMA IMEI). */
		imei?: Array<string> | null;
		/** Condition of the inventory item. */
		condition?: 'NEW' | 'USED';
		/** Renewal date for the inventory item. Editable when inventory is customer-supplied OR Firstbase-purchased non-subscription. */
		renewalDate?: string;
		/** Serial number. Editable when inventory is customer-supplied OR Firstbase-purchased non-subscription AND assigned to a person/office AND not in return progress. Must be unique within the organization. */
		serialNumber?: string;
		/** Free-text description. Editable only for generic SKUs (customer-supplied) AND assigned to person/office AND not in return progress. */
		description?: string;
		/** Vendor code (brand). Must be paired with vendorSku. For customer-supplied inventory this reassigns the item to the SKU identified by the vendorCode/vendorSku pair, which may be a catalog SKU. Not allowed on Firstbase-supplied inventories, inventories assigned to a warehouse, or inventories with… */
		vendorCode?: string;
		/** Vendor SKU (model number). Must be paired with vendorCode. For customer-supplied inventory this reassigns the item to the SKU identified by the vendorCode/vendorSku pair, which may be a catalog SKU. The pair must resolve to an existing SKU that is not ARCHIVED. Not allowed on Firstbase-supplied… */
		vendorSku?: string;
	};
	'inventoryLevels.create': {
		/** ID of the SKU to set inventory levels for */
		skuId: string;
		/** ID of the warehouse */
		warehouseId: string;
		/** Minimum quantity threshold */
		minQuantity: number;
		/** Maximum quantity threshold */
		maxQuantity: number;
		/** ID of the region (optional; uses org default when not provided) */
		regionId?: string;
		/** Whether to include used inventory in stock calculations */
		includeUsed: boolean;
		/** Whether to automatically create inventory orders when stock is low */
		autoCreate: boolean;
		/** Customer purchase order number to apply to restock orders created from this level */
		customerPoNumber?: string;
	};
	'inventoryLevels.delete': {
		id: string;
	};
	'inventoryLevels.list': {
		/** Page number (1-based, default: 1) */
		page?: number;
		/** Number of results per page (max: 1000, default: 100) */
		size?: number;
		/** Filter by one or more SKU IDs */
		skuIds?: Array<string>;
		/** Filter by one or more warehouse IDs */
		warehouseIds?: Array<string>;
		/** Filter by one or more region IDs */
		regionIds?: Array<string>;
		/** Filter by one or more product category codes (e.g. COMPUTER, MONITOR) */
		categories?: Array<string>;
		/** Filter by one or more vendor/brand codes */
		brands?: Array<string>;
		/** Search by product title (partial match) */
		searchString?: string;
		/** Filter by active status — true returns active levels only, false returns inactive only (default: true) */
		active?: boolean;
	};
	'inventoryLevels.update': {
		id: string;
		/** New minimum quantity threshold (>= 1). */
		minQuantity?: number;
		/** New maximum quantity threshold (>= 1; must be > minQuantity unless both equal 1). */
		maxQuantity?: number;
		/** Whether to include used inventory in stock calculations. */
		includeUsed?: boolean;
		/** Whether to automatically create restock orders when stock is low. */
		autoCreate?: boolean;
		/** Set to false to soft-delete the inventory level. Setting true on an inactive level is rejected. */
		active?: boolean;
		/** Customer purchase order number to apply to restock orders created from this level */
		customerPoNumber?: string;
	};
	'inventoryOrders.cancel': {
		inventoryOrderId: string;
	};
	'inventoryOrders.create': {
		/** Warehouse ID where the inventory will be sent */
		warehouseId: string;
		/** Region ID. Required when the organization uses multi-entity */
		regionId?: string;
		/** Items to include in the inventory order */
		items: Array<FirstbaseCreateInventoryOrderItemRequestInput>;
		/** Billing type. Required for HAAS organizations (SUBSCRIPTION or PURCHASED). Non-HAAS organizations default to PURCHASED and cannot use SUBSCRIPTION */
		billingType?: 'SUBSCRIPTION' | 'PURCHASED';
		/** Whether Firstbase supplies the equipment. Defaults to true */
		firstbaseSupplied?: boolean;
		/** Tracking number for the shipment */
		trackingNumber?: string;
		/** Additional notes for the order */
		notes?: string;
		/** Expected ship date (ISO-8601) */
		expectedShipDate?: string;
		/** Customer PO number */
		customerPoNumber?: string;
	};
	'inventoryOrders.get': {
		id: string;
	};
	'inventoryOrders.list': {
		/** The page number to request (1 based) */
		page?: number;
		/** The number of results to return in a page */
		size?: number;
		/** Filter by inventory order IDs */
		ids?: Array<string>;
		/** Filter by order statuses (e.g. SUBMITTED, PROCESSING) */
		statuses?: Array<
			| 'CANCELLED'
			| 'COMPLETE'
			| 'ORDERED'
			| 'PARTIALLY_RECEIVED'
			| 'PROCESSING'
			| 'RECEIVED'
			| 'SHIPPED'
			| 'SUBMITTED'
		>;
		/** Filter by warehouse IDs */
		warehouseIds?: Array<string>;
		/** Filter by product categories (e.g. COMPUTER) */
		categories?: Array<string>;
		/** Filter by product brands */
		brands?: Array<string>;
		/** Filter by customer PO numbers */
		customerPoNumbers?: Array<string>;
		/** Filter by exact friendly order IDs (case-insensitive) */
		friendlyOrderIds?: Array<string>;
		/** Filter by person IDs who submitted the order */
		submittedBy?: Array<string>;
		/** When true, includes orders without a submitter (system-generated). OR'd with submittedBy if both are provided. */
		includeOrdersWithoutSubmitter?: boolean;
		/** Filter by order reasons (e.g. ONE_OFF, RESTOCK) */
		reasons?: Array<'ONE_OFF' | 'RESTOCK'>;
		/** Filter orders created on or after this date (ISO-8601). If provided, createdDateTo must also be provided. */
		createdDateFrom?: string;
		/** Filter orders created on or before this date (ISO-8601). If provided, createdDateFrom must also be provided. */
		createdDateTo?: string;
		/** Filter orders with expected ship date on or after this date (ISO-8601). If provided, expectedShipDateTo must also be provided. */
		expectedShipDateFrom?: string;
		/** Filter orders with expected ship date on or before this date (ISO-8601). If provided, expectedShipDateFrom must also be provided. */
		expectedShipDateTo?: string;
		/** Search string to filter orders */
		searchString?: string;
		/** Filter by SKU vendor SKUs (MPN). */
		vendorSku?: Array<string>;
		/** Filter by SKU IDs. */
		skuId?: Array<string>;
		/** Filter by inventory serial numbers. */
		serialNumber?: Array<string>;
		/** Field to sort by (createdAt, updatedAt, warehouse, status, submittedBy). */
		sortBy?: string;
		/** Sort direction (ASC, DESC). */
		sortDirection?: string;
	};
	'inventoryOrders.update': {
		inventoryOrderId: string;
		/** New warehouse for the order. Writable only when status is SUBMITTED. */
		warehouseId?: string;
		/** New region. Writable only when status is SUBMITTED. */
		regionId?: string;
		/** Customer PO number. Writable when status is SUBMITTED, PROCESSING, or SHIPPED. Send an explicit JSON null to clear the existing value; omit the key to leave it unchanged. */
		customerPoNumber?: string | null;
		/** Billing type. Writable only when status is SUBMITTED. */
		billingType?: 'SUBSCRIPTION' | 'PURCHASED';
		/** Optional list of item changes. Omit the key to leave items unchanged. Sending an empty array returns 409 (orders must keep at least one active line). */
		items?: Array<FirstbasePublicAPIPatchInventoryOrderItemInput>;
	};
	'inventoryTags.add': {
		/** The Inventory ID to add the tags to */
		inventoryId: string;
		/** Set of labels to be added as tags */
		labels: Array<string>;
	};
	'inventoryTags.remove': {
		/** The Inventory ID to remove the tag from */
		inventoryId: string;
		/** The Tag ID to remove */
		tagId: string;
	};
	'newJoiners.getStats': {
		/** Free-text search across name and email */
		searchString?: string;
		/** Filter by equipment readiness: NOT_STARTED, ORDER_PLACED, READY */
		equipmentReadiness?: Array<'NOT_STARTED' | 'ORDER_PLACED' | 'READY'>;
		/** Filter by urgency: ON_TRACK, AT_RISK, LATE */
		urgency?: Array<'ON_TRACK' | 'AT_RISK' | 'LATE'>;
		/** Filter by ISO country codes */
		countryCodes?: Array<string>;
		/** Filter by provisioning outcome: ON_TIME, LATE */
		provisioningOutcome?: Array<'ON_TIME' | 'LATE'>;
		/** Start date lower bound (ISO-8601). When omitted, a default 60-day lookback floor is applied. Supply explicitly to widen the window. */
		startDateFrom?: string;
		/** Start date upper bound (ISO-8601) */
		startDateTo?: string;
		/** Filter by person status: INVITED, ACTIVE, INACTIVE, etc. */
		userStatus?: Array<
			| 'INVITED'
			| 'ACTIVE'
			| 'INACTIVE'
			| 'DELETED'
			| 'OFFBOARDING'
			| 'CANNOT_REACTIVATE'
		>;
		/** Filter by procurement method: WAREHOUSE, DROPSHIP, MIXED */
		procurementMethod?: Array<'DROPSHIP' | 'MIXED' | 'WAREHOUSE'>;
	};
	'newJoiners.list': {
		/** Page number (1-based) */
		page?: number;
		/** Page size (1–200) */
		size?: number;
		/** Sort field: startDate, urgency, equipmentReadiness, employee, country, personStatus, estimatedDeliveryDate, reminderCount, lastReminderSentAt, provisioningOutcome, orderDate */
		sortBy?: string;
		/** Sort direction (ASC, DESC) */
		sortDirection?: string;
		/** Free-text search across name and email */
		searchString?: string;
		/** Filter by equipment readiness: NOT_STARTED, ORDER_PLACED, READY */
		equipmentReadiness?: Array<'NOT_STARTED' | 'ORDER_PLACED' | 'READY'>;
		/** Filter by urgency: ON_TRACK, AT_RISK, LATE */
		urgency?: Array<'ON_TRACK' | 'AT_RISK' | 'LATE'>;
		/** Filter by ISO country codes */
		countryCodes?: Array<string>;
		/** Filter by provisioning outcome: ON_TIME, LATE */
		provisioningOutcome?: Array<'ON_TIME' | 'LATE'>;
		/** Start date lower bound (ISO-8601). When omitted, a default 60-day lookback floor is applied. Supply explicitly to widen the window. */
		startDateFrom?: string;
		/** Start date upper bound (ISO-8601) */
		startDateTo?: string;
		/** Filter by person status: INVITED, ACTIVE, INACTIVE, etc. */
		userStatus?: Array<
			| 'INVITED'
			| 'ACTIVE'
			| 'INACTIVE'
			| 'DELETED'
			| 'OFFBOARDING'
			| 'CANNOT_REACTIVATE'
		>;
		/** Filter by procurement method: WAREHOUSE, DROPSHIP, MIXED */
		procurementMethod?: Array<'DROPSHIP' | 'MIXED' | 'WAREHOUSE'>;
	};
	'newJoiners.remind': {
		personId: string;
		/** Optional person ID of the sender for audit purposes. When omitted, sent_by_person_id is recorded as null (triggered via API). */
		senderPersonId?: string | null;
	};
	'offices.get': {
		id: string;
	};
	'offices.list': {
		/** The page number to request (1 based) */
		page?: number;
		/** The number of results to return in a page */
		size?: number;
	};
	'offices.update': {
		officeId: string;
		/** Office name */
		name?: string;
		/** Office contact name */
		contactName?: string;
		/** Office address (full replace when present) */
		address?: FirstbaseUpdateAddressInput;
		/** Set to false to soft-delete the office. Must be a boolean if present; null is invalid. Reactivation (true) is not supported. */
		active?: boolean;
	};
	'orders.approve': {
		orderId: string;
		/** Optional person ID to record as the approver */
		approvedByPersonId?: string;
	};
	'orders.create': {
		/** The shipping address for the order. If not provided, it will be auto-resolved from the deliverToOffice address, the person's address (personId), or the office's address (officeId) — in that priority order. */
		shippingAddress?: FirstbasePublicAPICreateShippingAddressInput;
		/** The ID of the person receiving the order. Either this or `officeId` must be set, but not both. */
		personId?: string | null;
		/** The ID of the office receiving the order. Either this or `personId` must be set, but not both. */
		officeId?: string | null;
		/** The ID of the person to whom the order should be delivered. Used to auto-resolve the shipping address when shippingAddress is not provided. */
		deliverToPersonId?: string | null;
		/** The ID of the office to which the order should be delivered. Used to auto-resolve the shipping address when shippingAddress is not provided. */
		deliverToOfficeId?: string | null;
		/** A list of SKUs (items) to include in the order. At least one of `skus` or `productGroupIds` must be non-empty. */
		skus?: Array<FirstbasePublicAPISkuInformationInput>;
		/** Product-group bundle UUIDs to order. Each expands to SKU lines with the same fulfillability rules as the admin UI (required unfulfillable blocks; optional drops). At least one of `skus` or `productGroupIds` must be non-empty. Requires the product-groups-bundles feature flag. */
		productGroupIds?: Array<string>;
	};
	'orders.decline': {
		orderId: string;
	};
	'orders.get': {
		orderId: string;
	};
	'orders.list': {
		/** The page number to request (1 based) */
		page?: number;
		/** The number of results to return in a page */
		size?: number;
		/** The ID of the person to return orders for */
		personId?: string;
		/** UTC Date-time to filter orders created after (ISO-8601 without timezone) */
		startDate?: string;
		/** UTC Date-time to filter orders created before (ISO-8601 without timezone) */
		endDate?: string;
		/** Filter by order statuses */
		status?: Array<
			| 'AWAITING_APPROVAL'
			| 'ORDERED'
			| 'PROCESSING'
			| 'ORDERED_NOT_SHIPPED'
			| 'SHIPPED'
			| 'COMPLETED'
			| 'PARTIALLY_SHIPPED'
			| 'DECLINED'
			| 'AWAITING_DELIVERY_SCHEDULING'
			| 'DELIVERY_SCHEDULED'
			| 'DELIVERED'
			| 'ACTIVATED'
			| 'NONE'
			| 'APPROVED'
			| 'AWAITING_FULFILLMENT'
			| 'ACTION_REQUIRED'
			| 'PENDING'
			| 'RETURN_KIT_SENT'
			| 'RETURN_KIT_DELIVERED'
			| 'RETURN_KIT_SENT_BACK'
			| 'RECEIVED_IN_WAREHOUSE'
			| 'RETURNED'
			| 'NOT_RETURNED'
			| 'OUT_FOR_DELIVERY'
			| 'DELIVERY_EXCEPTION'
			| 'SUBMITTED'
			| 'CANCELLED'
			| 'CONFIRMED'
			| 'NOT_COMPLETED'
			| 'PARTIALLY_COMPLETED'
		>;
		/** Filter by earliest expected-by date (requires expectedByTo) */
		expectedByFrom?: string;
		/** Filter by latest expected-by date (requires expectedByFrom) */
		expectedByTo?: string;
		/** UTC Date-time to filter orders last updated at or after (ISO-8601, trailing 'Z' accepted). If updatedAtTo is omitted, the current time is used as the end of the range. */
		updatedAtFrom?: string;
		/** UTC Date-time to filter orders last updated at or before (ISO-8601, trailing 'Z' accepted). Requires updatedAtFrom. */
		updatedAtTo?: string;
		/** Filter by package slug */
		packageSlug?: Array<string>;
		/** Filter by person IDs who submitted the order */
		submittedBy?: Array<string>;
		/** Filter by person IDs who approved the order */
		approvedBy?: Array<string>;
		/** Filter by destination country codes */
		country?: Array<string>;
		/** Filter by recipient type (PERSON, OFFICE) */
		recipientType?: 'PERSON' | 'OFFICE';
		/** Filter by delivery location type (corresponds to the FE 'Delivery location' toggle on the Orders page, where PERSON is shown to users as 'Employee'). Allowed values: PERSON, OFFICE. */
		deliveryLocation?: 'PERSON' | 'OFFICE' | 'PERSON' | 'OFFICE';
		/** Filter by vendor SKUs */
		vendorSku?: Array<string>;
		/** Filter by SKU IDs */
		skuId?: Array<string>;
		/** Filter by serial numbers */
		serialNumber?: Array<string>;
		/** Field to sort by */
		sortBy?: string;
		/** Sort direction (ASC, DESC) */
		sortDirection?: string;
	};
	'orders.update': {
		orderId: string;
		/** When present, declares how order lines should look after this update (must contain at least one item). Lines that include `id` are kept for in-place edits (expedited / preferred condition) unless `cancelled` is true. Lines without `id` are treated as additions. Existing lines whose `id` is… */
		products?: Array<FirstbasePublicAPIPatchOrderItemInput>;
		/** New shipping address (full replace). */
		shippingAddress?: FirstbasePublicAPIUpdateShippingAddressInput;
		/** Deliver-to person ID. Mutually exclusive with deliverToOfficeId when both are non-null. Omit to leave unchanged; explicit null is accepted but does not clear an existing deliver-to target. */
		deliverToPersonId?: string | null;
		/** Deliver-to office ID. Mutually exclusive with deliverToPersonId when both are non-null. Omit to leave unchanged; explicit null is accepted but does not clear an existing deliver-to target. */
		deliverToOfficeId?: string | null;
		/** Set to CANCELLED to cancel the entire order. Only CANCELLED is accepted. Omit the field to leave status unchanged; explicit null is invalid. */
		status?: 'CANCELLED';
	};
	'packageNotes.update': {
		slug: string;
		noteId: string;
		/** Package note text */
		note?: string;
		/** Set to false to deactivate the note. Must be a boolean if present; null is invalid. */
		active?: boolean;
	};
	'packages.create': {
		/** Display name of the package */
		name: string;
		/** Optional employee-facing instructions shown at order time (max 2000 characters). */
		instructions?: string;
		/** SKU UUIDs included in this package (legacy flat SKU path). */
		skuIds?: Array<string>;
		/** Per-SKU region lines for the package (vendorCode, vendorSku, regionIds). */
		skuLines?: Array<FirstbasePackageSkuLineV2RequestInput>;
		/** Bundle references to assign on create. Each entry is a product group id (BUNDLE type) and display sortOrder. Omit to create with no bundle lines. */
		bundleRefs?: Array<FirstbasePackageBundleRefV2RequestInput>;
		/** Nested package settings and category quantity rules. Use `rules.package` for order/approval/justification/delivery and `rules.categories` for per-category quantity rules. */
		rules?: FirstbasePackageRulesV2CreateRequestInput;
		/** Used-equipment preferences per category (e.g. NEW_ONLY, used-first, in-stock-only). Omit to create with no preferences. */
		usedEquipmentPreferences?: Array<FirstbasePublicAPIPatchUsedEquipmentPrefRequestInput>;
	};
	'packages.duplicate': {
		slug: string;
	};
	'packages.get': {
		slug: string;
	};
	'packages.list': {
		page?: number;
		size?: number;
		name?: string;
		active?: boolean;
		itCloset?: boolean;
		automaticOrder?: boolean;
		approvalRequired?: boolean;
		deliverySetting?: 'PERSON' | 'OFFICE' | 'FLEXIBLE';
		regionId?: string;
		brands?: Array<string>;
		categories?: Array<string>;
		sort?: string;
		sortDirection?: string;
	};
	'packages.update': {
		slug: string;
		/** Package name */
		name?: string;
		/** Set to false to soft-delete the package */
		active?: boolean;
		/** Per-SKU region lines. Omitted means no change; present list replaces stored lines. */
		skuLines?: Array<FirstbasePackageSkuLineV2RequestInput>;
		/** Bundle references. Omitted means no change; present list replaces stored bundle lines; empty list clears all bundle refs. */
		bundleRefs?: Array<FirstbasePackageBundleRefV2RequestInput>;
		/** Employee-facing instructions shown at order time. Omit to leave unchanged; send null or a blank string to clear; a non-blank value creates or updates the package's instruction text. */
		instructions?: string;
		/** Used-equipment preferences per category (e.g. NEW_ONLY, used-first, in-stock-only). Omit to leave unchanged. */
		usedEquipmentPreferences?: Array<FirstbasePublicAPIPatchUsedEquipmentPrefRequestInput>;
		/** Nested rules. Omitted means no change to package settings or categories. See type description for partial-update semantics. */
		rules?: FirstbasePackageRulesV2PatchRequestInput;
	};
	'people.create': {
		/** Comma-separated SCIM defined attributes to be returned. Required attributes are always returned */
		attributes?: string;
		/** Comma-separated SCIM defined attributes to be excluded. Required attributes cannot be excluded */
		excludedAttributes?: string;
		/** A physical mailing address for this user. If multiple addresses are present, the element that will be used as the user's Firstbase address will be selected by the following precedence: type `home` marked as `primary`, the first `home` address, the `primary` address, otherwise the first provided… */
		addresses: Array<FirstbaseAddressInput>;
		/** The userName must match the `primary` email address. */
		userName: string;
		/** Email addresses for the user. If multiple addresses are present, the `primary` will be used, otherwise the first element will be the user's Firstbase primary email AND userName. */
		emails: Array<FirstbaseEmailInput>;
		/** The components of the user's name. */
		name: FirstbaseNameInput;
		/** Phone numbers for the user. The value SHOULD be specified according to the format defined in [RFC3966], e.g., 'tel:+1-201-555-0123' If multiple phone numbers are present, the `primary` otherwise the first element will be the user's Firstbase phone number. */
		phoneNumbers?: Array<FirstbasePhoneNumberInput>;
		/** Firstbase onboarding attributes for the user (package, start date, status, CPF, activation, notification preference). */
		'urn:ietf:params:scim:schemas:extension:firstbase:1.0:User': FirstbaseFirstbaseUserInput;
		/** The schemas defining the attributes of the resources. */
		schemas: Array<string>;
	};
	'people.delete': {
		/** Unique id of the user */
		id: string;
		/** When true (default), the user must confirm their shipping address before the return is fulfilled. Set to false to skip address confirmation and proceed with offboarding immediately. */
		addressValidationNeeded?: boolean;
	};
	'people.get': {
		/** Unique id of the user */
		id: string;
		/** Comma-separated SCIM defined attributes to be returned. Required attributes are always returned */
		attributes?: string;
		/** Comma-separated SCIM defined attributes to be excluded. Required attributes cannot be excluded */
		excludedAttributes?: string;
	};
	'people.list': {
		/** Fetch user with a given name or email address using SCIM operators Examples: emails.value eq "test@email.com" name.givenName eq "James" and name.familyName eq "Bond" */
		filter?: string;
		/** The 1-based start index of the first user to be returned */
		startIndex?: number;
		/** The number of users to be returned. A maximum of 50 users will be returned in a page. */
		count?: number;
		/** Comma-separated SCIM defined attributes to be returned. Required attributes are always returned */
		attributes?: string;
		/** Comma-separated SCIM defined attributes to be excluded. Required attributes cannot be excluded */
		excludedAttributes?: string;
	};
	'people.offboard': {
		personId: string;
		/** Employee's last working date. */
		personLastDate: string;
		/** How the equipment will be returned. */
		returnType: 'SHIP_TO_FIRSTBASE' | 'SHIP_TO_OFFICE' | 'DROPPED_TO_OFFICE';
		/** Office ID. Required for SHIP_TO_OFFICE and DROPPED_TO_OFFICE return types. */
		officeId?: string | null;
		/** Equipment to be returned or dropped off at the office. Behavior depends on returnType: ship paths create a return order; DROPPED_TO_OFFICE assigns inventory to officeId. Every eligible inventory item must appear in exactly one of itemsToReturn or itemsToNotReturn. Must-return (Firstbase-supplied… */
		itemsToReturn?: Array<FirstbaseOffboardItemToReturnInput> | null;
		/** Equipment NOT being returned (with deploy reasons). Every eligible inventory item must appear in exactly one of itemsToReturn or itemsToNotReturn. */
		itemsToNotReturn?: Array<FirstbaseOffboardItemToNotReturnInput> | null;
		/** Confirmed shipping address. Only allowed when addressValidationNeeded=false with a ship return type (SHIP_TO_FIRSTBASE/SHIP_TO_OFFICE) that has itemsToReturn. When supplied it overwrites the person's stored home address and is used for the return order. phoneNumber is optional; when omitted the… */
		address?: FirstbaseOffboardAddressInfoInput;
		/** When true (default), employee confirms shipping address before the return kit is sent. When false, the return order is auto-confirmed using the admin-supplied address; if there are no items to return, the person transitions directly to INACTIVE. */
		addressValidationNeeded?: boolean;
	};
	'people.reactivate': {
		personId: string;
	};
	'people.replace': {
		/** Comma-separated SCIM defined attributes to be returned. Required attributes are always returned */
		attributes?: string;
		/** Comma-separated SCIM defined attributes to be excluded. Required attributes cannot be excluded */
		excludedAttributes?: string;
		id: string;
		/** A physical mailing address for this user. If multiple addresses are present, the element that will be used as the user's Firstbase address will be selected by the following precedence: type `home` marked as `primary`, the first `home` address, the `primary` address, otherwise the first provided… */
		addresses: Array<FirstbaseAddressInput>;
		/** The userName must match the `primary` email address. */
		userName: string;
		/** Email addresses for the user. If multiple addresses are present, the `primary` will be used, otherwise the first element will be the user's Firstbase primary email AND userName. */
		emails: Array<FirstbaseEmailInput>;
		/** The components of the user's name. */
		name: FirstbaseNameInput;
		/** Phone numbers for the user. The value SHOULD be specified according to the format defined in [RFC3966], e.g., 'tel:+1-201-555-0123' If multiple phone numbers are present, the `primary` otherwise the first element will be the user's Firstbase phone number. */
		phoneNumbers?: Array<FirstbasePhoneNumberInput>;
		/** Firstbase onboarding attributes for the user (package, start date, status, CPF, activation, notification preference). */
		'urn:ietf:params:scim:schemas:extension:firstbase:1.0:User': FirstbaseFirstbaseUserInput;
		/** The schemas defining the attributes of the resources. */
		schemas: Array<string>;
	};
	'people.sendEmail': {
		personId: string;
		/** The type of email action to trigger. RESEND_ACTIVATION: resend activation email to an INVITED person. RESEND_OFFBOARDING: resend the arrange-return email to a person in OFFBOARDING status. SEND_PLATFORM_INVITE: send a platform access invite to an ACTIVE person without a platform account. */
		emailType:
			| 'RESEND_ACTIVATION'
			| 'RESEND_OFFBOARDING'
			| 'SEND_PLATFORM_INVITE';
	};
	'regions.get': {
		id: string;
		/** When true, the region includes its enabled countries as `countries` (id, countryCode, name) */
		includeCountries?: boolean;
	};
	'regions.list': {
		page?: number;
		size?: number;
		name?: string;
		regionCode?: string;
		/** When true, each region includes its enabled countries as `countries` (id, countryCode, name) */
		includeCountries?: boolean;
	};
	'replacements.cancel': {
		replacementId: string;
	};
	'replacements.create': {
		/** ID of the person whose equipment is being replaced */
		personId: string;
		/** Items to return as part of the replacement */
		returnItems: Array<FirstbaseCreateReturnItemRequestInput>;
		/** The replacement order details (new equipment) */
		order: FirstbaseReplacementOrderRequestInput;
		/** Address for the return kit shipment. Required when requestAddressConfirmation is false (the default). Omit only when requestAddressConfirmation is true, in which case the person is prompted to confirm their address before the kit ships. If omitted and requestAddressConfirmation is false, the… */
		returnKitAddress?: FirstbaseCreateAddressRequestInput;
		/** Office ID for office returns. When set, items are returned to the office via SHIPMENT */
		officeId?: string;
		/** Whether to request address confirmation from the person before shipping the return kit */
		requestAddressConfirmation: boolean;
	};
	'replacements.get': {
		id: string;
	};
	'replacements.list': {
		/** The page number to request (1 based) */
		page?: number;
		/** The number of results to return in a page */
		size?: number;
		/** Filter by replacement order status (calculated from order and return statuses). */
		replacementOrderStatus?: Array<
			| 'SUBMITTED'
			| 'PROCESSING'
			| 'COMPLETED'
			| 'PARTIALLY_COMPLETED'
			| 'CANCELLED'
			| 'SUBMITTED'
			| 'PROCESSING'
			| 'COMPLETED'
			| 'PARTIALLY_COMPLETED'
			| 'CANCELLED'
		>;
		/** Filter by country codes */
		country?: Array<string>;
		/** Filter by person IDs who submitted the replacement */
		submittedBy?: Array<string>;
		/** Filter by the shipment order status of the replacement's linked order. */
		shipmentStatus?: Array<
			| 'AWAITING_APPROVAL'
			| 'ORDERED'
			| 'PROCESSING'
			| 'ORDERED_NOT_SHIPPED'
			| 'SHIPPED'
			| 'COMPLETED'
			| 'PARTIALLY_SHIPPED'
			| 'DECLINED'
			| 'AWAITING_DELIVERY_SCHEDULING'
			| 'DELIVERY_SCHEDULED'
			| 'DELIVERED'
			| 'ACTIVATED'
			| 'NONE'
			| 'APPROVED'
			| 'AWAITING_FULFILLMENT'
			| 'ACTION_REQUIRED'
			| 'PENDING'
			| 'RETURN_KIT_SENT'
			| 'RETURN_KIT_DELIVERED'
			| 'RETURN_KIT_SENT_BACK'
			| 'RECEIVED_IN_WAREHOUSE'
			| 'RETURNED'
			| 'NOT_RETURNED'
			| 'OUT_FOR_DELIVERY'
			| 'DELIVERY_EXCEPTION'
			| 'SUBMITTED'
			| 'CANCELLED'
			| 'CONFIRMED'
			| 'NOT_COMPLETED'
			| 'PARTIALLY_COMPLETED'
			| 'AWAITING_APPROVAL'
			| 'ORDERED'
			| 'PROCESSING'
			| 'ORDERED_NOT_SHIPPED'
			| 'SHIPPED'
			| 'COMPLETED'
			| 'PARTIALLY_SHIPPED'
			| 'DECLINED'
			| 'AWAITING_DELIVERY_SCHEDULING'
			| 'DELIVERY_SCHEDULED'
			| 'DELIVERED'
			| 'NONE'
			| 'APPROVED'
			| 'AWAITING_FULFILLMENT'
			| 'PENDING'
			| 'RETURN_KIT_DELIVERED'
			| 'RETURN_KIT_SENT_BACK'
			| 'RECEIVED_IN_WAREHOUSE'
			| 'RETURNED'
			| 'NOT_RETURNED'
			| 'OUT_FOR_DELIVERY'
			| 'DELIVERY_EXCEPTION'
			| 'SUBMITTED'
			| 'CANCELLED'
			| 'CONFIRMED'
			| 'NOT_COMPLETED'
			| 'PARTIALLY_COMPLETED'
		>;
		/** Filter by retrieval method (return kit) statuses. */
		returnKitStatus?: Array<
			| 'REQUESTED'
			| 'PROCESSED'
			| 'CANCELLED'
			| 'LABEL_CREATED'
			| 'SHIPPED'
			| 'DELIVERED'
			| 'SENT_BACK'
			| 'ARRIVED_AT_PROCESSING_FACILITY'
			| 'DELIVERY_EXCEPTION'
			| 'NOT_PROCESSED'
			| 'PARTIALLY_PROCESSED'
			| 'SCHEDULING_PICK_UP'
			| 'REQUESTED'
			| 'PROCESSED'
			| 'CANCELLED'
			| 'LABEL_CREATED'
			| 'SHIPPED'
			| 'DELIVERED'
			| 'SENT_BACK'
			| 'ARRIVED_AT_PROCESSING_FACILITY'
			| 'DELIVERY_EXCEPTION'
			| 'NOT_PROCESSED'
			| 'PARTIALLY_PROCESSED'
			| 'SCHEDULING_PICK_UP'
		>;
		/** Filter by vendor SKUs */
		vendorSku?: Array<string>;
		/** Filter by SKU IDs */
		skuId?: Array<string>;
		/** Filter by serial numbers */
		serialNumber?: Array<string>;
		/** Filter replacements created after this date (ISO-8601) */
		startDate?: string;
		/** Filter replacements created before this date (ISO-8601) */
		endDate?: string;
		/** Field to sort by (createdAt, country, person, status) */
		sortBy?: string;
		/** Sort direction (ASC, DESC) */
		sortDirection?: string;
	};
	'returnItems.update': {
		returnOrderId: string;
		/** One or more item updates. All items must belong to the path return order. */
		items: Array<FirstbasePublicAPIPatchReturnOrderItemInput>;
	};
	'returns.cancel': {
		returnOrderId: string;
	};
	'returns.create': {
		/** ID of the person the return is for */
		personId: string;
		/** Items to include in the return */
		returnItems: Array<FirstbaseCreateReturnItemRequestInput>;
		/** Address for the return kit shipment. Required when requestAddressConfirmation is false (the default). Omit only when requestAddressConfirmation is true, in which case the person is prompted to confirm their address before the kit ships. */
		returnKitAddress?: FirstbaseCreateAddressRequestInput;
		/** Office ID to return equipment to. When provided, returnTo is set to OFFICE and returnMethod is forced to SHIPMENT */
		officeId?: string;
		/** Whether to request address confirmation from the person before shipping the return kit */
		requestAddressConfirmation: boolean;
	};
	'returns.get': {
		id: string;
		includeShipment?: boolean;
	};
	'returns.list': {
		/** The page number to request (1 based) */
		page?: number;
		/** The number of results to return in a page */
		size?: number;
		/** The list of persons that will be returned */
		personIDs?: Array<string>;
		/** Include shipment data in the response */
		includeShipment?: boolean;
		/** UTC Date-time to filter orders created after (ISO-8601 without timezone). If endDate is omitted, the current time is used as the end of the range. */
		startDate?: string;
		/** UTC Date-time to filter orders created before (ISO-8601 without timezone). Only applied together with startDate. */
		endDate?: string;
		/** Filter by the return order's status. */
		status?: Array<
			| 'PENDING'
			| 'PROCESSING'
			| 'COMPLETED'
			| 'RETURN_KIT_SENT'
			| 'RETURN_KIT_DELIVERED'
			| 'RETURN_KIT_SENT_BACK'
			| 'RECEIVED_IN_WAREHOUSE'
			| 'RETURNED'
			| 'NOT_RETURNED'
			| 'SUBMITTED'
			| 'CANCELLED'
			| 'NONE'
			| 'CONFIRMED'
			| 'PARTIALLY_COMPLETED'
			| 'NOT_COMPLETED'
			| 'PENDING'
			| 'PROCESSING'
			| 'COMPLETED'
			| 'RETURN_KIT_DELIVERED'
			| 'RETURN_KIT_SENT_BACK'
			| 'RECEIVED_IN_WAREHOUSE'
			| 'RETURNED'
			| 'NOT_RETURNED'
			| 'SUBMITTED'
			| 'CANCELLED'
			| 'NONE'
			| 'CONFIRMED'
			| 'PARTIALLY_COMPLETED'
			| 'NOT_COMPLETED'
		>;
		/** Filter by retrieval method (return kit) statuses. */
		returnKitStatus?: Array<
			| 'REQUESTED'
			| 'PROCESSED'
			| 'CANCELLED'
			| 'LABEL_CREATED'
			| 'SHIPPED'
			| 'DELIVERED'
			| 'SENT_BACK'
			| 'ARRIVED_AT_PROCESSING_FACILITY'
			| 'DELIVERY_EXCEPTION'
			| 'NOT_PROCESSED'
			| 'PARTIALLY_PROCESSED'
			| 'SCHEDULING_PICK_UP'
			| 'REQUESTED'
			| 'PROCESSED'
			| 'CANCELLED'
			| 'LABEL_CREATED'
			| 'SHIPPED'
			| 'DELIVERED'
			| 'SENT_BACK'
			| 'ARRIVED_AT_PROCESSING_FACILITY'
			| 'DELIVERY_EXCEPTION'
			| 'NOT_PROCESSED'
			| 'PARTIALLY_PROCESSED'
			| 'SCHEDULING_PICK_UP'
		>;
		/** Filter by person IDs who submitted the return */
		submittedBy?: Array<string>;
		/** Filter by shipping address country codes */
		country?: Array<string>;
		/** Filter by office IDs (order's owning office) */
		officeId?: Array<string>;
		/** Filter by vendor SKUs */
		vendorSku?: Array<string>;
		/** Filter by SKU IDs */
		skuId?: Array<string>;
		/** Filter by inventory serial numbers */
		serialNumber?: Array<string>;
		/** Filter by the return's delivery location (corresponds to the FE 'Delivery location' multi-select on the Returns page). Allowed values: FIRSTBASE, OFFICE, MULTIPLE. */
		deliveryLocation?: Array<
			'OFFICE' | 'FIRSTBASE' | 'MULTIPLE' | 'FIRSTBASE' | 'OFFICE' | 'MULTIPLE'
		>;
		/** Start of the inclusive date range applied to the associated person's Last Day. Must be sent together with lastDayEnd. Returns whose person has no Last Day are excluded. */
		lastDayStart?: string;
		/** End of the inclusive date range applied to the associated person's Last Day. Must be sent together with lastDayStart. Returns whose person has no Last Day are excluded. */
		lastDayEnd?: string;
		/** Field to sort by (createdAt, updatedAt, country, deliveryLocation, status, person) */
		sortBy?: string;
		/** Sort direction (ASC, DESC) */
		sortDirection?: string;
	};
	'shipmentNotices.cancel': {
		shipmentNoticeId: string;
	};
	'shipmentNotices.create': {
		/** ID of the destination Firstbase warehouse where the equipment will be delivered */
		warehouse_id: string;
		/** Origin of the shipment: SUPPLIER (from a vendor/manufacturer) or OFFICE (from one of the organization's offices) */
		source_type: 'SUPPLIER' | 'OFFICE';
		/** Physical condition of the items being shipped (NEW or USED) */
		condition: 'NEW' | 'USED';
		/** Purchase order number from the organization's procurement system. Required when source_type is SUPPLIER. */
		purchase_order_number?: string;
		/** List of individual shipment packages, each with tracking info and item details */
		shipments: Array<FirstbaseShipmentRequestInput>;
	};
	'shipmentNotices.get': {
		id: string;
	};
	'shipmentNotices.list': {
		/** The page number to request (1 based) */
		page?: number;
		/** The number of results to return in a page */
		size?: number;
		/** Filter by shipment notice order statuses */
		status?: Array<
			| 'SUBMITTED'
			| 'PROCESSING'
			| 'COMPLETED'
			| 'PARTIALLY_COMPLETED'
			| 'NOT_COMPLETED'
			| 'CANCELLED'
		>;
		/** Filter by shipment notice order conditions */
		condition?: Array<'NEW' | 'USED'>;
		/** Filter by source types */
		source?: Array<'SUPPLIER' | 'OFFICE'>;
		/** Filter by destination warehouse IDs */
		shipToWarehouse?: Array<string>;
		/** Filter by vendor / brand codes */
		brand?: Array<string>;
		/** Filter by category codes */
		category?: Array<string>;
		/** Filter by purchase order numbers */
		poNumber?: Array<string>;
		/** Filter by vendor SKUs */
		vendorSku?: Array<string>;
		/** Filter by SKU IDs */
		skuId?: Array<string>;
		/** Filter by serial numbers of received inventory items */
		serialNumber?: Array<string>;
		/** Order date range start (ISO-8601) */
		orderDateFrom?: string;
		/** Order date range end (ISO-8601) */
		orderDateTo?: string;
		/** Sort field (createdAt, updatedAt, warehouse, status, submittedBy) */
		sortBy?: string;
		/** Sort direction (ASC, DESC) */
		sortDirection?: string;
	};
	'shipmentNotices.update': {
		shipmentNoticeId: string;
		/** New warehouse ID for the shipment notice. Only editable when the shipment notice is editable. */
		warehouseId?: string;
		/** New condition. Only editable when shipment notice sourceType is OFFICE; rejected for any other source type. */
		condition?: 'NEW' | 'USED';
		/** New purchase order number. */
		purchaseOrderNumber?: string;
		/** Per-package instructions. Omit to leave packages unchanged. Send `{id, delete: true}` to remove a package. Send `{...without id...}` to add a new package (only allowed when the shipment notice itself is editable). Send `{id, ...fields...}` to update a package (only allowed when that package is… */
		shipmentNoticePackages?: Array<FirstbasePatchShipmentNoticeShipmentRequestInput>;
	};
	'shipments.list': {
		/** One or more carrier tracking numbers to look up (required) */
		trackingNumbers: Array<string>;
		/** Page number to return (1-based, default: 1) */
		page?: number;
		/** Number of results per page (default: 10) */
		size?: number;
	};
	'skus.get': {
		/** The unique ID of the SKU to retrieve */
		skuId: string;
	};
	'skus.list': {
		/** Page number to return (1-based, default: 1) */
		page?: number;
		/** Number of results per page (default: 100, max: 100) */
		size?: number;
		/** Filter by one or more category codes (e.g. COMPUTER, MONITOR) */
		categories?: Array<string>;
	};
	'warehouses.get': {
		id: string;
	};
	'warehouses.list': {
		page?: number;
		size?: number;
		countryCode?: string;
	};
};

export type FirstbaseOperationOutputs = {
	'assets.create': FirstbaseAssetResponse;
	'brands.list': FirstbasePageDTO;
	'bundles.archive': FirstbaseBundle;
	'bundles.create': FirstbaseBundle;
	'bundles.duplicate': FirstbaseBundle;
	'bundles.get': FirstbaseBundle;
	'bundles.list': Array<FirstbaseBundle>;
	'bundles.replace': FirstbaseBundle;
	'bundles.resolve': FirstbaseBundleResolve;
	'carriers.list': Array<FirstbaseCarrierTypeDto>;
	'categories.list': FirstbasePageDTO;
	'dispositionAssets.list': Array<FirstbaseInventory>;
	'dispositionRequests.create': Array<FirstbaseITADRequest>;
	'dispositionRequests.get': FirstbaseITADRequest;
	'dispositionRequests.list': Array<FirstbaseITADRequest>;
	'inventory.get': FirstbaseInventory;
	'inventory.list': Array<FirstbaseInventory>;
	'inventory.update': FirstbaseInventory;
	'inventoryLevels.create': FirstbaseInventoryLevelResponse;
	'inventoryLevels.delete': {
		/** Firstbase accepted the call; it answered with no body. */
		success: true;
	};
	'inventoryLevels.list': Array<FirstbaseInventoryLevelResponse>;
	'inventoryLevels.update': FirstbaseInventoryLevelResponse;
	'inventoryOrders.cancel': {
		/** Firstbase accepted the call; it answered with no body. */
		success: true;
	};
	'inventoryOrders.create': FirstbaseInventoryOrderResponse;
	'inventoryOrders.get': FirstbaseInventoryOrderResponse;
	'inventoryOrders.list': Array<FirstbaseInventoryOrderResponse>;
	'inventoryOrders.update': FirstbaseInventoryOrderResponse;
	'inventoryTags.add': Array<FirstbaseInventoryTag>;
	'inventoryTags.remove': FirstbaseInventoryTag;
	'newJoiners.getStats': FirstbasePublicAPINewJoinerStatsResponse;
	'newJoiners.list': Array<FirstbasePublicAPINewJoinerRowResponse>;
	'newJoiners.remind': {
		/** Firstbase accepted the call; it answered with no body. */
		success: true;
	};
	'offices.get': FirstbaseOfficeResponse;
	'offices.list': Array<FirstbaseOfficeResponse>;
	'offices.update': FirstbaseOfficeResponse;
	'orders.approve': FirstbasePublicAPIGetOrderResponse;
	'orders.create': FirstbasePublicAPICreateOrderResponse;
	'orders.decline': FirstbasePublicAPIGetOrderResponse;
	'orders.get': FirstbasePublicAPIGetOrderResponse;
	'orders.list': Array<FirstbasePublicAPIGetOrderResponse>;
	'orders.update': FirstbasePublicAPIGetOrderResponse;
	'packageNotes.update': FirstbaseGetPackageResponse;
	'packages.create': FirstbasePackageV2DetailResponse;
	'packages.duplicate': FirstbaseGetPackageResponse;
	'packages.get': FirstbasePackageV2DetailResponse;
	'packages.list': Array<FirstbasePackageV2SummaryResponse>;
	'packages.update': FirstbasePackageV2DetailResponse;
	'people.create': FirstbaseUserSchema;
	'people.delete': {
		/** Firstbase accepted the call; it answered with no body. */
		success: true;
	};
	'people.get': FirstbaseUserSchema;
	'people.list': FirstbaseUsersSchema;
	'people.offboard': FirstbasePerson;
	'people.reactivate': FirstbasePerson;
	'people.replace': FirstbaseUserSchema;
	'people.sendEmail': {
		/** Firstbase accepted the call; it answered with no body. */
		success: true;
	};
	'regions.get': FirstbaseRegionResponseDto;
	'regions.list': FirstbasePageDTO;
	'replacements.cancel': {
		/** Firstbase accepted the call; it answered with no body. */
		success: true;
	};
	'replacements.create': FirstbasePublicAPICreateReplacementResponse;
	'replacements.get': FirstbasePublicAPIGetReplacementResponse;
	'replacements.list': Array<FirstbasePublicAPIGetReplacementResponse>;
	'returnItems.update': FirstbasePublicAPIPatchReturnOrderItemsResponse;
	'returns.cancel': {
		/** Firstbase accepted the call; it answered with no body. */
		success: true;
	};
	'returns.create': FirstbaseReturnOrderInfo;
	'returns.get': FirstbaseReturnOrderInfo;
	'returns.list': Array<FirstbaseReturnOrderInfo>;
	'shipmentNotices.cancel': {
		/** Firstbase accepted the call; it answered with no body. */
		success: true;
	};
	'shipmentNotices.create': FirstbaseShipmentNoticeResponse;
	'shipmentNotices.get': FirstbaseShipmentNoticeOrderResponseV1;
	'shipmentNotices.list': Array<FirstbaseShipmentNoticeOrderResponseV1>;
	'shipmentNotices.update': FirstbaseShipmentNoticeOrderResponseV1;
	'shipments.list': Array<FirstbasePaginatedShipmentDetailsDto>;
	'skus.get': FirstbaseSimplifiedProductItemDTO;
	'skus.list': Array<FirstbaseSimplifiedProductItemDTO>;
	'warehouses.get': FirstbaseWarehouseResponseDto;
	'warehouses.list': FirstbasePageDTO;
};
