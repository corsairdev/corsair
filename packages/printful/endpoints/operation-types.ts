// Generated from Printful's OpenAPI spec (https://developers.printful.com/docs/,
// fetched 2026-12-08); printful-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type PrintfulJsonValue =
	| null
	| boolean
	| number
	| string
	| PrintfulJsonValue[]
	| { [key: string]: PrintfulJsonValue | undefined };

/** Text for most options, true or false for a switch (`lifelike`), a list for thread colors. */
export type PrintfulV1OptionValue = string | number | boolean | Array<string>;

export const PRINTFUL_OPERATION_IDS = [
	'approvalSheets.download',
	'approvalSheets.list',
	'catalog.getCategories',
	'catalog.getCategory',
	'catalog.getProduct',
	'catalog.getProductAvailability',
	'catalog.getProductPrices',
	'catalog.getSizeGuide',
	'catalog.getVariant',
	'catalog.getVariantAvailability',
	'catalog.getVariantPrices',
	'catalog.listMockupStyles',
	'catalog.listMockupTemplates',
	'catalog.listProductCategories',
	'catalog.listProductImages',
	'catalog.listProducts',
	'catalog.listShippingCountries',
	'catalog.listVariantImages',
	'catalog.listVariants',
	'countries.list',
	'files.create',
	'files.get',
	'legacyApprovalSheets.approveDesign',
	'legacyApprovalSheets.list',
	'legacyApprovalSheets.submitApprovalSheetBulkChanges',
	'legacyApprovalSheets.submitApprovalSheetChanges',
	'legacyCatalog.getCategories',
	'legacyCatalog.getCategory',
	'legacyCatalog.getProduct',
	'legacyCatalog.getSizeGuide',
	'legacyCatalog.getVariant',
	'legacyCatalog.listProducts',
	'legacyCountries.list',
	'legacyFiles.create',
	'legacyFiles.get',
	'legacyFiles.threadColors',
	'legacyMockups.createGeneratorTask',
	'legacyMockups.getPrintfiles',
	'legacyMockups.getTask',
	'legacyMockups.getTemplates',
	'legacyOrders.cancel',
	'legacyOrders.confirm',
	'legacyOrders.create',
	'legacyOrders.estimateCosts',
	'legacyOrders.get',
	'legacyOrders.list',
	'legacyOrders.update',
	'legacyScopes.list',
	'legacyShipping.calculateRates',
	'legacyStores.changePackingSlip',
	'legacyStores.get',
	'legacyStores.list',
	'legacyWarehouseProducts.get',
	'legacyWarehouseProducts.list',
	'legacyWebhooks.configure',
	'legacyWebhooks.disable',
	'legacyWebhooks.get',
	'mockups.createTasks',
	'mockups.listTasks',
	'orders.cancel',
	'orders.confirm',
	'orders.create',
	'orders.createItem',
	'orders.deleteItem',
	'orders.estimateCosts',
	'orders.get',
	'orders.getEstimation',
	'orders.getInvoice',
	'orders.getItem',
	'orders.list',
	'orders.listItems',
	'orders.listShipments',
	'orders.update',
	'orders.updateItem',
	'productTemplates.delete',
	'productTemplates.get',
	'productTemplates.list',
	'products.create',
	'products.createSyncVariant',
	'products.delete',
	'products.deleteSyncVariant',
	'products.get',
	'products.getSyncVariantById',
	'products.list',
	'products.update',
	'products.updateSyncVariant',
	'reports.getStatistics',
	'scopes.list',
	'shipping.calculateRates',
	'stores.get',
	'stores.getReports',
	'stores.list',
	'syncProducts.delete',
	'syncProducts.deleteStoreSyncVariant',
	'syncProducts.get',
	'syncProducts.getStoreSyncVariantById',
	'syncProducts.list',
	'syncProducts.updateStoreSyncVariant',
	'tax.getTaxCountries',
	'warehouseProducts.get',
	'warehouseProducts.list',
	'webhooks.configure',
	'webhooks.configureEvent',
	'webhooks.disable',
	'webhooks.disableEvent',
	'webhooks.get',
	'webhooks.getEvent',
] as const;

export type PrintfulOperationId = (typeof PRINTFUL_OPERATION_IDS)[number];

/** Information about the address */
export type PrintfulV1AddressInput = {
	/** Full name */
	name?: string;
	/** Company name */
	company?: string;
	/** Address line 1 */
	address1?: string;
	/** Address line 2 */
	address2?: string;
	/** City */
	city?: string;
	/** State code */
	state_code?: string;
	/** State name */
	state_name?: string;
	/** Country code */
	country_code?: string;
	/** Country name */
	country_name?: string;
	/** ZIP/Postal code */
	zip?: string;
	/** Phone number */
	phone?: string;
	/** Email address */
	email?: string;
	/** TAX number (`optional`, but in case of Brazil country this field becomes `required` and will be used as CPF/CNPJ number)<br> CPF format is 000.000.000-00 (14 characters);<br> CNPJ format is 00.000.000/0000-00 (18 characters). */
	tax_number?: string;
};

/** Order costs (Printful prices) */
export type PrintfulV1CostsInput = {
	/** 3 letter currency code */
	currency?: string;
	/** Total cost of all items */
	subtotal?: string;
	/** Discount sum */
	discount?: string;
	/** Shipping costs */
	shipping?: string;
	/** Digitization costs */
	digitization?: string;
	/** Additional fee for custom product */
	additional_fee?: string;
	/** Custom product fulfillment fee */
	fulfillment_fee?: string;
	/** Retail delivery fee */
	retail_delivery_fee?: string;
	/** Sum of taxes (not included in the item price) */
	tax?: string;
	/** Sum of vat (not included in the item price) */
	vat?: string;
	/** Grand Total (subtotal-discount+tax+vat+shipping) */
	total?: string;
};

/** Information about the File */
export type PrintfulV1FileInput = {
	/** Role of the file */
	type?: string;
	/** Source URL where the file is downloaded from. The use of .ai .psd and .tiff files have been depreciated, if your application uses these file types or accepts these types from users you will need to add validation. */
	url: string;
	/** Array of additional options for this file [See examples](#tag/Common/Options) */
	options?: Array<PrintfulV1FileOptionInput>;
	/** File name */
	filename?: string;
	/** Show file in the Printfile Library (default true) */
	visible?: boolean;
};

/** File option */
export type PrintfulV1FileOptionInput = {
	/** Option id */
	id: string;
	/** Option value */
	value: PrintfulV1OptionValue;
};

/** Placement and file mapping to be generated. */
export type PrintfulV1GenerationTaskFileInput = {
	/** Placement identifier (front, back, etc.). */
	placement?: string;
	/** Public URL where your file is stored. */
	image_url?: string;
	position?: PrintfulV1GenerationTaskFilePositionInput;
	/** Array of additional options for this file [See examples](#tag/Common/Options) */
	options?: Array<PrintfulV1FileOptionInput>;
};

/** Position */
export type PrintfulV1GenerationTaskFilePositionInput = {
	/** Positioning area width on print area in pixels */
	area_width?: number | null;
	/** Positioning area height on print area in pixels */
	area_height?: number | null;
	/** Width of the image in given area in pixels */
	width?: number;
	/** Height of the image in given area in pixels */
	height?: number;
	/** Image top offset in given area in pixels */
	top?: number;
	/** Image left offset in given area in pixels */
	left?: number;
};

/** Optional gift message for the packing slip */
export type PrintfulV1GiftInput = {
	/** Gift message title */
	subject?: string;
	/** Gift message text */
	message?: string;
};

/** Information about an item in the order */
export type PrintfulV1ItemInput = {
	/** Line item ID */
	id?: number;
	/** Line item ID from the external system */
	external_id?: string;
	/** Variant ID of the item ordered. See [Catalog API](#tag/Catalog-API) */
	variant_id?: number;
	/** Sync variant ID of the item ordered. [Example](#tag/Examples/Orders-API-examples/Using-a-sync-variant). */
	sync_variant_id?: number;
	/** External variant ID of the item ordered. [Example](#tag/Examples/Orders-API-examples/Using-sync-variant-with-external-ID). */
	external_variant_id?: string;
	/** Warehousing product variant ID of the item ordered. See Warehouse Products API */
	warehouse_product_variant_id?: number;
	/** The ID of a Product Template to generate the printfiles from. The `variant_id` field must be passed as well. Can't be combined with following fields: `sync_variant_id`, `external_variant_id`, `warehouse_product_variant_id`, `files`, `options`, `external_product_id`.… */
	product_template_id?: number;
	/** The External Product ID associated with a Product Template to generate the printfiles from. The `variant_id` field must be passed as well. Can't be combined with following fields: `sync_variant_id`, `external_variant_id`, `warehouse_product_variant_id`, `files`, `options`, `product_template_id`.… */
	external_product_id?: string;
	/** Number of items ordered (Limited to 1000 for one item) */
	quantity?: number;
	/** Printful price of the item */
	price?: string | number;
	/** Original retail price of the item to be displayed on the packing slip */
	retail_price?: string | number;
	/** Display name of the item. If not given, a name from the Printful system will be displayed on the packing slip */
	name?: string;
	product?: PrintfulV1ProductVariantInput;
	/** Array of attached printfiles / preview images */
	files?: Array<
		PrintfulV1FileInput & {
			position?: PrintfulV1GenerationTaskFilePositionInput & {
				/** Should limit printfile to print area */
				limit_to_print_area?: boolean;
			};
		}
	>;
	/** Array of additional options for this product [See examples](#tag/Common/Options) */
	options?: Array<PrintfulV1OptionInput>;
	/** Product identifier (SKU) from the external system */
	sku?: string;
	/** Whether the item belongs to discontinued product i.e. it's permanently unavailable */
	discontinued?: boolean;
	/** Whether the item is out of stock i.e. temporarily unavailable */
	out_of_stock?: boolean;
};

/** Order item information */
export type PrintfulV1ItemInfoInput = {
	/** Catalog Variant ID of the item ordered. See [Catalog API](#tag/Catalog-API) <span style="color:red">*Required if no other IDs given</span> */
	variant_id?: string;
	/** External Variant ID of the item ordered. See [Ecommerce Platform Sync API](#tag/Ecommerce-Platform-Sync-API). <span style="color:red">*Required if no other IDs given</span> */
	external_variant_id?: string;
	/** Warehouse product variant ID of the item ordered. See [Warehouse Products API](#tag/Warehouse-Products-API). <span style="color:red">*Required if no other IDs given</span> */
	warehouse_product_variant_id?: string;
	/** Number of items ordered */
	quantity: number;
	/** Item retail value - optional but can help to properly calculate */
	value?: string;
};

/** Additional options for the configured product/variant */
export type PrintfulV1ItemOptionInput = {
	/** Option id */
	id: string;
	/** Option value */
	value: PrintfulV1OptionValue;
};

/** Additional option for order item */
export type PrintfulV1OptionInput = {
	/** Option ID */
	id?: string;
	/** Option value */
	value?: PrintfulV1OptionValue;
};

/** Custom packing slip for this order. Example of a packing slip with explained fields can be found [here](#packing-slip). */
export type PrintfulV1PackingSlipInput = {
	/** Customer service email */
	email?: string;
	/** Customer service phone */
	phone?: string;
	/** Custom packing slip message */
	message?: string;
	/** URL address to a sticker we will put on a package. The provided image is converted to grayscale/1-bit monochrome image. */
	logo_url?: string;
	/** Store name override for the return address */
	store_name?: string;
	/** Your own Order ID that will be printed instead of Printful's Order ID */
	custom_order_id?: string;
};

/** Short information about the Printful Product and Variant */
export type PrintfulV1ProductVariantInput = {
	/** Variant ID */
	variant_id?: number;
	/** Product ID of this variant */
	product_id?: number;
	/** URL of a sample image for this variant */
	image?: string;
	/** Display name of this variant */
	name?: string;
};

/** Retail costs that are to be displayed on the packing slip for international shipments. Retail costs are used only if every item in order contains the `retail_price` attribute. */
export type PrintfulV1RetailCostsInput = {
	/** 3 letter currency code */
	currency?: string;
	/** Total cost of all items */
	subtotal?: string | number | null;
	/** Discount sum */
	discount?: string | number | null;
	/** Shipping costs */
	shipping?: string | number | null;
	/** Sum of taxes (not included in the item price) */
	tax?: string | number | null;
};

/** Recipient address information for shipping rate calculation. **Required fields:** - `country_code`: Always required **Conditionally required fields:** - `state_code`: Required for United States (US), Australia (AU), and Canada (CA) **Optional fields:** - All other fields are optional but… */
export type PrintfulV1ShippingRatesAddressInput = {
	/** Address line 1 */
	address1?: string;
	/** Address line 2 */
	address2?: string | null;
	/** City */
	city?: string;
	/** State/province code. Required for United States (US), Australia (AU), and Canada (CA). For other countries, this field is optional. */
	state_code?: string | null;
	/** Two-letter country code (ISO 3166-1 alpha-2) */
	country_code: string;
	/** ZIP or postal code */
	zip?: string | null;
	/** Phone number */
	phone?: string | null;
};

/** Information about the SyncProduct */
export type PrintfulV1SyncProductInput = {
	/** Product ID from the Ecommerce platform */
	external_id?: string;
	/** Product name */
	name: string;
	/** Thumbnail image URL. Although we do not limit thumbnail image size, we recommend to keep it reasonably small. */
	thumbnail?: string;
	/** Indicates if this Sync Product is ignored */
	is_ignored?: boolean;
};

/** Information about the SyncVariant */
export type PrintfulV1SyncVariantInput = {
	/** Variant ID from the Ecommerce platform */
	external_id?: string;
	/** Printful Variant ID that this Sync Variant is synced to */
	variant_id?: number;
	/** Retail price that this item is sold for */
	retail_price?: string;
	/** Indicates if this Sync Variant is ignored */
	is_ignored?: boolean;
	/** SKU of this Sync Variant */
	sku?: string | null;
	product?: PrintfulV1ProductVariantInput & PrintfulJsonValue;
	/** Array of attached printfiles / preview images */
	files?: Array<PrintfulV1SyncVariantFileInput>;
	/** Array of additional options for the configured product/variant [See examples](#tag/Common/Options) */
	options?: Array<PrintfulV1ItemOptionInput>;
	/** Indicates the status of the Sync Variant. */
	availability_status?:
		| 'active'
		| 'discontinued'
		| 'out_of_stock'
		| 'temporary_out_of_stock';
};

export type PrintfulV1SyncVariantFileInput = PrintfulV1FileInput &
	Record<string, PrintfulJsonValue>;

/** Should thread use 3d puff technique */
export type PrintfulV23dPuffOptionInput = {
	/** Option identifier */
	name: '3d_puff';
	/** Whether the 3d puff technique should be used for the layer. */
	value: boolean;
};

/** Information about the address */
export type PrintfulV2AddressInput = {
	/** Full name */
	name?: string;
	/** Company name */
	company?: string;
	/** Address line 1 */
	address1?: string;
	/** Address line 2 */
	address2?: string;
	/** City */
	city?: string;
	/** State code */
	state_code?: string;
	/** State name */
	state_name?: string;
	/** Country code */
	country_code?: string;
	/** Country name */
	country_name?: string;
	/** ZIP/Postal code */
	zip?: string;
	/** Phone number */
	phone?: string;
	/** Email address */
	email?: string;
	/** TAX number (`optional`, but in case of Brazil country this field becomes `required` and will be used as CPF/CNPJ number)<br> CPF format is 000.000.000-00 (14 characters);<br> CNPJ format is 00.000.000/0000-00 (18 characters). */
	tax_number?: string;
};

export type PrintfulV2BaseMockupProductInput = {
	/** Mockup product source */
	source: string;
	/** Used to specify style of mockups that should be generated. For example: * On the hanger * On the Male/Female model * Flat on the table * etc. Available mockup styles for catalog product can be found under _[Retrieve catalog product mockup styles](#operation/retrieveMockupStylesByProductId)_.… */
	mockup_style_ids?: Array<number>;
};

export type PrintfulV2CatalogItemInput = {
	/** Catalog source */
	source: 'catalog';
	/** ID of catalog variant */
	catalog_variant_id: number;
} & PrintfulV2ItemInput;

export type PrintfulV2CatalogMockupProductInput =
	PrintfulV2BaseMockupProductInput & {
		/** Catalog product identifier */
		catalog_product_id?: number;
		/** List of catalog variant identifiers for which mockups will be generated. Variants must belong to the catalog product specified with `catalog_product_id`. Multiple variants of the same color do not count towards the daily number of files limit. Meaning that for a Red T-Shirt of (S,M) sizes we… */
		catalog_variant_ids?: Array<number>;
		/** Define orientation of the product (used in case of e.g. canvas). This parameter: * is ignored for products without orientation * helps select default `mockup_style_ids` with the given orientation * must be compatible with any explicitly defined `mockup_style_ids` * should be set to enforce the… */
		orientation?: 'vertical' | 'horizontal' | null;
		placements?: PrintfulV2PlacementsListInput;
		product_options?: PrintfulV2ProductOptionsInput;
	};

export type PrintfulV2CatalogShippingRateItemInput = {
	/** Catalog source */
	source: 'catalog';
	/** Item quantity */
	quantity: number;
	/** ID of catalog variant. Must be a JSON integer, not a string. */
	catalog_variant_id: number;
	/** Declared value of one item, as a decimal string such as `"24.99"`, not a number. */
	retail_price?: string;
	/** Optional. Placements can change the rate: `technique`, `placement` and the `unlimited_color` placement option decide which fulfillment facility can make the item, and the facility determines the shipments, price, available shipping methods and delivery estimate. `technique` also affects the… */
	placements?: PrintfulV2PlacementListInput;
	/** Optional. Product options do not change the rate, but they are validated and an invalid option is rejected. When `placements` is omitted, cut & sew and direct-to-fabric products use `stitch_color` `white`, and knitwear uses a default `base_color`, replacing any product options sent. */
	product_options?: PrintfulV2ProductOptionsInput;
};

export type PrintfulV2CatalogStockUpdatedEventConfigurationRequestInput =
	PrintfulJsonValue &
		PrintfulV2DefaultEventConfigurationRequestInput & {
			params?: Array<PrintfulV2ProductsParamInput>;
		};

/** Used to specify the border color of a sticker */
export type PrintfulV2CustomBorderColorOptionInput = {
	/** Option identifier */
	name: 'custom_border_color';
	/** Color defined in hexadecimal format */
	value: string;
};

/** The Order's customization values */
export type PrintfulV2CustomizationInput = {
	gift?: PrintfulV2GiftInput;
	packing_slip?: PrintfulV2PackingSlipInput;
};

export type PrintfulV2DefaultEventConfigurationRequestInput = {
	/** Event type. The dropdown shows values required for webhook event configuration. During the setup of a new webhook event please check this dropdown if the event does not require additional parameters to be set. */
	type: string;
	/** Webhook URL (HTTPS-only) that will receive the event notifications. */
	url?: string | null;
};

/** Information about the address for estimations. */
export type PrintfulV2EstimationAddressInput = {
	/** State code. */
	state_code?: string;
	/** Country code */
	country_code: string;
	/** ZIP/Postal code */
	zip: string;
};

export type PrintfulV2EventConfigurationRequestInput =
	| PrintfulV2DefaultEventConfigurationRequestInput
	| PrintfulV2CatalogStockUpdatedEventConfigurationRequestInput;

/** The gift subject and message */
export type PrintfulV2GiftInput = {
	/** Gift message subject */
	subject?: string;
	/** Gift message */
	message?: string;
};

/** Specify the type of inside label */
export type PrintfulV2InsideLabelTypeOptionInput = {
	/** Option identifier */
	name: 'inside_label_type';
	/** Specifies type of inside label design that should be used */
	value: 'native' | 'custom';
};

/** Specify if inside pocket should be added to the product */
export type PrintfulV2InsidePocketOptionInput = {
	/** Option identifier */
	name: 'inside_pocket';
	/** Whether inside pocket should be added to the product. */
	value: boolean;
};

/** ID of the resource, assigned by Printful */
export type PrintfulV2InternalIdInput = number;

/** Information about the Item */
export type PrintfulV2ItemInput = {
	external_id?: PrintfulV2ItemExternalIdInput;
	/** Item quantity */
	quantity?: number;
	/** Item retail price */
	retail_price?: string;
	/** Item custom name */
	name?: string;
	placements?: PrintfulV2PlacementsListInput;
	/** Orientation of the design. Applies only to the products that allow multiple orientations such as framed posters. */
	orientation?: 'horizontal' | 'vertical' | 'any' | null;
	product_options?: PrintfulV2ProductOptionsInput;
};

/** Item user specified external ID */
export type PrintfulV2ItemExternalIdInput = string | null;

/** Information about the Item */
export type PrintfulV2ItemWithoutPlacementsInput = {
	external_id?: PrintfulV2ItemExternalIdInput;
	/** Item quantity */
	quantity?: number;
	/** Item retail price */
	retail_price?: string;
	/** Item custom name */
	name?: string;
};

/** Used to specify the base color on a knitwear product. */
export type PrintfulV2KnitwearBaseColorInput = {
	/** Option identifier */
	name: 'base_color';
	value: PrintfulV2KnitwearOptionValueInput;
};

/** Used to set the color reduction mode for a knitwear product */
export type PrintfulV2KnitwearColorReductionModeInput = {
	/** Option identifier */
	name: 'color_reduction_mode';
	/** Option value */
	value: 'solid' | 'pixelated';
};

/** Option value */
export type PrintfulV2KnitwearOptionValueInput =
	| '#090909'
	| '#404040'
	| '#563c33'
	| '#d52213'
	| '#6e5242'
	| '#7f6a53'
	| '#cd5e38'
	| '#b57648'
	| '#d1773b'
	| '#d68785'
	| '#c6b5a7'
	| '#d6c6b4'
	| '#dcd3cc'
	| '#edd9d9'
	| '#e2dfdc'
	| '#fdfafa'
	| '#999996'
	| '#dda032'
	| '#d1c6ae'
	| '#eddea4'
	| '#48542e'
	| '#6e8c4b'
	| '#c0c1bd'
	| '#243f33'
	| '#c5d1d0'
	| '#175387'
	| '#237d96'
	| '#787979'
	| '#343d55'
	| '#4e59be'
	| '#566e99'
	| '#504372'
	| '#4c1c29'
	| '#f66274'
	| '#eda6b4'
	| '#ddabc8';

/** Used to specify the color of the trim on a knitwear product. */
export type PrintfulV2KnitwearTrimColorInput = {
	/** Option identifier */
	name: 'trim_color';
	value: PrintfulV2KnitwearOptionValueInput;
};

/** Used to specify the yarn colors for the whole product. These are the colors that will be used across the whole product. */
export type PrintfulV2KnitwearYarnColorInput = {
	/** Option identifier */
	name: 'yarn_colors';
	/** Option value */
	value: Array<PrintfulV2KnitwearOptionValueInput>;
};

/** Information about the Layer */
export type PrintfulV2LayerInput = {
	/** Type of layer (e.g. file, text) */
	type: string;
	/** File image URL if layer type is file */
	url: string;
	layer_options?: PrintfulV2LayerOptionsInput;
	position?: PrintfulV2LayerPositionInput;
};

/** List of layer options */
export type PrintfulV2LayerOptionsInput = Array<
	| PrintfulV23dPuffOptionInput
	| PrintfulV2ThreadColorsOptionInput
	| PrintfulV2KnitwearYarnColorInput
>;

/** Information about the Layer position. If the positions are not provided then the design will be automatically centered. */
export type PrintfulV2LayerPositionInput = {
	/** Layer width in inches */
	width: number;
	/** Layer height in inches */
	height: number;
	/** Layer top position in inches */
	top: number;
	/** Layer left position in inches */
	left: number;
};

/** Specifies the license types associated with the product design */
export type PrintfulV2LicenseTypeOptionInput = {
	/** Option identifier */
	name: 'license_type';
	/** License types associated with the product design. Possible values: - `CLC` - Collegiate Licensing Company - `AFFINITY` - Affinity - `BR` - BR - `EX` - EX - `NCAA` - NCAA - `FAN` - Fan - `BCOMPLY` - BrandComply - `TAG` - Tag - `DLH` - DLH - `CORE81` - Core81 */
	value: Array<
		| 'CLC'
		| 'AFFINITY'
		| 'BR'
		| 'EX'
		| 'NCAA'
		| 'FAN'
		| 'BCOMPLY'
		| 'TAG'
		| 'DLH'
		| 'CORE81'
	>;
};

