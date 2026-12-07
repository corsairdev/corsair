// Generated from Lightspeed Retail's OpenAPI spec (https://x-series-api.lightspeedhq.com/v2026.10/reference/getretailer,
// fetched 2026-12-08); lightspeedretail-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type LightspeedRetailJsonValue =
	| null
	| boolean
	| number
	| string
	| LightspeedRetailJsonValue[]
	| { [key: string]: LightspeedRetailJsonValue | undefined };

export const LIGHTSPEEDRETAIL_OPERATION_IDS = [
	'auditlogEvents.list',
	'brands.create',
	'brands.delete',
	'brands.get',
	'brands.list',
	'brands.update',
	'buttonLayouts.get',
	'buttonLayouts.list',
	'channelRequests.get',
	'channelRequests.getsinglerequesttext',
	'channelRequests.list',
	'channels.list',
	'consignments.create',
	'consignments.createBulk',
	'consignments.createProducts',
	'consignments.delete',
	'consignments.deleteProducts',
	'consignments.get',
	'consignments.list',
	'consignments.listProducts',
	'consignments.listTotals',
	'consignments.update',
	'consignments.updateProducts',
	'customInventoryAdjustmentReasons.create',
	'customInventoryAdjustmentReasons.list',
	'customInventoryAdjustmentReasons.update',
	'customerGroups.create',
	'customerGroups.createCustomers',
	'customerGroups.deleteManyCustomers',
	'customerGroups.get',
	'customerGroups.list',
	'customerGroups.listCustomers',
	'customerGroups.update',
	'customerTaxes.createBulk',
	'customerTaxes.list',
	'customers.create',
	'customers.createAddresses',
	'customers.createContactChannels',
	'customers.createContactChannelsDefault',
	'customers.delete',
	'customers.deleteAddresses',
	'customers.deleteContactChannels',
	'customers.get',
	'customers.getAddresses',
	'customers.getContactChannels',
	'customers.list',
	'customers.listAddresses',
	'customers.listContactChannels',
	'customers.update',
	'customers.updateAddresses',
	'customers.updateContactChannels',
	'customers.updatecustomercontactchannel',
	'discount.create',
	'fulfillments.createFulfill',
	'fulfillments.createPack',
	'fulfillments.createPick',
	'fulfillments.list',
	'fulfillments.listHistory',
	'fulfillments.postfulfillsale',
	'giftCards.create',
	'giftCards.createTransactions',
	'giftCards.deleteById',
	'giftCards.deleteByNumber',
	'giftCards.deleteTransactions',
	'giftCards.getById',
	'giftCards.getByNumber',
	'giftCards.getTransactions',
	'giftCards.list',
	'inventory.create',
	'inventory.createReorderPoints',
	'inventory.get',
	'inventoryLevels.create',
	'inventoryLevels.get',
	'loyalty.createAdjustmentsBulk',
	'outletTaxes.list',
	'outlets.get',
	'outlets.list',
	'packingSlip.get',
	'partialPackingSlip.create',
	'partner.createBillingToken',
	'partner.createBillingUpdateSubscriptionToken',
	'partner.getBillingSubscriptions',
	'partner.getBillingToken',
	'partner.listBillingSubscriptions',
	'paymentTypes.list',
	'priceBookProducts.list',
	'priceBooks.create',
	'priceBooks.createProducts',
	'priceBooks.deleteManyProducts',
	'priceBooks.get',
	'priceBooks.list',
	'priceBooks.listProducts',
	'priceBooks.replaceProducts',
	'priceBooks.update',
	'priceBooks.updateProducts',
	'productCategories.createBulk',
	'productCategories.deleteManyBulk',
	'productCategories.list',
	'productFamilies.create',
	'productFamilies.createImages',
	'productFamilies.createProducts',
	'productFamilies.delete',
	'productFamilies.deleteImages',
	'productFamilies.get',
	'productFamilies.update',
	'productImages.get',
	'productImages.update',
	'productTypes.get',
	'products.createGenerateProductCodes',
	'products.createImages',
	'products.delete',
	'products.deleteImages',
	'products.get',
	'products.list',
	'products.listFamily',
	'products.listPriceBookProducts',
	'products.update',
	'promocode.createBulkActive',
	'promocode.deleteManyBulk',
	'promotions.create',
	'promotions.get',
	'promotions.getPromocodes',
	'promotions.list',
	'promotions.listProducts',
	'promotions.listSearch',
	'promotions.update',
	'purchaseOrders.get',
	'purchaseOrders.list',
	'purchaseOrders.listDeliveries',
	'purchaseOrders.listDeliveriesLineItems',
	'purchaseOrders.listLineItems',
	'quotes.get',
	'quotes.list',
	'registers.close',
	'registers.get',
	'registers.list',
	'registers.listPaymentsSummary',
	'registers.open',
	'retailer.get',
	'sales.create',
	'sales.get',
	'sales.list',
	'sales.return',
	'sales.update',
	'search.list',
	'securityEvents.list',
	'serialnumbers.create',
	'serialnumbers.delete',
	'serialnumbers.get',
	'serialnumbers.list',
	'serviceItems.getCustomer',
	'serviceStatuses.create',
	'serviceStatuses.delete',
	'serviceStatuses.get',
	'serviceStatuses.list',
	'serviceStatuses.update',
	'services.create',
	'services.get',
	'services.list',
	'servicesAgenda.getOutlet',
	'shifts.list',
	'stockAdjustments.create',
	'stockAdjustments.list',
	'storeCredits.createBalancesBulk',
	'storeCredits.createBulk',
	'storeCredits.createHold',
	'storeCredits.createHoldReverse',
	'storeCredits.createTransactions',
	'storeCredits.get',
	'storeCredits.list',
	'storeCredits.listBalance',
	'storeCredits.listReport',
	'suppliers.create',
	'suppliers.delete',
	'suppliers.get',
	'suppliers.list',
	'suppliers.update',
	'tags.create',
	'tags.delete',
	'tags.get',
	'tags.list',
	'tags.update',
	'taxes.create',
	'taxes.get',
	'taxes.list',
	'user.list',
	'users.createBulk',
	'users.delete',
	'users.deleteManySessions',
	'users.get',
	'users.getSaleTotals',
	'users.list',
	'variantAttributes.create',
	'variantAttributes.delete',
	'variantAttributes.get',
	'variantAttributes.list',
	'variantAttributes.update',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
	'workflows.createCustomFields',
	'workflows.createCustomFieldsValues',
	'workflows.createRemoteRules',
	'workflows.createRules',
	'workflows.deleteCustomFields',
	'workflows.deleteRemoteRules',
	'workflows.deleteRules',
	'workflows.listCustomFields',
	'workflows.listCustomFieldsValues',
	'workflows.listRemoteRules',
	'workflows.listRules',
	'workflows.updateCustomFields',
] as const;

export type LightspeedRetailOperationId =
	(typeof LIGHTSPEEDRETAIL_OPERATION_IDS)[number];

export type LightspeedRetailAddpricebookproductsPriceBookProductInput = {
	/** The adjustment amount */
	adjustment?: number | null;
	/** The adjustment type */
	adjustment_type?: string;
	/** Creation timestamp. */
	created_at?: string | null;
	/** The default display price */
	default_display_price?: number;
	/** Deletion timestamp. */
	deleted_at?: string | null;
	/** The discount amount */
	discount?: number | null;
	/** Auto-generated object ID. */
	id?: string;
	/** Price Book defined loyalty value. */
	loyalty_value?: number | null;
	/** The maximum number of items for which this price will be used. */
	max_units?: number | null;
	/** The minimum number of items for which this price will be used. */
	min_units?: number | null;
	/** The Retail price of the product. */
	price: number;
	/** The ID of the Price Book this product belongs to. */
	price_book_id?: string;
	/** The ID of the associated product. */
	product_id: string;
	/** The retail tax */
	retail_tax?: number;
	/** The format for the rounding */
	rounding?: string;
	/** The id for the tax rate */
	tax_id: string;
	/** Last update timestamp. */
	updated_at?: string | null;
	version?: number;
};

export type LightspeedRetailAddproductstoproductfamilyProductAccountCodeInput =
	{
		/** Account code for purchases */
		purchase?: string | null;
		/** Account code for sales */
		sale?: string | null;
	};

export type LightspeedRetailAddproductstoproductfamilyProductActiveRequestInput =
	{
		/** Whether the product is active on Ecwid */
		ecwid?: boolean;
		/** Whether the product is active in store */
		in_store?: boolean;
	};

export type LightspeedRetailAddproductstoproductfamilyProductCodeRequestInput =
	{
		/** The actual code value */
		code: string;
		/** Type of product code */
		type: 'CUSTOM' | 'EAN' | 'ISBN' | 'ITF' | 'JAN' | 'UPC';
	};

export type LightspeedRetailAddproductstoproductfamilyProductImageRequestInput =
	{
		/** Type of image */
		type: string;
		/** Image value/URL */
		value: string;
	};

export type LightspeedRetailAddproductstoproductfamilyProductMeasurementsInput =
	{
		/** Product height */
		dimensions_height?: number | null;
		/** Product length */
		dimensions_length?: number | null;
		/** Unit of dimension measurement */
		dimensions_unit?: 'IN' | 'CM' | 'MM' | 'YD' | null;
		/** Product width */
		dimensions_width?: number | null;
		/** Product weight */
		weight?: number | null;
		/** Unit of weight measurement */
		weight_unit?: 'CT' | 'G' | 'OZ' | 'LB' | 'KG' | null;
	};

export type LightspeedRetailAddproductstoproductfamilyProductOutletInventoryRequestInput =
	{
		/** Current inventory amount */
		current_amount?: number | null;
		/** ID of the outlet */
		outlet_id: string;
		/** Reorder this amount when below reorder point */
		reorder_amount?: number | null;
		/** Replenishment method for this outlet's inventory */
		reorder_method?: 'FIXED' | 'MIN_MAX' | null;
		/** Reorder inventory when below this point */
		reorder_point?: number | null;
	};

export type LightspeedRetailAddproductstoproductfamilyProductOutletTaxRequestInput =
	{
		/** ID of the outlet */
		outlet_id: string;
		/** ID of the tax */
		tax_id: string;
	};

export type LightspeedRetailAddproductstoproductfamilyProductPackagingRequestInput =
	{
		/** Packaging amount */
		amount: number;
		/** SKU of the inner pack product */
		inner_pack_product_sku: string;
		/** SKU of the outer pack product */
		outer_pack_product_sku: string;
	};

export type LightspeedRetailAddproductstoproductfamilyProductPricesRequestInput =
	{
		/** Loyalty amount, as a decimal string (e.g. "11.5") */
		loyalty_amount?: string | null;
		/** Price before tax, as a decimal string (e.g. "100" or "11.5") */
		price_excluding_tax?: string | null;
		/** Price including tax, as a decimal string (e.g. "126.5") */
		price_including_tax?: string | null;
	};

export type LightspeedRetailAddproductstoproductfamilyProductRequestInput = {
	account_code?: LightspeedRetailAddproductstoproductfamilyProductAccountCodeInput;
	active?: LightspeedRetailAddproductstoproductfamilyProductActiveRequestInput;
	/** Array of product codes */
	codes: Array<LightspeedRetailAddproductstoproductfamilyProductCodeRequestInput>;
	/** Array of images */
	images?: Array<LightspeedRetailAddproductstoproductfamilyProductImageRequestInput> | null;
	measurements?: LightspeedRetailAddproductstoproductfamilyProductMeasurementsInput;
	/** Array of product inventory data to override defaults for specific outlets */
	outlet_inventories?: Array<LightspeedRetailAddproductstoproductfamilyProductOutletInventoryRequestInput> | null;
	/** Array of outlet taxes */
	outlet_taxes?: Array<LightspeedRetailAddproductstoproductfamilyProductOutletTaxRequestInput> | null;
	/** Array of packaging */
	packaging?: Array<LightspeedRetailAddproductstoproductfamilyProductPackagingRequestInput> | null;
	prices?: LightspeedRetailAddproductstoproductfamilyProductPricesRequestInput;
	source?: LightspeedRetailAddproductstoproductfamilyProductSourceRequestInput;
	/** Array of suppliers */
	suppliers?: Array<LightspeedRetailAddproductstoproductfamilyProductSupplierRequestInput> | null;
	/** Tax ID of the product */
	tax_id?: string | null;
	/** Array of variant attributes */
	variant_attributes?: Array<string> | null;
};

export type LightspeedRetailAddproductstoproductfamilyProductSourceRequestInput =
	{
		/** External reference ID */
		id?: string | null;
		/** Source of the product (USER, SHOPIFY, SYSTEM, etc.) */
		source?: string | null;
		/** External variant ID */
		variant_id?: string | null;
	};

export type LightspeedRetailAddproductstoproductfamilyProductSupplierRequestInput =
	{
		/** Supplier-specific product code */
		code?: string | null;
		/** Supplier price */
		price?: number | null;
		/** ID of the supplier */
		supplier_id?: string | null;
	};

export type LightspeedRetailApplydiscountDiscountCustomerParamInput = {
	/** Customer group ID */
	customer_group_id?: string;
};

export type LightspeedRetailApplydiscountDiscountLineItemInput = {
	/** Whether the line item is confirmed as part of a layby or on account sale. */
	confirmed?: boolean;
	/** Whether loyalty was explicitly set in the product or it just uses the default outlet ratio. */
	explicit_loyalty_value?: boolean;
	/** Handle. */
	handle: string;
	/** Line item ID. */
	id?: string;
	/** The line item's loyalty value */
	loyalty_value?: number;
	/** Indicator to suggest that the price has been adjusted manually, such as through a discount. */
	price_adjusted?: boolean;
	/** Product Brand ID. */
	product_brand_id: string;
	/** Product ID */
	product_id: string;
	/** Product Supplier ID. */
	product_supplier_id: string;
	/** Product Tag IDs. */
	product_tag_ids: Array<string>;
	/** Product Type ID. */
	product_type_id: string;
	/** List of promotion IDs applied to this line item. */
	promotion_ids?: Array<string>;
	/** Quantity of the line item. */
	quantity: number;
	/** The line item's unit discount */
	unit_discount?: number;
	/** The unit price for the line item. */
	unit_price: number;
	/** The line item's unit tax */
	unit_tax?: number;
	/** The line item's unit tax discount */
	unit_tax_discount: number;
	/** Product variant parent ID */
	variant_parent_id?: string;
};

export type LightspeedRetailApplydiscountDiscountSaleParamInput = {
	/** Collection of line items. */
	line_items: Array<LightspeedRetailApplydiscountDiscountLineItemInput>;
	/** Sale timestamp in UTC, e.g. `2006-01-02T15:04:05` (no timezone suffix). */
	sale_date: string;
	/** Total (tax exclusive) price of the sale */
	total_price: number;
	/** Total tax. */
	total_tax: number;
};

/** Positive loyalty amount to add (credit) or subtract (debit), as a number or decimal string. */
export type LightspeedRetailBulkadjustloyaltybalancesLoyaltyAdjustmentPositiveAmountInputInput =
	| number
	| string;

export type LightspeedRetailCloseregisterRegisterClosePaymentTypeInput = {
	/** The ID of the Payment Type. */
	payment_type_id?: string;
	/** The Total amount for this Payment Type. */
	total?: string;
};

export type LightspeedRetailCreateconsignmentConsignmentInput = {
	/** 11-28T19:02:15+00:00 (timestamp) - Consignment creation date. */
	consignment_date?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** 11-30T19:08:541+00:00 (timestamp) - Due date. */
	due_at?: string | null;
	/** Auto-generated object ID. */
	id?: string;
	/** Tue 29 Nov 2016 (string) - Consignment name. For orders, the note field in the UI will be the name value. */
	name: string;
	/** A valid ID of an outlet where stock will be received. */
	outlet_id: string;
	/** 11-30T19:08:541+00:00 (timestamp) - The date when consignment was received. */
	received_at?: string | null;
	/** Order number.+ `total_count_gain` (number) */
	reference?: string | null;
	/** A valid ID of an outlet where stock will come from. **Stock transfers only**. */
	source_outlet_id?: string | null;
	/** * Supplier Order: One of `OPEN`, `SENT`, `DISPATCHED`, `RECEIVED`, `CANCELLED` * Outlet Transfer: One of `OPEN`, `SENT`, `RECEIVED`, `CANCELLED` * Return Order: One of `OPEN`, `SENT`, `CANCELLED` * Stocktake: One of `STOCKTAKE_SCHEDULED`, `STOCKTAKE_IN_PROGRESS`,… */
	status?:
		| 'OPEN'
		| 'SENT'
		| 'DISPATCHED'
		| 'RECEIVED'
		| 'STOCKTAKE_IN_PROGRESS'
		| 'STOCKTAKE_SCHEDULED'
		| 'STOCKTAKE_IN_PROGRESS_PROCESSED'
		| 'STOCKTAKE_COMPLETE'
		| 'CLOSED'
		| 'CANCELLED';
	/** a valid supplier ID. */
	supplier_id?: string | null;
	/** Supplier invoice number. */
	supplier_invoice?: string | null;
	/** The cost of items over the expected level. */
	total_cost_gain?: number | null;
	/** The cost of items below the expected level. */
	total_cost_loss?: number | null;
	/** The number of items over the expected level. */
	total_count_gain?: number | null;
	/** The number of items below the expected level. */
	total_count_loss?: number | null;
	/** One of `SUPPLIER`, `OUTLET`, `STOCKTAKE`, `RETURN`. */
	type: 'SUPPLIER' | 'OUTLET' | 'STOCKTAKE' | 'RETURN';
	/** Last update timestamp in UTC. */
	updated_at?: string;
	/** Auto-incrementing object version number. */
	version?: number;
};

export type LightspeedRetailCreateconsignmentproductConsignmentProductInput = {
	/** The cost of the item. */
	cost?: string | null;
	/** Expected item count. */
	count?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string;
	/** The deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicated whether the item was included via a filter. Can be `null`. For full count (no filters) always `true`. */
	is_included?: boolean;
	/** The ID of the product. */
	product_id: string;
	/** The SKU of the product. */
	product_sku?: string | null;
	/** Observed item count. */
	received?: string;
	/** The status of the item. One of: `PENDING`, `SUCCESS`. */
	status?: string;
	/** Last update timestamp in UTC. */
	updated_at?: string;
	/** Auto-incrementing object version number. */
	version?: number;
};

/** The kind of contact channel. */
export type LightspeedRetailCreatecustomercontactchannelContactChannelTypeInput =
	| 'email'
	| 'phone'
	| 'fax'
	| 'mobile'
	| 'fb_messenger'
	| 'whatsapp'
	| 'telegram'
	| 'viber'
	| 'facebook'
	| 'instagram'
	| 'tiktok'
	| 'twitter'
	| 'youtube'
	| 'website'
	| 'other';

export type LightspeedRetailCreateorupdateconsignmentproductsConsignmentProductInput =
	{
		/** The cost of the item. */
		cost?: string | null;
		/** Expected item count. */
		count?: string | null;
		/** The creation timestamp in UTC. */
		created_at?: string;
		/** The deletion timestamp in UTC. */
		deleted_at?: string | null;
		/** Indicated whether the item was included via a filter. Can be `null`. For full count (no filters) always `true`. */
		is_included?: boolean;
		/** The ID of the product. */
		product_id: string;
		/** The SKU of the product. */
		product_sku?: string | null;
		/** Observed item count. */
		received?: string;
		/** The status of the item. One of: `PENDING`, `SUCCESS`. */
		status?: string;
		/** Last update timestamp in UTC. */
		updated_at?: string;
		/** Auto-incrementing object version number. */
		version?: number;
	};

export type LightspeedRetailCreateproductfamilyCompositeComponentRequestInput =
	{
		/** ID of the component product */
		product_id: string;
		/** Quantity of the component */
		quantity: number;
	};

export type LightspeedRetailCreateproductfamilyCreateCustomizationRequestInput =
	{
		/** Type of the customization field */
		field_type: 'text_field' | 'text_area' | 'date_picker' | 'file_upload';
		/** Name of the customization field */
		name: string;
		/** Display order position */
		position?: number;
		/** Whether this customization field is required */
		required?: boolean;
	};

export type LightspeedRetailCreateproductfamilyProductAccountCodeInput = {
	/** Account code for purchases */
	purchase?: string | null;
	/** Account code for sales */
	sale?: string | null;
};

export type LightspeedRetailCreateproductfamilyProductActiveRequestInput = {
	/** Whether the product is active on Ecwid */
	ecwid?: boolean;
	/** Whether the product is active in store */
	in_store?: boolean;
};

export type LightspeedRetailCreateproductfamilyProductCodeRequestInput = {
	/** The actual code value */
	code: string;
	/** Type of product code */
	type: 'CUSTOM' | 'EAN' | 'ISBN' | 'ITF' | 'JAN' | 'UPC';
};

export type LightspeedRetailCreateproductfamilyProductImageRequestInput = {
	/** Type of image */
	type: string;
	/** Image value/URL */
	value: string;
};

export type LightspeedRetailCreateproductfamilyProductMeasurementsInput = {
	/** Product height */
	dimensions_height?: number | null;
	/** Product length */
	dimensions_length?: number | null;
	/** Unit of dimension measurement */
	dimensions_unit?: 'IN' | 'CM' | 'MM' | 'YD' | null;
	/** Product width */
	dimensions_width?: number | null;
	/** Product weight */
	weight?: number | null;
	/** Unit of weight measurement */
	weight_unit?: 'CT' | 'G' | 'OZ' | 'LB' | 'KG' | null;
};

export type LightspeedRetailCreateproductfamilyProductOutletInventoryRequestInput =
	{
		/** Current inventory amount */
		current_amount?: number | null;
		/** ID of the outlet */
		outlet_id: string;
		/** Reorder this amount when below reorder point */
		reorder_amount?: number | null;
		/** Replenishment method for this outlet's inventory */
		reorder_method?: 'FIXED' | 'MIN_MAX' | null;
		/** Reorder inventory when below this point */
		reorder_point?: number | null;
	};

export type LightspeedRetailCreateproductfamilyProductOutletTaxRequestInput = {
	/** ID of the outlet */
	outlet_id: string;
	/** ID of the tax */
	tax_id: string;
};

export type LightspeedRetailCreateproductfamilyProductPackagingRequestInput = {
	/** Packaging amount */
	amount: number;
	/** SKU of the inner pack product */
	inner_pack_product_sku: string;
	/** SKU of the outer pack product */
	outer_pack_product_sku: string;
};

export type LightspeedRetailCreateproductfamilyProductPricesRequestInput = {
	/** Loyalty amount, as a decimal string (e.g. "11.5") */
	loyalty_amount?: string | null;
	/** Price before tax, as a decimal string (e.g. "100" or "11.5") */
	price_excluding_tax?: string | null;
	/** Price including tax, as a decimal string (e.g. "126.5") */
	price_including_tax?: string | null;
};

export type LightspeedRetailCreateproductfamilyProductRequestInput = {
	account_code?: LightspeedRetailCreateproductfamilyProductAccountCodeInput;
	active?: LightspeedRetailCreateproductfamilyProductActiveRequestInput;
	/** Array of product codes */
	codes: Array<LightspeedRetailCreateproductfamilyProductCodeRequestInput>;
	/** Array of images */
	images?: Array<LightspeedRetailCreateproductfamilyProductImageRequestInput> | null;
	measurements?: LightspeedRetailCreateproductfamilyProductMeasurementsInput;
	/** Array of product inventory data to override defaults for specific outlets */
	outlet_inventories?: Array<LightspeedRetailCreateproductfamilyProductOutletInventoryRequestInput> | null;
	/** Array of outlet taxes */
	outlet_taxes?: Array<LightspeedRetailCreateproductfamilyProductOutletTaxRequestInput> | null;
	/** Array of packaging */
	packaging?: Array<LightspeedRetailCreateproductfamilyProductPackagingRequestInput> | null;
	prices?: LightspeedRetailCreateproductfamilyProductPricesRequestInput;
	source?: LightspeedRetailCreateproductfamilyProductSourceRequestInput;
	/** Array of suppliers */
	suppliers?: Array<LightspeedRetailCreateproductfamilyProductSupplierRequestInput> | null;
	/** Tax ID of the product */
	tax_id?: string | null;
	/** Array of variant attributes */
	variant_attributes?: Array<string> | null;
};

export type LightspeedRetailCreateproductfamilyProductSourceRequestInput = {
	/** External reference ID */
	id?: string | null;
	/** Source of the product (USER, SHOPIFY, SYSTEM, etc.) */
	source?: string | null;
	/** External variant ID */
	variant_id?: string | null;
};

export type LightspeedRetailCreateproductfamilyProductSupplierRequestInput = {
	/** Supplier-specific product code */
	code?: string | null;
	/** Supplier price */
	price?: number | null;
	/** ID of the supplier */
	supplier_id?: string | null;
};

/** Action triggered by a promotion. */
export type LightspeedRetailCreatepromotionActionInput = {
	exclude?: Array<LightspeedRetailCreatepromotionFilterInput>;
	include?: Array<LightspeedRetailCreatepromotionFilterInput>;
	/** Maximum quantity, if required by the action type. */
	max_quantity?: number;
	/** Minimum quantity, if required by the action type. */
	min_quantity?: number;
	/** Quantity, if required by the action type. */
	quantity?: number;
	/** The type of action. */
	type:
		| 'basic_percent_discount'
		| 'basic_fixed_discount'
		| 'fixed_discount'
		| 'percent_discount'
		| 'loyalty'
		| 'fixed_price_discount'
		| 'fixed_pool_discount'
		| 'percent_pool_discount';
	/** Value associated with the action. */
	value: number;
};

/** A condition to determine whether a promotion should apply to a sale. */
export type LightspeedRetailCreatepromotionConditionInput = {
	exclude?: Array<LightspeedRetailCreatepromotionFilterInput>;
	include?: Array<LightspeedRetailCreatepromotionFilterInput>;
	/** Maximum quantity, if required by the condition type. */
	max_quantity?: number;
	/** Minimum price, if required by the condition type. */
	min_price?: number;
	/** Minimum quantity, if required by the condition type. */
	min_quantity?: number;
	/** Quantity, if required by the condition type. */
	quantity?: number;
	/** Condition type. */
	type: 'product_set' | 'sale_price';
};

export type LightspeedRetailCreatepromotionFilterInput = {
	/** name of the filter field */
	field:
		| 'brand_id'
		| 'product_id'
		| 'supplier_id'
		| 'tag_id'
		| 'type_id'
		| 'variant_parent_id';
	/** value of the filter field */
	value: string;
};

export type LightspeedRetailCreatepromotionPromoCodeInput = {
	/** Code for use in the promotion. */
	code: string;
	/** Time the code was created. */
	created_at?: string;
	created_user?: LightspeedRetailCreatepromotionPromoCodeUserInput;
	/** Created User ID. */
	created_user_id?: string;
	/** Name of the group. */
	group_name?: string | null;
	/** Auto-generated object ID. */
	id?: string;
	/** Redemption limit for this promotion. */
	limit?: number;
	/** Promotion ID. */
	promotion_id?: string;
	/** Number of times this code has been redeemed. */
	redeemed?: number;
};

export type LightspeedRetailCreatepromotionPromoCodeUserInput = {
	/** Full user's name to be used for display in the UI. */
	display_name?: string | null;
	/** User's email address. */
	email?: string | null;
	/** Auto-generated object ID. */
	id: string;
	/** URL of the default-sized user's avatar. */
	image_source?: string;
	images?: LightspeedRetailCreatepromotionUserImagesInput;
	/** User's username used for login. */
	username: string;
};

export type LightspeedRetailCreatepromotionPromotionPromoCodeSummaryInput = {
	/** The redeemed amount */
	redeemed_amount?: number;
	/** The total for the promo code */
	total_promo_code?: number;
} | null;

export type LightspeedRetailCreatepromotionRecurringPromotionInput = {
	/** The time the recurring promotion ends. */
	end_time?: string;
	/** Recurring Promotion ID. */
	id?: string;
	/** The occurrence type of the recurring promotion. */
	occurrence_type?: string;
	/** A list of the promotion occurrences. */
	recurring_promotion_occurrences?: Array<LightspeedRetailCreatepromotionRecurringPromotionOccurrenceInput>;
	/** The time the recurring promotion begins. */
	start_time?: string;
} | null;

export type LightspeedRetailCreatepromotionRecurringPromotionOccurrenceInput = {
	/** The day of week of the recurring promotion. */
	day_of_week?: string;
	/** Recurring Promotion occurrence ID. */
	id?: string;
};

/** On object containing URLs for different sizes of the user’s avatar. */
export type LightspeedRetailCreatepromotionUserImagesInput = {
	original?: string;
	sl?: string;
	sm?: string;
	ss?: string;
	st?: string;
	standard?: string;
	thumb?: string;
} | null;

export type LightspeedRetailCreatesaleAdjustmentAmountInput = {
	/** The value type of the adjustment. */
	type: 'FIXED' | 'PERCENT';
	/** The value of the adjustment. */
	value: string;
};

export type LightspeedRetailCreatesaleAdjustmentSourceInput = {
	/** The ID of the source of the adjustment. */
	id?: string;
};

export type LightspeedRetailCreatesaleAdjustmentTargetInput = {
	/** An array of target IDs. */
	ids?: Array<string>;
	/** The method of the adjustment. */
	method: 'PROPORTIONED' | 'EACH' | 'SINGLE';
};

export type LightspeedRetailCreatesaleDailyAgendaInput = {
	date?: string;
	minutes_scheduled?: number;
} | null;

export type LightspeedRetailCreatesaleFulfillmentDetailInput = {
	/** The fulfillment note for fulfillments of the specified type. */
	note?: string;
	/** The ID of the shipping address to use for DISPATCH fulfillments. Either this or shipping_address_token must be provided for DISPATCH. */
	shipping_address_id?: string | null;
	/** The token of a newly created shipping address to use for DISPATCH fulfillments. Either this or shipping_address_id must be provided for DISPATCH. */
	shipping_address_token?: string | null;
	/** The fulfillment type to which this fulfillment detail applies. */
	type?: 'DISPATCH' | 'PICKUP';
};

export type LightspeedRetailCreatesaleItemDetailsInput = {
	description?: string;
	initial_condition?: string;
	item_id?: string;
	item_name?: string;
	serial_number?: string;
};

export type LightspeedRetailCreatesaleLineItemAdjustmentInput = {
	amount?: LightspeedRetailCreatesaleAdjustmentAmountInput;
	/** The name of the adjustment. */
	name?: string;
	source?: LightspeedRetailCreatesaleAdjustmentSourceInput;
	target: LightspeedRetailCreatesaleAdjustmentTargetInput;
	/** The type of the adjustment. */
	type: 'NON_CASH_FEE' | 'DISCOUNT' | 'TIP';
};

export type LightspeedRetailCreatesaleLineItemAttributeInput = {
	/** Attribute name. (`line_note` for a line item note.) */
	name: string;
	/** Attribute value. (For `line_note`, the string value of the line_item note.) */
	value: string;
};

export type LightspeedRetailCreatesaleLineItemMetadataInput = {
	/** The fulfillment type for this line item. Only used when creating new sales, ignored when updating existing sales. */
	fulfillment_method?: 'DISPATCH' | 'PICKUP';
	/** Indicates whether the price was overridden, preventing recalculation of the total price based on the price from the database. */
	is_price_override?: boolean;
	/** Order number of the line item. */
	sequence?: number;
};

export type LightspeedRetailCreatesaleLineItemPricingInput = {
	/** Adjustments. */
	adjustments?: Array<LightspeedRetailCreatesaleLineItemAdjustmentInput>;
	/** Unit cost of the line item */
	cost?: number;
	/** Discount value of the line item. */
	discount?: number;
	/** The value of loyalty that will be incurred by the customer for this line item. */
	loyalty_amount?: number;
	/** Unit price of the line item. */
	price: number;
};

export type LightspeedRetailCreatesaleLineItemProductInput = {
	/** The ID of the product associated with this line item. */
	id: string;
};

export type LightspeedRetailCreatesaleLineItemSourceInput = {
	/** The ID of the salesperson associated with this line item. Salesperson IDs can be retrieved from the /api/{version}/users endpoint. Only needed when this line item is not sold by current login user. */
	author_id?: string;
	/** The ID of the register which was used to add this line item to the sale. */
	register_id?: string;
};

export type LightspeedRetailCreatesaleLineItemTaxInput = {
	/** The unit tax value associated with this line item. */
	amount: number;
	/** The ID of the tax associated with this line item. Tax IDs can be retrieved from the /api/2.0/taxes endpoint; for tax-free items, please use the ID of the tax named 'No Tax' */
	id: string;
};

export type LightspeedRetailCreatesaleLineItemTaxComponentInput = {
	/** Tax rate ID. */
	rate_id: string;
	/** Tax total. */
	total_tax: number;
};

export type LightspeedRetailCreatesalePaymentSourceInput = {
	/** The ID of the register used to add this payment to the sale. */
	register_id?: string;
};

export type LightspeedRetailCreatesalePaymentTypeConfigInput = {
	/** Payment type id to be used for the payment. */
	config_id: string;
};

/** Basic description for a Promotion. */
export type LightspeedRetailCreatesalePromotionDescriptionInput = {
	/** A short description for the promotion. */
	description?: string;
	/** Auto-generated object ID. */
	id?: string;
	/** The name of the promotion. */
	name?: string;
};

export type LightspeedRetailCreatesaleSaleAdjustmentInput = {
	amount?: LightspeedRetailCreatesaleAdjustmentAmountInput;
	/** The name of the adjustment. */
	name?: string;
	source?: LightspeedRetailCreatesaleAdjustmentSourceInput;
	/** The type of the adjustment. */
	type: 'NON_CASH_FEE' | 'DISCOUNT' | 'TIP';
};

export type LightspeedRetailCreatesaleSaleLineItemInput = {
	_metadata?: LightspeedRetailCreatesaleLineItemMetadataInput;
	/** Additional line item attributes. */
	attributes?: Array<LightspeedRetailCreatesaleLineItemAttributeInput>;
	/** The outlet that should fulfill this line item. Mutually exclusive with pick lists created via `/sales/{sale_id}/pick_lists`. */
	fulfilment_outlet_id?: string;
	/** Existing line item ID. If included in the POST request it will cause an update instead of a creating a new object. */
	id?: string;
	pricing: LightspeedRetailCreatesaleLineItemPricingInput;
	product: LightspeedRetailCreatesaleLineItemProductInput;
	/** Quantity of products for the line item. */
	quantity: number;
	source?: LightspeedRetailCreatesaleLineItemSourceInput;
	/** If defined as `CONFIRMED` for pending sales, the line item will be added as **read-only**. */
	status?: string;
	tax: LightspeedRetailCreatesaleLineItemTaxInput;
};

export type LightspeedRetailCreatesaleSalePaymentInput = {
	/** Payment amount. */
	amount: number;
	/** The ID of the billing address to use for this payment. Either this or billing_address_token must be provided when billing address is required. */
	billing_address_id?: string | null;
	/** The token of the billing address to use for this payment. Required when billing_address_id is provided. */
	billing_address_token?: string | null;
	/** The date and time of the payment. */
	date?: string;
	/** Existing payment ID. If included in the POST request it will cause an update instead of a creating a new supplier. */
	id?: string;
	source?: LightspeedRetailCreatesalePaymentSourceInput;
	type: LightspeedRetailCreatesalePaymentTypeConfigInput;
};

export type LightspeedRetailCreatesaleSalePricingInput = {
	/** Adjustments. */
	adjustments?: Array<LightspeedRetailCreatesaleSaleAdjustmentInput>;
};

export type LightspeedRetailCreatesaleSaleRequestSourceInput = {
	/** The ID of the user (cashier) who created the sale. */
	author_id: string;
	/** The ID of the sale on the client side or another system where the sale was originally created. */
	id?: string;
	/** The ID of the register where the sale was created. */
	register_id?: string;
	/** This is the identifier of the 3rd party system that the `source_id` is associated with. 'Xero' or 'Magento' would be examples. */
	type?: string;
};

export type LightspeedRetailCreatesaleServiceItemsInput = {
	item_details?: LightspeedRetailCreatesaleItemDetailsInput;
	location?: string;
};

export type LightspeedRetailCreatesaleServiceOrderLineItemInput =
	LightspeedRetailCreatesaleSaleLineItemInput & {
		promotions?: Array<LightspeedRetailCreatesalePromotionDescriptionInput>;
		tax_component?: Array<LightspeedRetailCreatesaleLineItemTaxComponentInput>;
	};

/** A single stock adjustment to create as part of a batch. */
export type LightspeedRetailCreatestockadjustmentsCreateStockAdjustmentItemInput =
	{
		/** Required when `reason` is `CUSTOM`; must be omitted otherwise. */
		custom_inventory_adjustment_reason_id?: string;
		/** The ID of the outlet where the adjustment is recorded. */
		outlet_id: string;
		/** The ID of the product to adjust. */
		product_id: string;
		/** Quantity to adjust. Must be a numeric string (e.g. `"1"` or `"-3"`). Negative for DAMAGE/EXPIRY/etc., positive for STOCK_FOUND/SAMPLE_FOR_SALE. */
		quantity: string;
		reason: LightspeedRetailCreatestockadjustmentsStockAdjustmentReasonInput;
	};

/** The reason for a stock adjustment. Negative reasons (require `quantity` < 0): `DAMAGE`, `EXPIRY`, `INTERNAL_USE`, `THEFT`, `DONATION`. Positive reasons (require `quantity` > 0): `STOCK_FOUND`, `SAMPLE_FOR_SALE`. For `CUSTOM`, the sign must match the referenced custom reason's `type`. */
export type LightspeedRetailCreatestockadjustmentsStockAdjustmentReasonInput =
	| 'DAMAGE'
	| 'EXPIRY'
	| 'INTERNAL_USE'
	| 'THEFT'
	| 'DONATION'
	| 'STOCK_FOUND'
	| 'SAMPLE_FOR_SALE'
	| 'CUSTOM';

/** Strictly positive number or decimal string, including scientific notation. */
export type LightspeedRetailCreatestorecreditholdStoreCreditPositiveDecimalInputInput =
	| number
	| string;

/** Number or decimal string, including scientific notation. Null is decoded as zero; ISSUE/REDEMPTION enforce their amount signs. */
export type LightspeedRetailCreatestorecredittransactionStoreCreditDecimalInputInput =
	| number
	| null
	| string;

/** Strictly negative number or decimal string, including scientific notation. */
export type LightspeedRetailCreatestorecredittransactionStoreCreditNegativeDecimalInputInput =
	| number
	| string;

/** Strictly positive number or decimal string, including scientific notation. */
export type LightspeedRetailCreatestorecredittransactionStoreCreditPositiveDecimalInputInput =
	| number
	| string;

/** A single sale line item and the quantity to include on the partial packing slip */
export type LightspeedRetailGetpartialpackingslipPackedLineItemInput = {
	/** The quantity of this line item to pack. Must be a positive finite number and must not exceed the quantity already packed on the pick lists. */
	quantity: number;
	/** The ID of the sale line item to include on the packing slip */
	sale_line_item_id: string;
};

/** An array of user IDs to retrieve. */
export type LightspeedRetailGetusersbyidGetUsersByIdsRequestInput =
	Array<string>;

/** PartnerSubscriptionTokenComponent represents a component to be added to a subscription */
export type LightspeedRetailPartnertokenPartnerSubscriptionTokenComponentInput =
	{
		/** Unique reference to the component to be included in the new subscription */
		component_handle: string;
		/** Unique reference to the component price point */
		component_price_handle: string;
		/** How many components should be added */
		quantity: number;
	};

/** PartnerUpdateSubscriptionTokenComponent represents a component to be added to an updated subscription */
export type LightspeedRetailPartnerupdatesubscriptiontokenPartnerUpdateSubscriptionTokenComponentInput =
	{
		/** Unique reference for the component to be updated */
		component_handle: string;
		/** Unique reference for the component price point to be updated to */
		component_price_handle?: string;
		/** How many components should be there after the update */
		quantity: number;
	};

/** The webhook type. These can be one of: - sale.update - product.update - customer.update - inventory.update - register_closure.create - consignment.send - consignment.receive */
export type LightspeedRetailPostWebhooksWebhookTypeInput =
	| 'sale.update'
	| 'product.update'
	| 'customer.update'
	| 'inventory.update'
	| 'register_closure.create'
	| 'consignment.send'
	| 'consignment.receive';

/** Specifies how a fulfillment quantity should be sourced. When provided, all three fields are required and must sum to the parent quantity. */
export type LightspeedRetailPostfulfilllineitemsFulfillLineItemSourceBreakdownInput =
	{
		/** Quantity to source from the not-started state. */
		quantity_from_not_started: number;
		/** Quantity to source from the packed state. */
		quantity_from_packed: number;
		/** Quantity to source from the picked state. */
		quantity_from_picked: number;
	};

export type LightspeedRetailPostfulfilllineitemsFulfillmentLineItemRequestInput =
	{
		/** The quantity to be fulfilled */
		quantity: number;
		/** The unique identifier of the sale line item to be fulfilled. */
		sale_line_item_id: string;
		source_breakdown?: LightspeedRetailPostfulfilllineitemsFulfillLineItemSourceBreakdownInput;
	};

export type LightspeedRetailPostpacklineitemsPackLineItemRequestInput = {
	/** The quantity to be packed */
	quantity: number;
	/** The unique identifier of the sale line item to be packed. */
	sale_line_item_id: string;
	source_breakdown?: LightspeedRetailPostpacklineitemsPackLineItemSourceBreakdownInput;
};

/** Specifies how a packing quantity should be sourced. When provided, both fields are required and must sum to the parent quantity. Source breakdown is not allowed when the parent quantity is negative (unpacking). */
export type LightspeedRetailPostpacklineitemsPackLineItemSourceBreakdownInput =
	{
		/** Quantity to source from the not-started state. */
		quantity_from_not_started: number;
		/** Quantity to source from the picked state. */
		quantity_from_picked: number;
	};

export type LightspeedRetailPostpicklineitemsPickLineItemRequestInput = {
	/** The quantity to be picked */
	quantity: number;
	/** The unique identifier of the sale line item to be picked. */
	sale_line_item_id: string;
};

/** The webhook type. These can be one of: - sale.update - product.update - customer.update - inventory.update - register_closure.create - consignment.send - consignment.receive */
export type LightspeedRetailPutWebhooksIdWebhookTypeInput =
	| 'sale.update'
	| 'product.update'
	| 'customer.update'
	| 'inventory.update'
	| 'register_closure.create'
	| 'consignment.send'
	| 'consignment.receive';

export type LightspeedRetailSetcustomercontactchannelsContactChannelInputInput =
	{
		/** The identifier of an existing channel to update. Set it to change the `type` or `value` of an existing channel without recreating it. If omitted, an existing channel with the same `type` and `value` is updated, otherwise a new channel is created. */
		id?: string;
		/** Whether this is the default channel for its `type`. At most one per `type`. */
		is_default?: boolean;
		note?: string | null;
		sort_order?: number;
		type: LightspeedRetailSetcustomercontactchannelsContactChannelTypeInput;
		/** The contact value. Same limits and validation as when creating a channel. */
		value: string;
	};

/** The kind of contact channel. */
export type LightspeedRetailSetcustomercontactchannelsContactChannelTypeInput =
	| 'email'
	| 'phone'
	| 'fax'
	| 'mobile'
	| 'fb_messenger'
	| 'whatsapp'
	| 'telegram'
	| 'viber'
	| 'facebook'
	| 'instagram'
	| 'tiktok'
	| 'twitter'
	| 'youtube'
	| 'website'
	| 'other';

/** A reorder point entry using the `FIXED` method. */
export type LightspeedRetailSetreorderpointsReorderPointFixedRequestItemInput =
	{
		/** The reorder method. Must be `FIXED`. */
		method: 'FIXED';
		/** The ID of the outlet the reorder point applies to. */
		outlet_id: string;
		/** The ID of the product the reorder point applies to. */
		product_id: string;
		/** Fixed quantity to order. Must be at least `reorder_point`. */
		reorder_amount: number;
		/** Stock level that triggers reordering. May be negative. */
		reorder_point: number;
	};

/** A reorder point entry using the `MIN_MAX` method. */
export type LightspeedRetailSetreorderpointsReorderPointMinMaxRequestItemInput =
	{
		/** The reorder method. Must be `MIN_MAX`. */
		method: 'MIN_MAX';
		/** The ID of the outlet the reorder point applies to. */
		outlet_id: string;
		/** The ID of the product the reorder point applies to. */
		product_id: string;
		/** The minimum inventory level below which a product is automatically suggested for reordering. */
		reorder_point: number;
		/** Stock level to restore to. Must be at least `reorder_point`. */
		reorder_target: number;
	};

/** An array of reorder point entries to upsert. */
export type LightspeedRetailSetreorderpointsSetReorderPointsRequestInput =
	Array<
		| LightspeedRetailSetreorderpointsReorderPointFixedRequestItemInput
		| LightspeedRetailSetreorderpointsReorderPointMinMaxRequestItemInput
	>;

export type LightspeedRetailUpdateconsignmentbyidConsignmentInput = {
	/** 11-28T19:02:15+00:00 (timestamp) - Consignment creation date. */
	consignment_date?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** 11-30T19:08:541+00:00 (timestamp) - Due date. */
	due_at?: string | null;
	/** Auto-generated object ID. */
	id?: string;
	/** Tue 29 Nov 2016 (string) - Consignment name. For orders, the note field in the UI will be the name value. */
	name: string;
	/** A valid ID of an outlet where stock will be received. */
	outlet_id: string;
	/** 11-30T19:08:541+00:00 (timestamp) - The date when consignment was received. */
	received_at?: string | null;
	/** Order number.+ `total_count_gain` (number) */
	reference?: string | null;
	/** A valid ID of an outlet where stock will come from. **Stock transfers only**. */
	source_outlet_id?: string | null;
	/** * Supplier Order: One of `OPEN`, `SENT`, `DISPATCHED`, `RECEIVED`, `CANCELLED` * Outlet Transfer: One of `OPEN`, `SENT`, `RECEIVED`, `CANCELLED` * Return Order: One of `OPEN`, `SENT`, `CANCELLED` * Stocktake: One of `STOCKTAKE_SCHEDULED`, `STOCKTAKE_IN_PROGRESS`,… */
	status?:
		| 'OPEN'
		| 'SENT'
		| 'DISPATCHED'
		| 'RECEIVED'
		| 'STOCKTAKE_IN_PROGRESS'
		| 'STOCKTAKE_SCHEDULED'
		| 'STOCKTAKE_IN_PROGRESS_PROCESSED'
		| 'STOCKTAKE_COMPLETE'
		| 'CLOSED'
		| 'CANCELLED';
	/** a valid supplier ID. */
	supplier_id?: string | null;
	/** Supplier invoice number. */
	supplier_invoice?: string | null;
	/** The cost of items over the expected level. */
	total_cost_gain?: number | null;
	/** The cost of items below the expected level. */
	total_cost_loss?: number | null;
	/** The number of items over the expected level. */
	total_count_gain?: number | null;
	/** The number of items below the expected level. */
	total_count_loss?: number | null;
	/** One of `SUPPLIER`, `OUTLET`, `STOCKTAKE`, `RETURN`. */
	type: 'SUPPLIER' | 'OUTLET' | 'STOCKTAKE' | 'RETURN';
	/** Last update timestamp in UTC. */
	updated_at?: string;
	/** Auto-incrementing object version number. */
	version?: number;
};

/** The kind of contact channel. */
export type LightspeedRetailUpdatecustomercontactchannelContactChannelTypeInput =
	| 'email'
	| 'phone'
	| 'fax'
	| 'mobile'
	| 'fb_messenger'
	| 'whatsapp'
	| 'telegram'
	| 'viber'
	| 'facebook'
	| 'instagram'
	| 'tiktok'
	| 'twitter'
	| 'youtube'
	| 'website'
	| 'other';

export type LightspeedRetailUpdatepricebookproductsPriceBookProductInput = {
	/** The adjustment amount */
	adjustment?: number | null;
	/** The adjustment type */
	adjustment_type?: string;
	/** Creation timestamp. */
	created_at?: string | null;
	/** The default display price */
	default_display_price?: number;
	/** Deletion timestamp. */
	deleted_at?: string | null;
	/** The discount amount */
	discount?: number | null;
	/** Auto-generated object ID. */
	id?: string;
	/** Price Book defined loyalty value. */
	loyalty_value?: number | null;
	/** The maximum number of items for which this price will be used. */
	max_units?: number | null;
	/** The minimum number of items for which this price will be used. */
	min_units?: number | null;
	/** The Retail price of the product. */
	price: number;
	/** The ID of the Price Book this product belongs to. */
	price_book_id?: string;
	/** The ID of the associated product. */
	product_id: string;
	/** The retail tax */
	retail_tax?: number;
	/** The format for the rounding */
	rounding?: string;
	/** The id for the tax rate */
	tax_id: string;
	/** Last update timestamp. */
	updated_at?: string | null;
	version?: number;
};

export type LightspeedRetailUpdatepricebookproductswithputopPriceBookProductInput =
	{
		/** The adjustment amount */
		adjustment?: number | null;
		/** The adjustment type */
		adjustment_type?: string;
		/** Creation timestamp. */
		created_at?: string | null;
		/** The default display price */
		default_display_price?: number;
		/** Deletion timestamp. */
		deleted_at?: string | null;
		/** The discount amount */
		discount?: number | null;
		/** Auto-generated object ID. */
		id?: string;
		/** Price Book defined loyalty value. */
		loyalty_value?: number | null;
		/** The maximum number of items for which this price will be used. */
		max_units?: number | null;
		/** The minimum number of items for which this price will be used. */
		min_units?: number | null;
		/** The Retail price of the product. */
		price: number;
		/** The ID of the Price Book this product belongs to. */
		price_book_id?: string;
		/** The ID of the associated product. */
		product_id: string;
		/** The retail tax */
		retail_tax?: number;
		/** The format for the rounding */
		rounding?: string;
		/** The id for the tax rate */
		tax_id: string;
		/** Last update timestamp. */
		updated_at?: string | null;
		version?: number;
	};

export type LightspeedRetailUpdateproductProductCodeRequestInput = {
	/** The actual code value */
	code: string;
	/** Type of product code */
	type: 'CUSTOM' | 'EAN' | 'ISBN' | 'ITF' | 'JAN' | 'UPC';
};

export type LightspeedRetailUpdateproductProductOutletInventoryRequestInput = {
	/** Current inventory amount */
	current_amount?: number | null;
	/** ID of the outlet */
	outlet_id: string;
	/** Reorder this amount when below reorder point */
	reorder_amount?: number | null;
	/** Replenishment method for this outlet's inventory */
	reorder_method?: 'FIXED' | 'MIN_MAX' | null;
	/** Reorder inventory when below this point */
	reorder_point?: number | null;
};

export type LightspeedRetailUpdateproductProductOutletTaxRequestInput = {
	/** ID of the outlet */
	outlet_id: string;
	/** ID of the tax */
	tax_id: string;
};

export type LightspeedRetailUpdateproductProductPackagingRequestInput = {
	/** Packaging amount */
	amount: number;
	/** SKU of the inner pack product */
	inner_pack_product_sku: string;
	/** SKU of the outer pack product */
	outer_pack_product_sku: string;
};

export type LightspeedRetailUpdateproductProductPricesRequestInput = {
	/** Loyalty amount, as a decimal string (e.g. "11.5") */
	loyalty_amount?: string | null;
	/** Price before tax, as a decimal string (e.g. "100" or "11.5") */
	price_excluding_tax?: string | null;
	/** Price including tax, as a decimal string (e.g. "126.5") */
	price_including_tax?: string | null;
};

export type LightspeedRetailUpdateproductProductSupplierRequestInput = {
	/** Supplier-specific product code */
	code?: string | null;
	/** Supplier price */
	price?: number | null;
	/** ID of the supplier */
	supplier_id?: string | null;
};

export type LightspeedRetailUpdateproductfamilyCompositeComponentRequestInput =
	{
		/** ID of the component product */
		product_id: string;
		/** Quantity of the component */
		quantity: number;
	};

export type LightspeedRetailUpdateproductfamilyUpdateCustomizationRequestInput =
	{
		/** Type of the customization field */
		field_type: 'text_field' | 'text_area' | 'date_picker' | 'file_upload';
		/** Customization ID */
		id: string;
		/** Name of the customization field */
		name: string;
		/** Display order position */
		position?: number;
		/** Whether this customization field is required */
		required?: boolean;
	};

export type LightspeedRetailUpdateproductinconsignmentConsignmentProductInput =
	{
		/** The cost of the item. */
		cost?: string | null;
		/** Expected item count. */
		count?: string | null;
		/** The creation timestamp in UTC. */
		created_at?: string;
		/** The deletion timestamp in UTC. */
		deleted_at?: string | null;
		/** Indicated whether the item was included via a filter. Can be `null`. For full count (no filters) always `true`. */
		is_included?: boolean;
		/** The ID of the product. */
		product_id: string;
		/** The SKU of the product. */
		product_sku?: string | null;
		/** Observed item count. */
		received?: string;
		/** The status of the item. One of: `PENDING`, `SUCCESS`. */
		status?: string;
		/** Last update timestamp in UTC. */
		updated_at?: string;
		/** Auto-incrementing object version number. */
		version?: number;
	};

/** Action triggered by a promotion. */
export type LightspeedRetailUpdatepromotionActionInput = {
	exclude?: Array<LightspeedRetailUpdatepromotionFilterInput>;
	include?: Array<LightspeedRetailUpdatepromotionFilterInput>;
	/** Maximum quantity, if required by the action type. */
	max_quantity?: number;
	/** Minimum quantity, if required by the action type. */
	min_quantity?: number;
	/** Quantity, if required by the action type. */
	quantity?: number;
	/** The type of action. */
	type:
		| 'basic_percent_discount'
		| 'basic_fixed_discount'
		| 'fixed_discount'
		| 'percent_discount'
		| 'loyalty'
		| 'fixed_price_discount'
		| 'fixed_pool_discount'
		| 'percent_pool_discount';
	/** Value associated with the action. */
	value: number;
};

/** A condition to determine whether a promotion should apply to a sale. */
export type LightspeedRetailUpdatepromotionConditionInput = {
	exclude?: Array<LightspeedRetailUpdatepromotionFilterInput>;
	include?: Array<LightspeedRetailUpdatepromotionFilterInput>;
	/** Maximum quantity, if required by the condition type. */
	max_quantity?: number;
	/** Minimum price, if required by the condition type. */
	min_price?: number;
	/** Minimum quantity, if required by the condition type. */
	min_quantity?: number;
	/** Quantity, if required by the condition type. */
	quantity?: number;
	/** Condition type. */
	type: 'product_set' | 'sale_price';
};

export type LightspeedRetailUpdatepromotionFilterInput = {
	/** name of the filter field */
	field:
		| 'brand_id'
		| 'product_id'
		| 'supplier_id'
		| 'tag_id'
		| 'type_id'
		| 'variant_parent_id';
	/** value of the filter field */
	value: string;
};

export type LightspeedRetailUpdatepromotionPromoCodeInput = {
	/** Code for use in the promotion. */
	code: string;
	/** Time the code was created. */
	created_at?: string;
	created_user?: LightspeedRetailUpdatepromotionPromoCodeUserInput;
	/** Created User ID. */
	created_user_id?: string;
	/** Name of the group. */
	group_name?: string | null;
	/** Auto-generated object ID. */
	id?: string;
	/** Redemption limit for this promotion. */
	limit?: number;
	/** Promotion ID. */
	promotion_id?: string;
	/** Number of times this code has been redeemed. */
	redeemed?: number;
};

export type LightspeedRetailUpdatepromotionPromoCodeUserInput = {
	/** Full user's name to be used for display in the UI. */
	display_name?: string | null;
	/** User's email address. */
	email?: string | null;
	/** Auto-generated object ID. */
	id: string;
	/** URL of the default-sized user's avatar. */
	image_source?: string;
	images?: LightspeedRetailUpdatepromotionUserImagesInput;
	/** User's username used for login. */
	username: string;
};

export type LightspeedRetailUpdatepromotionPromotionPromoCodeSummaryInput = {
	/** The redeemed amount */
	redeemed_amount?: number;
	/** The total for the promo code */
	total_promo_code?: number;
} | null;

export type LightspeedRetailUpdatepromotionRecurringPromotionInput = {
	/** The time the recurring promotion ends. */
	end_time?: string;
	/** Recurring Promotion ID. */
	id?: string;
	/** The occurrence type of the recurring promotion. */
	occurrence_type?: string;
	/** A list of the promotion occurrences. */
	recurring_promotion_occurrences?: Array<LightspeedRetailUpdatepromotionRecurringPromotionOccurrenceInput>;
	/** The time the recurring promotion begins. */
	start_time?: string;
} | null;

export type LightspeedRetailUpdatepromotionRecurringPromotionOccurrenceInput = {
	/** The day of week of the recurring promotion. */
	day_of_week?: string;
	/** Recurring Promotion occurrence ID. */
	id?: string;
};

/** On object containing URLs for different sizes of the user’s avatar. */
export type LightspeedRetailUpdatepromotionUserImagesInput = {
	original?: string;
	sl?: string;
	sm?: string;
	ss?: string;
	st?: string;
	standard?: string;
	thumb?: string;
} | null;

export type LightspeedRetailUpdatesaleAdjustmentAmountInput = {
	/** The value type of the adjustment. */
	type: 'FIXED' | 'PERCENT';
	/** The value of the adjustment. */
	value: string;
};

export type LightspeedRetailUpdatesaleAdjustmentSourceInput = {
	/** The ID of the source of the adjustment. */
	id?: string;
};

export type LightspeedRetailUpdatesaleAdjustmentTargetInput = {
	/** An array of target IDs. */
	ids?: Array<string>;
	/** The method of the adjustment. */
	method: 'PROPORTIONED' | 'EACH' | 'SINGLE';
};

export type LightspeedRetailUpdatesaleDailyAgendaInput = {
	date?: string;
	minutes_scheduled?: number;
} | null;

export type LightspeedRetailUpdatesaleFulfillmentDetailInput = {
	/** The fulfillment note for fulfillments of the specified type. */
	note?: string;
	/** The ID of the shipping address to use for DISPATCH fulfillments. Either this or shipping_address_token must be provided for DISPATCH. */
	shipping_address_id?: string | null;
	/** The token of a newly created shipping address to use for DISPATCH fulfillments. Either this or shipping_address_id must be provided for DISPATCH. */
	shipping_address_token?: string | null;
	/** The fulfillment type to which this fulfillment detail applies. */
	type?: 'DISPATCH' | 'PICKUP';
};

export type LightspeedRetailUpdatesaleItemDetailsInput = {
	description?: string;
	initial_condition?: string;
	item_id?: string;
	item_name?: string;
	serial_number?: string;
};

export type LightspeedRetailUpdatesaleLineItemAdjustmentInput = {
	amount?: LightspeedRetailUpdatesaleAdjustmentAmountInput;
	/** The name of the adjustment. */
	name?: string;
	source?: LightspeedRetailUpdatesaleAdjustmentSourceInput;
	target: LightspeedRetailUpdatesaleAdjustmentTargetInput;
	/** The type of the adjustment. */
	type: 'NON_CASH_FEE' | 'DISCOUNT' | 'TIP';
};

export type LightspeedRetailUpdatesaleLineItemAttributeInput = {
	/** Attribute name. (`line_note` for a line item note.) */
	name: string;
	/** Attribute value. (For `line_note`, the string value of the line_item note.) */
	value: string;
};

export type LightspeedRetailUpdatesaleLineItemMetadataInput = {
	/** The fulfillment type for this line item. Only used when creating new sales, ignored when updating existing sales. */
	fulfillment_method?: 'DISPATCH' | 'PICKUP';
	/** Indicates whether the price was overridden, preventing recalculation of the total price based on the price from the database. */
	is_price_override?: boolean;
	/** Order number of the line item. */
	sequence?: number;
};

export type LightspeedRetailUpdatesaleLineItemPricingInput = {
	/** Adjustments. */
	adjustments?: Array<LightspeedRetailUpdatesaleLineItemAdjustmentInput>;
	/** Unit cost of the line item */
	cost?: number;
	/** Discount value of the line item. */
	discount?: number;
	/** The value of loyalty that will be incurred by the customer for this line item. */
	loyalty_amount?: number;
	/** Unit price of the line item. */
	price: number;
};

export type LightspeedRetailUpdatesaleLineItemProductInput = {
	/** The ID of the product associated with this line item. */
	id: string;
};

export type LightspeedRetailUpdatesaleLineItemSourceInput = {
	/** The ID of the salesperson associated with this line item. Salesperson IDs can be retrieved from the /api/{version}/users endpoint. Only needed when this line item is not sold by current login user. */
	author_id?: string;
	/** The ID of the register which was used to add this line item to the sale. */
	register_id?: string;
};

export type LightspeedRetailUpdatesaleLineItemTaxInput = {
	/** The unit tax value associated with this line item. */
	amount: number;
	/** The ID of the tax associated with this line item. Tax IDs can be retrieved from the /api/2.0/taxes endpoint; for tax-free items, please use the ID of the tax named 'No Tax' */
	id: string;
};

export type LightspeedRetailUpdatesaleLineItemTaxComponentInput = {
	/** Tax rate ID. */
	rate_id: string;
	/** Tax total. */
	total_tax: number;
};

export type LightspeedRetailUpdatesalePaymentSourceInput = {
	/** The ID of the register used to add this payment to the sale. */
	register_id?: string;
};

export type LightspeedRetailUpdatesalePaymentTypeConfigInput = {
	/** Payment type id to be used for the payment. */
	config_id: string;
};

/** Basic description for a Promotion. */
export type LightspeedRetailUpdatesalePromotionDescriptionInput = {
	/** A short description for the promotion. */
	description?: string;
	/** Auto-generated object ID. */
	id?: string;
	/** The name of the promotion. */
	name?: string;
};

export type LightspeedRetailUpdatesaleSaleAdjustmentInput = {
	amount?: LightspeedRetailUpdatesaleAdjustmentAmountInput;
	/** The name of the adjustment. */
	name?: string;
	source?: LightspeedRetailUpdatesaleAdjustmentSourceInput;
	/** The type of the adjustment. */
	type: 'NON_CASH_FEE' | 'DISCOUNT' | 'TIP';
};

export type LightspeedRetailUpdatesaleSaleLineItemInput = {
	_metadata?: LightspeedRetailUpdatesaleLineItemMetadataInput;
	/** Additional line item attributes. */
	attributes?: Array<LightspeedRetailUpdatesaleLineItemAttributeInput>;
	/** The outlet that should fulfill this line item. Mutually exclusive with pick lists created via `/sales/{sale_id}/pick_lists`. */
	fulfilment_outlet_id?: string;
	/** Existing line item ID. If included in the POST request it will cause an update instead of a creating a new object. */
	id?: string;
	pricing: LightspeedRetailUpdatesaleLineItemPricingInput;
	product: LightspeedRetailUpdatesaleLineItemProductInput;
	/** Quantity of products for the line item. */
	quantity: number;
	source?: LightspeedRetailUpdatesaleLineItemSourceInput;
	/** If defined as `CONFIRMED` for pending sales, the line item will be added as **read-only**. */
	status?: string;
	tax: LightspeedRetailUpdatesaleLineItemTaxInput;
};

export type LightspeedRetailUpdatesaleSalePaymentInput = {
	/** Payment amount. */
	amount: number;
	/** The ID of the billing address to use for this payment. Either this or billing_address_token must be provided when billing address is required. */
	billing_address_id?: string | null;
	/** The token of the billing address to use for this payment. Required when billing_address_id is provided. */
	billing_address_token?: string | null;
	/** The date and time of the payment. */
	date?: string;
	/** Existing payment ID. If included in the POST request it will cause an update instead of a creating a new supplier. */
	id?: string;
	source?: LightspeedRetailUpdatesalePaymentSourceInput;
	type: LightspeedRetailUpdatesalePaymentTypeConfigInput;
};

export type LightspeedRetailUpdatesaleSalePricingInput = {
	/** Adjustments. */
	adjustments?: Array<LightspeedRetailUpdatesaleSaleAdjustmentInput>;
};

export type LightspeedRetailUpdatesaleSaleRequestSourceInput = {
	/** The ID of the user (cashier) who created the sale. */
	author_id: string;
	/** The ID of the sale on the client side or another system where the sale was originally created. */
	id?: string;
	/** The ID of the register where the sale was created. */
	register_id?: string;
	/** This is the identifier of the 3rd party system that the `source_id` is associated with. 'Xero' or 'Magento' would be examples. */
	type?: string;
};

export type LightspeedRetailUpdatesaleServiceItemsInput = {
	item_details?: LightspeedRetailUpdatesaleItemDetailsInput;
	location?: string;
};

export type LightspeedRetailUpdatesaleServiceOrderLineItemInput =
	LightspeedRetailUpdatesaleSaleLineItemInput & {
		promotions?: Array<LightspeedRetailUpdatesalePromotionDescriptionInput>;
		tax_component?: Array<LightspeedRetailUpdatesaleLineItemTaxComponentInput>;
	};

export type LightspeedRetailAddpricebookproductsPriceBookProductsUpdateResponse =
	{
		data?: {
			/** Confirmation message that the request to add/update/delete PriceBookProducts was successful. */
			message?: string | null;
		} | null;
	};

export type LightspeedRetailAddproductfamilyimageAddImageResponse = {
	/** ID of the product family (present when adding to a family) */
	family_id?: string | null;
	/** ID of the newly created image */
	id?: string | null;
	/** The image's position/sequence number */
	position?: number | null;
	/** ID of the product (present when adding to a product) */
	product_id?: string | null;
};

export type LightspeedRetailAddproductimageAddImageResponse = {
	/** ID of the product family (present when adding to a family) */
	family_id?: string | null;
	/** ID of the newly created image */
	id?: string | null;
	/** The image's position/sequence number */
	position?: number | null;
	/** ID of the product (present when adding to a product) */
	product_id?: string | null;
};

export type LightspeedRetailApplydiscountDiscountLineItem = {
	/** Whether the line item is confirmed as part of a layby or on account sale. */
	confirmed?: boolean | null;
	/** Whether loyalty was explicitly set in the product or it just uses the default outlet ratio. */
	explicit_loyalty_value?: boolean | null;
	/** Handle. */
	handle?: string | null;
	/** Line item ID. */
	id?: string | null;
	/** The line item's loyalty value */
	loyalty_value?: number | null;
	/** Indicator to suggest that the price has been adjusted manually, such as through a discount. */
	price_adjusted?: boolean | null;
	/** Product Brand ID. */
	product_brand_id?: string | null;
	/** Product ID */
	product_id?: string | null;
	/** Product Supplier ID. */
	product_supplier_id?: string | null;
	/** Product Tag IDs. */
	product_tag_ids?: Array<string> | null;
	/** Product Type ID. */
	product_type_id?: string | null;
	/** List of promotion IDs applied to this line item. */
	promotion_ids?: Array<string> | null;
	/** Quantity of the line item. */
	quantity?: number | null;
	/** The line item's unit discount */
	unit_discount?: number | null;
	/** The unit price for the line item. */
	unit_price?: number | null;
	/** The line item's unit tax */
	unit_tax?: number | null;
	/** The line item's unit tax discount */
	unit_tax_discount?: number | null;
	/** Product variant parent ID */
	variant_parent_id?: string | null;
};

export type LightspeedRetailApplydiscountDiscountResponse = {
	data?: LightspeedRetailApplydiscountDiscountResponseParam | null;
};

export type LightspeedRetailApplydiscountDiscountResponseParam = {
	promo_code_validation?: LightspeedRetailApplydiscountPromoCodeValidation | null;
	promotions?: Array<LightspeedRetailApplydiscountPromotionDescription> | null;
	sale?: LightspeedRetailApplydiscountDiscountSaleParam | null;
};

export type LightspeedRetailApplydiscountDiscountSaleParam = {
	/** Collection of line items. */
	line_items?: Array<LightspeedRetailApplydiscountDiscountLineItem> | null;
	/** Sale timestamp in UTC, e.g. `2006-01-02T15:04:05` (no timezone suffix). */
	sale_date?: string | null;
	/** Total (tax exclusive) price of the sale */
	total_price?: number | null;
	/** Total tax. */
	total_tax?: number | null;
};

export type LightspeedRetailApplydiscountPromoCodeValidation = {
	/** The promo code itself. */
	promo_code?: string | null;
	/** ID for the promo code. */
	promo_code_id?: string | null;
	/** ID for the promotion. */
	promotion_id?: string | null;
	/** Status field for the promo code. */
	status?: string | null;
};

/** Basic description for a Promotion. */
export type LightspeedRetailApplydiscountPromotionDescription = {
	/** A short description for the promotion. */
	description?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The name of the promotion. */
	name?: string | null;
};

/** Results of successful and failed loyalty adjustments. */
export type LightspeedRetailBulkadjustloyaltybalancesLoyaltyAdjustmentResponse =
	{
		/** adjustments that were successful */
		applied?: Array<{
			/** Updated customer balance as a decimal string. */
			balance?: string | null;
			customer_id?: string | null;
		}> | null;
		/** adjustments that failed */
		errors?: Array<{
			customer_id?: string | null;
			/** update error */
			error?: string | null;
		}> | null;
	};

/** The fields returned by the store_credit /store_credits/balances-bulk */
export type LightspeedRetailBulkbalancesstorecreditlistStoreCreditBalancesBulkResponse =
	{
		/** An array of Store Credit Customer balances */
		data?: Array<LightspeedRetailBulkbalancesstorecreditlistStoreCreditCustomerBalance> | null;
	};

/** The store credit balance and statistics for the customer */
export type LightspeedRetailBulkbalancesstorecreditlistStoreCreditCustomerBalance =
	{
		/** The customers store credit balance. */
		balance?: number | null;
		/** The customers public id. */
		customer_id?: string | null;
		/** Total amount of store credit issued to this customer. */
		total_credit_issued?: number | null;
		/** Total amount of store credit spent by this customer. */
		total_credit_redeemed?: number | null;
	};

/** Store credit customer list with balance and transactions */
export type LightspeedRetailBulkstorecreditlistStoreCreditBulkResponse = {
	/** An array of Store Credit Customers */
	data?: Array<LightspeedRetailBulkstorecreditlistStoreCreditCustomer> | null;
};

/** Store-credit balance and transactions for a customer. */
export type LightspeedRetailBulkstorecreditlistStoreCreditCustomer = {
	/** The customers store credit balance. */
	balance?: number | null;
	/** The customer id. */
	customer_id?: string | null;
	/** URL-safe base64-encoded eight-byte store-credit customer ID. Zero is encoded when no store-credit record exists (including bulk detail results). */
	id?: string | null;
	/** The transactions associated with this customer. */
	store_credit_transactions?: Array<LightspeedRetailBulkstorecreditlistStoreCreditTransaction> | null;
	/** Total amount of store credit issued to this customer. */
	total_credit_issued?: number | null;
	/** Total amount of store credit spent by this customer. */
	total_credit_redeemed?: number | null;
};

/** A store credit operation */
export type LightspeedRetailBulkstorecreditlistStoreCreditTransaction = {
	/** The amount of the transaction */
	amount?: number | null;
	/** Optional operation idempotency identifier, omitted when unset. */
	client_id?: string | null;
	/** The date time the transaction was created. */
	created_at?: string | null;
	/** transaction unique identifier (base64 encoded) */
	id?: string | null;
	/** The notes associated with the transaction. */
	notes?: string | null;
	/** Associated sale ID, omitted when unset rather than emitted as null. */
	sale_id?: string | null;
	/** The type of the transaction */
	type?: string | null;
	/** The user id of the person who performed the transaction, like cashier or an administrator (during a sale or a manual issue) */
	user_id?: string | null;
	/** URL-safe base64-encoded eight-byte ID of the referenced transaction, omitted when unset. */
	reference_id?: string | null;
};

export type LightspeedRetailCloseregisterRegister = {
	/** `0` for **Never**, `1` for **On Save/Layby/Account/Return**, `2` for **Always**. */
	ask_for_note_on_save?: number | null;
	ask_for_user_on_sale?: boolean | null;
	/** Register ID. */
	button_layout_id?: string | null;
	/** **internal** The ID of the payment type used for cash management transactions in this regsiter. */
	cash_managed_payment_type_id?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicates whether a receipt should be emailed after a sale. */
	email_receipt?: boolean | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Invoice number prefix. */
	invoice_prefix?: string | null;
	/** The numeric part of the last issued invoice. */
	invoice_sequence?: number | null;
	/** Invoice number suffix. */
	invoice_suffix?: string | null;
	/** Indicates if the Register is currently open. */
	is_open?: boolean | null;
	/** The Register name. */
	name?: string | null;
	/** A valid ID of an Outlet that this register is associated with. */
	outlet_id?: string | null;
	print_note_on_receipt?: boolean | null;
	/** Indicates whether a receipt should be printed after a sale. */
	print_receipt?: boolean | null;
	/** Default receipt template ID used for this register. */
	receipt_template_id?: string | null;
	/** Date/time when the register was closed. Null if currently open. */
	register_close_time?: string | null;
	/** **internal** The ID of the current register closure object. */
	register_open_sequence_id?: string | null;
	/** Date/time when the register was open. Always in UTC. */
	register_open_time?: string | null;
	show_discounts_on_receipts?: boolean | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailCloseregisterRegisterResponse = {
	data?: LightspeedRetailCloseregisterRegister | null;
};

/** The configuration of a remote business rule. */
export type LightspeedRetailCreateRemoteRuleRemoteBusinessRule = {
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	id?: string | null;
	/** The ID of the application the created the remote business rule. */
	oauth_application_id?: string | null;
	url?: string | null;
};

export type LightspeedRetailCreateRuleBusinessRule = {
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	event_type?: string | null;
	id?: string | null;
	remote_rule_id?: string | null;
};

export type LightspeedRetailCreateSerialnumberSerialNumber = {
	/** The actual serial number value. */
	code?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The ID of the sale line item where this serial number was sold, or null. */
	line_item_id?: string | null;
	/** The ID of the outlet where the serial number is located. */
	outlet_id?: string | null;
	/** The ID of the product associated with the serial number. */
	product_id?: string | null;
	/** The ID of the sale where this serial number was sold, or null. */
	sale_id?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailCreateSerialnumberSerialNumberResponse = {
	data?: LightspeedRetailCreateSerialnumberSerialNumber | null;
};

export type LightspeedRetailCreateconsignmentConsignment = {
	/** 11-28T19:02:15+00:00 (timestamp) - Consignment creation date. */
	consignment_date?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** 11-30T19:08:541+00:00 (timestamp) - Due date. */
	due_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Tue 29 Nov 2016 (string) - Consignment name. For orders, the note field in the UI will be the name value. */
	name?: string | null;
	/** A valid ID of an outlet where stock will be received. */
	outlet_id?: string | null;
	/** 11-30T19:08:541+00:00 (timestamp) - The date when consignment was received. */
	received_at?: string | null;
	/** Order number.+ `total_count_gain` (number) */
	reference?: string | null;
	/** A valid ID of an outlet where stock will come from. **Stock transfers only**. */
	source_outlet_id?: string | null;
	/** * Supplier Order: One of `OPEN`, `SENT`, `DISPATCHED`, `RECEIVED`, `CANCELLED` * Outlet Transfer: One of `OPEN`, `SENT`, `RECEIVED`, `CANCELLED` * Return Order: One of `OPEN`, `SENT`, `CANCELLED` * Stocktake: One of `STOCKTAKE_SCHEDULED`, `STOCKTAKE_IN_PROGRESS`,… */
	status?: string | null;
	/** a valid supplier ID. */
	supplier_id?: string | null;
	/** Supplier invoice number. */
	supplier_invoice?: string | null;
	/** The cost of items over the expected level. */
	total_cost_gain?: number | null;
	/** The cost of items below the expected level. */
	total_cost_loss?: number | null;
	/** The number of items over the expected level. */
	total_count_gain?: number | null;
	/** The number of items below the expected level. */
	total_count_loss?: number | null;
	/** One of `SUPPLIER`, `OUTLET`, `STOCKTAKE`, `RETURN`. */
	type?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailCreateconsignmentConsignmentResponse = {
	data?: LightspeedRetailCreateconsignmentConsignment | null;
};

export type LightspeedRetailCreateconsignmentproductInventoryCountItem = {
	/** The cost of the item. */
	cost?: string | null;
	/** Expected item count. */
	count?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** The deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicated whether the item was included via a filter. Can be `null`. For full count (no filters) always `true`. */
	is_included?: boolean | null;
	/** The ID of the product associated with this count item. */
	product_id?: string | null;
	product_sku?: string | null;
	/** Observed item count. */
	received?: string | null;
	/** The status of the item. One of: `PENDING`, `SUCCESS`. */
	status?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailCreateconsignmentproductInventoryCountItemResponse =
	{
		data?: LightspeedRetailCreateconsignmentproductInventoryCountItem | null;
	};

export type LightspeedRetailCreatecustomerCustomer = {
	/** Customer's unpaid balance. */
	balance?: number | null;
	/** Company name. */
	company_name?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Custom field 1. Can be used to store random data. */
	custom_field_1?: string | null;
	/** Custom field 2. */
	custom_field_2?: string | null;
	/** Custom field 3. */
	custom_field_3?: string | null;
	/** Custom field 4. */
	custom_field_4?: string | null;
	/** Customer code used for claiming loyalty. */
	customer_code?: string | null;
	/** Customer group ID. */
	customer_group_id?: string | null;
	/** Birthday. */
	date_of_birth?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicates whether the customer opted out of email communications. */
	do_not_email?: boolean | null;
	/** Customer's email address. */
	email?: string | null;
	enable_loyalty?: boolean | null;
	/** Indicates whether the customer opted in to SMS communications. */
	enable_promotional_sms?: boolean | null;
	/** Fax no. */
	fax?: string | null;
	/** Customer's first name. */
	first_name?: string | null;
	/** Customer's gender. Can be `M`, `F` or null. */
	gender?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Customer 's last name. */
	last_name?: string | null;
	/** Customer's loyalty balance. */
	loyalty_balance?: number | null;
	/** Mobile phone no. */
	mobile?: string | null;
	/** Customers full name. **deprecated** */
	name?: string | null;
	/** Customer note. */
	note?: string | null;
	/** Customer's OnAccount Limit. */
	on_account_limit?: number | null;
	/** Phone no. */
	phone?: string | null;
	/** Physical address, line 1. */
	physical_address_1?: string | null;
	/** Physical address, line 2. */
	physical_address_2?: string | null;
	/** Physical address, city. */
	physical_city?: string | null;
	/** Physical address, country code. */
	physical_country_id?: string | null;
	/** Physical address, post code. */
	physical_postcode?: string | null;
	/** Physical address, state. */
	physical_state?: string | null;
	/** Physical address, suburb. */
	physical_suburb?: string | null;
	/** Postal address, line 1. */
	postal_address_1?: string | null;
	/** Postal address, line 2. */
	postal_address_2?: string | null;
	/** Postal address, city. */
	postal_city?: string | null;
	/** Postal address, country code. */
	postal_country_id?: string | null;
	/** Postal address, post code. */
	postal_postcode?: string | null;
	/** Postal address, state. */
	postal_state?: string | null;
	/** Postal address, suburb. */
	postal_suburb?: string | null;
	/** Customer's tax ID. */
	tax_id?: string | null;
	/** Twitter handle. */
	twitter?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
	/** Website URL. */
	website?: string | null;
	/** Customer's spending this year. */
	year_to_date?: number | null;
};

export type LightspeedRetailCreatecustomerCustomerResponse = {
	data?: LightspeedRetailCreatecustomerCustomer | null;
};

export type LightspeedRetailCreatecustomeraddressCustomerAddress = {
	/** Primary address line (street address, P.O. box, etc.). */
	address_line_1?: string | null;
	/** Secondary address line (apartment, suite, unit, building, floor, etc.). */
	address_line_2?: string | null;
	/** City or town name. */
	city?: string | null;
	/** ISO 3166-1 alpha-2 country code (e.g., US, NZ, AU). */
	country_code?: string | null;
	/** Full country name derived from the country code. */
	country_name?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** The unique identifier of the customer this address belongs to. */
	customer_id?: string | null;
	/** Auto-generated address ID. */
	id?: number | null;
	/** Postal code or ZIP code. */
	postcode?: string | null;
	/** State, province, or region name. */
	state?: string | null;
	/** State or province code. Required for US and CA. */
	state_code?: string | null;
	/** Suburb or district. */
	suburb?: string | null;
	/** The type of address. */
	type?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
};

export type LightspeedRetailCreatecustomeraddressCustomerAddressCreateResponse =
	{
		data?:
			| (LightspeedRetailCreatecustomeraddressCustomerAddress & {
					/** Token to be used when associating this address with a sale. */
					id_token?: string | null;
			  })
			| null;
	};

export type LightspeedRetailCreatecustomercontactchannelContactChannel = {
	/** The identifier of the contact channel. */
	id?: string | null;
	/** Whether this is the default channel for its `type`. */
	is_default?: boolean | null;
	/** Optional free-text note. Omitted when not set. */
	note?: string | null;
	/** Position of the channel in ordered listings. */
	sort_order?: number | null;
	type?: LightspeedRetailCreatecustomercontactchannelContactChannelType | null;
	/** The contact value, such as an email address, phone number or profile URL. For social network types the value is normalized before it is stored, so it can differ from the submitted one. */
	value?: string | null;
};

export type LightspeedRetailCreatecustomercontactchannelContactChannelResponse =
	{
		data?: LightspeedRetailCreatecustomercontactchannelContactChannel | null;
	};

/** The kind of contact channel. */
export type LightspeedRetailCreatecustomercontactchannelContactChannelType =
	string;

export type LightspeedRetailCreatecustomergroupCustomerGroup = {
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** The customer group identifier. */
	group_id?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The customer group name. */
	name?: string | null;
	/** The retailer identifier */
	retailer_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailCreatecustomergroupCustomerGroupResponse = {
	data?: LightspeedRetailCreatecustomergroupCustomerGroup | null;
};

/** The type, name, and configuration of a custom field. */
export type LightspeedRetailCreatecustomfieldCustomFieldDefinition = {
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** Is this custom field be editable in the UI. */
	editable_in_ui?: boolean | null;
	/** The type of entity. */
	entity?: string | null;
	id?: string | null;
	name?: string | null;
	title?: string | null;
	/** The type of the value to be stored using this custom field. */
	type?: string | null;
	/** Is this custom field visible in the UI. */
	visible_in_ui?: boolean | null;
};

/** A custom inventory adjustment reason that retailers can use when creating stock adjustments. */
export type LightspeedRetailCreatecustominventoryadjustmentreasonCustomInventoryAdjustmentReason =
	{
		/** The creation timestamp in RFC 3339 format. */
		created_at?: string | null;
		/** Whether the reason can be selected when creating stock adjustments. */
		enabled?: boolean | null;
		/** Auto-generated object ID. */
		id?: string | null;
		/** `true` when the reason was created via the API; `false` when created via the X-Series UI. */
		is_from_external_source?: boolean | null;
		/** Display name of the reason. Unique within the retailer. Max 30 characters. */
		name?: string | null;
		/** Whether the reason can be used for positive (stock-in) or negative (stock-out) adjustments. */
		type?: string | null;
		/** The last update timestamp in RFC 3339 format. */
		updated_at?: string | null;
		/** Auto-incrementing object version number. */
		version?: number | null;
	};

/** A single custom inventory adjustment reason response. */
export type LightspeedRetailCreatecustominventoryadjustmentreasonCustomInventoryAdjustmentReasonSingleton =
	{
		data?: LightspeedRetailCreatecustominventoryadjustmentreasonCustomInventoryAdjustmentReason | null;
	};

/** A gift card with monetary values represented as strings for precision. */
export type LightspeedRetailCreategiftcardGiftCard = {
	/** The balance of the gift card, represented as a string for precision. */
	balance?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** The expiry timestamp in UTC. */
	expires_at?: string | null;
	/** An array of Gift Card Transactions. */
	gift_card_transactions?: Array<LightspeedRetailCreategiftcardGiftCardTransaction> | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The gift card number. */
	number?: string | null;
	/** The ID of the sale associated with the gift card creation, if it was created through a register sale. Null if the gift card was created directly via the API. */
	sale_id?: string | null;
	/** The source system where the gift card was created (e.g. x-series, e-series). */
	sale_source?: string | null;
	/** The gift card status. */
	status?: string | null;
	/** The amount redeemed with this gift card, represented as a string for precision. */
	total_redeemed?: string | null;
	/** The amount loaded onto this gift card during activation or reloading, represented as a string for precision. */
	total_sold?: string | null;
};

/** A single gift card response. */
export type LightspeedRetailCreategiftcardGiftCardSingleton = {
	data?: LightspeedRetailCreategiftcardGiftCard | null;
};

/** A gift card transaction with the amount represented as a string for precision. */
export type LightspeedRetailCreategiftcardGiftCardTransaction = {
	/** The transaction amount, represented as a string for precision. */
	amount?: string | null;
	/** The client id is a unique transaction identifier. The client must provide this and is normally the transaction id from the client system. */
	client_id?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The source of the transaction. */
	source?: string | null;
	/** The source id is a unique identifier for the transaction in the source system. */
	source_id?: string | null;
	/** The type of transaction. */
	type?: string | null;
	/** The user id associated with the transaction. */
	user_id?: string | null;
};

/** A gift card transaction with the amount represented as a string for precision. */
export type LightspeedRetailCreategiftcardtransactionGiftCardTransaction = {
	/** The transaction amount, represented as a string for precision. */
	amount?: string | null;
	/** The client id is a unique transaction identifier. The client must provide this and is normally the transaction id from the client system. */
	client_id?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The source of the transaction. */
	source?: string | null;
	/** The source id is a unique identifier for the transaction in the source system. */
	source_id?: string | null;
	/** The type of transaction. */
	type?: string | null;
	/** The user id associated with the transaction. */
	user_id?: string | null;
};

/** A single gift card transaction response. */
export type LightspeedRetailCreategiftcardtransactionGiftCardTransactionSingleton =
	{
		data?: LightspeedRetailCreategiftcardtransactionGiftCardTransaction | null;
	};

export type LightspeedRetailCreatepricebookv3Attribute = {
	/** The key for the attribute. */
	key?: string | null;
	/** The value for the attribute. */
	value?: string | null;
};

export type LightspeedRetailCreatepricebookv3CustomerGroup = {
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** The customer group identifier. */
	group_id?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The customer group name. */
	name?: string | null;
	/** The retailer identifier */
	retailer_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailCreatepricebookv3Outlet = {
	/** The outlet attributes such as `low_stock_warning`, `disable_fbt_sell_screen`, `order_reference`, `order_reference_prefix`, `return_reference`, `return_reference_prefix`. An attribute is only returned once a value has been saved for the outlet. `disable_fbt_sell_screen` reflects the "Suggest… */
	attributes?: Array<LightspeedRetailCreatepricebookv3Attribute> | null;
	/** Currency name. */
	currency?: string | null;
	/** Currency symbol. */
	currency_symbol?: string | null;
	/** Default tax id used for sales in this outlet. **deprecated** */
	default_tax_id?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicates whether prices in this outlet should be displayed as tax-inclusive. */
	display_prices?: string | null;
	/** Specified email for the outlet. */
	email?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Geographical latitude of the outlet. */
	latitude?: string | null;
	/** Geographical longitude of the outlet. */
	longitude?: string | null;
	/** The outlet name. */
	name?: string | null;
	/** Contact phone number for the outlet. */
	phone?: string | null;
	/** Physical address, line 1. */
	physical_address_1?: string | null;
	/** Physical address, line 2. */
	physical_address_2?: string | null;
	/** Physical address, city. */
	physical_city?: string | null;
	/** Physical address, country code. */
	physical_country_id?: string | null;
	/** Physical address, post code. */
	physical_postcode?: string | null;
	/** Physical address, state. */
	physical_state?: string | null;
	/** Physical address, suburb. */
	physical_suburb?: string | null;
	/** Outlet timezone. **read only** */
	time_zone?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailCreatepricebookv3PriceBookCreateResponse = {
	data?: LightspeedRetailCreatepricebookv3PriceBookCreateResponseData | null;
};

export type LightspeedRetailCreatepricebookv3PriceBookCreateResponseData = {
	created_at?: string | null;
	customer_groups?: Array<LightspeedRetailCreatepricebookv3CustomerGroup> | null;
	deleted_at?: string | null;
	id?: string | null;
	name?: string | null;
	online_channels?: Array<LightspeedRetailCreatepricebookv3PriceBookOnlineChannel> | null;
	outlets?: Array<LightspeedRetailCreatepricebookv3Outlet> | null;
	/** The promotion name, or null if none is set. */
	promotion_name?: string | null;
	purpose?: string | null;
	/** `"0"` for all platforms, `"1"` for in store, or `"2"` for ecommerce. */
	restrict_to_platform_key?: string | null;
	/** The display label for the platform restriction. */
	restrict_to_platform_label?: string | null;
	type?: string | null;
	updated_at?: string | null;
	valid_from?: string | null;
	valid_to?: string | null;
	version?: number | null;
};

/** Online sales channel associated with a price book. */
export type LightspeedRetailCreatepricebookv3PriceBookOnlineChannel = {
	/** Channel type. */
	channel_type?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Channel name. */
	name?: string | null;
	/** Associated register ID. */
	register_id?: string | null;
	/** Associated retailer ID. */
	retailer_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

/** Action triggered by a promotion. */
export type LightspeedRetailCreatepromotionAction = {
	exclude?: Array<LightspeedRetailCreatepromotionFilter> | null;
	include?: Array<LightspeedRetailCreatepromotionFilter> | null;
	/** Maximum quantity, if required by the action type. */
	max_quantity?: number | null;
	/** Minimum quantity, if required by the action type. */
	min_quantity?: number | null;
	/** Quantity, if required by the action type. */
	quantity?: number | null;
	/** The type of action. */
	type?: string | null;
	/** Value associated with the action. */
	value?: number | null;
};

/** A condition to determine whether a promotion should apply to a sale. */
export type LightspeedRetailCreatepromotionCondition = {
	exclude?: Array<LightspeedRetailCreatepromotionFilter> | null;
	include?: Array<LightspeedRetailCreatepromotionFilter> | null;
	/** Maximum quantity, if required by the condition type. */
	max_quantity?: number | null;
	/** Minimum price, if required by the condition type. */
	min_price?: number | null;
	/** Minimum quantity, if required by the condition type. */
	min_quantity?: number | null;
	/** Quantity, if required by the condition type. */
	quantity?: number | null;
	/** Condition type. */
	type?: string | null;
};

export type LightspeedRetailCreatepromotionFilter = {
	/** name of the filter field */
	field?: string | null;
	/** value of the filter field */
	value?: string | null;
};

export type LightspeedRetailCreatepromotionPromoCode = {
	/** Code for use in the promotion. */
	code?: string | null;
	/** Time the code was created. */
	created_at?: string | null;
	created_user?: LightspeedRetailCreatepromotionPromoCodeUser | null;
	/** Created User ID. */
	created_user_id?: string | null;
	/** Name of the group. */
	group_name?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Redemption limit for this promotion. */
	limit?: number | null;
	/** Promotion ID. */
	promotion_id?: string | null;
	/** Number of times this code has been redeemed. */
	redeemed?: number | null;
};

export type LightspeedRetailCreatepromotionPromoCodeUser = {
	/** Full user's name to be used for display in the UI. */
	display_name?: string | null;
	/** User's email address. */
	email?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** URL of the default-sized user's avatar. */
	image_source?: string | null;
	images?: LightspeedRetailCreatepromotionUserImages | null;
	/** User's username used for login. */
	username?: string | null;
};

export type LightspeedRetailCreatepromotionPromotionPromoCodeSummary = {
	/** The redeemed amount */
	redeemed_amount?: number | null;
	/** The total for the promo code */
	total_promo_code?: number | null;
} | null;

/** A Promotion defines rules and actions for discounting products as part of a sales promotion. */
export type LightspeedRetailCreatepromotionPromotionResponse = {
	action?: LightspeedRetailCreatepromotionAction | null;
	/** A list of promo codes to associate with this promotion. */
	add_promo_code?: Array<LightspeedRetailCreatepromotionPromoCode> | null;
	/** A list of channels for the promotion. Can be `Register`, `Ecommerce`. */
	channels?: Array<string> | null;
	/** Whether this promotion can be combined with an online coupon. */
	combinable_with_coupon?: boolean | null;
	condition?: LightspeedRetailCreatepromotionCondition | null;
	/** A list of customer group IDs for the promotion. */
	customer_group_ids?: Array<string> | null;
	/** A short description for the promotion. */
	description?: string | null;
	/** The time the promotion ends, in UTC, e.g. `2006-01-02T15:04:05` (no timezone suffix). */
	end_time?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The loyalty multiplier for the promotion. */
	loyalty_multiplier?: number | null;
	/** The name of the promotion. */
	name?: string | null;
	/** A list of online channel IDs for the promotion. */
	online_channel_ids?: Array<string> | null;
	/** A list of outlet IDs for the promotion. */
	outlet_ids?: Array<string> | null;
	promo_code_summary?: LightspeedRetailCreatepromotionPromotionPromoCodeSummary | null;
	recurring_promotion?: LightspeedRetailCreatepromotionRecurringPromotion | null;
	/** Whether this promotion is shown as part of potential promotions. */
	show_potential?: boolean | null;
	/** The time the promotion begins, in UTC, e.g. `2006-01-02T15:04:05` (no timezone suffix). */
	start_time?: string | null;
	/** The status of the promotion. */
	status?: string | null;
	/** Whether or not this promotion uses promo codes. */
	use_promo_code?: boolean | null;
};

export type LightspeedRetailCreatepromotionRecurringPromotion = {
	/** The time the recurring promotion ends. */
	end_time?: string | null;
	/** Recurring Promotion ID. */
	id?: string | null;
	/** The occurrence type of the recurring promotion. */
	occurrence_type?: string | null;
	/** A list of the promotion occurrences. */
	recurring_promotion_occurrences?: Array<LightspeedRetailCreatepromotionRecurringPromotionOccurrence> | null;
	/** The time the recurring promotion begins. */
	start_time?: string | null;
} | null;

export type LightspeedRetailCreatepromotionRecurringPromotionOccurrence = {
	/** The day of week of the recurring promotion. */
	day_of_week?: string | null;
	/** Recurring Promotion occurrence ID. */
	id?: string | null;
};

/** On object containing URLs for different sizes of the user’s avatar. */
export type LightspeedRetailCreatepromotionUserImages = {
	original?: string | null;
	sl?: string | null;
	sm?: string | null;
	ss?: string | null;
	st?: string | null;
	standard?: string | null;
	thumb?: string | null;
} | null;

export type LightspeedRetailCreatesaleCustomizationFile = {
	/** The name of the file. */
	filename?: string | null;
	/** The ID of the file. */
	id?: string | null;
	/** Storage provider of the file. */
	provider?: string | null;
	/** Size of the file in bytes. */
	size?: number | null;
};

export type LightspeedRetailCreatesaleEcomCustomCharge = {
	/** Display name of eCom custom charge. */
	name?: string | null;
	/** Unique identifier of eCom custom charge type. */
	source_id?: string | null;
	/** Collection of tax components associated with specific eCom custom charge. */
	tax_components?: Array<LightspeedRetailCreatesaleEcomCustomChargeTaxComponent> | null;
	/** Tax exclusive amount for specific eCom custom charge. */
	total?: number | null;
	/** Tax inclusive amount for specific eCom custom charge. */
	total_incl?: number | null;
	/** Total tax for specific eCom custom charge. */
	total_tax?: number | null;
};

export type LightspeedRetailCreatesaleEcomCustomChargeTaxComponent = {
	/** Tax rate ID. */
	rate_id?: string | null;
	/** Tax total. */
	total_tax?: string | null;
};

export type LightspeedRetailCreatesaleIntegrationSource = {
	/** Integration source ID. */
	id?: string | null;
	/** Integration source type. */
	type?: string | null;
};

export type LightspeedRetailCreatesaleLineItemAttribute = {
	/** Attribute name. (`line_note` for a line item note.) */
	name?: string | null;
	/** Attribute value. (For `line_note`, the string value of the line_item note.) */
	value?: string | null;
};

export type LightspeedRetailCreatesaleLineItemCustomization = {
	/** The field type of the customization. */
	field_type?: string | null;
	/** Files attached to this customization. */
	files?: Array<LightspeedRetailCreatesaleCustomizationFile> | null;
	/** The ID of the customization. */
	id?: string | null;
	/** The name of the customization. */
	name?: string | null;
	/** The value of the customization. */
	value?: string | null;
};

export type LightspeedRetailCreatesaleLineItemProductDetails = {
	/** The handle of the product associated with this line item. */
	handle?: string | null;
	/** The ID of the product associated with this line item. */
	id?: string | null;
	/** The name of the product associated with this line item. */
	name?: string | null;
	/** The SKU of the product associated with this line item. */
	sku?: string | null;
};

export type LightspeedRetailCreatesaleLineItemPromotion = {
	/** Promotion discount amount. */
	amount?: number | null;
	/** Promotion ID. */
	id?: string | null;
	/** Promotion name. */
	name?: string | null;
	/** Promo code used. */
	promo_code?: string | null;
	/** Promo code ID. */
	promo_code_id?: string | null;
};

export type LightspeedRetailCreatesaleLineItemResponseMetadata = {
	/** Indicates whether the price was overridden, preventing recalculation of the total price based on the price from the database. */
	is_price_override?: boolean | null;
	/** Indicates whether the retail price is tax inclusive. */
	is_retail_price_tax_inclusive?: boolean | null;
	/** Order of the line item in the sale. */
	sequence?: number | null;
	/** Tax components for this line item. */
	tax_components?: Array<LightspeedRetailCreatesaleLineItemTaxComponentResponse> | null;
};

export type LightspeedRetailCreatesaleLineItemResponsePricing = {
	/** Unit cost for the line item. */
	cost?: number | null;
	/** Total cost for the line item (`cost` × `quantity`). */
	cost_total?: number | null;
	/** Discount value of the line item. */
	discount?: number | null;
	/** Total discount for the line item (`discount` × `quantity`). */
	discount_total?: number | null;
	/** The value that should be added to associated customer's loyalty balance. */
	loyalty_amount?: number | null;
	/** Total loyalty value for the line item (`loyalty_amount` × `quantity`). */
	loyalty_amount_total?: number | null;
	/** Unit price of the line item. */
	price?: number | null;
	/** Total price for the line item. */
	total?: number | null;
};

export type LightspeedRetailCreatesaleLineItemResponseSource = {
	/** The ID of the register which was used to add this line item to the sale. */
	register_id?: string | null;
};

export type LightspeedRetailCreatesaleLineItemResponseTax = {
	/** The unit tax value associated with this line item. */
	amount?: number | null;
	/** The ID of the tax associated with this line item. */
	id?: string | null;
	/** The name of the tax associated with this line item. */
	name?: string | null;
	/** The rate of the tax associated with this line item. */
	rate?: number | null;
	/** Total tax value. */
	total?: number | null;
};

export type LightspeedRetailCreatesaleLineItemReturn = {
	/** Indicates whether this line item is a return. */
	is_return?: boolean | null;
	/** Return reason. */
	reason?: string | null;
};

export type LightspeedRetailCreatesaleLineItemSurcharge = {
	/** Collection of tax components associated with the surcharge. */
	tax_components?: Array<LightspeedRetailCreatesaleLineItemTaxComponentResponse> | null;
	/** Tax exclusive surcharge amount for a specific payment. */
	value?: number | null;
};

export type LightspeedRetailCreatesaleLineItemTaxComponentResponse = {
	/** Tax rate ID. */
	rate_id?: string | null;
	/** Tax total. */
	total_tax?: number | null;
};

export type LightspeedRetailCreatesalePaymentExternalApplication = {
	/** ID of the external application. */
	application_id?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** ID from the external application. */
	external_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
};

/** External attributes for the payment. Additional dynamic keys may be present. */
export type LightspeedRetailCreatesalePaymentExternalAttribute = {
	/** Last 4 digits of the card. */
	card_last_four_digits?: string | null;
	/** Source of the external attribute. */
	source?: string | null;
	/** Transaction ID from the external system. */
	transaction_id?: string | null;
};

export type LightspeedRetailCreatesalePaymentIntegration = {
	/** Last 4 digits of the card. */
	card_last4?: string | null;
	/** Whether the payment is authorized. */
	is_authorized?: boolean | null;
	/** Receipt number from the payment integration. */
	receipt_number?: string | null;
	source?: LightspeedRetailCreatesaleIntegrationSource | null;
	/** Transaction ID from the payment integration. */
	transaction_id?: string | null;
};

export type LightspeedRetailCreatesalePaymentResponseMetadata = {
	/** Register open sequence ID. */
	register_open_sequence_id?: string | null;
};

export type LightspeedRetailCreatesalePaymentResponseSource = {
	/** Integrator-derived payment source ID. Non-null when the integrator provides a transaction ID. */
	id?: string | null;
	/** A valid outlet ID. */
	outlet_id?: string | null;
	/** The ID of the register used to add this payment to the sale. */
	register_id?: string | null;
};

export type LightspeedRetailCreatesalePaymentSurcharge = {
	/** Surcharge amount. */
	amount?: number | null;
	/** Specifies the rule of the surcharge to be applied. */
	rule?: string | null;
};

export type LightspeedRetailCreatesalePaymentTypeDetails = {
	/** Payment type id to be used for the payment. */
	config_id?: string | null;
	/** **internal** Global payment type ID. Irrelevant for external use. */
	id?: string | null;
	/** The label of the payment type. */
	label?: string | null;
	/** The name of the payment type. */
	name?: string | null;
};

/** Sale object */
export type LightspeedRetailCreatesaleSale = {
	_metadata?:
		| (
				| LightspeedRetailCreatesaleSaleResponseMetadata
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** Collection of aggregated adjustments. */
	adjustments?: Array<LightspeedRetailCreatesaleSaleResponseAdjustment> | null;
	/** Attributes for this sale. */
	attributes?: Array<string> | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** The ID of the customer associated with this sale. */
	customer_id?: string | null;
	/** Sale timestamp in UTC. */
	date?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Collection of eCom custom charges associated with the sale. */
	ecom_custom_charges?: Array<LightspeedRetailCreatesaleEcomCustomCharge> | null;
	/** External applications associated with the sale. */
	external_applications?: Array<LightspeedRetailCreatesaleSaleExternalApplication> | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Invoice number which if provided, should use the prefix and suffix defined for the register. */
	invoice_number?: string | null;
	/** Collection of line items. */
	line_items?: Array<LightspeedRetailCreatesaleSaleResponseLineItem> | null;
	/** Sale Note. */
	note?: string | null;
	/** Collection of payments. */
	payments?: Array<LightspeedRetailCreatesaleSaleResponsePayment> | null;
	/** The receipt number for the sale. */
	receipt_number?: string | null;
	return?:
		| (
				| LightspeedRetailCreatesaleSaleReturn
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** Short, unique code used for loyalty tracking purposes. */
	short_code?: string | null;
	source?:
		| (
				| LightspeedRetailCreatesaleSaleResponseSource
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** State of the sale. */
	state?: string | null;
	/** Collection of taxes. */
	taxes?: Array<LightspeedRetailCreatesaleSaleResponseTax> | null;
	totals?: LightspeedRetailCreatesaleSaleTotals | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
};

export type LightspeedRetailCreatesaleSaleAuthor = {
	/** The ID of the user (cashier) who created the sale. */
	id?: string | null;
	/** The username of the user who created the sale. */
	name?: string | null;
};

export type LightspeedRetailCreatesaleSaleExternalApplication = {
	/** ID of the external application. */
	application_id?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** ID from the external application. */
	external_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Version of the external application record. */
	version?: number | null;
};

export type LightspeedRetailCreatesaleSaleResponse = {
	data?: LightspeedRetailCreatesaleSale | null;
};

/** Sale-level adjustment totals compounded by adjustment type. E-commerce custom charge adjustments are returned separately in `ecom_custom_charges`. */
export type LightspeedRetailCreatesaleSaleResponseAdjustment = {
	/** The adjustment type, such as `NON_CASH_FEE` or `SURCHARGE`. */
	adjustment_type?: string | null;
	/** Display name from the first adjustment in the compounded adjustment group. */
	name?: string | null;
	/** Tax component totals for this adjustment group. */
	tax_components?: Array<LightspeedRetailCreatesaleLineItemTaxComponentResponse> | null;
	/** Sum of fixed, non-each adjustment values for this credit or debit adjustment group. */
	total?: number | null;
};

export type LightspeedRetailCreatesaleSaleResponseLineItem = {
	_metadata?:
		| (
				| LightspeedRetailCreatesaleLineItemResponseMetadata
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** Additional line item attributes. */
	attributes?: Array<LightspeedRetailCreatesaleLineItemAttribute> | null;
	/** Product customizations for this line item. */
	customizations?: Array<LightspeedRetailCreatesaleLineItemCustomization> | null;
	/** Gift card number if this line item is a gift card. */
	gift_card_number?: string | null;
	/** The ID of this line item. */
	id?: string | null;
	/** Line item note. */
	note?: string | null;
	pricing?: LightspeedRetailCreatesaleLineItemResponsePricing | null;
	product?: LightspeedRetailCreatesaleLineItemProductDetails | null;
	/** Promotions applied to this line item. */
	promotions?: Array<LightspeedRetailCreatesaleLineItemPromotion> | null;
	/** Quantity of products for the line item. */
	quantity?: number | null;
	return?:
		| (
				| LightspeedRetailCreatesaleLineItemReturn
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** The ID of the salesperson associated with this line item. Salesperson IDs can be retrieved from the /api/{version}/users endpoint. Only needed when this line item is not sold by current login user. */
	salesperson_id?: string | null;
	source?: LightspeedRetailCreatesaleLineItemResponseSource | null;
	/** If defined as `CONFIRMED` for pending sales, the line item will be added as **read-only**. */
	status?: string | null;
	/** Collection of surcharges associated with the line item. */
	surcharges?: Array<LightspeedRetailCreatesaleLineItemSurcharge> | null;
	tax?: LightspeedRetailCreatesaleLineItemResponseTax | null;
};

export type LightspeedRetailCreatesaleSaleResponseMetadata = {
	/** The sequence ID of the register open at the time the sale was completed. */
	complete_open_sequence_id?: string | null;
	/** Whether the sale has unsynced on-account payments. */
	has_unsynced_on_account_payments?: boolean | null;
	/** Market ID. */
	market_id?: string | null;
	/** Whether revenue has been recognised. */
	revenue_recognised?: boolean | null;
	/** Whether revenue recognition feature is enabled. */
	revenue_recognition_feature?: boolean | null;
	/** Monotonically increasing version number of the sale. */
	version?: number | null;
	/** Xero invoice reference ID. Only editable for `ONACCOUNT` sales. */
	xero_reference?: string | null;
};

export type LightspeedRetailCreatesaleSaleResponsePayment = {
	_metadata?: LightspeedRetailCreatesalePaymentResponseMetadata | null;
	/** Payment amount. */
	amount?: number | null;
	/** The ID of the billing address associated with this payment. */
	billing_address_id?: string | null;
	/** Payment date in UTC. */
	date?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** External applications associated with the payment. */
	external_applications?: Array<LightspeedRetailCreatesalePaymentExternalApplication> | null;
	/** External attributes for the payment. */
	external_attributes?: Array<LightspeedRetailCreatesalePaymentExternalAttribute> | null;
	/** Auto-generated payment ID. */
	id?: string | null;
	/** Payment integration details. */
	integrations?: Array<LightspeedRetailCreatesalePaymentIntegration> | null;
	source?: LightspeedRetailCreatesalePaymentResponseSource | null;
	surcharge?: LightspeedRetailCreatesalePaymentSurcharge | null;
	type?: LightspeedRetailCreatesalePaymentTypeDetails | null;
};

export type LightspeedRetailCreatesaleSaleResponseSource = {
	author?: LightspeedRetailCreatesaleSaleAuthor | null;
	/** The ID of the sale on the client side or another system where the sale was originally created. */
	id?: string | null;
	/** The ID of the outlet where the sale was created. */
	outlet_id?: string | null;
	/** The ID of the register where the sale was created. */
	register_id?: string | null;
	/** This is the identifier of the 3rd party system that the `source_id` is associated with. 'Xero' or 'Magento' would be examples. */
	type?: string | null;
};

export type LightspeedRetailCreatesaleSaleResponseTax = {
	/** Auto-generated object ID. */
	id?: string | null;
	/** The name of the tax. */
	name?: string | null;
	/** The rate of the tax. `0.1 = 10%`. */
	rate?: number | null;
	/** The total tax value for this tax. */
	tax?: number | null;
};

export type LightspeedRetailCreatesaleSaleReturn = {
	/** Indicates whether this sale is a return. */
	is_return?: boolean | null;
	/** Reference ID to a different sale if this sale was created as a return. */
	original_sale_id?: string | null;
	/** IDs of return sales created from this sale. */
	return_sale_ids?: Array<string> | null;
} | null;

export type LightspeedRetailCreatesaleSaleTotals = {
	/** Total loyalty value for this sale. */
	loyalty?: number | null;
	/** Total price for this sale, tax exclusive. */
	price?: number | null;
	/** Total price for this sale, tax inclusive. */
	price_incl_tax?: number | null;
	/** Total surcharge value for this sale. */
	surcharge?: number | null;
	/** Total tax value for this sale. */
	tax?: number | null;
};

export type LightspeedRetailCreateserviceDailyAgenda = {
	date?: string | null;
	minutes_scheduled?: number | null;
} | null;

export type LightspeedRetailCreateserviceDetailedService = {
	/** An array of service notes, or null if no notes exist. */
	notes?: Array<LightspeedRetailCreateserviceServiceNote> | null;
	service?: LightspeedRetailCreateserviceServiceOrder | null;
	serviceItems?: LightspeedRetailCreateserviceServiceItems | null;
};

export type LightspeedRetailCreateserviceItemDetails = {
	description?: string | null;
	initial_condition?: string | null;
	item_id?: string | null;
	item_name?: string | null;
	serial_number?: string | null;
};

export type LightspeedRetailCreateserviceLineItemTaxComponent = {
	/** Tax rate ID. */
	rate_id?: string | null;
	/** Tax total. */
	total_tax?: number | null;
};

/** Basic description for a Promotion. */
export type LightspeedRetailCreateservicePromotionDescription = {
	/** A short description for the promotion. */
	description?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The name of the promotion. */
	name?: string | null;
};

export type LightspeedRetailCreateserviceRole = {
	/** Auto-generated object ID. */
	id?: string | null;
	/** The Role name. */
	name?: string | null;
	/** A system role id of the Role. Will be either '100', '200', or '300'. */
	system_role_id?: string | null;
};

export type LightspeedRetailCreateserviceServiceItems = {
	item_details?: LightspeedRetailCreateserviceItemDetails | null;
	location?: string | null;
};

export type LightspeedRetailCreateserviceServiceNote = {
	body?: string | null;
	createdAt?: string | null;
	id?: string | null;
	/** Whether the note should be printed in the service receipt or not */
	is_visible_to_customer?: boolean | null;
	/** Deprecated: Use top-level location field on ServiceOrder instead. Location where the service will be performed */
	location?: string | null;
	serviceId?: string | null;
	serviceStatus?: number | null;
	user?: LightspeedRetailCreateserviceUser | null;
	userId?: string | null;
};

export type LightspeedRetailCreateserviceServiceOrder = {
	agenda?: LightspeedRetailCreateserviceDailyAgenda | null;
	assigned_user_id?: string | null;
	created_at?: string | null;
	id?: string | null;
	/** Collection of line items associated with this service order. */
	line_items?: Array<{
		/** Type of fulfillment for this line item. */
		fulfillment_type?: string | null;
		/** Gift card information if applicable. */
		gift_card?: Record<string, LightspeedRetailJsonValue> | null;
		/** The ID of this line item. */
		id?: string | null;
		/** Indicates if this line item can be picked from a picklist. */
		is_picklist_pickable?: boolean | null;
		/** Line item note. */
		note?: string | null;
		/** Indicates whether the price was set manually. */
		price_set?: boolean | null;
		/** The ID of the product associated with this line item. */
		product_id?: string | null;
		/** Array of promotions applied to this line item. */
		promotions?: Array<LightspeedRetailCreateservicePromotionDescription> | null;
		/** Quantity of products for the line item. */
		quantity?: string | null;
		/** The register ID associated with this line item. */
		register_id?: string | null;
		/** The register sequence ID for this line item. */
		register_sequence_id?: string | null;
		/** The ID of the salesperson associated with this line item. */
		sales_person_id?: string | null;
		/** Order of the line item in the service order. */
		sequence?: number | null;
		/** The SKU of the product. */
		sku?: string | null;
		/** State of the line item. */
		state?: string | null;
		/** Collection of tax components associated with the line item. */
		tax_components?: Array<LightspeedRetailCreateserviceLineItemTaxComponent> | null;
		/** Unit discount value for the line item. */
		unit_discount?: string | null;
		/** Unit loyalty value for the line item. */
		unit_loyalty?: string | null;
		/** Unit price of the line item. */
		unit_price?: string | null;
	}> | null;
	location?: string | null;
	retailer_id?: string | null;
	sale_id?: string | null;
	status?: string | null;
	status_details?: LightspeedRetailCreateserviceServiceStatusDetails | null;
	/** Financial totals for the service order. */
	totals?: {
		/** Indicates if the sale level discount is a percentage. */
		is_sale_level_discount_percentage?: boolean | null;
		/** Total discount value applied at the sale level. */
		sale_level_discount_value?: string | null;
		/** Subtotal amount before taxes and discounts. */
		sub_total?: string | null;
		/** Final total amount including all taxes and discounts. */
		total_amount?: string | null;
		/** Total promotion value applied. */
		total_promotion?: string | null;
		/** Total tax amount. */
		total_tax?: string | null;
	} | null;
	updated_at?: string | null;
	updated_by?: string | null;
} | null;

/** Details of a custom service status assigned to a service order. */
export type LightspeedRetailCreateserviceServiceStatusDetails = {
	/** The date and time the status was created. */
	created_at?: string | null;
	/** Human-readable name of the status. */
	display_name?: string | null;
	/** The order in which this status appears in the UI. Null if not set. */
	display_order?: number | null;
	/** The unique ID of the status. */
	id?: string | null;
	/** The retailer this status belongs to. */
	retailer_id?: string | null;
	/** The underlying key mapping this status to a system status (e.g. NEW, IN_PROGRESS). */
	status_key?: string | null;
	/** Whether this is a system-managed default status. */
	system_default?: boolean | null;
	/** The date and time the status was last updated. */
	updated_at?: string | null;
} | null;

export type LightspeedRetailCreateserviceUser = {
	/** User's account type. */
	account_type?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Full user's name to be used for display in the UI. */
	display_name?: string | null;
	/** User's email address. */
	email?: string | null;
	/** The timestamp of users email verification. */
	email_verified_at?: string | null;
	/** Indicates whether the user is enabled. */
	enabled?: boolean | null;
	/** The user's enabled MFA factor, or null if MFA is not enabled. */
	enabled_mfa?: {
		/** Timestamp when the MFA factor was created. */
		created_at?: string | null;
		/** Auto-generated MFA factor ID. */
		id?: string | null;
		/** The MFA factor type (e.g. "otp"). */
		type?: string | null;
	} | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** URL of the default-sized user's avatar. */
	image_source?: string | null;
	images?: LightspeedRetailCreateserviceUserImages | null;
	/** Indicated whether this user is the primary user for the account. */
	is_primary_user?: boolean | null;
	/** The permissions assigned to the user. */
	permissions?: Array<string> | null;
	/** Indicates whether the user is required to change their password. */
	require_password_change?: boolean | null;
	/** **deprecated** Use the `restricted_outlet_ids` instead. */
	restricted_outlet_id?: string | null;
	/** A list of outlet IDs the user is associated with */
	restricted_outlet_ids?: Array<string> | null;
	/** The roles assigned to the user. */
	roles?: Array<LightspeedRetailCreateserviceRole> | null;
	/** The rules assigned to the user. */
	rules?: Record<string, LightspeedRetailJsonValue> | null;
	/** The timestamp of the user's last activity in the system. */
	seen_at?: string | null;
	/** The switch id for the user. */
	switch_id?: string | null;
	/** Daily sales target for the user. */
	target_daily?: number | null;
	/** Monthly sales target for the user. */
	target_monthly?: number | null;
	/** Weekly sales target for the user. */
	target_weekly?: number | null;
	/** The time until the user is deleted. */
	time_until_deletion?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** User's username used for login. */
	username?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

/** On object containing URLs for different sizes of the user’s avatar. */
export type LightspeedRetailCreateserviceUserImages = {
	original?: string | null;
	sl?: string | null;
	sm?: string | null;
	ss?: string | null;
	st?: string | null;
	standard?: string | null;
	thumb?: string | null;
} | null;

/** Details of a custom service status assigned to a service order. */
export type LightspeedRetailCreateservicestatusServiceStatusDetails = {
	/** The date and time the status was created. */
	created_at?: string | null;
	/** Human-readable name of the status. */
	display_name?: string | null;
	/** The order in which this status appears in the UI. Null if not set. */
	display_order?: number | null;
	/** The unique ID of the status. */
	id?: string | null;
	/** The retailer this status belongs to. */
	retailer_id?: string | null;
	/** The underlying key mapping this status to a system status (e.g. NEW, IN_PROGRESS). */
	status_key?: string | null;
	/** Whether this is a system-managed default status. */
	system_default?: boolean | null;
	/** The date and time the status was last updated. */
	updated_at?: string | null;
} | null;

/** A recorded stock adjustment. */
export type LightspeedRetailCreatestockadjustmentsStockAdjustment = {
	/** The creation timestamp in RFC 3339 format. */
	created_at?: string | null;
	/** The ID of the custom reason. Present only when `reason` is `CUSTOM`; omitted otherwise. */
	custom_inventory_adjustment_reason_id?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The ID of the outlet where the adjustment was recorded. */
	outlet_id?: string | null;
	/** The ID of the product that was adjusted. */
	product_id?: string | null;
	/** Quantity to adjust. */
	quantity?: string | null;
	reason?: LightspeedRetailCreatestockadjustmentsStockAdjustmentReason | null;
	/** The last update timestamp in RFC 3339 format. */
	updated_at?: string | null;
	/** The ID of the user who created the adjustment. */
	user_id?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

/** The response wrapper for a batch stock adjustment create. */
export type LightspeedRetailCreatestockadjustmentsStockAdjustmentBatchResponse =
	{
		/** The stock adjustments that were created, in the same order as the request. */
		data?: Array<LightspeedRetailCreatestockadjustmentsStockAdjustment> | null;
	};

/** The reason for a stock adjustment. Negative reasons (require `quantity` < 0): `DAMAGE`, `EXPIRY`, `INTERNAL_USE`, `THEFT`, `DONATION`. Positive reasons (require `quantity` > 0): `STOCK_FOUND`, `SAMPLE_FOR_SALE`. For `CUSTOM`, the sign must match the referenced custom reason's `type`. */
export type LightspeedRetailCreatestockadjustmentsStockAdjustmentReason =
	string;

export type LightspeedRetailCreatestorecreditholdStoreCreditHoldTransaction =
	LightspeedRetailCreatestorecreditholdStoreCreditTransaction & {
		type?: string | null;
		/** The automatic user_id used for HOLD operations */
		user_id?: string | null;
	};

/** A store credit operation */
export type LightspeedRetailCreatestorecreditholdStoreCreditTransaction = {
	/** The amount of the transaction */
	amount?: number | null;
	/** Optional operation idempotency identifier, omitted when unset. */
	client_id?: string | null;
	/** The date time the transaction was created. */
	created_at?: string | null;
	/** transaction unique identifier (base64 encoded) */
	id?: string | null;
	/** The notes associated with the transaction. */
	notes?: string | null;
	/** Associated sale ID, omitted when unset rather than emitted as null. */
	sale_id?: string | null;
	/** The type of the transaction */
	type?: string | null;
	/** The user id of the person who performed the transaction, like cashier or an administrator (during a sale or a manual issue) */
	user_id?: string | null;
	/** URL-safe base64-encoded eight-byte ID of the referenced transaction, omitted when unset. */
	reference_id?: string | null;
};

/** A store credit operation */
export type LightspeedRetailCreatestorecredittransactionStoreCreditTransaction =
	{
		/** The amount of the transaction */
		amount?: number | null;
		/** Optional operation idempotency identifier, omitted when unset. */
		client_id?: string | null;
		/** The date time the transaction was created. */
		created_at?: string | null;
		/** transaction unique identifier (base64 encoded) */
		id?: string | null;
		/** The notes associated with the transaction. */
		notes?: string | null;
		/** Associated sale ID, omitted when unset rather than emitted as null. */
		sale_id?: string | null;
		/** The type of the transaction */
		type?: string | null;
		/** The user id of the person who performed the transaction, like cashier or an administrator (during a sale or a manual issue) */
		user_id?: string | null;
		/** URL-safe base64-encoded eight-byte ID of the referenced transaction, omitted when unset. */
		reference_id?: string | null;
	};

/** Rule that applies to a rate. E.g.: Tax rate that applies for clothing and footwear costing $90 or more. */
export type LightspeedRetailCreatetaxRateRule = {
	/** Label assigned to a product which indicates the tax obligation. */
	tax_code?: string | null;
	/** Type of rule to apply. */
	type?: string | null;
	/** An optional value that can be used for the rule. */
	value?: number | null;
};

export type LightspeedRetailCreatetaxTax = {
	/** The deletion timestamp. */
	deleted_at?: string | null;
	/** The name of the tax used for display. */
	display_name?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Indicates whether the tax is used as the default one. */
	is_default?: boolean | null;
	/** The name of the tax. */
	name?: string | null;
	rates?: Array<LightspeedRetailCreatetaxTaxRate> | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailCreatetaxTaxRate = {
	/** The name of the tax rate used for display. */
	display_name?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The name of the tax rate. */
	name?: string | null;
	/** Tax rate value. `0.1 = 10%`. */
	rate?: number | null;
	/** Rules that apply to the rate for tax exclusive outlets. */
	rules?: Array<LightspeedRetailCreatetaxRateRule> | null;
};

/** A response for a single tax GET request. */
export type LightspeedRetailCreatetaxTaxResponse = {
	data?: LightspeedRetailCreatetaxTax | null;
};

export type LightspeedRetailCreatevariantattributeVariantAttributeCreateResponse =
	{
		data?: {
			/** Timestamp in UTC. */
			created_at?: string | null;
			id?: string | null;
			name?: string | null;
			/** Timestamp in UTC. */
			updated_at?: string | null;
		} | null;
	};

export type LightspeedRetailCustomertaxesbulkupdateCustomerTaxBulkResponse = {
	data?: {
		results?: {
			/** Array of failed items */
			failed?: Array<{
				/** Customer UUID from request */
				customer_id?: string | null;
				/** Array of error objects */
				errors?: Array<{
					/** Error code identifier */
					code?: string | null;
					/** Array of error messages */
					messages?: Array<string> | null;
				}> | null;
				/** Original position in the request array */
				index?: number | null;
				/** Tax UUID from request */
				tax_id?: string | null;
			}> | null;
			/** Array of successfully processed items */
			successful?: Array<{
				/** Creation timestamp (if available) */
				created_at?: string | null;
				/** Customer UUID */
				customer_id?: string | null;
				/** Original position in the request array */
				index?: number | null;
				/** Tax UUID or null if removed */
				tax_id?: string | null;
				/** Last update timestamp (if available) */
				updated_at?: string | null;
			}> | null;
		} | null;
		/** Processing summary */
		summary?: {
			/** Number of failed updates */
			error_count?: number | null;
			/** Number of successful updates */
			success_count?: number | null;
			/** Total number of items processed */
			total_processed?: number | null;
		} | null;
	} | null;
};

export type LightspeedRetailDeletepricebookproductsPriceBookProductsUpdateResponse =
	{
		data?: {
			/** Confirmation message that the request to add/update/delete PriceBookProducts was successful. */
			message?: string | null;
		} | null;
	};

/** An array of codes which were not deleted. */
export type LightspeedRetailDeletepromocodesbulkPromotionDeletePromoCodesResponse =
	Array<string>;

export type LightspeedRetailDeleteuserbyidRole = {
	/** Auto-generated object ID. */
	id?: string | null;
	/** The Role name. */
	name?: string | null;
	/** A system role id of the Role. Will be either '100', '200', or '300'. */
	system_role_id?: string | null;
};

export type LightspeedRetailDeleteuserbyidUser = {
	/** User's account type. */
	account_type?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Full user's name to be used for display in the UI. */
	display_name?: string | null;
	/** User's email address. */
	email?: string | null;
	/** The timestamp of users email verification. */
	email_verified_at?: string | null;
	/** Indicates whether the user is enabled. */
	enabled?: boolean | null;
	/** The user's enabled MFA factor, or null if MFA is not enabled. */
	enabled_mfa?: {
		/** Timestamp when the MFA factor was created. */
		created_at?: string | null;
		/** Auto-generated MFA factor ID. */
		id?: string | null;
		/** The MFA factor type (e.g. "otp"). */
		type?: string | null;
	} | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** URL of the default-sized user's avatar. */
	image_source?: string | null;
	images?: LightspeedRetailDeleteuserbyidUserImages | null;
	/** Indicated whether this user is the primary user for the account. */
	is_primary_user?: boolean | null;
	/** The permissions assigned to the user. */
	permissions?: Array<string> | null;
	/** Indicates whether the user is required to change their password. */
	require_password_change?: boolean | null;
	/** **deprecated** Use the `restricted_outlet_ids` instead. */
	restricted_outlet_id?: string | null;
	/** A list of outlet IDs the user is associated with */
	restricted_outlet_ids?: Array<string> | null;
	/** The roles assigned to the user. */
	roles?: Array<LightspeedRetailDeleteuserbyidRole> | null;
	/** The rules assigned to the user. */
	rules?: Record<string, LightspeedRetailJsonValue> | null;
	/** The timestamp of the user's last activity in the system. */
	seen_at?: string | null;
	/** The switch id for the user. */
	switch_id?: string | null;
	/** Daily sales target for the user. */
	target_daily?: number | null;
	/** Monthly sales target for the user. */
	target_monthly?: number | null;
	/** Weekly sales target for the user. */
	target_weekly?: number | null;
	/** The time until the user is deleted. */
	time_until_deletion?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** User's username used for login. */
	username?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

/** On object containing URLs for different sizes of the user’s avatar. */
export type LightspeedRetailDeleteuserbyidUserImages = {
	original?: string | null;
	sl?: string | null;
	sm?: string | null;
	ss?: string | null;
	st?: string | null;
	standard?: string | null;
	thumb?: string | null;
} | null;

/** A response for a single user GET request. */
export type LightspeedRetailDeleteuserbyidUserResponse = {
	data?: LightspeedRetailDeleteuserbyidUser | null;
};

export type LightspeedRetailDeletevariantattributeVariantAttributeDeleteResponse =
	{
		data?: {
			id?: string | null;
		} | null;
	};

/** A gift card with monetary values represented as strings for precision. */
export type LightspeedRetailFindgiftcardbyidGiftCard = {
	/** The balance of the gift card, represented as a string for precision. */
	balance?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** The expiry timestamp in UTC. */
	expires_at?: string | null;
	/** An array of Gift Card Transactions. */
	gift_card_transactions?: Array<LightspeedRetailFindgiftcardbyidGiftCardTransaction> | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The gift card number. */
	number?: string | null;
	/** The ID of the sale associated with the gift card creation, if it was created through a register sale. Null if the gift card was created directly via the API. */
	sale_id?: string | null;
	/** The source system where the gift card was created (e.g. x-series, e-series). */
	sale_source?: string | null;
	/** The gift card status. */
	status?: string | null;
	/** The amount redeemed with this gift card, represented as a string for precision. */
	total_redeemed?: string | null;
	/** The amount loaded onto this gift card during activation or reloading, represented as a string for precision. */
	total_sold?: string | null;
};

/** A single gift card response. */
export type LightspeedRetailFindgiftcardbyidGiftCardSingleton = {
	data?: LightspeedRetailFindgiftcardbyidGiftCard | null;
};

/** A gift card transaction with the amount represented as a string for precision. */
export type LightspeedRetailFindgiftcardbyidGiftCardTransaction = {
	/** The transaction amount, represented as a string for precision. */
	amount?: string | null;
	/** The client id is a unique transaction identifier. The client must provide this and is normally the transaction id from the client system. */
	client_id?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The source of the transaction. */
	source?: string | null;
	/** The source id is a unique identifier for the transaction in the source system. */
	source_id?: string | null;
	/** The type of transaction. */
	type?: string | null;
	/** The user id associated with the transaction. */
	user_id?: string | null;
};

/** A gift card with monetary values represented as strings for precision. */
export type LightspeedRetailFindgiftcardbynumberGiftCard = {
	/** The balance of the gift card, represented as a string for precision. */
	balance?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** The expiry timestamp in UTC. */
	expires_at?: string | null;
	/** An array of Gift Card Transactions. */
	gift_card_transactions?: Array<LightspeedRetailFindgiftcardbynumberGiftCardTransaction> | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The gift card number. */
	number?: string | null;
	/** The ID of the sale associated with the gift card creation, if it was created through a register sale. Null if the gift card was created directly via the API. */
	sale_id?: string | null;
	/** The source system where the gift card was created (e.g. x-series, e-series). */
	sale_source?: string | null;
	/** The gift card status. */
	status?: string | null;
	/** The amount redeemed with this gift card, represented as a string for precision. */
	total_redeemed?: string | null;
	/** The amount loaded onto this gift card during activation or reloading, represented as a string for precision. */
	total_sold?: string | null;
};

/** A single gift card response. */
export type LightspeedRetailFindgiftcardbynumberGiftCardSingleton = {
	data?: LightspeedRetailFindgiftcardbynumberGiftCard | null;
};

/** A gift card transaction with the amount represented as a string for precision. */
export type LightspeedRetailFindgiftcardbynumberGiftCardTransaction = {
	/** The transaction amount, represented as a string for precision. */
	amount?: string | null;
	/** The client id is a unique transaction identifier. The client must provide this and is normally the transaction id from the client system. */
	client_id?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The source of the transaction. */
	source?: string | null;
	/** The source id is a unique identifier for the transaction in the source system. */
	source_id?: string | null;
	/** The type of transaction. */
	type?: string | null;
	/** The user id associated with the transaction. */
	user_id?: string | null;
};

/** A gift card with monetary values represented as strings for precision. */
export type LightspeedRetailFindgiftcardbytransactionidGiftCard = {
	/** The balance of the gift card, represented as a string for precision. */
	balance?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** The expiry timestamp in UTC. */
	expires_at?: string | null;
	/** An array of Gift Card Transactions. */
	gift_card_transactions?: Array<LightspeedRetailFindgiftcardbytransactionidGiftCardTransaction> | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The gift card number. */
	number?: string | null;
	/** The ID of the sale associated with the gift card creation, if it was created through a register sale. Null if the gift card was created directly via the API. */
	sale_id?: string | null;
	/** The source system where the gift card was created (e.g. x-series, e-series). */
	sale_source?: string | null;
	/** The gift card status. */
	status?: string | null;
	/** The amount redeemed with this gift card, represented as a string for precision. */
	total_redeemed?: string | null;
	/** The amount loaded onto this gift card during activation or reloading, represented as a string for precision. */
	total_sold?: string | null;
};

/** A single gift card response. */
export type LightspeedRetailFindgiftcardbytransactionidGiftCardSingleton = {
	data?: LightspeedRetailFindgiftcardbytransactionidGiftCard | null;
};

/** A gift card transaction with the amount represented as a string for precision. */
export type LightspeedRetailFindgiftcardbytransactionidGiftCardTransaction = {
	/** The transaction amount, represented as a string for precision. */
	amount?: string | null;
	/** The client id is a unique transaction identifier. The client must provide this and is normally the transaction id from the client system. */
	client_id?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The source of the transaction. */
	source?: string | null;
	/** The source id is a unique identifier for the transaction in the source system. */
	source_id?: string | null;
	/** The type of transaction. */
	type?: string | null;
	/** The user id associated with the transaction. */
	user_id?: string | null;
};

export type LightspeedRetailGenerateproductcodesGenerateProductCodesResponseItem =
	{
		/** Array of generated product codes. */
		codes?: Array<string> | null;
		/** The prefix used for these codes (omitted if no prefix was specified). */
		prefix?: string | null;
	};

export type LightspeedRetailGetAgendaOutletIdDailyAgenda = {
	date?: string | null;
	minutes_scheduled?: number | null;
} | null;

export type LightspeedRetailGetQuoteQuoteIdQuote = {
	created_at?: string | null;
	customer_id?: string | null;
	deleted_at?: string | null;
	expired_at?: string | null;
	grand_total?: number | null;
	id?: string | null;
	loyalty?: number | null;
	note?: string | null;
	outlet_id?: string | null;
	products?: Array<LightspeedRetailGetQuoteQuoteIdQuoteProduct> | null;
	register_id?: string | null;
	retailer_id?: string | null;
	sales_ids?: Array<string | null> | null;
	short_code?: string | null;
	status?: string | null;
	total_price?: number | null;
	total_tax?: number | null;
	updated_at?: string | null;
	user_id?: string | null;
};

export type LightspeedRetailGetQuoteQuoteIdQuoteProduct = {
	discount?: number | null;
	id?: string | null;
	note?: string | null;
	price?: number | null;
	product_id?: string | null;
	product_tax_components?: Array<LightspeedRetailGetQuoteQuoteIdQuotesProductsTaxComponents> | null;
	quantity?: number | null;
	quote_id?: string | null;
	salesperson_id?: string | null;
	sequence?: number | null;
	tax?: number | null;
	tax_id?: string | null;
};

export type LightspeedRetailGetQuoteQuoteIdQuotesProductsTaxComponents = {
	id?: string | null;
	quote_product_id?: string | null;
	rate_id?: string | null;
	total_tax?: number | null;
};

export type LightspeedRetailGetQuotesQuote = {
	created_at?: string | null;
	customer_id?: string | null;
	deleted_at?: string | null;
	expired_at?: string | null;
	grand_total?: number | null;
	id?: string | null;
	loyalty?: number | null;
	note?: string | null;
	outlet_id?: string | null;
	products?: Array<LightspeedRetailGetQuotesQuoteProduct> | null;
	register_id?: string | null;
	retailer_id?: string | null;
	sales_ids?: Array<string | null> | null;
	short_code?: string | null;
	status?: string | null;
	total_price?: number | null;
	total_tax?: number | null;
	updated_at?: string | null;
	user_id?: string | null;
};

export type LightspeedRetailGetQuotesQuoteProduct = {
	discount?: number | null;
	id?: string | null;
	note?: string | null;
	price?: number | null;
	product_id?: string | null;
	product_tax_components?: Array<LightspeedRetailGetQuotesQuotesProductsTaxComponents> | null;
	quantity?: number | null;
	quote_id?: string | null;
	salesperson_id?: string | null;
	sequence?: number | null;
	tax?: number | null;
	tax_id?: string | null;
};

export type LightspeedRetailGetQuotesQuotesCollection = {
	HasNext?: boolean | null;
	Quotes?: Array<LightspeedRetailGetQuotesQuote> | null;
	TotalCount?: number | null;
};

export type LightspeedRetailGetQuotesQuotesProductsTaxComponents = {
	id?: string | null;
	quote_product_id?: string | null;
	rate_id?: string | null;
	total_tax?: number | null;
};

/** The configuration of a remote business rule. */
export type LightspeedRetailGetRemoteRulesRemoteBusinessRule = {
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	id?: string | null;
	/** The ID of the application the created the remote business rule. */
	oauth_application_id?: string | null;
	url?: string | null;
};

export type LightspeedRetailGetRulesBusinessRule = {
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	event_type?: string | null;
	id?: string | null;
	remote_rule_id?: string | null;
};

/** The structure of the event and security event model */
export type LightspeedRetailGetSecurityEventsAuditLogEvent = {
	/** The type of the action performed on the object. */
	action?: string | null;
	/** The timestamp indicating when the event was persisted to the audit log. */
	created_at?: string | null;
	data?: LightspeedRetailGetSecurityEventsAuditLogEventPayload | null;
	/** The id of the object involved in the event */
	entity_id?: string | null;
	/** Autogenerated object identifier. */
	id?: string | null;
	/** The ip address from which the request causing the event originated. */
	ip_address?: string | null;
	/** The timestamp indicating when the action causing the event occurred. */
	occurred_at?: string | null;
	old_data?: LightspeedRetailGetSecurityEventsAuditLogEventPayload | null;
	/** The type of the object involved in the event. This may be something like "security" for security events or the name of the table the action was performed on, like "vend_customer". */
	type?: string | null;
	/** User agent of the http client which submitted the request. */
	user_agent?: string | null;
	/** The `id` of the user executing the action registered by this event. */
	user_id?: string | null;
};

/** The new values or event-specific data in `data`, or the previous values in `old_data`. Can be any JSON value, including null. */
export type LightspeedRetailGetSecurityEventsAuditLogEventPayload =
	| LightspeedRetailJsonValue
	| Record<string, LightspeedRetailJsonValue>
	| null;

/** A page of audit or security log events. */
export type LightspeedRetailGetSecurityEventsAuditLogEventsResponse = {
	/** Matching events in the requested sort order. */
	data?: Array<LightspeedRetailGetSecurityEventsAuditLogEvent> | null;
};

export type LightspeedRetailGetSerialnumberSerialNumber = {
	/** The actual serial number value. */
	code?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The ID of the sale line item where this serial number was sold, or null. */
	line_item_id?: string | null;
	/** The ID of the outlet where the serial number is located. */
	outlet_id?: string | null;
	/** The ID of the product associated with the serial number. */
	product_id?: string | null;
	/** The ID of the sale where this serial number was sold, or null. */
	sale_id?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGetSerialnumberSerialNumberResponse = {
	data?: LightspeedRetailGetSerialnumberSerialNumber | null;
};

export type LightspeedRetailGetSerialnumbersSerialNumber = {
	/** The actual serial number value. */
	code?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The ID of the sale line item where this serial number was sold, or null. */
	line_item_id?: string | null;
	/** The ID of the outlet where the serial number is located. */
	outlet_id?: string | null;
	/** The ID of the product associated with the serial number. */
	product_id?: string | null;
	/** The ID of the sale where this serial number was sold, or null. */
	sale_id?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGetSerialnumbersSerialNumberCollection = {
	/** An array of Serial Numbers wrapped in top level `data` object. */
	data?: Array<LightspeedRetailGetSerialnumbersSerialNumber> | null;
	version?: LightspeedRetailGetSerialnumbersVersion | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailGetSerialnumbersVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

/** The configuration for a webhook. */
export type LightspeedRetailGetWebhooksWebhook = {
	/** Whether this webhook is enabled or not */
	active?: boolean | null;
	/** The ID of this webhook */
	id?: string | null;
	/** The ID of the retailer this webhook belongs to */
	retailer_id?: string | null;
	type?: LightspeedRetailGetWebhooksWebhookType | null;
	/** The URL to send this webhook to */
	url?: string | null;
};

/** The webhook type. These can be one of: - sale.update - product.update - customer.update - inventory.update - register_closure.create - consignment.send - consignment.receive */
export type LightspeedRetailGetWebhooksWebhookType = string;

/** The configuration for a webhook. */
export type LightspeedRetailGetWebhooksIdWebhook = {
	/** Whether this webhook is enabled or not */
	active?: boolean | null;
	/** The ID of this webhook */
	id?: string | null;
	/** The ID of the retailer this webhook belongs to */
	retailer_id?: string | null;
	type?: LightspeedRetailGetWebhooksIdWebhookType | null;
	/** The URL to send this webhook to */
	url?: string | null;
};

/** The webhook type. These can be one of: - sale.update - product.update - customer.update - inventory.update - register_closure.create - consignment.send - consignment.receive */
export type LightspeedRetailGetWebhooksIdWebhookType = string;

export type LightspeedRetailGetactivepromocodesbulkPromoCodesMap = {
	[key: string]: boolean;
};

/** The structure of the event and security event model */
export type LightspeedRetailGetauditlogeventsAuditLogEvent = {
	/** The type of the action performed on the object. */
	action?: string | null;
	/** The timestamp indicating when the event was persisted to the audit log. */
	created_at?: string | null;
	data?: LightspeedRetailGetauditlogeventsAuditLogEventPayload | null;
	/** The id of the object involved in the event */
	entity_id?: string | null;
	/** Autogenerated object identifier. */
	id?: string | null;
	/** The ip address from which the request causing the event originated. */
	ip_address?: string | null;
	/** The timestamp indicating when the action causing the event occurred. */
	occurred_at?: string | null;
	old_data?: LightspeedRetailGetauditlogeventsAuditLogEventPayload | null;
	/** The type of the object involved in the event. This may be something like "security" for security events or the name of the table the action was performed on, like "vend_customer". */
	type?: string | null;
	/** User agent of the http client which submitted the request. */
	user_agent?: string | null;
	/** The `id` of the user executing the action registered by this event. */
	user_id?: string | null;
};

/** The new values or event-specific data in `data`, or the previous values in `old_data`. Can be any JSON value, including null. */
export type LightspeedRetailGetauditlogeventsAuditLogEventPayload =
	| LightspeedRetailJsonValue
	| Record<string, LightspeedRetailJsonValue>
	| null;

/** A page of audit or security log events. */
export type LightspeedRetailGetauditlogeventsAuditLogEventsResponse = {
	/** Matching events in the requested sort order. */
	data?: Array<LightspeedRetailGetauditlogeventsAuditLogEvent> | null;
};

export type LightspeedRetailGetbrandbyidBrand = {
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** The brand description. */
	description?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The brand name. */
	name?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGetbrandbyidBrandResponse = {
	data?: LightspeedRetailGetbrandbyidBrand | null;
};

export type LightspeedRetailGetbuttonlayoutbyidButtonLayout = {
	deletedAt?: string | null;
	/** Autogenerated object identifier. */
	id?: string | null;
	/** The name of the button layout. */
	name?: string | null;
	/** The nodes that make up the button layout. */
	nodes?: Array<LightspeedRetailGetbuttonlayoutbyidButtonLayoutNode> | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGetbuttonlayoutbyidButtonLayoutNode = {
	/** The attributes associated with this node. */
	attributes?: Array<LightspeedRetailGetbuttonlayoutbyidButtonLayoutNodeAttribute> | null;
	/** Autogenerated object identifier. */
	id?: string | null;
	/** The ID of the parent node, if applicable. */
	parentNodeId?: string | null;
	/** The position of the node within its parent. */
	position?: number | null;
	/** The product ID associated with this node, if applicable. */
	productId?: string | null;
};

export type LightspeedRetailGetbuttonlayoutbyidButtonLayoutNodeAttribute = {
	/** The attribute key. */
	key?: string | null;
	/** The attribute value. */
	value?: string | null;
};

export type LightspeedRetailGetconsignmentbyidConsignment = {
	/** 11-28T19:02:15+00:00 (timestamp) - Consignment creation date. */
	consignment_date?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** 11-30T19:08:541+00:00 (timestamp) - Due date. */
	due_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Tue 29 Nov 2016 (string) - Consignment name. For orders, the note field in the UI will be the name value. */
	name?: string | null;
	/** A valid ID of an outlet where stock will be received. */
	outlet_id?: string | null;
	/** 11-30T19:08:541+00:00 (timestamp) - The date when consignment was received. */
	received_at?: string | null;
	/** Order number.+ `total_count_gain` (number) */
	reference?: string | null;
	/** A valid ID of an outlet where stock will come from. **Stock transfers only**. */
	source_outlet_id?: string | null;
	/** * Supplier Order: One of `OPEN`, `SENT`, `DISPATCHED`, `RECEIVED`, `CANCELLED` * Outlet Transfer: One of `OPEN`, `SENT`, `RECEIVED`, `CANCELLED` * Return Order: One of `OPEN`, `SENT`, `CANCELLED` * Stocktake: One of `STOCKTAKE_SCHEDULED`, `STOCKTAKE_IN_PROGRESS`,… */
	status?: string | null;
	/** a valid supplier ID. */
	supplier_id?: string | null;
	/** Supplier invoice number. */
	supplier_invoice?: string | null;
	/** The cost of items over the expected level. */
	total_cost_gain?: number | null;
	/** The cost of items below the expected level. */
	total_cost_loss?: number | null;
	/** The number of items over the expected level. */
	total_count_gain?: number | null;
	/** The number of items below the expected level. */
	total_count_loss?: number | null;
	/** One of `SUPPLIER`, `OUTLET`, `STOCKTAKE`, `RETURN`. */
	type?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGetconsignmentbyidConsignmentResponse = {
	data?: LightspeedRetailGetconsignmentbyidConsignment | null;
};

export type LightspeedRetailGetconsignmentsConsignment = {
	/** 11-28T19:02:15+00:00 (timestamp) - Consignment creation date. */
	consignment_date?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** 11-30T19:08:541+00:00 (timestamp) - Due date. */
	due_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Tue 29 Nov 2016 (string) - Consignment name. For orders, the note field in the UI will be the name value. */
	name?: string | null;
	/** A valid ID of an outlet where stock will be received. */
	outlet_id?: string | null;
	/** 11-30T19:08:541+00:00 (timestamp) - The date when consignment was received. */
	received_at?: string | null;
	/** Order number.+ `total_count_gain` (number) */
	reference?: string | null;
	/** A valid ID of an outlet where stock will come from. **Stock transfers only**. */
	source_outlet_id?: string | null;
	/** * Supplier Order: One of `OPEN`, `SENT`, `DISPATCHED`, `RECEIVED`, `CANCELLED` * Outlet Transfer: One of `OPEN`, `SENT`, `RECEIVED`, `CANCELLED` * Return Order: One of `OPEN`, `SENT`, `CANCELLED` * Stocktake: One of `STOCKTAKE_SCHEDULED`, `STOCKTAKE_IN_PROGRESS`,… */
	status?: string | null;
	/** a valid supplier ID. */
	supplier_id?: string | null;
	/** Supplier invoice number. */
	supplier_invoice?: string | null;
	/** The cost of items over the expected level. */
	total_cost_gain?: number | null;
	/** The cost of items below the expected level. */
	total_cost_loss?: number | null;
	/** The number of items over the expected level. */
	total_count_gain?: number | null;
	/** The number of items below the expected level. */
	total_count_loss?: number | null;
	/** One of `SUPPLIER`, `OUTLET`, `STOCKTAKE`, `RETURN`. */
	type?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGetconsignmentsConsignmentCollection = {
	/** An array of Consignment objects. */
	data?: Array<LightspeedRetailGetconsignmentsConsignment> | null;
	version?: LightspeedRetailGetconsignmentsVersion | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailGetconsignmentsVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

export type LightspeedRetailGetcustomeraddressCustomerAddress = {
	/** Primary address line (street address, P.O. box, etc.). */
	address_line_1?: string | null;
	/** Secondary address line (apartment, suite, unit, building, floor, etc.). */
	address_line_2?: string | null;
	/** City or town name. */
	city?: string | null;
	/** ISO 3166-1 alpha-2 country code (e.g., US, NZ, AU). */
	country_code?: string | null;
	/** Full country name derived from the country code. */
	country_name?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** The unique identifier of the customer this address belongs to. */
	customer_id?: string | null;
	/** Auto-generated address ID. */
	id?: number | null;
	/** Postal code or ZIP code. */
	postcode?: string | null;
	/** State, province, or region name. */
	state?: string | null;
	/** State or province code. Required for US and CA. */
	state_code?: string | null;
	/** Suburb or district. */
	suburb?: string | null;
	/** The type of address. */
	type?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
};

export type LightspeedRetailGetcustomeraddressCustomerAddressResponse = {
	data?: LightspeedRetailGetcustomeraddressCustomerAddress | null;
};

export type LightspeedRetailGetcustomerbyidCustomer = {
	/** Customer's unpaid balance. */
	balance?: number | null;
	/** Company name. */
	company_name?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Custom field 1. Can be used to store random data. */
	custom_field_1?: string | null;
	/** Custom field 2. */
	custom_field_2?: string | null;
	/** Custom field 3. */
	custom_field_3?: string | null;
	/** Custom field 4. */
	custom_field_4?: string | null;
	/** Customer code used for claiming loyalty. */
	customer_code?: string | null;
	/** Customer group ID. */
	customer_group_id?: string | null;
	/** Birthday. */
	date_of_birth?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicates whether the customer opted out of email communications. */
	do_not_email?: boolean | null;
	/** Customer's email address. */
	email?: string | null;
	enable_loyalty?: boolean | null;
	/** Indicates whether the customer opted in to SMS communications. */
	enable_promotional_sms?: boolean | null;
	/** Fax no. */
	fax?: string | null;
	/** Customer's first name. */
	first_name?: string | null;
	/** Customer's gender. Can be `M`, `F` or null. */
	gender?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Customer 's last name. */
	last_name?: string | null;
	/** Customer's loyalty balance. */
	loyalty_balance?: number | null;
	/** Mobile phone no. */
	mobile?: string | null;
	/** Customers full name. **deprecated** */
	name?: string | null;
	/** Customer note. */
	note?: string | null;
	/** Customer's OnAccount Limit. */
	on_account_limit?: number | null;
	/** Phone no. */
	phone?: string | null;
	/** Physical address, line 1. */
	physical_address_1?: string | null;
	/** Physical address, line 2. */
	physical_address_2?: string | null;
	/** Physical address, city. */
	physical_city?: string | null;
	/** Physical address, country code. */
	physical_country_id?: string | null;
	/** Physical address, post code. */
	physical_postcode?: string | null;
	/** Physical address, state. */
	physical_state?: string | null;
	/** Physical address, suburb. */
	physical_suburb?: string | null;
	/** Postal address, line 1. */
	postal_address_1?: string | null;
	/** Postal address, line 2. */
	postal_address_2?: string | null;
	/** Postal address, city. */
	postal_city?: string | null;
	/** Postal address, country code. */
	postal_country_id?: string | null;
	/** Postal address, post code. */
	postal_postcode?: string | null;
	/** Postal address, state. */
	postal_state?: string | null;
	/** Postal address, suburb. */
	postal_suburb?: string | null;
	/** Customer's tax ID. */
	tax_id?: string | null;
	/** Twitter handle. */
	twitter?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
	/** Website URL. */
	website?: string | null;
	/** Customer's spending this year. */
	year_to_date?: number | null;
};

export type LightspeedRetailGetcustomerbyidCustomerResponse = {
	data?: LightspeedRetailGetcustomerbyidCustomer | null;
};

export type LightspeedRetailGetcustomercontactchannelContactChannel = {
	/** The identifier of the contact channel. */
	id?: string | null;
	/** Whether this is the default channel for its `type`. */
	is_default?: boolean | null;
	/** Optional free-text note. Omitted when not set. */
	note?: string | null;
	/** Position of the channel in ordered listings. */
	sort_order?: number | null;
	type?: LightspeedRetailGetcustomercontactchannelContactChannelType | null;
	/** The contact value, such as an email address, phone number or profile URL. For social network types the value is normalized before it is stored, so it can differ from the submitted one. */
	value?: string | null;
};

export type LightspeedRetailGetcustomercontactchannelContactChannelResponse = {
	data?: LightspeedRetailGetcustomercontactchannelContactChannel | null;
};

/** The kind of contact channel. */
export type LightspeedRetailGetcustomercontactchannelContactChannelType =
	string;

export type LightspeedRetailGetcustomergroupbyidCustomerGroup = {
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** The customer group identifier. */
	group_id?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The customer group name. */
	name?: string | null;
	/** The retailer identifier */
	retailer_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGetcustomergroupbyidCustomerGroupResponse = {
	data?: LightspeedRetailGetcustomergroupbyidCustomerGroup | null;
};

export type LightspeedRetailGetcustomergroupcustomersCustomer = {
	/** Customer's unpaid balance. */
	balance?: number | null;
	/** Company name. */
	company_name?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Custom field 1. Can be used to store random data. */
	custom_field_1?: string | null;
	/** Custom field 2. */
	custom_field_2?: string | null;
	/** Custom field 3. */
	custom_field_3?: string | null;
	/** Custom field 4. */
	custom_field_4?: string | null;
	/** Customer code used for claiming loyalty. */
	customer_code?: string | null;
	/** Customer group ID. */
	customer_group_id?: string | null;
	/** Birthday. */
	date_of_birth?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicates whether the customer opted out of email communications. */
	do_not_email?: boolean | null;
	/** Customer's email address. */
	email?: string | null;
	enable_loyalty?: boolean | null;
	/** Indicates whether the customer opted in to SMS communications. */
	enable_promotional_sms?: boolean | null;
	/** Fax no. */
	fax?: string | null;
	/** Customer's first name. */
	first_name?: string | null;
	/** Customer's gender. Can be `M`, `F` or null. */
	gender?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Customer 's last name. */
	last_name?: string | null;
	/** Customer's loyalty balance. */
	loyalty_balance?: number | null;
	/** Mobile phone no. */
	mobile?: string | null;
	/** Customers full name. **deprecated** */
	name?: string | null;
	/** Customer note. */
	note?: string | null;
	/** Customer's OnAccount Limit. */
	on_account_limit?: number | null;
	/** Phone no. */
	phone?: string | null;
	/** Physical address, line 1. */
	physical_address_1?: string | null;
	/** Physical address, line 2. */
	physical_address_2?: string | null;
	/** Physical address, city. */
	physical_city?: string | null;
	/** Physical address, country code. */
	physical_country_id?: string | null;
	/** Physical address, post code. */
	physical_postcode?: string | null;
	/** Physical address, state. */
	physical_state?: string | null;
	/** Physical address, suburb. */
	physical_suburb?: string | null;
	/** Postal address, line 1. */
	postal_address_1?: string | null;
	/** Postal address, line 2. */
	postal_address_2?: string | null;
	/** Postal address, city. */
	postal_city?: string | null;
	/** Postal address, country code. */
	postal_country_id?: string | null;
	/** Postal address, post code. */
	postal_postcode?: string | null;
	/** Postal address, state. */
	postal_state?: string | null;
	/** Postal address, suburb. */
	postal_suburb?: string | null;
	/** Customer's tax ID. */
	tax_id?: string | null;
	/** Twitter handle. */
	twitter?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
	/** Website URL. */
	website?: string | null;
	/** Customer's spending this year. */
	year_to_date?: number | null;
};

export type LightspeedRetailGetcustomergroupcustomersCustomerCollection = {
	/** An array of Customer objects. */
	data?: Array<LightspeedRetailGetcustomergroupcustomersCustomer> | null;
	version?: LightspeedRetailGetcustomergroupcustomersVersion | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailGetcustomergroupcustomersVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

/** The type, name, and configuration of a custom field. */
export type LightspeedRetailGetcustomfieldsCustomFieldDefinition = {
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** Is this custom field be editable in the UI. */
	editable_in_ui?: boolean | null;
	/** The type of entity. */
	entity?: string | null;
	id?: string | null;
	name?: string | null;
	title?: string | null;
	/** The type of the value to be stored using this custom field. */
	type?: string | null;
	/** Is this custom field visible in the UI. */
	visible_in_ui?: boolean | null;
};

/** The fields returned by the custom fields definition list API. */
export type LightspeedRetailGetcustomfieldsCustomFieldDefinitionCollection = {
	/** An array of Custom Field Definitions. */
	data?: Array<LightspeedRetailGetcustomfieldsCustomFieldDefinition> | null;
};

/** The value of a custom field on an entity. */
export type LightspeedRetailGetcustomfieldvaluesCustomFieldValue = {
	boolean_value?: boolean | null;
	/** The ID of the custom field definition associated with this value. */
	definition_id?: string | null;
	integer_value?: number | null;
	name?: string | null;
	string_value?: string | null;
	title?: string | null;
	/** The type of the value to be stored using this custom field. */
	type?: string | null;
};

/** The fields returned by the custom field value list API. */
export type LightspeedRetailGetcustomfieldvaluesCustomFieldValueCollection = {
	/** An array of Custom Field Values. */
	data?: Array<LightspeedRetailGetcustomfieldvaluesCustomFieldValue> | null;
};

/** A single state-change event in the fulfillment history ledger */
export type LightspeedRetailGetfulfillmenthistoryFulfillmentHistoryEntry = {
	/** Timestamp when the event was recorded */
	created_at?: string | null;
	/** The type of state-change event */
	event_type?: string | null;
	/** Change in fulfilled quantity for this line item */
	fulfilled_delta?: string | null;
	/** Change in packed quantity for this line item */
	packed_quantity_delta?: string | null;
	/** Change in picked quantity for this line item */
	picked_quantity_delta?: string | null;
	/** The ID of the product associated with the line item */
	product_id?: string | null;
	/** Change in total quantity for this line item */
	quantity_delta?: string | null;
	/** The ID of the sale line item this event relates to */
	sale_line_item_id?: string | null;
	/** The ID of the source sale (present for RETURNED and SPLIT events) */
	source_sale_id?: string | null;
};

/** Paginated response containing fulfillment history entries */
export type LightspeedRetailGetfulfillmenthistoryFulfillmentHistoryResponse = {
	/** List of history entries ordered oldest-first */
	data?: Array<LightspeedRetailGetfulfillmenthistoryFulfillmentHistoryEntry> | null;
	/** Opaque cursor for fetching the next page. Empty when no more pages exist. */
	next_cursor?: string | null;
};

export type LightspeedRetailGetfulfillmentsummaryFulfillmentSummaryItem = {
	/** Timestamp when the item was created */
	created_at?: string | null;
	/** Unique identifier for the fulfillment summary item */
	id?: string | null;
	line_items?: Array<LightspeedRetailGetfulfillmentsummaryFulfillmentSummaryLineItem> | null;
	/** Combined notes with newline separators */
	note?: string | null;
	/** Identifier of the outlet */
	outlet_id?: string | null;
	/** Identifier of the sale */
	sale_id?: string | null;
	/** ID of the shipping address associated with this fulfillment. Only present for DISPATCH type fulfillments. */
	shipping_address_id?: string | null;
	/** Current state of the fulfillment */
	state?: string | null;
	/** Type of fulfillment */
	type?: string | null;
	/** Timestamp when the item was last updated */
	updated_at?: string | null;
	/** List of user IDs associated with this fulfillment */
	user_ids?: Array<string> | null;
	/** Version number for optimistic locking */
	version?: number | null;
};

export type LightspeedRetailGetfulfillmentsummaryFulfillmentSummaryLineItem = {
	/** Quantity that has been fulfilled. */
	fulfilled_quantity?: number | null;
	/** Quantity that has been packed. */
	packed_quantity?: number | null;
	/** Quantity that has been picked. */
	picked_quantity?: number | null;
	/** Identifier of the product */
	product_id?: string | null;
	/** Total quantity. */
	quantity?: number | null;
	/** Identifier of the sale line item */
	sale_line_item_id?: string | null;
};

export type LightspeedRetailGetfulfillmentsummaryFulfillmentSummaryResponse = {
	data?: Array<LightspeedRetailGetfulfillmentsummaryFulfillmentSummaryItem> | null;
};

export type LightspeedRetailGetoutletbyidAttribute = {
	/** The key for the attribute. */
	key?: string | null;
	/** The value for the attribute. */
	value?: string | null;
};

export type LightspeedRetailGetoutletbyidOutlet = {
	/** The outlet attributes such as `low_stock_warning`, `disable_fbt_sell_screen`, `order_reference`, `order_reference_prefix`, `return_reference`, `return_reference_prefix`. An attribute is only returned once a value has been saved for the outlet. `disable_fbt_sell_screen` reflects the "Suggest… */
	attributes?: Array<LightspeedRetailGetoutletbyidAttribute> | null;
	/** Currency name. */
	currency?: string | null;
	/** Currency symbol. */
	currency_symbol?: string | null;
	/** Default tax id used for sales in this outlet. **deprecated** */
	default_tax_id?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicates whether prices in this outlet should be displayed as tax-inclusive. */
	display_prices?: string | null;
	/** Specified email for the outlet. */
	email?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Geographical latitude of the outlet. */
	latitude?: string | null;
	/** Geographical longitude of the outlet. */
	longitude?: string | null;
	/** The outlet name. */
	name?: string | null;
	/** Contact phone number for the outlet. */
	phone?: string | null;
	/** Physical address, line 1. */
	physical_address_1?: string | null;
	/** Physical address, line 2. */
	physical_address_2?: string | null;
	/** Physical address, city. */
	physical_city?: string | null;
	/** Physical address, country code. */
	physical_country_id?: string | null;
	/** Physical address, post code. */
	physical_postcode?: string | null;
	/** Physical address, state. */
	physical_state?: string | null;
	/** Physical address, suburb. */
	physical_suburb?: string | null;
	/** Outlet timezone. **read only** */
	time_zone?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGetoutletbyidOutletResponse = {
	data?: LightspeedRetailGetoutletbyidOutlet | null;
};

export type LightspeedRetailGetpricebookbyidv3Attribute = {
	/** The key for the attribute. */
	key?: string | null;
	/** The value for the attribute. */
	value?: string | null;
};

export type LightspeedRetailGetpricebookbyidv3CustomerGroup = {
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** The customer group identifier. */
	group_id?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The customer group name. */
	name?: string | null;
	/** The retailer identifier */
	retailer_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGetpricebookbyidv3Outlet = {
	/** The outlet attributes such as `low_stock_warning`, `disable_fbt_sell_screen`, `order_reference`, `order_reference_prefix`, `return_reference`, `return_reference_prefix`. An attribute is only returned once a value has been saved for the outlet. `disable_fbt_sell_screen` reflects the "Suggest… */
	attributes?: Array<LightspeedRetailGetpricebookbyidv3Attribute> | null;
	/** Currency name. */
	currency?: string | null;
	/** Currency symbol. */
	currency_symbol?: string | null;
	/** Default tax id used for sales in this outlet. **deprecated** */
	default_tax_id?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicates whether prices in this outlet should be displayed as tax-inclusive. */
	display_prices?: string | null;
	/** Specified email for the outlet. */
	email?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Geographical latitude of the outlet. */
	latitude?: string | null;
	/** Geographical longitude of the outlet. */
	longitude?: string | null;
	/** The outlet name. */
	name?: string | null;
	/** Contact phone number for the outlet. */
	phone?: string | null;
	/** Physical address, line 1. */
	physical_address_1?: string | null;
	/** Physical address, line 2. */
	physical_address_2?: string | null;
	/** Physical address, city. */
	physical_city?: string | null;
	/** Physical address, country code. */
	physical_country_id?: string | null;
	/** Physical address, post code. */
	physical_postcode?: string | null;
	/** Physical address, state. */
	physical_state?: string | null;
	/** Physical address, suburb. */
	physical_suburb?: string | null;
	/** Outlet timezone. **read only** */
	time_zone?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGetpricebookbyidv3PriceBook = {
	/** Created timestamp in UTC. */
	created_at?: string | null;
	/** The IDs of the customer groups associated with this price book. */
	customer_group_ids?: Array<string> | null;
	customer_groups?: Array<LightspeedRetailGetpricebookbyidv3CustomerGroup> | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Price Book name. */
	name?: string | null;
	online_channels?: Array<LightspeedRetailGetpricebookbyidv3PriceBookOnlineChannel> | null;
	outlets?: Array<LightspeedRetailGetpricebookbyidv3Outlet> | null;
	/** Associated promotion name when purpose is PROMOTION. */
	promotion_name?: string | null;
	/** Purpose of the price book. */
	purpose?: string | null;
	/** `"0"` - all platforms, `"1"` - in store, `"2"` - ecommerce. */
	restrict_to_platform_key?: string | null;
	/** One of `In Store`, `Ecommerce`, `All Platforms`. */
	restrict_to_platform_label?: string | null;
	/** Type of price book */
	type?: string | null;
	/** Updated timestamp in UTC. */
	updated_at?: string | null;
	/** The date when the Price Book becomes valid (active). */
	valid_from?: string | null;
	/** The date when the Price Book becomes invalid (inactive). */
	valid_to?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

/** Online sales channel associated with a price book. */
export type LightspeedRetailGetpricebookbyidv3PriceBookOnlineChannel = {
	/** Channel type. */
	channel_type?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Channel name. */
	name?: string | null;
	/** Associated register ID. */
	register_id?: string | null;
	/** Associated retailer ID. */
	retailer_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGetpricebookbyidv3PriceBookResponse = {
	data?: LightspeedRetailGetpricebookbyidv3PriceBook | null;
};

export type LightspeedRetailGetpricebookproductsforpricebookPriceBookProduct = {
	/** The adjustment amount */
	adjustment?: number | null;
	/** The adjustment type */
	adjustment_type?: string | null;
	/** Creation timestamp. */
	created_at?: string | null;
	/** The default display price */
	default_display_price?: number | null;
	/** Deletion timestamp. */
	deleted_at?: string | null;
	/** The discount amount */
	discount?: number | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Price Book defined loyalty value. */
	loyalty_value?: number | null;
	/** The maximum number of items for which this price will be used. */
	max_units?: number | null;
	/** The minimum number of items for which this price will be used. */
	min_units?: number | null;
	/** The Retail price of the product. */
	price?: number | null;
	/** The ID of the Price Book this product belongs to. */
	price_book_id?: string | null;
	/** The ID of the associated product. */
	product_id?: string | null;
	/** The retail tax */
	retail_tax?: number | null;
	/** The format for the rounding */
	rounding?: string | null;
	/** The id for the tax rate */
	tax_id?: string | null;
	/** Last update timestamp. */
	updated_at?: string | null;
	version?: number | null;
};

export type LightspeedRetailGetpricebookproductsforpricebookPriceBookProductCollection =
	{
		/** An array of Price Book objects wrapped in a top level `data` object. */
		data?: Array<LightspeedRetailGetpricebookproductsforpricebookPriceBookProduct> | null;
		version?: {
			max?: number | null;
			min?: number | null;
		} | null;
	};

export type LightspeedRetailGetpricebooksforproductPriceBookProduct = {
	/** The adjustment amount */
	adjustment?: number | null;
	/** The adjustment type */
	adjustment_type?: string | null;
	/** Creation timestamp. */
	created_at?: string | null;
	/** The default display price */
	default_display_price?: number | null;
	/** Deletion timestamp. */
	deleted_at?: string | null;
	/** The discount amount */
	discount?: number | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Price Book defined loyalty value. */
	loyalty_value?: number | null;
	/** The maximum number of items for which this price will be used. */
	max_units?: number | null;
	/** The minimum number of items for which this price will be used. */
	min_units?: number | null;
	/** The Retail price of the product. */
	price?: number | null;
	/** The ID of the Price Book this product belongs to. */
	price_book_id?: string | null;
	/** The ID of the associated product. */
	product_id?: string | null;
	/** The retail tax */
	retail_tax?: number | null;
	/** The format for the rounding */
	rounding?: string | null;
	/** The id for the tax rate */
	tax_id?: string | null;
	/** Last update timestamp. */
	updated_at?: string | null;
	version?: number | null;
};

export type LightspeedRetailGetpricebooksforproductPriceBookProductCollection =
	{
		/** An array of Price Book objects wrapped in a top level `data` object. */
		data?: Array<LightspeedRetailGetpricebooksforproductPriceBookProduct> | null;
		version?: {
			max?: number | null;
			min?: number | null;
		} | null;
	};

export type LightspeedRetailGetproductbyidCategory = {
	/** Array of categories representing the path from the root to this category */
	category_path?: Array<{
		/** ID of the category in the path */
		id?: string | null;
		/** Name of the category in the path */
		name?: string | null;
	}> | null;
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the category */
	id?: string | null;
	/** Whether this category is a leaf category (has no subcategories) */
	leaf_category?: boolean | null;
	/** Category name */
	name?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductbyidCompositeComponent = {
	/** ID of the component product */
	product_id?: string | null;
	/** Quantity of the component */
	quantity?: number | null;
};

export type LightspeedRetailGetproductbyidCustomization = {
	/** Type of the customization field */
	field_type?: string | null;
	/** ID of the customization field */
	id?: string | null;
	/** Name of the customization field */
	name?: string | null;
	/** Display order position */
	position?: number | null;
	/** Whether this customization field is required */
	required?: boolean | null;
};

export type LightspeedRetailGetproductbyidProductAccountCode = {
	/** Account code for purchases */
	purchase?: string | null;
	/** Account code for sales */
	sale?: string | null;
};

export type LightspeedRetailGetproductbyidProductActive = {
	/** Whether the product is active on Ecwid e-commerce */
	ecwid?: boolean | null;
	/** Whether the product is active in physical stores */
	in_store?: boolean | null;
};

export type LightspeedRetailGetproductbyidProductCodeV2 = {
	/** The actual code value */
	code?: string | null;
	created_at?: string | null;
	/** Type of product code */
	type?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductbyidProductFamilyBrand = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** Brand description */
	description?: string | null;
	/** ID of the brand */
	id?: string | null;
	/** Brand name */
	name?: string | null;
	/** Brand source */
	source?: string | null;
	updated_at?: string | null;
};

/** Product family summary without nested products. Used in side-loaded includes. */
export type LightspeedRetailGetproductbyidProductFamilyInclude = {
	/** ID of the brand */
	brand_id?: string | null;
	/** ID of the category */
	category_id?: string | null;
	/** Product classification type: - STANDARD: A product family with a single member that does not vary - VARIANT: A product family with one or more members that vary by some attributes - COMPOSITE: A standard product built from multiple other products */
	classification?: string | null;
	/** Composite bill of materials (for composite product families) */
	composite_components?: Array<LightspeedRetailGetproductbyidCompositeComponent> | null;
	/** Timestamp when the product family was created */
	created_at?: string | null;
	/** IDs of customization fields for this product family */
	customization_ids?: Array<string> | null;
	/** Timestamp when the product family was deleted */
	deleted_at?: string | null;
	/** Description of the product family */
	description?: string | null;
	/** Number of products in this family */
	family_count?: number | null;
	/** Product family ID */
	id?: string | null;
	/** Images associated with the product family */
	images?: Array<LightspeedRetailGetproductbyidProductImage> | null;
	/** Name of the product family */
	name?: string | null;
	/** IDs of tags associated with this product family */
	tag_ids?: Array<string> | null;
	/** Whether inventory tracking is enabled for this family */
	track_inventory?: boolean | null;
	/** Timestamp when the product family was last updated */
	updated_at?: string | null;
	/** Array of variant attribute IDs */
	variant_attribute_ids?: Array<string> | null;
};

export type LightspeedRetailGetproductbyidProductFamilyProduct = {
	account_code?: LightspeedRetailGetproductbyidProductAccountCode | null;
	active?: LightspeedRetailGetproductbyidProductActive | null;
	/** Product codes (EAN, UPC, etc.) */
	codes?: Array<LightspeedRetailGetproductbyidProductCodeV2> | null;
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the product family this product belongs to */
	family_id?: string | null;
	/** ID of the product */
	id?: string | null;
	/** Product-specific images */
	images?: Array<LightspeedRetailGetproductbyidProductImage> | null;
	measurements?: LightspeedRetailGetproductbyidProductMeasurements | null;
	/** Outlet-specific tax for this product */
	outlet_taxes?: Array<LightspeedRetailGetproductbyidProductOutletTax> | null;
	/** Packaging information */
	packaging?: Array<LightspeedRetailGetproductbyidProductPackaging> | null;
	prices?: LightspeedRetailGetproductbyidProductPrices | null;
	/** Display order within the product family */
	sequence?: number | null;
	/** Stock Keeping Unit - unique product code */
	sku?: string | null;
	source?: LightspeedRetailGetproductbyidProductSource | null;
	/** Supplier information for this product */
	suppliers?: Array<LightspeedRetailGetproductbyidProductSupplierV2> | null;
	updated_at?: string | null;
	/** Variant attribute values (e.g., ["Small", "Red"]) */
	variant_attributes?: Array<string> | null;
	/** Display name for this specific product */
	variant_name?: string | null;
	/** Auto-incrementing object version number */
	version?: number | null;
};

export type LightspeedRetailGetproductbyidProductFamilySupplier = {
	created_at?: string | null;
	/** Default markup for products from this supplier */
	default_markup?: number | null;
	deleted_at?: string | null;
	/** Supplier description */
	description?: string | null;
	/** ID of the supplier */
	id?: string | null;
	/** Supplier name */
	name?: string | null;
	/** Supplier source */
	source?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductbyidProductFamilyTag = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the tag */
	id?: string | null;
	/** Tag name */
	name?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductbyidProductFamilyVariantAttribute = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the variant attribute */
	id?: string | null;
	/** Name of the variant attribute (e.g., "Size", "Color") */
	name?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductbyidProductImage = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the image */
	id?: string | null;
	/** URLs for different image sizes */
	sizes?: {
		/** Original size image URL */
		original?: string | null;
		/** Raw image size image URL */
		raw?: string | null;
		/** Small Large size (150×150 pixels) image URL */
		sl?: string | null;
		/** Small size (100×100 pixels) image URL */
		sm?: string | null;
		/** Super Small size (50×50 pixels) image URL */
		ss?: string | null;
		/** Small Thumbnail size (40×40 pixels) image URL */
		st?: string | null;
		/** Standard size image URL */
		standard?: string | null;
		/** Thumbnail size image URL */
		thumb?: string | null;
	} | null;
	updated_at?: string | null;
	/** Primary URL for the image */
	url?: string | null;
};

/** Optional side-loaded related entities. */
export type LightspeedRetailGetproductbyidProductIncludes = {
	/** Brands referenced by loaded families (requires includes[]=families). */
	brands?: Array<LightspeedRetailGetproductbyidProductFamilyBrand> | null;
	/** Categories referenced by loaded families (requires includes[]=families). */
	categories?: Array<LightspeedRetailGetproductbyidCategory> | null;
	/** Component products for composite product families (when includes[]=composite_components). */
	composite_components?: Array<LightspeedRetailGetproductbyidProductFamilyProduct> | null;
	/** Customization fields referenced by loaded families (requires includes[]=families). */
	customizations?: Array<LightspeedRetailGetproductbyidCustomization> | null;
	/** Product families for the returned products (when includes[]=families). */
	product_families?: Array<LightspeedRetailGetproductbyidProductFamilyInclude> | null;
	/** Suppliers referenced by products within loaded families (requires includes[]=families). */
	suppliers?: Array<LightspeedRetailGetproductbyidProductFamilySupplier> | null;
	/** Tags referenced by loaded families (requires includes[]=families). */
	tags?: Array<LightspeedRetailGetproductbyidProductFamilyTag> | null;
	/** Variant attributes referenced by loaded families (requires includes[]=families). */
	variant_attributes?: Array<LightspeedRetailGetproductbyidProductFamilyVariantAttribute> | null;
};

export type LightspeedRetailGetproductbyidProductMeasurements = {
	/** Product height */
	dimensions_height?: number | null;
	/** Product length */
	dimensions_length?: number | null;
	/** Unit of dimension measurement */
	dimensions_unit?: string | null;
	/** Product width */
	dimensions_width?: number | null;
	/** Product weight */
	weight?: number | null;
	/** Unit of weight measurement */
	weight_unit?: string | null;
};

export type LightspeedRetailGetproductbyidProductOutletTax = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** Default tax ID of the outlet */
	outlet_default_tax_id?: string | null;
	/** ID of the outlet */
	outlet_id?: string | null;
	/** Tax ID for this product at this outlet */
	tax_id?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductbyidProductPackaging = {
	/** Quantity of inner packs in outer pack */
	amount?: number | null;
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the packaging relationship */
	id?: string | null;
	/** ID of the inner pack product */
	inner_pack_product_id?: string | null;
	/** ID of the outer pack product */
	outer_pack_product_id?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductbyidProductPrices = {
	/** Loyalty amount, as a decimal string (e.g. "11.5") */
	loyalty_amount?: string | null;
	/** Price before tax, as a decimal string (e.g. "100") */
	price_excluding_tax?: string | null;
	/** Price including tax, as a decimal string (e.g. "126.5") */
	price_including_tax?: string | null;
	/** Tax amount, as a decimal string (e.g. "26.5") */
	tax?: string | null;
};

export type LightspeedRetailGetproductbyidProductResponse = {
	data?: LightspeedRetailGetproductbyidProductFamilyProduct | null;
	includes?: LightspeedRetailGetproductbyidProductIncludes | null;
};

export type LightspeedRetailGetproductbyidProductSource = {
	/** External reference ID */
	id?: string | null;
	/** Source system that created the product */
	source?: string | null;
	/** External reference variant ID */
	variant_id?: string | null;
};

export type LightspeedRetailGetproductbyidProductSupplierV2 = {
	/** Supplier's product code */
	code?: string | null;
	/** ID for this product-supplier association */
	id?: string | null;
	/** Supplier's price for this product */
	price?: number | null;
	/** ID of the supplier entity */
	supplier_id?: string | null;
};

export type LightspeedRetailGetproductfamilybyidCategory = {
	/** Array of categories representing the path from the root to this category */
	category_path?: Array<{
		/** ID of the category in the path */
		id?: string | null;
		/** Name of the category in the path */
		name?: string | null;
	}> | null;
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the category */
	id?: string | null;
	/** Whether this category is a leaf category (has no subcategories) */
	leaf_category?: boolean | null;
	/** Category name */
	name?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductfamilybyidCompositeComponent = {
	/** ID of the component product */
	product_id?: string | null;
	/** Quantity of the component */
	quantity?: number | null;
};

export type LightspeedRetailGetproductfamilybyidCustomization = {
	/** Type of the customization field */
	field_type?: string | null;
	/** ID of the customization field */
	id?: string | null;
	/** Name of the customization field */
	name?: string | null;
	/** Display order position */
	position?: number | null;
	/** Whether this customization field is required */
	required?: boolean | null;
};

export type LightspeedRetailGetproductfamilybyidProductAccountCode = {
	/** Account code for purchases */
	purchase?: string | null;
	/** Account code for sales */
	sale?: string | null;
};

export type LightspeedRetailGetproductfamilybyidProductActive = {
	/** Whether the product is active on Ecwid e-commerce */
	ecwid?: boolean | null;
	/** Whether the product is active in physical stores */
	in_store?: boolean | null;
};

export type LightspeedRetailGetproductfamilybyidProductCodeV2 = {
	/** The actual code value */
	code?: string | null;
	created_at?: string | null;
	/** Type of product code */
	type?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductfamilybyidProductFamily = {
	/** ID of the brand */
	brand_id?: string | null;
	/** ID of the category */
	category_id?: string | null;
	/** Product classification type: - STANDARD: A product family with a single member that does not vary - VARIANT: A product family with one or more members that vary by some attributes - COMPOSITE: A standard product built from multiple other products */
	classification?: string | null;
	/** Composite bill of materials (for composite product families) */
	composite_components?: Array<LightspeedRetailGetproductfamilybyidCompositeComponent> | null;
	/** Timestamp when the product family was created */
	created_at?: string | null;
	/** IDs of customization fields for this product family */
	customization_ids?: Array<string> | null;
	/** Timestamp when the product family was deleted */
	deleted_at?: string | null;
	/** Description of the product family */
	description?: string | null;
	/** Number of products in this family */
	family_count?: number | null;
	/** Product family ID */
	id?: string | null;
	/** Images associated with the product family */
	images?: Array<LightspeedRetailGetproductfamilybyidProductImage> | null;
	/** Name of the product family */
	name?: string | null;
	/** Individual products within this family */
	products?: Array<LightspeedRetailGetproductfamilybyidProductFamilyProduct> | null;
	/** IDs of tags associated with this product family */
	tag_ids?: Array<string> | null;
	/** Whether inventory tracking is enabled for this family */
	track_inventory?: boolean | null;
	/** Timestamp when the product family was last updated */
	updated_at?: string | null;
	/** Array of variant attribute IDs */
	variant_attribute_ids?: Array<string> | null;
};

export type LightspeedRetailGetproductfamilybyidProductFamilyBrand = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** Brand description */
	description?: string | null;
	/** ID of the brand */
	id?: string | null;
	/** Brand name */
	name?: string | null;
	/** Brand source */
	source?: string | null;
	updated_at?: string | null;
};

/** Product family summary without nested products. Used in side-loaded includes. */
export type LightspeedRetailGetproductfamilybyidProductFamilyInclude = {
	/** ID of the brand */
	brand_id?: string | null;
	/** ID of the category */
	category_id?: string | null;
	/** Product classification type: - STANDARD: A product family with a single member that does not vary - VARIANT: A product family with one or more members that vary by some attributes - COMPOSITE: A standard product built from multiple other products */
	classification?: string | null;
	/** Composite bill of materials (for composite product families) */
	composite_components?: Array<LightspeedRetailGetproductfamilybyidCompositeComponent> | null;
	/** Timestamp when the product family was created */
	created_at?: string | null;
	/** IDs of customization fields for this product family */
	customization_ids?: Array<string> | null;
	/** Timestamp when the product family was deleted */
	deleted_at?: string | null;
	/** Description of the product family */
	description?: string | null;
	/** Number of products in this family */
	family_count?: number | null;
	/** Product family ID */
	id?: string | null;
	/** Images associated with the product family */
	images?: Array<LightspeedRetailGetproductfamilybyidProductImage> | null;
	/** Name of the product family */
	name?: string | null;
	/** IDs of tags associated with this product family */
	tag_ids?: Array<string> | null;
	/** Whether inventory tracking is enabled for this family */
	track_inventory?: boolean | null;
	/** Timestamp when the product family was last updated */
	updated_at?: string | null;
	/** Array of variant attribute IDs */
	variant_attribute_ids?: Array<string> | null;
};

export type LightspeedRetailGetproductfamilybyidProductFamilyProduct = {
	account_code?: LightspeedRetailGetproductfamilybyidProductAccountCode | null;
	active?: LightspeedRetailGetproductfamilybyidProductActive | null;
	/** Product codes (EAN, UPC, etc.) */
	codes?: Array<LightspeedRetailGetproductfamilybyidProductCodeV2> | null;
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the product family this product belongs to */
	family_id?: string | null;
	/** ID of the product */
	id?: string | null;
	/** Product-specific images */
	images?: Array<LightspeedRetailGetproductfamilybyidProductImage> | null;
	measurements?: LightspeedRetailGetproductfamilybyidProductMeasurements | null;
	/** Outlet-specific tax for this product */
	outlet_taxes?: Array<LightspeedRetailGetproductfamilybyidProductOutletTax> | null;
	/** Packaging information */
	packaging?: Array<LightspeedRetailGetproductfamilybyidProductPackaging> | null;
	prices?: LightspeedRetailGetproductfamilybyidProductPrices | null;
	/** Display order within the product family */
	sequence?: number | null;
	/** Stock Keeping Unit - unique product code */
	sku?: string | null;
	source?: LightspeedRetailGetproductfamilybyidProductSource | null;
	/** Supplier information for this product */
	suppliers?: Array<LightspeedRetailGetproductfamilybyidProductSupplierV2> | null;
	updated_at?: string | null;
	/** Variant attribute values (e.g., ["Small", "Red"]) */
	variant_attributes?: Array<string> | null;
	/** Display name for this specific product */
	variant_name?: string | null;
	/** Auto-incrementing object version number */
	version?: number | null;
};

export type LightspeedRetailGetproductfamilybyidProductFamilyResponse = {
	data?: LightspeedRetailGetproductfamilybyidProductFamily | null;
	/** Optional related entities included in the response */
	includes?: {
		brands?: Array<LightspeedRetailGetproductfamilybyidProductFamilyBrand> | null;
		categories?: Array<LightspeedRetailGetproductfamilybyidCategory> | null;
		/** Component products for composite product families */
		composite_components?: Array<LightspeedRetailGetproductfamilybyidProductFamilyProduct> | null;
		customizations?: Array<LightspeedRetailGetproductfamilybyidCustomization> | null;
		/** Related product families (e.g., families of composite component products) */
		product_families?: Array<LightspeedRetailGetproductfamilybyidProductFamilyInclude> | null;
		suppliers?: Array<LightspeedRetailGetproductfamilybyidProductFamilySupplier> | null;
		tags?: Array<LightspeedRetailGetproductfamilybyidProductFamilyTag> | null;
		variant_attributes?: Array<LightspeedRetailGetproductfamilybyidProductFamilyVariantAttribute> | null;
	} | null;
};

export type LightspeedRetailGetproductfamilybyidProductFamilySupplier = {
	created_at?: string | null;
	/** Default markup for products from this supplier */
	default_markup?: number | null;
	deleted_at?: string | null;
	/** Supplier description */
	description?: string | null;
	/** ID of the supplier */
	id?: string | null;
	/** Supplier name */
	name?: string | null;
	/** Supplier source */
	source?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductfamilybyidProductFamilyTag = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the tag */
	id?: string | null;
	/** Tag name */
	name?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductfamilybyidProductFamilyVariantAttribute =
	{
		created_at?: string | null;
		deleted_at?: string | null;
		/** ID of the variant attribute */
		id?: string | null;
		/** Name of the variant attribute (e.g., "Size", "Color") */
		name?: string | null;
		updated_at?: string | null;
	};

export type LightspeedRetailGetproductfamilybyidProductImage = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the image */
	id?: string | null;
	/** URLs for different image sizes */
	sizes?: {
		/** Original size image URL */
		original?: string | null;
		/** Raw image size image URL */
		raw?: string | null;
		/** Small Large size (150×150 pixels) image URL */
		sl?: string | null;
		/** Small size (100×100 pixels) image URL */
		sm?: string | null;
		/** Super Small size (50×50 pixels) image URL */
		ss?: string | null;
		/** Small Thumbnail size (40×40 pixels) image URL */
		st?: string | null;
		/** Standard size image URL */
		standard?: string | null;
		/** Thumbnail size image URL */
		thumb?: string | null;
	} | null;
	updated_at?: string | null;
	/** Primary URL for the image */
	url?: string | null;
};

export type LightspeedRetailGetproductfamilybyidProductMeasurements = {
	/** Product height */
	dimensions_height?: number | null;
	/** Product length */
	dimensions_length?: number | null;
	/** Unit of dimension measurement */
	dimensions_unit?: string | null;
	/** Product width */
	dimensions_width?: number | null;
	/** Product weight */
	weight?: number | null;
	/** Unit of weight measurement */
	weight_unit?: string | null;
};

export type LightspeedRetailGetproductfamilybyidProductOutletTax = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** Default tax ID of the outlet */
	outlet_default_tax_id?: string | null;
	/** ID of the outlet */
	outlet_id?: string | null;
	/** Tax ID for this product at this outlet */
	tax_id?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductfamilybyidProductPackaging = {
	/** Quantity of inner packs in outer pack */
	amount?: number | null;
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the packaging relationship */
	id?: string | null;
	/** ID of the inner pack product */
	inner_pack_product_id?: string | null;
	/** ID of the outer pack product */
	outer_pack_product_id?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductfamilybyidProductPrices = {
	/** Loyalty amount, as a decimal string (e.g. "11.5") */
	loyalty_amount?: string | null;
	/** Price before tax, as a decimal string (e.g. "100") */
	price_excluding_tax?: string | null;
	/** Price including tax, as a decimal string (e.g. "126.5") */
	price_including_tax?: string | null;
	/** Tax amount, as a decimal string (e.g. "26.5") */
	tax?: string | null;
};

export type LightspeedRetailGetproductfamilybyidProductSource = {
	/** External reference ID */
	id?: string | null;
	/** Source system that created the product */
	source?: string | null;
	/** External reference variant ID */
	variant_id?: string | null;
};

export type LightspeedRetailGetproductfamilybyidProductSupplierV2 = {
	/** Supplier's product code */
	code?: string | null;
	/** ID for this product-supplier association */
	id?: string | null;
	/** Supplier's price for this product */
	price?: number | null;
	/** ID of the supplier entity */
	supplier_id?: string | null;
};

export type LightspeedRetailGetproductfamilybyproductidCategory = {
	/** Array of categories representing the path from the root to this category */
	category_path?: Array<{
		/** ID of the category in the path */
		id?: string | null;
		/** Name of the category in the path */
		name?: string | null;
	}> | null;
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the category */
	id?: string | null;
	/** Whether this category is a leaf category (has no subcategories) */
	leaf_category?: boolean | null;
	/** Category name */
	name?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductfamilybyproductidCompositeComponent = {
	/** ID of the component product */
	product_id?: string | null;
	/** Quantity of the component */
	quantity?: number | null;
};

export type LightspeedRetailGetproductfamilybyproductidCustomization = {
	/** Type of the customization field */
	field_type?: string | null;
	/** ID of the customization field */
	id?: string | null;
	/** Name of the customization field */
	name?: string | null;
	/** Display order position */
	position?: number | null;
	/** Whether this customization field is required */
	required?: boolean | null;
};

export type LightspeedRetailGetproductfamilybyproductidProductAccountCode = {
	/** Account code for purchases */
	purchase?: string | null;
	/** Account code for sales */
	sale?: string | null;
};

export type LightspeedRetailGetproductfamilybyproductidProductActive = {
	/** Whether the product is active on Ecwid e-commerce */
	ecwid?: boolean | null;
	/** Whether the product is active in physical stores */
	in_store?: boolean | null;
};

export type LightspeedRetailGetproductfamilybyproductidProductCodeV2 = {
	/** The actual code value */
	code?: string | null;
	created_at?: string | null;
	/** Type of product code */
	type?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductfamilybyproductidProductFamily = {
	/** ID of the brand */
	brand_id?: string | null;
	/** ID of the category */
	category_id?: string | null;
	/** Product classification type: - STANDARD: A product family with a single member that does not vary - VARIANT: A product family with one or more members that vary by some attributes - COMPOSITE: A standard product built from multiple other products */
	classification?: string | null;
	/** Composite bill of materials (for composite product families) */
	composite_components?: Array<LightspeedRetailGetproductfamilybyproductidCompositeComponent> | null;
	/** Timestamp when the product family was created */
	created_at?: string | null;
	/** IDs of customization fields for this product family */
	customization_ids?: Array<string> | null;
	/** Timestamp when the product family was deleted */
	deleted_at?: string | null;
	/** Description of the product family */
	description?: string | null;
	/** Number of products in this family */
	family_count?: number | null;
	/** Product family ID */
	id?: string | null;
	/** Images associated with the product family */
	images?: Array<LightspeedRetailGetproductfamilybyproductidProductImage> | null;
	/** Name of the product family */
	name?: string | null;
	/** Individual products within this family */
	products?: Array<LightspeedRetailGetproductfamilybyproductidProductFamilyProduct> | null;
	/** IDs of tags associated with this product family */
	tag_ids?: Array<string> | null;
	/** Whether inventory tracking is enabled for this family */
	track_inventory?: boolean | null;
	/** Timestamp when the product family was last updated */
	updated_at?: string | null;
	/** Array of variant attribute IDs */
	variant_attribute_ids?: Array<string> | null;
};

export type LightspeedRetailGetproductfamilybyproductidProductFamilyBrand = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** Brand description */
	description?: string | null;
	/** ID of the brand */
	id?: string | null;
	/** Brand name */
	name?: string | null;
	/** Brand source */
	source?: string | null;
	updated_at?: string | null;
};

/** Product family summary without nested products. Used in side-loaded includes. */
export type LightspeedRetailGetproductfamilybyproductidProductFamilyInclude = {
	/** ID of the brand */
	brand_id?: string | null;
	/** ID of the category */
	category_id?: string | null;
	/** Product classification type: - STANDARD: A product family with a single member that does not vary - VARIANT: A product family with one or more members that vary by some attributes - COMPOSITE: A standard product built from multiple other products */
	classification?: string | null;
	/** Composite bill of materials (for composite product families) */
	composite_components?: Array<LightspeedRetailGetproductfamilybyproductidCompositeComponent> | null;
	/** Timestamp when the product family was created */
	created_at?: string | null;
	/** IDs of customization fields for this product family */
	customization_ids?: Array<string> | null;
	/** Timestamp when the product family was deleted */
	deleted_at?: string | null;
	/** Description of the product family */
	description?: string | null;
	/** Number of products in this family */
	family_count?: number | null;
	/** Product family ID */
	id?: string | null;
	/** Images associated with the product family */
	images?: Array<LightspeedRetailGetproductfamilybyproductidProductImage> | null;
	/** Name of the product family */
	name?: string | null;
	/** IDs of tags associated with this product family */
	tag_ids?: Array<string> | null;
	/** Whether inventory tracking is enabled for this family */
	track_inventory?: boolean | null;
	/** Timestamp when the product family was last updated */
	updated_at?: string | null;
	/** Array of variant attribute IDs */
	variant_attribute_ids?: Array<string> | null;
};

export type LightspeedRetailGetproductfamilybyproductidProductFamilyProduct = {
	account_code?: LightspeedRetailGetproductfamilybyproductidProductAccountCode | null;
	active?: LightspeedRetailGetproductfamilybyproductidProductActive | null;
	/** Product codes (EAN, UPC, etc.) */
	codes?: Array<LightspeedRetailGetproductfamilybyproductidProductCodeV2> | null;
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the product family this product belongs to */
	family_id?: string | null;
	/** ID of the product */
	id?: string | null;
	/** Product-specific images */
	images?: Array<LightspeedRetailGetproductfamilybyproductidProductImage> | null;
	measurements?: LightspeedRetailGetproductfamilybyproductidProductMeasurements | null;
	/** Outlet-specific tax for this product */
	outlet_taxes?: Array<LightspeedRetailGetproductfamilybyproductidProductOutletTax> | null;
	/** Packaging information */
	packaging?: Array<LightspeedRetailGetproductfamilybyproductidProductPackaging> | null;
	prices?: LightspeedRetailGetproductfamilybyproductidProductPrices | null;
	/** Display order within the product family */
	sequence?: number | null;
	/** Stock Keeping Unit - unique product code */
	sku?: string | null;
	source?: LightspeedRetailGetproductfamilybyproductidProductSource | null;
	/** Supplier information for this product */
	suppliers?: Array<LightspeedRetailGetproductfamilybyproductidProductSupplierV2> | null;
	updated_at?: string | null;
	/** Variant attribute values (e.g., ["Small", "Red"]) */
	variant_attributes?: Array<string> | null;
	/** Display name for this specific product */
	variant_name?: string | null;
	/** Auto-incrementing object version number */
	version?: number | null;
};

export type LightspeedRetailGetproductfamilybyproductidProductFamilyResponse = {
	data?: LightspeedRetailGetproductfamilybyproductidProductFamily | null;
	/** Optional related entities included in the response */
	includes?: {
		brands?: Array<LightspeedRetailGetproductfamilybyproductidProductFamilyBrand> | null;
		categories?: Array<LightspeedRetailGetproductfamilybyproductidCategory> | null;
		/** Component products for composite product families */
		composite_components?: Array<LightspeedRetailGetproductfamilybyproductidProductFamilyProduct> | null;
		customizations?: Array<LightspeedRetailGetproductfamilybyproductidCustomization> | null;
		/** Related product families (e.g., families of composite component products) */
		product_families?: Array<LightspeedRetailGetproductfamilybyproductidProductFamilyInclude> | null;
		suppliers?: Array<LightspeedRetailGetproductfamilybyproductidProductFamilySupplier> | null;
		tags?: Array<LightspeedRetailGetproductfamilybyproductidProductFamilyTag> | null;
		variant_attributes?: Array<LightspeedRetailGetproductfamilybyproductidProductFamilyVariantAttribute> | null;
	} | null;
};

export type LightspeedRetailGetproductfamilybyproductidProductFamilySupplier = {
	created_at?: string | null;
	/** Default markup for products from this supplier */
	default_markup?: number | null;
	deleted_at?: string | null;
	/** Supplier description */
	description?: string | null;
	/** ID of the supplier */
	id?: string | null;
	/** Supplier name */
	name?: string | null;
	/** Supplier source */
	source?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductfamilybyproductidProductFamilyTag = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the tag */
	id?: string | null;
	/** Tag name */
	name?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductfamilybyproductidProductFamilyVariantAttribute =
	{
		created_at?: string | null;
		deleted_at?: string | null;
		/** ID of the variant attribute */
		id?: string | null;
		/** Name of the variant attribute (e.g., "Size", "Color") */
		name?: string | null;
		updated_at?: string | null;
	};

export type LightspeedRetailGetproductfamilybyproductidProductImage = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the image */
	id?: string | null;
	/** URLs for different image sizes */
	sizes?: {
		/** Original size image URL */
		original?: string | null;
		/** Raw image size image URL */
		raw?: string | null;
		/** Small Large size (150×150 pixels) image URL */
		sl?: string | null;
		/** Small size (100×100 pixels) image URL */
		sm?: string | null;
		/** Super Small size (50×50 pixels) image URL */
		ss?: string | null;
		/** Small Thumbnail size (40×40 pixels) image URL */
		st?: string | null;
		/** Standard size image URL */
		standard?: string | null;
		/** Thumbnail size image URL */
		thumb?: string | null;
	} | null;
	updated_at?: string | null;
	/** Primary URL for the image */
	url?: string | null;
};

export type LightspeedRetailGetproductfamilybyproductidProductMeasurements = {
	/** Product height */
	dimensions_height?: number | null;
	/** Product length */
	dimensions_length?: number | null;
	/** Unit of dimension measurement */
	dimensions_unit?: string | null;
	/** Product width */
	dimensions_width?: number | null;
	/** Product weight */
	weight?: number | null;
	/** Unit of weight measurement */
	weight_unit?: string | null;
};

export type LightspeedRetailGetproductfamilybyproductidProductOutletTax = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** Default tax ID of the outlet */
	outlet_default_tax_id?: string | null;
	/** ID of the outlet */
	outlet_id?: string | null;
	/** Tax ID for this product at this outlet */
	tax_id?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductfamilybyproductidProductPackaging = {
	/** Quantity of inner packs in outer pack */
	amount?: number | null;
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the packaging relationship */
	id?: string | null;
	/** ID of the inner pack product */
	inner_pack_product_id?: string | null;
	/** ID of the outer pack product */
	outer_pack_product_id?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetproductfamilybyproductidProductPrices = {
	/** Loyalty amount, as a decimal string (e.g. "11.5") */
	loyalty_amount?: string | null;
	/** Price before tax, as a decimal string (e.g. "100") */
	price_excluding_tax?: string | null;
	/** Price including tax, as a decimal string (e.g. "126.5") */
	price_including_tax?: string | null;
	/** Tax amount, as a decimal string (e.g. "26.5") */
	tax?: string | null;
};

export type LightspeedRetailGetproductfamilybyproductidProductSource = {
	/** External reference ID */
	id?: string | null;
	/** Source system that created the product */
	source?: string | null;
	/** External reference variant ID */
	variant_id?: string | null;
};

export type LightspeedRetailGetproductfamilybyproductidProductSupplierV2 = {
	/** Supplier's product code */
	code?: string | null;
	/** ID for this product-supplier association */
	id?: string | null;
	/** Supplier's price for this product */
	price?: number | null;
	/** ID of the supplier entity */
	supplier_id?: string | null;
};

export type LightspeedRetailGetproductimagedatabyidImage = {
	/** Auto-generated object ID. */
	id?: string | null;
	/** Position of the image in collection of images associated with a product. */
	position?: number | null;
	/** The ID of the product this image is associated with. */
	product_id?: string | null;
	/** Status if the image upload processing. Can be `processing`, `uploaded`, `error`. */
	status?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGetproductimagedatabyidImageResponse = {
	data?: LightspeedRetailGetproductimagedatabyidImage | null;
};

export type LightspeedRetailGetproducttypebyidProductCategoryPath = {
	/** Object id of the Product Type in the path. */
	id?: string | null;
	/** The Product Type name. */
	name?: string | null;
};

export type LightspeedRetailGetproducttypebyidProductType = {
	/** The path of this product type (now product category) in the hierarchy. */
	category_path?: Array<LightspeedRetailGetproducttypebyidProductCategoryPath> | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Is this product type (now product category) at the bottom of the hierarchy. */
	leaf_category?: boolean | null;
	/** The Product Type name. */
	name?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGetproducttypebyidProductTypeResponse = {
	data?: LightspeedRetailGetproducttypebyidProductType | null;
};

/** Action triggered by a promotion. */
export type LightspeedRetailGetpromotionbyidAction = {
	exclude?: Array<LightspeedRetailGetpromotionbyidFilter> | null;
	include?: Array<LightspeedRetailGetpromotionbyidFilter> | null;
	/** Maximum quantity, if required by the action type. */
	max_quantity?: number | null;
	/** Minimum quantity, if required by the action type. */
	min_quantity?: number | null;
	/** Quantity, if required by the action type. */
	quantity?: number | null;
	/** The type of action. */
	type?: string | null;
	/** Value associated with the action. */
	value?: number | null;
};

/** A condition to determine whether a promotion should apply to a sale. */
export type LightspeedRetailGetpromotionbyidCondition = {
	exclude?: Array<LightspeedRetailGetpromotionbyidFilter> | null;
	include?: Array<LightspeedRetailGetpromotionbyidFilter> | null;
	/** Maximum quantity, if required by the condition type. */
	max_quantity?: number | null;
	/** Minimum price, if required by the condition type. */
	min_price?: number | null;
	/** Minimum quantity, if required by the condition type. */
	min_quantity?: number | null;
	/** Quantity, if required by the condition type. */
	quantity?: number | null;
	/** Condition type. */
	type?: string | null;
};

export type LightspeedRetailGetpromotionbyidFilter = {
	/** name of the filter field */
	field?: string | null;
	/** value of the filter field */
	value?: string | null;
};

export type LightspeedRetailGetpromotionbyidPromoCode = {
	/** Code for use in the promotion. */
	code?: string | null;
	/** Time the code was created. */
	created_at?: string | null;
	created_user?: LightspeedRetailGetpromotionbyidPromoCodeUser | null;
	/** Created User ID. */
	created_user_id?: string | null;
	/** Name of the group. */
	group_name?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Redemption limit for this promotion. */
	limit?: number | null;
	/** Promotion ID. */
	promotion_id?: string | null;
	/** Number of times this code has been redeemed. */
	redeemed?: number | null;
};

export type LightspeedRetailGetpromotionbyidPromoCodeUser = {
	/** Full user's name to be used for display in the UI. */
	display_name?: string | null;
	/** User's email address. */
	email?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** URL of the default-sized user's avatar. */
	image_source?: string | null;
	images?: LightspeedRetailGetpromotionbyidUserImages | null;
	/** User's username used for login. */
	username?: string | null;
};

export type LightspeedRetailGetpromotionbyidPromotionPromoCodeSummary = {
	/** The redeemed amount */
	redeemed_amount?: number | null;
	/** The total for the promo code */
	total_promo_code?: number | null;
} | null;

/** A Promotion defines rules and actions for discounting products as part of a sales promotion. */
export type LightspeedRetailGetpromotionbyidPromotionResponse = {
	action?: LightspeedRetailGetpromotionbyidAction | null;
	/** A list of promo codes to associate with this promotion. */
	add_promo_code?: Array<LightspeedRetailGetpromotionbyidPromoCode> | null;
	/** A list of channels for the promotion. Can be `Register`, `Ecommerce`. */
	channels?: Array<string> | null;
	/** Whether this promotion can be combined with an online coupon. */
	combinable_with_coupon?: boolean | null;
	condition?: LightspeedRetailGetpromotionbyidCondition | null;
	/** A list of customer group IDs for the promotion. */
	customer_group_ids?: Array<string> | null;
	/** A short description for the promotion. */
	description?: string | null;
	/** The time the promotion ends, in UTC, e.g. `2006-01-02T15:04:05` (no timezone suffix). */
	end_time?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The loyalty multiplier for the promotion. */
	loyalty_multiplier?: number | null;
	/** The name of the promotion. */
	name?: string | null;
	/** A list of online channel IDs for the promotion. */
	online_channel_ids?: Array<string> | null;
	/** A list of outlet IDs for the promotion. */
	outlet_ids?: Array<string> | null;
	promo_code_summary?: LightspeedRetailGetpromotionbyidPromotionPromoCodeSummary | null;
	recurring_promotion?: LightspeedRetailGetpromotionbyidRecurringPromotion | null;
	/** Whether this promotion is shown as part of potential promotions. */
	show_potential?: boolean | null;
	/** The time the promotion begins, in UTC, e.g. `2006-01-02T15:04:05` (no timezone suffix). */
	start_time?: string | null;
	/** The status of the promotion. */
	status?: string | null;
	/** Whether or not this promotion uses promo codes. */
	use_promo_code?: boolean | null;
};

export type LightspeedRetailGetpromotionbyidRecurringPromotion = {
	/** The time the recurring promotion ends. */
	end_time?: string | null;
	/** Recurring Promotion ID. */
	id?: string | null;
	/** The occurrence type of the recurring promotion. */
	occurrence_type?: string | null;
	/** A list of the promotion occurrences. */
	recurring_promotion_occurrences?: Array<LightspeedRetailGetpromotionbyidRecurringPromotionOccurrence> | null;
	/** The time the recurring promotion begins. */
	start_time?: string | null;
} | null;

export type LightspeedRetailGetpromotionbyidRecurringPromotionOccurrence = {
	/** The day of week of the recurring promotion. */
	day_of_week?: string | null;
	/** Recurring Promotion occurrence ID. */
	id?: string | null;
};

/** On object containing URLs for different sizes of the user’s avatar. */
export type LightspeedRetailGetpromotionbyidUserImages = {
	original?: string | null;
	sl?: string | null;
	sm?: string | null;
	ss?: string | null;
	st?: string | null;
	standard?: string | null;
	thumb?: string | null;
} | null;

export type LightspeedRetailGetpromotionproductsPromotionProduct = {
	/** The product’s sales accounting code. It categorizes revenue generated by selling the product, including for accounting integrations such as Xero. */
	account_code?: string | null;
	/** The product’s purchase accounting code. It categorizes purchasing or cost-side transactions for the product. */
	account_code_purchase?: string | null;
	/** Indicated whether the Product is active. */
	active?: boolean | null;
	/** A list of attributes */
	attributes?: Array<{
		name?: string | null;
		value?: string | null;
	}> | null;
	brand?: {
		deleted_at?: string | null;
		id?: string | null;
		name?: string | null;
		version?: number | null;
	} | null;
	/** The brand ID. */
	brand_id?: string | null;
	/** The product’s display position in POS quick keys/buttons - used to order variants within the same product family. */
	button_order?: number | null;
	/** A list of tag objects. */
	categories?: Array<{
		deleted_at?: string | null;
		id?: string | null;
		name?: string | null;
		version?: number | null;
	}> | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** A detailed description of the Product. **Note** Can contain HTML. */
	description?: string | null;
	/** Promotion discount amount excluding tax for this product. */
	discount_excluding_tax?: number | null;
	/** Promotion discount amount including tax for this product. */
	discount_including_tax?: number | null;
	/** Product handle. **Note:** Variants share the same handle. */
	handle?: string | null;
	/** Indicates whether inventory is being tracked for the Product. */
	has_inventory?: boolean | null;
	/** Indicated whether product has variants. */
	has_variants?: boolean | null;
	/** Auto-generated object ID. */
	id?: string | null;
	image_thumbnail_url?: string | null;
	image_url?: string | null;
	/** A list of image objects. */
	images?: Array<{
		id?: string | null;
		sizes?: {
			original?: string | null;
			sl?: string | null;
			sm?: string | null;
			ss?: string | null;
			st?: string | null;
			standard?: string | null;
			thumb?: string | null;
		} | null;
		url?: string | null;
		version?: number | null;
	}> | null;
	/** Indicates whether the product is active. */
	is_active?: boolean | null;
	/** Indicates whether the Product is a composite one. */
	is_composite?: boolean | null;
	/** The amount of loyalty the customer receives buying this item. */
	loyalty_amount?: number | null;
	/** Product name. */
	name?: string | null;
	/** The price before tax is added. */
	price_excluding_tax?: number | null;
	/** The price including all the relevant taxes. */
	price_including_tax?: number | null;
	/** The product category this product belongs to. */
	product_category?: {
		category_path?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
		id?: string | null;
		name?: string | null;
	} | null;
	/** The product type. */
	product_type_id?: string | null;
	/** Product sku. **Note:** Should be unique. */
	sku?: string | null;
	/** Indicates the origin of the product. Can be USER, SHOPIFY. */
	source?: string | null;
	/** External reference ID. */
	source_id?: string | null;
	/** Secondary external reference ID. */
	source_variant_id?: string | null;
	supplier?: {
		deleted_at?: string | null;
		description?: string | null;
		id?: string | null;
		name?: string | null;
		source?: string | null;
		version?: number | null;
	} | null;
	/** Supplier code. */
	supplier_code?: string | null;
	/** The supplier ID. */
	supplier_id?: string | null;
	/** Default supply price, */
	supply_price?: number | null;
	/** An array of tag IDs associated with this product. */
	tag_ids?: Array<string> | null;
	type?: {
		deleted_at?: string | null;
		id?: string | null;
		name?: string | null;
		version?: number | null;
	} | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** The number of variants for this product. */
	variant_count?: number | null;
	/** The name of the variant product. */
	variant_name?: string | null;
	/** A list of variant option objects. */
	variant_options?: Array<{
		id?: string | null;
		name?: string | null;
		value?: string | null;
	}> | null;
	/** This value is set if a Product is a variant of another Product. */
	variant_parent_id?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGetpromotionproductsPromotionProductsResponse = {
	data?: {
		/** A list of products that are required to fulfill the promotion action. */
		action_products?: Array<LightspeedRetailGetpromotionproductsPromotionProduct> | null;
		/** A list of products that meet the promotion condition. */
		condition_products?: Array<LightspeedRetailGetpromotionproductsPromotionProduct> | null;
	} | null;
};

export type LightspeedRetailGetpromotionpromocodesPromoCodeUser = {
	/** Full user's name to be used for display in the UI. */
	display_name?: string | null;
	/** User's email address. */
	email?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** URL of the default-sized user's avatar. */
	image_source?: string | null;
	images?: LightspeedRetailGetpromotionpromocodesUserImages | null;
	/** User's username used for login. */
	username?: string | null;
};

export type LightspeedRetailGetpromotionpromocodesPromotionPromoCodesResponse =
	{
		/** An array of promotion promo codes. */
		data?: Array<{
			code?: string | null;
			created_at?: string | null;
			created_user?: LightspeedRetailGetpromotionpromocodesPromoCodeUser | null;
			created_user_id?: string | null;
			group_name?: string | null;
			id?: string | null;
			limit?: number | null;
			promotion_id?: string | null;
			redeemed?: number | null;
		}> | null;
	};

/** On object containing URLs for different sizes of the user’s avatar. */
export type LightspeedRetailGetpromotionpromocodesUserImages = {
	original?: string | null;
	sl?: string | null;
	sm?: string | null;
	ss?: string | null;
	st?: string | null;
	standard?: string | null;
	thumb?: string | null;
} | null;

export type LightspeedRetailGetpurchaseorderbyidPurchaseOrder = {
	allocation_outlet_ids?: Array<string> | null;
	/** Total cost represented as a decimal string. */
	cost_price_total?: string | null;
	costs?: Array<LightspeedRetailGetpurchaseorderbyidPurchaseOrderCost> | null;
	created_at?: string | null;
	/** Timestamp at which the purchase order was deleted, or `null` if it has not been deleted. Deletion is independent of `status`; a `CANCELLED` purchase order is not deleted unless this field is set. */
	deleted_at?: string | null;
	delivery_outlet_id?: string | null;
	discounts?: Array<LightspeedRetailGetpurchaseorderbyidPurchaseOrderDiscount> | null;
	due_at?: string | null;
	id?: string | null;
	notes?: string | null;
	order_number?: string | null;
	/** Total quantity represented as a decimal string. */
	quantity_total?: string | null;
	status?: string | null;
	supplier_id?: string | null;
	supplier_invoice?: string | null;
	updated_at?: string | null;
	user_id?: string | null;
	version?: number | null;
};

export type LightspeedRetailGetpurchaseorderbyidPurchaseOrderCost = {
	/** Cost amount represented as a decimal string. */
	amount?: string | null;
	created_at?: string | null;
	id?: string | null;
	purchase_order_delivery_id?: string | null;
	type?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetpurchaseorderbyidPurchaseOrderDiscount = {
	/** Discount amount represented as a decimal string. */
	amount?: string | null;
	created_at?: string | null;
	id?: string | null;
	purchase_order_delivery_id?: string | null;
	type?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailGetpurchaseorderbyidPurchaseOrderResponse = {
	data?: LightspeedRetailGetpurchaseorderbyidPurchaseOrder | null;
};

export type LightspeedRetailGetregisterbyidRegister = {
	/** `0` for **Never**, `1` for **On Save/Layby/Account/Return**, `2` for **Always**. */
	ask_for_note_on_save?: number | null;
	ask_for_user_on_sale?: boolean | null;
	/** Register ID. */
	button_layout_id?: string | null;
	/** **internal** The ID of the payment type used for cash management transactions in this regsiter. */
	cash_managed_payment_type_id?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicates whether a receipt should be emailed after a sale. */
	email_receipt?: boolean | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Invoice number prefix. */
	invoice_prefix?: string | null;
	/** The numeric part of the last issued invoice. */
	invoice_sequence?: number | null;
	/** Invoice number suffix. */
	invoice_suffix?: string | null;
	/** Indicates if the Register is currently open. */
	is_open?: boolean | null;
	/** The Register name. */
	name?: string | null;
	/** A valid ID of an Outlet that this register is associated with. */
	outlet_id?: string | null;
	print_note_on_receipt?: boolean | null;
	/** Indicates whether a receipt should be printed after a sale. */
	print_receipt?: boolean | null;
	/** Default receipt template ID used for this register. */
	receipt_template_id?: string | null;
	/** Date/time when the register was closed. Null if currently open. */
	register_close_time?: string | null;
	/** **internal** The ID of the current register closure object. */
	register_open_sequence_id?: string | null;
	/** Date/time when the register was open. Always in UTC. */
	register_open_time?: string | null;
	show_discounts_on_receipts?: boolean | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGetregisterbyidRegisterResponse = {
	data?: LightspeedRetailGetregisterbyidRegister | null;
};

/** A Retailer record. */
export type LightspeedRetailGetretailerRetailer = {
	/** Status of this account. */
	account_status?: string | null;
	/** Type of this account. */
	account_type?: string | null;
	/** Activation timestamp, e.g. '2019-08-15T23:05:28Z'. This field can be null, e.g. for 'demo' retailers. */
	activated_at?: string | null;
	/** 2-letter country code for this Retailer. */
	country?: string | null;
	/** Creation timestamp, e.g. '2019-08-15T23:05:28Z' */
	created_at?: string | null;
	/** Culture (language name) for this Retailer. */
	culture?: string | null;
	currency?: LightspeedRetailGetretailerRetailerCurrency | null;
	/** A reference to the default discount product used for sale-level discounts. */
	discount_product_id?: string | null;
	/** The subdomain of vendhq.com for this retailer. */
	domain_prefix?: string | null;
	/** Which value, if any, is embedded in scanned barcodes for this Retailer. */
	embedded_barcode_option?: string | null;
	/** Whether the Retailer has enabled consolidation of duplicate line items on a sale. */
	enable_line_item_consolidation?: boolean | null;
	gift_cards?: {
		/** Whether the Retailer has enabled Gift Cards. */
		enabled?: boolean | null;
		/** Whether the Retailer has _never_ had Gift Cards enabled. Can be used to indicate whether historical Gift Card data exists. */
		never_enabled?: boolean | null;
	} | null;
	/** Auto-generated object ID. */
	id?: string | null;
	loyalty?: {
		/** URL for this Retailer's Loyalty plan. */
		claim_url?: string | null;
		/** Whether Loyalty has been enabled. */
		enabled?: boolean | null;
		/** Ratio of Loyalty Points. */
		ratio?: number | null;
		/** Denotes Whether the Retailer's Loyalty plan is configured to send Welcome emails. */
		send_welcome_email?: boolean | null;
	} | null;
	/** Unique name for this Retailer. */
	name?: string | null;
	/** A reference to the default 0% rate tax used for tax-free line items. */
	no_tax_group_id?: string | null;
	/** On Account payment settings for this Retailer. */
	on_account?: {
		/** Default On Account credit limit applied to customers, or null if no default is set. */
		default_limit?: number | null;
	} | null;
	sku_sequence?: {
		/** Whether the Retailer has enabled auto-generation of SKUs, in a numeric sequence. */
		enabled?: boolean | null;
		/** The current value of the auto-generated SKU. */
		value?: number | null;
	} | null;
	/** Whether Single Sign-On has been enabled for this Retailer. */
	sso_enabled?: boolean | null;
	/** Whether the Retailer has enabled Store Credit. */
	store_credit?: boolean | null;
	/** URL for the store itself. */
	store_url?: string | null;
	/** Whether Prices should be interpreted as Tax-Exclusive. */
	tax_exclusive?: boolean | null;
	/** Default Timezone for retailer - e.g. Pacific/Auckland. NOTE: timezones can vary between Outlets. */
	timezone?: string | null;
	/** Auto-incrementing object version number. */
	version?: string | null;
};

export type LightspeedRetailGetretailerRetailerCurrency = {
	/** 3-letter Currency Code for this Retailer. */
	code?: string | null;
	/** Currency denomination values available for the retailer's default currency. Values are expressed in major currency units. */
	denomination?: Array<number> | null;
	/** Currency Symbol for this Retailer. */
	symbol?: string | null;
};

/** A Retailer record wrapped in the top-level data object. */
export type LightspeedRetailGetretailerRetailerResponse = {
	data?: LightspeedRetailGetretailerRetailer | null;
};

export type LightspeedRetailGetsalebyidCustomizationFile = {
	/** The name of the file. */
	filename?: string | null;
	/** The ID of the file. */
	id?: string | null;
	/** Storage provider of the file. */
	provider?: string | null;
	/** Size of the file in bytes. */
	size?: number | null;
};

export type LightspeedRetailGetsalebyidEcomCustomCharge = {
	/** Display name of eCom custom charge. */
	name?: string | null;
	/** Unique identifier of eCom custom charge type. */
	source_id?: string | null;
	/** Collection of tax components associated with specific eCom custom charge. */
	tax_components?: Array<LightspeedRetailGetsalebyidEcomCustomChargeTaxComponent> | null;
	/** Tax exclusive amount for specific eCom custom charge. */
	total?: number | null;
	/** Tax inclusive amount for specific eCom custom charge. */
	total_incl?: number | null;
	/** Total tax for specific eCom custom charge. */
	total_tax?: number | null;
};

export type LightspeedRetailGetsalebyidEcomCustomChargeTaxComponent = {
	/** Tax rate ID. */
	rate_id?: string | null;
	/** Tax total. */
	total_tax?: string | null;
};

export type LightspeedRetailGetsalebyidIntegrationSource = {
	/** Integration source ID. */
	id?: string | null;
	/** Integration source type. */
	type?: string | null;
};

export type LightspeedRetailGetsalebyidLineItemAttribute = {
	/** Attribute name. (`line_note` for a line item note.) */
	name?: string | null;
	/** Attribute value. (For `line_note`, the string value of the line_item note.) */
	value?: string | null;
};

export type LightspeedRetailGetsalebyidLineItemCustomization = {
	/** The field type of the customization. */
	field_type?: string | null;
	/** Files attached to this customization. */
	files?: Array<LightspeedRetailGetsalebyidCustomizationFile> | null;
	/** The ID of the customization. */
	id?: string | null;
	/** The name of the customization. */
	name?: string | null;
	/** The value of the customization. */
	value?: string | null;
};

export type LightspeedRetailGetsalebyidLineItemProductDetails = {
	/** The handle of the product associated with this line item. */
	handle?: string | null;
	/** The ID of the product associated with this line item. */
	id?: string | null;
	/** The name of the product associated with this line item. */
	name?: string | null;
	/** The SKU of the product associated with this line item. */
	sku?: string | null;
};

export type LightspeedRetailGetsalebyidLineItemPromotion = {
	/** Promotion discount amount. */
	amount?: number | null;
	/** Promotion ID. */
	id?: string | null;
	/** Promotion name. */
	name?: string | null;
	/** Promo code used. */
	promo_code?: string | null;
	/** Promo code ID. */
	promo_code_id?: string | null;
};

export type LightspeedRetailGetsalebyidLineItemResponseMetadata = {
	/** Indicates whether the price was overridden, preventing recalculation of the total price based on the price from the database. */
	is_price_override?: boolean | null;
	/** Indicates whether the retail price is tax inclusive. */
	is_retail_price_tax_inclusive?: boolean | null;
	/** Order of the line item in the sale. */
	sequence?: number | null;
	/** Tax components for this line item. */
	tax_components?: Array<LightspeedRetailGetsalebyidLineItemTaxComponentResponse> | null;
};

export type LightspeedRetailGetsalebyidLineItemResponsePricing = {
	/** Unit cost for the line item. */
	cost?: number | null;
	/** Total cost for the line item (`cost` × `quantity`). */
	cost_total?: number | null;
	/** Discount value of the line item. */
	discount?: number | null;
	/** Total discount for the line item (`discount` × `quantity`). */
	discount_total?: number | null;
	/** The value that should be added to associated customer's loyalty balance. */
	loyalty_amount?: number | null;
	/** Total loyalty value for the line item (`loyalty_amount` × `quantity`). */
	loyalty_amount_total?: number | null;
	/** Unit price of the line item. */
	price?: number | null;
	/** Total price for the line item. */
	total?: number | null;
};

export type LightspeedRetailGetsalebyidLineItemResponseSource = {
	/** The ID of the register which was used to add this line item to the sale. */
	register_id?: string | null;
};

export type LightspeedRetailGetsalebyidLineItemResponseTax = {
	/** The unit tax value associated with this line item. */
	amount?: number | null;
	/** The ID of the tax associated with this line item. */
	id?: string | null;
	/** The name of the tax associated with this line item. */
	name?: string | null;
	/** The rate of the tax associated with this line item. */
	rate?: number | null;
	/** Total tax value. */
	total?: number | null;
};

export type LightspeedRetailGetsalebyidLineItemReturn = {
	/** Indicates whether this line item is a return. */
	is_return?: boolean | null;
	/** Return reason. */
	reason?: string | null;
};

export type LightspeedRetailGetsalebyidLineItemSurcharge = {
	/** Collection of tax components associated with the surcharge. */
	tax_components?: Array<LightspeedRetailGetsalebyidLineItemTaxComponentResponse> | null;
	/** Tax exclusive surcharge amount for a specific payment. */
	value?: number | null;
};

export type LightspeedRetailGetsalebyidLineItemTaxComponentResponse = {
	/** Tax rate ID. */
	rate_id?: string | null;
	/** Tax total. */
	total_tax?: number | null;
};

export type LightspeedRetailGetsalebyidPaymentExternalApplication = {
	/** ID of the external application. */
	application_id?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** ID from the external application. */
	external_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
};

/** External attributes for the payment. Additional dynamic keys may be present. */
export type LightspeedRetailGetsalebyidPaymentExternalAttribute = {
	/** Last 4 digits of the card. */
	card_last_four_digits?: string | null;
	/** Source of the external attribute. */
	source?: string | null;
	/** Transaction ID from the external system. */
	transaction_id?: string | null;
};

export type LightspeedRetailGetsalebyidPaymentIntegration = {
	/** Last 4 digits of the card. */
	card_last4?: string | null;
	/** Whether the payment is authorized. */
	is_authorized?: boolean | null;
	/** Receipt number from the payment integration. */
	receipt_number?: string | null;
	source?: LightspeedRetailGetsalebyidIntegrationSource | null;
	/** Transaction ID from the payment integration. */
	transaction_id?: string | null;
};

export type LightspeedRetailGetsalebyidPaymentResponseMetadata = {
	/** Register open sequence ID. */
	register_open_sequence_id?: string | null;
};

export type LightspeedRetailGetsalebyidPaymentResponseSource = {
	/** Integrator-derived payment source ID. Non-null when the integrator provides a transaction ID. */
	id?: string | null;
	/** A valid outlet ID. */
	outlet_id?: string | null;
	/** The ID of the register used to add this payment to the sale. */
	register_id?: string | null;
};

export type LightspeedRetailGetsalebyidPaymentSurcharge = {
	/** Surcharge amount. */
	amount?: number | null;
	/** Specifies the rule of the surcharge to be applied. */
	rule?: string | null;
};

export type LightspeedRetailGetsalebyidPaymentTypeDetails = {
	/** Payment type id to be used for the payment. */
	config_id?: string | null;
	/** **internal** Global payment type ID. Irrelevant for external use. */
	id?: string | null;
	/** The label of the payment type. */
	label?: string | null;
	/** The name of the payment type. */
	name?: string | null;
};

/** Sale object */
export type LightspeedRetailGetsalebyidSale = {
	_metadata?:
		| (
				| LightspeedRetailGetsalebyidSaleResponseMetadata
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** Collection of aggregated adjustments. */
	adjustments?: Array<LightspeedRetailGetsalebyidSaleResponseAdjustment> | null;
	/** Attributes for this sale. */
	attributes?: Array<string> | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** The ID of the customer associated with this sale. */
	customer_id?: string | null;
	/** Sale timestamp in UTC. */
	date?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Collection of eCom custom charges associated with the sale. */
	ecom_custom_charges?: Array<LightspeedRetailGetsalebyidEcomCustomCharge> | null;
	/** External applications associated with the sale. */
	external_applications?: Array<LightspeedRetailGetsalebyidSaleExternalApplication> | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Invoice number which if provided, should use the prefix and suffix defined for the register. */
	invoice_number?: string | null;
	/** Collection of line items. */
	line_items?: Array<LightspeedRetailGetsalebyidSaleResponseLineItem> | null;
	/** Sale Note. */
	note?: string | null;
	/** Collection of payments. */
	payments?: Array<LightspeedRetailGetsalebyidSaleResponsePayment> | null;
	/** The receipt number for the sale. */
	receipt_number?: string | null;
	return?:
		| (
				| LightspeedRetailGetsalebyidSaleReturn
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** Short, unique code used for loyalty tracking purposes. */
	short_code?: string | null;
	source?:
		| (
				| LightspeedRetailGetsalebyidSaleResponseSource
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** State of the sale. */
	state?: string | null;
	/** Collection of taxes. */
	taxes?: Array<LightspeedRetailGetsalebyidSaleResponseTax> | null;
	totals?: LightspeedRetailGetsalebyidSaleTotals | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
};

export type LightspeedRetailGetsalebyidSaleAuthor = {
	/** The ID of the user (cashier) who created the sale. */
	id?: string | null;
	/** The username of the user who created the sale. */
	name?: string | null;
};

export type LightspeedRetailGetsalebyidSaleExternalApplication = {
	/** ID of the external application. */
	application_id?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** ID from the external application. */
	external_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Version of the external application record. */
	version?: number | null;
};

export type LightspeedRetailGetsalebyidSaleResponse = {
	data?: LightspeedRetailGetsalebyidSale | null;
};

/** Sale-level adjustment totals compounded by adjustment type. E-commerce custom charge adjustments are returned separately in `ecom_custom_charges`. */
export type LightspeedRetailGetsalebyidSaleResponseAdjustment = {
	/** The adjustment type, such as `NON_CASH_FEE` or `SURCHARGE`. */
	adjustment_type?: string | null;
	/** Display name from the first adjustment in the compounded adjustment group. */
	name?: string | null;
	/** Tax component totals for this adjustment group. */
	tax_components?: Array<LightspeedRetailGetsalebyidLineItemTaxComponentResponse> | null;
	/** Sum of fixed, non-each adjustment values for this credit or debit adjustment group. */
	total?: number | null;
};

export type LightspeedRetailGetsalebyidSaleResponseLineItem = {
	_metadata?:
		| (
				| LightspeedRetailGetsalebyidLineItemResponseMetadata
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** Additional line item attributes. */
	attributes?: Array<LightspeedRetailGetsalebyidLineItemAttribute> | null;
	/** Product customizations for this line item. */
	customizations?: Array<LightspeedRetailGetsalebyidLineItemCustomization> | null;
	/** Gift card number if this line item is a gift card. */
	gift_card_number?: string | null;
	/** The ID of this line item. */
	id?: string | null;
	/** Line item note. */
	note?: string | null;
	pricing?: LightspeedRetailGetsalebyidLineItemResponsePricing | null;
	product?: LightspeedRetailGetsalebyidLineItemProductDetails | null;
	/** Promotions applied to this line item. */
	promotions?: Array<LightspeedRetailGetsalebyidLineItemPromotion> | null;
	/** Quantity of products for the line item. */
	quantity?: number | null;
	return?:
		| (
				| LightspeedRetailGetsalebyidLineItemReturn
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** The ID of the salesperson associated with this line item. Salesperson IDs can be retrieved from the /api/{version}/users endpoint. Only needed when this line item is not sold by current login user. */
	salesperson_id?: string | null;
	source?: LightspeedRetailGetsalebyidLineItemResponseSource | null;
	/** If defined as `CONFIRMED` for pending sales, the line item will be added as **read-only**. */
	status?: string | null;
	/** Collection of surcharges associated with the line item. */
	surcharges?: Array<LightspeedRetailGetsalebyidLineItemSurcharge> | null;
	tax?: LightspeedRetailGetsalebyidLineItemResponseTax | null;
};

export type LightspeedRetailGetsalebyidSaleResponseMetadata = {
	/** The sequence ID of the register open at the time the sale was completed. */
	complete_open_sequence_id?: string | null;
	/** Whether the sale has unsynced on-account payments. */
	has_unsynced_on_account_payments?: boolean | null;
	/** Market ID. */
	market_id?: string | null;
	/** Whether revenue has been recognised. */
	revenue_recognised?: boolean | null;
	/** Whether revenue recognition feature is enabled. */
	revenue_recognition_feature?: boolean | null;
	/** Monotonically increasing version number of the sale. */
	version?: number | null;
	/** Xero invoice reference ID. Only editable for `ONACCOUNT` sales. */
	xero_reference?: string | null;
};

export type LightspeedRetailGetsalebyidSaleResponsePayment = {
	_metadata?: LightspeedRetailGetsalebyidPaymentResponseMetadata | null;
	/** Payment amount. */
	amount?: number | null;
	/** The ID of the billing address associated with this payment. */
	billing_address_id?: string | null;
	/** Payment date in UTC. */
	date?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** External applications associated with the payment. */
	external_applications?: Array<LightspeedRetailGetsalebyidPaymentExternalApplication> | null;
	/** External attributes for the payment. */
	external_attributes?: Array<LightspeedRetailGetsalebyidPaymentExternalAttribute> | null;
	/** Auto-generated payment ID. */
	id?: string | null;
	/** Payment integration details. */
	integrations?: Array<LightspeedRetailGetsalebyidPaymentIntegration> | null;
	source?: LightspeedRetailGetsalebyidPaymentResponseSource | null;
	surcharge?: LightspeedRetailGetsalebyidPaymentSurcharge | null;
	type?: LightspeedRetailGetsalebyidPaymentTypeDetails | null;
};

export type LightspeedRetailGetsalebyidSaleResponseSource = {
	author?: LightspeedRetailGetsalebyidSaleAuthor | null;
	/** The ID of the sale on the client side or another system where the sale was originally created. */
	id?: string | null;
	/** The ID of the outlet where the sale was created. */
	outlet_id?: string | null;
	/** The ID of the register where the sale was created. */
	register_id?: string | null;
	/** This is the identifier of the 3rd party system that the `source_id` is associated with. 'Xero' or 'Magento' would be examples. */
	type?: string | null;
};

export type LightspeedRetailGetsalebyidSaleResponseTax = {
	/** Auto-generated object ID. */
	id?: string | null;
	/** The name of the tax. */
	name?: string | null;
	/** The rate of the tax. `0.1 = 10%`. */
	rate?: number | null;
	/** The total tax value for this tax. */
	tax?: number | null;
};

export type LightspeedRetailGetsalebyidSaleReturn = {
	/** Indicates whether this sale is a return. */
	is_return?: boolean | null;
	/** Reference ID to a different sale if this sale was created as a return. */
	original_sale_id?: string | null;
	/** IDs of return sales created from this sale. */
	return_sale_ids?: Array<string> | null;
} | null;

export type LightspeedRetailGetsalebyidSaleTotals = {
	/** Total loyalty value for this sale. */
	loyalty?: number | null;
	/** Total price for this sale, tax exclusive. */
	price?: number | null;
	/** Total price for this sale, tax inclusive. */
	price_incl_tax?: number | null;
	/** Total surcharge value for this sale. */
	surcharge?: number | null;
	/** Total tax value for this sale. */
	tax?: number | null;
};

export type LightspeedRetailGetsalestotalsforuserbyidUserSaleTotalCollection = {
	/** The cost total of sales for the user. */
	cost?: number | null;
	/** From timestamp in UTC. */
	date_from?: string | null;
	/** To timestamp in UTC. */
	date_to?: string | null;
	/** The discounts total of sales for the user. */
	discounts?: number | null;
	/** The label for what the total represents. */
	label?: string | null;
	/** The loyalty total of sales for the user. */
	loyalty?: number | null;
	/** The revenue total of sales for the user. */
	revenue?: number | null;
	/** The total number of sales for the user. */
	sale_count?: number | null;
	/** The tax total of sales for the user. */
	tax?: number | null;
	/** The total sales for the user. */
	total?: number | null;
};

export type LightspeedRetailGetsalestotalsforuserbyidUserSaleTotalResponse = {
	data?: Array<LightspeedRetailGetsalestotalsforuserbyidUserSaleTotalCollection> | null;
};

export type LightspeedRetailGetserviceDailyAgenda = {
	date?: string | null;
	minutes_scheduled?: number | null;
} | null;

export type LightspeedRetailGetserviceDetailedService = {
	/** An array of service notes, or null if no notes exist. */
	notes?: Array<LightspeedRetailGetserviceServiceNote> | null;
	service?: LightspeedRetailGetserviceServiceOrder | null;
	serviceItems?: LightspeedRetailGetserviceServiceItems | null;
};

export type LightspeedRetailGetserviceItemDetails = {
	description?: string | null;
	initial_condition?: string | null;
	item_id?: string | null;
	item_name?: string | null;
	serial_number?: string | null;
};

export type LightspeedRetailGetserviceLineItemTaxComponent = {
	/** Tax rate ID. */
	rate_id?: string | null;
	/** Tax total. */
	total_tax?: number | null;
};

/** Basic description for a Promotion. */
export type LightspeedRetailGetservicePromotionDescription = {
	/** A short description for the promotion. */
	description?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The name of the promotion. */
	name?: string | null;
};

export type LightspeedRetailGetserviceRole = {
	/** Auto-generated object ID. */
	id?: string | null;
	/** The Role name. */
	name?: string | null;
	/** A system role id of the Role. Will be either '100', '200', or '300'. */
	system_role_id?: string | null;
};

export type LightspeedRetailGetserviceServiceItems = {
	item_details?: LightspeedRetailGetserviceItemDetails | null;
	location?: string | null;
};

export type LightspeedRetailGetserviceServiceNote = {
	body?: string | null;
	createdAt?: string | null;
	id?: string | null;
	/** Whether the note should be printed in the service receipt or not */
	is_visible_to_customer?: boolean | null;
	/** Deprecated: Use top-level location field on ServiceOrder instead. Location where the service will be performed */
	location?: string | null;
	serviceId?: string | null;
	serviceStatus?: number | null;
	user?: LightspeedRetailGetserviceUser | null;
	userId?: string | null;
};

export type LightspeedRetailGetserviceServiceOrder = {
	agenda?: LightspeedRetailGetserviceDailyAgenda | null;
	assigned_user_id?: string | null;
	created_at?: string | null;
	id?: string | null;
	/** Collection of line items associated with this service order. */
	line_items?: Array<{
		/** Type of fulfillment for this line item. */
		fulfillment_type?: string | null;
		/** Gift card information if applicable. */
		gift_card?: Record<string, LightspeedRetailJsonValue> | null;
		/** The ID of this line item. */
		id?: string | null;
		/** Indicates if this line item can be picked from a picklist. */
		is_picklist_pickable?: boolean | null;
		/** Line item note. */
		note?: string | null;
		/** Indicates whether the price was set manually. */
		price_set?: boolean | null;
		/** The ID of the product associated with this line item. */
		product_id?: string | null;
		/** Array of promotions applied to this line item. */
		promotions?: Array<LightspeedRetailGetservicePromotionDescription> | null;
		/** Quantity of products for the line item. */
		quantity?: string | null;
		/** The register ID associated with this line item. */
		register_id?: string | null;
		/** The register sequence ID for this line item. */
		register_sequence_id?: string | null;
		/** The ID of the salesperson associated with this line item. */
		sales_person_id?: string | null;
		/** Order of the line item in the service order. */
		sequence?: number | null;
		/** The SKU of the product. */
		sku?: string | null;
		/** State of the line item. */
		state?: string | null;
		/** Collection of tax components associated with the line item. */
		tax_components?: Array<LightspeedRetailGetserviceLineItemTaxComponent> | null;
		/** Unit discount value for the line item. */
		unit_discount?: string | null;
		/** Unit loyalty value for the line item. */
		unit_loyalty?: string | null;
		/** Unit price of the line item. */
		unit_price?: string | null;
	}> | null;
	location?: string | null;
	retailer_id?: string | null;
	sale_id?: string | null;
	status?: string | null;
	status_details?: LightspeedRetailGetserviceServiceStatusDetails | null;
	/** Financial totals for the service order. */
	totals?: {
		/** Indicates if the sale level discount is a percentage. */
		is_sale_level_discount_percentage?: boolean | null;
		/** Total discount value applied at the sale level. */
		sale_level_discount_value?: string | null;
		/** Subtotal amount before taxes and discounts. */
		sub_total?: string | null;
		/** Final total amount including all taxes and discounts. */
		total_amount?: string | null;
		/** Total promotion value applied. */
		total_promotion?: string | null;
		/** Total tax amount. */
		total_tax?: string | null;
	} | null;
	updated_at?: string | null;
	updated_by?: string | null;
} | null;

/** Details of a custom service status assigned to a service order. */
export type LightspeedRetailGetserviceServiceStatusDetails = {
	/** The date and time the status was created. */
	created_at?: string | null;
	/** Human-readable name of the status. */
	display_name?: string | null;
	/** The order in which this status appears in the UI. Null if not set. */
	display_order?: number | null;
	/** The unique ID of the status. */
	id?: string | null;
	/** The retailer this status belongs to. */
	retailer_id?: string | null;
	/** The underlying key mapping this status to a system status (e.g. NEW, IN_PROGRESS). */
	status_key?: string | null;
	/** Whether this is a system-managed default status. */
	system_default?: boolean | null;
	/** The date and time the status was last updated. */
	updated_at?: string | null;
} | null;

export type LightspeedRetailGetserviceUser = {
	/** User's account type. */
	account_type?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Full user's name to be used for display in the UI. */
	display_name?: string | null;
	/** User's email address. */
	email?: string | null;
	/** The timestamp of users email verification. */
	email_verified_at?: string | null;
	/** Indicates whether the user is enabled. */
	enabled?: boolean | null;
	/** The user's enabled MFA factor, or null if MFA is not enabled. */
	enabled_mfa?: {
		/** Timestamp when the MFA factor was created. */
		created_at?: string | null;
		/** Auto-generated MFA factor ID. */
		id?: string | null;
		/** The MFA factor type (e.g. "otp"). */
		type?: string | null;
	} | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** URL of the default-sized user's avatar. */
	image_source?: string | null;
	images?: LightspeedRetailGetserviceUserImages | null;
	/** Indicated whether this user is the primary user for the account. */
	is_primary_user?: boolean | null;
	/** The permissions assigned to the user. */
	permissions?: Array<string> | null;
	/** Indicates whether the user is required to change their password. */
	require_password_change?: boolean | null;
	/** **deprecated** Use the `restricted_outlet_ids` instead. */
	restricted_outlet_id?: string | null;
	/** A list of outlet IDs the user is associated with */
	restricted_outlet_ids?: Array<string> | null;
	/** The roles assigned to the user. */
	roles?: Array<LightspeedRetailGetserviceRole> | null;
	/** The rules assigned to the user. */
	rules?: Record<string, LightspeedRetailJsonValue> | null;
	/** The timestamp of the user's last activity in the system. */
	seen_at?: string | null;
	/** The switch id for the user. */
	switch_id?: string | null;
	/** Daily sales target for the user. */
	target_daily?: number | null;
	/** Monthly sales target for the user. */
	target_monthly?: number | null;
	/** Weekly sales target for the user. */
	target_weekly?: number | null;
	/** The time until the user is deleted. */
	time_until_deletion?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** User's username used for login. */
	username?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

/** On object containing URLs for different sizes of the user’s avatar. */
export type LightspeedRetailGetserviceUserImages = {
	original?: string | null;
	sl?: string | null;
	sm?: string | null;
	ss?: string | null;
	st?: string | null;
	standard?: string | null;
	thumb?: string | null;
} | null;

/** Details of a custom service status assigned to a service order. */
export type LightspeedRetailGetservicestatusServiceStatusDetails = {
	/** The date and time the status was created. */
	created_at?: string | null;
	/** Human-readable name of the status. */
	display_name?: string | null;
	/** The order in which this status appears in the UI. Null if not set. */
	display_order?: number | null;
	/** The unique ID of the status. */
	id?: string | null;
	/** The retailer this status belongs to. */
	retailer_id?: string | null;
	/** The underlying key mapping this status to a system status (e.g. NEW, IN_PROGRESS). */
	status_key?: string | null;
	/** Whether this is a system-managed default status. */
	system_default?: boolean | null;
	/** The date and time the status was last updated. */
	updated_at?: string | null;
} | null;

/** An object representing a single request and response made to a channel. */
export type LightspeedRetailGetsinglerequestRequestLog = {
	/** f an error occurred with the request, such as an inability to resolve a hostname, connect or TLS errors, this will be recorded here. Only errors with the ability to make the request are logged here, rather than errors when interpreting a response. */
	error?: string | null;
	/** An identifier used to group together requests that occurred together as part of the same job or Lightspeed Retail (X-Series) API request. */
	grouping_id?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** An RFC3339 representation of the time at which the request was logged. */
	occurred_at?: string | null;
	/** A dump of the full request information in HTTP format, including headers and any request body. */
	request?: string | null;
	/** The HTTP method used to make the request. */
	request_method?: string | null;
	/** A dump of the full response information in HTTP format, including headers and any response body. */
	response?: string | null;
	/** The HTTP status code received in the response. */
	status_code?: number | null;
};

/** A single request log record wrapped in the top-level data object. */
export type LightspeedRetailGetsinglerequestRequestSingleResponse = {
	data?: LightspeedRetailGetsinglerequestRequestLog | null;
};

export type LightspeedRetailGetsupplierbyidBaseSupplier = {
	/** Contact information for the supplier. */
	contact?: {
		/** The name of the supplier company. This field is defaulted to the supplier name if not provided. */
		company_name?: string | null;
		/** The contact email of the supplier. */
		email?: string | null;
		/** Fax number of the supplier. */
		fax?: string | null;
		/** The firstname of the contact person. */
		first_name?: string | null;
		/** The last name of the contact person. */
		last_name?: string | null;
		/** Mobile contact number of the supplier. */
		mobile?: string | null;
		/** Physical contact number of the supplier. */
		phone?: string | null;
		/** Line 1 address of the supplier's physical address. */
		physical_address1?: string | null;
		/** Line 2 address of the supplier's physical address. */
		physical_address2?: string | null;
		/** City of the supplier's physical address. */
		physical_city?: string | null;
		/** ID of the country of the supplier's physical address. */
		physical_country_id?: string | null;
		/** Postcode of the supplier's physical address. */
		physical_postcode?: string | null;
		/** State of the supplier's physical address. */
		physical_state?: string | null;
		/** Suburb of the supplier's physical address. */
		physical_suburb?: string | null;
		/** Line 1 address of the supplier's postal address. */
		postal_address1?: string | null;
		/** Line 2 address of the supplier's postal address. */
		postal_address2?: string | null;
		/** City of the supplier's postal address. */
		postal_city?: string | null;
		/** ID of the country of the supplier's postal address. */
		postal_country_id?: string | null;
		/** Postcode of the supplier's postal address. */
		postal_postcode?: string | null;
		/** State of the supplier's postal address. */
		postal_state?: string | null;
		/** Suburb of the supplier's postal address. */
		postal_suburb?: string | null;
		/** Twitter handle of the supplier contact. */
		twitter?: string | null;
		/** The website address of the supplier */
		website?: string | null;
	} | null;
	/** This is used for record-keeping purposes and it does not have any effect on your products. */
	default_markup?: number | null;
	/** The Supplier description. */
	description?: string | null;
	/** The Supplier name. */
	name?: string | null;
};

export type LightspeedRetailGetsupplierbyidSupplier =
	LightspeedRetailGetsupplierbyidBaseSupplier & {
		deleted_at?: string | null;
		id?: string | null;
		/** Origin of the supplier record (e.g. USER, SHOPIFY). */
		source?: string | null;
		/** Auto-incrementing object version number. */
		version?: number | null;
	};

export type LightspeedRetailGetsupplierbyidSupplierResponse = {
	data?: LightspeedRetailGetsupplierbyidSupplier | null;
};

export type LightspeedRetailGettagbyidTag = {
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The Tag name. */
	name?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGettagbyidTagResponse = {
	data?: LightspeedRetailGettagbyidTag | null;
};

/** Rule that applies to a rate. E.g.: Tax rate that applies for clothing and footwear costing $90 or more. */
export type LightspeedRetailGettaxbyidRateRule = {
	/** Label assigned to a product which indicates the tax obligation. */
	tax_code?: string | null;
	/** Type of rule to apply. */
	type?: string | null;
	/** An optional value that can be used for the rule. */
	value?: number | null;
};

export type LightspeedRetailGettaxbyidTax = {
	/** The deletion timestamp. */
	deleted_at?: string | null;
	/** The name of the tax used for display. */
	display_name?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Indicates whether the tax is used as the default one. */
	is_default?: boolean | null;
	/** The name of the tax. */
	name?: string | null;
	rates?: Array<LightspeedRetailGettaxbyidTaxRate> | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGettaxbyidTaxRate = {
	/** The name of the tax rate used for display. */
	display_name?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The name of the tax rate. */
	name?: string | null;
	/** Tax rate value. `0.1 = 10%`. */
	rate?: number | null;
	/** Rules that apply to the rate for tax exclusive outlets. */
	rules?: Array<LightspeedRetailGettaxbyidRateRule> | null;
};

/** A response for a single tax GET request. */
export type LightspeedRetailGettaxbyidTaxResponse = {
	data?: LightspeedRetailGettaxbyidTax | null;
};

export type LightspeedRetailGetuserRole = {
	/** Auto-generated object ID. */
	id?: string | null;
	/** The Role name. */
	name?: string | null;
	/** A system role id of the Role. Will be either '100', '200', or '300'. */
	system_role_id?: string | null;
};

export type LightspeedRetailGetuserUser = {
	/** User's account type. */
	account_type?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Full user's name to be used for display in the UI. */
	display_name?: string | null;
	/** User's email address. */
	email?: string | null;
	/** The timestamp of users email verification. */
	email_verified_at?: string | null;
	/** Indicates whether the user is enabled. */
	enabled?: boolean | null;
	/** The user's enabled MFA factor, or null if MFA is not enabled. */
	enabled_mfa?: {
		/** Timestamp when the MFA factor was created. */
		created_at?: string | null;
		/** Auto-generated MFA factor ID. */
		id?: string | null;
		/** The MFA factor type (e.g. "otp"). */
		type?: string | null;
	} | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** URL of the default-sized user's avatar. */
	image_source?: string | null;
	images?: LightspeedRetailGetuserUserImages | null;
	/** Indicated whether this user is the primary user for the account. */
	is_primary_user?: boolean | null;
	/** The permissions assigned to the user. */
	permissions?: Array<string> | null;
	/** Indicates whether the user is required to change their password. */
	require_password_change?: boolean | null;
	/** **deprecated** Use the `restricted_outlet_ids` instead. */
	restricted_outlet_id?: string | null;
	/** A list of outlet IDs the user is associated with */
	restricted_outlet_ids?: Array<string> | null;
	/** The roles assigned to the user. */
	roles?: Array<LightspeedRetailGetuserRole> | null;
	/** The rules assigned to the user. */
	rules?: Record<string, LightspeedRetailJsonValue> | null;
	/** The timestamp of the user's last activity in the system. */
	seen_at?: string | null;
	/** The switch id for the user. */
	switch_id?: string | null;
	/** Daily sales target for the user. */
	target_daily?: number | null;
	/** Monthly sales target for the user. */
	target_monthly?: number | null;
	/** Weekly sales target for the user. */
	target_weekly?: number | null;
	/** The time until the user is deleted. */
	time_until_deletion?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** User's username used for login. */
	username?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

/** On object containing URLs for different sizes of the user’s avatar. */
export type LightspeedRetailGetuserUserImages = {
	original?: string | null;
	sl?: string | null;
	sm?: string | null;
	ss?: string | null;
	st?: string | null;
	standard?: string | null;
	thumb?: string | null;
} | null;

/** A response for a single user GET request. */
export type LightspeedRetailGetuserUserResponse = {
	data?: LightspeedRetailGetuserUser | null;
};

export type LightspeedRetailGetuserbyidRole = {
	/** Auto-generated object ID. */
	id?: string | null;
	/** The Role name. */
	name?: string | null;
	/** A system role id of the Role. Will be either '100', '200', or '300'. */
	system_role_id?: string | null;
};

export type LightspeedRetailGetuserbyidUser = {
	/** User's account type. */
	account_type?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Full user's name to be used for display in the UI. */
	display_name?: string | null;
	/** User's email address. */
	email?: string | null;
	/** The timestamp of users email verification. */
	email_verified_at?: string | null;
	/** Indicates whether the user is enabled. */
	enabled?: boolean | null;
	/** The user's enabled MFA factor, or null if MFA is not enabled. */
	enabled_mfa?: {
		/** Timestamp when the MFA factor was created. */
		created_at?: string | null;
		/** Auto-generated MFA factor ID. */
		id?: string | null;
		/** The MFA factor type (e.g. "otp"). */
		type?: string | null;
	} | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** URL of the default-sized user's avatar. */
	image_source?: string | null;
	images?: LightspeedRetailGetuserbyidUserImages | null;
	/** Indicated whether this user is the primary user for the account. */
	is_primary_user?: boolean | null;
	/** The permissions assigned to the user. */
	permissions?: Array<string> | null;
	/** Indicates whether the user is required to change their password. */
	require_password_change?: boolean | null;
	/** **deprecated** Use the `restricted_outlet_ids` instead. */
	restricted_outlet_id?: string | null;
	/** A list of outlet IDs the user is associated with */
	restricted_outlet_ids?: Array<string> | null;
	/** The roles assigned to the user. */
	roles?: Array<LightspeedRetailGetuserbyidRole> | null;
	/** The rules assigned to the user. */
	rules?: Record<string, LightspeedRetailJsonValue> | null;
	/** The timestamp of the user's last activity in the system. */
	seen_at?: string | null;
	/** The switch id for the user. */
	switch_id?: string | null;
	/** Daily sales target for the user. */
	target_daily?: number | null;
	/** Monthly sales target for the user. */
	target_monthly?: number | null;
	/** Weekly sales target for the user. */
	target_weekly?: number | null;
	/** The time until the user is deleted. */
	time_until_deletion?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** User's username used for login. */
	username?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

/** On object containing URLs for different sizes of the user’s avatar. */
export type LightspeedRetailGetuserbyidUserImages = {
	original?: string | null;
	sl?: string | null;
	sm?: string | null;
	ss?: string | null;
	st?: string | null;
	standard?: string | null;
	thumb?: string | null;
} | null;

/** A response for a single user GET request. */
export type LightspeedRetailGetuserbyidUserResponse = {
	data?: LightspeedRetailGetuserbyidUser | null;
};

export type LightspeedRetailGetusersbyidRole = {
	/** Auto-generated object ID. */
	id?: string | null;
	/** The Role name. */
	name?: string | null;
	/** A system role id of the Role. Will be either '100', '200', or '300'. */
	system_role_id?: string | null;
};

export type LightspeedRetailGetusersbyidUser = {
	/** User's account type. */
	account_type?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Full user's name to be used for display in the UI. */
	display_name?: string | null;
	/** User's email address. */
	email?: string | null;
	/** The timestamp of users email verification. */
	email_verified_at?: string | null;
	/** Indicates whether the user is enabled. */
	enabled?: boolean | null;
	/** The user's enabled MFA factor, or null if MFA is not enabled. */
	enabled_mfa?: {
		/** Timestamp when the MFA factor was created. */
		created_at?: string | null;
		/** Auto-generated MFA factor ID. */
		id?: string | null;
		/** The MFA factor type (e.g. "otp"). */
		type?: string | null;
	} | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** URL of the default-sized user's avatar. */
	image_source?: string | null;
	images?: LightspeedRetailGetusersbyidUserImages | null;
	/** Indicated whether this user is the primary user for the account. */
	is_primary_user?: boolean | null;
	/** The permissions assigned to the user. */
	permissions?: Array<string> | null;
	/** Indicates whether the user is required to change their password. */
	require_password_change?: boolean | null;
	/** **deprecated** Use the `restricted_outlet_ids` instead. */
	restricted_outlet_id?: string | null;
	/** A list of outlet IDs the user is associated with */
	restricted_outlet_ids?: Array<string> | null;
	/** The roles assigned to the user. */
	roles?: Array<LightspeedRetailGetusersbyidRole> | null;
	/** The rules assigned to the user. */
	rules?: Record<string, LightspeedRetailJsonValue> | null;
	/** The timestamp of the user's last activity in the system. */
	seen_at?: string | null;
	/** The switch id for the user. */
	switch_id?: string | null;
	/** Daily sales target for the user. */
	target_daily?: number | null;
	/** Monthly sales target for the user. */
	target_monthly?: number | null;
	/** Weekly sales target for the user. */
	target_weekly?: number | null;
	/** The time until the user is deleted. */
	time_until_deletion?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** User's username used for login. */
	username?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailGetusersbyidUserCollection = {
	/** An array of users. */
	data?: Array<LightspeedRetailGetusersbyidUser> | null;
	version?: LightspeedRetailGetusersbyidVersion | null;
};

/** On object containing URLs for different sizes of the user’s avatar. */
export type LightspeedRetailGetusersbyidUserImages = {
	original?: string | null;
	sl?: string | null;
	sm?: string | null;
	ss?: string | null;
	st?: string | null;
	standard?: string | null;
	thumb?: string | null;
} | null;

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailGetusersbyidVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

export type LightspeedRetailGetvariantattributesVariantAttributeResponse = {
	/** Timestamp in UTC. */
	deleted_at?: string | null;
	id?: string | null;
	name?: string | null;
};

export type LightspeedRetailInitreturnsaleCustomizationFile = {
	/** The name of the file. */
	filename?: string | null;
	/** The ID of the file. */
	id?: string | null;
	/** Storage provider of the file. */
	provider?: string | null;
	/** Size of the file in bytes. */
	size?: number | null;
};

export type LightspeedRetailInitreturnsaleEcomCustomCharge = {
	/** Display name of eCom custom charge. */
	name?: string | null;
	/** Unique identifier of eCom custom charge type. */
	source_id?: string | null;
	/** Collection of tax components associated with specific eCom custom charge. */
	tax_components?: Array<LightspeedRetailInitreturnsaleEcomCustomChargeTaxComponent> | null;
	/** Tax exclusive amount for specific eCom custom charge. */
	total?: number | null;
	/** Tax inclusive amount for specific eCom custom charge. */
	total_incl?: number | null;
	/** Total tax for specific eCom custom charge. */
	total_tax?: number | null;
};

export type LightspeedRetailInitreturnsaleEcomCustomChargeTaxComponent = {
	/** Tax rate ID. */
	rate_id?: string | null;
	/** Tax total. */
	total_tax?: string | null;
};

export type LightspeedRetailInitreturnsaleIntegrationSource = {
	/** Integration source ID. */
	id?: string | null;
	/** Integration source type. */
	type?: string | null;
};

export type LightspeedRetailInitreturnsaleLineItemAttribute = {
	/** Attribute name. (`line_note` for a line item note.) */
	name?: string | null;
	/** Attribute value. (For `line_note`, the string value of the line_item note.) */
	value?: string | null;
};

export type LightspeedRetailInitreturnsaleLineItemCustomization = {
	/** The field type of the customization. */
	field_type?: string | null;
	/** Files attached to this customization. */
	files?: Array<LightspeedRetailInitreturnsaleCustomizationFile> | null;
	/** The ID of the customization. */
	id?: string | null;
	/** The name of the customization. */
	name?: string | null;
	/** The value of the customization. */
	value?: string | null;
};

export type LightspeedRetailInitreturnsaleLineItemProductDetails = {
	/** The handle of the product associated with this line item. */
	handle?: string | null;
	/** The ID of the product associated with this line item. */
	id?: string | null;
	/** The name of the product associated with this line item. */
	name?: string | null;
	/** The SKU of the product associated with this line item. */
	sku?: string | null;
};

export type LightspeedRetailInitreturnsaleLineItemPromotion = {
	/** Promotion discount amount. */
	amount?: number | null;
	/** Promotion ID. */
	id?: string | null;
	/** Promotion name. */
	name?: string | null;
	/** Promo code used. */
	promo_code?: string | null;
	/** Promo code ID. */
	promo_code_id?: string | null;
};

export type LightspeedRetailInitreturnsaleLineItemResponseMetadata = {
	/** Indicates whether the price was overridden, preventing recalculation of the total price based on the price from the database. */
	is_price_override?: boolean | null;
	/** Indicates whether the retail price is tax inclusive. */
	is_retail_price_tax_inclusive?: boolean | null;
	/** Order of the line item in the sale. */
	sequence?: number | null;
	/** Tax components for this line item. */
	tax_components?: Array<LightspeedRetailInitreturnsaleLineItemTaxComponentResponse> | null;
};

export type LightspeedRetailInitreturnsaleLineItemResponsePricing = {
	/** Unit cost for the line item. */
	cost?: number | null;
	/** Total cost for the line item (`cost` × `quantity`). */
	cost_total?: number | null;
	/** Discount value of the line item. */
	discount?: number | null;
	/** Total discount for the line item (`discount` × `quantity`). */
	discount_total?: number | null;
	/** The value that should be added to associated customer's loyalty balance. */
	loyalty_amount?: number | null;
	/** Total loyalty value for the line item (`loyalty_amount` × `quantity`). */
	loyalty_amount_total?: number | null;
	/** Unit price of the line item. */
	price?: number | null;
	/** Total price for the line item. */
	total?: number | null;
};

export type LightspeedRetailInitreturnsaleLineItemResponseSource = {
	/** The ID of the register which was used to add this line item to the sale. */
	register_id?: string | null;
};

export type LightspeedRetailInitreturnsaleLineItemResponseTax = {
	/** The unit tax value associated with this line item. */
	amount?: number | null;
	/** The ID of the tax associated with this line item. */
	id?: string | null;
	/** The name of the tax associated with this line item. */
	name?: string | null;
	/** The rate of the tax associated with this line item. */
	rate?: number | null;
	/** Total tax value. */
	total?: number | null;
};

export type LightspeedRetailInitreturnsaleLineItemReturn = {
	/** Indicates whether this line item is a return. */
	is_return?: boolean | null;
	/** Return reason. */
	reason?: string | null;
};

export type LightspeedRetailInitreturnsaleLineItemSurcharge = {
	/** Collection of tax components associated with the surcharge. */
	tax_components?: Array<LightspeedRetailInitreturnsaleLineItemTaxComponentResponse> | null;
	/** Tax exclusive surcharge amount for a specific payment. */
	value?: number | null;
};

export type LightspeedRetailInitreturnsaleLineItemTaxComponentResponse = {
	/** Tax rate ID. */
	rate_id?: string | null;
	/** Tax total. */
	total_tax?: number | null;
};

export type LightspeedRetailInitreturnsalePaymentExternalApplication = {
	/** ID of the external application. */
	application_id?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** ID from the external application. */
	external_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
};

/** External attributes for the payment. Additional dynamic keys may be present. */
export type LightspeedRetailInitreturnsalePaymentExternalAttribute = {
	/** Last 4 digits of the card. */
	card_last_four_digits?: string | null;
	/** Source of the external attribute. */
	source?: string | null;
	/** Transaction ID from the external system. */
	transaction_id?: string | null;
};

export type LightspeedRetailInitreturnsalePaymentIntegration = {
	/** Last 4 digits of the card. */
	card_last4?: string | null;
	/** Whether the payment is authorized. */
	is_authorized?: boolean | null;
	/** Receipt number from the payment integration. */
	receipt_number?: string | null;
	source?: LightspeedRetailInitreturnsaleIntegrationSource | null;
	/** Transaction ID from the payment integration. */
	transaction_id?: string | null;
};

export type LightspeedRetailInitreturnsalePaymentResponseMetadata = {
	/** Register open sequence ID. */
	register_open_sequence_id?: string | null;
};

export type LightspeedRetailInitreturnsalePaymentResponseSource = {
	/** Integrator-derived payment source ID. Non-null when the integrator provides a transaction ID. */
	id?: string | null;
	/** A valid outlet ID. */
	outlet_id?: string | null;
	/** The ID of the register used to add this payment to the sale. */
	register_id?: string | null;
};

export type LightspeedRetailInitreturnsalePaymentSurcharge = {
	/** Surcharge amount. */
	amount?: number | null;
	/** Specifies the rule of the surcharge to be applied. */
	rule?: string | null;
};

export type LightspeedRetailInitreturnsalePaymentTypeDetails = {
	/** Payment type id to be used for the payment. */
	config_id?: string | null;
	/** **internal** Global payment type ID. Irrelevant for external use. */
	id?: string | null;
	/** The label of the payment type. */
	label?: string | null;
	/** The name of the payment type. */
	name?: string | null;
};

/** Sale object */
export type LightspeedRetailInitreturnsaleSale = {
	_metadata?:
		| (
				| LightspeedRetailInitreturnsaleSaleResponseMetadata
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** Collection of aggregated adjustments. */
	adjustments?: Array<LightspeedRetailInitreturnsaleSaleResponseAdjustment> | null;
	/** Attributes for this sale. */
	attributes?: Array<string> | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** The ID of the customer associated with this sale. */
	customer_id?: string | null;
	/** Sale timestamp in UTC. */
	date?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Collection of eCom custom charges associated with the sale. */
	ecom_custom_charges?: Array<LightspeedRetailInitreturnsaleEcomCustomCharge> | null;
	/** External applications associated with the sale. */
	external_applications?: Array<LightspeedRetailInitreturnsaleSaleExternalApplication> | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Invoice number which if provided, should use the prefix and suffix defined for the register. */
	invoice_number?: string | null;
	/** Collection of line items. */
	line_items?: Array<LightspeedRetailInitreturnsaleSaleResponseLineItem> | null;
	/** Sale Note. */
	note?: string | null;
	/** Collection of payments. */
	payments?: Array<LightspeedRetailInitreturnsaleSaleResponsePayment> | null;
	/** The receipt number for the sale. */
	receipt_number?: string | null;
	return?:
		| (
				| LightspeedRetailInitreturnsaleSaleReturn
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** Short, unique code used for loyalty tracking purposes. */
	short_code?: string | null;
	source?:
		| (
				| LightspeedRetailInitreturnsaleSaleResponseSource
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** State of the sale. */
	state?: string | null;
	/** Collection of taxes. */
	taxes?: Array<LightspeedRetailInitreturnsaleSaleResponseTax> | null;
	totals?: LightspeedRetailInitreturnsaleSaleTotals | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
};

export type LightspeedRetailInitreturnsaleSaleAuthor = {
	/** The ID of the user (cashier) who created the sale. */
	id?: string | null;
	/** The username of the user who created the sale. */
	name?: string | null;
};

export type LightspeedRetailInitreturnsaleSaleExternalApplication = {
	/** ID of the external application. */
	application_id?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** ID from the external application. */
	external_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Version of the external application record. */
	version?: number | null;
};

export type LightspeedRetailInitreturnsaleSaleResponse = {
	data?: LightspeedRetailInitreturnsaleSale | null;
};

/** Sale-level adjustment totals compounded by adjustment type. E-commerce custom charge adjustments are returned separately in `ecom_custom_charges`. */
export type LightspeedRetailInitreturnsaleSaleResponseAdjustment = {
	/** The adjustment type, such as `NON_CASH_FEE` or `SURCHARGE`. */
	adjustment_type?: string | null;
	/** Display name from the first adjustment in the compounded adjustment group. */
	name?: string | null;
	/** Tax component totals for this adjustment group. */
	tax_components?: Array<LightspeedRetailInitreturnsaleLineItemTaxComponentResponse> | null;
	/** Sum of fixed, non-each adjustment values for this credit or debit adjustment group. */
	total?: number | null;
};

export type LightspeedRetailInitreturnsaleSaleResponseLineItem = {
	_metadata?:
		| (
				| LightspeedRetailInitreturnsaleLineItemResponseMetadata
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** Additional line item attributes. */
	attributes?: Array<LightspeedRetailInitreturnsaleLineItemAttribute> | null;
	/** Product customizations for this line item. */
	customizations?: Array<LightspeedRetailInitreturnsaleLineItemCustomization> | null;
	/** Gift card number if this line item is a gift card. */
	gift_card_number?: string | null;
	/** The ID of this line item. */
	id?: string | null;
	/** Line item note. */
	note?: string | null;
	pricing?: LightspeedRetailInitreturnsaleLineItemResponsePricing | null;
	product?: LightspeedRetailInitreturnsaleLineItemProductDetails | null;
	/** Promotions applied to this line item. */
	promotions?: Array<LightspeedRetailInitreturnsaleLineItemPromotion> | null;
	/** Quantity of products for the line item. */
	quantity?: number | null;
	return?:
		| (
				| LightspeedRetailInitreturnsaleLineItemReturn
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** The ID of the salesperson associated with this line item. Salesperson IDs can be retrieved from the /api/{version}/users endpoint. Only needed when this line item is not sold by current login user. */
	salesperson_id?: string | null;
	source?: LightspeedRetailInitreturnsaleLineItemResponseSource | null;
	/** If defined as `CONFIRMED` for pending sales, the line item will be added as **read-only**. */
	status?: string | null;
	/** Collection of surcharges associated with the line item. */
	surcharges?: Array<LightspeedRetailInitreturnsaleLineItemSurcharge> | null;
	tax?: LightspeedRetailInitreturnsaleLineItemResponseTax | null;
};

export type LightspeedRetailInitreturnsaleSaleResponseMetadata = {
	/** The sequence ID of the register open at the time the sale was completed. */
	complete_open_sequence_id?: string | null;
	/** Whether the sale has unsynced on-account payments. */
	has_unsynced_on_account_payments?: boolean | null;
	/** Market ID. */
	market_id?: string | null;
	/** Whether revenue has been recognised. */
	revenue_recognised?: boolean | null;
	/** Whether revenue recognition feature is enabled. */
	revenue_recognition_feature?: boolean | null;
	/** Monotonically increasing version number of the sale. */
	version?: number | null;
	/** Xero invoice reference ID. Only editable for `ONACCOUNT` sales. */
	xero_reference?: string | null;
};

export type LightspeedRetailInitreturnsaleSaleResponsePayment = {
	_metadata?: LightspeedRetailInitreturnsalePaymentResponseMetadata | null;
	/** Payment amount. */
	amount?: number | null;
	/** The ID of the billing address associated with this payment. */
	billing_address_id?: string | null;
	/** Payment date in UTC. */
	date?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** External applications associated with the payment. */
	external_applications?: Array<LightspeedRetailInitreturnsalePaymentExternalApplication> | null;
	/** External attributes for the payment. */
	external_attributes?: Array<LightspeedRetailInitreturnsalePaymentExternalAttribute> | null;
	/** Auto-generated payment ID. */
	id?: string | null;
	/** Payment integration details. */
	integrations?: Array<LightspeedRetailInitreturnsalePaymentIntegration> | null;
	source?: LightspeedRetailInitreturnsalePaymentResponseSource | null;
	surcharge?: LightspeedRetailInitreturnsalePaymentSurcharge | null;
	type?: LightspeedRetailInitreturnsalePaymentTypeDetails | null;
};

export type LightspeedRetailInitreturnsaleSaleResponseSource = {
	author?: LightspeedRetailInitreturnsaleSaleAuthor | null;
	/** The ID of the sale on the client side or another system where the sale was originally created. */
	id?: string | null;
	/** The ID of the outlet where the sale was created. */
	outlet_id?: string | null;
	/** The ID of the register where the sale was created. */
	register_id?: string | null;
	/** This is the identifier of the 3rd party system that the `source_id` is associated with. 'Xero' or 'Magento' would be examples. */
	type?: string | null;
};

export type LightspeedRetailInitreturnsaleSaleResponseTax = {
	/** Auto-generated object ID. */
	id?: string | null;
	/** The name of the tax. */
	name?: string | null;
	/** The rate of the tax. `0.1 = 10%`. */
	rate?: number | null;
	/** The total tax value for this tax. */
	tax?: number | null;
};

export type LightspeedRetailInitreturnsaleSaleReturn = {
	/** Indicates whether this sale is a return. */
	is_return?: boolean | null;
	/** Reference ID to a different sale if this sale was created as a return. */
	original_sale_id?: string | null;
	/** IDs of return sales created from this sale. */
	return_sale_ids?: Array<string> | null;
} | null;

export type LightspeedRetailInitreturnsaleSaleTotals = {
	/** Total loyalty value for this sale. */
	loyalty?: number | null;
	/** Total price for this sale, tax exclusive. */
	price?: number | null;
	/** Total price for this sale, tax inclusive. */
	price_incl_tax?: number | null;
	/** Total surcharge value for this sale. */
	surcharge?: number | null;
	/** Total tax value for this sale. */
	tax?: number | null;
};

export type LightspeedRetailListbrandsBrand = {
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** The brand description. */
	description?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The brand name. */
	name?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListbrandsBrandCollection = {
	/** An array of Brand objects wrapped in top level `data` object. */
	data?: Array<LightspeedRetailListbrandsBrand> | null;
	version?: LightspeedRetailListbrandsVersion | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListbrandsVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

export type LightspeedRetailListbuttonlayoutsButtonLayout = {
	deletedAt?: string | null;
	/** Autogenerated object identifier. */
	id?: string | null;
	/** The name of the button layout. */
	name?: string | null;
	/** The nodes that make up the button layout. */
	nodes?: Array<LightspeedRetailListbuttonlayoutsButtonLayoutNode> | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListbuttonlayoutsButtonLayoutCollection = {
	data?: Array<LightspeedRetailListbuttonlayoutsButtonLayout> | null;
	pagination?: LightspeedRetailListbuttonlayoutsPaginationMetadata | null;
	version?: LightspeedRetailListbuttonlayoutsVersion | null;
};

export type LightspeedRetailListbuttonlayoutsButtonLayoutNode = {
	/** The attributes associated with this node. */
	attributes?: Array<LightspeedRetailListbuttonlayoutsButtonLayoutNodeAttribute> | null;
	/** Autogenerated object identifier. */
	id?: string | null;
	/** The ID of the parent node, if applicable. */
	parentNodeId?: string | null;
	/** The position of the node within its parent. */
	position?: number | null;
	/** The product ID associated with this node, if applicable. */
	productId?: string | null;
};

export type LightspeedRetailListbuttonlayoutsButtonLayoutNodeAttribute = {
	/** The attribute key. */
	key?: string | null;
	/** The attribute value. */
	value?: string | null;
};

export type LightspeedRetailListbuttonlayoutsPaginationMetadata = {
	page?: number | null;
	pageSize?: number | null;
	results?: number | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListbuttonlayoutsVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

/** An object representing a single channel. */
export type LightspeedRetailListchannelsChannel = {
	/** The channel integration type. Currently supported values are bigcommerce, ecwid, shopify, and woocommerce. */
	channel_type?: string | null;
	/** An RFC3339 representation of the time at which the channel was created. */
	created_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** IDs of the outlets that count towards inventory. */
	inventory_outlet_ids?: Array<string> | null;
	/** The payment type id that sale payments will be associated to. */
	payment_type_id?: string | null;
	/** An RFC3339 representation of the time at which products were last imported. */
	products_last_imported_at?: string | null;
	/** The register id that sales will be associated to. */
	register_id?: string | null;
	/** An RFC3339 representation of the time at which sales were last imported. */
	sales_last_imported_at?: string | null;
	/** The store identifier. */
	store_url?: string | null;
};

/** A collection of channel records wrapped in a top-level data object. */
export type LightspeedRetailListchannelsChannelCollectionResponse = {
	data?: Array<LightspeedRetailListchannelsChannel> | null;
};

export type LightspeedRetailListconsignmenttotalsConsignmentTotalsResponse = {
	data?: Array<{
		total_received_cost?: string | null;
		total_received_count?: string | null;
		total_sent_cost?: string | null;
		total_sent_count?: string | null;
	}> | null;
};

export type LightspeedRetailListcustomeraddressesCustomerAddress = {
	/** Primary address line (street address, P.O. box, etc.). */
	address_line_1?: string | null;
	/** Secondary address line (apartment, suite, unit, building, floor, etc.). */
	address_line_2?: string | null;
	/** City or town name. */
	city?: string | null;
	/** ISO 3166-1 alpha-2 country code (e.g., US, NZ, AU). */
	country_code?: string | null;
	/** Full country name derived from the country code. */
	country_name?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** The unique identifier of the customer this address belongs to. */
	customer_id?: string | null;
	/** Auto-generated address ID. */
	id?: number | null;
	/** Postal code or ZIP code. */
	postcode?: string | null;
	/** State, province, or region name. */
	state?: string | null;
	/** State or province code. Required for US and CA. */
	state_code?: string | null;
	/** Suburb or district. */
	suburb?: string | null;
	/** The type of address. */
	type?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
};

export type LightspeedRetailListcustomeraddressesCustomerAddressCollection = {
	/** An array of customer address objects. */
	data?: Array<LightspeedRetailListcustomeraddressesCustomerAddress> | null;
};

export type LightspeedRetailListcustomercontactchannelsContactChannel = {
	/** The identifier of the contact channel. */
	id?: string | null;
	/** Whether this is the default channel for its `type`. */
	is_default?: boolean | null;
	/** Optional free-text note. Omitted when not set. */
	note?: string | null;
	/** Position of the channel in ordered listings. */
	sort_order?: number | null;
	type?: LightspeedRetailListcustomercontactchannelsContactChannelType | null;
	/** The contact value, such as an email address, phone number or profile URL. For social network types the value is normalized before it is stored, so it can differ from the submitted one. */
	value?: string | null;
};

export type LightspeedRetailListcustomercontactchannelsContactChannelCollection =
	{
		data?: Array<LightspeedRetailListcustomercontactchannelsContactChannel> | null;
	};

/** The kind of contact channel. */
export type LightspeedRetailListcustomercontactchannelsContactChannelType =
	string;

export type LightspeedRetailListcustomergroupsCustomerGroup = {
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** The customer group identifier. */
	group_id?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The customer group name. */
	name?: string | null;
	/** The retailer identifier */
	retailer_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListcustomergroupsCustomerGroupCollection = {
	/** An array of customer group objects wrapped in top level `data` object. */
	data?: Array<LightspeedRetailListcustomergroupsCustomerGroup> | null;
	version?: LightspeedRetailListcustomergroupsVersion | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListcustomergroupsVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

export type LightspeedRetailListcustomersCustomer = {
	/** Customer's unpaid balance. */
	balance?: number | null;
	/** Company name. */
	company_name?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Custom field 1. Can be used to store random data. */
	custom_field_1?: string | null;
	/** Custom field 2. */
	custom_field_2?: string | null;
	/** Custom field 3. */
	custom_field_3?: string | null;
	/** Custom field 4. */
	custom_field_4?: string | null;
	/** Customer code used for claiming loyalty. */
	customer_code?: string | null;
	/** Customer group ID. */
	customer_group_id?: string | null;
	/** Birthday. */
	date_of_birth?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicates whether the customer opted out of email communications. */
	do_not_email?: boolean | null;
	/** Customer's email address. */
	email?: string | null;
	enable_loyalty?: boolean | null;
	/** Indicates whether the customer opted in to SMS communications. */
	enable_promotional_sms?: boolean | null;
	/** Fax no. */
	fax?: string | null;
	/** Customer's first name. */
	first_name?: string | null;
	/** Customer's gender. Can be `M`, `F` or null. */
	gender?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Customer 's last name. */
	last_name?: string | null;
	/** Customer's loyalty balance. */
	loyalty_balance?: number | null;
	/** Mobile phone no. */
	mobile?: string | null;
	/** Customers full name. **deprecated** */
	name?: string | null;
	/** Customer note. */
	note?: string | null;
	/** Customer's OnAccount Limit. */
	on_account_limit?: number | null;
	/** Phone no. */
	phone?: string | null;
	/** Physical address, line 1. */
	physical_address_1?: string | null;
	/** Physical address, line 2. */
	physical_address_2?: string | null;
	/** Physical address, city. */
	physical_city?: string | null;
	/** Physical address, country code. */
	physical_country_id?: string | null;
	/** Physical address, post code. */
	physical_postcode?: string | null;
	/** Physical address, state. */
	physical_state?: string | null;
	/** Physical address, suburb. */
	physical_suburb?: string | null;
	/** Postal address, line 1. */
	postal_address_1?: string | null;
	/** Postal address, line 2. */
	postal_address_2?: string | null;
	/** Postal address, city. */
	postal_city?: string | null;
	/** Postal address, country code. */
	postal_country_id?: string | null;
	/** Postal address, post code. */
	postal_postcode?: string | null;
	/** Postal address, state. */
	postal_state?: string | null;
	/** Postal address, suburb. */
	postal_suburb?: string | null;
	/** Customer's tax ID. */
	tax_id?: string | null;
	/** Twitter handle. */
	twitter?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
	/** Website URL. */
	website?: string | null;
	/** Customer's spending this year. */
	year_to_date?: number | null;
};

export type LightspeedRetailListcustomersCustomerCollection = {
	/** An array of Customer objects. */
	data?: Array<LightspeedRetailListcustomersCustomer> | null;
	version?: LightspeedRetailListcustomersVersion | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListcustomersVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

export type LightspeedRetailListcustomertaxesCustomerTax = {
	/** The ID of the customer assigned to this tax. */
	customer_id?: string | null;
	/** The time at which the assignment was deleted, if it has been deleted. */
	deleted_at?: string | null;
	/** The ID of the assigned tax, or `null` when the assignment has been deleted. */
	tax_id?: string | null;
	/** An optional note associated with the tax assignment. */
	tax_note?: string | null;
	/** Auto-incrementing version number for the assignment. */
	version?: number | null;
};

export type LightspeedRetailListcustomertaxesCustomerTaxCollection = {
	/** Customer tax assignments. */
	data?: Array<LightspeedRetailListcustomertaxesCustomerTax> | null;
	version?: LightspeedRetailListcustomertaxesVersion | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListcustomertaxesVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

/** A custom inventory adjustment reason that retailers can use when creating stock adjustments. */
export type LightspeedRetailListcustominventoryadjustmentreasonsCustomInventoryAdjustmentReason =
	{
		/** The creation timestamp in RFC 3339 format. */
		created_at?: string | null;
		/** Whether the reason can be selected when creating stock adjustments. */
		enabled?: boolean | null;
		/** Auto-generated object ID. */
		id?: string | null;
		/** `true` when the reason was created via the API; `false` when created via the X-Series UI. */
		is_from_external_source?: boolean | null;
		/** Display name of the reason. Unique within the retailer. Max 30 characters. */
		name?: string | null;
		/** Whether the reason can be used for positive (stock-in) or negative (stock-out) adjustments. */
		type?: string | null;
		/** The last update timestamp in RFC 3339 format. */
		updated_at?: string | null;
		/** Auto-incrementing object version number. */
		version?: number | null;
	};

/** A paginated list of custom inventory adjustment reasons. */
export type LightspeedRetailListcustominventoryadjustmentreasonsCustomInventoryAdjustmentReasonCollection =
	{
		/** An array of custom inventory adjustment reasons. */
		data?: Array<LightspeedRetailListcustominventoryadjustmentreasonsCustomInventoryAdjustmentReason> | null;
		version?: LightspeedRetailListcustominventoryadjustmentreasonsVersion | null;
	};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListcustominventoryadjustmentreasonsVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

/** A gift card with monetary values represented as strings for precision. */
export type LightspeedRetailListgiftcardsGiftCard = {
	/** The balance of the gift card, represented as a string for precision. */
	balance?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** The expiry timestamp in UTC. */
	expires_at?: string | null;
	/** An array of Gift Card Transactions. */
	gift_card_transactions?: Array<LightspeedRetailListgiftcardsGiftCardTransaction> | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The gift card number. */
	number?: string | null;
	/** The ID of the sale associated with the gift card creation, if it was created through a register sale. Null if the gift card was created directly via the API. */
	sale_id?: string | null;
	/** The source system where the gift card was created (e.g. x-series, e-series). */
	sale_source?: string | null;
	/** The gift card status. */
	status?: string | null;
	/** The amount redeemed with this gift card, represented as a string for precision. */
	total_redeemed?: string | null;
	/** The amount loaded onto this gift card during activation or reloading, represented as a string for precision. */
	total_sold?: string | null;
};

/** A paginated list of gift cards. */
export type LightspeedRetailListgiftcardsGiftCardCollection = {
	/** An array of Gift Cards. */
	data?: Array<LightspeedRetailListgiftcardsGiftCard> | null;
};

/** A gift card transaction with the amount represented as a string for precision. */
export type LightspeedRetailListgiftcardsGiftCardTransaction = {
	/** The transaction amount, represented as a string for precision. */
	amount?: string | null;
	/** The client id is a unique transaction identifier. The client must provide this and is normally the transaction id from the client system. */
	client_id?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The source of the transaction. */
	source?: string | null;
	/** The source id is a unique identifier for the transaction in the source system. */
	source_id?: string | null;
	/** The type of transaction. */
	type?: string | null;
	/** The user id associated with the transaction. */
	user_id?: string | null;
};

export type LightspeedRetailListinventorylevelsInventoryLevel = {
	/** Average unit cost of stock available to sell. 🔒 Field access: `products:read:costs` scope */
	average_cost?: number | null;
	/** Brand UUID, or an empty string for products without a brand. */
	brand_id?: string | null;
	/** Total inventory available to sell. */
	current_inventory_level?: number | null;
	location_id?: string | null;
	name?: string | null;
	product_id?: string | null;
	/** Product type UUID, or an empty string for products without a product type. */
	product_type_id?: string | null;
	/** Quantity of stock to procure in order to satisfy current fulfilments and service orders. */
	quantity_to_procure?: number | null;
	/** The quantity of stock to reorder. For `FIXED`, this is the static amount configured when the reorder method was set up. For `MIN_MAX`, this is dynamically computed as `reorder_target` minus `current_inventory_level` (or zero if current stock already meets or exceeds the target). Omitted if no… */
	reorder_amount?: number | null;
	/** The reorder strategy in use. `FIXED` uses a static reorder amount each time the threshold is reached. `MIN_MAX` dynamically computes the reorder amount to bring stock up to the configured maximum. Omitted if no reorder method is configured. */
	reorder_method?: string | null;
	/** The target inventory level for replenishment. For `FIXED`, this equals `reorder_threshold` + `reorder_amount`. For `MIN_MAX`, this is the maximum inventory level to restock to. Omitted if no reorder method is configured. */
	reorder_target?: number | null;
	/** The inventory level at which reordering is triggered. For `FIXED`, this is the reorder point below which a reorder is suggested. For `MIN_MAX`, this is the minimum inventory level. Omitted if no reorder method is configured. */
	reorder_threshold?: number | null;
	/** The root product ID of the product's variant family. */
	root_product_id?: string | null;
	/** Supplier UUID, or an empty string for products without a supplier. */
	supplier_id?: string | null;
	/** Total cost of stock available to sell. Same scope as `average_cost`. */
	total_cost?: number | null;
};

export type LightspeedRetailListinventoryrecordsInventory = {
	/** Average unit cost. Null when costs are hidden or unavailable. 🔒 Field access: `products:read:costs` scope */
	average_cost?: number | null;
	/** Current inventory level. */
	current_inventory_level?: number | null;
	/** The deletion timestamp in UTC, or null if not deleted. */
	deleted_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The ID of the outlet associated with this inventory record. */
	outlet_id?: string | null;
	/** The ID of the product associated with this inventory record. */
	product_id?: string | null;
	/** Quantity of stock to procure in order to satisfy current fulfilments and service orders. */
	quantity_to_procure?: number | null;
	/** The quantity to order to reach the desired stock level. For the `FIXED` method, this is a static amount that was set when the reorder method was configured. For `MIN_MAX`, this is dynamically computed as the difference between reorder_target and current_inventory_level, or zero if current stock… */
	reorder_amount?: number | null;
	/** The reorder strategy in use. Either `FIXED` or `MIN_MAX`. Null if no reorder method is configured. */
	reorder_method?: string | null;
	/** The inventory level at which a product should be automatically included in stock orders. */
	reorder_point?: number | null;
	/** The desired stock level to restore to when reordering. For reorder_method `MIN_MAX`, this is the target the reorder amount is computed against. For `FIXED`, this equals reorder_point + reorder_amount. Null if no reorder method is configured. */
	reorder_target?: number | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListoutletproducttaxesOutletTax = {
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** The ID of the outlet this record is associated with. */
	outlet_id?: string | null;
	/** The ID of the product this record is associated with. */
	product_id?: string | null;
	/** The ID of the tax this record is associated with. */
	tax_id?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListoutletproducttaxesOutletTaxCollection = {
	/** An array of outlet-product-tax records. */
	data?: Array<LightspeedRetailListoutletproducttaxesOutletTax> | null;
	version?: LightspeedRetailListoutletproducttaxesVersion | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListoutletproducttaxesVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

export type LightspeedRetailListoutletsAttribute = {
	/** The key for the attribute. */
	key?: string | null;
	/** The value for the attribute. */
	value?: string | null;
};

export type LightspeedRetailListoutletsOutlet = {
	/** The outlet attributes such as `low_stock_warning`, `disable_fbt_sell_screen`, `order_reference`, `order_reference_prefix`, `return_reference`, `return_reference_prefix`. An attribute is only returned once a value has been saved for the outlet. `disable_fbt_sell_screen` reflects the "Suggest… */
	attributes?: Array<LightspeedRetailListoutletsAttribute> | null;
	/** Currency name. */
	currency?: string | null;
	/** Currency symbol. */
	currency_symbol?: string | null;
	/** Default tax id used for sales in this outlet. **deprecated** */
	default_tax_id?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicates whether prices in this outlet should be displayed as tax-inclusive. */
	display_prices?: string | null;
	/** Specified email for the outlet. */
	email?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Geographical latitude of the outlet. */
	latitude?: string | null;
	/** Geographical longitude of the outlet. */
	longitude?: string | null;
	/** The outlet name. */
	name?: string | null;
	/** Contact phone number for the outlet. */
	phone?: string | null;
	/** Physical address, line 1. */
	physical_address_1?: string | null;
	/** Physical address, line 2. */
	physical_address_2?: string | null;
	/** Physical address, city. */
	physical_city?: string | null;
	/** Physical address, country code. */
	physical_country_id?: string | null;
	/** Physical address, post code. */
	physical_postcode?: string | null;
	/** Physical address, state. */
	physical_state?: string | null;
	/** Physical address, suburb. */
	physical_suburb?: string | null;
	/** Outlet timezone. **read only** */
	time_zone?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListoutletsOutletCollection = {
	/** An array of Outlet objects wrapped in top level `data` object. */
	data?: Array<LightspeedRetailListoutletsOutlet> | null;
	version?: LightspeedRetailListoutletsVersion | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListoutletsVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

/** The global (platform-level) payment type definition associated with a retailer payment type. */
export type LightspeedRetailListpaymenttypesGlobalPaymentType = {
	/** URL of the payment type badge image. */
	badge?: string | null;
	/** The category of the payment type. */
	category?: string | null;
	/** URL for configuring this payment type. */
	configuration_url?: string | null;
	/** A description of the payment type. */
	description?: string | null;
	/** The display header for the payment type. */
	header?: string | null;
	/** The global payment type ID. */
	id?: number | null;
	/** Indicates if this is an internal payment type. */
	internal?: boolean | null;
	/** URL of the payment type logo. */
	logo?: string | null;
	/** The name of the global payment type. */
	name?: string | null;
	/** Indicates if this payment type is available online only. */
	online_only?: boolean | null;
	/** The platforms on which this payment type is supported. */
	platforms?: Array<string> | null;
	/** Indicates if the payment type was referred but is inactive. */
	referred_inactive?: boolean | null;
	/** Indicates if a banner should be shown for this payment type. */
	show_banner?: boolean | null;
	/** The subcategory of the payment type. */
	subcategory?: string | null;
	/** Additional display text shown below the payment type name. */
	subtext?: string | null;
};

export type LightspeedRetailListpaymenttypesPaymentType = {
	/** Payment type configuration. Shape varies by payment type. */
	config?: Record<string, LightspeedRetailJsonValue> | null;
	/** The creation timestamp. */
	created_at?: string | null;
	/** The deletion timestamp. */
	deleted_at?: string | null;
	/** Indicates if the payment type is disabled. */
	disabled?: boolean | null;
	/** Indicates if the payment type is a gateway type. */
	gateway?: boolean | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Indicates if the payment type is for internal use only. */
	internal?: boolean | null;
	/** Indicates if the payment type can be edited. Omitted when not applicable. */
	is_editable?: boolean | null;
	/** The name of the payment type. */
	name?: string | null;
	/** Indicates if the name was customised by the retailer. */
	name_changed_by_user?: boolean | null;
	/** The list of outlet IDs this payment type is associated with. */
	outlet_ids?: Array<string> | null;
	payment_type?: LightspeedRetailListpaymenttypesGlobalPaymentType | null;
	/** The ID of the global payment type. It shouldn't be used to identify the payment type - there may be multiple payment types with the same `type_id`. */
	type_id?: number | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListpaymenttypesPaymentTypeCollection = {
	/** An array of payment types. */
	data?: Array<LightspeedRetailListpaymenttypesPaymentType> | null;
	version?: LightspeedRetailListpaymenttypesVersion | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListpaymenttypesVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

export type LightspeedRetailListpricebookproductsPriceBookProduct = {
	/** The adjustment amount */
	adjustment?: number | null;
	/** The adjustment type */
	adjustment_type?: string | null;
	/** Creation timestamp. */
	created_at?: string | null;
	/** The default display price */
	default_display_price?: number | null;
	/** Deletion timestamp. */
	deleted_at?: string | null;
	/** The discount amount */
	discount?: number | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Price Book defined loyalty value. */
	loyalty_value?: number | null;
	/** The maximum number of items for which this price will be used. */
	max_units?: number | null;
	/** The minimum number of items for which this price will be used. */
	min_units?: number | null;
	/** The Retail price of the product. */
	price?: number | null;
	/** The ID of the Price Book this product belongs to. */
	price_book_id?: string | null;
	/** The ID of the associated product. */
	product_id?: string | null;
	/** The retail tax */
	retail_tax?: number | null;
	/** The format for the rounding */
	rounding?: string | null;
	/** The id for the tax rate */
	tax_id?: string | null;
	/** Last update timestamp. */
	updated_at?: string | null;
	version?: number | null;
};

export type LightspeedRetailListpricebookproductsPriceBookProductCollection = {
	/** An array of Price Book objects wrapped in a top level `data` object. */
	data?: Array<LightspeedRetailListpricebookproductsPriceBookProduct> | null;
	version?: {
		max?: number | null;
		min?: number | null;
	} | null;
};

export type LightspeedRetailListpricebooksv3Attribute = {
	/** The key for the attribute. */
	key?: string | null;
	/** The value for the attribute. */
	value?: string | null;
};

export type LightspeedRetailListpricebooksv3CustomerGroup = {
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** The customer group identifier. */
	group_id?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The customer group name. */
	name?: string | null;
	/** The retailer identifier */
	retailer_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListpricebooksv3Outlet = {
	/** The outlet attributes such as `low_stock_warning`, `disable_fbt_sell_screen`, `order_reference`, `order_reference_prefix`, `return_reference`, `return_reference_prefix`. An attribute is only returned once a value has been saved for the outlet. `disable_fbt_sell_screen` reflects the "Suggest… */
	attributes?: Array<LightspeedRetailListpricebooksv3Attribute> | null;
	/** Currency name. */
	currency?: string | null;
	/** Currency symbol. */
	currency_symbol?: string | null;
	/** Default tax id used for sales in this outlet. **deprecated** */
	default_tax_id?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicates whether prices in this outlet should be displayed as tax-inclusive. */
	display_prices?: string | null;
	/** Specified email for the outlet. */
	email?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Geographical latitude of the outlet. */
	latitude?: string | null;
	/** Geographical longitude of the outlet. */
	longitude?: string | null;
	/** The outlet name. */
	name?: string | null;
	/** Contact phone number for the outlet. */
	phone?: string | null;
	/** Physical address, line 1. */
	physical_address_1?: string | null;
	/** Physical address, line 2. */
	physical_address_2?: string | null;
	/** Physical address, city. */
	physical_city?: string | null;
	/** Physical address, country code. */
	physical_country_id?: string | null;
	/** Physical address, post code. */
	physical_postcode?: string | null;
	/** Physical address, state. */
	physical_state?: string | null;
	/** Physical address, suburb. */
	physical_suburb?: string | null;
	/** Outlet timezone. **read only** */
	time_zone?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListpricebooksv3PriceBook = {
	/** Created timestamp in UTC. */
	created_at?: string | null;
	/** The IDs of the customer groups associated with this price book. */
	customer_group_ids?: Array<string> | null;
	customer_groups?: Array<LightspeedRetailListpricebooksv3CustomerGroup> | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Price Book name. */
	name?: string | null;
	online_channels?: Array<LightspeedRetailListpricebooksv3PriceBookOnlineChannel> | null;
	outlets?: Array<LightspeedRetailListpricebooksv3Outlet> | null;
	/** Associated promotion name when purpose is PROMOTION. */
	promotion_name?: string | null;
	/** Purpose of the price book. */
	purpose?: string | null;
	/** `"0"` - all platforms, `"1"` - in store, `"2"` - ecommerce. */
	restrict_to_platform_key?: string | null;
	/** One of `In Store`, `Ecommerce`, `All Platforms`. */
	restrict_to_platform_label?: string | null;
	/** Type of price book */
	type?: string | null;
	/** Updated timestamp in UTC. */
	updated_at?: string | null;
	/** The date when the Price Book becomes valid (active). */
	valid_from?: string | null;
	/** The date when the Price Book becomes invalid (inactive). */
	valid_to?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListpricebooksv3PriceBookCollection = {
	/** An array of Price Book objects wrapped in a top level `data` object. */
	data?: Array<LightspeedRetailListpricebooksv3PriceBook> | null;
	version?: {
		max?: number | null;
		min?: number | null;
	} | null;
};

/** Online sales channel associated with a price book. */
export type LightspeedRetailListpricebooksv3PriceBookOnlineChannel = {
	/** Channel type. */
	channel_type?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Channel name. */
	name?: string | null;
	/** Associated register ID. */
	register_id?: string | null;
	/** Associated retailer ID. */
	retailer_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListproductcategoriesProductCategory = {
	category_path?: Array<LightspeedRetailListproductcategoriesProductCategoryPath> | null;
	/** The category id */
	id?: string | null;
	/** True if the category does not have any more children (i.e. leaf). */
	leaf_category?: boolean | null;
	/** The name of the category */
	name?: string | null;
	/** The parent category id, or null if its root category. */
	parent_category_id?: string | null;
	/** The category id of the root of the category tree. If category is a root, this will be itself. */
	root_category_id?: string | null;
};

export type LightspeedRetailListproductcategoriesProductCategoryPath = {
	/** Object id of the Product Type in the path. */
	id?: string | null;
	/** The Product Type name. */
	name?: string | null;
};

export type LightspeedRetailListproductinventorylevelsInventoryLevel = {
	/** Average unit cost of stock available to sell. 🔒 Field access: `products:read:costs` scope */
	average_cost?: number | null;
	/** Brand UUID, or an empty string for products without a brand. */
	brand_id?: string | null;
	/** Total inventory available to sell. */
	current_inventory_level?: number | null;
	location_id?: string | null;
	name?: string | null;
	product_id?: string | null;
	/** Product type UUID, or an empty string for products without a product type. */
	product_type_id?: string | null;
	/** Quantity of stock to procure in order to satisfy current fulfilments and service orders. */
	quantity_to_procure?: number | null;
	/** The quantity of stock to reorder. For `FIXED`, this is the static amount configured when the reorder method was set up. For `MIN_MAX`, this is dynamically computed as `reorder_target` minus `current_inventory_level` (or zero if current stock already meets or exceeds the target). Omitted if no… */
	reorder_amount?: number | null;
	/** The reorder strategy in use. `FIXED` uses a static reorder amount each time the threshold is reached. `MIN_MAX` dynamically computes the reorder amount to bring stock up to the configured maximum. Omitted if no reorder method is configured. */
	reorder_method?: string | null;
	/** The target inventory level for replenishment. For `FIXED`, this equals `reorder_threshold` + `reorder_amount`. For `MIN_MAX`, this is the maximum inventory level to restock to. Omitted if no reorder method is configured. */
	reorder_target?: number | null;
	/** The inventory level at which reordering is triggered. For `FIXED`, this is the reorder point below which a reorder is suggested. For `MIN_MAX`, this is the minimum inventory level. Omitted if no reorder method is configured. */
	reorder_threshold?: number | null;
	/** The root product ID of the product's variant family. */
	root_product_id?: string | null;
	/** Supplier UUID, or an empty string for products without a supplier. */
	supplier_id?: string | null;
	/** Total cost of stock available to sell. Same scope as `average_cost`. */
	total_cost?: number | null;
};

export type LightspeedRetailListproductinventoryrecordsInventory = {
	/** Average unit cost. Null when costs are hidden or unavailable. 🔒 Field access: `products:read:costs` scope */
	average_cost?: number | null;
	/** Current inventory level. */
	current_inventory_level?: number | null;
	/** The deletion timestamp in UTC, or null if not deleted. */
	deleted_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The ID of the outlet associated with this inventory record. */
	outlet_id?: string | null;
	/** The ID of the product associated with this inventory record. */
	product_id?: string | null;
	/** Quantity of stock to procure in order to satisfy current fulfilments and service orders. */
	quantity_to_procure?: number | null;
	/** The quantity to order to reach the desired stock level. For the `FIXED` method, this is a static amount that was set when the reorder method was configured. For `MIN_MAX`, this is dynamically computed as the difference between reorder_target and current_inventory_level, or zero if current stock… */
	reorder_amount?: number | null;
	/** The reorder strategy in use. Either `FIXED` or `MIN_MAX`. Null if no reorder method is configured. */
	reorder_method?: string | null;
	/** The inventory level at which a product should be automatically included in stock orders. */
	reorder_point?: number | null;
	/** The desired stock level to restore to when reordering. For reorder_method `MIN_MAX`, this is the target the reorder amount is computed against. For `FIXED`, this equals reorder_point + reorder_amount. Null if no reorder method is configured. */
	reorder_target?: number | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListproductsCategory = {
	/** Array of categories representing the path from the root to this category */
	category_path?: Array<{
		/** ID of the category in the path */
		id?: string | null;
		/** Name of the category in the path */
		name?: string | null;
	}> | null;
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the category */
	id?: string | null;
	/** Whether this category is a leaf category (has no subcategories) */
	leaf_category?: boolean | null;
	/** Category name */
	name?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailListproductsCompositeComponent = {
	/** ID of the component product */
	product_id?: string | null;
	/** Quantity of the component */
	quantity?: number | null;
};

export type LightspeedRetailListproductsCustomization = {
	/** Type of the customization field */
	field_type?: string | null;
	/** ID of the customization field */
	id?: string | null;
	/** Name of the customization field */
	name?: string | null;
	/** Display order position */
	position?: number | null;
	/** Whether this customization field is required */
	required?: boolean | null;
};

export type LightspeedRetailListproductsProductAccountCode = {
	/** Account code for purchases */
	purchase?: string | null;
	/** Account code for sales */
	sale?: string | null;
};

export type LightspeedRetailListproductsProductActive = {
	/** Whether the product is active on Ecwid e-commerce */
	ecwid?: boolean | null;
	/** Whether the product is active in physical stores */
	in_store?: boolean | null;
};

export type LightspeedRetailListproductsProductCodeV2 = {
	/** The actual code value */
	code?: string | null;
	created_at?: string | null;
	/** Type of product code */
	type?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailListproductsProductCollectionResponse = {
	/** Array of product objects. */
	data?: Array<LightspeedRetailListproductsProductFamilyProduct> | null;
	includes?: LightspeedRetailListproductsProductIncludes | null;
	version?: LightspeedRetailListproductsProductFamilyVersion | null;
};

export type LightspeedRetailListproductsProductFamilyBrand = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** Brand description */
	description?: string | null;
	/** ID of the brand */
	id?: string | null;
	/** Brand name */
	name?: string | null;
	/** Brand source */
	source?: string | null;
	updated_at?: string | null;
};

/** Product family summary without nested products. Used in side-loaded includes. */
export type LightspeedRetailListproductsProductFamilyInclude = {
	/** ID of the brand */
	brand_id?: string | null;
	/** ID of the category */
	category_id?: string | null;
	/** Product classification type: - STANDARD: A product family with a single member that does not vary - VARIANT: A product family with one or more members that vary by some attributes - COMPOSITE: A standard product built from multiple other products */
	classification?: string | null;
	/** Composite bill of materials (for composite product families) */
	composite_components?: Array<LightspeedRetailListproductsCompositeComponent> | null;
	/** Timestamp when the product family was created */
	created_at?: string | null;
	/** IDs of customization fields for this product family */
	customization_ids?: Array<string> | null;
	/** Timestamp when the product family was deleted */
	deleted_at?: string | null;
	/** Description of the product family */
	description?: string | null;
	/** Number of products in this family */
	family_count?: number | null;
	/** Product family ID */
	id?: string | null;
	/** Images associated with the product family */
	images?: Array<LightspeedRetailListproductsProductImage> | null;
	/** Name of the product family */
	name?: string | null;
	/** IDs of tags associated with this product family */
	tag_ids?: Array<string> | null;
	/** Whether inventory tracking is enabled for this family */
	track_inventory?: boolean | null;
	/** Timestamp when the product family was last updated */
	updated_at?: string | null;
	/** Array of variant attribute IDs */
	variant_attribute_ids?: Array<string> | null;
};

export type LightspeedRetailListproductsProductFamilyProduct = {
	account_code?: LightspeedRetailListproductsProductAccountCode | null;
	active?: LightspeedRetailListproductsProductActive | null;
	/** Product codes (EAN, UPC, etc.) */
	codes?: Array<LightspeedRetailListproductsProductCodeV2> | null;
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the product family this product belongs to */
	family_id?: string | null;
	/** ID of the product */
	id?: string | null;
	/** Product-specific images */
	images?: Array<LightspeedRetailListproductsProductImage> | null;
	measurements?: LightspeedRetailListproductsProductMeasurements | null;
	/** Outlet-specific tax for this product */
	outlet_taxes?: Array<LightspeedRetailListproductsProductOutletTax> | null;
	/** Packaging information */
	packaging?: Array<LightspeedRetailListproductsProductPackaging> | null;
	prices?: LightspeedRetailListproductsProductPrices | null;
	/** Display order within the product family */
	sequence?: number | null;
	/** Stock Keeping Unit - unique product code */
	sku?: string | null;
	source?: LightspeedRetailListproductsProductSource | null;
	/** Supplier information for this product */
	suppliers?: Array<LightspeedRetailListproductsProductSupplierV2> | null;
	updated_at?: string | null;
	/** Variant attribute values (e.g., ["Small", "Red"]) */
	variant_attributes?: Array<string> | null;
	/** Display name for this specific product */
	variant_name?: string | null;
	/** Auto-incrementing object version number */
	version?: number | null;
};

export type LightspeedRetailListproductsProductFamilySupplier = {
	created_at?: string | null;
	/** Default markup for products from this supplier */
	default_markup?: number | null;
	deleted_at?: string | null;
	/** Supplier description */
	description?: string | null;
	/** ID of the supplier */
	id?: string | null;
	/** Supplier name */
	name?: string | null;
	/** Supplier source */
	source?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailListproductsProductFamilyTag = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the tag */
	id?: string | null;
	/** Tag name */
	name?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailListproductsProductFamilyVariantAttribute = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the variant attribute */
	id?: string | null;
	/** Name of the variant attribute (e.g., "Size", "Color") */
	name?: string | null;
	updated_at?: string | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListproductsProductFamilyVersion = {
	/** Highest version number of the payload. */
	max?: number | null;
	/** Lowest version number of the payload. */
	min?: number | null;
};

export type LightspeedRetailListproductsProductImage = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the image */
	id?: string | null;
	/** URLs for different image sizes */
	sizes?: {
		/** Original size image URL */
		original?: string | null;
		/** Raw image size image URL */
		raw?: string | null;
		/** Small Large size (150×150 pixels) image URL */
		sl?: string | null;
		/** Small size (100×100 pixels) image URL */
		sm?: string | null;
		/** Super Small size (50×50 pixels) image URL */
		ss?: string | null;
		/** Small Thumbnail size (40×40 pixels) image URL */
		st?: string | null;
		/** Standard size image URL */
		standard?: string | null;
		/** Thumbnail size image URL */
		thumb?: string | null;
	} | null;
	updated_at?: string | null;
	/** Primary URL for the image */
	url?: string | null;
};

/** Optional side-loaded related entities. */
export type LightspeedRetailListproductsProductIncludes = {
	/** Brands referenced by loaded families (requires includes[]=families). */
	brands?: Array<LightspeedRetailListproductsProductFamilyBrand> | null;
	/** Categories referenced by loaded families (requires includes[]=families). */
	categories?: Array<LightspeedRetailListproductsCategory> | null;
	/** Component products for composite product families (when includes[]=composite_components). */
	composite_components?: Array<LightspeedRetailListproductsProductFamilyProduct> | null;
	/** Customization fields referenced by loaded families (requires includes[]=families). */
	customizations?: Array<LightspeedRetailListproductsCustomization> | null;
	/** Product families for the returned products (when includes[]=families). */
	product_families?: Array<LightspeedRetailListproductsProductFamilyInclude> | null;
	/** Suppliers referenced by products within loaded families (requires includes[]=families). */
	suppliers?: Array<LightspeedRetailListproductsProductFamilySupplier> | null;
	/** Tags referenced by loaded families (requires includes[]=families). */
	tags?: Array<LightspeedRetailListproductsProductFamilyTag> | null;
	/** Variant attributes referenced by loaded families (requires includes[]=families). */
	variant_attributes?: Array<LightspeedRetailListproductsProductFamilyVariantAttribute> | null;
};

export type LightspeedRetailListproductsProductMeasurements = {
	/** Product height */
	dimensions_height?: number | null;
	/** Product length */
	dimensions_length?: number | null;
	/** Unit of dimension measurement */
	dimensions_unit?: string | null;
	/** Product width */
	dimensions_width?: number | null;
	/** Product weight */
	weight?: number | null;
	/** Unit of weight measurement */
	weight_unit?: string | null;
};

export type LightspeedRetailListproductsProductOutletTax = {
	created_at?: string | null;
	deleted_at?: string | null;
	/** Default tax ID of the outlet */
	outlet_default_tax_id?: string | null;
	/** ID of the outlet */
	outlet_id?: string | null;
	/** Tax ID for this product at this outlet */
	tax_id?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailListproductsProductPackaging = {
	/** Quantity of inner packs in outer pack */
	amount?: number | null;
	created_at?: string | null;
	deleted_at?: string | null;
	/** ID of the packaging relationship */
	id?: string | null;
	/** ID of the inner pack product */
	inner_pack_product_id?: string | null;
	/** ID of the outer pack product */
	outer_pack_product_id?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailListproductsProductPrices = {
	/** Loyalty amount, as a decimal string (e.g. "11.5") */
	loyalty_amount?: string | null;
	/** Price before tax, as a decimal string (e.g. "100") */
	price_excluding_tax?: string | null;
	/** Price including tax, as a decimal string (e.g. "126.5") */
	price_including_tax?: string | null;
	/** Tax amount, as a decimal string (e.g. "26.5") */
	tax?: string | null;
};

export type LightspeedRetailListproductsProductSource = {
	/** External reference ID */
	id?: string | null;
	/** Source system that created the product */
	source?: string | null;
	/** External reference variant ID */
	variant_id?: string | null;
};

export type LightspeedRetailListproductsProductSupplierV2 = {
	/** Supplier's product code */
	code?: string | null;
	/** ID for this product-supplier association */
	id?: string | null;
	/** Supplier's price for this product */
	price?: number | null;
	/** ID of the supplier entity */
	supplier_id?: string | null;
};

export type LightspeedRetailListproductsbyconsignmentidConsignmentProduct = {
	/** The cost of the item. */
	cost?: string | null;
	/** Expected item count. */
	count?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** The deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicated whether the item was included via a filter. Can be `null`. For full count (no filters) always `true`. */
	is_included?: boolean | null;
	/** The ID of the product. */
	product_id?: string | null;
	/** The SKU of the product. */
	product_sku?: string | null;
	/** Observed item count. */
	received?: string | null;
	/** The status of the item. One of: `PENDING`, `SUCCESS`. */
	status?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListproductsbyconsignmentidConsignmentProductCollection =
	{
		/** An array of consignment products. */
		data?: Array<LightspeedRetailListproductsbyconsignmentidConsignmentProduct> | null;
	};

/** Action triggered by a promotion. */
export type LightspeedRetailListpromotionsAction = {
	exclude?: Array<LightspeedRetailListpromotionsFilter> | null;
	include?: Array<LightspeedRetailListpromotionsFilter> | null;
	/** Maximum quantity, if required by the action type. */
	max_quantity?: number | null;
	/** Minimum quantity, if required by the action type. */
	min_quantity?: number | null;
	/** Quantity, if required by the action type. */
	quantity?: number | null;
	/** The type of action. */
	type?: string | null;
	/** Value associated with the action. */
	value?: number | null;
};

/** A condition to determine whether a promotion should apply to a sale. */
export type LightspeedRetailListpromotionsCondition = {
	exclude?: Array<LightspeedRetailListpromotionsFilter> | null;
	include?: Array<LightspeedRetailListpromotionsFilter> | null;
	/** Maximum quantity, if required by the condition type. */
	max_quantity?: number | null;
	/** Minimum price, if required by the condition type. */
	min_price?: number | null;
	/** Minimum quantity, if required by the condition type. */
	min_quantity?: number | null;
	/** Quantity, if required by the condition type. */
	quantity?: number | null;
	/** Condition type. */
	type?: string | null;
};

export type LightspeedRetailListpromotionsFilter = {
	/** name of the filter field */
	field?: string | null;
	/** value of the filter field */
	value?: string | null;
};

export type LightspeedRetailListpromotionsPromoCode = {
	/** Code for use in the promotion. */
	code?: string | null;
	/** Time the code was created. */
	created_at?: string | null;
	created_user?: LightspeedRetailListpromotionsPromoCodeUser | null;
	/** Created User ID. */
	created_user_id?: string | null;
	/** Name of the group. */
	group_name?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Redemption limit for this promotion. */
	limit?: number | null;
	/** Promotion ID. */
	promotion_id?: string | null;
	/** Number of times this code has been redeemed. */
	redeemed?: number | null;
};

export type LightspeedRetailListpromotionsPromoCodeUser = {
	/** Full user's name to be used for display in the UI. */
	display_name?: string | null;
	/** User's email address. */
	email?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** URL of the default-sized user's avatar. */
	image_source?: string | null;
	images?: LightspeedRetailListpromotionsUserImages | null;
	/** User's username used for login. */
	username?: string | null;
};

export type LightspeedRetailListpromotionsPromotionCollection = {
	data?: Array<LightspeedRetailListpromotionsPromotionResponse> | null;
};

export type LightspeedRetailListpromotionsPromotionPromoCodeSummary = {
	/** The redeemed amount */
	redeemed_amount?: number | null;
	/** The total for the promo code */
	total_promo_code?: number | null;
} | null;

/** A Promotion defines rules and actions for discounting products as part of a sales promotion. */
export type LightspeedRetailListpromotionsPromotionResponse = {
	action?: LightspeedRetailListpromotionsAction | null;
	/** A list of promo codes to associate with this promotion. */
	add_promo_code?: Array<LightspeedRetailListpromotionsPromoCode> | null;
	/** A list of channels for the promotion. Can be `Register`, `Ecommerce`. */
	channels?: Array<string> | null;
	/** Whether this promotion can be combined with an online coupon. */
	combinable_with_coupon?: boolean | null;
	condition?: LightspeedRetailListpromotionsCondition | null;
	/** A list of customer group IDs for the promotion. */
	customer_group_ids?: Array<string> | null;
	/** A short description for the promotion. */
	description?: string | null;
	/** The time the promotion ends, in UTC, e.g. `2006-01-02T15:04:05` (no timezone suffix). */
	end_time?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The loyalty multiplier for the promotion. */
	loyalty_multiplier?: number | null;
	/** The name of the promotion. */
	name?: string | null;
	/** A list of online channel IDs for the promotion. */
	online_channel_ids?: Array<string> | null;
	/** A list of outlet IDs for the promotion. */
	outlet_ids?: Array<string> | null;
	promo_code_summary?: LightspeedRetailListpromotionsPromotionPromoCodeSummary | null;
	recurring_promotion?: LightspeedRetailListpromotionsRecurringPromotion | null;
	/** Whether this promotion is shown as part of potential promotions. */
	show_potential?: boolean | null;
	/** The time the promotion begins, in UTC, e.g. `2006-01-02T15:04:05` (no timezone suffix). */
	start_time?: string | null;
	/** The status of the promotion. */
	status?: string | null;
	/** Whether or not this promotion uses promo codes. */
	use_promo_code?: boolean | null;
};

export type LightspeedRetailListpromotionsRecurringPromotion = {
	/** The time the recurring promotion ends. */
	end_time?: string | null;
	/** Recurring Promotion ID. */
	id?: string | null;
	/** The occurrence type of the recurring promotion. */
	occurrence_type?: string | null;
	/** A list of the promotion occurrences. */
	recurring_promotion_occurrences?: Array<LightspeedRetailListpromotionsRecurringPromotionOccurrence> | null;
	/** The time the recurring promotion begins. */
	start_time?: string | null;
} | null;

export type LightspeedRetailListpromotionsRecurringPromotionOccurrence = {
	/** The day of week of the recurring promotion. */
	day_of_week?: string | null;
	/** Recurring Promotion occurrence ID. */
	id?: string | null;
};

/** On object containing URLs for different sizes of the user’s avatar. */
export type LightspeedRetailListpromotionsUserImages = {
	original?: string | null;
	sl?: string | null;
	sm?: string | null;
	ss?: string | null;
	st?: string | null;
	standard?: string | null;
	thumb?: string | null;
} | null;

export type LightspeedRetailListpurchaseorderdeliveriesPurchaseOrderCost = {
	/** Cost amount represented as a decimal string. */
	amount?: string | null;
	created_at?: string | null;
	id?: string | null;
	purchase_order_delivery_id?: string | null;
	type?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailListpurchaseorderdeliveriesPurchaseOrderDelivery = {
	cost_price_total?: string | null;
	costs?: Array<LightspeedRetailListpurchaseorderdeliveriesPurchaseOrderCost> | null;
	created_at?: string | null;
	discounts?: Array<LightspeedRetailListpurchaseorderdeliveriesPurchaseOrderDiscount> | null;
	due_at?: string | null;
	id?: string | null;
	invoice_date?: string | null;
	notes?: string | null;
	outlet_id?: string | null;
	purchase_order_id?: string | null;
	received_at?: string | null;
	received_quantity_total?: string | null;
	status?: string | null;
	supplier_invoice?: string | null;
	updated_at?: string | null;
	user_id?: string | null;
	version?: number | null;
};

export type LightspeedRetailListpurchaseorderdeliveriesPurchaseOrderDeliveryCollectionResponse =
	{
		data?: Array<LightspeedRetailListpurchaseorderdeliveriesPurchaseOrderDelivery> | null;
		version?: LightspeedRetailListpurchaseorderdeliveriesPurchaseOrderVersion | null;
	};

export type LightspeedRetailListpurchaseorderdeliveriesPurchaseOrderDiscount = {
	/** Discount amount represented as a decimal string. */
	amount?: string | null;
	created_at?: string | null;
	id?: string | null;
	purchase_order_delivery_id?: string | null;
	type?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailListpurchaseorderdeliveriesPurchaseOrderVersion = {
	/** Highest version number in the payload. */
	max?: number | null;
	/** Lowest version number in the payload. */
	min?: number | null;
};

export type LightspeedRetailListpurchaseorderdeliverylineitemsPurchaseOrderDeliveryLineItem =
	{
		allocations?: Array<LightspeedRetailListpurchaseorderdeliverylineitemsPurchaseOrderDeliveryLineItemAllocation> | null;
		components?: Array<LightspeedRetailListpurchaseorderdeliverylineitemsPurchaseOrderDeliveryLineItemComponent> | null;
		cost_price?: string | null;
		created_at?: string | null;
		expected_quantity?: string | null;
		id?: string | null;
		product_id?: string | null;
		purchase_order_delivery_id?: string | null;
		purchase_order_line_item_id?: string | null;
		received_quantity?: string | null;
		updated_at?: string | null;
		version?: number | null;
	};

export type LightspeedRetailListpurchaseorderdeliverylineitemsPurchaseOrderDeliveryLineItemAllocation =
	{
		expected_quantity?: string | null;
		outlet_id?: string | null;
		received_quantity?: string | null;
	};

export type LightspeedRetailListpurchaseorderdeliverylineitemsPurchaseOrderDeliveryLineItemCollectionResponse =
	{
		data?: Array<LightspeedRetailListpurchaseorderdeliverylineitemsPurchaseOrderDeliveryLineItem> | null;
		version?: LightspeedRetailListpurchaseorderdeliverylineitemsPurchaseOrderVersion | null;
	};

export type LightspeedRetailListpurchaseorderdeliverylineitemsPurchaseOrderDeliveryLineItemComponent =
	{
		bom_quantity?: string | null;
		component_product_id?: string | null;
		cost_price?: string | null;
	};

export type LightspeedRetailListpurchaseorderdeliverylineitemsPurchaseOrderVersion =
	{
		/** Highest version number in the payload. */
		max?: number | null;
		/** Lowest version number in the payload. */
		min?: number | null;
	};

export type LightspeedRetailListpurchaseorderlineitemsPurchaseOrderLineItem = {
	allocations?: Array<LightspeedRetailListpurchaseorderlineitemsPurchaseOrderLineItemAllocation> | null;
	components?: Array<LightspeedRetailListpurchaseorderlineitemsPurchaseOrderLineItemComponent> | null;
	cost_price?: string | null;
	created_at?: string | null;
	id?: string | null;
	product_id?: string | null;
	purchase_order_id?: string | null;
	quantity?: string | null;
	updated_at?: string | null;
	version?: number | null;
};

export type LightspeedRetailListpurchaseorderlineitemsPurchaseOrderLineItemAllocation =
	{
		outlet_id?: string | null;
		quantity?: string | null;
	};

export type LightspeedRetailListpurchaseorderlineitemsPurchaseOrderLineItemCollectionResponse =
	{
		data?: Array<LightspeedRetailListpurchaseorderlineitemsPurchaseOrderLineItem> | null;
		version?: LightspeedRetailListpurchaseorderlineitemsPurchaseOrderVersion | null;
	};

export type LightspeedRetailListpurchaseorderlineitemsPurchaseOrderLineItemComponent =
	{
		bom_quantity?: string | null;
		component_product_id?: string | null;
		cost_price?: string | null;
	};

export type LightspeedRetailListpurchaseorderlineitemsPurchaseOrderVersion = {
	/** Highest version number in the payload. */
	max?: number | null;
	/** Lowest version number in the payload. */
	min?: number | null;
};

export type LightspeedRetailListpurchaseordersPurchaseOrder = {
	allocation_outlet_ids?: Array<string> | null;
	/** Total cost represented as a decimal string. */
	cost_price_total?: string | null;
	costs?: Array<LightspeedRetailListpurchaseordersPurchaseOrderCost> | null;
	created_at?: string | null;
	/** Timestamp at which the purchase order was deleted, or `null` if it has not been deleted. Deletion is independent of `status`; a `CANCELLED` purchase order is not deleted unless this field is set. */
	deleted_at?: string | null;
	delivery_outlet_id?: string | null;
	discounts?: Array<LightspeedRetailListpurchaseordersPurchaseOrderDiscount> | null;
	due_at?: string | null;
	id?: string | null;
	notes?: string | null;
	order_number?: string | null;
	/** Total quantity represented as a decimal string. */
	quantity_total?: string | null;
	status?: string | null;
	supplier_id?: string | null;
	supplier_invoice?: string | null;
	updated_at?: string | null;
	user_id?: string | null;
	version?: number | null;
};

export type LightspeedRetailListpurchaseordersPurchaseOrderCollectionResponse =
	{
		data?: Array<LightspeedRetailListpurchaseordersPurchaseOrder> | null;
		version?: LightspeedRetailListpurchaseordersPurchaseOrderVersion | null;
	};

export type LightspeedRetailListpurchaseordersPurchaseOrderCost = {
	/** Cost amount represented as a decimal string. */
	amount?: string | null;
	created_at?: string | null;
	id?: string | null;
	purchase_order_delivery_id?: string | null;
	type?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailListpurchaseordersPurchaseOrderDiscount = {
	/** Discount amount represented as a decimal string. */
	amount?: string | null;
	created_at?: string | null;
	id?: string | null;
	purchase_order_delivery_id?: string | null;
	type?: string | null;
	updated_at?: string | null;
};

export type LightspeedRetailListpurchaseordersPurchaseOrderVersion = {
	/** Highest version number in the payload. */
	max?: number | null;
	/** Lowest version number in the payload. */
	min?: number | null;
};

export type LightspeedRetailListregistersRegister = {
	/** `0` for **Never**, `1` for **On Save/Layby/Account/Return**, `2` for **Always**. */
	ask_for_note_on_save?: number | null;
	ask_for_user_on_sale?: boolean | null;
	/** Register ID. */
	button_layout_id?: string | null;
	/** **internal** The ID of the payment type used for cash management transactions in this regsiter. */
	cash_managed_payment_type_id?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicates whether a receipt should be emailed after a sale. */
	email_receipt?: boolean | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Invoice number prefix. */
	invoice_prefix?: string | null;
	/** The numeric part of the last issued invoice. */
	invoice_sequence?: number | null;
	/** Invoice number suffix. */
	invoice_suffix?: string | null;
	/** Indicates if the Register is currently open. */
	is_open?: boolean | null;
	/** The Register name. */
	name?: string | null;
	/** A valid ID of an Outlet that this register is associated with. */
	outlet_id?: string | null;
	print_note_on_receipt?: boolean | null;
	/** Indicates whether a receipt should be printed after a sale. */
	print_receipt?: boolean | null;
	/** Default receipt template ID used for this register. */
	receipt_template_id?: string | null;
	/** Date/time when the register was closed. Null if currently open. */
	register_close_time?: string | null;
	/** **internal** The ID of the current register closure object. */
	register_open_sequence_id?: string | null;
	/** Date/time when the register was open. Always in UTC. */
	register_open_time?: string | null;
	show_discounts_on_receipts?: boolean | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListregistersRegisterCollection = {
	/** An array Register objects wrapped in a top level `data` object. */
	data?: Array<LightspeedRetailListregistersRegister> | null;
	version?: LightspeedRetailListregistersVersion | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListregistersVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

/** A collection of request log records wrapped in the top-level data object. */
export type LightspeedRetailListrequestsRequestCollectionResponse = {
	data?: Array<LightspeedRetailListrequestsRequestLog> | null;
};

/** An object representing a single request and response made to a channel. */
export type LightspeedRetailListrequestsRequestLog = {
	/** f an error occurred with the request, such as an inability to resolve a hostname, connect or TLS errors, this will be recorded here. Only errors with the ability to make the request are logged here, rather than errors when interpreting a response. */
	error?: string | null;
	/** An identifier used to group together requests that occurred together as part of the same job or Lightspeed Retail (X-Series) API request. */
	grouping_id?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** An RFC3339 representation of the time at which the request was logged. */
	occurred_at?: string | null;
	/** A dump of the full request information in HTTP format, including headers and any request body. */
	request?: string | null;
	/** The HTTP method used to make the request. */
	request_method?: string | null;
	/** A dump of the full response information in HTTP format, including headers and any response body. */
	response?: string | null;
	/** The HTTP status code received in the response. */
	status_code?: number | null;
};

export type LightspeedRetailListsalesCustomizationFile = {
	/** The name of the file. */
	filename?: string | null;
	/** The ID of the file. */
	id?: string | null;
	/** Storage provider of the file. */
	provider?: string | null;
	/** Size of the file in bytes. */
	size?: number | null;
};

export type LightspeedRetailListsalesEcomCustomCharge = {
	/** Display name of eCom custom charge. */
	name?: string | null;
	/** Unique identifier of eCom custom charge type. */
	source_id?: string | null;
	/** Collection of tax components associated with specific eCom custom charge. */
	tax_components?: Array<LightspeedRetailListsalesEcomCustomChargeTaxComponent> | null;
	/** Tax exclusive amount for specific eCom custom charge. */
	total?: number | null;
	/** Tax inclusive amount for specific eCom custom charge. */
	total_incl?: number | null;
	/** Total tax for specific eCom custom charge. */
	total_tax?: number | null;
};

export type LightspeedRetailListsalesEcomCustomChargeTaxComponent = {
	/** Tax rate ID. */
	rate_id?: string | null;
	/** Tax total. */
	total_tax?: string | null;
};

export type LightspeedRetailListsalesIntegrationSource = {
	/** Integration source ID. */
	id?: string | null;
	/** Integration source type. */
	type?: string | null;
};

export type LightspeedRetailListsalesLineItemAttribute = {
	/** Attribute name. (`line_note` for a line item note.) */
	name?: string | null;
	/** Attribute value. (For `line_note`, the string value of the line_item note.) */
	value?: string | null;
};

export type LightspeedRetailListsalesLineItemCustomization = {
	/** The field type of the customization. */
	field_type?: string | null;
	/** Files attached to this customization. */
	files?: Array<LightspeedRetailListsalesCustomizationFile> | null;
	/** The ID of the customization. */
	id?: string | null;
	/** The name of the customization. */
	name?: string | null;
	/** The value of the customization. */
	value?: string | null;
};

export type LightspeedRetailListsalesLineItemProductDetails = {
	/** The handle of the product associated with this line item. */
	handle?: string | null;
	/** The ID of the product associated with this line item. */
	id?: string | null;
	/** The name of the product associated with this line item. */
	name?: string | null;
	/** The SKU of the product associated with this line item. */
	sku?: string | null;
};

export type LightspeedRetailListsalesLineItemPromotion = {
	/** Promotion discount amount. */
	amount?: number | null;
	/** Promotion ID. */
	id?: string | null;
	/** Promotion name. */
	name?: string | null;
	/** Promo code used. */
	promo_code?: string | null;
	/** Promo code ID. */
	promo_code_id?: string | null;
};

export type LightspeedRetailListsalesLineItemResponseMetadata = {
	/** Indicates whether the price was overridden, preventing recalculation of the total price based on the price from the database. */
	is_price_override?: boolean | null;
	/** Indicates whether the retail price is tax inclusive. */
	is_retail_price_tax_inclusive?: boolean | null;
	/** Order of the line item in the sale. */
	sequence?: number | null;
	/** Tax components for this line item. */
	tax_components?: Array<LightspeedRetailListsalesLineItemTaxComponentResponse> | null;
};

export type LightspeedRetailListsalesLineItemResponsePricing = {
	/** Unit cost for the line item. */
	cost?: number | null;
	/** Total cost for the line item (`cost` × `quantity`). */
	cost_total?: number | null;
	/** Discount value of the line item. */
	discount?: number | null;
	/** Total discount for the line item (`discount` × `quantity`). */
	discount_total?: number | null;
	/** The value that should be added to associated customer's loyalty balance. */
	loyalty_amount?: number | null;
	/** Total loyalty value for the line item (`loyalty_amount` × `quantity`). */
	loyalty_amount_total?: number | null;
	/** Unit price of the line item. */
	price?: number | null;
	/** Total price for the line item. */
	total?: number | null;
};

export type LightspeedRetailListsalesLineItemResponseSource = {
	/** The ID of the register which was used to add this line item to the sale. */
	register_id?: string | null;
};

export type LightspeedRetailListsalesLineItemResponseTax = {
	/** The unit tax value associated with this line item. */
	amount?: number | null;
	/** The ID of the tax associated with this line item. */
	id?: string | null;
	/** The name of the tax associated with this line item. */
	name?: string | null;
	/** The rate of the tax associated with this line item. */
	rate?: number | null;
	/** Total tax value. */
	total?: number | null;
};

export type LightspeedRetailListsalesLineItemReturn = {
	/** Indicates whether this line item is a return. */
	is_return?: boolean | null;
	/** Return reason. */
	reason?: string | null;
};

export type LightspeedRetailListsalesLineItemSurcharge = {
	/** Collection of tax components associated with the surcharge. */
	tax_components?: Array<LightspeedRetailListsalesLineItemTaxComponentResponse> | null;
	/** Tax exclusive surcharge amount for a specific payment. */
	value?: number | null;
};

export type LightspeedRetailListsalesLineItemTaxComponentResponse = {
	/** Tax rate ID. */
	rate_id?: string | null;
	/** Tax total. */
	total_tax?: number | null;
};

export type LightspeedRetailListsalesPaymentExternalApplication = {
	/** ID of the external application. */
	application_id?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** ID from the external application. */
	external_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
};

/** External attributes for the payment. Additional dynamic keys may be present. */
export type LightspeedRetailListsalesPaymentExternalAttribute = {
	/** Last 4 digits of the card. */
	card_last_four_digits?: string | null;
	/** Source of the external attribute. */
	source?: string | null;
	/** Transaction ID from the external system. */
	transaction_id?: string | null;
};

export type LightspeedRetailListsalesPaymentIntegration = {
	/** Last 4 digits of the card. */
	card_last4?: string | null;
	/** Whether the payment is authorized. */
	is_authorized?: boolean | null;
	/** Receipt number from the payment integration. */
	receipt_number?: string | null;
	source?: LightspeedRetailListsalesIntegrationSource | null;
	/** Transaction ID from the payment integration. */
	transaction_id?: string | null;
};

export type LightspeedRetailListsalesPaymentResponseMetadata = {
	/** Register open sequence ID. */
	register_open_sequence_id?: string | null;
};

export type LightspeedRetailListsalesPaymentResponseSource = {
	/** Integrator-derived payment source ID. Non-null when the integrator provides a transaction ID. */
	id?: string | null;
	/** A valid outlet ID. */
	outlet_id?: string | null;
	/** The ID of the register used to add this payment to the sale. */
	register_id?: string | null;
};

export type LightspeedRetailListsalesPaymentSurcharge = {
	/** Surcharge amount. */
	amount?: number | null;
	/** Specifies the rule of the surcharge to be applied. */
	rule?: string | null;
};

export type LightspeedRetailListsalesPaymentTypeDetails = {
	/** Payment type id to be used for the payment. */
	config_id?: string | null;
	/** **internal** Global payment type ID. Irrelevant for external use. */
	id?: string | null;
	/** The label of the payment type. */
	label?: string | null;
	/** The name of the payment type. */
	name?: string | null;
};

/** Sale object */
export type LightspeedRetailListsalesSale = {
	_metadata?:
		| (
				| LightspeedRetailListsalesSaleResponseMetadata
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** Collection of aggregated adjustments. */
	adjustments?: Array<LightspeedRetailListsalesSaleResponseAdjustment> | null;
	/** Attributes for this sale. */
	attributes?: Array<string> | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** The ID of the customer associated with this sale. */
	customer_id?: string | null;
	/** Sale timestamp in UTC. */
	date?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Collection of eCom custom charges associated with the sale. */
	ecom_custom_charges?: Array<LightspeedRetailListsalesEcomCustomCharge> | null;
	/** External applications associated with the sale. */
	external_applications?: Array<LightspeedRetailListsalesSaleExternalApplication> | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Invoice number which if provided, should use the prefix and suffix defined for the register. */
	invoice_number?: string | null;
	/** Collection of line items. */
	line_items?: Array<LightspeedRetailListsalesSaleResponseLineItem> | null;
	/** Sale Note. */
	note?: string | null;
	/** Collection of payments. */
	payments?: Array<LightspeedRetailListsalesSaleResponsePayment> | null;
	/** The receipt number for the sale. */
	receipt_number?: string | null;
	return?:
		| (
				| LightspeedRetailListsalesSaleReturn
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** Short, unique code used for loyalty tracking purposes. */
	short_code?: string | null;
	source?:
		| (
				| LightspeedRetailListsalesSaleResponseSource
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** State of the sale. */
	state?: string | null;
	/** Collection of taxes. */
	taxes?: Array<LightspeedRetailListsalesSaleResponseTax> | null;
	totals?: LightspeedRetailListsalesSaleTotals | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
};

export type LightspeedRetailListsalesSaleAuthor = {
	/** The ID of the user (cashier) who created the sale. */
	id?: string | null;
	/** The username of the user who created the sale. */
	name?: string | null;
};

export type LightspeedRetailListsalesSaleCollection = {
	/** An array of Sales wrapped in top level `data` object. */
	data?: Array<LightspeedRetailListsalesSale> | null;
	version?: LightspeedRetailListsalesVersion | null;
};

export type LightspeedRetailListsalesSaleExternalApplication = {
	/** ID of the external application. */
	application_id?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** ID from the external application. */
	external_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Version of the external application record. */
	version?: number | null;
};

/** Sale-level adjustment totals compounded by adjustment type. E-commerce custom charge adjustments are returned separately in `ecom_custom_charges`. */
export type LightspeedRetailListsalesSaleResponseAdjustment = {
	/** The adjustment type, such as `NON_CASH_FEE` or `SURCHARGE`. */
	adjustment_type?: string | null;
	/** Display name from the first adjustment in the compounded adjustment group. */
	name?: string | null;
	/** Tax component totals for this adjustment group. */
	tax_components?: Array<LightspeedRetailListsalesLineItemTaxComponentResponse> | null;
	/** Sum of fixed, non-each adjustment values for this credit or debit adjustment group. */
	total?: number | null;
};

export type LightspeedRetailListsalesSaleResponseLineItem = {
	_metadata?:
		| (
				| LightspeedRetailListsalesLineItemResponseMetadata
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** Additional line item attributes. */
	attributes?: Array<LightspeedRetailListsalesLineItemAttribute> | null;
	/** Product customizations for this line item. */
	customizations?: Array<LightspeedRetailListsalesLineItemCustomization> | null;
	/** Gift card number if this line item is a gift card. */
	gift_card_number?: string | null;
	/** The ID of this line item. */
	id?: string | null;
	/** Line item note. */
	note?: string | null;
	pricing?: LightspeedRetailListsalesLineItemResponsePricing | null;
	product?: LightspeedRetailListsalesLineItemProductDetails | null;
	/** Promotions applied to this line item. */
	promotions?: Array<LightspeedRetailListsalesLineItemPromotion> | null;
	/** Quantity of products for the line item. */
	quantity?: number | null;
	return?:
		| (
				| LightspeedRetailListsalesLineItemReturn
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** The ID of the salesperson associated with this line item. Salesperson IDs can be retrieved from the /api/{version}/users endpoint. Only needed when this line item is not sold by current login user. */
	salesperson_id?: string | null;
	source?: LightspeedRetailListsalesLineItemResponseSource | null;
	/** If defined as `CONFIRMED` for pending sales, the line item will be added as **read-only**. */
	status?: string | null;
	/** Collection of surcharges associated with the line item. */
	surcharges?: Array<LightspeedRetailListsalesLineItemSurcharge> | null;
	tax?: LightspeedRetailListsalesLineItemResponseTax | null;
};

export type LightspeedRetailListsalesSaleResponseMetadata = {
	/** The sequence ID of the register open at the time the sale was completed. */
	complete_open_sequence_id?: string | null;
	/** Whether the sale has unsynced on-account payments. */
	has_unsynced_on_account_payments?: boolean | null;
	/** Market ID. */
	market_id?: string | null;
	/** Whether revenue has been recognised. */
	revenue_recognised?: boolean | null;
	/** Whether revenue recognition feature is enabled. */
	revenue_recognition_feature?: boolean | null;
	/** Monotonically increasing version number of the sale. */
	version?: number | null;
	/** Xero invoice reference ID. Only editable for `ONACCOUNT` sales. */
	xero_reference?: string | null;
};

export type LightspeedRetailListsalesSaleResponsePayment = {
	_metadata?: LightspeedRetailListsalesPaymentResponseMetadata | null;
	/** Payment amount. */
	amount?: number | null;
	/** The ID of the billing address associated with this payment. */
	billing_address_id?: string | null;
	/** Payment date in UTC. */
	date?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** External applications associated with the payment. */
	external_applications?: Array<LightspeedRetailListsalesPaymentExternalApplication> | null;
	/** External attributes for the payment. */
	external_attributes?: Array<LightspeedRetailListsalesPaymentExternalAttribute> | null;
	/** Auto-generated payment ID. */
	id?: string | null;
	/** Payment integration details. */
	integrations?: Array<LightspeedRetailListsalesPaymentIntegration> | null;
	source?: LightspeedRetailListsalesPaymentResponseSource | null;
	surcharge?: LightspeedRetailListsalesPaymentSurcharge | null;
	type?: LightspeedRetailListsalesPaymentTypeDetails | null;
};

export type LightspeedRetailListsalesSaleResponseSource = {
	author?: LightspeedRetailListsalesSaleAuthor | null;
	/** The ID of the sale on the client side or another system where the sale was originally created. */
	id?: string | null;
	/** The ID of the outlet where the sale was created. */
	outlet_id?: string | null;
	/** The ID of the register where the sale was created. */
	register_id?: string | null;
	/** This is the identifier of the 3rd party system that the `source_id` is associated with. 'Xero' or 'Magento' would be examples. */
	type?: string | null;
};

export type LightspeedRetailListsalesSaleResponseTax = {
	/** Auto-generated object ID. */
	id?: string | null;
	/** The name of the tax. */
	name?: string | null;
	/** The rate of the tax. `0.1 = 10%`. */
	rate?: number | null;
	/** The total tax value for this tax. */
	tax?: number | null;
};

export type LightspeedRetailListsalesSaleReturn = {
	/** Indicates whether this sale is a return. */
	is_return?: boolean | null;
	/** Reference ID to a different sale if this sale was created as a return. */
	original_sale_id?: string | null;
	/** IDs of return sales created from this sale. */
	return_sale_ids?: Array<string> | null;
} | null;

export type LightspeedRetailListsalesSaleTotals = {
	/** Total loyalty value for this sale. */
	loyalty?: number | null;
	/** Total price for this sale, tax exclusive. */
	price?: number | null;
	/** Total price for this sale, tax inclusive. */
	price_incl_tax?: number | null;
	/** Total surcharge value for this sale. */
	surcharge?: number | null;
	/** Total tax value for this sale. */
	tax?: number | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListsalesVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

export type LightspeedRetailListservicesDailyAgenda = {
	date?: string | null;
	minutes_scheduled?: number | null;
} | null;

export type LightspeedRetailListservicesLineItemTaxComponent = {
	/** Tax rate ID. */
	rate_id?: string | null;
	/** Tax total. */
	total_tax?: number | null;
};

/** Basic description for a Promotion. */
export type LightspeedRetailListservicesPromotionDescription = {
	/** A short description for the promotion. */
	description?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The name of the promotion. */
	name?: string | null;
};

export type LightspeedRetailListservicesServiceOrder = {
	agenda?: LightspeedRetailListservicesDailyAgenda | null;
	assigned_user_id?: string | null;
	created_at?: string | null;
	id?: string | null;
	/** Collection of line items associated with this service order. */
	line_items?: Array<{
		/** Type of fulfillment for this line item. */
		fulfillment_type?: string | null;
		/** Gift card information if applicable. */
		gift_card?: Record<string, LightspeedRetailJsonValue> | null;
		/** The ID of this line item. */
		id?: string | null;
		/** Indicates if this line item can be picked from a picklist. */
		is_picklist_pickable?: boolean | null;
		/** Line item note. */
		note?: string | null;
		/** Indicates whether the price was set manually. */
		price_set?: boolean | null;
		/** The ID of the product associated with this line item. */
		product_id?: string | null;
		/** Array of promotions applied to this line item. */
		promotions?: Array<LightspeedRetailListservicesPromotionDescription> | null;
		/** Quantity of products for the line item. */
		quantity?: string | null;
		/** The register ID associated with this line item. */
		register_id?: string | null;
		/** The register sequence ID for this line item. */
		register_sequence_id?: string | null;
		/** The ID of the salesperson associated with this line item. */
		sales_person_id?: string | null;
		/** Order of the line item in the service order. */
		sequence?: number | null;
		/** The SKU of the product. */
		sku?: string | null;
		/** State of the line item. */
		state?: string | null;
		/** Collection of tax components associated with the line item. */
		tax_components?: Array<LightspeedRetailListservicesLineItemTaxComponent> | null;
		/** Unit discount value for the line item. */
		unit_discount?: string | null;
		/** Unit loyalty value for the line item. */
		unit_loyalty?: string | null;
		/** Unit price of the line item. */
		unit_price?: string | null;
	}> | null;
	location?: string | null;
	retailer_id?: string | null;
	sale_id?: string | null;
	status?: string | null;
	status_details?: LightspeedRetailListservicesServiceStatusDetails | null;
	/** Financial totals for the service order. */
	totals?: {
		/** Indicates if the sale level discount is a percentage. */
		is_sale_level_discount_percentage?: boolean | null;
		/** Total discount value applied at the sale level. */
		sale_level_discount_value?: string | null;
		/** Subtotal amount before taxes and discounts. */
		sub_total?: string | null;
		/** Final total amount including all taxes and discounts. */
		total_amount?: string | null;
		/** Total promotion value applied. */
		total_promotion?: string | null;
		/** Total tax amount. */
		total_tax?: string | null;
	} | null;
	updated_at?: string | null;
	updated_by?: string | null;
} | null;

/** Details of a custom service status assigned to a service order. */
export type LightspeedRetailListservicesServiceStatusDetails = {
	/** The date and time the status was created. */
	created_at?: string | null;
	/** Human-readable name of the status. */
	display_name?: string | null;
	/** The order in which this status appears in the UI. Null if not set. */
	display_order?: number | null;
	/** The unique ID of the status. */
	id?: string | null;
	/** The retailer this status belongs to. */
	retailer_id?: string | null;
	/** The underlying key mapping this status to a system status (e.g. NEW, IN_PROGRESS). */
	status_key?: string | null;
	/** Whether this is a system-managed default status. */
	system_default?: boolean | null;
	/** The date and time the status was last updated. */
	updated_at?: string | null;
} | null;

/** Details of a custom service status assigned to a service order. */
export type LightspeedRetailListservicestatusesServiceStatusDetails = {
	/** The date and time the status was created. */
	created_at?: string | null;
	/** Human-readable name of the status. */
	display_name?: string | null;
	/** The order in which this status appears in the UI. Null if not set. */
	display_order?: number | null;
	/** The unique ID of the status. */
	id?: string | null;
	/** The retailer this status belongs to. */
	retailer_id?: string | null;
	/** The underlying key mapping this status to a system status (e.g. NEW, IN_PROGRESS). */
	status_key?: string | null;
	/** Whether this is a system-managed default status. */
	system_default?: boolean | null;
	/** The date and time the status was last updated. */
	updated_at?: string | null;
} | null;

export type LightspeedRetailListshiftsShift = {
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The ID of the retailer where the shift was started. */
	retailer_id?: string | null;
	/** The time the shift started. */
	time_in?: string | null;
	/** The time the shift ended, or null if the shift is still open. */
	time_out?: string | null;
	/** Updated at timestamp in UTC. */
	updated_at?: string | null;
	/** The user identifier recorded when the shift was edited, or null if it has not been edited. */
	edited_by?: string | null;
	/** The ID of the user who started the shift. */
	user_id?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListshiftsShiftCollection = {
	/** An array of Shifts wrapped in top level `data` object. */
	data?: Array<LightspeedRetailListshiftsShift> | null;
	version?: LightspeedRetailListshiftsShiftVersionRange | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListshiftsShiftVersionRange = {
	/** Highest version number of the payload, or 0 when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or 0 when the result set is empty. */
	min?: number | null;
};

/** A recorded stock adjustment. */
export type LightspeedRetailListstockadjustmentsStockAdjustment = {
	/** The creation timestamp in RFC 3339 format. */
	created_at?: string | null;
	/** The ID of the custom reason. Present only when `reason` is `CUSTOM`; omitted otherwise. */
	custom_inventory_adjustment_reason_id?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The ID of the outlet where the adjustment was recorded. */
	outlet_id?: string | null;
	/** The ID of the product that was adjusted. */
	product_id?: string | null;
	/** Quantity to adjust. */
	quantity?: string | null;
	reason?: LightspeedRetailListstockadjustmentsStockAdjustmentReason | null;
	/** The last update timestamp in RFC 3339 format. */
	updated_at?: string | null;
	/** The ID of the user who created the adjustment. */
	user_id?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

/** A paginated list of stock adjustments. */
export type LightspeedRetailListstockadjustmentsStockAdjustmentCollection = {
	/** An array of stock adjustments. */
	data?: Array<LightspeedRetailListstockadjustmentsStockAdjustment> | null;
	version?: LightspeedRetailListstockadjustmentsVersion | null;
};

/** The reason for a stock adjustment. Negative reasons (require `quantity` < 0): `DAMAGE`, `EXPIRY`, `INTERNAL_USE`, `THEFT`, `DONATION`. Positive reasons (require `quantity` > 0): `STOCK_FOUND`, `SAMPLE_FOR_SALE`. For `CUSTOM`, the sign must match the referenced custom reason's `type`. */
export type LightspeedRetailListstockadjustmentsStockAdjustmentReason = string;

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListstockadjustmentsVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

/** Store-credit balance and transactions for a customer. */
export type LightspeedRetailListstorecreditStoreCreditCustomer = {
	/** The customers store credit balance. */
	balance?: number | null;
	/** The customer id. */
	customer_id?: string | null;
	/** URL-safe base64-encoded eight-byte store-credit customer ID. Zero is encoded when no store-credit record exists (including bulk detail results). */
	id?: string | null;
	/** The transactions associated with this customer. */
	store_credit_transactions?: Array<LightspeedRetailListstorecreditStoreCreditTransaction> | null;
	/** Total amount of store credit issued to this customer. */
	total_credit_issued?: number | null;
	/** Total amount of store credit spent by this customer. */
	total_credit_redeemed?: number | null;
};

/** List-only customer shape. Balances may be omitted when unavailable; customer is always present and null unless enrichment finds a customer. */
export type LightspeedRetailListstorecreditStoreCreditCustomerListItem =
	LightspeedRetailListstorecreditStoreCreditCustomer & {
		/** Store-credit customer creation time in UTC. */
		created_at?: string | null;
		customer?: {
			id?: string | null;
			/** Company and contact name joined with a comma when both are available. */
			name?: string | null;
		} | null;
	};

export type LightspeedRetailListstorecreditStoreCreditCustomerListResponse = {
	data?: Array<LightspeedRetailListstorecreditStoreCreditCustomerListItem> | null;
};

/** A store credit operation */
export type LightspeedRetailListstorecreditStoreCreditTransaction = {
	/** The amount of the transaction */
	amount?: number | null;
	/** Optional operation idempotency identifier, omitted when unset. */
	client_id?: string | null;
	/** The date time the transaction was created. */
	created_at?: string | null;
	/** transaction unique identifier (base64 encoded) */
	id?: string | null;
	/** The notes associated with the transaction. */
	notes?: string | null;
	/** Associated sale ID, omitted when unset rather than emitted as null. */
	sale_id?: string | null;
	/** The type of the transaction */
	type?: string | null;
	/** The user id of the person who performed the transaction, like cashier or an administrator (during a sale or a manual issue) */
	user_id?: string | null;
	/** URL-safe base64-encoded eight-byte ID of the referenced transaction, omitted when unset. */
	reference_id?: string | null;
};

/** Store-credit balance and transactions for a customer. */
export type LightspeedRetailListstorecreditforcustomerStoreCreditCustomer = {
	/** The customers store credit balance. */
	balance?: number | null;
	/** The customer id. */
	customer_id?: string | null;
	/** URL-safe base64-encoded eight-byte store-credit customer ID. Zero is encoded when no store-credit record exists (including bulk detail results). */
	id?: string | null;
	/** The transactions associated with this customer. */
	store_credit_transactions?: Array<LightspeedRetailListstorecreditforcustomerStoreCreditTransaction> | null;
	/** Total amount of store credit issued to this customer. */
	total_credit_issued?: number | null;
	/** Total amount of store credit spent by this customer. */
	total_credit_redeemed?: number | null;
};

/** A store credit operation */
export type LightspeedRetailListstorecreditforcustomerStoreCreditTransaction = {
	/** The amount of the transaction */
	amount?: number | null;
	/** Optional operation idempotency identifier, omitted when unset. */
	client_id?: string | null;
	/** The date time the transaction was created. */
	created_at?: string | null;
	/** transaction unique identifier (base64 encoded) */
	id?: string | null;
	/** The notes associated with the transaction. */
	notes?: string | null;
	/** Associated sale ID, omitted when unset rather than emitted as null. */
	sale_id?: string | null;
	/** The type of the transaction */
	type?: string | null;
	/** The user id of the person who performed the transaction, like cashier or an administrator (during a sale or a manual issue) */
	user_id?: string | null;
	/** URL-safe base64-encoded eight-byte ID of the referenced transaction, omitted when unset. */
	reference_id?: string | null;
};

export type LightspeedRetailListsuppliersBaseSupplier = {
	/** Contact information for the supplier. */
	contact?: {
		/** The name of the supplier company. This field is defaulted to the supplier name if not provided. */
		company_name?: string | null;
		/** The contact email of the supplier. */
		email?: string | null;
		/** Fax number of the supplier. */
		fax?: string | null;
		/** The firstname of the contact person. */
		first_name?: string | null;
		/** The last name of the contact person. */
		last_name?: string | null;
		/** Mobile contact number of the supplier. */
		mobile?: string | null;
		/** Physical contact number of the supplier. */
		phone?: string | null;
		/** Line 1 address of the supplier's physical address. */
		physical_address1?: string | null;
		/** Line 2 address of the supplier's physical address. */
		physical_address2?: string | null;
		/** City of the supplier's physical address. */
		physical_city?: string | null;
		/** ID of the country of the supplier's physical address. */
		physical_country_id?: string | null;
		/** Postcode of the supplier's physical address. */
		physical_postcode?: string | null;
		/** State of the supplier's physical address. */
		physical_state?: string | null;
		/** Suburb of the supplier's physical address. */
		physical_suburb?: string | null;
		/** Line 1 address of the supplier's postal address. */
		postal_address1?: string | null;
		/** Line 2 address of the supplier's postal address. */
		postal_address2?: string | null;
		/** City of the supplier's postal address. */
		postal_city?: string | null;
		/** ID of the country of the supplier's postal address. */
		postal_country_id?: string | null;
		/** Postcode of the supplier's postal address. */
		postal_postcode?: string | null;
		/** State of the supplier's postal address. */
		postal_state?: string | null;
		/** Suburb of the supplier's postal address. */
		postal_suburb?: string | null;
		/** Twitter handle of the supplier contact. */
		twitter?: string | null;
		/** The website address of the supplier */
		website?: string | null;
	} | null;
	/** This is used for record-keeping purposes and it does not have any effect on your products. */
	default_markup?: number | null;
	/** The Supplier description. */
	description?: string | null;
	/** The Supplier name. */
	name?: string | null;
};

export type LightspeedRetailListsuppliersSupplier =
	LightspeedRetailListsuppliersBaseSupplier & {
		deleted_at?: string | null;
		id?: string | null;
		/** Origin of the supplier record (e.g. USER, SHOPIFY). */
		source?: string | null;
		/** Auto-incrementing object version number. */
		version?: number | null;
	};

export type LightspeedRetailListsuppliersSupplierCollection = {
	/** An array of Suppliers wrapped in top level `data` object. */
	data?: Array<LightspeedRetailListsuppliersSupplier> | null;
	version?: LightspeedRetailListsuppliersVersion | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListsuppliersVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

export type LightspeedRetailListtagsTag = {
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The Tag name. */
	name?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListtagsTagCollection = {
	/** An array of Tag objects. */
	data?: Array<LightspeedRetailListtagsTag> | null;
	version?: LightspeedRetailListtagsVersion | null;
};

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListtagsVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

/** Rule that applies to a rate. E.g.: Tax rate that applies for clothing and footwear costing $90 or more. */
export type LightspeedRetailListtaxesRateRule = {
	/** Label assigned to a product which indicates the tax obligation. */
	tax_code?: string | null;
	/** Type of rule to apply. */
	type?: string | null;
	/** An optional value that can be used for the rule. */
	value?: number | null;
};

export type LightspeedRetailListtaxesTax = {
	/** The deletion timestamp. */
	deleted_at?: string | null;
	/** The name of the tax used for display. */
	display_name?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Indicates whether the tax is used as the default one. */
	is_default?: boolean | null;
	/** The name of the tax. */
	name?: string | null;
	rates?: Array<LightspeedRetailListtaxesTaxRate> | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListtaxesTaxCollection = {
	/** An array of tax objects. */
	data?: Array<LightspeedRetailListtaxesTax> | null;
};

export type LightspeedRetailListtaxesTaxRate = {
	/** The name of the tax rate used for display. */
	display_name?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The name of the tax rate. */
	name?: string | null;
	/** Tax rate value. `0.1 = 10%`. */
	rate?: number | null;
	/** Rules that apply to the rate for tax exclusive outlets. */
	rules?: Array<LightspeedRetailListtaxesRateRule> | null;
};

export type LightspeedRetailListusersRole = {
	/** Auto-generated object ID. */
	id?: string | null;
	/** The Role name. */
	name?: string | null;
	/** A system role id of the Role. Will be either '100', '200', or '300'. */
	system_role_id?: string | null;
};

export type LightspeedRetailListusersUser = {
	/** User's account type. */
	account_type?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Full user's name to be used for display in the UI. */
	display_name?: string | null;
	/** User's email address. */
	email?: string | null;
	/** The timestamp of users email verification. */
	email_verified_at?: string | null;
	/** Indicates whether the user is enabled. */
	enabled?: boolean | null;
	/** The user's enabled MFA factor, or null if MFA is not enabled. */
	enabled_mfa?: {
		/** Timestamp when the MFA factor was created. */
		created_at?: string | null;
		/** Auto-generated MFA factor ID. */
		id?: string | null;
		/** The MFA factor type (e.g. "otp"). */
		type?: string | null;
	} | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** URL of the default-sized user's avatar. */
	image_source?: string | null;
	images?: LightspeedRetailListusersUserImages | null;
	/** Indicated whether this user is the primary user for the account. */
	is_primary_user?: boolean | null;
	/** The permissions assigned to the user. */
	permissions?: Array<string> | null;
	/** Indicates whether the user is required to change their password. */
	require_password_change?: boolean | null;
	/** **deprecated** Use the `restricted_outlet_ids` instead. */
	restricted_outlet_id?: string | null;
	/** A list of outlet IDs the user is associated with */
	restricted_outlet_ids?: Array<string> | null;
	/** The roles assigned to the user. */
	roles?: Array<LightspeedRetailListusersRole> | null;
	/** The rules assigned to the user. */
	rules?: Record<string, LightspeedRetailJsonValue> | null;
	/** The timestamp of the user's last activity in the system. */
	seen_at?: string | null;
	/** The switch id for the user. */
	switch_id?: string | null;
	/** Daily sales target for the user. */
	target_daily?: number | null;
	/** Monthly sales target for the user. */
	target_monthly?: number | null;
	/** Weekly sales target for the user. */
	target_weekly?: number | null;
	/** The time until the user is deleted. */
	time_until_deletion?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** User's username used for login. */
	username?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailListusersUserCollection = {
	/** An array of users. */
	data?: Array<LightspeedRetailListusersUser> | null;
	version?: LightspeedRetailListusersVersion | null;
};

/** On object containing URLs for different sizes of the user’s avatar. */
export type LightspeedRetailListusersUserImages = {
	original?: string | null;
	sl?: string | null;
	sm?: string | null;
	ss?: string | null;
	st?: string | null;
	standard?: string | null;
	thumb?: string | null;
} | null;

/** An object containing the highest and lowest version numbers for all items of the returned collection. */
export type LightspeedRetailListusersVersion = {
	/** Highest version number of the payload, or `null` when the result set is empty. */
	max?: number | null;
	/** Lowest version number of the payload, or `null` when the result set is empty. */
	min?: number | null;
};

export type LightspeedRetailListvariantattributesVariantAttributeResponse = {
	/** Timestamp in UTC. */
	deleted_at?: string | null;
	id?: string | null;
	name?: string | null;
};

export type LightspeedRetailListvariantattributesVariantAttributesListResponse =
	{
		data?: Array<LightspeedRetailListvariantattributesVariantAttributeResponse> | null;
	};

export type LightspeedRetailOpenregisterRegister = {
	/** `0` for **Never**, `1` for **On Save/Layby/Account/Return**, `2` for **Always**. */
	ask_for_note_on_save?: number | null;
	ask_for_user_on_sale?: boolean | null;
	/** Register ID. */
	button_layout_id?: string | null;
	/** **internal** The ID of the payment type used for cash management transactions in this regsiter. */
	cash_managed_payment_type_id?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicates whether a receipt should be emailed after a sale. */
	email_receipt?: boolean | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Invoice number prefix. */
	invoice_prefix?: string | null;
	/** The numeric part of the last issued invoice. */
	invoice_sequence?: number | null;
	/** Invoice number suffix. */
	invoice_suffix?: string | null;
	/** Indicates if the Register is currently open. */
	is_open?: boolean | null;
	/** The Register name. */
	name?: string | null;
	/** A valid ID of an Outlet that this register is associated with. */
	outlet_id?: string | null;
	print_note_on_receipt?: boolean | null;
	/** Indicates whether a receipt should be printed after a sale. */
	print_receipt?: boolean | null;
	/** Default receipt template ID used for this register. */
	receipt_template_id?: string | null;
	/** Date/time when the register was closed. Null if currently open. */
	register_close_time?: string | null;
	/** **internal** The ID of the current register closure object. */
	register_open_sequence_id?: string | null;
	/** Date/time when the register was open. Always in UTC. */
	register_open_time?: string | null;
	show_discounts_on_receipts?: boolean | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailOpenregisterRegisterResponse = {
	data?: LightspeedRetailOpenregisterRegister | null;
};

/** PartnerSubscription contains all the subscription under one partner application */
export type LightspeedRetailPartnersubscriptionPartnerSubscription = {
	application_id?: string | null;
	application_name?: string | null;
	partner_subscription_info?: Array<LightspeedRetailPartnersubscriptionPartnerSubscriptionInfo> | null;
};

export type LightspeedRetailPartnersubscriptionPartnerSubscriptionInfo = {
	charge_interval?: number | null;
	charge_interval_unit?: string | null;
	components?: Array<LightspeedRetailPartnersubscriptionProductInfoComponent> | null;
	currency?: string | null;
	id?: string | null;
	next_assessment_at?: string | null;
	price_in_cents?: string | null;
	product_family_name?: string | null;
	product_name?: string | null;
	product_price_point_name?: string | null;
	state?: string | null;
};

export type LightspeedRetailPartnersubscriptionProductInfoComponent = {
	charge_interval_unit?: string | null;
	component_name?: string | null;
	quantity?: number | null;
	unit_price?: number | null;
};

/** PartnerSubscription contains all the subscription under one partner application */
export type LightspeedRetailPartnersubscriptionsPartnerSubscription = {
	application_id?: string | null;
	application_name?: string | null;
	partner_subscription_info?: Array<LightspeedRetailPartnersubscriptionsPartnerSubscriptionInfo> | null;
};

export type LightspeedRetailPartnersubscriptionsPartnerSubscriptionInfo = {
	charge_interval?: number | null;
	charge_interval_unit?: string | null;
	components?: Array<LightspeedRetailPartnersubscriptionsProductInfoComponent> | null;
	currency?: string | null;
	id?: string | null;
	next_assessment_at?: string | null;
	price_in_cents?: string | null;
	product_family_name?: string | null;
	product_name?: string | null;
	product_price_point_name?: string | null;
	state?: string | null;
};

/** PartnerSubscriptions contains all the subscriptions of the retailer from all the partners */
export type LightspeedRetailPartnersubscriptionsPartnerSubscriptions =
	Array<LightspeedRetailPartnersubscriptionsPartnerSubscription> | null;

export type LightspeedRetailPartnersubscriptionsProductInfoComponent = {
	charge_interval_unit?: string | null;
	component_name?: string | null;
	quantity?: number | null;
	unit_price?: number | null;
};

/** PartnerSubscriptionTokenResponse contains the token and its expiration time */
export type LightspeedRetailPartnertokenPartnerSubscriptionTokenResponse = {
	/** ExpiresAt is the exact time of token expiry in UTC timezone and displayed in RFC3339 format */
	expires_at?: string | null;
	/** ExpiresIn is the number of seconds till the token is expired */
	expires_in?: string | null;
	/** Token is a randomly generated string that is a required parameter for consent page */
	token?: string | null;
};

/** PartnerSubscriptionToken repreasent a partner subscription token */
export type LightspeedRetailPartnertokengetPartnerSubscriptionToken = {
	components?: string | null;
	created_at?: string | null;
	is_used?: boolean | null;
	product_handle?: string | null;
	product_price_point_handle?: string | null;
	retailer_id?: string | null;
	return_url?: string | null;
	subscription_id?: number | null;
	/** Token is a randomly generated string that is a required parameter for consent page */
	token?: string | null;
	used_at?: string | null;
	vend_application_id?: string | null;
};

/** PartnerSubscriptionTokenResponse contains the token and its expiration time */
export type LightspeedRetailPartnerupdatesubscriptiontokenPartnerSubscriptionTokenResponse =
	{
		/** ExpiresAt is the exact time of token expiry in UTC timezone and displayed in RFC3339 format */
		expires_at?: string | null;
		/** ExpiresIn is the number of seconds till the token is expired */
		expires_in?: string | null;
		/** Token is a randomly generated string that is a required parameter for consent page */
		token?: string | null;
	};

/** The configuration for a webhook. */
export type LightspeedRetailPostWebhooksWebhook = {
	/** Whether this webhook is enabled or not */
	active?: boolean | null;
	/** The ID of this webhook */
	id?: string | null;
	/** The ID of the retailer this webhook belongs to */
	retailer_id?: string | null;
	type?: LightspeedRetailPostWebhooksWebhookType | null;
	/** The URL to send this webhook to */
	url?: string | null;
};

/** The webhook type. These can be one of: - sale.update - product.update - customer.update - inventory.update - register_closure.create - consignment.send - consignment.receive */
export type LightspeedRetailPostWebhooksWebhookType = string;

export type LightspeedRetailPostfulfilllineitemsFulfillLineItemsResponse = {
	data?: {
		/** The unique identifier of the fulfillment. */
		id?: string | null;
		/** The new version number of the fulfillment after the update. */
		version?: number | null;
	} | null;
};

export type LightspeedRetailPostfulfillsaleFulfillSaleResponse = {
	/** A list of the updated fulfillments. */
	data?: Array<LightspeedRetailPostfulfillsaleFulfillmentResponse> | null;
};

export type LightspeedRetailPostfulfillsaleFulfillmentResponse = {
	/** The unique identifier of the fulfillment. */
	id?: string | null;
	/** The new version number of the fulfillment after the update. */
	version?: number | null;
};

export type LightspeedRetailPostpacklineitemsPackLineItemsResponse = {
	data?: {
		/** The unique identifier of the fulfillment. */
		id?: string | null;
		/** The new version number of the fulfillment after the update. */
		version?: number | null;
	} | null;
};

export type LightspeedRetailPostpicklineitemsPickLineItemsResponse = {
	data?: {
		/** The unique identifier of the fulfillment. */
		id?: string | null;
		/** The new version number of the fulfillment after the update. */
		version?: number | null;
	} | null;
};

/** The configuration for a webhook. */
export type LightspeedRetailPutWebhooksIdWebhook = {
	/** Whether this webhook is enabled or not */
	active?: boolean | null;
	/** The ID of this webhook */
	id?: string | null;
	/** The ID of the retailer this webhook belongs to */
	retailer_id?: string | null;
	type?: LightspeedRetailPutWebhooksIdWebhookType | null;
	/** The URL to send this webhook to */
	url?: string | null;
};

/** The webhook type. These can be one of: - sale.update - product.update - customer.update - inventory.update - register_closure.create - consignment.send - consignment.receive */
export type LightspeedRetailPutWebhooksIdWebhookType = string;

export type LightspeedRetailRegisterpaymentssummaryRegisterPaymentSummaryPaymentType =
	{
		/** The ID of the Payment Type. */
		payment_type_id?: string | null;
		/** The name of the Payment Type. */
		payment_type_name?: string | null;
		/** The Total amount for this Payment Type. */
		total?: string | null;
	};

export type LightspeedRetailRegisterpaymentssummaryRegisterPaymentsSummary = {
	payments?: Array<LightspeedRetailRegisterpaymentssummaryRegisterPaymentSummaryPaymentType> | null;
};

export type LightspeedRetailRegisterpaymentssummaryRegisterPaymentsSummaryResponse =
	{
		data?: LightspeedRetailRegisterpaymentssummaryRegisterPaymentsSummary | null;
	};

/** A gift card transaction with the amount represented as a string for precision. */
export type LightspeedRetailReversegiftcardtransactionGiftCardTransaction = {
	/** The transaction amount, represented as a string for precision. */
	amount?: string | null;
	/** The client id is a unique transaction identifier. The client must provide this and is normally the transaction id from the client system. */
	client_id?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The source of the transaction. */
	source?: string | null;
	/** The source id is a unique identifier for the transaction in the source system. */
	source_id?: string | null;
	/** The type of transaction. */
	type?: string | null;
	/** The user id associated with the transaction. */
	user_id?: string | null;
};

/** A single gift card transaction response. */
export type LightspeedRetailReversegiftcardtransactionGiftCardTransactionSingleton =
	{
		data?: LightspeedRetailReversegiftcardtransactionGiftCardTransaction | null;
	};

export type LightspeedRetailSearch1SearchPageInfo = {
	start_cursor?: string | null;
	end_cursor?: string | null;
	has_next_page?: boolean | null;
};

export type LightspeedRetailSearch1SearchResponse = {
	/** Matching sales, products, or customers. When include_related=false, the array contains entity ID strings instead of objects. */
	data?: Array<Record<string, LightspeedRetailJsonValue> | string> | null;
	/** Total number of search matches, not just the number in this page. */
	total_count?: number | null;
	page_info?: LightspeedRetailSearch1SearchPageInfo | null;
	version?: LightspeedRetailSearch1SearchVersionRange | null;
};

/** Version range of returned entities. Bounds are null when unavailable, including ID-only responses. */
export type LightspeedRetailSearch1SearchVersionRange = {
	min?: number | null;
	max?: number | null;
};

/** Action triggered by a promotion. */
export type LightspeedRetailSearchpromotionsAction = {
	exclude?: Array<LightspeedRetailSearchpromotionsFilter> | null;
	include?: Array<LightspeedRetailSearchpromotionsFilter> | null;
	/** Maximum quantity, if required by the action type. */
	max_quantity?: number | null;
	/** Minimum quantity, if required by the action type. */
	min_quantity?: number | null;
	/** Quantity, if required by the action type. */
	quantity?: number | null;
	/** The type of action. */
	type?: string | null;
	/** Value associated with the action. */
	value?: number | null;
};

/** A condition to determine whether a promotion should apply to a sale. */
export type LightspeedRetailSearchpromotionsCondition = {
	exclude?: Array<LightspeedRetailSearchpromotionsFilter> | null;
	include?: Array<LightspeedRetailSearchpromotionsFilter> | null;
	/** Maximum quantity, if required by the condition type. */
	max_quantity?: number | null;
	/** Minimum price, if required by the condition type. */
	min_price?: number | null;
	/** Minimum quantity, if required by the condition type. */
	min_quantity?: number | null;
	/** Quantity, if required by the condition type. */
	quantity?: number | null;
	/** Condition type. */
	type?: string | null;
};

export type LightspeedRetailSearchpromotionsFilter = {
	/** name of the filter field */
	field?: string | null;
	/** value of the filter field */
	value?: string | null;
};

export type LightspeedRetailSearchpromotionsPromoCode = {
	/** Code for use in the promotion. */
	code?: string | null;
	/** Time the code was created. */
	created_at?: string | null;
	created_user?: LightspeedRetailSearchpromotionsPromoCodeUser | null;
	/** Created User ID. */
	created_user_id?: string | null;
	/** Name of the group. */
	group_name?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Redemption limit for this promotion. */
	limit?: number | null;
	/** Promotion ID. */
	promotion_id?: string | null;
	/** Number of times this code has been redeemed. */
	redeemed?: number | null;
};

export type LightspeedRetailSearchpromotionsPromoCodeUser = {
	/** Full user's name to be used for display in the UI. */
	display_name?: string | null;
	/** User's email address. */
	email?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** URL of the default-sized user's avatar. */
	image_source?: string | null;
	images?: LightspeedRetailSearchpromotionsUserImages | null;
	/** User's username used for login. */
	username?: string | null;
};

export type LightspeedRetailSearchpromotionsPromotionCollection = {
	data?: Array<LightspeedRetailSearchpromotionsPromotionResponse> | null;
};

export type LightspeedRetailSearchpromotionsPromotionPromoCodeSummary = {
	/** The redeemed amount */
	redeemed_amount?: number | null;
	/** The total for the promo code */
	total_promo_code?: number | null;
} | null;

/** A Promotion defines rules and actions for discounting products as part of a sales promotion. */
export type LightspeedRetailSearchpromotionsPromotionResponse = {
	action?: LightspeedRetailSearchpromotionsAction | null;
	/** A list of promo codes to associate with this promotion. */
	add_promo_code?: Array<LightspeedRetailSearchpromotionsPromoCode> | null;
	/** A list of channels for the promotion. Can be `Register`, `Ecommerce`. */
	channels?: Array<string> | null;
	/** Whether this promotion can be combined with an online coupon. */
	combinable_with_coupon?: boolean | null;
	condition?: LightspeedRetailSearchpromotionsCondition | null;
	/** A list of customer group IDs for the promotion. */
	customer_group_ids?: Array<string> | null;
	/** A short description for the promotion. */
	description?: string | null;
	/** The time the promotion ends, in UTC, e.g. `2006-01-02T15:04:05` (no timezone suffix). */
	end_time?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The loyalty multiplier for the promotion. */
	loyalty_multiplier?: number | null;
	/** The name of the promotion. */
	name?: string | null;
	/** A list of online channel IDs for the promotion. */
	online_channel_ids?: Array<string> | null;
	/** A list of outlet IDs for the promotion. */
	outlet_ids?: Array<string> | null;
	promo_code_summary?: LightspeedRetailSearchpromotionsPromotionPromoCodeSummary | null;
	recurring_promotion?: LightspeedRetailSearchpromotionsRecurringPromotion | null;
	/** Whether this promotion is shown as part of potential promotions. */
	show_potential?: boolean | null;
	/** The time the promotion begins, in UTC, e.g. `2006-01-02T15:04:05` (no timezone suffix). */
	start_time?: string | null;
	/** The status of the promotion. */
	status?: string | null;
	/** Whether or not this promotion uses promo codes. */
	use_promo_code?: boolean | null;
};

export type LightspeedRetailSearchpromotionsRecurringPromotion = {
	/** The time the recurring promotion ends. */
	end_time?: string | null;
	/** Recurring Promotion ID. */
	id?: string | null;
	/** The occurrence type of the recurring promotion. */
	occurrence_type?: string | null;
	/** A list of the promotion occurrences. */
	recurring_promotion_occurrences?: Array<LightspeedRetailSearchpromotionsRecurringPromotionOccurrence> | null;
	/** The time the recurring promotion begins. */
	start_time?: string | null;
} | null;

export type LightspeedRetailSearchpromotionsRecurringPromotionOccurrence = {
	/** The day of week of the recurring promotion. */
	day_of_week?: string | null;
	/** Recurring Promotion occurrence ID. */
	id?: string | null;
};

/** On object containing URLs for different sizes of the user’s avatar. */
export type LightspeedRetailSearchpromotionsUserImages = {
	original?: string | null;
	sl?: string | null;
	sm?: string | null;
	ss?: string | null;
	st?: string | null;
	standard?: string | null;
	thumb?: string | null;
} | null;

export type LightspeedRetailSetcustomercontactchannelsContactChannel = {
	/** The identifier of the contact channel. */
	id?: string | null;
	/** Whether this is the default channel for its `type`. */
	is_default?: boolean | null;
	/** Optional free-text note. Omitted when not set. */
	note?: string | null;
	/** Position of the channel in ordered listings. */
	sort_order?: number | null;
	type?: LightspeedRetailSetcustomercontactchannelsContactChannelType | null;
	/** The contact value, such as an email address, phone number or profile URL. For social network types the value is normalized before it is stored, so it can differ from the submitted one. */
	value?: string | null;
};

export type LightspeedRetailSetcustomercontactchannelsContactChannelCollection =
	{
		data?: Array<LightspeedRetailSetcustomercontactchannelsContactChannel> | null;
	};

/** The kind of contact channel. */
export type LightspeedRetailSetcustomercontactchannelsContactChannelType =
	string;

/** The value of a custom field on an entity. */
export type LightspeedRetailSetcustomfieldvaluesCustomFieldValue = {
	boolean_value?: boolean | null;
	/** The ID of the custom field definition associated with this value. */
	definition_id?: string | null;
	integer_value?: number | null;
	name?: string | null;
	string_value?: string | null;
	title?: string | null;
	/** The type of the value to be stored using this custom field. */
	type?: string | null;
};

/** The fields returned by the custom field value list API. */
export type LightspeedRetailSetcustomfieldvaluesCustomFieldValueCollection = {
	/** An array of Custom Field Values. */
	data?: Array<LightspeedRetailSetcustomfieldvaluesCustomFieldValue> | null;
};

export type LightspeedRetailSetdefaultcustomercontactchannelContactChannel = {
	/** The identifier of the contact channel. */
	id?: string | null;
	/** Whether this is the default channel for its `type`. */
	is_default?: boolean | null;
	/** Optional free-text note. Omitted when not set. */
	note?: string | null;
	/** Position of the channel in ordered listings. */
	sort_order?: number | null;
	type?: LightspeedRetailSetdefaultcustomercontactchannelContactChannelType | null;
	/** The contact value, such as an email address, phone number or profile URL. For social network types the value is normalized before it is stored, so it can differ from the submitted one. */
	value?: string | null;
};

export type LightspeedRetailSetdefaultcustomercontactchannelContactChannelResponse =
	{
		data?: LightspeedRetailSetdefaultcustomercontactchannelContactChannel | null;
	};

/** The kind of contact channel. */
export type LightspeedRetailSetdefaultcustomercontactchannelContactChannelType =
	string;

export type LightspeedRetailSetimagepositionImage = {
	/** Auto-generated object ID. */
	id?: string | null;
	/** Position of the image in collection of images associated with a product. */
	position?: number | null;
	/** The ID of the product this image is associated with. */
	product_id?: string | null;
	/** Status if the image upload processing. Can be `processing`, `uploaded`, `error`. */
	status?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailSetimagepositionImageResponse = {
	data?: LightspeedRetailSetimagepositionImage | null;
};

/** A reorder point entry returned by the upsert endpoint. */
export type LightspeedRetailSetreorderpointsReorderPointEntry = {
	/** The reorder strategy in use for this product/outlet pair. */
	method?: string | null;
	/** The ID of the outlet the reorder point applies to. */
	outlet_id?: string | null;
	/** The ID of the product the reorder point applies to. */
	product_id?: string | null;
	/** The static quantity to order. Present only when `method` is `FIXED`. */
	reorder_amount?: number | null;
	/** The minimum inventory level below which a product is automatically suggested for reordering. */
	reorder_point?: number | null;
	/** The desired stock level to restore to when reordering. Present only when `method` is `MIN_MAX`. */
	reorder_target?: number | null;
};

/** The response wrapper for the reorder points upsert endpoint. */
export type LightspeedRetailSetreorderpointsReorderPointsCollection = {
	/** An array of upserted reorder point entries, in the same order as the request. */
	data?: Array<LightspeedRetailSetreorderpointsReorderPointEntry> | null;
};

/** The store credit balance and statistics for the customer */
export type LightspeedRetailStorecreditbalanceforcustomerStoreCreditCustomerBalance =
	{
		/** The customers store credit balance. */
		balance?: number | null;
		/** The customers public id. */
		customer_id?: string | null;
		/** Total amount of store credit issued to this customer. */
		total_credit_issued?: number | null;
		/** Total amount of store credit spent by this customer. */
		total_credit_redeemed?: number | null;
	};

/** The store credit report for a retailer. */
export type LightspeedRetailStorecreditreportStoreCreditReport = {
	/** The outstanding balance. */
	outstanding_balance?: number | null;
	/** The total credit issued. */
	total_value_issued?: number | null;
	/** The total value redeemed. */
	total_value_redeemed?: number | null;
};

/** The type, name, and configuration of a custom field. */
export type LightspeedRetailUpdateCustomFieldCustomFieldDefinition = {
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** Is this custom field be editable in the UI. */
	editable_in_ui?: boolean | null;
	/** The type of entity. */
	entity?: string | null;
	id?: string | null;
	name?: string | null;
	title?: string | null;
	/** The type of the value to be stored using this custom field. */
	type?: string | null;
	/** Is this custom field visible in the UI. */
	visible_in_ui?: boolean | null;
};

export type LightspeedRetailUpdateconsignmentbyidConsignment = {
	/** 11-28T19:02:15+00:00 (timestamp) - Consignment creation date. */
	consignment_date?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** 11-30T19:08:541+00:00 (timestamp) - Due date. */
	due_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Tue 29 Nov 2016 (string) - Consignment name. For orders, the note field in the UI will be the name value. */
	name?: string | null;
	/** A valid ID of an outlet where stock will be received. */
	outlet_id?: string | null;
	/** 11-30T19:08:541+00:00 (timestamp) - The date when consignment was received. */
	received_at?: string | null;
	/** Order number.+ `total_count_gain` (number) */
	reference?: string | null;
	/** A valid ID of an outlet where stock will come from. **Stock transfers only**. */
	source_outlet_id?: string | null;
	/** * Supplier Order: One of `OPEN`, `SENT`, `DISPATCHED`, `RECEIVED`, `CANCELLED` * Outlet Transfer: One of `OPEN`, `SENT`, `RECEIVED`, `CANCELLED` * Return Order: One of `OPEN`, `SENT`, `CANCELLED` * Stocktake: One of `STOCKTAKE_SCHEDULED`, `STOCKTAKE_IN_PROGRESS`,… */
	status?: string | null;
	/** a valid supplier ID. */
	supplier_id?: string | null;
	/** Supplier invoice number. */
	supplier_invoice?: string | null;
	/** The cost of items over the expected level. */
	total_cost_gain?: number | null;
	/** The cost of items below the expected level. */
	total_cost_loss?: number | null;
	/** The number of items over the expected level. */
	total_count_gain?: number | null;
	/** The number of items below the expected level. */
	total_count_loss?: number | null;
	/** One of `SUPPLIER`, `OUTLET`, `STOCKTAKE`, `RETURN`. */
	type?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailUpdateconsignmentbyidConsignmentResponse = {
	data?: LightspeedRetailUpdateconsignmentbyidConsignment | null;
};

export type LightspeedRetailUpdatecustomeraddressCustomerAddress = {
	/** Primary address line (street address, P.O. box, etc.). */
	address_line_1?: string | null;
	/** Secondary address line (apartment, suite, unit, building, floor, etc.). */
	address_line_2?: string | null;
	/** City or town name. */
	city?: string | null;
	/** ISO 3166-1 alpha-2 country code (e.g., US, NZ, AU). */
	country_code?: string | null;
	/** Full country name derived from the country code. */
	country_name?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** The unique identifier of the customer this address belongs to. */
	customer_id?: string | null;
	/** Auto-generated address ID. */
	id?: number | null;
	/** Postal code or ZIP code. */
	postcode?: string | null;
	/** State, province, or region name. */
	state?: string | null;
	/** State or province code. Required for US and CA. */
	state_code?: string | null;
	/** Suburb or district. */
	suburb?: string | null;
	/** The type of address. */
	type?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
};

export type LightspeedRetailUpdatecustomeraddressCustomerAddressResponse = {
	data?: LightspeedRetailUpdatecustomeraddressCustomerAddress | null;
};

export type LightspeedRetailUpdatecustomerbyidCustomer = {
	/** Customer's unpaid balance. */
	balance?: number | null;
	/** Company name. */
	company_name?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Custom field 1. Can be used to store random data. */
	custom_field_1?: string | null;
	/** Custom field 2. */
	custom_field_2?: string | null;
	/** Custom field 3. */
	custom_field_3?: string | null;
	/** Custom field 4. */
	custom_field_4?: string | null;
	/** Customer code used for claiming loyalty. */
	customer_code?: string | null;
	/** Customer group ID. */
	customer_group_id?: string | null;
	/** Birthday. */
	date_of_birth?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicates whether the customer opted out of email communications. */
	do_not_email?: boolean | null;
	/** Customer's email address. */
	email?: string | null;
	enable_loyalty?: boolean | null;
	/** Indicates whether the customer opted in to SMS communications. */
	enable_promotional_sms?: boolean | null;
	/** Fax no. */
	fax?: string | null;
	/** Customer's first name. */
	first_name?: string | null;
	/** Customer's gender. Can be `M`, `F` or null. */
	gender?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Customer 's last name. */
	last_name?: string | null;
	/** Customer's loyalty balance. */
	loyalty_balance?: number | null;
	/** Mobile phone no. */
	mobile?: string | null;
	/** Customers full name. **deprecated** */
	name?: string | null;
	/** Customer note. */
	note?: string | null;
	/** Customer's OnAccount Limit. */
	on_account_limit?: number | null;
	/** Phone no. */
	phone?: string | null;
	/** Physical address, line 1. */
	physical_address_1?: string | null;
	/** Physical address, line 2. */
	physical_address_2?: string | null;
	/** Physical address, city. */
	physical_city?: string | null;
	/** Physical address, country code. */
	physical_country_id?: string | null;
	/** Physical address, post code. */
	physical_postcode?: string | null;
	/** Physical address, state. */
	physical_state?: string | null;
	/** Physical address, suburb. */
	physical_suburb?: string | null;
	/** Postal address, line 1. */
	postal_address_1?: string | null;
	/** Postal address, line 2. */
	postal_address_2?: string | null;
	/** Postal address, city. */
	postal_city?: string | null;
	/** Postal address, country code. */
	postal_country_id?: string | null;
	/** Postal address, post code. */
	postal_postcode?: string | null;
	/** Postal address, state. */
	postal_state?: string | null;
	/** Postal address, suburb. */
	postal_suburb?: string | null;
	/** Customer's tax ID. */
	tax_id?: string | null;
	/** Twitter handle. */
	twitter?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
	/** Website URL. */
	website?: string | null;
	/** Customer's spending this year. */
	year_to_date?: number | null;
};

export type LightspeedRetailUpdatecustomerbyidCustomerResponse = {
	data?: LightspeedRetailUpdatecustomerbyidCustomer | null;
};

export type LightspeedRetailUpdatecustomercontactchannelContactChannel = {
	/** The identifier of the contact channel. */
	id?: string | null;
	/** Whether this is the default channel for its `type`. */
	is_default?: boolean | null;
	/** Optional free-text note. Omitted when not set. */
	note?: string | null;
	/** Position of the channel in ordered listings. */
	sort_order?: number | null;
	type?: LightspeedRetailUpdatecustomercontactchannelContactChannelType | null;
	/** The contact value, such as an email address, phone number or profile URL. For social network types the value is normalized before it is stored, so it can differ from the submitted one. */
	value?: string | null;
};

export type LightspeedRetailUpdatecustomercontactchannelContactChannelResponse =
	{
		data?: LightspeedRetailUpdatecustomercontactchannelContactChannel | null;
	};

/** The kind of contact channel. */
export type LightspeedRetailUpdatecustomercontactchannelContactChannelType =
	string;

export type LightspeedRetailUpdatecustomergroupCustomerGroup = {
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** The customer group identifier. */
	group_id?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The customer group name. */
	name?: string | null;
	/** The retailer identifier */
	retailer_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailUpdatecustomergroupCustomerGroupResponse = {
	data?: LightspeedRetailUpdatecustomergroupCustomerGroup | null;
};

/** A custom inventory adjustment reason that retailers can use when creating stock adjustments. */
export type LightspeedRetailUpdatecustominventoryadjustmentreasonCustomInventoryAdjustmentReason =
	{
		/** The creation timestamp in RFC 3339 format. */
		created_at?: string | null;
		/** Whether the reason can be selected when creating stock adjustments. */
		enabled?: boolean | null;
		/** Auto-generated object ID. */
		id?: string | null;
		/** `true` when the reason was created via the API; `false` when created via the X-Series UI. */
		is_from_external_source?: boolean | null;
		/** Display name of the reason. Unique within the retailer. Max 30 characters. */
		name?: string | null;
		/** Whether the reason can be used for positive (stock-in) or negative (stock-out) adjustments. */
		type?: string | null;
		/** The last update timestamp in RFC 3339 format. */
		updated_at?: string | null;
		/** Auto-incrementing object version number. */
		version?: number | null;
	};

/** A single custom inventory adjustment reason response. */
export type LightspeedRetailUpdatecustominventoryadjustmentreasonCustomInventoryAdjustmentReasonSingleton =
	{
		data?: LightspeedRetailUpdatecustominventoryadjustmentreasonCustomInventoryAdjustmentReason | null;
	};

export type LightspeedRetailUpdatepricebookproductsPriceBookProductsUpdateResponse =
	{
		data?: {
			/** Confirmation message that the request to add/update/delete PriceBookProducts was successful. */
			message?: string | null;
		} | null;
	};

export type LightspeedRetailUpdatepricebookproductswithputopPriceBookProductsUpdateResponse =
	{
		data?: {
			/** Confirmation message that the request to add/update/delete PriceBookProducts was successful. */
			message?: string | null;
		} | null;
	};

export type LightspeedRetailUpdatepricebookv3Attribute = {
	/** The key for the attribute. */
	key?: string | null;
	/** The value for the attribute. */
	value?: string | null;
};

export type LightspeedRetailUpdatepricebookv3CustomerGroup = {
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** The customer group identifier. */
	group_id?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The customer group name. */
	name?: string | null;
	/** The retailer identifier */
	retailer_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailUpdatepricebookv3Outlet = {
	/** The outlet attributes such as `low_stock_warning`, `disable_fbt_sell_screen`, `order_reference`, `order_reference_prefix`, `return_reference`, `return_reference_prefix`. An attribute is only returned once a value has been saved for the outlet. `disable_fbt_sell_screen` reflects the "Suggest… */
	attributes?: Array<LightspeedRetailUpdatepricebookv3Attribute> | null;
	/** Currency name. */
	currency?: string | null;
	/** Currency symbol. */
	currency_symbol?: string | null;
	/** Default tax id used for sales in this outlet. **deprecated** */
	default_tax_id?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicates whether prices in this outlet should be displayed as tax-inclusive. */
	display_prices?: string | null;
	/** Specified email for the outlet. */
	email?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Geographical latitude of the outlet. */
	latitude?: string | null;
	/** Geographical longitude of the outlet. */
	longitude?: string | null;
	/** The outlet name. */
	name?: string | null;
	/** Contact phone number for the outlet. */
	phone?: string | null;
	/** Physical address, line 1. */
	physical_address_1?: string | null;
	/** Physical address, line 2. */
	physical_address_2?: string | null;
	/** Physical address, city. */
	physical_city?: string | null;
	/** Physical address, country code. */
	physical_country_id?: string | null;
	/** Physical address, post code. */
	physical_postcode?: string | null;
	/** Physical address, state. */
	physical_state?: string | null;
	/** Physical address, suburb. */
	physical_suburb?: string | null;
	/** Outlet timezone. **read only** */
	time_zone?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

/** Online sales channel associated with a price book. */
export type LightspeedRetailUpdatepricebookv3PriceBookOnlineChannel = {
	/** Channel type. */
	channel_type?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Channel name. */
	name?: string | null;
	/** Associated register ID. */
	register_id?: string | null;
	/** Associated retailer ID. */
	retailer_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailUpdatepricebookv3PriceBookUpdateResponse = {
	data?: LightspeedRetailUpdatepricebookv3PriceBookUpdateResponseData | null;
};

export type LightspeedRetailUpdatepricebookv3PriceBookUpdateResponseData = {
	customer_groups?: Array<LightspeedRetailUpdatepricebookv3CustomerGroup> | null;
	id?: string | null;
	name?: string | null;
	online_channels?: Array<LightspeedRetailUpdatepricebookv3PriceBookOnlineChannel> | null;
	outlets?: Array<LightspeedRetailUpdatepricebookv3Outlet> | null;
	/** The promotion name. Omitted if none is set. */
	promotion_name?: string | null;
	purpose?: string | null;
	restrict_to_platform?: string | null;
	retailer_id?: string | null;
	type?: string | null;
	valid_from?: string | null;
	valid_to?: string | null;
};

export type LightspeedRetailUpdateproductinconsignmentConsignmentProduct = {
	/** The cost of the item. */
	cost?: string | null;
	/** Expected item count. */
	count?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** The deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Indicated whether the item was included via a filter. Can be `null`. For full count (no filters) always `true`. */
	is_included?: boolean | null;
	/** The ID of the product. */
	product_id?: string | null;
	/** The SKU of the product. */
	product_sku?: string | null;
	/** Observed item count. */
	received?: string | null;
	/** The status of the item. One of: `PENDING`, `SUCCESS`. */
	status?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Auto-incrementing object version number. */
	version?: number | null;
};

export type LightspeedRetailUpdateproductinconsignmentConsignmentProductCollection =
	{
		/** An array of consignment products. */
		data?: Array<LightspeedRetailUpdateproductinconsignmentConsignmentProduct> | null;
	};

export type LightspeedRetailUpdateproductinconsignmentConsignmentProductResponse =
	{
		data?: LightspeedRetailUpdateproductinconsignmentConsignmentProductCollection | null;
	};

/** Action triggered by a promotion. */
export type LightspeedRetailUpdatepromotionAction = {
	exclude?: Array<LightspeedRetailUpdatepromotionFilter> | null;
	include?: Array<LightspeedRetailUpdatepromotionFilter> | null;
	/** Maximum quantity, if required by the action type. */
	max_quantity?: number | null;
	/** Minimum quantity, if required by the action type. */
	min_quantity?: number | null;
	/** Quantity, if required by the action type. */
	quantity?: number | null;
	/** The type of action. */
	type?: string | null;
	/** Value associated with the action. */
	value?: number | null;
};

/** A condition to determine whether a promotion should apply to a sale. */
export type LightspeedRetailUpdatepromotionCondition = {
	exclude?: Array<LightspeedRetailUpdatepromotionFilter> | null;
	include?: Array<LightspeedRetailUpdatepromotionFilter> | null;
	/** Maximum quantity, if required by the condition type. */
	max_quantity?: number | null;
	/** Minimum price, if required by the condition type. */
	min_price?: number | null;
	/** Minimum quantity, if required by the condition type. */
	min_quantity?: number | null;
	/** Quantity, if required by the condition type. */
	quantity?: number | null;
	/** Condition type. */
	type?: string | null;
};

export type LightspeedRetailUpdatepromotionFilter = {
	/** name of the filter field */
	field?: string | null;
	/** value of the filter field */
	value?: string | null;
};

export type LightspeedRetailUpdatepromotionPromoCode = {
	/** Code for use in the promotion. */
	code?: string | null;
	/** Time the code was created. */
	created_at?: string | null;
	created_user?: LightspeedRetailUpdatepromotionPromoCodeUser | null;
	/** Created User ID. */
	created_user_id?: string | null;
	/** Name of the group. */
	group_name?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Redemption limit for this promotion. */
	limit?: number | null;
	/** Promotion ID. */
	promotion_id?: string | null;
	/** Number of times this code has been redeemed. */
	redeemed?: number | null;
};

export type LightspeedRetailUpdatepromotionPromoCodeUser = {
	/** Full user's name to be used for display in the UI. */
	display_name?: string | null;
	/** User's email address. */
	email?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** URL of the default-sized user's avatar. */
	image_source?: string | null;
	images?: LightspeedRetailUpdatepromotionUserImages | null;
	/** User's username used for login. */
	username?: string | null;
};

export type LightspeedRetailUpdatepromotionPromotionPromoCodeSummary = {
	/** The redeemed amount */
	redeemed_amount?: number | null;
	/** The total for the promo code */
	total_promo_code?: number | null;
} | null;

/** A Promotion defines rules and actions for discounting products as part of a sales promotion. */
export type LightspeedRetailUpdatepromotionPromotionResponse = {
	action?: LightspeedRetailUpdatepromotionAction | null;
	/** A list of promo codes to associate with this promotion. */
	add_promo_code?: Array<LightspeedRetailUpdatepromotionPromoCode> | null;
	/** A list of channels for the promotion. Can be `Register`, `Ecommerce`. */
	channels?: Array<string> | null;
	/** Whether this promotion can be combined with an online coupon. */
	combinable_with_coupon?: boolean | null;
	condition?: LightspeedRetailUpdatepromotionCondition | null;
	/** A list of customer group IDs for the promotion. */
	customer_group_ids?: Array<string> | null;
	/** A short description for the promotion. */
	description?: string | null;
	/** The time the promotion ends, in UTC, e.g. `2006-01-02T15:04:05` (no timezone suffix). */
	end_time?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The loyalty multiplier for the promotion. */
	loyalty_multiplier?: number | null;
	/** The name of the promotion. */
	name?: string | null;
	/** A list of online channel IDs for the promotion. */
	online_channel_ids?: Array<string> | null;
	/** A list of outlet IDs for the promotion. */
	outlet_ids?: Array<string> | null;
	promo_code_summary?: LightspeedRetailUpdatepromotionPromotionPromoCodeSummary | null;
	recurring_promotion?: LightspeedRetailUpdatepromotionRecurringPromotion | null;
	/** Whether this promotion is shown as part of potential promotions. */
	show_potential?: boolean | null;
	/** The time the promotion begins, in UTC, e.g. `2006-01-02T15:04:05` (no timezone suffix). */
	start_time?: string | null;
	/** The status of the promotion. */
	status?: string | null;
	/** Whether or not this promotion uses promo codes. */
	use_promo_code?: boolean | null;
};

export type LightspeedRetailUpdatepromotionRecurringPromotion = {
	/** The time the recurring promotion ends. */
	end_time?: string | null;
	/** Recurring Promotion ID. */
	id?: string | null;
	/** The occurrence type of the recurring promotion. */
	occurrence_type?: string | null;
	/** A list of the promotion occurrences. */
	recurring_promotion_occurrences?: Array<LightspeedRetailUpdatepromotionRecurringPromotionOccurrence> | null;
	/** The time the recurring promotion begins. */
	start_time?: string | null;
} | null;

export type LightspeedRetailUpdatepromotionRecurringPromotionOccurrence = {
	/** The day of week of the recurring promotion. */
	day_of_week?: string | null;
	/** Recurring Promotion occurrence ID. */
	id?: string | null;
};

/** On object containing URLs for different sizes of the user’s avatar. */
export type LightspeedRetailUpdatepromotionUserImages = {
	original?: string | null;
	sl?: string | null;
	sm?: string | null;
	ss?: string | null;
	st?: string | null;
	standard?: string | null;
	thumb?: string | null;
} | null;

export type LightspeedRetailUpdatesaleCustomizationFile = {
	/** The name of the file. */
	filename?: string | null;
	/** The ID of the file. */
	id?: string | null;
	/** Storage provider of the file. */
	provider?: string | null;
	/** Size of the file in bytes. */
	size?: number | null;
};

export type LightspeedRetailUpdatesaleEcomCustomCharge = {
	/** Display name of eCom custom charge. */
	name?: string | null;
	/** Unique identifier of eCom custom charge type. */
	source_id?: string | null;
	/** Collection of tax components associated with specific eCom custom charge. */
	tax_components?: Array<LightspeedRetailUpdatesaleEcomCustomChargeTaxComponent> | null;
	/** Tax exclusive amount for specific eCom custom charge. */
	total?: number | null;
	/** Tax inclusive amount for specific eCom custom charge. */
	total_incl?: number | null;
	/** Total tax for specific eCom custom charge. */
	total_tax?: number | null;
};

export type LightspeedRetailUpdatesaleEcomCustomChargeTaxComponent = {
	/** Tax rate ID. */
	rate_id?: string | null;
	/** Tax total. */
	total_tax?: string | null;
};

export type LightspeedRetailUpdatesaleIntegrationSource = {
	/** Integration source ID. */
	id?: string | null;
	/** Integration source type. */
	type?: string | null;
};

export type LightspeedRetailUpdatesaleLineItemAttribute = {
	/** Attribute name. (`line_note` for a line item note.) */
	name?: string | null;
	/** Attribute value. (For `line_note`, the string value of the line_item note.) */
	value?: string | null;
};

export type LightspeedRetailUpdatesaleLineItemCustomization = {
	/** The field type of the customization. */
	field_type?: string | null;
	/** Files attached to this customization. */
	files?: Array<LightspeedRetailUpdatesaleCustomizationFile> | null;
	/** The ID of the customization. */
	id?: string | null;
	/** The name of the customization. */
	name?: string | null;
	/** The value of the customization. */
	value?: string | null;
};

export type LightspeedRetailUpdatesaleLineItemProductDetails = {
	/** The handle of the product associated with this line item. */
	handle?: string | null;
	/** The ID of the product associated with this line item. */
	id?: string | null;
	/** The name of the product associated with this line item. */
	name?: string | null;
	/** The SKU of the product associated with this line item. */
	sku?: string | null;
};

export type LightspeedRetailUpdatesaleLineItemPromotion = {
	/** Promotion discount amount. */
	amount?: number | null;
	/** Promotion ID. */
	id?: string | null;
	/** Promotion name. */
	name?: string | null;
	/** Promo code used. */
	promo_code?: string | null;
	/** Promo code ID. */
	promo_code_id?: string | null;
};

export type LightspeedRetailUpdatesaleLineItemResponseMetadata = {
	/** Indicates whether the price was overridden, preventing recalculation of the total price based on the price from the database. */
	is_price_override?: boolean | null;
	/** Indicates whether the retail price is tax inclusive. */
	is_retail_price_tax_inclusive?: boolean | null;
	/** Order of the line item in the sale. */
	sequence?: number | null;
	/** Tax components for this line item. */
	tax_components?: Array<LightspeedRetailUpdatesaleLineItemTaxComponentResponse> | null;
};

export type LightspeedRetailUpdatesaleLineItemResponsePricing = {
	/** Unit cost for the line item. */
	cost?: number | null;
	/** Total cost for the line item (`cost` × `quantity`). */
	cost_total?: number | null;
	/** Discount value of the line item. */
	discount?: number | null;
	/** Total discount for the line item (`discount` × `quantity`). */
	discount_total?: number | null;
	/** The value that should be added to associated customer's loyalty balance. */
	loyalty_amount?: number | null;
	/** Total loyalty value for the line item (`loyalty_amount` × `quantity`). */
	loyalty_amount_total?: number | null;
	/** Unit price of the line item. */
	price?: number | null;
	/** Total price for the line item. */
	total?: number | null;
};

export type LightspeedRetailUpdatesaleLineItemResponseSource = {
	/** The ID of the register which was used to add this line item to the sale. */
	register_id?: string | null;
};

export type LightspeedRetailUpdatesaleLineItemResponseTax = {
	/** The unit tax value associated with this line item. */
	amount?: number | null;
	/** The ID of the tax associated with this line item. */
	id?: string | null;
	/** The name of the tax associated with this line item. */
	name?: string | null;
	/** The rate of the tax associated with this line item. */
	rate?: number | null;
	/** Total tax value. */
	total?: number | null;
};

export type LightspeedRetailUpdatesaleLineItemReturn = {
	/** Indicates whether this line item is a return. */
	is_return?: boolean | null;
	/** Return reason. */
	reason?: string | null;
};

export type LightspeedRetailUpdatesaleLineItemSurcharge = {
	/** Collection of tax components associated with the surcharge. */
	tax_components?: Array<LightspeedRetailUpdatesaleLineItemTaxComponentResponse> | null;
	/** Tax exclusive surcharge amount for a specific payment. */
	value?: number | null;
};

export type LightspeedRetailUpdatesaleLineItemTaxComponentResponse = {
	/** Tax rate ID. */
	rate_id?: string | null;
	/** Tax total. */
	total_tax?: number | null;
};

export type LightspeedRetailUpdatesalePaymentExternalApplication = {
	/** ID of the external application. */
	application_id?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** ID from the external application. */
	external_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
};

/** External attributes for the payment. Additional dynamic keys may be present. */
export type LightspeedRetailUpdatesalePaymentExternalAttribute = {
	/** Last 4 digits of the card. */
	card_last_four_digits?: string | null;
	/** Source of the external attribute. */
	source?: string | null;
	/** Transaction ID from the external system. */
	transaction_id?: string | null;
};

export type LightspeedRetailUpdatesalePaymentIntegration = {
	/** Last 4 digits of the card. */
	card_last4?: string | null;
	/** Whether the payment is authorized. */
	is_authorized?: boolean | null;
	/** Receipt number from the payment integration. */
	receipt_number?: string | null;
	source?: LightspeedRetailUpdatesaleIntegrationSource | null;
	/** Transaction ID from the payment integration. */
	transaction_id?: string | null;
};

export type LightspeedRetailUpdatesalePaymentResponseMetadata = {
	/** Register open sequence ID. */
	register_open_sequence_id?: string | null;
};

export type LightspeedRetailUpdatesalePaymentResponseSource = {
	/** Integrator-derived payment source ID. Non-null when the integrator provides a transaction ID. */
	id?: string | null;
	/** A valid outlet ID. */
	outlet_id?: string | null;
	/** The ID of the register used to add this payment to the sale. */
	register_id?: string | null;
};

export type LightspeedRetailUpdatesalePaymentSurcharge = {
	/** Surcharge amount. */
	amount?: number | null;
	/** Specifies the rule of the surcharge to be applied. */
	rule?: string | null;
};

export type LightspeedRetailUpdatesalePaymentTypeDetails = {
	/** Payment type id to be used for the payment. */
	config_id?: string | null;
	/** **internal** Global payment type ID. Irrelevant for external use. */
	id?: string | null;
	/** The label of the payment type. */
	label?: string | null;
	/** The name of the payment type. */
	name?: string | null;
};

/** Sale object */
export type LightspeedRetailUpdatesaleSale = {
	_metadata?:
		| (
				| LightspeedRetailUpdatesaleSaleResponseMetadata
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** Collection of aggregated adjustments. */
	adjustments?: Array<LightspeedRetailUpdatesaleSaleResponseAdjustment> | null;
	/** Attributes for this sale. */
	attributes?: Array<string> | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** The ID of the customer associated with this sale. */
	customer_id?: string | null;
	/** Sale timestamp in UTC. */
	date?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** Collection of eCom custom charges associated with the sale. */
	ecom_custom_charges?: Array<LightspeedRetailUpdatesaleEcomCustomCharge> | null;
	/** External applications associated with the sale. */
	external_applications?: Array<LightspeedRetailUpdatesaleSaleExternalApplication> | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** Invoice number which if provided, should use the prefix and suffix defined for the register. */
	invoice_number?: string | null;
	/** Collection of line items. */
	line_items?: Array<LightspeedRetailUpdatesaleSaleResponseLineItem> | null;
	/** Sale Note. */
	note?: string | null;
	/** Collection of payments. */
	payments?: Array<LightspeedRetailUpdatesaleSaleResponsePayment> | null;
	/** The receipt number for the sale. */
	receipt_number?: string | null;
	return?:
		| (
				| LightspeedRetailUpdatesaleSaleReturn
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** Short, unique code used for loyalty tracking purposes. */
	short_code?: string | null;
	source?:
		| (
				| LightspeedRetailUpdatesaleSaleResponseSource
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** State of the sale. */
	state?: string | null;
	/** Collection of taxes. */
	taxes?: Array<LightspeedRetailUpdatesaleSaleResponseTax> | null;
	totals?: LightspeedRetailUpdatesaleSaleTotals | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
};

export type LightspeedRetailUpdatesaleSaleAuthor = {
	/** The ID of the user (cashier) who created the sale. */
	id?: string | null;
	/** The username of the user who created the sale. */
	name?: string | null;
};

export type LightspeedRetailUpdatesaleSaleExternalApplication = {
	/** ID of the external application. */
	application_id?: string | null;
	/** Creation timestamp in UTC. */
	created_at?: string | null;
	/** ID from the external application. */
	external_id?: string | null;
	/** Last update timestamp in UTC. */
	updated_at?: string | null;
	/** Version of the external application record. */
	version?: number | null;
};

export type LightspeedRetailUpdatesaleSaleResponse = {
	data?: LightspeedRetailUpdatesaleSale | null;
};

/** Sale-level adjustment totals compounded by adjustment type. E-commerce custom charge adjustments are returned separately in `ecom_custom_charges`. */
export type LightspeedRetailUpdatesaleSaleResponseAdjustment = {
	/** The adjustment type, such as `NON_CASH_FEE` or `SURCHARGE`. */
	adjustment_type?: string | null;
	/** Display name from the first adjustment in the compounded adjustment group. */
	name?: string | null;
	/** Tax component totals for this adjustment group. */
	tax_components?: Array<LightspeedRetailUpdatesaleLineItemTaxComponentResponse> | null;
	/** Sum of fixed, non-each adjustment values for this credit or debit adjustment group. */
	total?: number | null;
};

export type LightspeedRetailUpdatesaleSaleResponseLineItem = {
	_metadata?:
		| (
				| LightspeedRetailUpdatesaleLineItemResponseMetadata
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** Additional line item attributes. */
	attributes?: Array<LightspeedRetailUpdatesaleLineItemAttribute> | null;
	/** Product customizations for this line item. */
	customizations?: Array<LightspeedRetailUpdatesaleLineItemCustomization> | null;
	/** Gift card number if this line item is a gift card. */
	gift_card_number?: string | null;
	/** The ID of this line item. */
	id?: string | null;
	/** Line item note. */
	note?: string | null;
	pricing?: LightspeedRetailUpdatesaleLineItemResponsePricing | null;
	product?: LightspeedRetailUpdatesaleLineItemProductDetails | null;
	/** Promotions applied to this line item. */
	promotions?: Array<LightspeedRetailUpdatesaleLineItemPromotion> | null;
	/** Quantity of products for the line item. */
	quantity?: number | null;
	return?:
		| (
				| LightspeedRetailUpdatesaleLineItemReturn
				| Record<string, LightspeedRetailJsonValue>
				| null
		  )
		| null;
	/** The ID of the salesperson associated with this line item. Salesperson IDs can be retrieved from the /api/{version}/users endpoint. Only needed when this line item is not sold by current login user. */
	salesperson_id?: string | null;
	source?: LightspeedRetailUpdatesaleLineItemResponseSource | null;
	/** If defined as `CONFIRMED` for pending sales, the line item will be added as **read-only**. */
	status?: string | null;
	/** Collection of surcharges associated with the line item. */
	surcharges?: Array<LightspeedRetailUpdatesaleLineItemSurcharge> | null;
	tax?: LightspeedRetailUpdatesaleLineItemResponseTax | null;
};

export type LightspeedRetailUpdatesaleSaleResponseMetadata = {
	/** The sequence ID of the register open at the time the sale was completed. */
	complete_open_sequence_id?: string | null;
	/** Whether the sale has unsynced on-account payments. */
	has_unsynced_on_account_payments?: boolean | null;
	/** Market ID. */
	market_id?: string | null;
	/** Whether revenue has been recognised. */
	revenue_recognised?: boolean | null;
	/** Whether revenue recognition feature is enabled. */
	revenue_recognition_feature?: boolean | null;
	/** Monotonically increasing version number of the sale. */
	version?: number | null;
	/** Xero invoice reference ID. Only editable for `ONACCOUNT` sales. */
	xero_reference?: string | null;
};

export type LightspeedRetailUpdatesaleSaleResponsePayment = {
	_metadata?: LightspeedRetailUpdatesalePaymentResponseMetadata | null;
	/** Payment amount. */
	amount?: number | null;
	/** The ID of the billing address associated with this payment. */
	billing_address_id?: string | null;
	/** Payment date in UTC. */
	date?: string | null;
	/** Deletion timestamp in UTC. */
	deleted_at?: string | null;
	/** External applications associated with the payment. */
	external_applications?: Array<LightspeedRetailUpdatesalePaymentExternalApplication> | null;
	/** External attributes for the payment. */
	external_attributes?: Array<LightspeedRetailUpdatesalePaymentExternalAttribute> | null;
	/** Auto-generated payment ID. */
	id?: string | null;
	/** Payment integration details. */
	integrations?: Array<LightspeedRetailUpdatesalePaymentIntegration> | null;
	source?: LightspeedRetailUpdatesalePaymentResponseSource | null;
	surcharge?: LightspeedRetailUpdatesalePaymentSurcharge | null;
	type?: LightspeedRetailUpdatesalePaymentTypeDetails | null;
};

export type LightspeedRetailUpdatesaleSaleResponseSource = {
	author?: LightspeedRetailUpdatesaleSaleAuthor | null;
	/** The ID of the sale on the client side or another system where the sale was originally created. */
	id?: string | null;
	/** The ID of the outlet where the sale was created. */
	outlet_id?: string | null;
	/** The ID of the register where the sale was created. */
	register_id?: string | null;
	/** This is the identifier of the 3rd party system that the `source_id` is associated with. 'Xero' or 'Magento' would be examples. */
	type?: string | null;
};

export type LightspeedRetailUpdatesaleSaleResponseTax = {
	/** Auto-generated object ID. */
	id?: string | null;
	/** The name of the tax. */
	name?: string | null;
	/** The rate of the tax. `0.1 = 10%`. */
	rate?: number | null;
	/** The total tax value for this tax. */
	tax?: number | null;
};

export type LightspeedRetailUpdatesaleSaleReturn = {
	/** Indicates whether this sale is a return. */
	is_return?: boolean | null;
	/** Reference ID to a different sale if this sale was created as a return. */
	original_sale_id?: string | null;
	/** IDs of return sales created from this sale. */
	return_sale_ids?: Array<string> | null;
} | null;

export type LightspeedRetailUpdatesaleSaleTotals = {
	/** Total loyalty value for this sale. */
	loyalty?: number | null;
	/** Total price for this sale, tax exclusive. */
	price?: number | null;
	/** Total price for this sale, tax inclusive. */
	price_incl_tax?: number | null;
	/** Total surcharge value for this sale. */
	surcharge?: number | null;
	/** Total tax value for this sale. */
	tax?: number | null;
};

/** Details of a custom service status assigned to a service order. */
export type LightspeedRetailUpdateservicestatusServiceStatusDetails = {
	/** The date and time the status was created. */
	created_at?: string | null;
	/** Human-readable name of the status. */
	display_name?: string | null;
	/** The order in which this status appears in the UI. Null if not set. */
	display_order?: number | null;
	/** The unique ID of the status. */
	id?: string | null;
	/** The retailer this status belongs to. */
	retailer_id?: string | null;
	/** The underlying key mapping this status to a system status (e.g. NEW, IN_PROGRESS). */
	status_key?: string | null;
	/** Whether this is a system-managed default status. */
	system_default?: boolean | null;
	/** The date and time the status was last updated. */
	updated_at?: string | null;
} | null;

export type LightspeedRetailUpdatevariantattributeVariantAttributeUpdateResponse =
	{
		data?: {
			id?: string | null;
			name?: string | null;
		} | null;
	};

/** A gift card with monetary values represented as strings for precision. */
export type LightspeedRetailVoidgiftcardbyidGiftCard = {
	/** The balance of the gift card, represented as a string for precision. */
	balance?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** The expiry timestamp in UTC. */
	expires_at?: string | null;
	/** An array of Gift Card Transactions. */
	gift_card_transactions?: Array<LightspeedRetailVoidgiftcardbyidGiftCardTransaction> | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The gift card number. */
	number?: string | null;
	/** The ID of the sale associated with the gift card creation, if it was created through a register sale. Null if the gift card was created directly via the API. */
	sale_id?: string | null;
	/** The source system where the gift card was created (e.g. x-series, e-series). */
	sale_source?: string | null;
	/** The gift card status. */
	status?: string | null;
	/** The amount redeemed with this gift card, represented as a string for precision. */
	total_redeemed?: string | null;
	/** The amount loaded onto this gift card during activation or reloading, represented as a string for precision. */
	total_sold?: string | null;
};

/** A single gift card response. */
export type LightspeedRetailVoidgiftcardbyidGiftCardSingleton = {
	data?: LightspeedRetailVoidgiftcardbyidGiftCard | null;
};

/** A gift card transaction with the amount represented as a string for precision. */
export type LightspeedRetailVoidgiftcardbyidGiftCardTransaction = {
	/** The transaction amount, represented as a string for precision. */
	amount?: string | null;
	/** The client id is a unique transaction identifier. The client must provide this and is normally the transaction id from the client system. */
	client_id?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The source of the transaction. */
	source?: string | null;
	/** The source id is a unique identifier for the transaction in the source system. */
	source_id?: string | null;
	/** The type of transaction. */
	type?: string | null;
	/** The user id associated with the transaction. */
	user_id?: string | null;
};

/** A gift card with monetary values represented as strings for precision. */
export type LightspeedRetailVoidgiftcardbynumberGiftCard = {
	/** The balance of the gift card, represented as a string for precision. */
	balance?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** The expiry timestamp in UTC. */
	expires_at?: string | null;
	/** An array of Gift Card Transactions. */
	gift_card_transactions?: Array<LightspeedRetailVoidgiftcardbynumberGiftCardTransaction> | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The gift card number. */
	number?: string | null;
	/** The ID of the sale associated with the gift card creation, if it was created through a register sale. Null if the gift card was created directly via the API. */
	sale_id?: string | null;
	/** The source system where the gift card was created (e.g. x-series, e-series). */
	sale_source?: string | null;
	/** The gift card status. */
	status?: string | null;
	/** The amount redeemed with this gift card, represented as a string for precision. */
	total_redeemed?: string | null;
	/** The amount loaded onto this gift card during activation or reloading, represented as a string for precision. */
	total_sold?: string | null;
};

/** A single gift card response. */
export type LightspeedRetailVoidgiftcardbynumberGiftCardSingleton = {
	data?: LightspeedRetailVoidgiftcardbynumberGiftCard | null;
};

/** A gift card transaction with the amount represented as a string for precision. */
export type LightspeedRetailVoidgiftcardbynumberGiftCardTransaction = {
	/** The transaction amount, represented as a string for precision. */
	amount?: string | null;
	/** The client id is a unique transaction identifier. The client must provide this and is normally the transaction id from the client system. */
	client_id?: string | null;
	/** The creation timestamp in UTC. */
	created_at?: string | null;
	/** Auto-generated object ID. */
	id?: string | null;
	/** The source of the transaction. */
	source?: string | null;
	/** The source id is a unique identifier for the transaction in the source system. */
	source_id?: string | null;
	/** The type of transaction. */
	type?: string | null;
	/** The user id associated with the transaction. */
	user_id?: string | null;
};

export type LightspeedRetailOperationInputs = {
	'auditlogEvents.list': {
		/** The maximum number of events to return per page. Defaults to 100. Values above 1,000 are capped at 1,000. */
		page_size?: number;
		/** The number of objects to skip. */
		offset?: number;
		/** The inclusive lower bound for `occurred_at`. Use a UTC timestamp in `YYYY-MM-DDTHH:mm:ss` format without a timezone suffix. Invalid values are ignored. */
		from?: string;
		/** The inclusive upper bound for `occurred_at`. Use a UTC timestamp in `YYYY-MM-DDTHH:mm:ss` format without a timezone suffix. Invalid values are ignored. */
		to?: string;
		/** Sorts results by `occurred_at`. Use `asc` or `ASC` for ascending order. If omitted or set to any other value, results are sorted in descending order. */
		order?: string;
		/** The `id` of the user to filter the events by. */
		user_id?: string;
		/** The `type` of the events to be filtered for the response. */
		type?: string;
	};
	'brands.create': {
		/** The brand description. */
		description?: string;
		/** The Brand name. */
		name: string;
	};
	'brands.delete': {
		/** The brand id. */
		brand_id: string;
	};
	'brands.get': {
		/** The brand id */
		brand_id: string;
	};
	'brands.list': {
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Indicates whether deleted items should be included in the response. */
		deleted?: boolean;
	};
	'brands.update': {
		/** The brand id. */
		brand_id: string;
		/** The brand description. */
		description?: string;
		/** The Brand name. */
		name: string;
	};
	'buttonLayouts.get': {
		/** UUID of the button layout */
		id: string;
	};
	'buttonLayouts.list': {
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Indicates whether deleted items should be included in the response. */
		deleted?: boolean;
	};
	'channelRequests.get': {
		/** The request log id */
		request_id: string;
	};
	'channelRequests.getsinglerequesttext': {
		/** The request log id */
		request_id: string;
	};
	'channelRequests.list': {
		/** Limit the requests to 1 or more status codes. */
		status_code?: string;
		/** Limit the requests to 1 or more request methods. */
		request_method?: string;
		/** Limit requests to before this RFC3339 date. */
		occurred_before?: string;
		/** Limit requests to after this RFC3339 date. */
		occurred_after?: string;
		/** Limit requests to those with status codes less than this value. */
		status_code_before?: string;
		/** Limit requests to those with status codes greater than this value. */
		status_code_after?: string;
		/** If provided, request logs will be limited to the supplied channel id. If no id is provided, only requests logged with no channel id will be returned. Requests with no channel id indicate requests made during the setup process. */
		channel_id?: string;
	};
	'channels.list': Record<string, never>;
	'consignments.create': {
		data: LightspeedRetailCreateconsignmentConsignmentInput;
	};
	'consignments.createBulk': {
		/** The consignment id */
		consignment_id: string;
		body: Array<LightspeedRetailCreateorupdateconsignmentproductsConsignmentProductInput>;
	};
	'consignments.createProducts': {
		/** The consignment id */
		consignment_id: string;
		data: LightspeedRetailCreateconsignmentproductConsignmentProductInput;
	};
	'consignments.delete': {
		/** The consignment id */
		consignment_id: string;
	};
	'consignments.deleteProducts': {
		/** The consignment id to be updated. */
		consignment_id: string;
		/** The product id of the product to be added to the consignment. */
		id: string;
	};
	'consignments.get': {
		/** The consignment id */
		consignment_id: string;
	};
	'consignments.list': {
		/** The consignment type to search for. */
		type?: 'SUPPLIER' | 'OUTLET' | 'STOCKTAKE' | 'RETURN';
		/** The consignment status to search for. */
		status?:
			| 'OPEN'
			| 'SENT'
			| 'DISPATCHED'
			| 'RECEIVED'
			| 'STOCKTAKE_IN_PROGRESS'
			| 'STOCKTAKE_SCHEDULED'
			| 'STOCKTAKE_IN_PROGRESS_PROCESSED'
			| 'STOCKTAKE_COMPLETE'
			| 'CLOSED'
			| 'CANCELLED';
		/** Filter response by the ID of the outlet associated with the consignments. */
		outlet_id?: string;
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
	};
	'consignments.listProducts': {
		/** The consignment id */
		consignment_id: string;
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
	};
	'consignments.listTotals': {
		/** The consignment id */
		consignment_id: string;
	};
	'consignments.update': {
		/** The consignment id */
		consignment_id: string;
		data: LightspeedRetailUpdateconsignmentbyidConsignmentInput;
	};
	'consignments.updateProducts': {
		/** The consignment id to be updated. */
		consignment_id: string;
		/** The product id of the product to be added to the consignment. */
		id: string;
		data: LightspeedRetailUpdateproductinconsignmentConsignmentProductInput;
	};
	'customInventoryAdjustmentReasons.create': {
		/** Whether the reason can be selected when creating stock adjustments. */
		enabled: boolean;
		/** Display name of the reason. Must be unique within the retailer. Max 30 characters. */
		name: string;
		/** Whether the reason applies to positive (stock-in) or negative (stock-out) adjustments. */
		type: 'POSITIVE' | 'NEGATIVE';
	};
	'customInventoryAdjustmentReasons.list': {
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Return records with a version greater than this value. */
		after?: number;
		/** Return records with a version less than this value. */
		before?: number;
	};
	'customInventoryAdjustmentReasons.update': {
		/** The ID of the custom inventory adjustment reason to update. */
		'custom-reason-id': string;
		/** Whether the reason can be selected when creating stock adjustments. */
		enabled?: boolean;
		/** New display name. Must remain unique within the retailer. Max 30 characters. */
		name?: string;
	};
	'customerGroups.create': {
		/** Creation timestamp in UTC. */
		created_at?: string;
		/** Deletion timestamp in UTC. */
		deleted_at?: string | null;
		/** The customer group identifier. */
		group_id?: string;
		/** Auto-generated object ID. */
		id?: string;
		/** The customer group name. */
		name: string;
		/** The retailer identifier */
		retailer_id?: string;
		/** Last update timestamp in UTC. */
		updated_at?: string;
		/** Auto-incrementing object version number. */
		version?: number;
	};
	'customerGroups.createCustomers': {
		/** The customer group id */
		customer_group_id: string;
		customer_ids: Array<string>;
	};
	'customerGroups.deleteManyCustomers': {
		/** The customer group id */
		customer_group_id: string;
		customer_ids?: Array<string>;
	};
	'customerGroups.get': {
		/** The customer group id */
		id: string;
	};
	'customerGroups.list': {
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Indicates whether deleted items should be included in the response. */
		deleted?: boolean;
	};
	'customerGroups.listCustomers': {
		/** The customer group id */
		customer_group_id: string;
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
	};
	'customerGroups.update': {
		/** The customer group id */
		id: string;
		/** Creation timestamp in UTC. */
		created_at?: string;
		/** Deletion timestamp in UTC. */
		deleted_at?: string | null;
		/** The customer group identifier. */
		group_id?: string;
		/** The customer group name. */
		name: string;
		/** The retailer identifier */
		retailer_id?: string;
		/** Last update timestamp in UTC. */
		updated_at?: string;
		/** Auto-incrementing object version number. */
		version?: number;
	};
	'customerTaxes.createBulk': {
		customer_tax: Array<{
			/** Valid customer ID */
			customer_id: string;
			/** Valid tax ID or null to remove tax assignment */
			tax_id: string | null;
		}>;
	};
	'customerTaxes.list': {
		/** The customer ID for which to return the tax assignment. */
		customer_id?: string;
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Indicates whether deleted assignments should be included in the response. */
		deleted?: boolean;
	};
	'customers.create': {
		/** Company name. */
		company_name?: string | null;
		/** Custom field 1. Can be used to store random data. */
		custom_field_1?: string | null;
		/** Custom field 2. */
		custom_field_2?: string | null;
		/** Custom field 3. */
		custom_field_3?: string | null;
		/** Custom field 4. */
		custom_field_4?: string | null;
		/** Customer code used for claiming loyalty. */
		customer_code?: string;
		/** Customer group ID. */
		customer_group_id?: string;
		/** Birthday. */
		date_of_birth?: string;
		/** Indicates whether the customer opted out of email communications. */
		do_not_email?: boolean;
		/** Customer's email address. */
		email?: string | null;
		enable_loyalty?: boolean;
		/** Indicates whether the customer opted in to SMS communications. */
		enable_promotional_sms?: boolean;
		/** Fax no. */
		fax?: string | null;
		/** Customer's first name. */
		first_name: string | null;
		/** Customer's gender. Can be `M`, `F` or null. */
		gender?: string | null;
		/** Customer 's last name. */
		last_name: string | null;
		/** Mobile phone no. */
		mobile?: string | null;
		/** Customer note. */
		note?: string | null;
		/** Customer's OnAccount Limit. */
		on_account_limit?: number | null;
		/** Phone no. */
		phone?: string | null;
		/** Physical address, line 1. */
		physical_address_1?: string | null;
		/** Physical address, line 2. */
		physical_address_2?: string | null;
		/** Physical address, city. */
		physical_city?: string | null;
		/** Physical address, country code. */
		physical_country_id?: string | null;
		/** Physical address, post code. */
		physical_postcode?: string | null;
		/** Physical address, state. */
		physical_state?: string | null;
		/** Physical address, suburb. */
		physical_suburb?: string | null;
		/** Postal address, line 1. */
		postal_address_1?: string | null;
		/** Postal address, line 2. */
		postal_address_2?: string | null;
		/** Postal address, city. */
		postal_city?: string | null;
		/** Postal address, country code. */
		postal_country_id?: string | null;
		/** Postal address, post code. */
		postal_postcode?: string | null;
		/** Postal address, state. */
		postal_state?: string | null;
		/** Postal address, suburb. */
		postal_suburb?: string | null;
		/** Customer's tax ID. */
		tax_id?: string | null;
		/** Twitter handle. */
		twitter?: string | null;
		/** Website URL. */
		website?: string | null;
	};
	'customers.createAddresses': {
		/** The unique identifier of the customer. */
		customer_id: string;
		/** Primary address line (street address, P.O. box, etc.). */
		address_line_1: string;
		/** Secondary address line (apartment, suite, unit, building, floor, etc.). */
		address_line_2?: string | null;
		/** City or town name. */
		city: string;
		/** ISO 3166-1 alpha-2 country code (e.g., US, NZ, AU). */
		country_code: string;
		/** Postal code or ZIP code. */
		postcode: string;
		/** State, province, or region name. */
		state?: string | null;
		/** State or province code. Required for US and CA. */
		state_code?: string | null;
		/** Suburb or district. */
		suburb?: string | null;
		/** The type of address. */
		type: 'BILLING' | 'SHIPPING';
	};
	'customers.createContactChannels': {
		/** The unique identifier of the customer. */
		customer_id: string;
		/** Optional free-text note. Maximum 4000 characters. */
		note?: string | null;
		/** Position of the channel in ordered listings. */
		sort_order?: number;
		type: LightspeedRetailCreatecustomercontactchannelContactChannelTypeInput;
		/** The contact value. Maximum 2048 characters, or 255 characters for the `email`, `phone`, `fax`, `mobile` and `website` types. Must be a valid email address when `type` is `email`. */
		value: string;
	};
	'customers.createContactChannelsDefault': {
		/** The unique identifier of the customer. */
		customer_id: string;
		/** The identifier of the contact channel to mark as default. */
		contact_channel_id: string;
	};
	'customers.delete': {
		/** The customer id */
		id: string;
	};
	'customers.deleteAddresses': {
		/** The unique identifier of the customer. */
		customer_id: string;
		/** The unique identifier of the address. */
		address_id: number;
	};
	'customers.deleteContactChannels': {
		/** The unique identifier of the customer. */
		customer_id: string;
		/** The identifier of the contact channel, as returned in the `id` field of a contact channel. */
		contact_channel_id: string;
	};
	'customers.get': {
		/** The customer id */
		id: string;
	};
	'customers.getAddresses': {
		/** The unique identifier of the customer. */
		customer_id: string;
		/** The unique identifier of the address. */
		address_id: number;
	};
	'customers.getContactChannels': {
		/** The unique identifier of the customer. */
		customer_id: string;
		/** The identifier of the contact channel, as returned in the `id` field of a contact channel. */
		contact_channel_id: string;
	};
	'customers.list': {
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Indicates whether deleted items should be included in the response. */
		deleted?: boolean;
	};
	'customers.listAddresses': {
		/** The unique identifier of the customer. */
		customer_id: string;
	};
	'customers.listContactChannels': {
		/** The unique identifier of the customer. */
		customer_id: string;
	};
	'customers.update': {
		/** The customer id */
		id: string;
		/** Company name. */
		company_name?: string | null;
		/** Custom field 1. Can be used to store random data. */
		custom_field_1?: string | null;
		/** Custom field 2. */
		custom_field_2?: string | null;
		/** Custom field 3. */
		custom_field_3?: string | null;
		/** Custom field 4. */
		custom_field_4?: string | null;
		/** Customer code used for claiming loyalty. */
		customer_code?: string;
		/** Customer group ID. */
		customer_group_id?: string;
		/** Birthday. */
		date_of_birth?: string;
		/** Indicates whether the customer opted out of email communications. */
		do_not_email?: boolean;
		/** Customer's email address. */
		email?: string | null;
		enable_loyalty?: boolean;
		/** Indicates whether the customer opted in to SMS communications. */
		enable_promotional_sms?: boolean;
		/** Fax no. */
		fax?: string | null;
		/** Customer's first name. */
		first_name: string | null;
		/** Customer's gender. Can be `M`, `F` or null. */
		gender?: string | null;
		/** Customer 's last name. */
		last_name: string | null;
		/** Mobile phone no. */
		mobile?: string | null;
		/** Customer note. */
		note?: string | null;
		/** Customer's OnAccount Limit. */
		on_account_limit?: number | null;
		/** Phone no. */
		phone?: string | null;
		/** Physical address, line 1. */
		physical_address_1?: string | null;
		/** Physical address, line 2. */
		physical_address_2?: string | null;
		/** Physical address, city. */
		physical_city?: string | null;
		/** Physical address, country code. */
		physical_country_id?: string | null;
		/** Physical address, post code. */
		physical_postcode?: string | null;
		/** Physical address, state. */
		physical_state?: string | null;
		/** Physical address, suburb. */
		physical_suburb?: string | null;
		/** Postal address, line 1. */
		postal_address_1?: string | null;
		/** Postal address, line 2. */
		postal_address_2?: string | null;
		/** Postal address, city. */
		postal_city?: string | null;
		/** Postal address, country code. */
		postal_country_id?: string | null;
		/** Postal address, post code. */
		postal_postcode?: string | null;
		/** Postal address, state. */
		postal_state?: string | null;
		/** Postal address, suburb. */
		postal_suburb?: string | null;
		/** Customer's tax ID. */
		tax_id?: string | null;
		/** Twitter handle. */
		twitter?: string | null;
		/** Website URL. */
		website?: string | null;
	};
	'customers.updateAddresses': {
		/** The unique identifier of the customer. */
		customer_id: string;
		/** The unique identifier of the address. */
		address_id: number;
		/** Primary address line (street address, P.O. box, etc.). */
		address_line_1: string;
		/** Secondary address line (apartment, suite, unit, building, floor, etc.). */
		address_line_2?: string | null;
		/** City or town name. */
		city: string;
		/** ISO 3166-1 alpha-2 country code (e.g., US, NZ, AU). */
		country_code: string;
		/** Postal code or ZIP code. */
		postcode: string;
		/** State, province, or region name. */
		state?: string | null;
		/** State or province code. Required for US and CA. */
		state_code?: string | null;
		/** Suburb or district. */
		suburb?: string | null;
		/** The type of address. */
		type: 'BILLING' | 'SHIPPING';
	};
	'customers.updateContactChannels': {
		/** The unique identifier of the customer. */
		customer_id: string;
		/** The complete list of contact channels the customer should have after the request. Items with an `id` update that channel. Items without an `id` update the existing channel with the same `type` and `value`, or create a new channel if there is none. */
		data: Array<LightspeedRetailSetcustomercontactchannelsContactChannelInputInput>;
	};
	'customers.updatecustomercontactchannel': {
		/** The unique identifier of the customer. */
		customer_id: string;
		/** The identifier of the contact channel, as returned in the `id` field of a contact channel. */
		contact_channel_id: string;
		/** Optional free-text note. Maximum 4000 characters. */
		note?: string | null;
		/** Position of the channel in ordered listings. */
		sort_order?: number;
		type: LightspeedRetailUpdatecustomercontactchannelContactChannelTypeInput;
		/** The contact value. Maximum 2048 characters, or 255 characters for the `email`, `phone`, `fax`, `mobile` and `website` types. Must be a valid email address when `type` is `email`. */
		value: string;
	};
	'discount.create': {
		/** The channel where the sale is coming from */
		channel: string;
		/** The online channel ID for this sale */
		channel_id?: number;
		customer: LightspeedRetailApplydiscountDiscountCustomerParamInput;
		/** Indication whether loyalty is enabled or not */
		is_loyalty_enabled?: boolean;
		/** Indication whether the sale is tax inclusive or tax exclusive */
		is_tax_inclusive?: boolean;
		/** The outlet ID for this sale */
		outlet_id: string;
		/** The promo code to apply to this sale */
		promo_code?: string;
		sale: LightspeedRetailApplydiscountDiscountSaleParamInput;
	};
	'fulfillments.createFulfill': {
		/** The unique identifier of the fulfillment */
		id: string;
		/** The line items to be fulfilled */
		line_items: Array<LightspeedRetailPostfulfilllineitemsFulfillmentLineItemRequestInput>;
		/** The current version number of the fulfillment. */
		version: number;
	};
	'fulfillments.createPack': {
		/** The unique identifier of the fulfillment */
		id: string;
		/** The line items to be packed */
		line_items: Array<LightspeedRetailPostpacklineitemsPackLineItemRequestInput>;
		/** The current version number of the fulfillment. */
		version: number;
	};
	'fulfillments.createPick': {
		/** The unique identifier of the fulfillment */
		id: string;
		/** The line items to be picked */
		line_items: Array<LightspeedRetailPostpicklineitemsPickLineItemRequestInput>;
		/** The current version number of the fulfillment. */
		version: number;
	};
	'fulfillments.list': {
		/** Filter by outlet IDs (can be specified multiple times) */
		outlet_id?: Array<string>;
		/** Filter by sale IDs (can be specified multiple times) */
		sale_id?: Array<string>;
		/** Filter by fulfillment types (can be specified multiple times) */
		fulfillment_type?: Array<'PICKUP' | 'DISPATCH' | 'SERVICE'>;
		/** Filter by fulfillment states (can be specified multiple times) */
		fulfillment_state?: Array<
			'OPEN' | 'STARTED' | 'PICKED' | 'PACKED' | 'FULFILLED'
		>;
		/** Page number for pagination (1-based) */
		page_number?: number;
		/** Number of items per page */
		page_size?: number;
	};
	'fulfillments.listHistory': {
		/** The unique identifier of the fulfillment */
		id: string;
		/** Maximum number of history entries to return per page. When omitted or set to 0, all entries are returned. */
		limit?: number;
		/** Opaque pagination cursor returned from a previous request. Pass this value to retrieve the next page of results. */
		cursor?: string;
	};
	'fulfillments.postfulfillsale': {
		/** The unique identifier of the sale to be fulfilled. */
		sale_id: string;
	};
	'giftCards.create': {
		/** The initial balance to be loaded onto the gift card (e.g. 10.00). */
		amount: number;
		/** The expiry date of the gift card in YYYY-MM-DD format. If omitted, the expiry will be calculated based on the validity period configured in the Lightspeed Retail UI, or will be null if expiry is not enabled. */
		expires_at?: string;
		/** The unique number to assign to the gift card. */
		number: string;
		/** Optional ID of the sale associated with the gift card creation. */
		sale_id?: string;
		/** The timezone to use when interpreting the `expires_at` date (e.g. "Pacific/Auckland"). See the list of tz database time zones for valid values. */
		time_zone?: string;
		/** The ID of the user creating the gift card. If omitted, the authenticated user will be used. */
		user_id?: string;
	};
	'giftCards.createTransactions': {
		/** The number of the gift card to add the transaction to. */
		card_number: string;
		/** The transaction amount. Must be negative for REDEEMING transactions and positive for RELOADING transactions. */
		amount: number;
		/** A unique transaction identifier for idempotency. The client must provide this and is normally the transaction id from the client system. */
		client_id: string;
		/** Optional new expiry date for the gift card in YYYY-MM-DD format. Can be used to extend the gift card's expiry when reloading. */
		expires_at?: string;
		/** The timezone to use when interpreting the `expires_at` date (e.g. "Pacific/Auckland"). See the list of tz database time zones for valid values. */
		time_zone?: string;
		/** The type of the transaction. */
		type: 'REDEEMING' | 'RELOADING';
		/** The ID of the user creating the transaction. If omitted, the authenticated user will be used. */
		user_id?: string;
	};
	'giftCards.deleteById': {
		/** The id of the gift card to be voided. */
		id: string;
	};
	'giftCards.deleteByNumber': {
		/** The number of the gift card to be voided. */
		card_number: string;
	};
	'giftCards.deleteTransactions': {
		/** The transaction id to be reversed for the gift card. */
		transaction_id: string;
	};
	'giftCards.getById': {
		/** The id of the gift card to find. */
		id: string;
	};
	'giftCards.getByNumber': {
		/** The number of the gift card to find. */
		card_number: string;
	};
	'giftCards.getTransactions': {
		/** The transaction id of the gift card transaction to find. */
		transaction_id: string;
		/** The source system identifier. Defaults to x-series if not specified. */
		system_id?: 'x-series' | 'e-series';
	};
	'giftCards.list': {
		/** Pagination cursor for reverse-chronological traversal. Pass the ID of a gift card to retrieve the next page of gift cards created before it, ordered from newest to oldest. */
		before?: string;
		/** The maximum number of items to be returned in the response. Defaults to 1000. Maximum value is 1000. */
		page_size?: number;
		/** Find by gift card number. */
		card_number?: string;
		/** Filter by gift card status. */
		status?: 'ACTIVE' | 'INACTIVE' | 'REDEEMED' | 'VOIDED' | 'EXPIRED';
	};
	'inventory.create': {
		/** Exclusive lower version bound. Must be less than `before` when both are set. */
		after?: number;
		/** Exclusive upper version bound. */
		before?: number;
		/** Whether to include inventory records for deleted products. */
		include_deleted?: boolean;
		/** Optional filter to restrict results to the specified product. When combined with variants: true, it's treated as a root product ID and matches all variants of that product; otherwise it matches the exact product. */
		product_id?: string;
		/** Maximum records to return. Zero uses the default. */
		size?: number;
		/** Whether to sort the response by ascending or descending. */
		sort_direction?: 'asc' | 'desc';
		/** When true (and product_id is set), matches all variant products sharing the same root_product_id, rather than just the exact product. */
		variants?: boolean;
	};
	'inventory.createReorderPoints': {
		body: LightspeedRetailSetreorderpointsSetReorderPointsRequestInput;
	};
	'inventory.get': {
		/** The product to fetch inventory levels for. When combined with variants: true, it's treated as a root product ID and matches all variants of that product; otherwise it matches the exact product. */
		product_id: string;
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** When true (and product_id is set), matches all variant products sharing the same root_product_id, rather than just the exact product. */
		variants?: boolean;
		/** Whether to include inventory records for deleted products. */
		include_deleted?: boolean;
		/** Whether to order the results ascending or descending by version. */
		order_direction?: 'asc' | 'desc';
	};
	'inventoryLevels.create': {
		/** Combine variants into one level per product family and outlet. Cannot be used with nonempty `product_ids`. */
		group_variants?: boolean;
		/** Include composite products in the response. */
		include_composites?: boolean;
		/** Include inactive products in the response. */
		include_inactive?: boolean;
		/** Optional outlet IDs to filter response by. */
		location_ids?: Array<string> | null;
		/** How many inventory levels to skip. */
		offset?: number;
		/** Optional product IDs to filter response by. Mutually exclusive with `root_product_ids`. When omitted, returns inventory levels for all products. */
		product_ids?: Array<string> | null;
		/** Optional root product IDs to filter response by. Mutually exclusive with `product_ids`. When omitted, returns inventory levels for all products. */
		root_product_ids?: Array<string> | null;
		/** Maximum levels to return. Zero uses the default. */
		size?: number;
		/** Whether to sort the response ascending or descending. */
		sort_direction?: 'asc' | 'desc';
		/** Which response field to sort by. */
		sort_type?:
			| 'total_count'
			| 'total_cost'
			| 'average_cost'
			| 'reorder_point'
			| 'reorder_amount'
			| 'product_name'
			| 'created_at';
		/** Optional supplier IDs to filter response by. */
		supplier_ids?: Array<string> | null;
		/** Only include inventory with a positive quantity to procure. */
		to_be_procured_only?: boolean;
	};
	'inventoryLevels.get': {
		/** The product to fetch inventory levels for. */
		product_id: string;
		/** Whether to include inactive products in the response. */
		include_inactive?: boolean;
	};
	'loyalty.createAdjustmentsBulk': {
		adjustments: Array<
			| {
					/** id of a customer to perform an adjustment */
					customer_id: string;
					/** Arbitrary note that would be associated with the transaction */
					reason: string;
					credit: LightspeedRetailBulkadjustloyaltybalancesLoyaltyAdjustmentPositiveAmountInputInput;
					/** Must be omitted or null when credit is supplied */
					debit?: number | null;
			  }
			| {
					/** id of a customer to perform an adjustment */
					customer_id: string;
					/** Arbitrary note that would be associated with the transaction */
					reason: string;
					debit: LightspeedRetailBulkadjustloyaltybalancesLoyaltyAdjustmentPositiveAmountInputInput;
					/** Must be omitted or null when debit is supplied */
					credit?: number | null;
			  }
		>;
		/** An unique ID that prevents double adjustment (same request sent twice will be only applied once) Must be an uuidv4 */
		session_id: string;
	};
	'outletTaxes.list': {
		/** The ID of the outlet for which the results should be returned. */
		outlet_id?: string;
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Indicates whether deleted items should be included in the response. */
		deleted?: boolean;
	};
	'outlets.get': {
		/** The outlet id */
		id: string;
	};
	'outlets.list': {
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Indicates whether deleted items should be included in the response. */
		deleted?: boolean;
	};
	'packingSlip.get': {
		/** The unique identifier of the fulfillment to render a packing slip for. Must be a positive integer. */
		pickListGroupID: number;
		/** BCP 47 language tag used to localize the static template strings on the packing slip. Defaults to `en-US` when omitted or unrecognized. */
		lang?: string;
	};
	'partialPackingSlip.create': {
		/** The unique identifier of the fulfillment to render a partial packing slip for. Must be a positive integer. */
		pickListGroupID: number;
		/** BCP 47 language tag used to localize the static template strings on the packing slip. Defaults to `en-US` when omitted or unrecognized. */
		lang?: string;
		/** The sale line items and quantities to include on the partial packing slip. Must contain at least one item. */
		packed_line_items: Array<LightspeedRetailGetpartialpackingslipPackedLineItemInput>;
	};
	'partner.createBillingToken': {
		/** Components is a list of components to add on to the plan */
		components?: Array<LightspeedRetailPartnertokenPartnerSubscriptionTokenComponentInput>;
		/** CouponCode is the coupon code to be attached to the activation */
		coupon_code?: string;
		/** ProductPricePointHandle is the product price point handle */
		price_handle: string;
		/** ProductHandle is the product handle */
		product_handle: string;
		/** ReturnURL is the URL to which the user is redirected to after giving his/her consent */
		return_url: string;
	};
	'partner.createBillingUpdateSubscriptionToken': {
		/** Components is a list of components to add on to the plan */
		components?: Array<LightspeedRetailPartnerupdatesubscriptiontokenPartnerUpdateSubscriptionTokenComponentInput>;
		/** ProductPricePointHandle is the product price point handle, required if `product_handle` is specified */
		price_handle?: string;
		/** ProductHandle is the product handle to update */
		product_handle?: string;
		/** ReturnURL is the URL to which the user is redirected to after giving his/her consent */
		return_url: string;
	};
	'partner.getBillingSubscriptions': {
		subscription_id: string;
	};
	'partner.getBillingToken': {
		/** The partner subscription token */
		partner_subscription_token: string;
	};
	'partner.listBillingSubscriptions': Record<string, never>;
	'paymentTypes.list': {
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** If true, includes deleted payment types in the response. */
		deleted?: boolean;
		/** Filters payment types by outlet. Only effective when the payment_type_controls feature is enabled. */
		outlet_id?: string;
		/** Filters payment types by currency code (ISO 4217, e.g. "AUD", "USD"). */
		currency?: string;
		/** If true, returns only LSPay payment types. */
		only_lspay?: boolean;
	};
	'priceBookProducts.list': {
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Include (true) or exclude (false) deleted price book products. Default value is false. */
		deleted?: boolean;
	};
	'priceBooks.create': {
		/** Required for outlet-only price books or channels that support customer groups. Otherwise, omit this field or use All Customers. */
		customer_group_ids?: Array<string>;
		/** Price Book name. */
		name: string;
		online_channel_ids?: Array<string>;
		outlet_ids?: Array<string>;
		/** Use a nonblank name for `PROMOTION`. Omit otherwise. */
		promotion_name?: string | null;
		/** Purpose of the price book. */
		purpose?: 'STANDARD' | 'PROMOTION' | null;
		/** `0` keeps both outlets and online channels. `1` (the default, also used for `null`) keeps only outlets. `2` keeps only online channels. If you provide only `online_channel_ids`, set this to `0` or `2`. */
		restrict_to_platform?: 0 | 1 | 2 | null;
		/** The date when the Price Book becomes valid (active). */
		valid_from?: string | null;
		/** The date when the Price Book becomes invalid (inactive). */
		valid_to?: string | null;
	};
	'priceBooks.createProducts': {
		/** The price book id */
		id: string;
		/** An array of Price Book objects wrapped in a top level `data` object. */
		data: Array<LightspeedRetailAddpricebookproductsPriceBookProductInput>;
	};
	'priceBooks.deleteManyProducts': {
		/** The price book id */
		id: string;
		/** An array of Price Book ids */
		data?: {
			/** An array of price book product ids to be deleted from the given Price Book. */
			price_book_product_ids: Array<string>;
		};
	};
	'priceBooks.get': {
		/** The price book id */
		id: string;
	};
	'priceBooks.list': {
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Field used to sort the results. */
		order?: string;
		/** Sort results direction. ASC or DESC. */
		direction?: string;
		/** Include (true) or exclude (false) deleted price books. Default value is false. */
		deleted?: boolean;
		/** Filter the list and show only price books linked to the specified Customer Group. */
		customer_group_id?: string;
	};
	'priceBooks.listProducts': {
		/** The price book id */
		id: string;
		/** Comma-separated list of product IDs to filter by. */
		product_ids?: string;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Pagination offset. Ignored without `page_size`. */
		offset?: number;
		/** Sort field. Set `direction` as well to sort the results. */
		order?: 'name' | 'retail_price' | 'min_units' | 'max_units';
		/** Sort direction. */
		direction?: 'ASC' | 'DESC';
		/** Include (true) or exclude (false) deleted price book products. Default value is false. */
		include_deleted?: boolean;
		/** Include (true) or exclude (false) system price book products. Default value is true. */
		include_system?: boolean;
		/** Product search term. After query validation, it takes precedence over other filters, sorting, and pagination. */
		product_search?: string;
	};
	'priceBooks.replaceProducts': {
		/** The price book id */
		id: string;
		/** An array of Price Book objects wrapped in a top level `data` object. */
		data: Array<LightspeedRetailUpdatepricebookproductswithputopPriceBookProductInput>;
	};
	'priceBooks.update': {
		/** The price book id */
		id: string;
		/** Required for outlet-only price books or channels that support customer groups. Otherwise, omit this field or use All Customers. */
		customer_group_ids?: Array<string>;
		/** Price Book name. */
		name: string;
		online_channel_ids?: Array<string>;
		outlet_ids?: Array<string>;
		/** Use a nonblank name for `PROMOTION`. Omit otherwise. */
		promotion_name?: string | null;
		/** Purpose of the price book. */
		purpose?: 'STANDARD' | 'PROMOTION' | null;
		/** `0` keeps both outlets and online channels. `1` keeps only outlets. `2` keeps only online channels. If you provide only `online_channel_ids`, set this to `0` or `2`. */
		restrict_to_platform: 0 | 1 | 2;
		/** The date when the Price Book becomes valid (active). */
		valid_from?: string | null;
		/** The date when the Price Book becomes invalid (inactive). */
		valid_to?: string | null;
	};
	'priceBooks.updateProducts': {
		/** The price book id */
		id: string;
		/** An array of Price Book objects wrapped in a top level `data` object. */
		data: Array<LightspeedRetailUpdatepricebookproductsPriceBookProductInput>;
	};
	'productCategories.createBulk': {
		categories?: Array<{
			/** The category id to be updated. */
			id?: string;
			/** The category name to be updated, or added for new category. */
			name?: string;
			/** Existing category that the new category will be a child of. */
			parent_category_id?: string;
			/** A temporary id to identify the category that don't exist yet. This can be used by other categories within this payload to refer to this category. */
			payload_id?: string;
			/** The temporary id referring to the parent category which is also to be created in the same payload. */
			payload_parent_category_id?: string;
		}>;
	};
	'productCategories.deleteManyBulk': {
		category_ids?: Array<string>;
	};
	'productCategories.list': {
		/** If parent is an id, it filters the list of categories that belongs to the given category. If parent is "none", it filters categories for root categories only. */
		parent?: string;
		/** Defaults to "family" * `family` - Include all categories in the hierarchy. * `children` - Include only direct children. */
		include?: 'family' | 'children';
		/** The total number of categories to return. Default is 1000. */
		page_size?: number;
		/** The category id to get the next set of paginated results. */
		after?: string;
	};
	'productFamilies.create': {
		/** ID of the brand */
		brand_id?: string | null;
		/** ID of the category */
		category_id?: string | null;
		/** Product classification type: - STANDARD: A product family with a single member that does not vary - VARIANT: A product family with one or more members that vary by some attributes - COMPOSITE: A standard product built from multiple other products */
		classification: 'STANDARD' | 'VARIANT' | 'COMPOSITE';
		/** Array of composite components (for composite products) */
		composite_components?: Array<LightspeedRetailCreateproductfamilyCompositeComponentRequestInput> | null;
		/** Array of customization fields for this product family */
		customizations?: Array<LightspeedRetailCreateproductfamilyCreateCustomizationRequestInput> | null;
		/** Description of the product family */
		description?: string | null;
		/** Array of images to add */
		images?: Array<LightspeedRetailCreateproductfamilyProductImageRequestInput> | null;
		/** Name of the product family */
		name: string;
		/** Array of products in this family */
		products: Array<LightspeedRetailCreateproductfamilyProductRequestInput>;
		/** Array of tag IDs */
		tag_ids?: Array<string> | null;
		/** Whether to track inventory for this family */
		track_inventory?: boolean;
		/** Array of variant attribute IDs */
		variant_attribute_ids?: Array<string> | null;
	};
	'productFamilies.createImages': {
		/** A product family ID */
		id: string;
		/** Type of image */
		type: string;
		/** Image value/URL */
		value: string;
	};
	'productFamilies.createProducts': {
		/** A product family ID */
		id: string;
		body: Array<LightspeedRetailAddproductstoproductfamilyProductRequestInput>;
	};
	'productFamilies.delete': {
		/** A product family ID */
		id: string;
	};
	'productFamilies.deleteImages': {
		/** A product family ID */
		id: string;
		/** An image ID */
		image_id: string;
	};
	'productFamilies.get': {
		/** A product family ID */
		id: string;
		/** Side-load related entities. Repeat `includes[]` for each value. Note: brands, categories, suppliers, tags, variant_attributes, and customizations require 'families' to also be included. */
		'includes[]'?: Array<
			| 'families'
			| 'brands'
			| 'categories'
			| 'suppliers'
			| 'tags'
			| 'variant_attributes'
			| 'customizations'
			| 'composite_components'
		>;
	};
	'productFamilies.update': {
		/** A product family ID */
		id: string;
		/** ID of the brand. Set to null to clear. */
		brand_id?: string | null;
		/** ID of the category. Set to null to clear. */
		category_id?: string | null;
		/** Array of composite components (bill of materials). Set to null to clear. */
		composite_components?: Array<LightspeedRetailUpdateproductfamilyCompositeComponentRequestInput> | null;
		/** Array of customization fields. Replaces all existing customizations. */
		customizations?: Array<LightspeedRetailUpdateproductfamilyUpdateCustomizationRequestInput> | null;
		/** Description of the product family. Set to null to clear. */
		description?: string | null;
		/** Name of the product family. Set to null to clear. */
		name?: string | null;
		/** Array of tag IDs. Set to null to clear. */
		tag_ids?: Array<string> | null;
		/** Avalara tax code (non-negative integer as string). Applied to all products in the family. Omit to leave unchanged. Set to empty string or "0" to clear. Null is not allowed. */
		tax_category?: string;
		/** Whether to track inventory for this family. */
		track_inventory?: boolean;
		/** Array of variant attribute IDs. Set to null to clear. */
		variant_attribute_ids?: Array<string> | null;
	};
	'productImages.get': {
		/** The product image id */
		product_image_id: string;
	};
	'productImages.update': {
		/** The product image id */
		product_image_id: string;
		/** New position for the image. */
		position: number;
	};
	'productTypes.get': {
		/** The product type id */
		id: string;
	};
	'products.createGenerateProductCodes': {
		/** Array of code generation specifications. Maximum total of 200 codes across all items. */
		codes: Array<{
			/** Number of codes to generate for this prefix. */
			count: number;
			/** Optional prefix for generated codes. Lowercased and sanitized (only a-z, 0-9, _, /, (, ), */
			prefix?: string;
		}>;
	};
	'products.createImages': {
		/** A product ID */
		id: string;
		/** Type of image */
		type: string;
		/** Image value/URL */
		value: string;
	};
	'products.delete': {
		/** A product ID */
		id: string;
	};
	'products.deleteImages': {
		/** A product ID */
		id: string;
		/** An image ID */
		image_id: string;
	};
	'products.get': {
		/** A product ID */
		id: string;
		/** Side-load related entities. Repeat `includes[]` for each value. Note: brands, categories, suppliers, tags, variant_attributes, and customizations require 'families' to also be included. */
		'includes[]'?: Array<
			| 'families'
			| 'brands'
			| 'categories'
			| 'suppliers'
			| 'tags'
			| 'variant_attributes'
			| 'customizations'
			| 'composite_components'
		>;
	};
	'products.list': {
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Load a product by one of its SKUs. All other query params are ignored if provided. */
		sku?: string;
		/** Side-load related entities. Repeat `includes[]` for each value. Note: brands, categories, suppliers, tags, variant_attributes, and customizations require 'families' to also be included. */
		'includes[]'?: Array<
			| 'families'
			| 'brands'
			| 'categories'
			| 'suppliers'
			| 'tags'
			| 'variant_attributes'
			| 'customizations'
			| 'composite_components'
		>;
	};
	'products.listFamily': {
		/** A product ID */
		id: string;
		/** Side-load related entities. Repeat `includes[]` for each value. Note: brands, categories, suppliers, tags, variant_attributes, and customizations require 'families' to also be included. */
		'includes[]'?: Array<
			| 'families'
			| 'brands'
			| 'categories'
			| 'suppliers'
			| 'tags'
			| 'variant_attributes'
			| 'customizations'
			| 'composite_components'
		>;
	};
	'products.listPriceBookProducts': {
		/** The product id to find in the Price Books */
		id: string;
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Include (true) or exclude (false) deleted price book products. Default value is false. */
		deleted?: boolean;
	};
	'products.update': {
		/** A product ID */
		id: string;
		/** Account codes for this product */
		account_code?: {
			/** Account code for purchases. Set to null to clear. */
			purchase?: string | null;
			/** Account code for sales. Set to null to clear. */
			sale?: string | null;
		};
		/** Product active status */
		active?: {
			/** Whether the product is active on Ecwid e-commerce */
			ecwid?: boolean;
			/** Whether the product is active in physical stores */
			in_store?: boolean;
		};
		/** Replace product codes. Set to null to clear all codes. */
		codes?: Array<LightspeedRetailUpdateproductProductCodeRequestInput> | null;
		/** Product measurements. Individual fields set to null are cleared. */
		measurements?: {
			/** Product height */
			dimensions_height?: number | null;
			/** Product length */
			dimensions_length?: number | null;
			/** Unit of dimension measurement */
			dimensions_unit?: 'IN' | 'CM' | 'MM' | 'YD' | null;
			/** Product width */
			dimensions_width?: number | null;
			/** Product weight */
			weight?: number | null;
			/** Unit of weight measurement */
			weight_unit?: 'CT' | 'G' | 'OZ' | 'LB' | 'KG' | null;
		} | null;
		/** Update outlet-specific inventory settings. */
		outlet_inventories?: Array<LightspeedRetailUpdateproductProductOutletInventoryRequestInput> | null;
		/** Replace outlet tax overrides. Set to null to clear. */
		outlet_taxes?: Array<LightspeedRetailUpdateproductProductOutletTaxRequestInput> | null;
		/** Replace packaging relationships. Set to null to clear. */
		packaging?: Array<LightspeedRetailUpdateproductProductPackagingRequestInput> | null;
		prices?: LightspeedRetailUpdateproductProductPricesRequestInput;
		/** Replace supplier associations. Set to null to clear. */
		suppliers?: Array<LightspeedRetailUpdateproductProductSupplierRequestInput> | null;
		/** Avalara tax code (non-negative integer as string). Omit to leave unchanged. Set to empty string or "0" to clear. Null is not allowed. */
		tax_category?: string;
		/** ID of the tax rate to apply to this product. Set to null to clear. */
		tax_id?: string | null;
		/** Variant attribute values (e.g., ["Small", "Red"]). Set to null to clear. */
		variant_attributes?: Array<string> | null;
	};
	'promocode.createBulkActive': {
		body: Array<string>;
	};
	'promocode.deleteManyBulk': {
		body: Array<string>;
	};
	'promotions.create': {
		action: LightspeedRetailCreatepromotionActionInput;
		/** A list of promo codes to associate with this promotion. */
		add_promo_code?: Array<LightspeedRetailCreatepromotionPromoCodeInput>;
		/** A list of channels for the promotion. Can be `Register`, `Ecommerce`. */
		channels?: Array<string>;
		/** Whether this promotion can be combined with an online coupon. */
		combinable_with_coupon?: boolean | null;
		/** For `product_set`, use `quantity` alone or set a positive `min_quantity`. With `min_quantity`, a nonzero `max_quantity` must be greater. For `sale_price`, set a positive `min_price`. */
		condition: LightspeedRetailCreatepromotionConditionInput;
		/** A list of customer group IDs for the promotion. */
		customer_group_ids?: Array<string>;
		/** A short description for the promotion. */
		description?: string;
		/** The time the promotion ends, in UTC, e.g. `2006-01-02T15:04:05` (no timezone suffix). */
		end_time?: string | null;
		/** Auto-generated object ID. */
		id?: string;
		/** The loyalty multiplier for the promotion. */
		loyalty_multiplier?: number;
		/** The name of the promotion. */
		name: string;
		/** A list of online channel IDs for the promotion. */
		online_channel_ids?: Array<string>;
		/** A list of outlet IDs for the promotion. */
		outlet_ids?: Array<string>;
		promo_code_summary?: LightspeedRetailCreatepromotionPromotionPromoCodeSummaryInput;
		/** Ignored on updates unless `status` is `active`. Set `occurrence_type` to `weekly`. Use `start_time` and a later `end_time` in 12-hour format (e.g. `9:00 AM`). Include at least one occurrence with a full weekday name. */
		recurring_promotion?: LightspeedRetailCreatepromotionRecurringPromotionInput | null;
		/** Whether this promotion is shown as part of potential promotions. */
		show_potential?: boolean;
		/** The time the promotion begins, in UTC, e.g. `2006-01-02T15:04:05` (no timezone suffix). */
		start_time: string;
		/** The status of the promotion. */
		status?: string;
		/** Whether or not this promotion uses promo codes. */
		use_promo_code: boolean;
	};
	'promotions.get': {
		/** The promotion id */
		id: number;
	};
	'promotions.getPromocodes': {
		/** The promotion id */
		id: string;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Include `created_user` for promo codes whose creator can be found. */
		expand_user?: boolean;
	};
	'promotions.list': {
		/** Upper limit for the promotion end date as UTC timestamp. Format: `2020-08-08T12:00:00`. */
		end_time_to?: string;
		/** Lower limit for the promotion end date as UTC timestamp. Format: `2020-08-08T12:00:00`. */
		end_time_from?: string;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** The offset for pagination. */
		offset?: number;
	};
	'promotions.listProducts': {
		/** The promotion id */
		id: number;
		page_size?: number;
		offset?: number;
		/** Filter products by product name. */
		name?: string;
	};
	'promotions.listSearch': {
		/** Scope of the search */
		scope?: 'current_upcoming' | 'past' | 'all';
		/** Part of promotion's name being searched */
		name?: string;
		/** Only show promotions that have a start time after or equal to this */
		start_time?: string;
		/** Only show promotions that have an end time before or equal to this */
		end_time?: string | null;
		/** Filter by linked outlets. */
		outlet_id?: Array<string>;
		/** Sort the result by this field */
		order_by?: 'name' | 'start_time' | 'end_time';
		/** Sort direction */
		direction?: 'asc' | 'desc';
		/** Offset */
		offset?: number;
		/** Number of results per page */
		page_size?: number;
		/** Filter by linked online channels. */
		online_channel_id?: Array<string>;
		/** Filter by promotion ID. */
		promotion_id?: Array<string>;
	};
	'promotions.update': {
		/** The promotion id */
		id: string;
		action: LightspeedRetailUpdatepromotionActionInput;
		/** A list of promo codes to associate with this promotion. */
		add_promo_code?: Array<LightspeedRetailUpdatepromotionPromoCodeInput>;
		/** A list of channels for the promotion. Can be `Register`, `Ecommerce`. */
		channels?: Array<string>;
		/** Whether this promotion can be combined with an online coupon. */
		combinable_with_coupon?: boolean | null;
		/** For `product_set`, use `quantity` alone or set a positive `min_quantity`. With `min_quantity`, a nonzero `max_quantity` must be greater. For `sale_price`, set a positive `min_price`. */
		condition: LightspeedRetailUpdatepromotionConditionInput;
		/** A list of customer group IDs for the promotion. */
		customer_group_ids?: Array<string>;
		/** A short description for the promotion. */
		description?: string;
		/** The time the promotion ends, in UTC, e.g. `2006-01-02T15:04:05` (no timezone suffix). */
		end_time?: string | null;
		/** The loyalty multiplier for the promotion. */
		loyalty_multiplier?: number;
		/** The name of the promotion. */
		name: string;
		/** A list of online channel IDs for the promotion. */
		online_channel_ids?: Array<string>;
		/** A list of outlet IDs for the promotion. */
		outlet_ids?: Array<string>;
		promo_code_summary?: LightspeedRetailUpdatepromotionPromotionPromoCodeSummaryInput;
		/** Ignored on updates unless `status` is `active`. Set `occurrence_type` to `weekly`. Use `start_time` and a later `end_time` in 12-hour format (e.g. `9:00 AM`). Include at least one occurrence with a full weekday name. */
		recurring_promotion?: LightspeedRetailUpdatepromotionRecurringPromotionInput | null;
		/** Whether this promotion is shown as part of potential promotions. */
		show_potential?: boolean;
		/** The time the promotion begins, in UTC, e.g. `2006-01-02T15:04:05` (no timezone suffix). */
		start_time: string;
		/** The status of the promotion. */
		status?: string;
		/** Whether or not this promotion uses promo codes. */
		use_promo_code: boolean;
	};
	'purchaseOrders.get': {
		/** The unique identifier of the purchase order. */
		purchase_order_id: string;
	};
	'purchaseOrders.list': {
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to return. Defaults to 100 and cannot exceed 1000. */
		page_size?: number;
	};
	'purchaseOrders.listDeliveries': {
		/** The unique identifier of the purchase order. */
		purchase_order_id: string;
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to return. Defaults to 100 and cannot exceed 1000. */
		page_size?: number;
	};
	'purchaseOrders.listDeliveriesLineItems': {
		/** The unique identifier of the purchase order. */
		purchase_order_id: string;
		/** The unique identifier of the purchase order delivery. */
		delivery_id: string;
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to return. Defaults to 100 and cannot exceed 1000. */
		page_size?: number;
	};
	'purchaseOrders.listLineItems': {
		/** The unique identifier of the purchase order. */
		purchase_order_id: string;
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to return. Defaults to 100 and cannot exceed 1000. */
		page_size?: number;
	};
	'quotes.get': {
		/** ID of the quote to get */
		id: string;
	};
	'quotes.list': {
		/** The lower limit for the quote id to be included in the response. For proper pagination, it needs to be the quote id of the last item in the response from your previous request. */
		after?: number;
		/** The maximum number of items to be returned in the response. */
		limit?: number;
	};
	'registers.close': {
		/** The register id */
		register_id: string;
		/** An array Register objects wrapped in a top level `data` object. */
		payments?: Array<LightspeedRetailCloseregisterRegisterClosePaymentTypeInput>;
	};
	'registers.get': {
		/** The register id */
		id: string;
	};
	'registers.list': {
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** Indicates whether deleted items should be included in the response. */
		deleted?: boolean;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
	};
	'registers.listPaymentsSummary': {
		/** The register id */
		id: string;
	};
	'registers.open': {
		/** The register id */
		register_id: string;
		/** Date/time when the register was open. Always in UTC. */
		register_open_time?: string;
	};
	'retailer.get': Record<string, never>;
	'sales.create': {
		/** Xero invoice reference ID. Only editable for `ONACCOUNT` sales. */
		accounts_transaction_id?: string;
		/** An array of attributes */
		attributes?: Array<string>;
		/** The ID of the customer associated with this sale. */
		customer_id?: string;
		/** The date of the sale in RFC3339 format. If not provided will be added as the time the sale reached the server. */
		date?: string;
		/** Fulfillment details for DISPATCH or PICKUP fulfillments. */
		fulfillment_details?: Array<LightspeedRetailCreatesaleFulfillmentDetailInput>;
		/** The default outlet that should fulfill this sale when a line item does not specify its own `fulfilment_outlet_id`. Mutually exclusive with pick lists created via `/sales/{sale_id}/pick_lists`. */
		fulfillment_outlet_id?: string;
		/** The invoice number for the sale. If left null it will be populated by Lightspeed with the next available invoice number. */
		invoice_number?: string;
		/** Line items. */
		line_items?: Array<LightspeedRetailCreatesaleSaleLineItemInput>;
		/** A note on the sale entered by the cashier. */
		note?: string;
		/** Payments. */
		payments?: Array<LightspeedRetailCreatesaleSalePaymentInput>;
		pricing?: LightspeedRetailCreatesaleSalePricingInput;
		service_fields?: {
			service_action?: string;
			service_agenda?: LightspeedRetailCreatesaleDailyAgendaInput;
			service_items?: LightspeedRetailCreatesaleServiceItemsInput;
			/** An array of service line items. */
			service_line_items?: Array<LightspeedRetailCreatesaleServiceOrderLineItemInput>;
		};
		/** The version of the sale this change is based on, read from `_metadata.version` of the sale. When sent, the update is rejected with a `409` if the sale has changed since. Omit it, or send `null`, when creating a sale; a version sent for a new sale is rejected with a `400`. Optional in this API… */
		sale_version?: number | null;
		/** Short, unique code to be printed on the receipt for loyalty tracking purposes. */
		short_code?: string;
		source: LightspeedRetailCreatesaleSaleRequestSourceInput;
		/** State of the sale. */
		state: 'parked' | 'pending' | 'voided' | 'closed';
		/** User-provided sale ID. If not included, one will be generated. */
		id?: string;
	};
	'sales.get': {
		/** A valid sale ID. */
		id: string;
	};
	'sales.list': {
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
	};
	'sales.return': {
		/** A valid sale ID. */
		id: string;
		/** An optional id of the register on which to create the return sale. If omitted, the register associated with the original sale is used. */
		register_id?: string;
	};
	'sales.update': {
		/** A valid sale ID. */
		id: string;
		/** Xero invoice reference ID. Only editable for `ONACCOUNT` sales. */
		accounts_transaction_id?: string;
		/** An array of attributes */
		attributes?: Array<string>;
		/** The ID of the customer associated with this sale. */
		customer_id?: string;
		/** The date of the sale in RFC3339 format. If not provided will be added as the time the sale reached the server. */
		date?: string;
		/** Fulfillment details for DISPATCH or PICKUP fulfillments. */
		fulfillment_details?: Array<LightspeedRetailUpdatesaleFulfillmentDetailInput>;
		/** The default outlet that should fulfill this sale when a line item does not specify its own `fulfilment_outlet_id`. Mutually exclusive with pick lists created via `/sales/{sale_id}/pick_lists`. */
		fulfillment_outlet_id?: string;
		/** The invoice number for the sale. If left null it will be populated by Lightspeed with the next available invoice number. */
		invoice_number?: string;
		/** Line items. */
		line_items?: Array<LightspeedRetailUpdatesaleSaleLineItemInput>;
		/** A note on the sale entered by the cashier. */
		note?: string;
		/** Payments. */
		payments?: Array<LightspeedRetailUpdatesaleSalePaymentInput>;
		pricing?: LightspeedRetailUpdatesaleSalePricingInput;
		service_fields?: {
			service_action?: string;
			service_agenda?: LightspeedRetailUpdatesaleDailyAgendaInput;
			service_items?: LightspeedRetailUpdatesaleServiceItemsInput;
			/** An array of service line items. */
			service_line_items?: Array<LightspeedRetailUpdatesaleServiceOrderLineItemInput>;
		};
		/** The version of the sale this change is based on, read from `_metadata.version` of the sale. When sent, the update is rejected with a `409` if the sale has changed since. Omit it, or send `null`, when creating a sale; a version sent for a new sale is rejected with a `400`. Optional in this API… */
		sale_version?: number | null;
		/** Short, unique code to be printed on the receipt for loyalty tracking purposes. */
		short_code?: string;
		source: LightspeedRetailUpdatesaleSaleRequestSourceInput;
		/** State of the sale. */
		state: 'parked' | 'pending' | 'voided' | 'closed';
	};
	'search.list': {
		/** Set to false to return matching entity ID strings without fetching full entity objects. Defaults to true; unparseable values also use true. */
		include_related?: boolean;
		/** The entity type to search for. */
		type: 'sales' | 'products' | 'customers';
		/** The attribute used to sort items returned in the response. Supported values depend on the entity type. */
		order_by?: string;
		/** Sorting direction. Defaults to descending order. */
		order_direction?: 'asc' | 'desc';
		/** Maximum number of objects to return. Defaults to 1000; values above 1000 are capped at 1000. Non-positive or unparseable values use the default. */
		page_size?: number;
		/** The number of objects to be "skipped" for the response. Used for pagination. */
		offset?: number;
		/** The `id` of the object to be included in the response. */
		_id?: Array<string>;
		/** The `id` of the object to be excluded from the response. */
		'-_id'?: Array<string>;
		/** Set to `1` to include deleted objects. All other values exclude deleted objects; this is not a boolean query parameter. */
		deleted?: string;
		/** **SALES** Status of the sale to find. Can be used multiple times to search for objects with different values of this parameter. Deprecated, please use state and attributes instead. */
		status?: Array<string>;
		/** **SALES** State of the sale to find. Can be used multiple times to search for objects with different values of this parameter. */
		state?: Array<string>;
		/** **SALES** Attributes of the sale to find. Can be used multiple times to search for objects with different values of this parameter. */
		attributes?: Array<string>;
		/** **SALES** Invoice number of the sale. */
		invoice_number?: string;
		/** **SALES** The `ID` of the customer associated with the sales. */
		customer_id?: string;
		/** **SALES** The `ID` of the user associated with the sales. */
		user_id?: string;
		/** **SALES** The `ID` of the outlet associated with the sales. */
		outlet_id?: string;
		/** **SALES** Lower limit for the sale date as UTC timestamp. Format: `2016-08-08T12:00:00Z`. */
		date_from?: string;
		/** **SALES** Upper limit for the sale date as UTC timestamp. Format: `2016-08-08T12:00:00Z`. */
		date_to?: string;
		/** **SALES** Lower time-of-day limit (in local time) for filtering sales. Format: `H:MM` or `HH:MM` (e.g. `09:00`). Use with `timezone` for accurate local-time filtering. When only `time_from` is provided, `time_to` defaults to `24:00`. */
		time_from?: string;
		/** **SALES** Upper time-of-day limit (in local time) for filtering sales. Format: `H:MM` or `HH:MM` (e.g. `17:00`). Use with `timezone` for accurate local-time filtering. When only `time_to` is provided, `time_from` defaults to `00:00`. */
		time_to?: string;
		/** **SALES** IANA timezone identifier used to interpret `time_from` and `time_to` (e.g. `America/Toronto`). Defaults to UTC when omitted. See the [list of tz database time zones](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) for valid values. */
		timezone?: string;
		/** **SALES** The ID of the register associated with the sale. Can be used multiple times to search for objects with different values of this parameter. */
		register_id?: Array<string>;
		/** **SALES** The ID of a payment type used in the sale. Can be used multiple times to search for objects with different values of this parameter. */
		payment_type_id?: Array<string>;
		/** **SALES** The ID of a product included in the sale. Can be used multiple times to search for objects with different values of this parameter. */
		product_id?: Array<string>;
		/** **SALES** The exact total amount of the sale to find. */
		sale_total?: number;
		/** **SALES** The name of the customer associated with the sale. Supports prefix matching. */
		customer_name?: string;
		/** **PRODUCTS** The SKU of products to include in the search. Can be used multiple times to search for objects with different values of this parameter. */
		sku?: Array<string>;
		/** **PRODUCTS** The SKU of products to exclude from the search. Can be used multiple times to search for objects with different values of this parameter. */
		'-sku'?: Array<string>;
		/** **PRODUCTS** The ID of the supplier associated with the product to include in the search. Can be used multiple times to search for objects with different values of this parameter. */
		supplier_id?: Array<string>;
		/** **PRODUCTS** The ID of the supplier associated with the product to exclude from the search. Can be used multiple times to search for objects with different values of this parameter. */
		'-supplier_id'?: Array<string>;
		/** **PRODUCTS** The ID of the brand associated with the product to include in the search. Can be used multiple times to search for objects with different values of this parameter. */
		brand_id?: Array<string>;
		/** **PRODUCTS** The ID of the brand associated with the product to exclude from the search. Can be used multiple times to search for objects with different values of this parameter. */
		'-brand_id'?: Array<string>;
		/** **PRODUCTS** The ID of the tag associated with the product to include in the search. Can be used multiple times to search for objects with different values of this parameter. */
		tag_id?: Array<string>;
		/** **PRODUCTS** The ID of the tag associated with the product to exclude from the search. Can be used multiple times to search for objects with different values of this parameter. */
		'-tag_id'?: Array<string>;
		/** **PRODUCTS** The ID of the product type associated with the product to include in the search. Can be used multiple times to search for objects with different values of this parameter. */
		product_type_id?: Array<string>;
		/** **PRODUCTS** The ID of the product type associated with the product to exclude from the search. Can be used multiple times to search for objects with different values of this parameter. */
		'-product_type_id'?: Array<string>;
		/** **PRODUCTS** The ID of the variant parent product associated with the product to include in the search. Can be used multiple times to search for objects with different values of this parameter. */
		variant_parent_id?: Array<string>;
		/** **PRODUCTS** The ID of the variant parent product associated with the product to exclude from the search. Can be used multiple times to search for objects with different values of this parameter. */
		'-variant_parent_id'?: Array<string>;
		/** **CUSTOMERS** The `customer_code` associated with the customer to find. */
		customer_code?: string;
		/** **CUSTOMERS** The `email` address associated with the customer to find. */
		email?: string;
		/** **CUSTOMERS** The `first_name` for the customers to find. */
		first_name?: string;
		/** **CUSTOMERS** The `last_name` for the customers to find. */
		last_name?: string;
		/** **CUSTOMERS** The `company_name` for the customers to find. */
		company_name?: string;
		/** **CUSTOMERS** The `mobile number` for the customers to find. */
		mobile?: string;
		/** **CUSTOMERS** The `phone number` for the customers to find. */
		phone?: string;
	};
	'securityEvents.list': {
		/** The maximum number of events to return per page. Defaults to 100. Values above 1,000 are capped at 1,000. */
		page_size?: number;
		/** The number of objects to skip. */
		offset?: number;
		/** The inclusive lower bound for `occurred_at`. Use a UTC timestamp in `YYYY-MM-DDTHH:mm:ss` format without a timezone suffix. Invalid values are ignored. */
		from?: string;
		/** The inclusive upper bound for `occurred_at`. Use a UTC timestamp in `YYYY-MM-DDTHH:mm:ss` format without a timezone suffix. Invalid values are ignored. */
		to?: string;
		/** Sorts results by `occurred_at`. Use `asc` or `ASC` for ascending order. If omitted or set to any other value, results are sorted in descending order. */
		order?: string;
	};
	'serialnumbers.create': {
		/** The actual serial number value. */
		code: string;
		/** The ID of the outlet where the serial number is located. */
		outlet_id: string;
		/** The ID of the product associated with the serial number. */
		product_id: string;
	};
	'serialnumbers.delete': {
		/** The serial number id */
		id: string;
	};
	'serialnumbers.get': {
		/** The serial number id */
		id: string;
	};
	'serialnumbers.list': {
		/** A product ID. This filters the serial numbers to only include ones on this product. */
		product_id?: string;
		/** An outlet ID. This filters the serial numbers to only include ones on this outlet. */
		outlet_id?: string;
		/** A sale ID. This filters the serial numbers to only include ones that were sold in the specified sale. */
		sale_id?: string;
		/** A line item ID. This filters the serial numbers to only include ones sold in the specified line item. */
		line_item_id?: string;
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
	};
	'serviceItems.getCustomer': {
		/** The customer id */
		customer_id: string;
		/** The lower limit for the service id to be included in the response. For proper pagination, it needs to be the item id of the last item in the response from your previous request. */
		after?: number;
		/** The maximum number of items to be returned in the response. */
		limit?: number;
	};
	'serviceStatuses.create': {
		/** Human-readable name for the status. */
		name: string;
	};
	'serviceStatuses.delete': {
		/** ID of the service status */
		id: string;
	};
	'serviceStatuses.get': {
		/** ID of the service status */
		id: string;
	};
	'serviceStatuses.list': Record<string, never>;
	'serviceStatuses.update': {
		/** ID of the service status */
		id: string;
		/** New display order. Can be set to null to clear it. */
		display_order?: number | null;
		/** New human-readable name for the status. If provided, must not be blank. */
		name?: string;
	};
	'services.create': {
		/** The user assigned to work on the service order */
		assigned_user_id?: string;
		/** The customer associated with the service */
		customer_id: string;
		/** Deprecated. Additional custom fields for the service order */
		extra_fields?: {
			/** Deprecated: Use top-level location field instead. Location where the service will be performed */
			location?: string;
			/** Deprecated: Use top-level Notes field instead. Additional note for the service order */
			note?: string;
		};
		/** Service item and its details */
		item?: {
			/** Item description */
			description?: string;
			/** Item's initial condition */
			initial_condition?: string;
			/** ID of an already existing item */
			item_id?: string;
			/** Item name */
			item_name?: string;
			/** Item serial number */
			serial_number?: string;
		};
		/** The ID of a custom service status to assign to this order. When provided, overrides the `status` field. */
		job_status_id?: string | null;
		/** Location where the service will be performed */
		location?: string;
		/** Notes associated with the service order */
		notes?: Array<{
			/** The body of the note */
			body?: string;
			/** The date and time when the note was created (possible to pre-date the note) */
			created_at?: string;
			/** Whether the note is visible to customer (printed on the service receipt or not) */
			is_visible_to_customer?: boolean;
		}>;
		/** The outlet of the service order */
		outlet_id: string;
		/** The register of the service order */
		register_id: string;
		/** The status of the service order */
		status?: string;
	};
	'services.get': {
		/** ID of the service to get */
		id: string;
	};
	'services.list': {
		/** The lower limit for the service id to be included in the response. For proper pagination, it needs to be the service id of the last item in the response from your previous request. */
		after?: number;
		/** The maximum number of items to be returned in the response. */
		limit?: number;
	};
	'servicesAgenda.getOutlet': {
		/** The size, in days, of the time window for which the agenda is requested. */
		days?: number;
		/** The first date of the time window for which the agenda is requested. */
		start_date: string;
		/** The timezone in which the agenda is requested. When provided, the agenda returned will account for time changes like daylight savings. */
		timezone?: string;
		outlet_id: string;
	};
	'shifts.list': {
		/** Exclusive lower bound for shift versions. Values that cannot be parsed as integers are ignored. */
		after?: number;
		/** Exclusive upper bound for shift versions. Values that cannot be parsed as integers are ignored. */
		before?: number;
		/** Maximum number of shifts to return. Defaults to 1000; larger values are capped at 1000. A value of 0 returns an empty page. */
		page_size?: number;
	};
	'stockAdjustments.create': {
		/** The stock adjustments to create. */
		stock_adjustments: Array<LightspeedRetailCreatestockadjustmentsCreateStockAdjustmentItemInput>;
	};
	'stockAdjustments.list': {
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Return records with a version greater than this value. */
		after?: number;
		/** Return records with a version less than this value. */
		before?: number;
	};
	'storeCredits.createBalancesBulk': {
		body: Array<string>;
	};
	'storeCredits.createBulk': {
		body: Array<string>;
	};
	'storeCredits.createHold': {
		/** The customer id to create a hold for. */
		customer_id: string;
		amount: LightspeedRetailCreatestorecreditholdStoreCreditPositiveDecimalInputInput;
		/** The client id is a unique transaction identifier. See StoreCreditTransactionParams */
		client_id?: string;
	};
	'storeCredits.createHoldReverse': {
		/** The customer id of the hold owner */
		customer_id: string;
		/** URL-safe base64-encoded eight-byte ID of the previous HOLD transaction. */
		reference_id: string;
	};
	'storeCredits.createTransactions': {
		/** The customer id to apply the store transaction to. */
		customer_id: string;
		/** The type of the transaction */
		type: 'ISSUE' | 'REDEMPTION' | 'REVERSE';
		amount?:
			| LightspeedRetailCreatestorecredittransactionStoreCreditPositiveDecimalInputInput
			| LightspeedRetailCreatestorecredittransactionStoreCreditNegativeDecimalInputInput
			| LightspeedRetailCreatestorecredittransactionStoreCreditDecimalInputInput;
		sale_id?: string | null | string;
		/** Optional idempotency identifier, normally the transaction ID from the client system. Maximum length is 36 bytes. */
		client_id?: string | null;
		/** The notes associated with the transaction. */
		notes?: string | null;
		/** The user id of the person who handled the transaction. */
		user_id?: string;
		/** Optional URL-safe base64-encoded eight-byte transaction reference, not a UUID. */
		reference_id?: string | null;
		/** URL-safe base64-encoded eight-byte ID of a HOLD to reverse before applying this REDEMPTION. The amounts must match exactly. */
		hold_id?: string | null;
	};
	'storeCredits.get': {
		/** Customer id */
		customer_id: string;
		/** Maximum number of transactions to return. */
		limit?: number;
		/** Number of transactions to skip. */
		offset?: number;
	};
	'storeCredits.list': {
		/** The maximum number of items to be returned in the response */
		page_size?: number;
		/** Number of store-credit customer records to skip. */
		offset?: number;
		/** Repeat this query key to request supplementary customer metadata. Other values are ignored. */
		'includes[]'?: Array<'customer'>;
	};
	'storeCredits.listBalance': {
		/** Customer id */
		customer_id: string;
	};
	'storeCredits.listReport': Record<string, never>;
	'suppliers.create': {
		/** Contact information for the supplier. */
		contact: {
			/** The name of the supplier company. This field is defaulted to the supplier name if not provided. */
			company_name?: string | null;
			/** The contact email of the supplier. */
			email?: string | null;
			/** Fax number of the supplier. */
			fax?: string | null;
			/** The firstname of the contact person. */
			first_name?: string | null;
			/** The last name of the contact person. */
			last_name?: string | null;
			/** Mobile contact number of the supplier. */
			mobile?: string | null;
			/** Physical contact number of the supplier. */
			phone?: string | null;
			/** Line 1 address of the supplier's physical address. */
			physical_address1?: string | null;
			/** Line 2 address of the supplier's physical address. */
			physical_address2?: string | null;
			/** City of the supplier's physical address. */
			physical_city?: string | null;
			/** ID of the country of the supplier's physical address. */
			physical_country_id?: string | null;
			/** Postcode of the supplier's physical address. */
			physical_postcode?: string | null;
			/** State of the supplier's physical address. */
			physical_state?: string | null;
			/** Suburb of the supplier's physical address. */
			physical_suburb?: string | null;
			/** Line 1 address of the supplier's postal address. */
			postal_address1?: string | null;
			/** Line 2 address of the supplier's postal address. */
			postal_address2?: string | null;
			/** City of the supplier's postal address. */
			postal_city?: string | null;
			/** ID of the country of the supplier's postal address. */
			postal_country_id?: string | null;
			/** Postcode of the supplier's postal address. */
			postal_postcode?: string | null;
			/** State of the supplier's postal address. */
			postal_state?: string | null;
			/** Suburb of the supplier's postal address. */
			postal_suburb?: string | null;
			/** Twitter handle of the supplier contact. */
			twitter?: string | null;
			/** The website address of the supplier */
			website?: string | null;
		} | null;
		/** This is used for record-keeping purposes and it does not have any effect on your products. */
		default_markup?: number;
		/** The Supplier description. */
		description?: string | null;
		/** The Supplier name. */
		name: string;
	};
	'suppliers.delete': {
		/** The supplier id. */
		supplier_id: string;
	};
	'suppliers.get': {
		/** The supplier id */
		supplier_id: string;
	};
	'suppliers.list': {
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Indicates whether deleted items should be included in the response. */
		deleted?: boolean;
	};
	'suppliers.update': {
		/** The supplier id */
		supplier_id: string;
		/** Contact information for the supplier. */
		contact: {
			/** The name of the supplier company. This field is defaulted to the supplier name if not provided. */
			company_name?: string | null;
			/** The contact email of the supplier. */
			email?: string | null;
			/** Fax number of the supplier. */
			fax?: string | null;
			/** The firstname of the contact person. */
			first_name?: string | null;
			/** The last name of the contact person. */
			last_name?: string | null;
			/** Mobile contact number of the supplier. */
			mobile?: string | null;
			/** Physical contact number of the supplier. */
			phone?: string | null;
			/** Line 1 address of the supplier's physical address. */
			physical_address1?: string | null;
			/** Line 2 address of the supplier's physical address. */
			physical_address2?: string | null;
			/** City of the supplier's physical address. */
			physical_city?: string | null;
			/** ID of the country of the supplier's physical address. */
			physical_country_id?: string | null;
			/** Postcode of the supplier's physical address. */
			physical_postcode?: string | null;
			/** State of the supplier's physical address. */
			physical_state?: string | null;
			/** Suburb of the supplier's physical address. */
			physical_suburb?: string | null;
			/** Line 1 address of the supplier's postal address. */
			postal_address1?: string | null;
			/** Line 2 address of the supplier's postal address. */
			postal_address2?: string | null;
			/** City of the supplier's postal address. */
			postal_city?: string | null;
			/** ID of the country of the supplier's postal address. */
			postal_country_id?: string | null;
			/** Postcode of the supplier's postal address. */
			postal_postcode?: string | null;
			/** State of the supplier's postal address. */
			postal_state?: string | null;
			/** Suburb of the supplier's postal address. */
			postal_suburb?: string | null;
			/** Twitter handle of the supplier contact. */
			twitter?: string | null;
			/** The website address of the supplier */
			website?: string | null;
		} | null;
		/** This is used for record-keeping purposes and it does not have any effect on your products. */
		default_markup?: number;
		/** The Supplier description. */
		description?: string | null;
		/** The Supplier name. */
		name: string;
	};
	'tags.create': {
		/** The Tag name. */
		name: string;
	};
	'tags.delete': {
		/** The tag id. */
		tag_id: string;
	};
	'tags.get': {
		/** The tag id. */
		tag_id: string;
	};
	'tags.list': {
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
		/** Indicates whether deleted items should be included in the response. */
		deleted?: boolean;
	};
	'tags.update': {
		/** The tag id */
		tag_id: string;
		/** The Tag name. */
		name: string;
	};
	'taxes.create': {
		/** Whether the tax is exempt for clothing and footwear. This is applicable for tax exclusive retailers only. */
		clothing_footwear_exemption?: boolean;
		/** The threshold value for clothing and footwear exemption. This is applicable for tax exclusive retailers only. */
		clothing_footwear_threshold_value?: number;
		/** The Tax name. */
		name: string;
		/** The Tax rate percentage. */
		rate: number;
		/** Whether the tax applies over the threshold. This is applicable for tax exclusive retailers only. */
		tax_over_threshold?: boolean;
	};
	'taxes.get': {
		/** The tax id. */
		id: string;
	};
	'taxes.list': {
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
	};
	'user.list': Record<string, never>;
	'users.createBulk': {
		body: LightspeedRetailGetusersbyidGetUsersByIdsRequestInput;
	};
	'users.delete': {
		/** A valid user id that is not the current user nor a primary admin */
		id: string;
	};
	'users.deleteManySessions': {
		/** A valid user id */
		id: string;
	};
	'users.get': {
		/** A valid user id */
		id: string;
	};
	'users.getSaleTotals': {
		/** A valid user id */
		id: string;
	};
	'users.list': {
		/** The lower limit for the version numbers to be included in the response. */
		after?: number;
		/** The upper limit for the version numbers to be included in the response. */
		before?: number;
		/** Indicates whether deleted users should be included in the response. Use `1` to include deleted users or `0` to exclude them. */
		deleted?: '0' | '1';
		/** The maximum number of items to be returned in the response. */
		page_size?: number;
	};
	'variantAttributes.create': {
		name: string;
	};
	'variantAttributes.delete': {
		/** The object identifier of the Variant Attribute to delete. */
		attribute_id: string;
	};
	'variantAttributes.get': {
		/** The object identifier of the Variant Attribute to retrieve. */
		attribute_id: string;
		/** Indicates whether deleted items should be included in the response. */
		deleted?: boolean;
	};
	'variantAttributes.list': {
		/** Indicates whether deleted items should be included in the response. */
		deleted?: boolean;
	};
	'variantAttributes.update': {
		/** The object identifier of the Variant Attribute to update. */
		attribute_id: string;
		name: string;
	};
	'webhooks.create': {
		/** Whether this webhook is enabled or not */
		active: boolean;
		type: LightspeedRetailPostWebhooksWebhookTypeInput;
		/** The URL to send webhooks to */
		url: string;
	};
	'webhooks.delete': {
		id: string;
	};
	'webhooks.get': {
		id: string;
	};
	'webhooks.list': Record<string, never>;
	'webhooks.update': {
		id: string;
		/** Whether this webhook is enabled or not */
		active: boolean;
		type: LightspeedRetailPutWebhooksIdWebhookTypeInput;
		/** The URL to send webhooks to */
		url: string;
	};
	'workflows.createCustomFields': {
		/** Should this custom field be editable in the UI. */
		editable_in_ui?: boolean;
		/** The type of entity. */
		entity: 'sale' | 'line_item' | 'customer' | 'product';
		name: string;
		/** Should this custom field be printed on receipts. */
		print_on_receipt?: boolean;
		title: string;
		/** The type of the value to be stored using this custom field. */
		type:
			| 'string'
			| 'integer'
			| 'boolean'
			| 'date'
			| 'product_id'
			| 'qrcode'
			| 'string_array';
		/** Should this custom field be visible in the UI. */
		visible_in_ui?: boolean;
	};
	'workflows.createCustomFieldsValues': {
		/** The entity type. */
		entity: 'sale' | 'line_item' | 'customer' | 'product';
		/** The ID of entity. */
		entity_id: string;
		/** The values. */
		values: Array<{
			boolean_value?: boolean;
			integer_value?: number;
			/** The name of the custom field to set a value for. Must match an existing custom field name for the entity type. */
			name: string;
			string_value: string;
		}>;
	};
	'workflows.createRemoteRules': {
		url: string;
	};
	'workflows.createRules': {
		event_type:
			| 'sale.ready_for_payment'
			| 'sale.line_items.added'
			| 'sale.customer.changed'
			| 'sale.created'
			| 'sale.updated';
		remote_rule_id: string;
	};
	'workflows.deleteCustomFields': {
		/** The ID of the custom field that you want deleted. */
		id: string;
	};
	'workflows.deleteRemoteRules': {
		/** The ID of the remote business rules that you want deleted. */
		id: string;
	};
	'workflows.deleteRules': {
		/** The ID of the business rules that you want deleted. */
		id: string;
	};
	'workflows.listCustomFields': {
		/** The entity type. */
		entity: 'sale' | 'line_item' | 'customer' | 'product';
	};
	'workflows.listCustomFieldsValues': {
		/** The entity type. */
		entity: 'sale' | 'line_item' | 'customer' | 'product';
		/** The entity ID. */
		entity_id: string;
	};
	'workflows.listRemoteRules': Record<string, never>;
	'workflows.listRules': Record<string, never>;
	'workflows.updateCustomFields': {
		/** The ID of the custom field that you want to update. */
		id: string;
		/** Should this custom field be editable in the UI. */
		editable_in_ui?: boolean;
		/** Should this custom field be printed on receipts. */
		print_on_receipt?: boolean;
		title?: string;
		/** Should this custom field be visible in the UI. */
		visible_in_ui?: boolean;
	};
};

export type LightspeedRetailOperationOutputs = {
	'auditlogEvents.list': LightspeedRetailGetauditlogeventsAuditLogEventsResponse;
	'brands.create': {
		/** The id of brand created. */
		data?: string | null;
	};
	'brands.delete': {
		payload?: {
			data?: {
				/** The id of the brand deleted. */
				id?: string | null;
				/** The id of the asynchronous job to disassociate products from the deleted brand. */
				job_id?: string | null;
			} | null;
		} | null;
	};
	'brands.get': LightspeedRetailGetbrandbyidBrandResponse;
	'brands.list': LightspeedRetailListbrandsBrandCollection;
	'brands.update': {
		data?: {
			/** The id of the brand. */
			id?: string | null;
		} | null;
	};
	'buttonLayouts.get': LightspeedRetailGetbuttonlayoutbyidButtonLayout;
	'buttonLayouts.list': LightspeedRetailListbuttonlayoutsButtonLayoutCollection;
	'channelRequests.get': LightspeedRetailGetsinglerequestRequestSingleResponse;
	'channelRequests.getsinglerequesttext': {
		/** The response body as text. */
		text: string;
		/** The content type Lightspeed Retail answered with. */
		contentType: string | null;
	};
	'channelRequests.list': LightspeedRetailListrequestsRequestCollectionResponse;
	'channels.list': LightspeedRetailListchannelsChannelCollectionResponse;
	'consignments.create': LightspeedRetailCreateconsignmentConsignmentResponse;
	'consignments.createBulk': {
		data?: {
			product_id?: {
				count?: string | null;
				received?: string | null;
			} | null;
		} | null;
	};
	'consignments.createProducts': LightspeedRetailCreateconsignmentproductInventoryCountItemResponse;
	'consignments.delete': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'consignments.deleteProducts': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'consignments.get': LightspeedRetailGetconsignmentbyidConsignmentResponse;
	'consignments.list': LightspeedRetailGetconsignmentsConsignmentCollection;
	'consignments.listProducts': LightspeedRetailListproductsbyconsignmentidConsignmentProductCollection;
	'consignments.listTotals': LightspeedRetailListconsignmenttotalsConsignmentTotalsResponse;
	'consignments.update': LightspeedRetailUpdateconsignmentbyidConsignmentResponse;
	'consignments.updateProducts': LightspeedRetailUpdateproductinconsignmentConsignmentProductResponse;
	'customInventoryAdjustmentReasons.create': LightspeedRetailCreatecustominventoryadjustmentreasonCustomInventoryAdjustmentReasonSingleton;
	'customInventoryAdjustmentReasons.list': LightspeedRetailListcustominventoryadjustmentreasonsCustomInventoryAdjustmentReasonCollection;
	'customInventoryAdjustmentReasons.update': LightspeedRetailUpdatecustominventoryadjustmentreasonCustomInventoryAdjustmentReasonSingleton;
	'customerGroups.create': LightspeedRetailCreatecustomergroupCustomerGroupResponse;
	'customerGroups.createCustomers': boolean;
	'customerGroups.deleteManyCustomers':
		| string
		| {
				/** Lightspeed Retail accepted the call; it answered with no body. */ success: true;
		  };
	'customerGroups.get': LightspeedRetailGetcustomergroupbyidCustomerGroupResponse;
	'customerGroups.list': LightspeedRetailListcustomergroupsCustomerGroupCollection;
	'customerGroups.listCustomers': LightspeedRetailGetcustomergroupcustomersCustomerCollection;
	'customerGroups.update': LightspeedRetailUpdatecustomergroupCustomerGroupResponse;
	'customerTaxes.createBulk': LightspeedRetailCustomertaxesbulkupdateCustomerTaxBulkResponse;
	'customerTaxes.list': LightspeedRetailListcustomertaxesCustomerTaxCollection;
	'customers.create': LightspeedRetailCreatecustomerCustomerResponse;
	'customers.createAddresses': LightspeedRetailCreatecustomeraddressCustomerAddressCreateResponse;
	'customers.createContactChannels': LightspeedRetailCreatecustomercontactchannelContactChannelResponse;
	'customers.createContactChannelsDefault': LightspeedRetailSetdefaultcustomercontactchannelContactChannelResponse;
	'customers.delete': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'customers.deleteAddresses': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'customers.deleteContactChannels': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'customers.get': LightspeedRetailGetcustomerbyidCustomerResponse;
	'customers.getAddresses': LightspeedRetailGetcustomeraddressCustomerAddressResponse;
	'customers.getContactChannels': LightspeedRetailGetcustomercontactchannelContactChannelResponse;
	'customers.list': LightspeedRetailListcustomersCustomerCollection;
	'customers.listAddresses': LightspeedRetailListcustomeraddressesCustomerAddressCollection;
	'customers.listContactChannels': LightspeedRetailListcustomercontactchannelsContactChannelCollection;
	'customers.update': LightspeedRetailUpdatecustomerbyidCustomerResponse;
	'customers.updateAddresses': LightspeedRetailUpdatecustomeraddressCustomerAddressResponse;
	'customers.updateContactChannels': LightspeedRetailSetcustomercontactchannelsContactChannelCollection;
	'customers.updatecustomercontactchannel': LightspeedRetailUpdatecustomercontactchannelContactChannelResponse;
	'discount.create': LightspeedRetailApplydiscountDiscountResponse;
	'fulfillments.createFulfill': LightspeedRetailPostfulfilllineitemsFulfillLineItemsResponse;
	'fulfillments.createPack': LightspeedRetailPostpacklineitemsPackLineItemsResponse;
	'fulfillments.createPick': LightspeedRetailPostpicklineitemsPickLineItemsResponse;
	'fulfillments.list': LightspeedRetailGetfulfillmentsummaryFulfillmentSummaryResponse;
	'fulfillments.listHistory': LightspeedRetailGetfulfillmenthistoryFulfillmentHistoryResponse;
	'fulfillments.postfulfillsale': LightspeedRetailPostfulfillsaleFulfillSaleResponse;
	'giftCards.create': LightspeedRetailCreategiftcardGiftCardSingleton;
	'giftCards.createTransactions': LightspeedRetailCreategiftcardtransactionGiftCardTransactionSingleton;
	'giftCards.deleteById': LightspeedRetailVoidgiftcardbyidGiftCardSingleton;
	'giftCards.deleteByNumber': LightspeedRetailVoidgiftcardbynumberGiftCardSingleton;
	'giftCards.deleteTransactions': LightspeedRetailReversegiftcardtransactionGiftCardTransactionSingleton;
	'giftCards.getById': LightspeedRetailFindgiftcardbyidGiftCardSingleton;
	'giftCards.getByNumber': LightspeedRetailFindgiftcardbynumberGiftCardSingleton;
	'giftCards.getTransactions': LightspeedRetailFindgiftcardbytransactionidGiftCardSingleton;
	'giftCards.list': LightspeedRetailListgiftcardsGiftCardCollection;
	'inventory.create': Array<LightspeedRetailListinventoryrecordsInventory>;
	'inventory.createReorderPoints': LightspeedRetailSetreorderpointsReorderPointsCollection;
	'inventory.get': Array<LightspeedRetailListproductinventoryrecordsInventory>;
	'inventoryLevels.create': Array<LightspeedRetailListinventorylevelsInventoryLevel> | null;
	'inventoryLevels.get': Array<LightspeedRetailListproductinventorylevelsInventoryLevel> | null;
	'loyalty.createAdjustmentsBulk': LightspeedRetailBulkadjustloyaltybalancesLoyaltyAdjustmentResponse;
	'outletTaxes.list': LightspeedRetailListoutletproducttaxesOutletTaxCollection;
	'outlets.get': LightspeedRetailGetoutletbyidOutletResponse;
	'outlets.list': LightspeedRetailListoutletsOutletCollection;
	'packingSlip.get': {
		/** The response body as text. */
		text: string;
		/** The content type Lightspeed Retail answered with. */
		contentType: string | null;
	};
	'partialPackingSlip.create': {
		/** The response body as text. */
		text: string;
		/** The content type Lightspeed Retail answered with. */
		contentType: string | null;
	};
	'partner.createBillingToken': {
		data?: LightspeedRetailPartnertokenPartnerSubscriptionTokenResponse | null;
	};
	'partner.createBillingUpdateSubscriptionToken': {
		data?: LightspeedRetailPartnerupdatesubscriptiontokenPartnerSubscriptionTokenResponse | null;
	};
	'partner.getBillingSubscriptions': {
		data?: LightspeedRetailPartnersubscriptionPartnerSubscription | null;
	};
	'partner.getBillingToken': {
		data?: LightspeedRetailPartnertokengetPartnerSubscriptionToken | null;
	};
	'partner.listBillingSubscriptions': {
		data?: LightspeedRetailPartnersubscriptionsPartnerSubscriptions | null;
	};
	'paymentTypes.list': LightspeedRetailListpaymenttypesPaymentTypeCollection;
	'priceBookProducts.list': LightspeedRetailListpricebookproductsPriceBookProductCollection;
	'priceBooks.create': LightspeedRetailCreatepricebookv3PriceBookCreateResponse;
	'priceBooks.createProducts': LightspeedRetailAddpricebookproductsPriceBookProductsUpdateResponse;
	'priceBooks.deleteManyProducts': LightspeedRetailDeletepricebookproductsPriceBookProductsUpdateResponse;
	'priceBooks.get': LightspeedRetailGetpricebookbyidv3PriceBookResponse;
	'priceBooks.list': LightspeedRetailListpricebooksv3PriceBookCollection;
	'priceBooks.listProducts': LightspeedRetailGetpricebookproductsforpricebookPriceBookProductCollection;
	'priceBooks.replaceProducts': LightspeedRetailUpdatepricebookproductswithputopPriceBookProductsUpdateResponse;
	'priceBooks.update': LightspeedRetailUpdatepricebookv3PriceBookUpdateResponse;
	'priceBooks.updateProducts': LightspeedRetailUpdatepricebookproductsPriceBookProductsUpdateResponse;
	'productCategories.createBulk': {
		data?: Array<{
			/** The category id. If updated, its existing, if created, it is the issued id. */
			id?: string | null;
			/** The saved category name. */
			name?: string | null;
			/** The parent category id, if the category is not a root. If the new category in the request was referencing pseudo parent, this refers to the created parent's real id. */
			parent_category_id?: string | null;
			/** A reference back to the pseudo id given for this category in the request. */
			payload_id?: string | null;
		}> | null;
	};
	'productCategories.deleteManyBulk': {
		data?: {
			/** The list of categories deleted. */
			categories?: Array<{
				/** The id of the category deleted, and the subsequent descendent categories deleted. */
				ids?: Array<string> | null;
				/** The id of the asynchronous job to move products to an either the parent category or unassign the product from the category. */
				job_id?: string | null;
			}> | null;
		} | null;
	};
	'productCategories.list': {
		data?: {
			/** The list of product categories, sorted by the full category path alphabetically ascending. In other words, by sorting category path, it will be sorted per category level in alphabetical order. */
			categories?: Array<LightspeedRetailListproductcategoriesProductCategory> | null;
		} | null;
		page_info?: {
			/** True if there are more pages available in the next page. */
			has_next?: boolean | null;
			/** If there are more results, this is the value to use as "after" to retrieve the next set of results. */
			last_seen?: string | null;
		} | null;
	};
	'productFamilies.create': {
		data?: {
			/** ID of the created product family */
			product_family_id?: string | null;
			/** Array of created product IDs */
			product_ids?: Array<string> | null;
		} | null;
	};
	'productFamilies.createImages': LightspeedRetailAddproductfamilyimageAddImageResponse;
	'productFamilies.createProducts': {
		data?: {
			/** Array of created product IDs */
			product_ids?: Array<string> | null;
		} | null;
	};
	'productFamilies.delete': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'productFamilies.deleteImages': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'productFamilies.get': LightspeedRetailGetproductfamilybyidProductFamilyResponse;
	'productFamilies.update': {
		data?: {
			/** ID of the updated product family */
			id?: string | null;
		} | null;
	};
	'productImages.get': LightspeedRetailGetproductimagedatabyidImageResponse;
	'productImages.update': LightspeedRetailSetimagepositionImageResponse;
	'productTypes.get': LightspeedRetailGetproducttypebyidProductTypeResponse;
	'products.createGenerateProductCodes': {
		data?: Array<LightspeedRetailGenerateproductcodesGenerateProductCodesResponseItem> | null;
	};
	'products.createImages': LightspeedRetailAddproductimageAddImageResponse;
	'products.delete': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'products.deleteImages': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'products.get': LightspeedRetailGetproductbyidProductResponse;
	'products.list': LightspeedRetailListproductsProductCollectionResponse;
	'products.listFamily': LightspeedRetailGetproductfamilybyproductidProductFamilyResponse;
	'products.listPriceBookProducts': LightspeedRetailGetpricebooksforproductPriceBookProductCollection;
	'products.update': {
		data?: {
			/** ID of the updated product */
			id?: string | null;
		} | null;
	};
	'promocode.createBulkActive': LightspeedRetailGetactivepromocodesbulkPromoCodesMap;
	'promocode.deleteManyBulk': LightspeedRetailDeletepromocodesbulkPromotionDeletePromoCodesResponse;
	'promotions.create': LightspeedRetailCreatepromotionPromotionResponse;
	'promotions.get': {
		data?: LightspeedRetailGetpromotionbyidPromotionResponse | null;
	};
	'promotions.getPromocodes': LightspeedRetailGetpromotionpromocodesPromotionPromoCodesResponse;
	'promotions.list': LightspeedRetailListpromotionsPromotionCollection;
	'promotions.listProducts': LightspeedRetailGetpromotionproductsPromotionProductsResponse;
	'promotions.listSearch': LightspeedRetailSearchpromotionsPromotionCollection;
	'promotions.update': LightspeedRetailUpdatepromotionPromotionResponse;
	'purchaseOrders.get': LightspeedRetailGetpurchaseorderbyidPurchaseOrderResponse;
	'purchaseOrders.list': LightspeedRetailListpurchaseordersPurchaseOrderCollectionResponse;
	'purchaseOrders.listDeliveries': LightspeedRetailListpurchaseorderdeliveriesPurchaseOrderDeliveryCollectionResponse;
	'purchaseOrders.listDeliveriesLineItems': LightspeedRetailListpurchaseorderdeliverylineitemsPurchaseOrderDeliveryLineItemCollectionResponse;
	'purchaseOrders.listLineItems': LightspeedRetailListpurchaseorderlineitemsPurchaseOrderLineItemCollectionResponse;
	'quotes.get': LightspeedRetailGetQuoteQuoteIdQuote;
	'quotes.list': LightspeedRetailGetQuotesQuotesCollection;
	'registers.close': LightspeedRetailCloseregisterRegisterResponse;
	'registers.get': LightspeedRetailGetregisterbyidRegisterResponse;
	'registers.list': LightspeedRetailListregistersRegisterCollection;
	'registers.listPaymentsSummary': LightspeedRetailRegisterpaymentssummaryRegisterPaymentsSummaryResponse;
	'registers.open': LightspeedRetailOpenregisterRegisterResponse;
	'retailer.get': LightspeedRetailGetretailerRetailerResponse;
	'sales.create': LightspeedRetailCreatesaleSaleResponse;
	'sales.get': LightspeedRetailGetsalebyidSaleResponse;
	'sales.list': LightspeedRetailListsalesSaleCollection;
	'sales.return': LightspeedRetailInitreturnsaleSaleResponse;
	'sales.update': LightspeedRetailUpdatesaleSaleResponse;
	'search.list': LightspeedRetailSearch1SearchResponse;
	'securityEvents.list': LightspeedRetailGetSecurityEventsAuditLogEventsResponse;
	'serialnumbers.create': LightspeedRetailCreateSerialnumberSerialNumberResponse;
	'serialnumbers.delete': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'serialnumbers.get': LightspeedRetailGetSerialnumberSerialNumberResponse;
	'serialnumbers.list': LightspeedRetailGetSerialnumbersSerialNumberCollection;
	'serviceItems.getCustomer': {
		has_next?: boolean | null;
		job_items?: Array<{
			created_at?: string | null;
			created_by?: string | null;
			initial_condition?: string | null;
			item_details?: {
				description?: string | null;
				serial_number?: string | null;
			} | null;
			item_id?: string | null;
			item_name?: string | null;
			updated_at?: string | null;
			updated_by?: string | null;
		}> | null;
		total_job_items?: number | null;
	};
	'serviceStatuses.create': LightspeedRetailCreateservicestatusServiceStatusDetails;
	'serviceStatuses.delete': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'serviceStatuses.get': LightspeedRetailGetservicestatusServiceStatusDetails;
	'serviceStatuses.list': Array<LightspeedRetailListservicestatusesServiceStatusDetails>;
	'serviceStatuses.update': LightspeedRetailUpdateservicestatusServiceStatusDetails;
	'services.create': LightspeedRetailCreateserviceDetailedService;
	'services.get': LightspeedRetailGetserviceDetailedService;
	'services.list': {
		/** Whether or not there are more pages available */
		has_next?: boolean | null;
		jobs?: Array<{
			service?: LightspeedRetailListservicesServiceOrder | null;
			service_item?: Record<string, LightspeedRetailJsonValue> | null;
		}> | null;
		/** Total number of jobs */
		total_jobs?: number | null;
	};
	'servicesAgenda.getOutlet': Array<LightspeedRetailGetAgendaOutletIdDailyAgenda>;
	'shifts.list': LightspeedRetailListshiftsShiftCollection;
	'stockAdjustments.create': LightspeedRetailCreatestockadjustmentsStockAdjustmentBatchResponse;
	'stockAdjustments.list': LightspeedRetailListstockadjustmentsStockAdjustmentCollection;
	'storeCredits.createBalancesBulk': LightspeedRetailBulkbalancesstorecreditlistStoreCreditBalancesBulkResponse;
	'storeCredits.createBulk': LightspeedRetailBulkstorecreditlistStoreCreditBulkResponse;
	'storeCredits.createHold': LightspeedRetailCreatestorecreditholdStoreCreditHoldTransaction;
	'storeCredits.createHoldReverse': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'storeCredits.createTransactions': LightspeedRetailCreatestorecredittransactionStoreCreditTransaction;
	'storeCredits.get': LightspeedRetailListstorecreditforcustomerStoreCreditCustomer;
	'storeCredits.list': LightspeedRetailListstorecreditStoreCreditCustomerListResponse;
	'storeCredits.listBalance': LightspeedRetailStorecreditbalanceforcustomerStoreCreditCustomerBalance;
	'storeCredits.listReport': LightspeedRetailStorecreditreportStoreCreditReport;
	'suppliers.create': {
		/** The id of the supplier created. */
		data?: string | null;
	};
	'suppliers.delete': {
		data?: {
			/** The id of the supplier deleted. */
			id?: string | null;
			/** The id of the asynchronous job to disassociate products from the supplier. */
			job_id?: string | null;
		} | null;
	};
	'suppliers.get': LightspeedRetailGetsupplierbyidSupplierResponse;
	'suppliers.list': LightspeedRetailListsuppliersSupplierCollection;
	'suppliers.update': {
		/** The id of the supplier updated. */
		id?: string | null;
	};
	'tags.create': {
		/** The id of the created tag. */
		data?: string | null;
	};
	'tags.delete': {
		data?: {
			/** The id of the tag deleted. */
			id?: string | null;
			/** The id of the asynchronous job to disassociate products from the tag. */
			job_id?: string | null;
		} | null;
	};
	'tags.get': LightspeedRetailGettagbyidTagResponse;
	'tags.list': LightspeedRetailListtagsTagCollection;
	'tags.update': {
		data?: {
			/** The id of the tag updated. */
			id?: string | null;
			/** The id of the asynchronous job to republish products associated with the tag. */
			job_id?: string | null;
		} | null;
	};
	'taxes.create': LightspeedRetailCreatetaxTaxResponse;
	'taxes.get': LightspeedRetailGettaxbyidTaxResponse;
	'taxes.list': LightspeedRetailListtaxesTaxCollection;
	'user.list': LightspeedRetailGetuserUserResponse;
	'users.createBulk': LightspeedRetailGetusersbyidUserCollection;
	'users.delete': LightspeedRetailDeleteuserbyidUserResponse;
	'users.deleteManySessions': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': LightspeedRetailGetuserbyidUserResponse;
	'users.getSaleTotals': LightspeedRetailGetsalestotalsforuserbyidUserSaleTotalResponse;
	'users.list': LightspeedRetailListusersUserCollection;
	'variantAttributes.create': LightspeedRetailCreatevariantattributeVariantAttributeCreateResponse;
	'variantAttributes.delete': LightspeedRetailDeletevariantattributeVariantAttributeDeleteResponse;
	'variantAttributes.get': LightspeedRetailGetvariantattributesVariantAttributeResponse;
	'variantAttributes.list': LightspeedRetailListvariantattributesVariantAttributesListResponse;
	'variantAttributes.update': LightspeedRetailUpdatevariantattributeVariantAttributeUpdateResponse;
	'webhooks.create': {
		data?: LightspeedRetailPostWebhooksWebhook | null;
	};
	'webhooks.delete': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': {
		data?: LightspeedRetailGetWebhooksIdWebhook | null;
	};
	'webhooks.list': {
		data?: Array<LightspeedRetailGetWebhooksWebhook> | null;
	};
	'webhooks.update': {
		data?: LightspeedRetailPutWebhooksIdWebhook | null;
	};
	'workflows.createCustomFields': {
		data?: LightspeedRetailCreatecustomfieldCustomFieldDefinition | null;
	};
	'workflows.createCustomFieldsValues': LightspeedRetailSetcustomfieldvaluesCustomFieldValueCollection;
	'workflows.createRemoteRules': {
		data?: LightspeedRetailCreateRemoteRuleRemoteBusinessRule | null;
	};
	'workflows.createRules': {
		data?: LightspeedRetailCreateRuleBusinessRule | null;
	};
	'workflows.deleteCustomFields': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'workflows.deleteRemoteRules': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'workflows.deleteRules': {
		/** Lightspeed Retail accepted the call; it answered with no body. */
		success: true;
	};
	'workflows.listCustomFields': LightspeedRetailGetcustomfieldsCustomFieldDefinitionCollection;
	'workflows.listCustomFieldsValues': LightspeedRetailGetcustomfieldvaluesCustomFieldValueCollection;
	'workflows.listRemoteRules': {
		data?: Array<LightspeedRetailGetRemoteRulesRemoteBusinessRule> | null;
	};
	'workflows.listRules': {
		data?: Array<LightspeedRetailGetRulesBusinessRule> | null;
	};
	'workflows.updateCustomFields': {
		data?: LightspeedRetailUpdateCustomFieldCustomFieldDefinition | null;
	};
};