/** Specifies if generated mockup should use lifelike effect */
export type PrintfulV2LifelikeOptionInput = {
	/** Option identifier */
	name: 'lifelike';
	/** Whether generated mockup should use lifelike effect. */
	value: boolean;
};

/** Include additional notes for fulfillment for embroidery prints */
export type PrintfulV2NotesOptionInput = {
	/** Option identifier */
	name: 'notes';
	/** Additional notes for fulfillment for embroidery prints. */
	value: string;
};

/** The values for customized packing slip */
export type PrintfulV2PackingSlipInput = {
	/** Customer service email */
	email?: string;
	/** Customer service phone */
	phone?: string;
	/** Custom packing slip message */
	message?: string;
	/** URL address to a sticker we will put on a package. The provided image is converted to grayscale/1-bit monochrome image. */
	logo_url?: string;
	/** Store name override for the return address */
	store_name?: string;
	/** Your own Order ID that will be printed instead of Printful's Order ID */
	custom_order_id?: string;
};

/** A placement is used to represent the physical area in which a design will be printed, and the technique used. It includes the layers that will be printed on the placement. */
export type PrintfulV2PlacementInput = {
	/** Name of the placement */
	placement: string;
	/** Placement's technique */
	technique: string;
	/** Type of the print area. Defaults to simple. Advanced type might be specified only for some specific products for example All-over Tote bag. In that case both sides of the product will be designed. Advanced designs are often more complicated so it's advised to refer to the [mockup templates… */
	print_area_type?: 'simple' | 'advanced';
	/** Information about placement's layers */
	layers: Array<PrintfulV2LayerInput>;
	placement_options?: PrintfulV2PlacementOptionsInput;
};

/** A placement is used to represent the physical area in which a design will be printed, and the technique used. */
export type PrintfulV2Placement2Input = {
	/** Name of the placement */
	placement: string;
	/** Placement's technique */
	technique: string;
	/** Type of the print area. Defaults to simple. Advanced type might be specified only for some specific products for example All-over Tote bag. In that case both sides of the product will be designed. Advanced designs are often more complicated so it's advised to refer to the [mockup templates… */
	print_area_type?: 'simple' | 'advanced';
	/** Status of the placement design */
	placement_options?: PrintfulV2PlacementOptionsInput;
};

/** Each entry in this list represents a placement on the physical product. */
export type PrintfulV2PlacementListInput = Array<PrintfulV2Placement2Input>;

/** List of placement options */
export type PrintfulV2PlacementOptionsInput = Array<
	PrintfulV2UnlimitedColorOptionInput | PrintfulV2InsideLabelTypeOptionInput
>;

/** Each entry in this list represents a placement on the physical product and the design that will be printed in that location. */
export type PrintfulV2PlacementsListInput = Array<PrintfulV2PlacementInput>;

export type PrintfulV2ProductDataInput = {
	/** Product ID. */
	id?: number;
};

/** List of product options */
export type PrintfulV2ProductOptionsInput = Array<
	| PrintfulV2InsidePocketOptionInput
	| PrintfulV2StitchColorOptionInput
	| PrintfulV2NotesOptionInput
	| PrintfulV2LifelikeOptionInput
	| PrintfulV2CustomBorderColorOptionInput
	| PrintfulV2KnitwearBaseColorInput
	| PrintfulV2KnitwearTrimColorInput
	| PrintfulV2KnitwearColorReductionModeInput
	| PrintfulV2LicenseTypeOptionInput
>;

export type PrintfulV2ProductTemplateItemInput = {
	/** Product Template source. */
	source: 'product_template';
	/** ID of Product Template. Allows external ID. */
	product_template_id: number | string;
	/** ID of Catalog variant. Must correspond to Product Template. */
	catalog_variant_id: number;
} & PrintfulV2ItemWithoutPlacementsInput;

export type PrintfulV2ProductsParamInput = {
	/** Param name. */
	name?: 'products';
	/** Param value - list of product data. */
	value?: Array<PrintfulV2ProductDataInput>;
};

/** Retail costs */
export type PrintfulV2RetailCosts2Input = {
	/** The code of the currency in which the retail costs are returned. */
	currency?: string;
	/** Discount sum. */
	discount?: string;
	/** Shipping costs. */
	shipping?: string;
	/** Sum of taxes (not included in the item price). */
	tax?: string;
};

/** Information about the address. `country_code` must be a string. Every other field must be a string or `null`; any other type (for example a numeric `zip`) is rejected with a `400`. **Required fields:** - `country_code`: Always required **Conditionally required fields:** - `state_code`: Required… */
export type PrintfulV2ShippingRatesAddressInput = {
	/** Recipient name */
	name?: string | null;
	/** Recipient company */
	company?: string | null;
	/** Address line 1 */
	address1?: string | null;
	/** Address line 2 (apartment, suite, floor) */
	address2?: string | null;
	/** City */
	city?: string | null;
	/** State/province code. Required for the United States (US), Canada (CA) and Australia (AU), and must be a valid state for that country. For other countries, this field is optional. */
	state_code?: string | null;
	/** ZIP/Postal code. Determines the shipping zone, so it changes the price. */
	zip?: string | null;
	/** Two-letter ISO country code */
	country_code: string;
	/** Recipient phone number */
	phone?: string | null;
	/** Recipient email */
	email?: string | null;
	/** Recipient tax number */
	tax_number?: string | null;
};

/** Specified what color should be used for stitches */
export type PrintfulV2StitchColorOptionInput = {
	/** Option identifier */
	name: 'stitch_color';
	/** Option value */
	value: string;
};

export type PrintfulV2TechniqueEnumInput =
	| 'dtg'
	| 'digital'
	| 'cut-sew'
	| 'uv'
	| 'embroidery'
	| 'sublimation'
	| 'dtfilm';

export type PrintfulV2TemplateMockupProductInput =
	PrintfulV2BaseMockupProductInput & {
		/** Mockup product source */
		source?: string;
		/** Product Template identifier */
		product_template_id?: number;
		/** List of catalog variant identifiers for which mockups will be generated. Variants must be defined in the product template specified with `product_template_id`. Multiple variants of the same color do not count towards the daily number of files limit. Meaning that for a Red T-Shirt of (S,M) sizes… */
		catalog_variant_ids?: Array<number>;
		/** Used to specify style of mockups that should be generated. For example: * On the hanger * On the Male/Female model * Flat on the table * etc. Available mockup styles for catalog product can be found under _[Retrieve catalog product mockup styles](#operation/retrieveMockupStylesByProductId)_. */
		mockup_style_ids?: Array<number>;
	};

/** Specify thread colors for embroidery technique */
export type PrintfulV2ThreadColorsOptionInput = {
	/** Option identifier */
	name: 'thread_colors';
	/** Thread colors for embroidery technique */
	value: Array<string>;
};

/** Specify if the design should use unlimited color technique */
export type PrintfulV2UnlimitedColorOptionInput = {
	/** Option identifier */
	name: 'unlimited_color';
	/** Whether the design should use unlimited color technique. */
	value: boolean;
};

export type PrintfulV2WarehouseShippingRateItemInput = {
	/** Warehouse source */
	source: 'warehouse';
	/** Item quantity */
	quantity: number;
	/** ID of warehouse variant. Must be a JSON integer, not a string. */
	warehouse_variant_id: number;
	/** Declared value of one item, as a decimal string such as `"24.99"`, not a number. */
	retail_price?: string;
};

/** Information about the address */
export type PrintfulV1Address = {
	/** Full name */
	name?: string | null;
	/** Company name */
	company?: string | null;
	/** Address line 1 */
	address1?: string | null;
	/** Address line 2 */
	address2?: string | null;
	/** City */
	city?: string | null;
	/** State code */
	state_code?: string | null;
	/** State name */
	state_name?: string | null;
	/** Country code */
	country_code?: string | null;
	/** Country name */
	country_name?: string | null;
	/** ZIP/Postal code */
	zip?: string | null;
	/** Phone number */
	phone?: string | null;
	/** Email address */
	email?: string | null;
	/** TAX number (`optional`, but in case of Brazil country this field becomes `required` and will be used as CPF/CNPJ number)<br> CPF format is 000.000.000-00 (14 characters);<br> CNPJ format is 00.000.000/0000-00 (18 characters). */
	tax_number?: string | null;
};

/** Approval sheet */
export type PrintfulV1ApprovalSheet = {
	id?: number | null;
	status?: PrintfulV1ApprovalSheetStatuses | null;
	confirm_hash?: string | null;
	/** Common identifier used to group all approval sheets that relate to the same design. */
	group_hash?: string | null;
	submitted_design?: string | null;
	recommended_design?: string | null;
	approval_sheet?: string | null;
	/** Placement of the design on the product. */
	placement?: string | null;
	/** Human readable label of the placement. */
	placement_label?: string | null;
	/** Name of the product the design is placed on, including the variant. */
	product_name?: string | null;
	/** URL to an image of the product. */
	product_image_url?: string | null;
	/** Name of the product variant's color. */
	variant_color?: string | null;
	/** Hex code of the product variant's color. */
	variant_color_code?: string | null;
	/** URL to the original artwork submitted by the customer. */
	original_artwork_url?: string | null;
	/** Thread colors recommended for the design, grouped by placement-specific thread color option. */
	thread_colors?: Array<
		{ [key: string]: Array<string> } | Array<Array<string>>
	> | null;
	/** Recommended rotation, in degrees, to apply to the design. */
	recommended_design_rotation?: string | null;
	/** Additional details for advanced embroidery placements. Null if not applicable. */
	advanced_embroidery_details?: {
		/** Comment left by the digitiser. */
		digitiser_comment?: string | null;
		/** URLs to additional design files. */
		additional_design_urls?: Array<string> | null;
		/** Whether the design uses unlimited thread colors. */
		is_unlimited_color?: boolean | null;
	} | null;
	/** Number of other approval sheets for the same design that are still waiting for action. */
	related_pending_approval_sheet_count?: number | null;
	/** Date and time when the approval sheet was created. */
	created_at?: string | null;
	/** Date and time when the approval sheet was last updated. */
	updated_at?: string | null;
	/** List of issues detected with the submitted design. */
	issues?: Array<{
		/** Issue code. */
		code?: number | null;
		/** Topic the issue relates to. */
		topic?: string | null;
		/** Description of the issue. */
		description?: string | null;
	}> | null;
	/** Recommended option changes for the item. May be returned as null when there are no recommended changes. */
	recommended_options?: {
		/** Recommended thread colors. */
		thread_colors?: Array<string> | null;
		/** Recommended embroidery type. */
		embroidery_type?: string | null;
	} | null;
	/** Options selected for the order item, such as thread colors used for embroidery. Additional placement-specific thread color options (e.g. "thread_colors_<placement>", "text_thread_colors_<placement>") may be present depending on the product's placements. */
	item_options?: {
		/** Whether lifelike embroidery is enabled. */
		lifelike?: boolean | null;
		/** Type of embroidery selected. */
		embroidery_type?: string | null;
		/** Thread colors selected for the design. */
		thread_colors?: Array<string> | null;
		/** Thread colors selected for embroidered text. */
		text_thread_colors?: Array<string> | null;
		/** Thread colors selected for 3D puff embroidery. */
		thread_colors_3d?: Array<string> | null;
	} | null;
};

/** Approval sheet status:<br /> **waiting_for_action** - Approval sheet requires user action e.g. `Approval` or `Request changes`.<br /> **approval_pending** - Intermediate status between `waiting_for_action` and `approved`. Happens when user has approved the approval sheet but the approval was not… */
export type PrintfulV1ApprovalSheetStatuses = string;

export type PrintfulV1AvailabilityStatus = {
	/** Region code */
	region?: string | null;
	/** Stock status. Possible values include: 'in_stock' - available for fulfillment, 'stocked_on_demand' - available for fulfillment, 'discontinued' - permanently unavailable, 'out_of_stock' - temporarily unavailable */
	status?: string | null;
};

export type PrintfulV1AvailableTechnique = {
	/** The technique key to be used in the API */
	key?: string | null;
	/** The human-readable technique name */
	display_name?: string | null;
	/** Whether the technique is the default one */
	is_default?: boolean | null;
};

/** Average fulfillment time report */
export type PrintfulV1AverageFulfillmentTime = {
	/** Average time it took Printful to fulfill your orders. */
	value?: number | null;
	/** Relative difference from the value from the previous period. -1 means 100% decrease, 1 means 100% increase. 0 is returned if there is no change or the previous value was 0. */
	relative_difference?: number | null;
};

export type PrintfulV1CatalogFileOption = {
	/** File option identifier. Use this to specify which option you are adding to your file in a request. */
	id?: string | null;
	/** The type of the value property when using this option in a request. */
	type?: string | null;
	title?: string | null;
	/** Additional cost this will add to the item. */
	additional_price?: number | null;
};

/** Information about the Category */
export type PrintfulV1Category = {
	/** Category ID */
	id?: number | null;
	/** ID of the parent Category. If there is no parent Category, 0 is returned. */
	parent_id?: number | null;
	/** The URL of the Category image */
	image_url?: string | null;
	/** The size of the category image */
	size?: string | null;
	/** Category title */
	title?: string | null;
};

/** Order costs (Printful prices) */
export type PrintfulV1Costs = {
	/** 3 letter currency code */
	currency?: string | null;
	/** Total cost of all items */
	subtotal?: string | number | null;
	/** Discount sum */
	discount?: string | number | null;
	/** Shipping costs */
	shipping?: string | number | null;
	/** Digitization costs */
	digitization?: string | number | null;
	/** Additional fee for custom product */
	additional_fee?: string | number | null;
	/** Custom product fulfillment fee */
	fulfillment_fee?: string | number | null;
	/** Retail delivery fee */
	retail_delivery_fee?: string | number | null;
	/** Sum of taxes (not included in the item price) */
	tax?: string | number | null;
	/** Sum of vat (not included in the item price) */
	vat?: string | number | null;
	/** Grand Total (subtotal-discount+tax+vat+shipping) */
	total?: string | number | null;
};

/** Costs by amount report */
export type PrintfulV1CostsByAmount = Array<{
	/** The date of the value: day in `Y-m-d` format, month in `Y-m` format or "Total" for the first element of the list which shows the total values for the whole requested period */
	date?: string | null;
	/** Product & fulfillment costs */
	product_amount?: number | null;
	/** Embroidery digitization costs */
	digitization?: number | null;
	/** Pack-in costs */
	branding?: number | null;
	/** Tax amounts. If not applicable, it will be 0. */
	vat?: number | null;
	/** Tax amounts. If not applicable, it will be 0. */
	sales_tax?: number | null;
	/** Shipping costs that were charged by Printful */
	shipping?: number | null;
	/** Any fulfillment discounts (such as the monthly discount) set up on Printful's side */
	discount?: number | null;
	/** Summary of all costs */
	total?: number | null;
}>;

/** Costs by product report */
export type PrintfulV1CostsByProduct = Array<{
	/** Product ID. See [Catalog API](#tag/Catalog-API). */
	product_id?: number | null;
	/** Product name. */
	product_name?: string | null;
	/** All fulfillment costs that are charged by Printful, excluding shipping. */
	fulfillment?: number | null;
	/** Order retail price data. Available only if retail price fields are properly set up on the integration's side. */
	sales?: number | null;
	/** Total quantity of items ordered from this product in the selected period. */
	quantity?: number | null;
}>;

/** Costs by variant report */
export type PrintfulV1CostsByVariant = Array<{
	/** Variant ID. See [Catalog API](#tag/Catalog-API). */
	variant_id?: number | null;
	/** Variant name. */
	variant_name?: string | null;
	/** Product ID. See [Catalog API](#tag/Catalog-API). */
	product_id?: number | null;
	/** All fulfillment costs that are charged by Printful, excluding shipping. */
	fulfillment?: number | null;
	/** Order retail price data. Available only if retail price fields are properly set up on the integration's side. */
	sales?: number | null;
	/** Total quantity of items ordered from this product in the selected period. */
	quantity?: number | null;
}>;

export type PrintfulV1Country = {
	/** Country code */
	code?: string | null;
	/** Country name */
	name?: string | null;
	states?: Array<PrintfulV1State> | null;
	region?: string | null;
};

/** Information about the File */
export type PrintfulV1File = {
	/** Role of the file */
	type?: string | null;
	/** File ID */
	id?: number | null;
	/** Source URL where the file is downloaded from. The use of .ai .psd and .tiff files have been depreciated, if your application uses these file types or accepts these types from users you will need to add validation. */
	url?: string | null;
	/** Array of additional options for this file [See examples](#tag/Common/Options) */
	options?: Array<PrintfulV1FileOption> | null;
	/** MD5 checksum of the file */
	hash?: string | null;
	/** File name */
	filename?: string | null;
	/** MIME type of the file */
	mime_type?: string | null;
	/** Size in bytes */
	size?: number | null;
	/** Width in pixels */
	width?: number | null;
	/** Height in pixels */
	height?: number | null;
	/** Resolution DPI.<br>**Note:** for vector files this may be indicated as only 72dpi, but it doesn't affect print quality since the vector files are resolution independent. */
	dpi?: number | null;
	/** File processing status:<br>**ok** - file was processed successfuly<br>**waiting** - file is being processed<br>**failed** - file failed to be processed */
	status?: string | null;
	/** File creation timestamp */
	created?: number | null;
	/** Small thumbnail URL */
	thumbnail_url?: string | null;
	/** Medium preview image URL */
	preview_url?: string | null;
	/** Show file in the Printfile Library (default true) */
	visible?: boolean | null;
	/** Whether it is a temporary printfile. */
	is_temporary?: boolean | null;
};

/** File option */
export type PrintfulV1FileOption = {
	/** Option id */
	id?: string | null;
	/** Option value */
	value?: PrintfulV1OptionValue | null;
};

export type PrintfulV1FileType = {
	/** Deprecated file type identifier. Please use type field instead! */
	id?: string | null;
	/** File type identifier - use this to specify a file's purpose when creating an order */
	type?: string | null;
	/** Display name */
	title?: string | null;
	/** Additional price when this print file type is used */
	additional_price?: string | null;
	/** Additional options available to product files */
	options?: Array<PrintfulV1CatalogFileOption> | null;
};

/** GenerationTask */
export type PrintfulV1GenerationTask = {
	/** Task identifier you will use to retrieve generated mockups. */
	task_key?: string | null;
	/** Status of the generation task. */
	status?: string | null;
	/** If task has failed, reason will be provided here. */
	error?: string | null;
	/** If task is completed, list of mockups will be provided here. */
	mockups?: Array<PrintfulV1GenerationTaskMockup> | null;
	/** If task is completed, list of printfiles will be provided here. */
	printfiles?: Array<PrintfulV1GenerationTaskTemplateFile> | null;
};

/** Generation task extra mockup */
export type PrintfulV1GenerationTaskExtraMockup = {
	/** Display name of the extra mockup. */
	title?: string | null;
	/** Temporary URL of the mockup. */
	url?: string | null;
	/** Style option name */
	option?: string | null;
	/** Style option group name */
	option_group?: string | null;
};

/** Position */
export type PrintfulV1GenerationTaskFilePosition = {
	/** Positioning area width on print area in pixels */
	area_width?: number | null;
	/** Positioning area height on print area in pixels */
	area_height?: number | null;
	/** Width of the image in given area in pixels */
	width?: number | null;
	/** Height of the image in given area in pixels */
	height?: number | null;
	/** Image top offset in given area in pixels */
	top?: number | null;
	/** Image left offset in given area in pixels */
	left?: number | null;
};

/** Generation task mockup. */
export type PrintfulV1GenerationTaskMockup = {
	/** Placement identifier. */
	placement?: string | null;
	/** This is a name that can be displayed to end customers. */
	display_name?: string | null;
	/** List of variant ids this mockup is used for. One mockup can be used for multiple variants. */
	variant_ids?: Array<number> | null;
	/** Optional extra mockups. */
	extra?: Array<PrintfulV1GenerationTaskExtraMockup> | null;
};

/** Generated File placements and URLs. */
export type PrintfulV1GenerationTaskTemplateFile = {
	/** List of variant IDs associated with printfiles. */
	variant_ids?: Array<number> | null;
	/** Placement identifier (front, back, etc.). */
	placement?: string | null;
	/** Public URL where your file is stored. */
	url?: string | null;
};

/** Optional gift message for the packing slip */
export type PrintfulV1Gift = {
	/** Gift message title */
	subject?: string | null;
	/** Gift message text */
	message?: string | null;
};

/** Information about an incomplete item in the order */
export type PrintfulV1IncompleteItem = {
	/** Incomplete item name */
	name?: string | null;
	/** Incompleted item quantity */
	quantity?: number | null;
	/** Sync variant ID of the incompleted item. */
	sync_variant_id?: number | null;
	/** External variant ID of the incompleted item. */
	external_variant_id?: string | null;
	/** External order line item id. */
	external_line_item_id?: string | null;
};

/** Information about an item in the order */
export type PrintfulV1Item = {
	/** Line item ID */
	id?: number | null;
	/** Line item ID from the external system */
	external_id?: string | null;
	/** Variant ID of the item ordered. See [Catalog API](#tag/Catalog-API) */
	variant_id?: number | null;
	/** Sync variant ID of the item ordered. [Example](#tag/Examples/Orders-API-examples/Using-a-sync-variant). */
	sync_variant_id?: number | null;
	/** External variant ID of the item ordered. [Example](#tag/Examples/Orders-API-examples/Using-sync-variant-with-external-ID). */
	external_variant_id?: string | null;
	/** Warehousing product variant ID of the item ordered. See Warehouse Products API */
	warehouse_product_variant_id?: number | null;
	/** The ID of a Product Template to generate the printfiles from. The `variant_id` field must be passed as well. Can't be combined with following fields: `sync_variant_id`, `external_variant_id`, `warehouse_product_variant_id`, `files`, `options`, `external_product_id`.… */
	product_template_id?: number | null;
	/** The External Product ID associated with a Product Template to generate the printfiles from. The `variant_id` field must be passed as well. Can't be combined with following fields: `sync_variant_id`, `external_variant_id`, `warehouse_product_variant_id`, `files`, `options`, `product_template_id`.… */
	external_product_id?: string | null;
	/** Number of items ordered (Limited to 1000 for one item) */
	quantity?: number | null;
	/** Printful price of the item */
	price?: string | number | null;
	/** Original retail price of the item to be displayed on the packing slip */
	retail_price?: string | number | null;
	/** Display name of the item. If not given, a name from the Printful system will be displayed on the packing slip */
	name?: string | null;
	product?: PrintfulV1ProductVariant | null;
	/** Array of attached printfiles / preview images */
	files?: Array<
		PrintfulV1File & {
			position?:
				| (PrintfulV1GenerationTaskFilePosition & {
						/** Should limit printfile to print area */
						limit_to_print_area?: boolean | null;
				  })
				| null;
		}
	> | null;
	/** Array of additional options for this product [See examples](#tag/Common/Options) */
	options?: Array<PrintfulV1Option> | null;
	/** Product identifier (SKU) from the external system */
	sku?: string | null;
	/** Whether the item belongs to discontinued product i.e. it's permanently unavailable */
	discontinued?: boolean | null;
	/** Whether the item is out of stock i.e. temporarily unavailable */
	out_of_stock?: boolean | null;
};

/** Additional options for the configured product/variant */
export type PrintfulV1ItemOption = {
	/** Option id */
	id?: string | null;
	/** Option value */
	value?: PrintfulV1OptionValue | null;
};

export type PrintfulV1Material = {
	/** Material name */
	name?: string | null;
	/** Percentage of the material in the product */
	percentage?: number | null;
};

/** The information about a single size table measurement */
export type PrintfulV1Measurement = {
	/** Measurement type */
	type_label?: string | null;
	/** The measurement unit if it's not defined on the size table level or is different */
	unit?: string | null;
	/** The measurement values for each size */
	values?: Array<PrintfulV1MeasurementValue> | null;
};

/** The measurement value for a specific size */
export type PrintfulV1MeasurementValue = {
	/** The size with which the value is associated */
	size?: string | null;
	/** The single value associated with a size (whether this or `min_value` and `max_value` will be present) */
	value?: string | null;
	/** The lower boundary of the value range (whether this and `max_value` or `value` will be present) */
	min_value?: string | null;
	/** The upper boundary of the value range (whether this and `min_value` or `value` will be present) */
	max_value?: string | null;
};

/** Additional option for order item */
export type PrintfulV1Option = {
	/** Option ID */
	id?: string | null;
	/** Option value */
	value?: PrintfulV1OptionValue | null;
};

export type PrintfulV1OptionType = {
	/** Option identifier - use this to specify the option when creating an order */
	id?: string | null;
	/** Display name */
	title?: string | null;
	/** Data type of this option (currently only 'bool' is supported) */
	type?: string | null;
	/** Possible option values - [key, value] map */
	values?: Record<string, PrintfulJsonValue> | Array<PrintfulJsonValue> | null;
	/** Additional price when this option is used */
	additional_price?: string | null;
	/** Additional price breakdown by type - [key, value] map */
	additional_price_breakdown?:
		| Record<string, PrintfulJsonValue>
		| Array<PrintfulJsonValue>
		| null;
};

/** Information about the Order */
export type PrintfulV1Order = {
	/** Order ID */
	id?: number | null;
	/** Order ID from the external system */
	external_id?: string | null;
	/** Store ID */
	store?: number | null;
	/** Order status:<br /> **draft** - order is not submitted for fulfillment<br /> **failed** - order was submitted for fulfillment but was not accepted because of an error (problem with address, printfiles, charging, etc.)<br /> **inreview** - order is being reviewed<br /> **pending** - order has… */
	status?: string | null;
	/** Shipping method. Defaults to 'STANDARD' */
	shipping?: string | null;
	/** Human readable shipping method name. */
	shipping_service_name?: string | null;
	/** Time when the order was created */
	created?: number | null;
	/** Time when the order was updated */
	updated?: number | null;
	recipient?: PrintfulV1Address | null;
	/** Array of items in the order */
	items?: Array<PrintfulV1Item> | null;
	/** Array of branding items in the order */
	branding_items?: Array<PrintfulV1Item> | null;
	/** Array of incomplete items in the order */
	incomplete_items?: Array<PrintfulV1IncompleteItem> | null;
	costs?: (PrintfulV1Costs & PrintfulJsonValue) | null;
	retail_costs?: PrintfulV1RetailCosts | null;
	/** Difference between order price and retail costs. Will be shown only if order is completed. */
	pricing_breakdown?: Array<PrintfulV1PricingBreakdown> | null;
	/** Array of shipments already shipped for this order */
	shipments?: Array<PrintfulV1Shipment> | null;
	gift?: PrintfulV1Gift | null;
	packing_slip?: PrintfulV1PackingSlip | null;
};

/** Order costs (Printful prices) */
export type PrintfulV1OrderEstimateCosts = {
	/** 3 letter currency code */
	currency?: string | null;
	/** Total cost of all items */
	subtotal?: string | number | null;
	/** Discount sum */
	discount?: string | number | null;
	/** Shipping costs */
	shipping?: string | number | null;
	/** Digitization costs */
	digitization?: string | number | null;
	/** Additional fee for custom product */
	additional_fee?: string | number | null;
	/** Custom product fulfillment fee */
	fulfillment_fee?: string | number | null;
	/** Sum of taxes (not included in the item price) */
	tax?: string | number | null;
	/** Sum of vat (not included in the item price) */
	vat?: string | number | null;
	/** Grand Total (subtotal-discount+tax+vat+shipping) */
	total?: string | number | null;
};

/** Retail costs that are to be displayed on the packing slip for international shipments. Retail costs are used only if every item in order contains the `retail_price` attribute. */
export type PrintfulV1OrderEstimateRetailCosts = {
	/** 3 letter currency code */
	currency?: string | null;
	/** Total cost of all items */
	subtotal?: string | number | null;
	/** Discount sum */
	discount?: string | number | null;
	/** Shipping costs */
	shipping?: string | number | null;
	/** Sum of taxes (not included in the item price) */
	tax?: string | number | null;
	/** Sum of VAT (not included in the item price) */
	vat?: string | number | null;
	/** Grand Total (subtotal-discount+tax+vat+shipping) */
	total?: string | number | null;
};

/** Information about item in an order shipment */
export type PrintfulV1OrderShipmentItem = {
	/** Line item ID */
	item_id?: number | null;
	/** Quantity of items in this shipment */
	quantity?: number | null;
	/** A boolean indicating that the pickup stage of this item's fulfillment has been completed */
	picked?: number | null;
	/** A boolean indicting that the item has been printed, sublimated or sewed. */
	printed?: number | null;
};

/** Custom packing slip for this order. Example of a packing slip with explained fields can be found [here](#packing-slip). */
export type PrintfulV1PackingSlip = {
	/** Customer service email */
	email?: string | null;
	/** Customer service phone */
	phone?: string | null;
	/** Custom packing slip message */
	message?: string | null;
	/** URL address to a sticker we will put on a package. The provided image is converted to grayscale/1-bit monochrome image. */
	logo_url?: string | null;
	/** Store name override for the return address */
	store_name?: string | null;
	/** Your own Order ID that will be printed instead of Printful's Order ID */
	custom_order_id?: string | null;
};

/** Paging information */
export type PrintfulV1Paging = {
	/** Total number of items available */
	total?: number | null;
	/** Current result set page offset */
	offset?: number | null;
	/** Max number of items per page */
	limit?: number | null;
};

/** Difference between order price and retail costs. Will be shown only if order is completed. */
export type PrintfulV1PricingBreakdown = {
	/** Amount customer paid */
	customer_pays?: string | null;
	/** Printful price */
	printful_price?: string | null;
	/** Profit */
	profit?: string | null;
	/** Shipment tracking number */
	currency_symbol?: string | null;
};

/** Printfile */
export type PrintfulV1Printfile = {
	/** Unique printfile identifier. */
	printfile_id?: number | null;
	/** Width in pixels. */
	width?: number | null;
	/** Height in pixels. */
	height?: number | null;
	/** Resulting DPI for given width and height. */
	dpi?: number | null;
	/** Indicates if printfile will be used in cover or fit mode. Cover mode can produce cropping if side ratio does not match printfile. */
	fill_mode?: string | null;
	/** Indicates if printfile can be rotated horizontally (e.g. for posters). */
	can_rotate?: boolean | null;
};

/** Printfile info */
export type PrintfulV1PrintfileInfo = {
	/** Requested product id. */
	product_id?: number | null;
	/** List of available placements. Key is placement identifier, value is display name. (e.g. {embroidery_front: Front, ..}). */
	available_placements?: Record<string, PrintfulJsonValue> | null;
	printfiles?: Array<PrintfulV1Printfile> | null;
	variant_printfiles?: Array<PrintfulV1VariantPrintfile> | null;
	option_groups?: Array<string> | null;
	options?: Array<string> | null;
};

/** Printful costs report */
export type PrintfulV1PrintfulCosts = {
	/** Amount paid to Printful for fulfillment and shipping. */
	value?: number | null;
	/** Relative difference from the value from the previous period. -1 means 100% decrease, 1 means 100% increase. 0 is returned if there is no change or the previous value was 0. */
	relative_difference?: number | null;
};

/** Information about the Product that the Variant belongs to */
export type PrintfulV1Product = {
	/** Product ID */
	id?: number | null;
	/** Main category of product */
	main_category_id?: number | null;
	/** Product type identifier */
	type?: string | null;
	/** Product type name */
	type_name?: string | null;
	/** Product title */
	title?: string | null;
	/** Brand name */
	brand?: string | null;
	/** Model name */
	model?: string | null;
	/** URL of a sample image for this product */
	image?: string | null;
	/** Number of available variants for this product */
	variant_count?: number | null;
	/** Currency in which prices are returned */
	currency?: string | null;
	/** Definitions of Print/Mockup file categories that can be attached to this product */
	files?: Array<PrintfulV1FileType> | null;
	/** Definitions of additional options that are available for this product [See examples](#tag/Common/Options) */
	options?: Array<PrintfulV1OptionType> | null;
	/** If product is disabled in push */
	is_discontinued?: boolean | null;
	/** Average number of days for order to be fulfilled */
	avg_fulfillment_time?: number | null;
	/** Product description */
	description?: string | null;
	/** Available techniques */
	techniques?: Array<PrintfulV1AvailableTechnique> | null;
	/** The origin country for inside label */
	origin_country?: string | null;
};

export type PrintfulV1ProductInfo = {
	product?: PrintfulV1Product | null;
	variants?: Array<PrintfulV1Variant> | null;
};

/** Size Guide information for the Product */
export type PrintfulV1ProductSizeGuide = {
	/** Product ID */
	product_id?: number | null;
	/** The sizes available for the Product */
	available_sizes?: Array<string> | null;
	/** Size tables for the product */
	size_tables?: Array<PrintfulV1SizeTable> | null;
};

/** Product Template */
export type PrintfulV1ProductTemplate = {
	/** Resource version. If this changes, resources (positions, images, etc.) should be re-cached. */
	version?: number | null;
	/** Recommended minimum DPI for given product. */
	min_dpi?: number | null;
	/** List of product variants mapped to templates. From this information you can determine which template should be used for a variant. */
	variant_mapping?: Array<PrintfulV1TemplateVariantMapping> | null;
	/** List of templates. Use variant_mapping to determine which template corresponds to which product variant. */
	templates?: Array<PrintfulV1Template> | null;
	/** List of conflicting placements. Used to determine which placements can be used together. */
	conflicting_placements?: Array<PrintfulV1TemplatePlacementConflict> | null;
};

/** Short information about the Printful Product and Variant */
export type PrintfulV1ProductVariant = {
	/** Variant ID */
	variant_id?: number | null;
	/** Product ID of this variant */
	product_id?: number | null;
	/** URL of a sample image for this variant */
	image?: string | null;
	/** Display name of this variant */
	name?: string | null;
};

/** Profit report */
export type PrintfulV1Profit = {
	/** The difference between Sales and Fulfillment. If retail price data is not available, profit might be negative */
	value?: number | null;
	/** Relative difference from the value from the previous period. -1 means 100% decrease, 1 means 100% increase. 0 is returned if there is no change or the previous value was 0. */
	relative_difference?: number | null;
};

export type PrintfulV1Response200 = {
	/** Response status code `200` */
	code?: number | null;
};

export type PrintfulV1Response200Paginated = PrintfulV1Response200 & {
	paging?: PrintfulV1Paging | null;
};

/** Retail costs that are to be displayed on the packing slip for international shipments. Retail costs are used only if every item in order contains the `retail_price` attribute. */
export type PrintfulV1RetailCosts = {
	/** 3 letter currency code */
	currency?: string | null;
	/** Total cost of all items */
	subtotal?: string | number | null;
	/** Discount sum */
	discount?: string | number | null;
	/** Shipping costs */
	shipping?: string | number | null;
	/** Sum of taxes (not included in the item price) */
	tax?: string | number | null;
	/** Sum of VAT (not included in the item price) */
	vat?: string | number | null;
	/** Grand Total (subtotal-discount+tax+vat+shipping) */
	total?: string | number | null;
};

/** Sales and costs report */
export type PrintfulV1SalesAndCosts = Array<{
	/** The date of the value: day in `Y-m-d` format, month in `Y-m` format or "Total" for the first element of the list which shows the total values for the whole requested period */
	date?: string | null;
	/** Order retail price data. Available only if retail price fields are properly set up on the integration's side */
	sales?: number | null;
	/** Product fulfillment, digitization, branding, shipping costs and taxes that are charged by Printful */
	fulfillment?: number | null;
	/** The difference between Sales and Fulfillment. If retail price data is not available, profit might be negative */
	profit?: number | null;
	/** Any retail price discounts set up on the integration's side */
	sales_discount?: number | null;
	/** Any fulfillment discounts (such as the monthly discount) set up on Printful's side */
	fulfillment_discount?: number | null;
	/** The retail shipping price that was paid by the buyer */
	sales_shipping?: number | null;
	/** Shipping costs that were charged by Printful */
	fulfillment_shipping?: number | null;
}>;

/** Sales and costs summary report */
export type PrintfulV1SalesAndCostsSummary = Array<{
	/** The date of the value: day in `Y-m-d` format, month in `Y-m` format or "Total" for the first element of the list which shows the total values for the whole requested period */
	date?: string | null;
	/** The order count in the aggregation period */
	order_count?: number | null;
	/** Product fulfillment, digitization, branding, shipping costs and taxes that are charged by Printful */
	costs?: number | null;
	/** The difference between Sales and Fulfillment. If retail price data is not available, profit might be negative */
	profit?: number | null;
}>;

/** Information about order shipment */
export type PrintfulV1Shipment = {
	/** Shipment ID */
	id?: number | null;
	/** Carrier name */
	carrier?: string | null;
	/** Delivery service name */
	service?: string | null;
	/** Shipment tracking number */
	tracking_number?: string | null;
	/** Shipment tracking URL */
	tracking_url?: string | null;
	/** Shipping time */
	created?: number | null;
	/** Ship date */
	ship_date?: string | null;
	/** Ship time in unix timestamp */
	shipped_at?: string | null;
	/** Whether this is a reshipment */
	reshipment?: boolean | null;
	/** Array of items in this shipment */
	items?: Array<PrintfulV1OrderShipmentItem> | null;
};

/** Shipping information */
export type PrintfulV1ShippingInfo = {
	/** Shipping method ID */
	id?: string | null;
	/** Shipping method name */
	name?: string | null;
	/** Shipping rate */
	rate?: string | null;
	/** Currency code in which the rate is returned */
	currency?: string | null;
	/** Estimated minimum delivery days. <span style="color:orange">Warning! This value may not be present in response.</span> */
	minDeliveryDays?: number | null;
	/** Estimated maximum delivery days. <span style="color:orange">Warning! This value may not be present in response.</span> */
	maxDeliveryDays?: number | null;
	/** Estimated minimum delivery date. <span style="color:orange">Warning! This value may not be present in response.</span> */
	minDeliveryDate?: string | null;
	/** Estimated maximum delivery date. <span style="color:orange">Warning! This value may not be present in response.</span> */
	maxDeliveryDate?: string | null;
};

/** Size table for the Product */
export type PrintfulV1SizeTable = {
	/** Size table type */
	type?: string | null;
	/** The unit the size table values are in */
	unit?: string | null;
	/** The size table description (HTML) */
	description?: string | null;
	/** The URL of an image showing the measurements */
	image_url?: string | null;
	/** The description of the measurement image (HTML) */
	image_description?: string | null;
	/** The size table measurements */
	measurements?: Array<PrintfulV1Measurement> | null;
};

export type PrintfulV1State = {
	/** State code */
	code?: string | null;
	/** State name */
	name?: string | null;
};

/** Statistics */
export type PrintfulV1Statistics = {
	/** The statistics for each store (currently only a single store is supported). */
	store_statistics?: Array<PrintfulV1StoreStatistics> | null;
};

/** Information about the Store */
export type PrintfulV1Store = {
	/** Store ID */
	id?: number | null;
	/** Store type */
	type?: string | null;
	/** Store name */
	name?: string | null;
};

export type PrintfulV1StoreDetails = PrintfulV1Store &
	Record<string, PrintfulJsonValue>;

/** Statistics for a single store */
export type PrintfulV1StoreStatistics = {
	/** The ID of the store for which the statistics are returned */
	store_id?: number | null;
	/** The code of the currency in which the statistics are returned */
	currency?: string | null;
	sales_and_costs?: PrintfulV1SalesAndCosts | null;
	sales_and_costs_summary?: PrintfulV1SalesAndCostsSummary | null;
	printful_costs?: PrintfulV1PrintfulCosts | null;
	profit?: PrintfulV1Profit | null;
	total_paid_orders?: PrintfulV1TotalPaidOrders | null;
	costs_by_amount?: PrintfulV1CostsByAmount | null;
	costs_by_product?: PrintfulV1CostsByProduct | null;
	costs_by_variant?: PrintfulV1CostsByVariant | null;
	average_fulfillment_time?: PrintfulV1AverageFulfillmentTime | null;
};

export type PrintfulV1StoreSummary = PrintfulV1Store &
	Record<string, PrintfulJsonValue>;

/** Information about the SyncProduct */
export type PrintfulV1SyncProduct = {
	/** SyncProduct ID */
	id?: number | null;
	/** Product ID from the Ecommerce platform */
	external_id?: string | null;
	/** Product name */
	name?: string | null;
	/** Total number of Sync Variants belonging to this product */
	variants?: number | null;
	/** Number of synced Sync Variants belonging to this product */
	synced?: number | null;
	/** Thumbnail image URL. Although we do not limit thumbnail image size, we recommend to keep it reasonably small. */
	thumbnail?: string | null;
	/** Thumbnail image for the product */
	thumbnail_url?: string | null;
	/** Indicates if this Sync Product is ignored */
	is_ignored?: boolean | null;
};

/** Information about the SyncVariant */
export type PrintfulV1SyncVariant = {
	/** Sync Variant ID */
	id?: number | null;
	/** Variant ID from the Ecommerce platform */
	external_id?: string | null;
	/** Sync Product ID that this variant belongs to */
	sync_product_id?: number | null;
	/** Sync Variant name */
	name?: string | null;
	/** Indicates if this Sync Variant is properly linked with Printful product */
	synced?: boolean | null;
	/** Printful Variant ID that this Sync Variant is synced to */
	variant_id?: number | null;
	/** Retail price that this item is sold for */
	retail_price?: string | null;
	/** Currency in which prices are returned */
	currency?: string | null;
	/** Indicates if this Sync Variant is ignored */
	is_ignored?: boolean | null;
	/** SKU of this Sync Variant */
	sku?: string | null;
	product?: (PrintfulV1ProductVariant & PrintfulJsonValue) | null;
	/** Array of attached printfiles / preview images */
	files?: Array<PrintfulV1SyncVariantFile> | null;
	/** Array of additional options for the configured product/variant [See examples](#tag/Common/Options) */
	options?: Array<PrintfulV1ItemOption> | null;
	/** Printful Variant catalog category ID */
	main_category_id?: number | null;
	/** Warehousing product ID. If the sync variant is connected with a warehousing item, this is the ID of corresponding warehouse product. */
	warehouse_product_id?: number | null;
	/** Warehousing variant ID. If the sync variant is connected with a warehousing item, this is its ID. */
	warehouse_product_variant_id?: number | null;
	/** The size of the associated Catalog Variant */
	size?: string | null;
	/** The color of the associated Catalog Variant */
	color?: string | null;
	/** Indicates the status of the Sync Variant. */
	availability_status?: string | null;
};

export type PrintfulV1SyncVariantFile = PrintfulV1File & {
	/** Stitch count tier see https://help.printful.com/hc/en-us/articles/4909652626204-What-s-the-new-large-embroidery-pricing- */
	stitch_count_tier?: string | null;
};

/** Template variant mapping */
export type PrintfulV1Template = {
	/** Template ID. */
	template_id?: number | null;
	/** Main template image URL. */
	image_url?: string | null;
	/** Background image URL (optional). */
	background_url?: string | null;
	/** HEX color code that should be used as a background color. */
	background_color?: string | null;
	/** Printfile ID that should be generated for this template. See [printfile API endpoint](#operation/getPrintfiles) for list of Printfiles. */
	printfile_id?: number | null;
	/** Width of the whole template in pixels. */
	template_width?: number | null;
	/** Height of the whole template in pixels. */
	template_height?: number | null;
	/** Print area width (image is positioned in this area). */
	print_area_width?: number | null;
	/** Print area height (image is positioned in this area). */
	print_area_height?: number | null;
	/** Print area top offset (offset in template). */
	print_area_top?: number | null;
	/** Print area left offset (offset in template). */
	print_area_left?: number | null;
	/** Should the main template image (image_url) be used as an overlay or as a background. */
	is_template_on_front?: boolean | null;
	/** Wall art product orientation. Possible values: horizontal, vertical, any */
	orientation?: string | null;
};

/** Information about the template */
export type PrintfulV1TemplateById = {
	id?: number | null;
	product_id?: number | null;
	external_product_id?: string | null;
	title?: string | null;
	available_variant_ids?: Array<number> | null;
	option_data?: Array<{
		id?: string | null;
		value?: Array<string> | null;
	}> | null;
	colors?: Array<{
		color_name?: string | null;
		color_codes?: Array<PrintfulJsonValue> | null;
	}> | null;
	sizes?: Array<string> | null;
	mockup_file_url?: string | null;
	placements?: Array<{
		placement?: string | null;
		display_name?: string | null;
		technique_key?: string | null;
		technique_display_name?: string | null;
	}> | null;
	created_at?: number | null;
	updated_at?: number | null;
	placement_option_data?: Array<{
		id?: string | null;
		options?: Array<{
			id?: string | null;
			value?: PrintfulJsonValue | null;
		}> | null;
	}> | null;
};

/** Template placement conflict */
export type PrintfulV1TemplatePlacementConflict = {
	/** Placement ID */
	placement?: string | null;
	/** List Placement IDs that are conflicting with given placement */
	conflicts?: Array<string> | null;
};

/** Template variant mapping */
export type PrintfulV1TemplateVariantMapping = {
	/** Product variant ID. */
	variant_id?: number | null;
	/** Array of Template Variant Mapping items */
	templates?: Array<PrintfulV1TemplateVariantMappingItem> | null;
};

/** Template variant mapping item */
export type PrintfulV1TemplateVariantMappingItem = {
	/** Placement ID. */
	placement?: string | null;
	/** Corresponding template id which should be used for this variant and placement combination. */
	template_id?: number | null;
};

/** Information about the template */
export type PrintfulV1Templates = {
	items?: Array<PrintfulV1TemplateById> | null;
};

/** Total paid orders report */
export type PrintfulV1TotalPaidOrders = {
	/** Number of unique orders for period */
	value?: number | null;
	/** Relative difference from the value from the previous period. -1 means 100% decrease, 1 means 100% increase. 0 is returned if there is no change or the previous value was 0. */
	relative_difference?: number | null;
};

export type PrintfulV1Variant = {
	/** Variant ID, use this to specify the product when creating orders */
	id?: number | null;
	/** ID of the product that this variant belongs to */
	product_id?: number | null;
	/** Display name */
	name?: string | null;
	/** Item size */
	size?: string | null;
	/** Item color */
	color?: string | null;
	/** Hexadecimal RGB color code. May not exactly reflect the real-world color */
	color_code?: string | null;
	/** Secondary hexadecimal RGB color code. May not exactly reflect the real-world color */
	color_code2?: string | null;
	/** URL of a preview image for this variant */
	image?: string | null;
	/** Variant's price (can change depending on print files and optional settings) */
	price?: string | null;
	/** Stock availability of this variant */
	in_stock?: boolean | null;
	/** Map of [region code, region name] of regions where the variant is available for fulfillment */
	availability_regions?:
		| Record<string, PrintfulJsonValue>
		| Array<PrintfulJsonValue>
		| null;
	/** Detailed stock status per region */
	availability_status?: Array<PrintfulV1AvailabilityStatus> | null;
	/** A list of materials this Variant is composed of */
	material?: Array<PrintfulV1Material> | null;
};

export type PrintfulV1VariantPrintfile = {
	variant_id?: number | null;
	/** A key-value object mapping placement identifiers to printfile IDs. */
	placements?: Record<string, PrintfulJsonValue> | null;
};

/** Warehouse product data */
export type PrintfulV1WarehouseProduct = {
	/** Product ID */
	id?: number | null;
	/** Product name */
	name?: string | null;
	/** Product status: **created** - product request created, **active** - product request approved **suspended** - product suspended **declined** - product request declined **draft** - product created as a draft */
	status?: string | null;
	/** Currency */
	currency?: string | null;
	/** Image URL of product */
	image_url?: string | null;
	/** Retail price of product */
	retail_price?: number | null;
	/** Array of product variants */
	variants?: Array<PrintfulV1WarehouseProductVariant> | null;
};

/** Warehouse product variant data */
export type PrintfulV1WarehouseProductVariant = {
	/** Product variant ID */
	id?: number | null;
	/** Name of product variant */
	name?: string | null;
	/** SKU of product variant */
	sku?: string | null;
	/** Image URL of product variant */
	image_url?: string | null;
	/** Retail price of product variant */
	retail_price?: number | null;
	/** Total available quantity of product variant in our stock */
	quantity?: number | null;
	/** Length of product variant */
	length?: number | null;
	/** Width of product variant */
	width?: number | null;
	/** Height of product variant */
	height?: number | null;
	/** Weight of product variant */
	weight?: number | null;
	/** Product variant quantities in the warehouse stock */
	stock_locations?: Array<PrintfulV1WarehouseStockLocation> | null;
};

export type PrintfulV1WarehouseStockLocation = {
	/** Name of the warehouse facility */
	facility?: string | null;
	/** Total quantity of product variant in our stock */
	stocked?: number | null;
	/** Available quantity of product variant in our stock */
	available?: number | null;
};

export type PrintfulV1WebhookInfo = {
	/** Webhook URL that will receive store's event notifications */
	url?: string | null;
	/** Array of enabled webhook event types */
	types?: Array<string> | null;
	params?: Record<string, PrintfulJsonValue> | Array<PrintfulJsonValue> | null;
};

/** Should thread use 3d puff technique */
export type PrintfulV23dPuffOption = {
	/** Option identifier */
	name?: string | null;
	/** Whether the 3d puff technique should be used for the layer. */
	value?: boolean | null;
};

/** Info about additional product placements prices. */
export type PrintfulV2AdditionalPlacements = {
	/** ID or key of placement */
	id?: string | null;
	/** Title of the placement related */
	title?: string | null;
	/** Placement type */
	type?: string | null;
	/** Key associated to the available technique */
	technique_key?: string | null;
	/** Price converted to the region currency */
	price?: string | null;
	/** Discounted price per region */
	discounted_price?: string | null;
	/** Array containing the pricing information about the file options used */
	placement_options?: Array<PrintfulV2FileOptionPrices> | null;
	/** Array containing the pricing information about the layers. */
	layers?: Array<PrintfulV2Layers> | null;
};

/** Information about the address */
export type PrintfulV2Address = {
	/** Full name */
	name?: string | null;
	/** Company name */
	company?: string | null;
	/** Address line 1 */
	address1?: string | null;
	/** Address line 2 */
	address2?: string | null;
	/** City */
	city?: string | null;
	/** State code */
	state_code?: string | null;
	/** State name */
	state_name?: string | null;
	/** Country code */
	country_code?: string | null;
	/** Country name */
	country_name?: string | null;
	/** ZIP/Postal code */
	zip?: string | null;
	/** Phone number */
	phone?: string | null;
	/** Email address */
	email?: string | null;
	/** TAX number (`optional`, but in case of Brazil country this field becomes `required` and will be used as CPF/CNPJ number)<br> CPF format is 000.000.000-00 (14 characters);<br> CNPJ format is 00.000.000/0000-00 (18 characters). */
	tax_number?: string | null;
};

/** Information about the address */
export type PrintfulV2AddressReadonly = {
	/** Full name */
	name?: string | null;
	/** Company name */
	company?: string | null;
	/** Address line 1 */
	address1?: string | null;
	/** Address line 2 */
	address2?: string | null;
	/** City */
	city?: string | null;
	/** State code */
	state_code?: string | null;
	/** State name */
	state_name?: string | null;
	/** Country code */
	country_code?: string | null;
	/** Country name */
	country_name?: string | null;
	/** ZIP/Postal code */
	zip?: string | null;
	/** Phone number */
	phone?: string | null;
	/** Email address */
	email?: string | null;
	/** TAX number (`optional`, but in case of Brazil country this field becomes `required` and will be used as CPF/CNPJ number)<br> CPF format is 000.000.000-00 (14 characters);<br> CNPJ format is 00.000.000/0000-00 (18 characters). */
	tax_number?: string | null;
};

/** Approval sheet */
export type PrintfulV2ApprovalSheet = {
	/** Confirmation hash value. */
	confirm_hash?: string | null;
	/** Common identifier used to group all approval sheets that relate to the same design. */
	group_hash?: string | null;
	status?: PrintfulV2ApprovalSheetStatuses | null;
	/** URL to submitted design. */
	submitted_design?: string | null;
	/** URL to recommended design. */
	recommended_design?: string | null;
	/** URL to Approval sheet. */
	approval_sheet?: string | null;
	/** Link to the PDF version of approval sheet that can be programmatically downloaded. */
	pdf_download_url?: string | null;
	/** Order ID. */
	order_id?: number | null;
	/** Item ID. */
	order_item_id?: number | null;
	/** Placement of the design on the product. */
	placement?: string | null;
	/** Human readable label of the placement. */
	placement_label?: string | null;
	/** Name of the product the design is placed on, including the variant. */
	product_name?: string | null;
	/** URL to an image of the product. */
	product_image_url?: string | null;
	/** Name of the product variant's color. */
	variant_color?: string | null;
	/** Hex code of the product variant's color. */
	variant_color_code?: string | null;
	/** URL to the original artwork submitted by the customer. */
	original_artwork_url?: string | null;
	/** Thread colors recommended for the design, grouped by placement-specific thread color option. */
	thread_colors?: Array<
		{ [key: string]: Array<string> } | Array<Array<string>>
	> | null;
	/** Recommended rotation, in degrees, to apply to the design. */
	recommended_design_rotation?: string | null;
	/** Additional details for advanced embroidery placements. Null if not applicable. */
	advanced_embroidery_details?: {
		/** Comment left by the digitiser. */
		digitiser_comment?: string | null;
		/** URLs to additional design files. */
		additional_design_urls?: Array<string> | null;
		/** Whether the design uses unlimited thread colors. */
		is_unlimited_color?: boolean | null;
	} | null;
	/** Number of other approval sheets for the same design that are still waiting for action. */
	related_pending_approval_sheet_count?: number | null;
	/** Time when the approval sheet was created. */
	created_at?: string | null;
	/** Time when the approval sheet was last updated. */
	updated_at?: string | null;
	/** List of issues detected with the submitted design. */
	issues?: Array<{
		/** Issue code. */
		code?: number | null;
		/** Topic the issue relates to. */
		topic?: string | null;
		/** Description of the issue. */
		description?: string | null;
	}> | null;
	/** Recommended option changes for the item. May be returned as null when there are no recommended changes. */
	recommended_options?: {
		/** Recommended thread colors. */
		thread_colors?: Array<string> | null;
		/** Recommended embroidery type. */
		embroidery_type?: string | null;
	} | null;
	/** Options selected for the order item, such as thread colors used for embroidery. Additional placement-specific thread color options (e.g. "thread_colors_<placement>", "text_thread_colors_<placement>") may be present depending on the product's placements. */
	item_options?: {
		/** Whether lifelike embroidery is enabled. */
		lifelike?: boolean | null;
		/** Type of embroidery selected. */
		embroidery_type?: string | null;
		/** Thread colors selected for the design. */
		thread_colors?: Array<string> | null;
		/** Thread colors selected for embroidered text. */
		text_thread_colors?: Array<string> | null;
		/** Thread colors selected for 3D puff embroidery. */
		thread_colors_3d?: Array<string> | null;
	} | null;
	/** HATEOAS links */
	_links?: {
		order?:
			| (PrintfulV2HateoasLink &
					PrintfulJsonValue & {
						href?: PrintfulJsonValue | null;
					})
			| null;
		order_item?:
			| (PrintfulV2HateoasLink &
					PrintfulJsonValue & {
						href?: PrintfulJsonValue | null;
					})
			| null;
		approval_sheets?:
			| (PrintfulV2HateoasLink &
					PrintfulJsonValue & {
						href?: PrintfulJsonValue | null;
					})
			| null;
	} | null;
};

/** Approval sheet status:<br /> **waiting_for_action** - Approval sheet requires user action e.g. `Approval` or `Request changes`.<br /> **approval_pending** - Intermediate status between `waiting_for_action` and `approved`. Happens when user has approved the approval sheet but the approval was not… */
export type PrintfulV2ApprovalSheetStatuses = string;

/** Average fulfillment time report */
export type PrintfulV2AverageFulfillmentTime = {
	/** Average time it took Printful to fulfill your orders. */
	value?: string | null;
	/** Relative difference from the value from the previous period. -1 means 100% decrease, 1 means 100% increase. 0 is returned if there is no change or the previous value was 0. */
	relative_difference?: string | null;
};

/** If the costs are being calculated or recalculated, this will have the status `calculating`. Once finished the status will be `done`. */
export type PrintfulV2CalculationStatus = string;

export type PrintfulV2CatalogItemReadonly = {
	/** Catalog source */
	source?: string | null;
	/** ID of catalog variant */
	catalog_variant_id?: number | null;
} & PrintfulV2ItemReadonly;

/** Simplified information about the Catalog Item */
export type PrintfulV2CatalogItemSummary = {
	/** Item ID */
	id?: number | null;
	/** The item type */
	type?: string | null;
	/** Item source */
	source?: string | null;
	/** Catalog Variant ID associated with the Item */
	catalog_variant_id?: number | null;
	/** Item user specified external ID */
	external_id?: string | null;
	/** Item quantity */
	quantity?: number | null;
	/** Item custom name */
	name?: string | null;
	/** The price Printful charges for the Item */
	price?: string | null;
	/** Item retail price */
	retail_price?: string | null;
	/** The price currency */
	currency?: string | null;
	/** The retail price currency */
	retail_currency?: string | null;
	/** HATEOAS links */
	_links?: {
		self?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
	} | null;
};

/** Catalog option definition */
export type PrintfulV2CatalogOption = {
	/** Option identifier */
	name?: string | null;
	/** Available techniques for option */
	techniques?: Array<string> | null;
	/** Type of accepted value */
	type?: string | null;
	/** List of available option values. */
	values?: Array<PrintfulJsonValue> | Record<string, PrintfulJsonValue> | null;
};

/** Information about the Category */
export type PrintfulV2Category = {
	/** Category ID */
	id?: number | null;
	/** ID of the parent Category. If there is no parent Category, null is returned. */
	parent_id?: number | null;
	/** The URL of the Category image */
	image_url?: string | null;
	/** Category title */
	title?: string | null;
	/** HATEOAS links */
	_links?: {
		/** Link to single category */
		self?: PrintfulV2HateoasLink | null;
	} | null;
};

/** The Order costs (Printful prices) */
export type PrintfulV2Costs = {
	calculation_status?: PrintfulV2CalculationStatus | null;
	/** The code of the currency in which the costs are returned. */
	currency?: string | null;
	/** Total cost of all items. */
	subtotal?: string | null;
	/** Discount sum. */
	discount?: string | null;
	/** Shipping costs. */
	shipping?: string | null;
	/** Digitization costs. */
	digitization?: string | null;
	/** Additional fee for custom product. */
	additional_fee?: string | null;
	/** Custom product fulfillment fee. */
	fulfillment_fee?: string | null;
	/** Retail delivery fee. */
	retail_delivery_fee?: string | null;
	/** Sum of vat (not included in the item price). */
	vat?: string | null;
	/** Sum of taxes (not included in the item price). */
	tax?: string | null;
	/** Grand Total (subtotal-discount+tax+vat+shipping). */
	total?: string | null;
};

/** Costs by amount report */
export type PrintfulV2CostsByAmount = Array<{
	/** The date of the value: day in `Y-m-d` format, month in `Y-m` format or "Total" for the first element of the list which shows the total values for the whole requested period */
	date?: string | null;
	/** Product & fulfillment costs */
	product_amount?: string | null;
	/** Embroidery digitization costs */
	digitization?: string | null;
	/** Pack-in costs */
	branding?: string | null;
	/** Tax amounts. If not applicable, it will be 0. */
	vat?: string | null;
	/** Tax amounts. If not applicable, it will be 0. */
	sales_tax?: string | null;
	/** Shipping costs that were charged by Printful */
	shipping?: string | null;
	/** Any fulfillment discounts (such as the monthly discount) set up on Printful's side */
	discount?: string | null;
	/** Summary of all costs */
	total?: string | null;
}>;

/** Costs by product report */
export type PrintfulV2CostsByProduct = Array<{
	/** Product ID. See [Catalog API](#tag/Catalog-API). */
	product_id?: number | null;
	/** Product name. */
	product_name?: string | null;
	/** All fulfillment costs that are charged by Printful, excluding shipping. */
	fulfillment?: string | null;
	/** Order retail price data. Available only if retail price fields are properly set up on the integration's side. */
	sales?: string | null;
	/** Total quantity of items ordered from this product in the selected period. */
	quantity?: number | null;
}>;

/** Costs by variant report */
export type PrintfulV2CostsByVariant = Array<{
	/** Variant ID. See [Catalog API](#tag/Catalog-API). */
	variant_id?: number | null;
	/** Variant name. */
	variant_name?: string | null;
	/** Product ID. See [Catalog API](#tag/Catalog-API). */
	product_id?: number | null;
	/** All fulfillment costs that are charged by Printful, excluding shipping. */
	fulfillment?: string | null;
	/** Order retail price data. Available only if retail price fields are properly set up on the integration's side. */
	sales?: string | null;
	/** Total quantity of items ordered from this product in the selected period. */
	quantity?: number | null;
}>;

export type PrintfulV2Country = {
	/** Country code */
	code?: string | null;
	/** Country name */
	name?: string | null;
	/** This array contains all states available for a country. If states are not required or not applicable for a given country this array will be empty. */
	states?: Array<{
		/** State code */
		code?: string | null;
		/** State name */
		name?: string | null;
	}> | null;
};

/** Used to specify the border color of a sticker */
export type PrintfulV2CustomBorderColorOption = {
	/** Option identifier */
	name?: string | null;
	/** Color defined in hexadecimal format */
	value?: string | null;
};

/** The Order's customization values */
export type PrintfulV2CustomizationReadonly = {
	gift?: PrintfulV2Gift | null;
	packing_slip?: PrintfulV2PackingSlipReadonly | null;
};

/** Information about the product placements that can be used to specify the design placement */
export type PrintfulV2DesignPlacement = {
	/** Name of placement that can be used to place design in a correct spot on a product */
	placement?: string | null;
	/** Indicates technique for which the placements are available */
	technique?: string | null;
	/** Available layers for that product */
	layers?: Array<PrintfulV2FileLayer> | null;
	/** Possible placement options */
	placement_options?: Array<PrintfulV2CatalogOption> | null;
};

export type PrintfulV2Error = {
	/** a URI that uniquely identifies the validation rule that failed. If it’s a URL, it should point to an explanation of the constraint in the documentation. */
	type?: string | null;
	/** A human-readable explanation of the error */
	detail?: string | null;
	/** Source of the value that caused the issue */
	source?:
		| (
				| PrintfulV2HeaderSource
				| PrintfulV2ParameterSource
				| PrintfulV2PointerSource
		  )
		| null;
	/** List of valid values that could be used instead to avoid the error */
	valid_values?: Array<string> | null;
};

export type PrintfulV2EventConfigurationResponse = {
	/** Event type. */
	type?: string | null;
	/** Webhook URL (HTTPS-only) that will receive the event notifications. */
	url?: string | null;
	params?: Array<{
		/** Param name. */
		name?: string | null;
		/** Param value. */
		value?: PrintfulJsonValue | null;
	}> | null;
};

/** Information about the File */
export type PrintfulV2File = {
	/** File ID */
	id?: number | null;
	/** Source URL where the file was downloaded from. */
	url?: string | null;
	/** MD5 checksum of the file */
	hash?: string | null;
	/** File name */
	filename?: string | null;
	/** MIME type of the file */
	mime_type?: string | null;
	/** Size in bytes */
	size?: number | null;
	/** Width in pixels */
	width?: number | null;
	/** Height in pixels */
	height?: number | null;
	/** Resolution DPI.<br>**Note:** for vector files this may be indicated as only 72dpi, but it doesn't affect print quality since the vector files are resolution independent. */
	dpi?: number | null;
	/** File processing status */
	status?: string | null;
	/** File creation date */
	created?: string | null;
	/** Small thumbnail URL */
	thumbnail_url?: string | null;
	/** Medium preview image URL */
	preview_url?: string | null;
	/** Whether the file is shown in the Printfile Library. */
	visible?: boolean | null;
	/** Whether it is a temporary printfile. */
	is_temporary?: boolean | null;
	/** HATEOAS links */
	_links?: {
		/** Link to same resource */
		self?: PrintfulV2HateoasLink | null;
	} | null;
};

export type PrintfulV2FileLayer = {
	/** File type layer */
	type?: string | null;
	/** Possible layer options */
	layer_options?: Array<PrintfulV2CatalogOption> | null;
};

/** Info about additional product file option prices */
export type PrintfulV2FileOptionPrices = {
	/** Option name */
	name?: string | null;
	/** Option value type */
	type?: string | null;
	/** Possible option values */
	values?: Array<PrintfulJsonValue> | Record<string, PrintfulJsonValue> | null;
	/** Option description */
	description?: string | null;
	/** Additional price expressed in the region currency */
	price?: { [key: string]: string } | Array<string> | null;
};

/** The list of the filters that were used in the request */
export type PrintfulV2FilterSettings = Array<{
	/** Name of the filter */
	name?: string | null;
	/** Value of the filter */
	value?: string | null;
}>;

/** The gift subject and message */
export type PrintfulV2Gift = {
	/** Gift message subject */
	subject?: string | null;
	/** Gift message */
	message?: string | null;
};

export type PrintfulV2HateoasLink = {
	/** The HREF of the linked resource. */
	href?: string | null;
};

export type PrintfulV2HeaderSource = {
	/** Name of the header which is incorrect */
	header?: string | null;
};

/** Specify the type of inside label */
export type PrintfulV2InsideLabelTypeOption = {
	/** Option identifier */
	name?: string | null;
	/** Specifies type of inside label design that should be used */
	value?: string | null;
};

/** Specify if inside pocket should be added to the product */
export type PrintfulV2InsidePocketOption = {
	/** Option identifier */
	name?: string | null;
	/** Whether inside pocket should be added to the product. */
	value?: boolean | null;
};

/** Item user specified external ID */
export type PrintfulV2ItemExternalId = string | null;

/** Information about the Item */
export type PrintfulV2ItemReadonly = {
	/** Item ID */
	id?: number | null;
	external_id?: PrintfulV2ItemExternalId | null;
	/** Item quantity */
	quantity?: number | null;
	/** Item retail price */
	retail_price?: string | null;
	/** Item custom name */
	name?: string | null;
	placements?: PrintfulV2PlacementsList | null;
	product_options?: PrintfulV2ProductOptions | null;
	/** HATEOAS links */
	_links?: {
		self?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
	} | null;
};

/** Information about the Item */
export type PrintfulV2ItemWithoutPlacements = {
	/** Item ID */
	id?: number | null;
	external_id?: PrintfulV2ItemExternalId | null;
	/** Item quantity */
	quantity?: number | null;
	/** Item retail price */
	retail_price?: string | null;
	/** Item custom name */
	name?: string | null;
	/** HATEOAS links */
	_links?: {
		self?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
	} | null;
};

/** Information about the Item */
export type PrintfulV2ItemWithoutPlacementsReadonly = {
	/** Item ID */
	id?: number | null;
	external_id?: PrintfulV2ItemExternalId | null;
	/** Item quantity */
	quantity?: number | null;
	/** Item retail price */
	retail_price?: string | null;
	/** Item custom name */
	name?: string | null;
	/** HATEOAS links */
	_links?: {
		self?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
	} | null;
};

/** Used to specify the base color on a knitwear product. */
export type PrintfulV2KnitwearBaseColor = {
	/** Option identifier */
	name?: string | null;
	value?: PrintfulV2KnitwearOptionValue | null;
};

/** Used to set the color reduction mode for a knitwear product */
export type PrintfulV2KnitwearColorReductionMode = {
	/** Option identifier */
	name?: string | null;
	/** Option value */
	value?: string | null;
};

/** Option value */
export type PrintfulV2KnitwearOptionValue = string;

/** Used to specify the color of the trim on a knitwear product. */
export type PrintfulV2KnitwearTrimColor = {
	/** Option identifier */
	name?: string | null;
	value?: PrintfulV2KnitwearOptionValue | null;
};

/** Used to specify the yarn colors for the whole product. These are the colors that will be used across the whole product. */
export type PrintfulV2KnitwearYarnColor = {
	/** Option identifier */
	name?: string | null;
	/** Option value */
	value?: Array<PrintfulV2KnitwearOptionValue> | null;
};

/** Information about the Layer */
export type PrintfulV2Layer = {
	/** Type of layer (e.g. file, text) */
	type?: string | null;
	/** File image URL if layer type is file */
	url?: string | null;
	layer_options?: PrintfulV2LayerOptions | null;
	position?: PrintfulV2LayerPosition | null;
};

/** Info about additional product item option prices */
export type PrintfulV2LayerOptionPrices = {
	/** Option name */
	name?: string | null;
	/** Option value type */
	type?: string | null;
	/** Possible option values */
	values?: Array<PrintfulJsonValue> | Record<string, PrintfulJsonValue> | null;
	/** Option description */
	description?: string | null;
	/** Additional price expressed in the region currency */
	price?: { [key: string]: string } | Array<string> | null;
};

/** List of layer options */
export type PrintfulV2LayerOptions = Array<
	| PrintfulV23dPuffOption
	| PrintfulV2ThreadColorsOption
	| PrintfulV2KnitwearYarnColor
>;

/** Information about the Layer position. If the positions are not provided then the design will be automatically centered. */
export type PrintfulV2LayerPosition = {
	/** Layer width in inches */
	width?: number | null;
	/** Layer height in inches */
	height?: number | null;
	/** Layer top position in inches */
	top?: number | null;
	/** Layer left position in inches */
	left?: number | null;
};

/** Information about the layer prices */
export type PrintfulV2Layers = {
	/** Type of layer */
	type?: string | null;
	/** Additional price for layer */
	additional_price?: string | null;
	/** Layer options prices */
	layer_options?: Array<PrintfulV2LayerOptionPrices> | null;
};

/** Specifies the license types associated with the product design */
export type PrintfulV2LicenseTypeOption = {
	/** Option identifier */
	name?: string | null;
	/** License types associated with the product design. Possible values: - `CLC` - Collegiate Licensing Company - `AFFINITY` - Affinity - `BR` - BR - `EX` - EX - `NCAA` - NCAA - `FAN` - Fan - `BCOMPLY` - BrandComply - `TAG` - Tag - `DLH` - DLH - `CORE81` - Core81 */
	value?: Array<string> | null;
};

/** Specifies if generated mockup should use lifelike effect */
export type PrintfulV2LifelikeOption = {
	/** Option identifier */
	name?: string | null;
	/** Whether generated mockup should use lifelike effect. */
	value?: boolean | null;
};

/** The information about a single size table measurement */
export type PrintfulV2Measurement = {
	/** Measurement type */
	type_label?: string | null;
	/** The measurement unit if it's not defined on the size table level or is different */
	unit?: string | null;
	/** The measurement values for each size */
	values?: Array<PrintfulV2MeasurementValue> | null;
};

/** The measurement value for a specific size */
export type PrintfulV2MeasurementValue = {
	/** The size with which the value is associated */
	size?: string | null;
	/** The single value associated with a size (whether this or `min_value` and `max_value` will be present) */
	value?: string | null;
	/** The lower boundary of the value range (whether this and `max_value` or `value` will be present) */
	min_value?: string | null;
	/** The upper boundary of the value range (whether this and `min_value` or `value` will be present) */
	max_value?: string | null;
};

/** Result of mockup generator tasks. */
export type PrintfulV2Mockup = {
	/** Placement name for which the mockup was generated */
	placement?: string | null;
	/** This is a name that can be displayed to end customers. */
	display_name?: string | null;
	/** Technique name for which the mockup was generated */
	technique?: string | null;
	/** Mockup style identifier. Available mockup styles can be found under _[Retrieve catalog product mockup styles](#operation/retrieveMockupStylesByProductId)_. */
	style_id?: number | null;
	/** Temporary URL to generated mockup image. Image will be removed from the hosting after a day so make sure to persist a copy if needed. */
	mockup_url?: string | null;
};

/** Result of mockup generator task */
export type PrintfulV2MockupGeneratorTask = {
	/** Unique task identifier used to check status of the task and retrieve the results once the task is ready. */
	id?: number | null;
	/** Task status: * `completed` – Mockup Generator task was successfully processed * `pending` – Mockup Generator task is still being processed * `failed` – Mockup Generator task failed */
	status?: string | null;
	/** A list of mockups grouped by variant. Note that the same list of mockups can appear under multiple variants, this happens in cases where the variants have the same mockups, for example if the only difference is the size of the variant. */
	catalog_variant_mockups?: Array<{
		/** ID of a catalog variant for which the mockup was generated. */
		catalog_variant_id?: number | null;
		/** List of generated mockups */
		mockups?: Array<PrintfulV2Mockup> | null;
	}> | null;
	failure_reasons?: Array<PrintfulV2Error> | null;
	/** HATEOAS links */
	_links?: {
		/** Link to the Generator Task details */
		self?: PrintfulV2HateoasLink | null;
	} | null;
};

/** Data containing information about the available mockup styles */
export type PrintfulV2MockupStyles = {
	/** Catalog product placement for which the mockup styles defined in `mockup_style_ids` could be used. */
	placement?: string | null;
	/** Placement display name that can be shown to end-customers. */
	display_name?: string | null;
	/** Technique name */
	technique?: string | null;
	/** Print area width of a placement defined in inches */
	print_area_width?: number | null;
	/** Print area height of a placement defined in inches */
	print_area_height?: number | null;
	/** Type of the print area. */
	print_area_type?: string | null;
	/** Print area DPI */
	dpi?: number | null;
	/** A list of available mockup styles for example: * On the hanger * On the Male/Female model * Flat on the table * etc. */
	mockup_styles?: Array<{
		/** Identifier of mockup style. This value is intended to be used when specifying the mockup styles during mockup generator task creation _[Create mockup generator tasks](#operation/createMockupGeneratorTasks)_. */
		id?: number | null;
		/** The category name of the mockup style */
		category_name?: string | null;
		/** Display name of mockup view. View determines a point of view of the camera. E.g to the right or left to the mockup. */
		view_name?: string | null;
		/** A list of variants that this style is restricted to. If `null`, this means that there are no restrictions and the style can be used with all variants */
		restricted_to_variants?: Array<PrintfulJsonValue> | null;
	}> | null;
};

/** Data containing information about the available mockup templates which can be used for user-side positioning. For example for intention of generating mockups without the use of Printful's mockup generator. */
export type PrintfulV2MockupTemplates = {
	/** A list of variant IDs for which the positions apply. */
	catalog_variant_ids?: Array<number> | null;
	/** Catalog product placement that is used for the design. */
	placement?: string | null;
	/** Catalog product technique that is used for the design. */
	technique?: string | null;
	/** Semi-transparent main template image URL. */
	image_url?: string | null;
	/** Background image URL (optional). Used for certain mockups e.g. a wall behind hanged poster. If it's defined it is intended to be layered under the image defined in `image_url`. */
	background_url?: string | null;
	/** HEX color code that should be used as a background color of `image_url`. */
	background_color?: string | null;
	/** Width of the whole template in pixels. */
	template_width?: number | null;
	/** Height of the whole template in pixels. */
	template_height?: number | null;
	/** Print area width (image is positioned in this area). */
	print_area_width?: number | null;
	/** Print area height (image is positioned in this area). */
	print_area_height?: number | null;
	/** Print area top offset (offset in template). */
	print_area_top?: number | null;
	/** Print area left offset (offset in template). */
	print_area_left?: number | null;
	/** Should the main template image (image_url) be used as an overlay or as a background. */
	template_positioning?: string | null;
	/** Wall art product orientation. Possible values: horizontal, vertical, any */
	orientation?: string | null;
	/** Type of inside label used, "native" refers to labels that have preset information, "custom" are fully customizable and require the user to supply country of manufacturing origin, original garment size, and material information. "advanced" is for products like for products like AOP Tote.… */
	template_type?: string | null;
	/** Mockup template role. */
	role?: string | null;
};

/** Include additional notes for fulfillment for embroidery prints */
export type PrintfulV2NotesOption = {
	/** Option identifier */
	name?: string | null;
	/** Additional notes for fulfillment for embroidery prints. */
	value?: string | null;
};

/** Information about the OAuth scope */
export type PrintfulV2OAuthScope = {
	/** Display name of the scope */
	name?: string | null;
	/** The scope value */
	value?: string | null;
};

/** Order */
export type PrintfulV2Order = {
	/** Order ID */
	id?: number | null;
	/** Order ID from the external system */
	external_id?: string | null;
	/** Store ID */
	store_id?: number | null;
	/** Shipping method. Defaults to 'STANDARD' */
	shipping?: string | null;
	/** Order status:<br /> **draft** - order is not submitted for fulfillment<br /> **failed** - order was submitted for fulfillment but was not accepted because of an error (problem with address, printfiles, charging, etc.)<br /> **inreview** - order is being reviewed<br /> **pending** - order has… */
	status?: string | null;
	/** Time when the order was created */
	created_at?: string | null;
	/** Time when the order was updated */
	updated_at?: string | null;
	/** The recipient data. */
	recipient?: PrintfulV2AddressReadonly | null;
	costs?: PrintfulV2Costs | null;
	retail_costs?: PrintfulV2RetailCosts | null;
	/** Simplified order item list. For a full list of all items use the [Get Order Items](#operation/getItemsByOrderId) endpoint. */
	order_items?: Array<
		PrintfulV2CatalogItemSummary | PrintfulV2WarehouseItemSummary
	> | null;
	customization?: PrintfulV2CustomizationReadonly | null;
	/** HATEOAS links */
	_links?: {
		/** Link to the order details */
		self?: PrintfulV2HateoasLink | null;
		/** Link to the order confirmation */
		order_confirmation?: PrintfulV2HateoasLink | null;
		/** Link to the order invoice */
		order_invoices?: PrintfulV2HateoasLink | null;
		/** Link to all order items associated with the order */
		order_items?: PrintfulV2HateoasLink | null;
		/** Link to the shipments associated with the order */
		shipments?: PrintfulV2HateoasLink | null;
	} | null;
};

/** Order summary */
export type PrintfulV2OrderSummary = {
	/** Order ID */
	id?: number | null;
	/** Order ID from the external system */
	external_id?: string | null;
	/** Store ID */
	store_id?: number | null;
	/** Shipping method. Defaults to 'STANDARD' */
	shipping?: string | null;
	/** Order status:<br /> **draft** - order is not submitted for fulfillment<br /> **failed** - order was submitted for fulfillment but was not accepted because of an error (problem with address, printfiles, charging, etc.)<br /> **inreview** - order is being reviewed but is still cancellable at this… */
	status?: string | null;
	/** Time when the order was created */
	created_at?: string | null;
	/** Time when the order was updated */
	updated_at?: string | null;
	/** The recipient data. */
	recipient?: PrintfulV2Address | null;
	costs?: PrintfulV2Costs | null;
	retail_costs?: PrintfulV2RetailCosts | null;
	/** Simplified order item list. For a full list of all items use the [Get Order Items](#operation/getItemsByOrderId) endpoint. */
	order_items?: Array<
		PrintfulV2CatalogItemSummary | PrintfulV2WarehouseItemSummary
	> | null;
	/** HATEOAS links */
	_links?: {
		/** Link to the order details */
		self?: PrintfulV2HateoasLink | null;
		/** Link to all order items associated with the order */
		order_items?: PrintfulV2HateoasLink | null;
		/** Link to the shipments associated with the order */
		shipments?: PrintfulV2HateoasLink | null;
	} | null;
};

/** The values for customized packing slip */
export type PrintfulV2PackingSlipReadonly = {
	/** Customer service email */
	email?: string | null;
	/** Customer service phone */
	phone?: string | null;
	/** Custom packing slip message */
	message?: string | null;
	/** URL address to a sticker we will put on a package. The provided image is converted to grayscale/1-bit monochrome image. */
	logo_url?: string | null;
	/** Store name override for the return address */
	store_name?: string | null;
	/** Your own Order ID that will be printed instead of Printful's Order ID */
	custom_order_id?: string | null;
};

/** Paging information */
export type PrintfulV2Paging = {
	/** Total number of items available */
	total?: number | null;
	/** Current result set page offset */
	offset?: number | null;
	/** Max number of items per page */
	limit?: number | null;
};

export type PrintfulV2ParameterSource = {
	/** Name of the URL query parameter that is incorrect */
	parameter?: string | null;
};

/** A placement is used to represent the physical area in which a design will be printed, and the technique used. It includes the layers that will be printed on the placement. */
export type PrintfulV2Placement = {
	/** Name of the placement */
	placement?: string | null;
	/** Placement's technique */
	technique?: string | null;
	/** Type of the print area. Defaults to simple. Advanced type might be specified only for some specific products for example All-over Tote bag. In that case both sides of the product will be designed. Advanced designs are often more complicated so it's advised to refer to the [mockup templates… */
	print_area_type?: string | null;
	/** Information about placement's layers */
	layers?: Array<PrintfulV2Layer> | null;
	placement_options?: PrintfulV2PlacementOptions | null;
	/** Status of the placement design */
	status?: string | null;
	/** Reason behind failed status */
	status_explanation?: string | null;
};

/** List of placement options */
export type PrintfulV2PlacementOptions = Array<
	PrintfulV2UnlimitedColorOption | PrintfulV2InsideLabelTypeOption
>;

/** Each entry in this list represents a placement on the physical product and the design that will be printed in that location. */
export type PrintfulV2PlacementsList = Array<PrintfulV2Placement>;

export type PrintfulV2PointerSource = {
	/** Pointer to an invalid value in request body */
	pointer?: string | null;
};

/** Printful costs report */
export type PrintfulV2PrintfulCosts = {
	/** Amount paid to Printful for fulfillment and shipping. */
	value?: string | null;
	/** Relative difference from the value from the previous period. -1 means 100% decrease, 1 means 100% increase. 0 is returned if there is no change or the previous value was 0. */
	relative_difference?: string | null;
};

/** Information about the Product */
export type PrintfulV2Product = {
	/** Product ID */
	id?: number | null;
	/** Main category of product */
	main_category_id?: number | null;
	/** Product type */
	type?: string | null;
	/** Product name */
	name?: string | null;
	/** Brand name */
	brand?: string | null;
	/** Model name */
	model?: string | null;
	/** URL of a sample image for this product */
	image?: string | null;
	/** Number of available variants for this product */
	variant_count?: number | null;
	/** Product is discontinued and can no longer be ordered */
	is_discontinued?: boolean | null;
	/** Product description */
	description?: string | null;
	/** Product sizes */
	sizes?: Array<string> | null;
	/** Product colors */
	colors?: Array<{
		/** Name of the color */
		name?: string | null;
		/** Value of the color in HEX */
		value?: string | null;
	}> | null;
	/** Product's techniques */
	techniques?: Array<PrintfulV2Techniques> | null;
	/** Product's design placements */
	placements?: Array<
		PrintfulJsonValue &
			PrintfulV2DesignPlacement & {
				/** List of conflicting placements. Used to determine which placements can be used together. */
				conflicting_placements?: Array<string> | null;
			}
	> | null;
	/** Possible product options */
	product_options?: Array<PrintfulV2CatalogOption> | null;
};

/** Information about the Catalog Product */
export type PrintfulV2ProductInfo = PrintfulV2Product & {
	_links?: PrintfulV2ProductLinks | null;
};

/** HATEOAS links */
export type PrintfulV2ProductLinks = {
	/** Link to same resource */
	self?: PrintfulV2HateoasLink | null;
	/** Link to product variants */
	variants?: PrintfulV2HateoasLink | null;
	/** Link to product categories */
	categories?: PrintfulV2HateoasLink | null;
	/** Link to product prices */
	product_prices?: PrintfulV2HateoasLink | null;
	/** Link product size guides */
	product_sizes?: PrintfulV2HateoasLink | null;
	/** Link product images */
	product_images?: PrintfulV2HateoasLink | null;
	/** Link to product stock availability endpoint */
	availability?: PrintfulV2HateoasLink | null;
};

/** List of product options */
export type PrintfulV2ProductOptions = Array<
	| PrintfulV2InsidePocketOption
	| PrintfulV2StitchColorOption
	| PrintfulV2NotesOption
	| PrintfulV2LifelikeOption
	| PrintfulV2CustomBorderColorOption
	| PrintfulV2KnitwearBaseColor
	| PrintfulV2KnitwearTrimColor
	| PrintfulV2KnitwearColorReductionMode
	| PrintfulV2LicenseTypeOption
>;

/** Product prices information */
export type PrintfulV2ProductPrices = {
	/** Abbreviation from the store currency or currency specified */
	currency?: string | null;
	/** Product related with the pricing information */
	product?: {
		/** Product Identifier */
		id?: number | null;
		/** Array containing the pricing information about the placement prices. The product price includes one print, pricing here only applies to each additional placement after the first. Note that while a placement might be included there is sometimes additional service fees that are applied to certain… */
		placements?: Array<PrintfulV2AdditionalPlacements> | null;
	} | null;
	variants?: Array<PrintfulV2VariantsPriceData> | null;
};

/** Size Guide information for the Product */
export type PrintfulV2ProductSizeGuide = {
	/** Product ID */
	catalog_product_id?: number | null;
	/** The sizes available for the Product */
	available_sizes?: Array<string> | null;
	/** Size tables for the product */
	size_tables?: Array<PrintfulV2SizeTable> | null;
};

export type PrintfulV2ProductTemplateItem = {
	/** Product Template source. */
	source?: string | null;
	/** ID of Product Template. Allows external ID. */
	product_template_id?: (number | string) | null;
	/** ID of Catalog variant. Must correspond to Product Template. */
	catalog_variant_id?: number | null;
} & PrintfulV2ItemWithoutPlacements;

/** HATEOAS links */
export type PrintfulV2ProductsLinks = {
	/** Link to same resource */
	self?: PrintfulV2HateoasLink | null;
	/** Link to next resource */
	next?: PrintfulV2HateoasLink | null;
	/** Link to first resource */
	first?: PrintfulV2HateoasLink | null;
	/** Link to the last resource */
	last?: PrintfulV2HateoasLink | null;
};

/** Profit report */
export type PrintfulV2Profit = {
	/** The difference between Sales and Fulfillment. If retail price data is not available, profit might be negative */
	value?: string | null;
	/** Relative difference from the value from the previous period. -1 means 100% decrease, 1 means 100% increase. 0 is returned if there is no change or the previous value was 0. */
	relative_difference?: string | null;
};

export type PrintfulV2Response200 = {
	/** Response status code `200` */
	code?: number | null;
};

/** The Order's retail costs */
export type PrintfulV2RetailCosts = {
	calculation_status?: PrintfulV2CalculationStatus | null;
	/** The code of the currency in which the retail costs are returned. */
	currency?: string | null;
	/** Total cost of all items. */
	subtotal?: string | null;
	/** Discount sum. */
	discount?: string | null;
	/** Shipping costs. */
	shipping?: string | null;
	/** Sum of VAT (not included in the item price). */
	vat?: string | null;
	/** Sum of taxes (not included in the item price). */
	tax?: string | null;
	/** Grand Total (subtotal-discount+tax+vat+shipping). */
	total?: string | null;
};

/** Sales and costs report */
export type PrintfulV2SalesAndCosts = Array<{
	/** The date of the value: day in `Y-m-d` format, month in `Y-m` format or "Total" for the first element of the list which shows the total values for the whole requested period */
	date?: string | null;
	/** Order retail price data. Available only if retail price fields are properly set up on the integration's side */
	sales?: string | null;
	/** Product fulfillment, digitization, branding, shipping costs and taxes that are charged by Printful */
	fulfillment?: string | null;
	/** The difference between Sales and Fulfillment. If retail price data is not available, profit might be negative */
	profit?: string | null;
	/** Any retail price discounts set up on the integration's side */
	sales_discount?: string | null;
	/** Any fulfillment discounts (such as the monthly discount) set up on Printful's side */
	fulfillment_discount?: string | null;
	/** The retail shipping price that was paid by the buyer */
	sales_shipping?: string | null;
	/** Shipping costs that were charged by Printful */
	fulfillment_shipping?: string | null;
}>;

/** Sales and costs summary report */
export type PrintfulV2SalesAndCostsSummary = Array<{
	/** The date of the value: day in `Y-m-d` format, month in `Y-m` format or "Total" for the first element of the list which shows the total values for the whole requested period */
	date?: string | null;
	/** The order count in the aggregation period */
	order_count?: number | null;
	/** Product fulfillment, digitization, branding, shipping costs and taxes that are charged by Printful */
	costs?: string | null;
	/** The difference between Sales and Fulfillment. If retail price data is not available, profit might be negative */
	profit?: string | null;
}>;

export type PrintfulV2SellingRegionStockAvailability = {
	/** Name of the selling region for which the stock availability apply */
	name?: string | null;
	/** Availability status: * in stock: The product is stocked in this region and fulfillable with the specified technique * out of stock: Product went out of stock at the supplier in this region but is fulfillable with the specified technique * not fulfillable: (a) Printful does not stock this product… */
	availability?: string | null;
	/** Availability of a placement options for a catalog variant in a specified selling region. If a placement option is present in this array and availability is set to true it means it is available for this product. If it is set to false it means that the placement option is available for the… */
	placement_option_availability?: Array<{
		name?: string | null;
		availability?: boolean | null;
	}> | null;
};

export type PrintfulV2Shipment = {
	id?: number | null;
	order_id?: number | null;
	order_external_id?: string | null;
	/** The carrier that will fulfill the shipment. */
	carrier?: string | null;
	/** The service being used to fulfill the shipment. */
	service?: string | null;
	shipment_status?: string | null;
	shipped_at?: string | null;
	delivery_status?: string | null;
	delivered_at?: string | null;
	departure_address?: {
		country_name?: string | null;
		country_code?: string | null;
		state_code?: string | null;
	} | null;
	/** If there is an issue with items in a shipment, a reshipment might be necessary. This property will be false if it is the original shipment and true if it is a reshipment */
	is_reshipment?: boolean | null;
	/** The tracking code associated with the shipment. */
	tracking_number?: string | null;
	tracking_url?: string | null;
	tracking_events?: Array<PrintfulV2TrackingEvent> | null;
	estimated_delivery?: {
		/** Earliest estimated date the shipment will arrive */
		from_date?: string | null;
		/** Latest estimated date the shipment will arrive */
		to_date?: string | null;
		calculated_at?: string | null;
	} | null;
	shipment_items?: Array<PrintfulV2ShipmentItem> | null;
	_links?: {
		self?: {
			href?: string | null;
		} | null;
		order?: {
			href?: string | null;
		} | null;
	} | null;
};

/** Basic info about the shipment. */
export type PrintfulV2Shipment2 = {
	/** Two-letter code (ISO 3166-1 alpha-2) associated with the departure country. */
	departure_country?: string | null;
	/** List of items included in the shipment. */
	shipment_items?: Array<PrintfulV2ShipmentItem2> | null;
	/** Whether customs fees may be required for this shipment. */
	customs_fees_possible?: boolean | null;
};

export type PrintfulV2ShipmentItem = {
	id?: number | null;
	order_item_id?: number | null;
	order_item_external_id?: string | null;
	order_item_name?: string | null;
	quantity?: number | null;
	_links?: {
		order_item?: {
			href?: string | null;
		} | null;
	} | null;
};

/** Basic info about the shipment item. */
export type PrintfulV2ShipmentItem2 = {
	/** Catalog Variant ID of the shipment item. */
	catalog_variant_id?: number | null;
	/** Quantity of the item in the shipment. */
	quantity?: number | null;
};

export type PrintfulV2ShippingCountry = {
	/** Country code */
	code?: string | null;
	/** Country name */
	name?: string | null;
};

/** Size table for the Product */
export type PrintfulV2SizeTable = {
	/** Size table type */
	type?: string | null;
	/** The unit the size table values are in */
	unit?: string | null;
	/** The size table description (HTML) */
	description?: string | null;
	/** The URL of an image showing the measurements */
	image_url?: string | null;
	/** The description of the measurement image (HTML) */
	image_description?: string | null;
	/** The size table measurements */
	measurements?: Array<PrintfulV2Measurement> | null;
};

/** Specified what color should be used for stitches */
export type PrintfulV2StitchColorOption = {
	/** Option identifier */
	name?: string | null;
	/** Option value */
	value?: string | null;
};

/** Information about the Store */
export type PrintfulV2StoreSchema = {
	/** Store ID */
	id?: number | null;
	/** The type of the store is a reference to the type of integration used, Shopify, Etsy, etc. If no first party integration is used, the type will be `native`. */
	type?: string | null;
	/** The name given to the store, chosen by the user. */
	name?: string | null;
};

/** Statistics for a single store */
export type PrintfulV2StoreStatistics = {
	/** The ID of the store for which the statistics are returned */
	store_id?: number | null;
	/** The code of the currency in which the statistics are returned */
	currency?: string | null;
	sales_and_costs?: PrintfulV2SalesAndCosts | null;
	sales_and_costs_summary?: PrintfulV2SalesAndCostsSummary | null;
	printful_costs?: PrintfulV2PrintfulCosts | null;
	profit?: PrintfulV2Profit | null;
	total_paid_orders?: PrintfulV2TotalPaidOrders | null;
	costs_by_amount?: PrintfulV2CostsByAmount | null;
	costs_by_product?: PrintfulV2CostsByProduct | null;
	costs_by_variant?: PrintfulV2CostsByVariant | null;
	average_fulfillment_time?: PrintfulV2AverageFulfillmentTime | null;
};

/** Order estimation task summary */
export type PrintfulV2TaskSummary = {
	/** Task ID */
	id?: string | null;
	/** Task status */
	status?: string | null;
	costs?: (PrintfulV2Costs & Record<string, PrintfulJsonValue>) | null;
	retail_costs?:
		| (PrintfulV2RetailCosts & Record<string, PrintfulJsonValue>)
		| null;
	/** Reasons why calculation failed. */
	failure_reasons?: Array<string> | null;
};

export type PrintfulV2TechniqueEnum = string;

export type PrintfulV2TechniqueStockAvailability = {
	technique?: (PrintfulV2TechniqueEnum & PrintfulJsonValue) | null;
	/** List of selling regions with stock availability */
	selling_regions?: Array<PrintfulV2SellingRegionStockAvailability> | null;
};

/** Information about the available Product's technique */
export type PrintfulV2Techniques = {
	/** Technique key */
	key?: string | null;
	/** Technique display name */
	display_name?: string | null;
	/** This is the default product technique */
	is_default?: boolean | null;
};

/** Specify thread colors for embroidery technique */
export type PrintfulV2ThreadColorsOption = {
	/** Option identifier */
	name?: string | null;
	/** Thread colors for embroidery technique */
	value?: Array<string> | null;
};

/** Total paid orders report */
export type PrintfulV2TotalPaidOrders = {
	/** Number of unique orders for period */
	value?: number | null;
	/** Relative difference from the value from the previous period. -1 means 100% decrease, 1 means 100% increase. 0 is returned if there is no change or the previous value was 0. */
	relative_difference?: string | null;
};

export type PrintfulV2TrackingEvent = {
	triggered_at?: string | null;
	description?: string | null;
};

/** Specify if the design should use unlimited color technique */
export type PrintfulV2UnlimitedColorOption = {
	/** Option identifier */
	name?: string | null;
	/** Whether the design should use unlimited color technique. */
	value?: boolean | null;
};

export type PrintfulV2Variant = {
	/** Variant ID, use this to specify the product when creating orders */
	id?: number | null;
	/** ID of the product that this variant belongs to */
	catalog_product_id?: number | null;
	/** Display name */
	name?: string | null;
	/** Item size */
	size?: string | null;
	/** Item color */
	color?: string | null;
	/** Hexadecimal RGB color code. May not exactly reflect the real-world color */
	color_code?: string | null;
	/** Secondary hexadecimal RGB color code. May not exactly reflect the real-world color */
	color_code2?: string | null;
	/** A list of placement configuration objects, each specifying the layout details for a particular placement. */
	placement_dimensions?: PrintfulJsonValue | null;
	/** URL of a preview image for this variant */
	image?: string | null;
	/** HATEOAS links */
	_links?: {
		/** Link to same resource */
		self?: PrintfulV2HateoasLink | null;
		/** Link to details about the product */
		product_details?: PrintfulV2HateoasLink | null;
		/** Link to a list of all catalog variants that are siblings of this catalog variant, relating to the same catalog product */
		product_variants?: PrintfulV2HateoasLink | null;
		/** Link to pricing information about this catalog variant */
		variant_prices?: PrintfulV2HateoasLink | null;
		/** Link to images related to this variant and details about those images */
		variant_images?: PrintfulV2HateoasLink | null;
		/** Link to information about the availability of this variant */
		variant_availability?: PrintfulV2HateoasLink | null;
	} | null;
};

export type PrintfulV2VariantImage = {
	/** Placement associated with the image */
	placement?: string | null;
	/** image URL */
	image_url?: string | null;
	/** Background color of an image. Null if background transparent */
	background_color?: string | null;
	/** Background image of an image specified in the `image_url`. Null if no background image */
	background_image?: string | null;
	/** ID of the mockup style */
	mockup_style_id?: number | null;
};

export type PrintfulV2VariantImages = {
	/** Variant ID */
	catalog_variant_id?: number | null;
	/** Variant color */
	color?: string | null;
	/** Primary variant hex color used. Use this hex color to fill the mockup. */
	primary_hex_color?: string | null;
	/** Secondary variant hex color used. Use this hex color to fill the mockup. */
	secondary_hex_color?: string | null;
	/** Variant's images */
	images?: Array<PrintfulV2VariantImage> | null;
};

/** Variant prices information */
export type PrintfulV2VariantPrices = {
	/** Currency in which prices are returned */
	currency?: string | null;
	product?: {
		/** Product Identifier */
		id?: number | null;
		/** Array containing the pricing information about the placement prices */
		placements?: Array<PrintfulV2AdditionalPlacements> | null;
	} | null;
	variant?: PrintfulV2VariantsPriceData | null;
};

/** Stock availability data for a specific catalog variant */
export type PrintfulV2VariantStockAvailability = {
	/** Catalog variant ID for which the the stock availability data apply */
	catalog_variant_id?: number | null;
	/** Stock availability data for specific techniques of a catalog variant */
	techniques?: Array<PrintfulV2TechniqueStockAvailability> | null;
	/** HATEOAS links */
	_links?: {
		/** Link to the catalog variant details */
		variant?: PrintfulV2HateoasLink | null;
	} | null;
};

/** Product prices information */
export type PrintfulV2VariantTechniquePrice = {
	/** Key associated to the technique */
	technique_key?: string | null;
	/** Full technique name */
	technique_display_name?: string | null;
	/** Price converted to the region currency */
	price?: string | null;
	/** Discounted price per region */
	discounted_price?: string | null;
};

/** Variant with the pricing information */
export type PrintfulV2VariantsPriceData = {
	/** Variant id */
	id?: number | null;
	/** Array containing pricing information about available techniques per variant */
	techniques?: Array<PrintfulV2VariantTechniquePrice> | null;
};

export type PrintfulV2WarehouseItemReadonly = {
	/** Warehouse source */
	source?: string | null;
	/** ID of warehouse variant */
	warehouse_product_variant_id?: number | null;
} & PrintfulV2ItemWithoutPlacementsReadonly;

/** Simplified information about the Warehouse Item */
export type PrintfulV2WarehouseItemSummary = {
	/** Item ID */
	id?: number | null;
	/** The item type */
	type?: string | null;
	/** Item source */
	source?: string | null;
	/** ID of warehouse product associated with the Item */
	warehouse_product_variant_id?: number | null;
	/** Item user specified external ID */
	external_id?: string | null;
	/** Item quantity */
	quantity?: number | null;
	/** Item custom name */
	name?: string | null;
	/** The price Printful charges for the Item */
	price?: string | null;
	/** Item retail price */
	retail_price?: string | null;
	/** The price currency */
	currency?: string | null;
	/** The retail price currency */
	retail_currency?: string | null;
	/** HATEOAS links */
	_links?: {
		self?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
	} | null;
};

export type PrintfulV2WebhookCreated = PrintfulJsonValue &
	PrintfulV2WebhookInfoResponse & {
		/** A hexadecimal representation of the secret key used to generate and verify the event signature. Visible only once upon configuration set-up. */
		secret_key?: string | null;
	};

export type PrintfulV2WebhookInfoResponse = {
	/** Webhook URL (HTTPS-only) that will receive store's event notifications if no URL is set for the event. */
	default_url?: string | null;
	/** Date-time indicating when the configuration will expire. The default value is `null` meaning it won't expire. */
	expires_at?: string | null;
	/** Array of enabled webhook event configurations */
	events?: Array<PrintfulV2EventConfigurationResponse> | null;
	/** Public key used to identify the specific settings. */
	public_key?: string | null;
};

export type PrintfulOperationInputs = {
	'approvalSheets.download': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** The confirm hash associated with the approval sheet. */
		confirm_hash: string;
	};
	'approvalSheets.list': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** Order ID. */
		order_id?: number;
		/** Filters results by the group hash common to all approval sheets that relate to the same design. */
		group_hash?: string;
	};
	'catalog.getCategories': Record<string, never>;
	'catalog.getCategory': {
		/** Category ID */
		id: number;
	};
	'catalog.getProduct': {
		/** Product ID. */
		id: number;
		/** Only returns the products that can be sold in the specified region. If is set to 'all' returns each region availability for specified product. */
		selling_region_name?:
			| 'worldwide'
			| 'north_america'
			| 'canada'
			| 'europe'
			| 'spain'
			| 'latvia'
			| 'uk'
			| 'france'
			| 'germany'
			| 'australia'
			| 'japan'
			| 'new_zealand'
			| 'italy'
			| 'brazil'
			| 'southeast_asia'
			| 'republic_of_korea'
			| 'all';
		/** Use this to specify which locale you would like to use in the responses, for some endpoints this can affect translations. */
		language?: string;
	};
	'catalog.getProductAvailability': {
		/** Product ID. */
		id: number;
		/** One or more techniques to return only products with variants that can be printed using one of the techniques. */
		techniques?: Array<PrintfulV2TechniqueEnumInput>;
		/** Only returns the products that can be sold in the specified region. If is set to 'all' returns each region availability for specified product. */
		selling_region_name?:
			| 'worldwide'
			| 'north_america'
			| 'canada'
			| 'europe'
			| 'spain'
			| 'latvia'
			| 'uk'
			| 'france'
			| 'germany'
			| 'australia'
			| 'japan'
			| 'new_zealand'
			| 'italy'
			| 'brazil'
			| 'southeast_asia'
			| 'republic_of_korea'
			| 'all';
		/** The number of results to return per page. */
		limit?: number;
		/** The number of results to not include in the response starting from the beginning of the list. This can be used to return results after the initial 100. For example, sending offset 100 */
		offset?: number;
		/** Use this to specify which locale you would like to use in the responses, for some endpoints this can affect translations. */
		language?: string;
	};
	'catalog.getProductPrices': {
		/** Product ID. */
		id: number;
		/** Specifies the region production currency that the product prices will be calculated in */
		selling_region_name?: string;
		/** The currency (3-letter code) used to determine currency in which the prices will be displayed. The store currency will be used by default. The format is compliant with ISO 4217 standard. */
		currency?: string;
		/** The production currency (3-letter code) used to determine currency in which the prices will be calculated. The format is compliant with ISO 4217 standard. If not provided, prices will be calculated for all available production currencies, and the highest price will be returned. */
		production_currency?: string;
		/** Use this to specify which locale you would like to use in the responses, for some endpoints this can affect translations. */
		language?: string;
	};
	'catalog.getSizeGuide': {
		/** Product ID. */
		id: number;
		/** A comma-separated list of measurement unit in which size tables are to be returned (`inches` or `cm`). The default value is determined based on the locale country. The inches are used for United States, Liberia and Myanmar, for other countries the unit defaults to centimeters. */
		unit?: string;
		/** Use this to specify which locale you would like to use in the responses, for some endpoints this can affect translations. */
		language?: string;
	};
	'catalog.getVariant': {
		/** Variant ID */
		id: number;
		/** Use this to specify which locale you would like to use in the responses, for some endpoints this can affect translations. */
		language?: string;
	};
	'catalog.getVariantAvailability': {
		/** Variant ID */
		id: number;
		/** One or more techniques to return only products with variants that can be printed using one of the techniques. */
		techniques?: Array<PrintfulV2TechniqueEnumInput>;
		/** Only returns the products that can be sold in the specified region. If is set to 'all' returns each region availability for specified product. */
		selling_region_name?:
			| 'worldwide'
			| 'north_america'
			| 'canada'
			| 'europe'
			| 'spain'
			| 'latvia'
			| 'uk'
			| 'france'
			| 'germany'
			| 'australia'
			| 'japan'
			| 'new_zealand'
			| 'italy'
			| 'brazil'
			| 'southeast_asia'
			| 'republic_of_korea'
			| 'all';
		/** Use this to specify which locale you would like to use in the responses, for some endpoints this can affect translations. */
		language?: string;
	};
	'catalog.getVariantPrices': {
		/** Variant ID */
		id: number;
		/** Specifies the region production currency that the product prices will be calculated in */
		selling_region_name?: string;
		/** The currency (3-letter code) used to determine currency in which the prices will be displayed. The store currency will be used by default. The format is compliant with ISO 4217 standard. */
		currency?: string;
		/** The production currency (3-letter code) used to determine currency in which the prices will be calculated. The format is compliant with ISO 4217 standard. If not provided, prices will be calculated for all available production currencies, and the highest price will be returned. */
		production_currency?: string;
		/** Use this to specify which locale you would like to use in the responses, for some endpoints this can affect translations. */
		language?: string;
	};
	'catalog.listMockupStyles': {
		/** Product ID. */
		id: number;
		/** One or more placement idenitifiers used to filter in mockup styles that match a given placement. The complete list of placements can be found [here](https://developers.printful.com/docs/#tag/Common/Placements). */
		placements?: Array<string>;
		/** When set to true only the default mockup styles will be returned. For example mockup styles such as Halloween or Lifestyle won't be returned. */
		default_mockup_styles?: boolean;
		/** Only returns the products that can be sold in the specified region. If is set to 'all' returns each region availability for specified product. */
		selling_region_name?:
			| 'worldwide'
			| 'north_america'
			| 'canada'
			| 'europe'
			| 'spain'
			| 'latvia'
			| 'uk'
			| 'france'
			| 'germany'
			| 'australia'
			| 'japan'
			| 'new_zealand'
			| 'italy'
			| 'brazil'
			| 'southeast_asia'
			| 'republic_of_korea'
			| 'all';
		/** Result set offset */
		offset?: number;
		/** Number of items per page (max 100) */
		limit?: number;
		/** Use this to specify which locale you would like to use in the responses, for some endpoints this can affect translations. */
		language?: string;
	};
	'catalog.listMockupTemplates': {
		/** Product ID. */
		id: number;
		/** One or more identifiers of a placement to return only products with variants that have that placement. The complete list of placements can be found [here](https://developers.printful.com/docs/#tag/Common/Placements). */
		placements?: Array<string>;
		/** Only returns the products that can be sold in the specified region. If is set to 'all' returns each region availability for specified product. */
		selling_region_name?:
			| 'worldwide'
			| 'north_america'
			| 'canada'
			| 'europe'
			| 'spain'
			| 'latvia'
			| 'uk'
			| 'france'
			| 'germany'
			| 'australia'
			| 'japan'
			| 'new_zealand'
			| 'italy'
			| 'brazil'
			| 'southeast_asia'
			| 'republic_of_korea'
			| 'all';
		/** The number of results to return per page. */
		limit?: number;
		/** The number of results to not include in the response starting from the beginning of the list. This can be used to return results after the initial 100. For example, sending offset 100 */
		offset?: number;
		/** Use this to specify which locale you would like to use in the responses, for some endpoints this can affect translations. */
		language?: string;
	};
	'catalog.listProductCategories': {
		/** Product ID. */
		id: number;
		/** Only returns the products that can be sold in the specified region. If is set to 'all' returns each region availability for specified product. */
		selling_region_name?:
			| 'worldwide'
			| 'north_america'
			| 'canada'
			| 'europe'
			| 'spain'
			| 'latvia'
			| 'uk'
			| 'france'
			| 'germany'
			| 'australia'
			| 'japan'
			| 'new_zealand'
			| 'italy'
			| 'brazil'
			| 'southeast_asia'
			| 'republic_of_korea'
			| 'all';
	};
	'catalog.listProductImages': {
		/** Product ID. */
		id: number;
		/** Used to specify style of images For example: * On the hanger * On the Male/Female model * Flat on the table * etc. Available mockup styles for catalog product can be found under _[Retrieve catalog product mockup styles](#operation/retrieveMockupStylesByProductId)_. */
		mockup_style_ids?: number;
		/** String values separated by comma. You can specify multiple variant colors filters. */
		colors?: string;
		/** Filters result by specified placement */
		placement?: string;
		/** Use this to specify which locale you would like to use in the responses, for some endpoints this can affect translations. */
		language?: string;
		/** The number of results to return per page. */
		limit?: number;
	};
	'catalog.listProducts': {
		/** One or more category IDs to return only products in those categories. The IDs can be found in the response of the operation _[Get Categories](#operation/getCategories)_. */
		category_ids?: Array<number>;
		/** One or more color names to return only products with variants of one the those colors. */
		colors?: Array<string>;
		/** The number of results to return per page. */
		limit?: number;
		/** If true only new Products will be returned. */
		new?: boolean;
		/** The number of results to not include in the response starting from the beginning of the list. This can be used to return results after the initial 100. For example, sending offset 100 */
		offset?: number;
		/** One or more identifiers of a placement to return only products with variants that have that placement. The complete list of placements can be found [here](https://developers.printful.com/docs/#tag/Common/Placements). */
		placements?: Array<string>;
		/** Only returns the products that can be sold in the specified region. If is set to 'all' returns each region availability for specified product. */
		selling_region_name?:
			| 'worldwide'
			| 'north_america'
			| 'canada'
			| 'europe'
			| 'spain'
			| 'latvia'
			| 'uk'
			| 'france'
			| 'germany'
			| 'australia'
			| 'japan'
			| 'new_zealand'
			| 'italy'
			| 'brazil'
			| 'southeast_asia'
			| 'republic_of_korea'
			| 'all';
		/** This parameter only is used if sort_type is also present and it changes the order of the returned products. The exact meaning varies depending on the value of `sort_type`: * `sort_type=new` * ascending sorts from newest to oldest. * descending sorts from oldest to newest. * `sort_type=rating` *… */
		sort_direction?: 'ascending' | 'descending';
		/** The sorting strategy to use when sorting the result. When it's not present, no specific order is guaranteed. */
		sort_type?: 'new' | 'rating' | 'price' | 'bestseller';
		/** One or more techniques to return only products with variants that can be printed using one of the techniques. */
		techniques?: Array<PrintfulV2TechniqueEnumInput>;
		/** The ISO 3166-1 alpha-2 country code for the destination country. Only products shippable to the specified country will be returned. */
		destination_country?: string;
		/** Use this to specify which locale you would like to use in the responses, for some endpoints this can affect translations. */
		language?: string;
	};
	'catalog.listShippingCountries': {
		/** Product ID. */
		id: number;
		/** Use this to specify which locale you would like to use in the responses, for some endpoints this can affect translations. */
		language?: string;
	};
	'catalog.listVariantImages': {
		/** Variant ID */
		id: number;
		/** Used to specify style of images For example: * On the hanger * On the Male/Female model * Flat on the table * etc. Available mockup styles for catalog product can be found under _[Retrieve catalog product mockup styles](#operation/retrieveMockupStylesByProductId)_. */
		mockup_style_ids?: number;
		/** Filters result by specified placement */
		placement?: string;
		/** Use this to specify which locale you would like to use in the responses, for some endpoints this can affect translations. */
		language?: string;
	};
	'catalog.listVariants': {
		/** Product ID. */
		id: number;
		/** Use this to specify which locale you would like to use in the responses, for some endpoints this can affect translations. */
		language?: string;
		/** The number of results to not include in the response starting from the beginning of the list. This can be used to return results after the initial 100. For example, sending offset 100 */
		offset?: number;
		/** The number of results to return per page. */
		limit?: number;
	};
	'countries.list': {
		/** The number of results to not include in the response starting from the beginning of the list. This can be used to return results after the initial 100. For example, sending offset 100 */
		offset?: number;
		/** The number of results to return per page. */
		limit?: number;
	};
	'files.create': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** Role of the file */
		role?: 'printfile' | 'label' | 'preview';
		/** Source URL where the file is to be downloaded from. The use of .ai, .psd, and .tiff files has been deprecated, if your application uses these file types or accepts these types from users you will need to add validation. */
		url: string;
		/** If the filename is not provided, and something looking like a filename is present in the URL (e.g. "something.jpg"), it will be used. Otherwise, it will default to `{file_id}.{file_extension}`, with file extension determined based on the media type of the file. */
		filename?: string;
		/** Show file in the Printfile Library */
		visible?: boolean;
	};
	'files.get': {
		/** File ID. */
		id: number;
	};
	'legacyApprovalSheets.approveDesign': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** The confirm hash for the approval sheet you would like to approve. */
		confirm_hash: string;
		/** Filters results by the group hash common to all approval sheets that relate to the same design. */
		group_hash?: string;
		status: 'approved';
	};
	'legacyApprovalSheets.list': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** Filters results by the group hash common to all approval sheets that relate to the same design. */
		group_hash?: string;
	};
	'legacyApprovalSheets.submitApprovalSheetBulkChanges': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** Filters results by the group hash common to all approval sheets that relate to the same design. */
		group_hash?: string;
		/** A message to send to Printful designers. Customers should use this to describe the changes they want. */
		message: string;
		/** An array of images to help describe the requested changes. Consider using the mockup generator to generate these images. The array is required but can be empty if you do not want to email any images. */
		files: Array<{
			/** A url to an image, consider using the mockup generator to generate this image. */
			url: string;
		}>;
	};
	'legacyApprovalSheets.submitApprovalSheetChanges': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** The confirm hash for the approval sheet you would like to approve. */
		confirm_hash: string;
		/** A message to send to Printful designers. Customers should use this to describe the changes they want. */
		message: string;
		/** An array of images to help describe the requested changes. Consider using the mockup generator to generate these images. The array is required but can be empty if you do not want to email any images. */
		files: Array<{
			/** A url to an image, consider using the mockup generator to generate this image. */
			url: string;
		}>;
	};
	'legacyCatalog.getCategories': Record<string, never>;
	'legacyCatalog.getCategory': {
		/** Category ID */
		id: number;
	};
	'legacyCatalog.getProduct': {
		/** Product ID. */
		id: number;
	};
	'legacyCatalog.getSizeGuide': {
		/** Product ID. */
		id: number;
		/** A comma-separated list of measurement unit in which size tables are to be returned (`inches` or `cm`). The default value is determined based on the locale country. The inches are used for United States, Liberia and Myanmar, for other countries the unit defaults to centimeters. */
		unit?: string;
	};
	'legacyCatalog.getVariant': {
		/** Variant id */
		id: number;
	};
	'legacyCatalog.listProducts': {
		/** A comma-separated list of Category IDs of the Products that are to be returned */
		category_id?: string;
	};
	'legacyCountries.list': Record<string, never>;
	'legacyFiles.create': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** Role of the file */
		type?: string;
		/** Source URL where the file is downloaded from. The use of .ai .psd and .tiff files have been depreciated, if your application uses these file types or accepts these types from users you will need to add validation. */
		url: string;
		/** Array of additional options for this file [See examples](#tag/Common/Options) */
		options?: Array<PrintfulV1FileOptionInput>;
		/** File name */
		filename?: string;
		/** Show file in the Printfile Library (default true) */
		visible?: boolean;
	};
	'legacyFiles.get': {
		/** File ID. */
		id: number;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'legacyFiles.threadColors': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** URL to file */
		file_url?: string;
	};
	'legacyMockups.createGeneratorTask': {
		/** Product ID. */
		id: number;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** List of variant ids you want to generate. */
		variant_ids?: Array<number>;
		/** Generated file format. PNG will have a transparent background, JPG will have a smaller file size. */
		format?: 'jpg' | 'png';
		/** Width of the resulting mockup images (min 50, max 2000, default is 1000) */
		width?: number;
		/** Key-value list of product options (embroidery thread, stitch colors). Product options can be found in Catalog API endpoint. [See examples](#tag/Common/Options) */
		product_options?: Record<string, PrintfulJsonValue>;
		/** List of option group names you want to generate. Product's option groups can be found in printfile API request. */
		option_groups?: Array<string>;
		/** List of option names you want to generate. Product's options can be found in printfile API request. */
		options?: Array<string>;
		files?: Array<PrintfulV1GenerationTaskFileInput>;
		/** Product template ID. Use instead of files parameter. */
		product_template_id?: number;
	};
	'legacyMockups.getPrintfiles': {
		/** Product ID. */
		id: number;
		/** Optional orientation for wall art product printfiles. Allowed values: horizontal, vertical */
		orientation?: 'horizontal' | 'vertical';
		/** Optional technique for product. This can be used in cases where product supports multiple techniques like DTG and embroidery */
		technique?: string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'legacyMockups.getTask': {
		/** Task key retrieved when creating the generation task. */
		task_key: string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'legacyMockups.getTemplates': {
		/** Product ID. */
		id: number;
		/** Optional orientation for wall art product printfiles. Allowed values: horizontal, vertical */
		orientation?: 'horizontal' | 'vertical';
		/** Optional technique for product. This can be used in cases where product supports multiple techniques like DTG and embroidery */
		technique?: string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'legacyOrders.cancel': {
		/** Order ID (integer) or External ID (if prefixed with @) */
		id: string | number;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'legacyOrders.confirm': {
		/** Order ID (integer) or External ID (if prefixed with @) */
		id: string | number;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'legacyOrders.create': {
		/** Automatically submit the newly created order for fulfillment (skip the Draft phase) */
		confirm?: boolean;
		/** Try to update existing order if an order with the specified external_id already exists */
		update_existing?: boolean;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** Order ID from the external system */
		external_id?: string | null;
		/** Shipping method. Defaults to 'STANDARD' */
		shipping?: string;
		recipient: PrintfulV1AddressInput;
		/** Array of items in the order */
		items: Array<PrintfulV1ItemInput>;
		costs?: PrintfulV1CostsInput & PrintfulJsonValue;
		retail_costs?: PrintfulV1RetailCostsInput;
		gift?: PrintfulV1GiftInput;
		packing_slip?: PrintfulV1PackingSlipInput;
	};
	'legacyOrders.estimateCosts': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** Order ID from the external system */
		external_id?: string | null;
		/** Shipping method. Defaults to 'STANDARD' */
		shipping?: string;
		recipient: PrintfulV1AddressInput;
		/** Array of items in the order */
		items: Array<PrintfulV1ItemInput>;
		costs?: PrintfulV1CostsInput & PrintfulJsonValue;
		retail_costs?: PrintfulV1RetailCostsInput;
		gift?: PrintfulV1GiftInput;
		packing_slip?: PrintfulV1PackingSlipInput;
	};
	'legacyOrders.get': {
		/** Order ID (integer) or External ID (if prefixed with @) */
		id: string | number;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'legacyOrders.list': {
		/** Filter by order status */
		status?: string;
		/** Result set offset */
		offset?: number;
		/** Number of items per page (max 100) */
		limit?: number;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'legacyOrders.update': {
		/** Order ID (integer) or External ID (if prefixed with @) */
		id: string | number;
		/** Automatically submit the newly created order for fulfillment (skip the Draft phase) */
		confirm?: boolean;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** Order ID from the external system */
		external_id?: string | null;
		/** Shipping method. Defaults to 'STANDARD' */
		shipping?: string;
		recipient: PrintfulV1AddressInput;
		/** Array of items in the order */
		items: Array<PrintfulV1ItemInput>;
		costs?: PrintfulV1CostsInput & PrintfulJsonValue;
		retail_costs?: PrintfulV1RetailCostsInput;
		gift?: PrintfulV1GiftInput;
		packing_slip?: PrintfulV1PackingSlipInput;
	};
	'legacyScopes.list': Record<string, never>;
	'legacyShipping.calculateRates': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		recipient: PrintfulV1ShippingRatesAddressInput;
		/** Array of order items */
		items: Array<PrintfulV1ItemInfoInput>;
		/** 3 letter currency code (optional), required if the rates need to be converted to another currency instead of store default currency */
		currency?: string;
		/** Locale in which shipping rate names will be returned. Available options: `en_US` (default), `es_ES` */
		locale?: string;
	};
	'legacyStores.changePackingSlip': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** Customer service email */
		email?: string;
		/** Customer service phone */
		phone?: string;
		/** Custom packing slip message */
		message?: string;
		/** URL address to a sticker we will put on a package. The provided image is converted to grayscale/1-bit monochrome image. */
		logo_url?: string;
		/** Store name override for the return address */
		store_name?: string;
		/** Your own Order ID that will be printed instead of Printful's Order ID */
		custom_order_id?: string;
	};
	'legacyStores.get': {
		/** Store ID */
		id: number;
	};
	'legacyStores.list': Record<string, never>;
	'legacyWarehouseProducts.get': {
		/** Product ID */
		id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'legacyWarehouseProducts.list': {
		/** Filter by partial or full product name */
		query?: string;
		/** Whether the pagination behavior should be forced. The response will be paginated if the value is `true` or `1`. */
		forcePagination?: boolean | number;
		/** Number of items per page (max 100) */
		limit?: number;
		/** Result set offset */
		offset?: number;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'legacyWebhooks.configure': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** Webhook URL that will receive store's event notifications */
		url: string;
		/** Array of enabled webhook event types */
		types: Array<string>;
		params?: Record<string, PrintfulJsonValue>;
	};
	'legacyWebhooks.disable': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'legacyWebhooks.get': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'mockups.createTasks': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** Generated file format. PNG will have a transparent background, JPG will have a smaller file size. */
		format?: 'jpg' | 'png';
		/** Width of the mockup image in pixels. If not specified, the default value will be used. The default value is 1000px. If the value is specified as 2000 that means that resulting mockups will be 2000x2000px. */
		mockup_width_px?: number;
		products: Array<
			PrintfulV2CatalogMockupProductInput | PrintfulV2TemplateMockupProductInput
		>;
	};
	'mockups.listTasks': {
		/** One or more mockup generator task IDs to return only specified tasks. The IDs can be found in the response of the operation _[Create mockup generator tasks](#operation/createMockupGeneratorTasks)_. */
		id: Array<string>;
		/** The number of results to return per page. */
		limit?: number;
		/** The number of results to not include in the response starting from the beginning of the list. This can be used to return results after the initial 100. For example, sending offset 100 */
		offset?: number;
	};
	'orders.cancel': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** Order ID (integer) or Order External ID (string prepended with "@" symbol) */
		order_id: number | string;
	};
	'orders.confirm': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** Order ID (integer) or Order External ID (string prepended with "@" symbol) */
		order_id: number | string;
	};
	'orders.create': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** Order ID from the external system */
		external_id?: string;
		/** Shipping method. Defaults to 'STANDARD' */
		shipping?: string;
		/** The recipient data. */
		recipient: PrintfulV2AddressInput;
		/** Array of order items */
		order_items: Array<
			PrintfulV2CatalogItemInput | PrintfulV2ProductTemplateItemInput
		>;
		customization?: PrintfulV2CustomizationInput;
		retail_costs?: PrintfulV2RetailCosts2Input;
	};
	'orders.createItem': {
		/** Order ID (integer) or Order External ID (string prepended with "@" symbol) */
		order_id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** Catalog source */
		source: 'catalog' | 'product_template';
		catalog_variant_id: number;
		external_id?: PrintfulV2ItemExternalIdInput;
		/** Item quantity */
		quantity?: number;
		/** Item retail price */
		retail_price?: string;
		/** Item custom name */
		name?: string;
		placements?: PrintfulV2PlacementsListInput;
		/** Orientation of the design. Applies only to the products that allow multiple orientations such as framed posters. */
		orientation?: 'horizontal' | 'vertical' | 'any' | null;
		product_options?: PrintfulV2ProductOptionsInput;
		/** ID of Product Template. Allows external ID. */
		product_template_id?: number | string;
	};
	'orders.deleteItem': {
		/** Item ID (integer) or Item External ID (string prepended with "@" symbol) */
		order_item_id: number | string;
		/** Order ID (integer) or Order External ID (string prepended with "@" symbol) */
		order_id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
	};
	'orders.estimateCosts': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** The recipient data. */
		recipient: PrintfulV2EstimationAddressInput;
		/** Array of order items */
		order_items: Array<PrintfulV2CatalogItemInput>;
		retail_costs?: PrintfulV2RetailCosts2Input;
	};
	'orders.get': {
		/** Order ID (integer) or Order External ID (string prepended with "@" symbol) */
		order_id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
	};
	'orders.getEstimation': {
		/** Order estimation task ID. */
		id: string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
	};
	'orders.getInvoice': {
		/** Order ID (integer) or Order External ID (string prepended with "@" symbol) */
		order_id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
	};
	'orders.getItem': {
		/** Item ID (integer) or Item External ID (string prepended with "@" symbol) */
		order_item_id: number | string;
		/** Order ID (integer) or Order External ID (string prepended with "@" symbol) */
		order_id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
	};
	'orders.list': {
		/** The number of results to return per page. */
		limit?: number;
		/** The number of results to not include in the response starting from the beginning of the list. This can be used to return results after the initial 100. For example, sending offset 100 */
		offset?: number;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
	};
	'orders.listItems': {
		/** Order ID (integer) or Order External ID (string prepended with "@" symbol) */
		order_id: number | string;
		/** Type of items returned (order_item, branding_item). By default all items are returned. */
		type?: string;
		/** The number of results to return per page. */
		limit?: number;
		/** The number of results to not include in the response starting from the beginning of the list. This can be used to return results after the initial 100. For example, sending offset 100 */
		offset?: number;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
	};
	'orders.listShipments': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** Order ID (integer) or Order External ID (string prepended with "@" symbol) */
		order_id: number | string;
		/** The number of results to return per page. */
		limit?: number;
		/** The number of results to not include in the response starting from the beginning of the list. This can be used to return results after the initial 100. For example, sending offset 100 */
		offset?: number;
	};
	'orders.update': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** Order ID (integer) or Order External ID (string prepended with "@" symbol) */
		order_id: number | string;
		/** Order ID from the external system */
		external_id?: string;
		/** Shipping method. Defaults to 'STANDARD' */
		shipping?: string;
		/** The recipient data. */
		recipient?: PrintfulV2AddressInput;
		/** Array of order items */
		order_items?: Array<
			PrintfulV2CatalogItemInput | PrintfulV2ProductTemplateItemInput
		>;
		customization?: PrintfulV2CustomizationInput;
		/** Retail costs */
		retail_costs?: {
			/** The code of the currency in which the retail costs are returned. */
			currency?: string;
			/** Discount sum. */
			discount?: string;
			/** Shipping costs. */
			shipping?: string;
			/** Sum of taxes (not included in the item price). */
			tax?: string;
		};
	};
	'orders.updateItem': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** Item ID (integer) or Item External ID (string prepended with "@" symbol) */
		order_item_id: number | string;
		/** Order ID (integer) or Order External ID (string prepended with "@" symbol) */
		order_id: number | string;
		/** Catalog source */
		source: 'catalog' | 'product_template';
		catalog_variant_id: number;
		external_id?: PrintfulV2ItemExternalIdInput;
		/** Item quantity */
		quantity?: number;
		/** Item retail price */
		retail_price?: string;
		/** Item custom name */
		name?: string;
		placements?: PrintfulV2PlacementsListInput;
		/** Orientation of the design. Applies only to the products that allow multiple orientations such as framed posters. */
		orientation?: 'horizontal' | 'vertical' | 'any' | null;
		product_options?: PrintfulV2ProductOptionsInput;
		/** ID of Product Template. Allows external ID. */
		product_template_id?: number | string;
	};
	'productTemplates.delete': {
		/** Template ID (integer) or External Product ID (if prefixed with @) */
		id: number | string;
	};
	'productTemplates.get': {
		/** Template ID (integer) or External Product ID (if prefixed with @) */
		id: number | string;
	};
	'productTemplates.list': {
		/** Result set offset */
		offset?: number;
		/** Number of items per page (max 100) */
		limit?: number;
	};
	'products.create': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		sync_product: PrintfulV1SyncProductInput;
		/** Information about the Sync Variants */
		sync_variants: Array<PrintfulJsonValue & PrintfulV1SyncVariantInput>;
	};
	'products.createSyncVariant': {
		/** Sync Product ID (integer) or External ID (if prefixed with @) */
		id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** Variant ID from the Ecommerce platform */
		external_id?: string;
		/** Printful Variant ID that this Sync Variant is synced to */
		variant_id: number;
		/** Retail price that this item is sold for */
		retail_price?: string;
		/** Indicates if this Sync Variant is ignored */
		is_ignored?: boolean;
		/** SKU of this Sync Variant */
		sku?: string | null;
		product?: PrintfulV1ProductVariantInput & PrintfulJsonValue;
		/** Array of attached printfiles / preview images */
		files: Array<PrintfulV1SyncVariantFileInput>;
		/** Array of additional options for the configured product/variant [See examples](#tag/Common/Options) */
		options?: Array<PrintfulV1ItemOptionInput>;
		/** Indicates the status of the Sync Variant. */
		availability_status?:
			| 'active'
			| 'discontinued'
			| 'out_of_stock'
			| 'temporary_out_of_stock';
	};
	'products.delete': {
		/** Sync Product ID (integer) or External ID (if prefixed with @) */
		id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'products.deleteSyncVariant': {
		/** Sync Variant ID (integer) or External ID (if prefixed with @) */
		id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'products.get': {
		/** Sync Product ID (integer) or External ID (if prefixed with @) */
		id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'products.getSyncVariantById': {
		/** Sync Variant ID (integer) or External ID (if prefixed with @) */
		id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'products.list': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** Parameter used to filter results by status/group of Sync Products */
		status?:
			| 'all'
			| 'synced'
			| 'unsynced'
			| 'ignored'
			| 'imported'
			| 'discontinued'
			| 'out_of_stock';
		/** A comma-separated list of Category IDs of the Products that are to be returned */
		category_id?: string;
		/** Result set offset */
		offset?: number;
		/** Number of items per page (max 100) */
		limit?: number;
	};
	'products.update': {
		/** Sync Product ID (integer) or External ID (if prefixed with @) */
		id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		sync_product?: PrintfulV1SyncProductInput;
		/** Information about the Sync Variants */
		sync_variants?: Array<
			Record<string, PrintfulJsonValue> & {
				/** Sync Variant ID. Please specify the IDs of all Sync Variants you wish to keep. */
				id?: number;
			} & PrintfulV1SyncVariantInput
		>;
	};
	'products.updateSyncVariant': {
		/** Sync Variant ID (integer) or External ID (if prefixed with @) */
		id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** Variant ID from the Ecommerce platform */
		external_id?: string;
		/** Printful Variant ID that this Sync Variant is synced to */
		variant_id?: number;
		/** Retail price that this item is sold for */
		retail_price?: string;
		/** Indicates if this Sync Variant is ignored */
		is_ignored?: boolean;
		/** SKU of this Sync Variant */
		sku?: string | null;
		product?: PrintfulV1ProductVariantInput & PrintfulJsonValue;
		/** Array of attached printfiles / preview images */
		files?: Array<PrintfulV1SyncVariantFileInput>;
		/** Array of additional options for the configured product/variant [See examples](#tag/Common/Options) */
		options?: Array<PrintfulV1ItemOptionInput>;
		/** Indicates the status of the Sync Variant. */
		availability_status?:
			| 'active'
			| 'discontinued'
			| 'out_of_stock'
			| 'temporary_out_of_stock';
	};
	'reports.getStatistics': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** The beginning of the period to get the statistics from (date in `Y-m-d` format). */
		date_from: string;
		/** The end of the period to get the statistics from (date in `Y-m-d` format). */
		date_to: string;
		/** The currency (3-letter code) to return the statistics in. You can also specify `display_currency` as the value to get the statistics in the account's display currency. The store currency will be used by default. */
		currency?: string;
		/** A comma-separated list of report types to be retrieved. */
		report_types: string;
	};
	'scopes.list': Record<string, never>;
	'shipping.calculateRates': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** Use this to specify which locale you would like to use in the responses, for some endpoints this can affect translations. */
		language?: string;
		/** Store to calculate rates for. Only used with an account-level token, and only when neither the `X-PF-Store-Id` header nor `store_id` in the JSON body is sent. Ignored for store-level tokens. */
		store_id?: number;
		/** The recipient data. */
		recipient: PrintfulV2ShippingRatesAddressInput;
		/** Array of the items being shipped, at most 100 entries. */
		order_items: Array<
			| PrintfulV2CatalogShippingRateItemInput
			| PrintfulV2WarehouseShippingRateItemInput
		>;
		/** Currency code in which the rate is returned. If not provided will use the default currency for the store. */
		currency?: string;
		/** Store to calculate rates for. Only used with an account-level token and only when the `X-PF-Store-Id` header is not sent. Takes precedence over the `store_id` query parameter. Ignored for store-level tokens. */
		bodyStore_id?: number;
	};
	'stores.get': {
		/** Store ID */
		store_id: PrintfulV2InternalIdInput;
		/** Use this to specify which store you want to use. The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
	};
	'stores.getReports': {
		/** Use this to specify which store you want to use. The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		store_id: number;
		/** The beginning of the period to get the statistics from (date in `Y-m-d` format). */
		date_from: string;
		/** The end of the period to get the statistics from (date in `Y-m-d` format). */
		date_to: string;
		/** The currency (3-letter code) to return the statistics in. The store currency will be used by default. */
		currency?: string;
		/** A comma-separated list of report types to be retrieved. */
		report_types:
			| 'sales_and_costs'
			| 'profit'
			| 'average_fulfillment_type'
			| 'costs_by_amount'
			| 'costs_by_product'
			| 'costs_by_variant'
			| 'printful_costs'
			| 'sales_and_costs_summary'
			| 'total_paid_orders';
	};
	'stores.list': {
		/** Use this to specify which store you want to use. The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
	};
	'syncProducts.delete': {
		/** Sync Product ID (integer) or External ID (if prefixed with @) */
		id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'syncProducts.deleteStoreSyncVariant': {
		/** Sync Variant ID (integer) or External ID (if prefixed with @) */
		id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'syncProducts.get': {
		/** Sync Product ID (integer) or External ID (if prefixed with @) */
		id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'syncProducts.getStoreSyncVariantById': {
		/** Sync Variant ID (integer) or External ID (if prefixed with @) */
		id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
	};
	'syncProducts.list': {
		/** Product search needle */
		search?: string;
		/** Result set offset */
		offset?: number;
		/** Number of items per page (max 100) */
		limit?: number;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** Parameter used to filter results by status/group of Sync Products */
		status?:
			| 'all'
			| 'synced'
			| 'unsynced'
			| 'ignored'
			| 'imported'
			| 'discontinued'
			| 'out_of_stock';
	};
	'syncProducts.updateStoreSyncVariant': {
		/** Sync Variant ID (integer) or External ID (if prefixed with @) */
		id: number | string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Store-Information-API/operation/getStores) endpoint. */
		storeId?: string;
		/** Printful Variant ID that this Sync Variant is synced to */
		variant_id?: number;
		/** Retail price that this item is sold for */
		retail_price?: string;
		/** SKU of this Sync Variant */
		sku?: string | null;
		/** If is set to true, indicates the Sync Variant has been marked as ignored by Printful for order imports. This also means that Printful will not handle the stock for Shopify stores that have marked this Sync Variant as ignored. */
		is_ignored?: boolean;
		/** Array of attached printfiles/preview images */
		files?: Array<PrintfulV1FileInput>;
		/** Array of additional options for the configured product/variant [See examples](#tag/Common/Options) */
		options?: Array<PrintfulV1ItemOptionInput>;
	};
	'tax.getTaxCountries': Record<string, never>;
	'warehouseProducts.get': {
		/** Warehouse Product ID. */
		warehouse_product_id: number;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
	};
	'warehouseProducts.list': {
		/** Wildcard match of the name value. Note that the value will be matched if the name property contains the value anywhere in the string. */
		'filter[name*]'?: string;
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** The number of results to return per page. */
		limit?: number;
		/** The number of results to not include in the response starting from the beginning of the list. This can be used to return results after the initial 100. For example, sending offset 100 */
		offset?: number;
	};
	'webhooks.configure': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** Webhook URL (HTTPS-only) that will receive store's event notifications if no URL is set for the event. */
		default_url?: string | null;
		/** Date-time indicating when the configuration should expire. The default value is `null` meaning it won't expire. */
		expires_at?: string | null;
		/** Array of enabled webhook event configurations */
		events: Array<PrintfulV2EventConfigurationRequestInput>;
	};
	'webhooks.configureEvent': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** Event type */
		eventType: string;
		/** Event type. The dropdown shows values required for webhook event configuration. During the setup of a new webhook event please check this dropdown if the event does not require additional parameters to be set. */
		type: string;
		/** Webhook URL (HTTPS-only) that will receive the event notifications. */
		url?: string | null;
		params?: Array<PrintfulV2ProductsParamInput>;
	};
	'webhooks.disable': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
	};
	'webhooks.disableEvent': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** Event type */
		eventType: string;
	};
	'webhooks.get': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** If this parameter is passed with value `true`, expired settings will be returned instead of a 404 warning. */
		show_expired?: boolean;
	};
	'webhooks.getEvent': {
		/** Use this to specify which store you want to use (required only for account level token). The store IDs can be retrieved with the [Get basic information about stores](#tag/Stores-v2/operation/getStores) endpoint. */
		storeId?: string;
		/** Event type */
		eventType: string;
		/** If this parameter is passed with value `true`, expired settings will be returned instead of a 404 warning. */
		show_expired?: boolean;
	};
};

export type PrintfulOperationOutputs = {
	'approvalSheets.download': FileOutput;
	'approvalSheets.list': {
		data?: Array<PrintfulV2ApprovalSheet> | null;
		/** HATEOAS links */
		_links?: {
			/** Link to the same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the next page (absent if the current page is the last one or if there is only one page). */
			next?: PrintfulV2HateoasLink | null;
			/** Link to the previous page (absent if the current page is the first one or if there is only one page). */
			previous?: PrintfulV2HateoasLink | null;
			/** Link to the first page (absent if there is only one page). */
			first?: PrintfulV2HateoasLink | null;
			/** Link to the last page (absent if there is only one page). */
			last?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'catalog.getCategories': {
		data?: Array<PrintfulV2Category> | null;
		/** HATEOAS links */
		_links?: {
			/** Link to same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the next page (absent if the current page is the last one or if there is only one page) */
			next?: PrintfulV2HateoasLink | null;
			/** Link to the previous page (absent if the current page is the first one or if there is only one page) */
			previous?: PrintfulV2HateoasLink | null;
			/** Link to the first page (absent if there is only one page) */
			first?: PrintfulV2HateoasLink | null;
			/** Link to the last page (absent if there is only one page) */
			last?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'catalog.getCategory': {
		data?: PrintfulV2Category | null;
		/** HATEOAS links */
		_links?: {
			/** Link to all catalog categories */
			all_categories?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'catalog.getProduct': {
		data?: PrintfulV2ProductInfo | null;
	};
	'catalog.getProductAvailability': {
		data?: Array<PrintfulV2VariantStockAvailability> | null;
		paging?: PrintfulV2Paging | null;
		filter_settings?: PrintfulV2FilterSettings | null;
		/** HATEOAS links */
		_links?: {
			/** Link to the same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the next page (absent if the current page is the last one or if there is only one page) */
			next?: PrintfulV2HateoasLink | null;
			/** Link to the previous page (absent if the current page is the first one or if there is only one page) */
			previous?: PrintfulV2HateoasLink | null;
			/** Link to the first page (absent if there is only one page) */
			first?: PrintfulV2HateoasLink | null;
			/** Link to the last page (absent if there is only one page) */
			last?: PrintfulV2HateoasLink | null;
			/** Link to the catalog product details */
			product?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'catalog.getProductPrices': {
		data?: PrintfulV2ProductPrices | null;
		paging?: PrintfulV2Paging | null;
		/** HATEOAS links */
		_links?: {
			/** Link to the same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the next page (absent if the current page is the last one or if there is only one page) */
			next?: PrintfulV2HateoasLink | null;
			/** Link to the previous page (absent if the current page is the first one or if there is only one page) */
			previous?: PrintfulV2HateoasLink | null;
			/** Link to the first page (absent if there is only one page) */
			first?: PrintfulV2HateoasLink | null;
			/** Link to the last page (absent if there is only one page) */
			last?: PrintfulV2HateoasLink | null;
			/** Link to product details */
			product_details?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'catalog.getSizeGuide': {
		data?: PrintfulV2ProductSizeGuide | null;
		/** HATEOAS links */
		_links?: {
			/** Link to same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the catalog product */
			product_details?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'catalog.getVariant': {
		data?: PrintfulV2Variant | null;
		/** HATEOAS links */
		_links?: {
			/** Link to same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link all variants associated with this variants product */
			product_variants?: PrintfulV2HateoasLink | null;
			/** Link product data associated with this variant */
			product_details?: PrintfulV2HateoasLink | null;
			/** Link to variant prices */
			variant_prices?: PrintfulV2HateoasLink | null;
			/** Link to variant images */
			variant_images?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'catalog.getVariantAvailability': {
		data?: PrintfulV2VariantStockAvailability | null;
		filter_settings?: PrintfulV2FilterSettings | null;
		/** HATEOAS links */
		_links?: {
			/** Link to the same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the catalog variant details */
			variant?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'catalog.getVariantPrices': {
		data?: PrintfulV2VariantPrices | null;
		/** HATEOAS links */
		_links?: {
			/** Link to the same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to product prices */
			product_prices?: PrintfulV2HateoasLink | null;
			/** Link to product details */
			product_details?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'catalog.listMockupStyles': {
		data?: Array<PrintfulV2MockupStyles> | null;
		paging?: PrintfulV2Paging | null;
		/** HATEOAS links */
		_links?: {
			/** Link to the same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the next page (absent if the current page is the last one or if there is only one page) */
			next?: PrintfulV2HateoasLink | null;
			/** Link to the previous page (absent if the current page is the first one or if there is only one page) */
			previous?: PrintfulV2HateoasLink | null;
			/** Link to the first page (absent if there is only one page) */
			first?: PrintfulV2HateoasLink | null;
			/** Link to the last page (absent if there is only one page) */
			last?: PrintfulV2HateoasLink | null;
			/** Link to the Catalog Product */
			product?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'catalog.listMockupTemplates': {
		data?: Array<PrintfulV2MockupTemplates> | null;
		paging?: PrintfulV2Paging | null;
		/** HATEOAS links */
		_links?: {
			/** Link to the same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the next page (absent if the current page is the last one or if there is only one page) */
			next?: PrintfulV2HateoasLink | null;
			/** Link to the previous page (absent if the current page is the first one or if there is only one page) */
			previous?: PrintfulV2HateoasLink | null;
			/** Link to the first page (absent if there is only one page) */
			first?: PrintfulV2HateoasLink | null;
			/** Link to the last page (absent if there is only one page) */
			last?: PrintfulV2HateoasLink | null;
			/** Link to the Catalog Product */
			product?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'catalog.listProductCategories': {
		data?: Array<PrintfulV2Category> | null;
		paging?: PrintfulV2Paging | null;
		/** HATEOAS links */
		_links?: {
			/** Link to same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the next page (absent if the current page is the last one or if there is only one page) */
			next?: PrintfulV2HateoasLink | null;
			/** Link to the previous page (absent if the current page is the first one or if there is only one page) */
			previous?: PrintfulV2HateoasLink | null;
			/** Link to the first page (absent if there is only one page) */
			first?: PrintfulV2HateoasLink | null;
			/** Link to the last page (absent if there is only one page) */
			last?: PrintfulV2HateoasLink | null;
			/** Link to all catalog categories */
			all_categories?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'catalog.listProductImages': {
		data?: Array<PrintfulV2VariantImages> | null;
		paging?: PrintfulV2Paging | null;
		/** HATEOAS links */
		_links?: {
			/** Link to same resource */
			self?: PrintfulV2HateoasLink | null;
			product_details?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
		} | null;
	};
	'catalog.listProducts': {
		data?: Array<PrintfulV2ProductInfo> | null;
		paging?: PrintfulV2Paging | null;
		_links?: PrintfulV2ProductsLinks | null;
	};
	'catalog.listShippingCountries': {
		data?: Array<PrintfulV2ShippingCountry> | null;
	};
	'catalog.listVariantImages': {
		data?: PrintfulV2VariantImages | null;
		/** HATEOAS links */
		_links?: {
			self?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
			variant_details?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
		} | null;
	};
	'catalog.listVariants': {
		data?: Array<PrintfulV2Variant> | null;
		paging?: PrintfulV2Paging | null;
		/** HATEOAS links */
		_links?: {
			/** Link to the same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the next page (absent if the current page is the last one or if there is only one page) */
			next?: PrintfulV2HateoasLink | null;
			/** Link to the previous page (absent if the current page is the first one or if there is only one page) */
			previous?: PrintfulV2HateoasLink | null;
			/** Link to the first page (absent if there is only one page) */
			first?: PrintfulV2HateoasLink | null;
			/** Link to the last page (absent if there is only one page) */
			last?: PrintfulV2HateoasLink | null;
			/** Link to the product details */
			product_details?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'countries.list': {
		data?: Array<PrintfulV2Country> | null;
		paging?: PrintfulV2Paging | null;
		/** HATEOAS links */
		_links?: {
			/** Link to same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the next page (absent if the current page is the last one or if there is only one page) */
			next?: PrintfulV2HateoasLink | null;
			/** Link to the previous page (absent if the current page is the first one or if there is only one page) */
			previous?: PrintfulV2HateoasLink | null;
			/** Link to the first page (absent if there is only one page) */
			first?: PrintfulV2HateoasLink | null;
			/** Link to the last page (absent if there is only one page) */
			last?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'files.create': {
		data?: PrintfulV2File | null;
	};
	'files.get': {
		data?: PrintfulV2File | null;
	};
	'legacyApprovalSheets.approveDesign': PrintfulV1Response200 & {
		result?: {
			message?: string | null;
			approval_sheet_count?: number | null;
		} | null;
	};
	'legacyApprovalSheets.list': PrintfulV1Response200 & {
		result?: Array<PrintfulV1ApprovalSheet> | null;
	};
	'legacyApprovalSheets.submitApprovalSheetBulkChanges': PrintfulV1Response200 & {
		result?: Array<PrintfulV1ApprovalSheet> | null;
	};
	'legacyApprovalSheets.submitApprovalSheetChanges': PrintfulV1Response200 & {
		result?: PrintfulV1ApprovalSheet | null;
	};
	'legacyCatalog.getCategories': PrintfulV1Response200 & {
		result?: { categories?: Array<PrintfulV1Category> | null } | null;
	};
	'legacyCatalog.getCategory': PrintfulV1Response200 & {
		result?: { category?: PrintfulV1Category | null } | null;
	};
	'legacyCatalog.getProduct': PrintfulV1Response200 & {
		result?: PrintfulV1ProductInfo | null;
	};
	'legacyCatalog.getSizeGuide': PrintfulV1Response200 & {
		result?: PrintfulV1ProductSizeGuide | null;
	};
	'legacyCatalog.getVariant': PrintfulV1Response200 & {
		result?: {
			variant?: PrintfulV1Variant | null;
			product?: PrintfulV1Product | null;
		} | null;
	};
	'legacyCatalog.listProducts': PrintfulV1Response200 & {
		result?: Array<PrintfulV1Product> | null;
	};
	'legacyCountries.list': PrintfulV1Response200 & {
		result?: Array<PrintfulV1Country> | null;
	};
	'legacyFiles.create': PrintfulV1Response200 & {
		result?: PrintfulV1File | null;
	};
	'legacyFiles.get': PrintfulV1Response200 & {
		result?: PrintfulV1File | null;
	};
	'legacyFiles.threadColors': PrintfulV1Response200 & {
		thread_colors?: Array<string> | null;
	};
	'legacyMockups.createGeneratorTask': PrintfulV1Response200 & {
		result?: PrintfulV1GenerationTask | null;
	};
	'legacyMockups.getPrintfiles': PrintfulV1Response200 & {
		result?: PrintfulV1PrintfileInfo | null;
	};
	'legacyMockups.getTask': PrintfulV1Response200 & {
		result?: PrintfulV1GenerationTask | null;
	};
	'legacyMockups.getTemplates': PrintfulV1Response200 & {
		result?: PrintfulV1ProductTemplate | null;
	};
	'legacyOrders.cancel': PrintfulV1Response200 & {
		result?: PrintfulV1Order | null;
	};
	'legacyOrders.confirm': PrintfulV1Response200 & {
		result?: PrintfulV1Order | null;
	};
	'legacyOrders.create': PrintfulV1Response200 & {
		result?: PrintfulV1Order | null;
	};
	'legacyOrders.estimateCosts': PrintfulV1Response200 & {
		result?: {
			costs?: PrintfulV1OrderEstimateCosts | null;
			retail_costs?: PrintfulV1OrderEstimateRetailCosts | null;
		} | null;
	};
	'legacyOrders.get': PrintfulV1Response200 & {
		result?: PrintfulV1Order | null;
	};
	'legacyOrders.list': PrintfulV1Response200Paginated & {
		result?: Array<PrintfulV1Order> | null;
	};
	'legacyOrders.update': PrintfulV1Response200 & {
		result?: PrintfulV1Order | null;
	};
	'legacyScopes.list': PrintfulV1Response200 & {
		result?: {
			scopes?: Array<{
				scope?: string | null;
				display_name?: string | null;
			}> | null;
		} | null;
	};
	'legacyShipping.calculateRates': {
		/** Response status code `200` */
		code?: number | null;
		result?: Array<PrintfulV1ShippingInfo> | null;
	};
	'legacyStores.changePackingSlip': {
		/** Response status code `200` */
		code?: number | null;
		result?: {
			packing_slip?: PrintfulV1PackingSlip | null;
		} | null;
	};
	'legacyStores.get': PrintfulV1Response200 & {
		result?: PrintfulV1StoreDetails | null;
	};
	'legacyStores.list': PrintfulV1Response200Paginated & {
		result?: Array<PrintfulV1StoreSummary> | null;
	};
	'legacyWarehouseProducts.get': PrintfulV1Response200 & {
		result?: PrintfulV1WarehouseProduct | null;
	};
	'legacyWarehouseProducts.list': PrintfulV1Response200 & {
		/** Array of WarehouseProducts */
		result?: Array<PrintfulV1WarehouseProduct> | null;
		paging?: PrintfulV1Paging | null;
	};
	'legacyWebhooks.configure': PrintfulV1Response200 & {
		result?: PrintfulV1WebhookInfo | null;
	};
	'legacyWebhooks.disable': PrintfulV1Response200 & {
		result?: PrintfulV1WebhookInfo | null;
	};
	'legacyWebhooks.get': PrintfulV1Response200 & {
		result?: PrintfulV1WebhookInfo | null;
	};
	'mockups.createTasks': {
		data?: Array<PrintfulV2MockupGeneratorTask> | null;
	};
	'mockups.listTasks': {
		data?: Array<PrintfulV2MockupGeneratorTask> | null;
		paging?: PrintfulV2Paging | null;
		/** HATEOAS links */
		_links?: {
			/** Link to the same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the next page (absent if the current page is the last one or if there is only one page) */
			next?: PrintfulV2HateoasLink | null;
			/** Link to the previous page (absent if the current page is the first one or if there is only one page) */
			previous?: PrintfulV2HateoasLink | null;
			/** Link to the first page (absent if there is only one page) */
			first?: PrintfulV2HateoasLink | null;
			/** Link to the last page (absent if there is only one page) */
			last?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'orders.cancel': {
		/** Printful accepted the call; it answered with no body. */
		success: true;
	};
	'orders.confirm': {
		data?: PrintfulV2Order | null;
		/** HATEOAS links */
		_links?: {
			/** Link to the order details */
			self?: PrintfulV2HateoasLink | null;
			/** Link to order */
			order?: PrintfulV2HateoasLink | null;
			/** Link to all order items associated with the order */
			order_items?: PrintfulV2HateoasLink | null;
			/** Link to the shipments associated with the order */
			shipments?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'orders.create': {
		data?: PrintfulV2Order | null;
	};
	'orders.createItem': {
		data?:
			| PrintfulV2CatalogItemReadonly
			| PrintfulV2WarehouseItemReadonly
			| PrintfulV2ProductTemplateItem
			| null;
		/** HATEOAS links */
		_links?: {
			/** Link to same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the next page (absent if the current page is the last one or if there is only one page) */
			next?: PrintfulV2HateoasLink | null;
			/** Link to the previous page (absent if the current page is the first one or if there is only one page) */
			previous?: PrintfulV2HateoasLink | null;
			/** Link to the first page (absent if there is only one page) */
			first?: PrintfulV2HateoasLink | null;
			/** Link to the last page (absent if there is only one page) */
			last?: PrintfulV2HateoasLink | null;
			order?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
		} | null;
	};
	'orders.deleteItem': {
		/** Printful accepted the call; it answered with no body. */
		success: true;
	};
	'orders.estimateCosts': {
		data?:
			| (PrintfulV2TaskSummary & {
					costs?: PrintfulJsonValue | null;
					retail_costs?: PrintfulJsonValue | null;
			  })
			| null;
	};
	'orders.get': {
		data?: PrintfulV2Order | null;
	};
	'orders.getEstimation': {
		data?:
			| (PrintfulV2TaskSummary & {
					status?: PrintfulJsonValue | null;
			  })
			| null;
	};
	'orders.getInvoice': {
		data?: {
			/** This property is used to describe the media type of the encoded base64 value. It is necessary to use this property when decoding the content property. */
			media_type?: string | null;
			/** The base64 encoded document containing the invoice. */
			content?: string | null;
			/** HATEOAS links */
			_links?: {
				self?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
				order?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
			} | null;
		} | null;
	};
	'orders.getItem': {
		data?:
			| (
					| PrintfulV2CatalogItemReadonly
					| PrintfulV2WarehouseItemReadonly
					| PrintfulV2ProductTemplateItem
			  )
			| null;
		/** HATEOAS links */
		_links?: {
			self?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
			order?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
			all_items?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
			shipments?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
		} | null;
	};
	'orders.list': {
		data?: Array<PrintfulV2OrderSummary> | null;
		paging?: PrintfulV2Paging | null;
		/** HATEOAS links */
		_links?: {
			/** Link to same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the next page (absent if the current page is the last one or if there is only one page) */
			next?: PrintfulV2HateoasLink | null;
			/** Link to the previous page (absent if the current page is the first one or if there is only one page) */
			previous?: PrintfulV2HateoasLink | null;
			/** Link to the first page (absent if there is only one page) */
			first?: PrintfulV2HateoasLink | null;
			/** Link to the last page (absent if there is only one page) */
			last?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'orders.listItems': {
		data?: Array<
			| PrintfulV2CatalogItemReadonly
			| PrintfulV2WarehouseItemReadonly
			| PrintfulV2ProductTemplateItem
		> | null;
		/** HATEOAS links */
		_links?: {
			/** Link to same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the next page (absent if the current page is the last one or if there is only one page) */
			next?: PrintfulV2HateoasLink | null;
			/** Link to the previous page (absent if the current page is the first one or if there is only one page) */
			previous?: PrintfulV2HateoasLink | null;
			/** Link to the first page (absent if there is only one page) */
			first?: PrintfulV2HateoasLink | null;
			/** Link to the last page (absent if there is only one page) */
			last?: PrintfulV2HateoasLink | null;
			order?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
		} | null;
	};
	'orders.listShipments': {
		data?: Array<PrintfulV2Shipment> | null;
		_links?: {
			self?: {
				href?: string | null;
			} | null;
			next?: {
				href?: string | null;
			} | null;
			previous?: {
				href?: string | null;
			} | null;
			first?: {
				href?: string | null;
			} | null;
			last?: {
				href?: string | null;
			} | null;
		} | null;
		paging?: PrintfulV2Paging | null;
	};
	'orders.update': {
		data?: PrintfulV2Order | null;
	};
	'orders.updateItem': {
		data?:
			| PrintfulV2CatalogItemReadonly
			| PrintfulV2WarehouseItemReadonly
			| PrintfulV2ProductTemplateItem
			| null;
		/** HATEOAS links */
		_links?: {
			/** Link to same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the next page (absent if the current page is the last one or if there is only one page) */
			next?: PrintfulV2HateoasLink | null;
			/** Link to the previous page (absent if the current page is the first one or if there is only one page) */
			previous?: PrintfulV2HateoasLink | null;
			/** Link to the first page (absent if there is only one page) */
			first?: PrintfulV2HateoasLink | null;
			/** Link to the last page (absent if there is only one page) */
			last?: PrintfulV2HateoasLink | null;
			order?: (PrintfulV2HateoasLink & PrintfulJsonValue) | null;
		} | null;
	};
	'productTemplates.delete': PrintfulV1Response200 & {
		result?: {
			/** Whether the deletion was successful */
			success?: boolean | null;
		} | null;
	};
	'productTemplates.get': PrintfulV1Response200 & {
		result?: PrintfulV1TemplateById | null;
	};
	'productTemplates.list': PrintfulV1Response200 & {
		result?: PrintfulV1Templates | null;
		paging?: PrintfulV1Paging | null;
	};
	'products.create': PrintfulV1Response200 & {
		result?: PrintfulV1SyncProduct | null;
	};
	'products.createSyncVariant': {
		/** Response status code `200` */
		code?: number | null;
		result?: PrintfulV1SyncVariant | null;
	};
	'products.delete': PrintfulV1Response200 & {
		result?:
			| {
					sync_product?: PrintfulV1SyncProduct | null;
					/** Array of Sync Variants available for the selected product */
					sync_variants?: Array<PrintfulV1SyncVariant> | null;
			  }
			| []
			| null;
	};
	'products.deleteSyncVariant': {
		/** Response status code `200` */
		code?: number | null;
		result?: Array<PrintfulJsonValue> | null;
	};
	'products.get': PrintfulV1Response200 & {
		result?: {
			sync_product?: PrintfulV1SyncProduct | null;
			/** Array of Sync Variants available for the selected product */
			sync_variants?: Array<PrintfulV1SyncVariant> | null;
		} | null;
	};
	'products.getSyncVariantById': {
		/** Response status code `200` */
		code?: number | null;
		result?: PrintfulV1SyncVariant | null;
	};
	'products.list': PrintfulV1Response200Paginated & {
		/** Array of SyncProduct */
		result?: Array<PrintfulV1SyncProduct> | null;
	};
	'products.update': PrintfulV1Response200 & {
		result?: PrintfulV1SyncProduct | null;
	};
	'products.updateSyncVariant': {
		/** Response status code `200` */
		code?: number | null;
		result?: PrintfulV1SyncVariant | null;
	};
	'reports.getStatistics': {
		/** Response status code `200` */
		code?: number | null;
		result?: PrintfulV1Statistics | null;
	};
	'scopes.list': {
		data?: Array<PrintfulV2OAuthScope> | null;
		/** HATEOAS links */
		_links?: {
			/** Link to the order details */
			self?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'shipping.calculateRates': {
		/** One entry per available shipping service. */
		data?: Array<{
			/** Shipping method ID. Send this value back unchanged when creating the order. */
			shipping?: string | null;
			/** A descriptive name of the shipping method that can be displayed to customers. When a delivery estimate is available, the name includes it, e.g. `Flat Rate (Estimated delivery: May 19–24) ` (the estimate covers the same dates as `min_delivery_date` and `max_delivery_date`, and the name ends with… */
			shipping_method_name?: string | null;
			/** Price, decimal string with two places */
			rate?: string | null;
			/** Currency of `rate` */
			currency?: string | null;
			/** Shortest transit time, in days. Counts transit only. <span style="color:orange">Warning! This value may not be present in response.</span> */
			min_delivery_days?: number | null;
			/** Longest transit time, in days. Counts transit only. <span style="color:orange">Warning! This value may not be present in response.</span> */
			max_delivery_days?: number | null;
			/** Earliest estimated delivery date, `YYYY-MM-DD`. A plain string with no time or timezone. The estimate includes production time as well as transit. <span style="color:orange">Warning! This value may not be present in response.</span> */
			min_delivery_date?: string | null;
			/** Latest estimated delivery date, `YYYY-MM-DD`. A plain string with no time or timezone. The estimate includes production time as well as transit. <span style="color:orange">Warning! This value may not be present in response.</span> */
			max_delivery_date?: string | null;
			/** The shipments the order is sent in. An order can be sent as more than one shipment; the rate covers all of them. */
			shipments?: Array<PrintfulV2Shipment2> | null;
		}> | null;
		extra?: Array<PrintfulJsonValue> | null;
	};
	'stores.get': {
		data?: PrintfulV2StoreSchema | null;
	};
	'stores.getReports': {
		data?: PrintfulV2StoreStatistics | null;
	};
	'stores.list': {
		data?: Array<PrintfulV2StoreSchema> | null;
		_links?: {
			self?: {
				href?: string | null;
			} | null;
			next?: {
				href?: string | null;
			} | null;
			previous?: {
				href?: string | null;
			} | null;
			first?: {
				href?: string | null;
			} | null;
			last?: {
				href?: string | null;
			} | null;
		} | null;
		paging?: PrintfulV2Paging | null;
	};
	'syncProducts.delete': PrintfulV1Response200 & {
		result?: {
			sync_product?: PrintfulV1SyncProduct | null;
			/** Array of Sync Variants available for the selected product */
			sync_variants?: Array<PrintfulV1SyncVariant> | null;
		} | null;
	};
	'syncProducts.deleteStoreSyncVariant': PrintfulV1Response200 & {
		result?: {
			sync_variant?: PrintfulV1SyncVariant | null;
			sync_product?: PrintfulV1SyncProduct | null;
		} | null;
	};
	'syncProducts.get': PrintfulV1Response200 & {
		result?: {
			sync_product?: PrintfulV1SyncProduct | null;
			/** Array of Sync Variants available for the selected product */
			sync_variants?: Array<PrintfulV1SyncVariant> | null;
		} | null;
	};
	'syncProducts.getStoreSyncVariantById': PrintfulV1Response200 & {
		result?: {
			sync_variant?: PrintfulV1SyncVariant | null;
			sync_product?: PrintfulV1SyncProduct | null;
		} | null;
	};
	'syncProducts.list': PrintfulV1Response200Paginated & {
		/** Array of SyncProduct */
		result?: Array<PrintfulV1SyncProduct> | null;
	};
	'syncProducts.updateStoreSyncVariant': PrintfulV1Response200 & {
		result?: {
			sync_variant?: PrintfulV1SyncVariant | null;
			sync_product?: PrintfulV1SyncProduct | null;
		} | null;
	};
	'tax.getTaxCountries': {
		/** Response status code `200` */
		code?: number | null;
		result?: Array<
			PrintfulV1Country & {
				states?: Array<{
					/** Whether shipping is taxable in this state */
					shipping_taxable?: boolean | null;
				}> | null;
			}
		> | null;
	};
	'warehouseProducts.get': {
		data?: {
			/** Unique identifier of the warehouse product */
			id?: number | null;
			/** Name of the warehouse product */
			name?: string | null;
			/** Current status of the warehouse product */
			status?: string | null;
			/** Currency code for the product's pricing (e.g., "USD") */
			currency?: string | null;
			/** URL of the product's image */
			image_url?: string | null;
			/** Retail price of the product (base variant) */
			retail_price?: string | null;
			/** Array of variant details for the product */
			warehouse_variants?: Array<{
				/** Unique identifier of the warehouse variant */
				id?: number | null;
				/** Name of the variant */
				name?: string | null;
				/** Stock Keeping Unit (SKU) of the warehouse variant */
				sku?: string | null;
				/** URL of the variant's image */
				image_url?: string | null;
				/** Retail price of the variant */
				retail_price?: string | null;
				/** Available quantity of the variant */
				quantity?: number | null;
				/** Stock location of the variant */
				stock_location?: Array<{
					/** Name of the warehouse facility */
					facility?: string | null;
					/** Total quantity of product variant in our stock */
					stocked?: number | null;
					/** Available quantity of product variant in our stock */
					available?: number | null;
				}> | null;
				/** Dimensions of the variant */
				dimensions?: {
					/** The system of measurement used for the dimensions. */
					measurement_system?: string | null;
					/** Width of the variant. */
					width?: number | null;
					/** Height of the variant. */
					height?: number | null;
					/** Length of the variant. (NEW) */
					length?: number | null;
					/** Weight of the variant. */
					weight?: number | null;
				} | null;
				_links?: {
					/** Link to same resource */
					self?: PrintfulV2HateoasLink | null;
				} | null;
			}> | null;
			/** Links to related resources */
			_links?: {
				/** Link to same resource */
				self?: PrintfulV2HateoasLink | null;
				/** Link to warehouse variants of the warehouse product */
				warehouse_variants?: PrintfulV2HateoasLink | null;
			} | null;
		} | null;
	};
	'warehouseProducts.list': {
		data?: Array<{
			/** Unique identifier of the warehouse product */
			id?: number | null;
			/** Name of the warehouse product */
			name?: string | null;
			/** Current status of the warehouse product */
			status?: string | null;
			/** Currency code for the product's pricing (e.g., "USD") */
			currency?: string | null;
			/** URL of the product's image */
			image_url?: string | null;
			/** Retail price of the product (base variant) */
			retail_price?: string | null;
			/** Array of variant details for the product */
			warehouse_variants?: Array<{
				/** Unique identifier of the variant */
				id?: number | null;
				/** Name of the variant */
				name?: string | null;
				/** Stock Keeping Unit (SKU) of the variant */
				sku?: string | null;
				/** URL of the variant's image */
				image_url?: string | null;
				/** Retail price of the variant */
				retail_price?: string | null;
				/** Available quantity of the variant */
				quantity?: number | null;
				/** Dimensions of the variant */
				dimensions?: {
					/** The system of measurement used for the dimensions. */
					measurement_system?: string | null;
					/** Width of the variant. */
					width?: number | null;
					/** Height of the variant. */
					height?: number | null;
					/** Length of the variant. (NEW) */
					length?: number | null;
					/** Weight of the variant. */
					weight?: number | null;
				} | null;
				_links?: {
					/** Link to same resource */
					self?: PrintfulV2HateoasLink | null;
				} | null;
			}> | null;
			/** Links to related resources */
			_links?: {
				/** Link to same resource */
				self?: PrintfulV2HateoasLink | null;
				/** Link to warehouse variants of the warehouse product */
				warehouse_variants?: PrintfulV2HateoasLink | null;
			} | null;
		}> | null;
		paging?: PrintfulV2Paging | null;
		/** HATEOAS links */
		_links?: {
			/** Link to same resource */
			self?: PrintfulV2HateoasLink | null;
			/** Link to the next page (absent if the current page is the last one or if there is only one page) */
			next?: PrintfulV2HateoasLink | null;
			/** Link to the previous page (absent if the current page is the first one or if there is only one page) */
			previous?: PrintfulV2HateoasLink | null;
			/** Link to the first page (absent if there is only one page) */
			first?: PrintfulV2HateoasLink | null;
			/** Link to the last page (absent if there is only one page) */
			last?: PrintfulV2HateoasLink | null;
		} | null;
	};
	'webhooks.configure': PrintfulV2Response200 & {
		result?: PrintfulV2WebhookCreated | null;
	};
	'webhooks.configureEvent': PrintfulV2Response200 & {
		result?: PrintfulV2EventConfigurationResponse | null;
	};
	'webhooks.disable': {
		/** Printful accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.disableEvent': {
		/** Printful accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': PrintfulV2Response200 & {
		result?: PrintfulV2WebhookInfoResponse | null;
	};
	'webhooks.getEvent': PrintfulV2Response200 & {
		result?: PrintfulV2EventConfigurationResponse | null;
	};
};
