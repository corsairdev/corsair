// Generated from Etsy's OpenAPI spec (https://www.etsy.com/openapi/generated/oas/3.0.0.json (Etsy Open API v3, read 2026-12-08, sha256 c75529452b61),
// fetched 2026-12-08); etsy-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type EtsyJsonValue =
	| null
	| boolean
	| number
	| string
	| EtsyJsonValue[]
	| { [key: string]: EtsyJsonValue | undefined };

export const ETSY_OPERATION_IDS = [
	'app.getTokenScopes',
	'app.ping',
	'buyerTaxonomy.listNodes',
	'buyerTaxonomy.listProperties',
	'economicOperators.create',
	'economicOperators.get',
	'economicOperators.list',
	'economicOperators.update',
	'holidayPreferences.list',
	'holidayPreferences.update',
	'ledgerEntries.get',
	'ledgerEntries.list',
	'listingFiles.delete',
	'listingFiles.get',
	'listingFiles.list',
	'listingFiles.upload',
	'listingImages.delete',
	'listingImages.get',
	'listingImages.list',
	'listingImages.upload',
	'listingInventory.get',
	'listingInventory.getProduct',
	'listingInventory.update',
	'listingPersonalization.delete',
	'listingPersonalization.get',
	'listingPersonalization.update',
	'listingProperties.delete',
	'listingProperties.list',
	'listingProperties.update',
	'listingTranslations.create',
	'listingTranslations.get',
	'listingTranslations.update',
	'listingVariationImages.list',
	'listingVariationImages.update',
	'listingVideos.delete',
	'listingVideos.get',
	'listingVideos.list',
	'listingVideos.upload',
	'listings.createDraft',
	'listings.delete',
	'listings.get',
	'listings.getMany',
	'listings.getManyInventory',
	'listings.getManyShipping',
	'listings.listActive',
	'listings.listActiveByShop',
	'listings.listByReceipt',
	'listings.listByReturnPolicy',
	'listings.listBySections',
	'listings.listByShop',
	'listings.listFeaturedByShop',
	'listings.update',
	'payments.list',
	'payments.listByLedgerEntries',
	'payments.listByReceipt',
	'productionPartners.list',
	'readinessStates.create',
	'readinessStates.delete',
	'readinessStates.get',
	'readinessStates.list',
	'readinessStates.update',
	'receipts.createShipment',
	'receipts.get',
	'receipts.list',
	'receipts.update',
	'returnPolicies.consolidate',
	'returnPolicies.create',
	'returnPolicies.delete',
	'returnPolicies.get',
	'returnPolicies.list',
	'returnPolicies.update',
	'reviews.listByListing',
	'reviews.listByShop',
	'sellerTaxonomy.listNodes',
	'sellerTaxonomy.listProperties',
	'shippingCarriers.list',
	'shippingProfiles.create',
	'shippingProfiles.createDestination',
	'shippingProfiles.createUpgrade',
	'shippingProfiles.delete',
	'shippingProfiles.deleteDestination',
	'shippingProfiles.deleteUpgrade',
	'shippingProfiles.get',
	'shippingProfiles.list',
	'shippingProfiles.listDestinations',
	'shippingProfiles.listUpgrades',
	'shippingProfiles.update',
	'shippingProfiles.updateDestination',
	'shippingProfiles.updateUpgrade',
	'shopSections.create',
	'shopSections.delete',
	'shopSections.get',
	'shopSections.list',
	'shopSections.update',
	'shops.get',
	'shops.getByOwner',
	'shops.search',
	'shops.update',
	'transactions.get',
	'transactions.list',
	'transactions.listByListing',
	'transactions.listByReceipt',
	'userAddresses.get',
	'userAddresses.list',
	'users.get',
	'users.getMe',
] as const;

export type EtsyOperationId = (typeof ETSY_OPERATION_IDS)[number];

/** A taxonomy node in the buyer taxonomy tree. */
export type EtsyBuyerTaxonomyNode = {
	/** The unique numeric ID of an Etsy taxonomy node, which is a metadata category for listings organized into the seller taxonomy hierarchy tree. For example, the "shoes" taxonomy node (ID: 1429, level: 1) is higher in the hierarchy than "girls' shoes" (ID: 1440, level: 2). The taxonomy nodes… */
	id?: number | null;
	/** The integer depth of this taxonomy node in the seller taxonomy tree, with roots at level 0. */
	level?: number | null;
	/** The name string for this taxonomy node. */
	name?: string | null;
	/** The numeric taxonomy ID of the parent of this node. */
	parent_id?: number | null;
	/** An array of taxonomy nodes for all the direct children of this taxonomy node in the seller taxonomy tree. */
	children?: Array<EtsyBuyerTaxonomyNode> | null;
	/** An array of `taxonomy_id`s including this node and all of its direct parents in the seller taxonomy tree up to a root node. They are listed in order from root to leaf. */
	full_path_taxonomy_ids?: Array<number> | null;
};

/** A list of product property definitions. */
export type EtsyBuyerTaxonomyNodeProperties = {
	/** The number of results. */
	count?: number | null;
	/** The list of requested resources. */
	results?: Array<EtsyBuyerTaxonomyNodeProperty> | null;
};

/** A product property definition. */
export type EtsyBuyerTaxonomyNodeProperty = {
	/** The unique numeric ID of this product property. */
	property_id?: number | null;
	/** The name string for this taxonomy node. */
	name?: string | null;
	/** The human-readable product property name string. */
	display_name?: string | null;
	/** A list of available scales. */
	scales?: Array<EtsyBuyerTaxonomyPropertyScale> | null;
	/** When true, listings assigned eligible taxonomy IDs require this property. */
	is_required?: boolean | null;
	/** When true, you can use this property in listing properties. */
	supports_attributes?: boolean | null;
	/** When true, you can use this property in listing inventory. */
	supports_variations?: boolean | null;
	/** When true, you can assign multiple property values to this property */
	is_multivalued?: boolean | null;
	/** When true, you can assign multiple property values to this property */
	max_values_allowed?: number | null;
	/** A list of supported property value strings for this property. */
	possible_values?: Array<EtsyBuyerTaxonomyPropertyValue> | null;
	/** A list of property value strings automatically and always selected for the given property. */
	selected_values?: Array<EtsyBuyerTaxonomyPropertyValue> | null;
};

/** A list of taxonomy nodes from the buyer taxonomy tree. */
export type EtsyBuyerTaxonomyNodes = {
	/** The number of results. */
	count?: number | null;
	/** The list of requested resources. */
	results?: Array<EtsyBuyerTaxonomyNode> | null;
};

/** A scale defining the assignable increments for the property values available to specific product properties. */
export type EtsyBuyerTaxonomyPropertyScale = {
	/** The unique numeric ID of a scale. */
	scale_id?: number | null;
	/** The name string for a scale. */
	display_name?: string | null;
	/** The description string for a scale. */
	description?: string | null;
};

/** A property value for a specific product property, which may also employ a specific scale. */
export type EtsyBuyerTaxonomyPropertyValue = {
	/** The numeric ID of this property value. */
	value_id?: number | null;
	/** The name string of this property value. */
	name?: string | null;
	/** The numeric scale ID of the scale to which this property value belongs. */
	scale_id?: number | null;
	/** A list of numeric property value IDs this property value is equal to (if any). */
	equal_to?: Array<number> | null;
};

export type EtsyEtsyModulesListingPersonalizationApiResourcesOpenApiListingPersonalization =
	{
		personalization_questions?: Array<EtsyEtsyModulesListingPersonalizationApiResourcesOpenApiPersonalizationQuestion> | null;
	};

export type EtsyEtsyModulesListingPersonalizationApiResourcesOpenApiPersonalizationQuestion =
	{
		question_id?: number | null;
		question_text?: string | null;
		instructions?: string | null;
		question_type?: string | null;
		required?: boolean | null;
		max_allowed_characters?: number | null;
		max_allowed_files?: number | null;
		add_on_price?: EtsyMoney | null;
		options?: Array<{
			option_id?: number | null;
			label?: string | null;
		}> | null;
	};

/** The buyer-facing price for a listing, including VAT, inclusive shipping (UK), and active promotions. */
export type EtsyListingBuyerPrice = {
	/** The pre-discount listing price with VAT applied, excluding shipping. When a promotion is active, this is the price before the discount is applied. */
	base_price?: EtsyMoney | null;
	/** The shipping cost to the buyer's country. Includes VAT where applicable. Null when shipping is free or unavailable — use is_free_shipping to distinguish. */
	shipping_cost?: EtsyMoney | null;
	/** Whether shipping is free to the buyer's country. */
	is_free_shipping?: boolean | null;
	/** The display price. For UK buyers, includes base + shipping (DMCC). For others, base price only. */
	original_price?: EtsyMoney | null;
	/** The sale price. For UK buyers, includes base + shipping. For others, base price only. Null if no active promotion. */
	discounted_price?: EtsyMoney | null;
	/** The discount amount as money (original_price - discounted_price). Null if no active promotion. */
	discount_amount?: EtsyMoney | null;
	/** The discount percentage (e.g. 20 for 20% off). Null if no active promotion or if the promotion is a fixed-amount discount. */
	discount_percentage?: number | null;
	/** Whether an active promotion applies to this listing. */
	has_discount?: boolean | null;
	/** The start timestamp of the active promotion. Null if no active promotion. */
	discount_start_epoch?: number | null;
	/** The end timestamp of the active promotion. Null if no active promotion. */
	discount_end_epoch?: number | null;
};

/** Reference urls and metadata for an image associated with a specific listing. The `url_fullxfull` parameter contains the URL for full-sized binary image file. */
export type EtsyListingImage = {
	/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
	listing_id?: number | null;
	/** The numeric ID of the primary [listing image](/documentation/reference#tag/ShopListing-Image) for this transaction. */
	listing_image_id?: number | null;
	/** The webhex string for the image's average color, in webhex notation. */
	hex_code?: string | null;
	/** The numeric red value equal to the image's average red value, from 0-255 (RGB color). */
	red?: number | null;
	/** The numeric red value equal to the image's average red value, from 0-255 (RGB color). */
	green?: number | null;
	/** The numeric red value equal to the image's average red value, from 0-255 (RGB color). */
	blue?: number | null;
	/** The numeric hue equal to the image's average hue, from 0-360 (HSV color). */
	hue?: number | null;
	/** The numeric saturation equal to the image's average saturation, from 0-100 (HSV color). */
	saturation?: number | null;
	/** The numeric brightness equal to the image's average brightness, from 0-100 (HSV color). */
	brightness?: number | null;
	/** When true, the image is in black & white. */
	is_black_and_white?: boolean | null;
	/** The listing image's creation time, in epoch seconds. */
	creation_tsz?: number | null;
	/** The listing image's creation time, in epoch seconds. */
	created_timestamp?: number | null;
	/** The positive non-zero numeric position in the images displayed in a listing, with rank 1 images appearing in the left-most position in a listing. */
	rank?: number | null;
	/** The url string for a 75x75 pixel thumbnail of the image. */
	url_75x75?: string | null;
	/** The url string for a 170x135 pixel thumbnail of the image. */
	url_170x135?: string | null;
	/** The url string for a thumbnail of the image, no more than 570 pixels wide with variable height. */
	url_570xN?: string | null;
	/** The url string for the full-size image, up to 3000 pixels in each dimension. */
	url_fullxfull?: string | null;
	/** The numeric height, measured in pixels, of the full-sized image referenced in url_fullxfull. */
	full_height?: number | null;
	/** The numeric width, measured in pixels, of the full-sized image referenced in url_fullxfull. */
	full_width?: number | null;
	/** Alt text for the listing image. Max length 500 characters. */
	alt_text?: string | null;
};

/** Represents a list of listing image resources, each of which contains the reference URLs and metadata for an image. */
export type EtsyListingImages = {
	/** The number of results. */
	count?: number | null;
	/** The list of requested resources. */
	results?: Array<EtsyListingImage> | null;
};

/** A representation of a single listing's inventory record. */
export type EtsyListingInventory = {
	/** A JSON array of products available in a listing, even if only one product. All field names in the JSON blobs are lowercase. */
	products?: Array<EtsyListingInventoryProduct> | null;
	/** An array of unique [listing property](/documentation/reference#operation/getListingInventory) ID integers for the properties that change product prices, if any. For example, if you charge specific prices for different sized products in the same listing, then this array contains the property ID… */
	price_on_property?: Array<number> | null;
	/** An array of unique [listing property](/documentation/reference#operation/getListingInventory) ID integers for the properties that change the quantity of the products, if any. For example, if you stock specific quantities of different colored products in the same listing, then this array contains… */
	quantity_on_property?: Array<number> | null;
	/** An array of unique [listing property](/documentation/reference#operation/getListingInventory) ID integers for the properties that change the product SKU, if any. For example, if you use specific skus for different colored products in the same listing, then this array contains the property ID for… */
	sku_on_property?: Array<number> | null;
	/** An array of unique [listing property](/documentation/reference#operation/getListingInventory) ID integers for the properties that change processing profile, if any. For example, if you need specific processing profiles for different colored products in the same listing, then this array contains… */
	readiness_state_on_property?: Array<number> | null;
};

/** A representation of a product for a listing. */
export type EtsyListingInventoryProduct = {
	/** The numeric ID for a specific [product](/documentation/reference#tag/ShopListing-Product) purchased from a listing. */
	product_id?: number | null;
	/** The SKU string for the product */
	sku?: string | null;
	/** When true, someone deleted this product. */
	is_deleted?: boolean | null;
	/** A list of product offering entries for this product. */
	offerings?: Array<EtsyListingInventoryProductOffering> | null;
	/** A list of property value entries for this product. Note: parenthesis characters (`(` and `)`) are not allowed. */
	property_values?: Array<EtsyListingPropertyValue> | null;
};

/** A representation of an offering for a listing. */
export type EtsyListingInventoryProductOffering = {
	/** The ID for the ProductOffering */
	offering_id?: number | null;
	/** The quantity the ProductOffering */
	quantity?: number | null;
	/** Whether or not the offering can be shown to buyers. */
	is_enabled?: boolean | null;
	/** Whether or not the offering has been deleted. */
	is_deleted?: boolean | null;
	/** Price data for this ProductOffering */
	price?: EtsyMoney | null;
	/** Processing Profile for this ProductOffering */
	readiness_state_id?: number | null;
};

/** A representation of a single listing's inventory record with associations */
export type EtsyListingInventoryWithAssociations = {
	/** A JSON array of products available in a listing, even if only one product. All field names in the JSON blobs are lowercase. */
	products?: Array<EtsyListingInventoryProduct> | null;
	/** An array of unique [listing property](/documentation/reference#operation/getListingInventory) ID integers for the properties that change product prices, if any. For example, if you charge specific prices for different sized products in the same listing, then this array contains the property ID… */
	price_on_property?: Array<number> | null;
	/** An array of unique [listing property](/documentation/reference#operation/getListingInventory) ID integers for the properties that change the quantity of the products, if any. For example, if you stock specific quantities of different colored products in the same listing, then this array contains… */
	quantity_on_property?: Array<number> | null;
	/** An array of unique [listing property](/documentation/reference#operation/getListingInventory) ID integers for the properties that change the product SKU, if any. For example, if you use specific skus for different colored products in the same listing, then this array contains the property ID for… */
	sku_on_property?: Array<number> | null;
	/** An array of unique [listing property](/documentation/reference#operation/getListingInventory) ID integers for the properties that change processing profile, if any. For example, if you need specific processing profiles for different colored products in the same listing, then this array contains… */
	readiness_state_on_property?: Array<number> | null;
	/** An enumerated string that attaches a valid association. Default value is null. */
	listing?: EtsyShopListing | null;
};

/** A representation of structured data values. */
export type EtsyListingPropertyValue = {
	/** The numeric ID of the Property. */
	property_id?: number | null;
	/** The name of the Property. */
	property_name?: string | null;
	/** The numeric ID of the scale (if any). */
	scale_id?: number | null;
	/** The label used to describe the chosen scale (if any). */
	scale_name?: string | null;
	/** The numeric IDs of the Property values */
	value_ids?: Array<number> | null;
	/** The Property values */
	values?: Array<string> | null;
};

/** Represents several ListingPropertyValues. */
export type EtsyListingPropertyValues = {
	count?: number | null;
	results?: Array<EtsyListingPropertyValue> | null;
};

/** A listing review record left by a User. */
export type EtsyListingReview = {
	/** The shop's numeric ID. */
	shop_id?: number | null;
	/** The ID of the ShopListing that the TransactionReview belongs to. */
	listing_id?: number | null;
	/** Rating value on scale from 1 to 5 */
	rating?: number | null;
	/** A message left by the author, explaining the feedback, if provided. */
	review?: string | null;
	/** The language of the TransactionReview */
	language?: string | null;
	/** The url to a photo provided with the feedback, dimensions fullxfull. Note: This field may be absent, depending on the buyer's privacy settings. */
	image_url_fullxfull?: string | null;
	/** The date and time the TransactionReview was created in epoch seconds. */
	create_timestamp?: number | null;
	/** The date and time the TransactionReview was created in epoch seconds. */
	created_timestamp?: number | null;
	/** The date and time the TransactionReview was updated in epoch seconds. */
	update_timestamp?: number | null;
	/** The date and time the TransactionReview was updated in epoch seconds. */
	updated_timestamp?: number | null;
};

/** A set of listing review records left by Users. */
export type EtsyListingReviews = {
	/** The number of TransactionReview resources found. */
	count?: number | null;
	/** The TransactionReview resources found. */
	results?: Array<EtsyListingReview> | null;
};

/** Represents the translation data for a Listing. */
export type EtsyListingTranslation = {
	/** The numeric ID for the Listing. */
	listing_id?: number | null;
	/** The IETF language tag (e.g. 'fr') for the language of this translation. */
	language?: string | null;
	/** The title of the Listing of this Translation. */
	title?: string | null;
	/** The description of the Listing of this Translation. */
	description?: string | null;
	/** The tags of the Listing of this Translation. */
	tags?: Array<string> | null;
};

/** Container for all current supported translations of a listing. Note that Etsy periodically adds/removes languages, so this list may change in the future. */
export type EtsyListingTranslations = {
	de?: EtsyListingTranslation | null;
	'en-GB'?: EtsyListingTranslation | null;
	'en-IN'?: EtsyListingTranslation | null;
	'en-US'?: EtsyListingTranslation | null;
	es?: EtsyListingTranslation | null;
	fr?: EtsyListingTranslation | null;
	it?: EtsyListingTranslation | null;
	ja?: EtsyListingTranslation | null;
	nl?: EtsyListingTranslation | null;
	pl?: EtsyListingTranslation | null;
	pt?: EtsyListingTranslation | null;
	ru?: EtsyListingTranslation | null;
	sv?: EtsyListingTranslation | null;
};

/** A representation of the associations of variations and images on a listing. */
export type EtsyListingVariationImage = {
	/** The numeric ID of the Property. */
	property_id?: number | null;
	/** The numeric ID of the Value. */
	value_id?: number | null;
	/** The string value of the property. */
	value?: string | null;
	/** The numeric ID of the Image. */
	image_id?: number | null;
};

/** Represents several ListingVariationImages. */
export type EtsyListingVariationImages = {
	count?: number | null;
	results?: Array<EtsyListingVariationImage> | null;
};

/** Reference urls and metadata for a video associated with a specific listing. */
export type EtsyListingVideo = {
	/** The unique ID of a video associated with a listing. */
	video_id?: number | null;
	/** The video height dimension in pixels. */
	height?: number | null;
	/** The video width dimension in pixels. */
	width?: number | null;
	/** The url of the video thumbnail. */
	thumbnail_url?: string | null;
	/** The url of the video file. */
	video_url?: string | null;
	/** The current state of a given video. Value is one of `active`, `inactive`, `deleted` or `flagged`. */
	video_state?: string | null;
};

/** Represents a list of listing video resources, each of which contains the reference URLs for the videos. */
export type EtsyListingVideos = {
	/** The number of results. */
	count?: number | null;
	/** The list of requested resources. */
	results?: Array<EtsyListingVideo> | null;
};

/** A representation of an amount of money. */
export type EtsyMoney = {
	/** The amount of represented by this data. */
	amount?: number | null;
	/** The divisor to render the amount. */
	divisor?: number | null;
	/** The ISO currency code for this data. */
	currency_code?: string | null;
};

/** Represents a payment made with Etsy Payments. All monetary amounts are in USD pennies unless otherwise specified. */
export type EtsyPayment = {
	/** A unique numeric ID for a payment to a specific Etsy [shop](/documentation/reference#tag/Shop). */
	payment_id?: number | null;
	/** The numeric ID for the [user](/documentation/reference#tag/User) who paid the purchase. */
	buyer_user_id?: number | null;
	/** The unique positive non-zero numeric ID for an Etsy Shop. */
	shop_id?: number | null;
	/** The numeric ID for the [receipt](/documentation/reference#tag/Shop-Receipt) associated to this transaction. */
	receipt_id?: number | null;
	/** An integer equal to gross amount of the order, in pennies, including shipping and taxes. */
	amount_gross?: EtsyMoney | null;
	/** An integer equal to the original card processing fee of the order in pennies. */
	amount_fees?: EtsyMoney | null;
	/** An integer equal to the payment value, in pennies, less fees (`amount_gross` - `amount_fees`). */
	amount_net?: EtsyMoney | null;
	/** The total gross value of the payment posted once the purchase ships. This is equal to the `amount_gross` UNLESS the seller issues a refund prior to shipping. We consider "shipping" to be the event which "posts" to the ledger. Therefore, if the seller refunds first, we reduce the `amount_gross`… */
	posted_gross?: EtsyMoney | null;
	/** The total value of the fees posted once the purchase ships. Etsy refunds a proportional amount of the fees when a seller refunds a buyer. When the seller issues a refund prior to shipping, the posted amount is less than the original. */
	posted_fees?: EtsyMoney | null;
	/** The total value of the payment at the time of posting, less fees. (`posted_gross` - `posted_fees`) */
	posted_net?: EtsyMoney | null;
	/** The gross payment amount after the seller refunds a payment, partially or fully. */
	adjusted_gross?: EtsyMoney | null;
	/** The new fee amount after a seller refunds a payment, partially or fully. */
	adjusted_fees?: EtsyMoney | null;
	/** The total value of the payment after refunds, less fees (`adjusted_gross` - `adjusted_fees`). */
	adjusted_net?: EtsyMoney | null;
	/** The ISO (alphabetic) code string for the payment's currency. */
	currency?: string | null;
	/** The ISO (alphabetic) code for the shop's currency. The shop displays all prices in this currency by default. */
	shop_currency?: string | null;
	/** The currency string of the buyer. */
	buyer_currency?: string | null;
	/** The numeric ID of the user to which the seller ships the order. */
	shipping_user_id?: number | null;
	/** The numeric id identifying the shipping address. */
	shipping_address_id?: number | null;
	/** The numeric ID identifying the billing address of the buyer. */
	billing_address_id?: number | null;
	/** A string indicating the current status of the payment, most commonly "settled" or "authed". */
	status?: string | null;
	/** The transaction's shipping date and time, in epoch seconds. */
	shipped_timestamp?: number | null;
	/** The transaction's creation date and time, in epoch seconds. */
	create_timestamp?: number | null;
	/** The transaction's creation date and time, in epoch seconds. */
	created_timestamp?: number | null;
	/** The date and time of the last change to the payment adjustment in epoch seconds. */
	update_timestamp?: number | null;
	/** The date and time of the last change to the payment adjustment in epoch seconds. */
	updated_timestamp?: number | null;
	/** List of refund objects on an Etsy Payments transaction. All monetary amounts are in USD pennies unless otherwise specified. */
	payment_adjustments?: Array<EtsyPaymentAdjustment> | null;
};

/** A set of PaymentAccountLedgerEntry resources */
export type EtsyPaymentAccountLedgerEntries = {
	/** The number of PaymentAccountLedgerEntry resources found. */
	count?: number | null;
	/** The PaymentAccountLedgerEntry resources found. */
	results?: Array<EtsyPaymentAccountLedgerEntry> | null;
};

/** Represents an entry in a shop's ledger. */
export type EtsyPaymentAccountLedgerEntry = {
	/** The ledger entry's numeric ID. */
	entry_id?: number | null;
	/** The ledger's numeric ID. */
	ledger_id?: number | null;
	/** The sequence allows ledger entries to be sorted chronologically. The higher the sequence, the more recent the entry. */
	sequence_number?: number | null;
	/** The amount of money credited to the ledger. */
	amount?: number | null;
	/** The currency of the entry on the ledger. */
	currency?: string | null;
	/** Details what kind of ledger entry this is: a payment, refund, reversal of a failed refund, disbursement, returned disbursement, recoupment, miscellaneous credit, miscellaneous debit, or bill payment. */
	description?: string | null;
	/** The amount of money in the shop's ledger the moment after this entry was applied. */
	balance?: number | null;
	/** The date and time the ledger entry was created in Epoch seconds. */
	create_date?: number | null;
	/** The date and time the ledger entry was created in Epoch seconds. */
	created_timestamp?: number | null;
	/** The original reference type for the ledger entry. */
	ledger_type?: string | null;
	/** The object type the ledger entry refers to. */
	reference_type?: string | null;
	/** The object id the ledger entry refers to. */
	reference_id?: string | null;
	/** The parent ledger entry ID used to match related entries (e.g., vat_seller_services to originating seller fees). */
	parent_entry_id?: number | null;
	/** List of refund objects on an Etsy Payments transaction. All monetary amounts are in USD pennies unless otherwise specified. */
	payment_adjustments?: Array<EtsyPaymentAdjustment> | null;
};

/** Represents a refund, which applies to a prior Etsy payment. All monetary amounts are in USD pennies unless otherwise specified. */
export type EtsyPaymentAdjustment = {
	/** The numeric ID for a payment adjustment. */
	payment_adjustment_id?: number | null;
	/** A unique numeric ID for a payment to a specific Etsy [shop](/documentation/reference#tag/Shop). */
	payment_id?: number | null;
	/** The status string of the payment adjustment. */
	status?: string | null;
	/** When true, the payment adjustment was or is likely to complete successfully. */
	is_success?: boolean | null;
	/** The numeric ID for the [user](/documentation/reference#tag/User) (seller) fulfilling the purchase. */
	user_id?: number | null;
	/** A human-readable string describing the reason for the refund. */
	reason_code?: string | null;
	/** The total numeric amount of the refund in the payment currency. */
	total_adjustment_amount?: number | null;
	/** The numeric amount of the refund in the shop currency. */
	shop_total_adjustment_amount?: number | null;
	/** The numeric amount of the refund in the buyer currency. */
	buyer_total_adjustment_amount?: number | null;
	/** The numeric amount of card processing fees associated with a payment adjustment. */
	total_fee_adjustment_amount?: number | null;
	/** The transaction's creation date and time, in epoch seconds. */
	create_timestamp?: number | null;
	/** The transaction's creation date and time, in epoch seconds. */
	created_timestamp?: number | null;
	/** The date and time of the last change to the payment adjustment in epoch seconds. */
	update_timestamp?: number | null;
	/** The date and time of the last change to the payment adjustment in epoch seconds. */
	updated_timestamp?: number | null;
	/** List of payment adjustment line items. */
	payment_adjustment_items?: Array<EtsyPaymentAdjustmentItem> | null;
};

/** A payment adjustment line item for a payment adjustment. */
export type EtsyPaymentAdjustmentItem = {
	/** The numeric ID for a payment adjustment. */
	payment_adjustment_id?: number | null;
	/** Unique ID for the adjustment line item. */
	payment_adjustment_item_id?: number | null;
	/** String indicating the type of adjustment for this line item. */
	adjustment_type?: string | null;
	/** Integer value for the amount of the adjustment in original currency. */
	amount?: number | null;
	/** Integer value for the amount of the adjustment in currency for the shop. */
	shop_amount?: number | null;
	/** The unique numeric ID for a transaction. */
	transaction_id?: number | null;
	/** Unique ID for the bill payment adjustment. */
	bill_payment_id?: number | null;
	/** The transaction's creation date and time, in epoch seconds. */
	created_timestamp?: number | null;
	/** The update date and time the payment adjustment in epoch seconds. */
	updated_timestamp?: number | null;
};

/** Represents several payments made with Etsy Payments. All monetary amounts are in USD pennies unless otherwise specified. */
export type EtsyPayments = {
	/** The number of payments in the response. */
	count?: number | null;
	/** A list of payments. */
	results?: Array<EtsyPayment> | null;
};

/** A confirmation that the current application has access to the Open API */
export type EtsyPong = {
	/** The authenticated application's ID */
	application_id?: number | null;
};

/** A list of scopes allowed for the token. */
export type EtsyScopes = Record<string, EtsyJsonValue>;

/** Represents a single user of the site */
export type EtsySelf = {
	/** The numeric ID of a user. This number is also a valid shop ID for the user's shop. */
	user_id?: number | null;
	/** The unique positive non-zero numeric ID for an Etsy Shop. */
	shop_id?: number | null;
};

/** A taxonomy node in the seller taxonomy tree. */
export type EtsySellerTaxonomyNode = {
	/** The unique numeric ID of an Etsy taxonomy node, which is a metadata category for listings organized into the seller taxonomy hierarchy tree. For example, the "shoes" taxonomy node (ID: 1429, level: 1) is higher in the hierarchy than "girls' shoes" (ID: 1440, level: 2). The taxonomy nodes… */
	id?: number | null;
	/** The integer depth of this taxonomy node in the seller taxonomy tree, with roots at level 0. */
	level?: number | null;
	/** The name string for this taxonomy node. */
	name?: string | null;
	/** The numeric taxonomy ID of the parent of this node. */
	parent_id?: number | null;
	/** An array of taxonomy nodes for all the direct children of this taxonomy node in the seller taxonomy tree. */
	children?: Array<EtsySellerTaxonomyNode> | null;
	/** An array of `taxonomy_id`s including this node and all of its direct parents in the seller taxonomy tree up to a root node. They are listed in order from root to leaf. */
	full_path_taxonomy_ids?: Array<number> | null;
};

/** A list of taxonomy nodes from the seller taxonomy tree. */
export type EtsySellerTaxonomyNodes = {
	/** The number of results. */
	count?: number | null;
	/** The list of requested resources. */
	results?: Array<EtsySellerTaxonomyNode> | null;
};

/** A supported shipping carrier, which is used to calculate an Estimated Delivery Date. */
export type EtsyShippingCarrier = {
	/** The numeric ID of this shipping carrier. */
	shipping_carrier_id?: number | null;
	/** The name of this shipping carrier. */
	name?: string | null;
	/** Set of domestic mail classes of this shipping carrier. */
	domestic_classes?: Array<EtsyShippingCarrierMailClass> | null;
	/** Set of international mail classes of this shipping carrier. */
	international_classes?: Array<EtsyShippingCarrierMailClass> | null;
};

/** A shipping carrier's mail class, which is used to calculate an Estimated Delivery Date. */
export type EtsyShippingCarrierMailClass = {
	/** The unique identifier of this mail class. */
	mail_class_key?: string | null;
	/** The name of this mail class. */
	name?: string | null;
};

/** Represents several ShippingCarriers. */
export type EtsyShippingCarriers = {
	count?: number | null;
	results?: Array<EtsyShippingCarrier> | null;
};

/** A shop created by an Etsy user. */
export type EtsyShop = {
	/** The unique positive non-zero numeric ID for an Etsy Shop. */
	shop_id?: number | null;
	/** The numeric user ID of the [user](/documentation/reference#tag/User) who owns this shop. */
	user_id?: number | null;
	/** The shop's name string. */
	shop_name?: string | null;
	/** The date and time this shop was created, in epoch seconds. */
	create_date?: number | null;
	/** The date and time this shop was created, in epoch seconds. */
	created_timestamp?: number | null;
	/** A brief heading string for the shop's main page. */
	title?: string | null;
	/** An announcement string to buyers that displays on the shop's homepage. */
	announcement?: string | null;
	/** The ISO (alphabetic) code for the shop's currency. The shop displays all prices in this currency by default. */
	currency_code?: string | null;
	/** When true, this shop is not accepting purchases. */
	is_vacation?: boolean | null;
	/** The shop's message string displayed when `is_vacation` is true. */
	vacation_message?: string | null;
	/** A message string sent to users who complete a purchase from this shop. */
	sale_message?: string | null;
	/** A message string sent to users who purchase a digital item from this shop. Only returned to the shop owner; it is null for any other caller. */
	digital_sale_message?: string | null;
	/** The date and time of the last update to the shop, in epoch seconds. */
	update_date?: number | null;
	/** The date and time of the last update to the shop, in epoch seconds. */
	updated_timestamp?: number | null;
	/** The number of active listings in the shop. */
	listing_active_count?: number | null;
	/** The number of digital listings in the shop. */
	digital_listing_count?: number | null;
	/** The shop owner's login name string. */
	login_name?: string | null;
	/** When true, the shop accepts customization requests. */
	accepts_custom_requests?: boolean | null;
	/** The shop's policy welcome string (may be blank). */
	policy_welcome?: string | null;
	/** The shop's payment policy string (may be blank). */
	policy_payment?: string | null;
	/** The shop's shipping policy string (may be blank). */
	policy_shipping?: string | null;
	/** The shop's refund policy string (may be blank). */
	policy_refunds?: string | null;
	/** The shop's additional policies string (may be blank). */
	policy_additional?: string | null;
	/** The shop's seller information string (may be blank). */
	policy_seller_info?: string | null;
	/** The date and time of the last update to the shop's policies, in epoch seconds. */
	policy_update_date?: number | null;
	/** When true, EU receipts display private info. */
	policy_has_private_receipt_info?: boolean | null;
	/** When true, the shop displays additional unstructured policy fields. */
	has_unstructured_policies?: boolean | null;
	/** The shop's privacy policy string (may be blank). */
	policy_privacy?: string | null;
	/** The shop's automatic reply string displayed in new conversations when `is_vacation` is true. */
	vacation_autoreply?: string | null;
	/** The URL string for this shop. */
	url?: string | null;
	/** The URL string for this shop's banner image. */
	image_url_760x100?: string | null;
	/** The number of users who marked this shop a favorite. */
	num_favorers?: number | null;
	/** A list of language strings for the shop's enrolled languages where the default shop language is the first element in the array. */
	languages?: Array<string> | null;
	/** The URL string for this shop's icon image. */
	icon_url_fullxfull?: string | null;
	/** When true, the shop accepted using structured policies. */
	is_using_structured_policies?: boolean | null;
	/** When true, the shop accepted OR declined after viewing structured policies onboarding. */
	has_onboarded_structured_policies?: boolean | null;
	/** When true, this shop's policies include a link to an EU online dispute form. */
	include_dispute_form_link?: boolean | null;
	/** (**DEPRECATED: Replaced by _is_etsy_payments_onboarded_.) When true, the shop has onboarded onto Etsy Payments. */
	is_direct_checkout_onboarded?: boolean | null;
	/** When true, the shop has onboarded onto Etsy Payments. */
	is_etsy_payments_onboarded?: boolean | null;
	/** When true, the shop is eligible for calculated shipping profiles. (Only available in the US and Canada) */
	is_calculated_eligible?: boolean | null;
	/** When true, the shop opted in to buyer promise. */
	is_opted_in_to_buyer_promise?: boolean | null;
	/** When true, the shop is based in the US. */
	is_shop_us_based?: boolean | null;
	/** The total number of sales ([transactions](/documentation/reference#tag/Shop-Receipt-Transactions)) for this shop. */
	transaction_sold_count?: number | null;
	/** The country ISO the shop is shipping from. */
	shipping_from_country_iso?: string | null;
	/** The country ISO where the shop is located. */
	shop_location_country_iso?: string | null;
	/** When true, the shop is an EU trader that is opted in to selling physical listings into the European Economic Area (EEA) and Northern Ireland, and these shops' physical listings can be subject to EU regulations. Only returned to the shop owner; it is null for any other caller, or if the status… */
	is_eea_trader_for_physical_listings?: boolean | null;
	/** When true, the shop is an EU trader that is opted in to selling digital listings into the European Economic Area (EEA) and Northern Ireland, and these shops' digital listings can be subject to EU regulations. Only returned to the shop owner; it is null for any other caller, or if the status… */
	is_eea_trader_for_digital_listings?: boolean | null;
	/** Number of reviews of shop listings in the past year. */
	review_count?: number | null;
	/** Average rating based on reviews of shop listings in the past year. */
	review_average?: number | null;
};

/** Represents an economic operator (manufacturer or EU responsible person) associated with a shop, used for GPSR compliance on listings. */
export type EtsyShopEconomicOperator = {
	/** The unique numeric ID of an economic operator (a manufacturer or EU responsible person record) belonging to a shop, used for GPSR compliance. */
	economic_operator_id?: number | null;
	/** The unique positive non-zero numeric ID for an Etsy Shop. */
	shop_id?: number | null;
	/** The legal or trading name of the business or individual acting as economic operator, as it should be shown to buyers and market surveillance authorities. Required, cannot be blank. Maximum 50 characters. */
	operator_name?: string | null;
	/** The contact email address of the economic operator, where buyers and authorities can reach it about product safety. Required and must be a valid email address. Maximum 255 characters. */
	email?: string | null;
	/** The brand or trademark the economic operator trades under, when it differs from `operator_name`. Optional. Maximum 255 characters. Send `null` on update to clear it. Returned as `null` when not set. */
	trademark_name?: string | null;
	/** The first line of the economic operator's postal address (street and number). Required, cannot be blank. Maximum 50 characters (95 in a few countries, such as India, Brazil, and Japan). */
	first_line?: string | null;
	/** The second line of the economic operator's postal address (apartment, suite, building). Optional. Maximum 50 characters (95 in a few countries, such as India, Brazil, and Japan). Send `null` on update to clear it. Returned as `null` when not set. */
	second_line?: string | null;
	/** The city or town of the economic operator's postal address. Required, cannot be blank. Maximum 50 characters (95 in a few countries, such as India, Brazil, and Japan). */
	city?: string | null;
	/** The state, province, or region of the economic operator's postal address. Required if the `country_iso` requires a state; optional otherwise. Maximum 50 characters (95 in a few countries, such as India, Brazil, and Japan). See the [list of… */
	state?: string | null;
	/** The postal code of the economic operator's postal address. Required, cannot be blank. */
	zip?: string | null;
	/** The ISO 3166-1 alpha-2 code of the country of the economic operator's postal address, for example `DE` or `FR`. Not case-sensitive on input; always returned in upper case. Required. */
	country_iso?: string | null;
	/** The contact phone number of the economic operator. Required, cannot be blank. May contain digits, spaces, and the characters ( ) . - + #. Phone number must be valid. */
	phone?: string | null;
	/** The ISO 3166-1 alpha-2 country code that `phone` belongs to, for example `DE`. Optional. Not case-sensitive on input; always returned in upper case. */
	phone_country_iso?: string | null;
	/** The Unix timestamp of when the economic operator was created. */
	create_date?: number | null;
	/** The Unix timestamp of when the economic operator was last updated. */
	update_date?: number | null;
};

/** Represents several economic operators associated with a shop. */
export type EtsyShopEconomicOperators = {
	count?: number | null;
	results?: Array<EtsyShopEconomicOperator> | null;
};

/** Represents a shop's holiday preference */
export type EtsyShopHolidayPreference = {
	/** The unique positive non-zero numeric ID for an Etsy Shop. */
	shop_id?: number | null;
	/** The unique id that maps to the holiday a country observes. See the [Fulfillment Tutorial docs](https://developer.etsy.com/documentation/tutorials/fulfillment/#country-holidays) for more info */
	holiday_id?: number | null;
	/** The country ISO where the shop is located. */
	country_iso?: string | null;
	/** A boolean value for whether the shop will process orders on a particular holiday. */
	is_working?: boolean | null;
	/** The name of the holiday that a country observes. */
	holiday_name?: string | null;
};

/** A listing from a shop, which contains a product quantity, title, description, price, etc. */
export type EtsyShopListing = {
	/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
	listing_id?: number | null;
	/** The numeric ID for the [user](/documentation/reference#tag/User) posting the listing. */
	user_id?: number | null;
	/** The unique positive non-zero numeric ID for an Etsy Shop. */
	shop_id?: number | null;
	/** The listing's title string. When creating or updating a listing, valid title strings contain only letters, numbers, punctuation marks, mathematical symbols, whitespace characters, ™, ©, and ®. (regex: /[^\p{L}\p{Nd}\p{P}\p{Sm}\p{Zs}™©®]/u) You can only use the %, :, & and + characters once each. */
	title?: string | null;
	/** A description string of the product for sale in the listing. */
	description?: string | null;
	/** When _updating_ a listing, this value can be either `active` or `inactive`. Note: Setting a `draft` listing to `active` will also publish the listing on etsy.com and requires that the listing have an image set. Setting a `sold_out` listing to active will update the quantity to 1 and renew the… */
	state?: string | null;
	/** The listing's creation time, in epoch seconds. */
	creation_timestamp?: number | null;
	/** The listing's creation time, in epoch seconds. */
	created_timestamp?: number | null;
	/** The listing's expiration time, in epoch seconds. */
	ending_timestamp?: number | null;
	/** The listing's creation time, in epoch seconds. */
	original_creation_timestamp?: number | null;
	/** The time of the last update to the listing, in epoch seconds. */
	last_modified_timestamp?: number | null;
	/** The time of the last update to the listing, in epoch seconds. */
	updated_timestamp?: number | null;
	/** The date and time of the last state change of this listing. */
	state_timestamp?: number | null;
	/** The positive non-zero number of products available for purchase in the listing. Note: The listing quantity is the sum of available offering quantities. You can request the quantities for individual offerings from the ListingInventory resource using the… */
	quantity?: number | null;
	/** The numeric ID of a section in a specific Etsy shop. */
	shop_section_id?: number | null;
	/** The positive non-zero numeric position in the featured listings of the shop, with rank 1 listings appearing in the left-most position in featured listing on a shop's home page. */
	featured_rank?: number | null;
	/** The full URL to the listing's page on Etsy. */
	url?: string | null;
	/** The number of users who marked this Listing a favorite. */
	num_favorers?: number | null;
	/** When true, applicable [shop](/documentation/reference#tag/Shop) tax rates do not apply to this listing at checkout. */
	non_taxable?: boolean | null;
	/** When true, applicable [shop](/documentation/reference#tag/Shop) tax rates apply to this listing at checkout. */
	is_taxable?: boolean | null;
	/** When true, a buyer may contact the seller for a customized order. The default value is true when a shop accepts custom orders. Does not apply to shops that do not accept custom orders. */
	is_customizable?: boolean | null;
	/** When true, this listing is personalizable. The default value is false. */
	is_personalizable?: boolean | null;
	/** An enumerated type string that indicates whether the listing is physical or a digital download. */
	listing_type?: string | null;
	/** A comma-separated list of tag strings for the listing. When creating or updating a listing, valid tag strings contain only letters, numbers, whitespace characters, -, ', ™, ©, and ®. (regex: /[^\p{L}\p{Nd}\p{Zs}\-'™©®]/u) Default value is null. */
	tags?: Array<string> | null;
	/** A list of material strings for materials used in the product. Valid materials strings contain only letters, numbers, and whitespace characters. (regex: /[^\p{L}\p{Nd}\p{Zs}]/u) Default value is null. */
	materials?: Array<string> | null;
	/** The numeric ID of the [shipping profile](/documentation/reference#operation/getShopShippingProfile) associated with the listing. Required when listing type is `physical`. */
	shipping_profile_id?: number | null;
	/** The numeric ID of the [Return Policy](/documentation/reference#operation/getShopReturnPolicies). */
	return_policy_id?: number | null;
	/** The minimum number of days required to process this listing. Default value is null. */
	processing_min?: number | null;
	/** The maximum number of days required to process this listing. Default value is null. */
	processing_max?: number | null;
	/** An enumerated string indicating who made the product. Helps buyers locate the listing under the Handmade heading. Requires 'is_supply' and 'when_made'. */
	who_made?: string | null;
	/** An enumerated string for the era in which the maker made the product in this listing. Helps buyers locate the listing under the Vintage heading. Requires 'is_supply' and 'who_made'. */
	when_made?: string | null;
	/** When true, tags the listing as a supply product, else indicates that it's a finished product. Helps buyers locate the listing under the Supplies heading. Requires 'who_made' and 'when_made'. */
	is_supply?: boolean | null;
	/** The numeric weight of the product measured in units set in 'item_weight_unit'. Default value is null. If set, the value must be greater than 0. */
	item_weight?: number | null;
	/** A string defining the units used to measure the weight of the product. Default value is null. */
	item_weight_unit?: string | null;
	/** The numeric length of the product measured in units set in 'item_dimensions_unit'. Default value is null. If set, the value must be greater than 0. */
	item_length?: number | null;
	/** The numeric width of the product measured in units set in 'item_dimensions_unit'. Default value is null. If set, the value must be greater than 0. */
	item_width?: number | null;
	/** The numeric length of the product measured in units set in 'item_dimensions_unit'. Default value is null. If set, the value must be greater than 0. */
	item_height?: number | null;
	/** A string defining the units used to measure the dimensions of the product. Default value is null. */
	item_dimensions_unit?: string | null;
	/** When true, this is a private listing intended for a specific buyer and hidden from shop view. */
	is_private?: boolean | null;
	/** An array of style strings for this listing, each of which is free-form text string such as "Formal", or "Steampunk". When creating or updating a listing, the listing may have up to two styles. Valid style strings contain only letters, numbers, and whitespace characters. (regex:… */
	style?: Array<string> | null;
	/** A string describing the files attached to a digital listing. */
	file_data?: string | null;
	/** When true, the listing has variations. */
	has_variations?: boolean | null;
	/** When true, renews a listing for four months upon expiration. */
	should_auto_renew?: boolean | null;
	/** The IETF language tag for the default language of the listing. Ex: `de`, `en`, `es`, `fr`, `it`, `ja`, `nl`, `pl`, `pt`, `ru`. */
	language?: string | null;
	/** The positive non-zero price of the product. (Sold product listings are private) Note: The price is the minimum possible price. The [`getListingInventory`](/documentation/reference/#operation/getListingInventory) method requests exact prices for available offerings. */
	price?: EtsyMoney | null;
	/** The listing price converted to the currency requested via the currency parameter. Only present when the currency parameter is provided. Null if the conversion rate is unavailable. */
	converted_price?: EtsyMoney | null;
	/** The numerical taxonomy ID of the listing. See [SellerTaxonomy](/documentation/reference#tag/SellerTaxonomy) and [BuyerTaxonomy](/documentation/reference#tag/BuyerTaxonomy) for more information. */
	taxonomy_id?: number | null;
	/** The numeric ID of the [processing profile](/documentation/reference#operation/getShopReadinessStateDefinition) associated with the listing. Returned only when the listing is `active` and of type `physical`, and the endpoint is either shop-scoped (path contains `shop_id`) or a single-listing… */
	readiness_state_id?: number | null;
	/** A title string suggested by Etsy. Only available for a user's own listings, when allow_suggested_title param is present, and when a shop's language setting is English. Not all listings will have suggestions. */
	suggested_title?: string | null;
	/** Brand or trademark name for the EU commercial guarantee label. */
	ecgt_garan_brand?: string | null;
	/** Duration of the commercial guarantee in whole years (3–99). */
	ecgt_garan_years?: number | null;
	/** Product model or reference number for the EU commercial guarantee label. */
	ecgt_garan_model?: string | null;
	/** Free-text details of the commercial guarantee. */
	ecgt_garan_guarantee_details?: string | null;
	/** Free-text details of any additional commercial guarantee or warranty. */
	ecgt_other_commercial_guarantee_details?: string | null;
	/** After-sales service, repairability, or eco-friendly delivery information. */
	ecgt_after_sales_service_info?: string | null;
	/** For digital or software listings: software update availability and duration. */
	ecgt_software_update_details?: string | null;
	/** True when all four commercial guarantee fields are filled. Read-only; derived server-side. */
	ecgt_commercial_guarantee_enabled?: boolean | null;
	/** Who the manufacturer of this product is, for GPSR (EU General Product Safety Regulation) purposes. Either `seller` (your shop is the manufacturer) or `economic_operator` (a manufacturer record from the [Shop Economic Operators](/documentation/reference#tag/Shop-Economic-Operators) endpoints,… */
	gpsr_manufacturer_type?: string | null;
	/** The `economic_operator_id` of the manufacturer, from the [Shop Economic Operators](/documentation/reference#tag/Shop-Economic-Operators) endpoints. Required when `gpsr_manufacturer_type` is `economic_operator`, and rejected when the type is anything else. The operator must belong to this shop… */
	gpsr_manufacturer_id?: number | null;
	/** Who the EU responsible person for this product is, for GPSR purposes. Either `seller` (your shop; only valid when the shop's legal address, or the address on file, is in the European Union) or `economic_operator` (a record from the [Shop Economic… */
	gpsr_responsible_person_type?: string | null;
	/** The `economic_operator_id` of the EU responsible person, from the [Shop Economic Operators](/documentation/reference#tag/Shop-Economic-Operators) endpoints. Required when `gpsr_responsible_person_type` is `economic_operator`, and rejected when the type is anything else. The operator must belong… */
	gpsr_responsible_person_id?: number | null;
	/** An optional serial number, batch number, or lot identifier that lets the product be traced for GPSR purposes. Maximum 255 characters. Send `null` to clear. */
	gpsr_serial_number?: string | null;
	/** Optional free-text safety warnings and safety information for the product regarding GPSR purposes, shown to buyers as product safety information on the listing page (for example age restrictions, choking hazards, or care and handling instructions). Maximum 102,400 characters. Send `null` to clear. */
	gpsr_safety_warnings?: string | null;
};

/** A file associated with a digital listing. */
export type EtsyShopListingFile = {
	/** The unique numeric ID of a file associated with a digital listing. */
	listing_file_id?: number | null;
	/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
	listing_id?: number | null;
	/** The numeric index of the display order position of this file in the listing, starting at 1. */
	rank?: number | null;
	/** The file name string for a file associated with a digital listing. */
	filename?: string | null;
	/** A human-readable format size string for the size of a file. */
	filesize?: string | null;
	/** A number indicating the size of a file, measured in bytes. */
	size_bytes?: number | null;
	/** A type string indicating a file's MIME type. */
	filetype?: string | null;
	/** The unique numeric ID of a file associated with a digital listing. */
	create_timestamp?: number | null;
	/** The unique numeric ID of a file associated with a digital listing. */
	created_timestamp?: number | null;
};

/** Represents several ShopListingFiles. */
export type EtsyShopListingFiles = {
	/** The number of ShopListingFiles being returned.. */
	count?: number | null;
	/** An array of ShopListingFile resources. */
	results?: Array<EtsyShopListingFile> | null;
};

/** A listing from a shop, which contains a product quantity, title, description, price, etc. and additional fields which represent associations. */
export type EtsyShopListingWithAssociations = {
	/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
	listing_id?: number | null;
	/** The numeric ID for the [user](/documentation/reference#tag/User) posting the listing. */
	user_id?: number | null;
	/** The unique positive non-zero numeric ID for an Etsy Shop. */
	shop_id?: number | null;
	/** The listing's title string. When creating or updating a listing, valid title strings contain only letters, numbers, punctuation marks, mathematical symbols, whitespace characters, ™, ©, and ®. (regex: /[^\p{L}\p{Nd}\p{P}\p{Sm}\p{Zs}™©®]/u) You can only use the %, :, & and + characters once each. */
	title?: string | null;
	/** A description string of the product for sale in the listing. */
	description?: string | null;
	/** When _updating_ a listing, this value can be either `active` or `inactive`. Note: Setting a `draft` listing to `active` will also publish the listing on etsy.com and requires that the listing have an image set. Setting a `sold_out` listing to active will update the quantity to 1 and renew the… */
	state?: string | null;
	/** The listing's creation time, in epoch seconds. */
	creation_timestamp?: number | null;
	/** The listing's creation time, in epoch seconds. */
	created_timestamp?: number | null;
	/** The listing's expiration time, in epoch seconds. */
	ending_timestamp?: number | null;
	/** The listing's creation time, in epoch seconds. */
	original_creation_timestamp?: number | null;
	/** The time of the last update to the listing, in epoch seconds. */
	last_modified_timestamp?: number | null;
	/** The time of the last update to the listing, in epoch seconds. */
	updated_timestamp?: number | null;
	/** The date and time of the last state change of this listing. */
	state_timestamp?: number | null;
	/** The positive non-zero number of products available for purchase in the listing. Note: The listing quantity is the sum of available offering quantities. You can request the quantities for individual offerings from the ListingInventory resource using the… */
	quantity?: number | null;
	/** The numeric ID of a section in a specific Etsy shop. */
	shop_section_id?: number | null;
	/** The positive non-zero numeric position in the featured listings of the shop, with rank 1 listings appearing in the left-most position in featured listing on a shop's home page. */
	featured_rank?: number | null;
	/** The full URL to the listing's page on Etsy. */
	url?: string | null;
	/** The number of users who marked this Listing a favorite. */
	num_favorers?: number | null;
	/** When true, applicable [shop](/documentation/reference#tag/Shop) tax rates do not apply to this listing at checkout. */
	non_taxable?: boolean | null;
	/** When true, applicable [shop](/documentation/reference#tag/Shop) tax rates apply to this listing at checkout. */
	is_taxable?: boolean | null;
	/** When true, a buyer may contact the seller for a customized order. The default value is true when a shop accepts custom orders. Does not apply to shops that do not accept custom orders. */
	is_customizable?: boolean | null;
	/** When true, this listing is personalizable. The default value is false. */
	is_personalizable?: boolean | null;
	/** An enumerated type string that indicates whether the listing is physical or a digital download. */
	listing_type?: string | null;
	/** A comma-separated list of tag strings for the listing. When creating or updating a listing, valid tag strings contain only letters, numbers, whitespace characters, -, ', ™, ©, and ®. (regex: /[^\p{L}\p{Nd}\p{Zs}\-'™©®]/u) Default value is null. */
	tags?: Array<string> | null;
	/** A list of material strings for materials used in the product. Valid materials strings contain only letters, numbers, and whitespace characters. (regex: /[^\p{L}\p{Nd}\p{Zs}]/u) Default value is null. */
	materials?: Array<string> | null;
	/** The numeric ID of the [shipping profile](/documentation/reference#operation/getShopShippingProfile) associated with the listing. Required when listing type is `physical`. */
	shipping_profile_id?: number | null;
	/** The numeric ID of the [Return Policy](/documentation/reference#operation/getShopReturnPolicies). */
	return_policy_id?: number | null;
	/** The minimum number of days required to process this listing. Default value is null. */
	processing_min?: number | null;
	/** The maximum number of days required to process this listing. Default value is null. */
	processing_max?: number | null;
	/** An enumerated string indicating who made the product. Helps buyers locate the listing under the Handmade heading. Requires 'is_supply' and 'when_made'. */
	who_made?: string | null;
	/** An enumerated string for the era in which the maker made the product in this listing. Helps buyers locate the listing under the Vintage heading. Requires 'is_supply' and 'who_made'. */
	when_made?: string | null;
	/** When true, tags the listing as a supply product, else indicates that it's a finished product. Helps buyers locate the listing under the Supplies heading. Requires 'who_made' and 'when_made'. */
	is_supply?: boolean | null;
	/** The numeric weight of the product measured in units set in 'item_weight_unit'. Default value is null. If set, the value must be greater than 0. */
	item_weight?: number | null;
	/** A string defining the units used to measure the weight of the product. Default value is null. */
	item_weight_unit?: string | null;
	/** The numeric length of the product measured in units set in 'item_dimensions_unit'. Default value is null. If set, the value must be greater than 0. */
	item_length?: number | null;
	/** The numeric width of the product measured in units set in 'item_dimensions_unit'. Default value is null. If set, the value must be greater than 0. */
	item_width?: number | null;
	/** The numeric length of the product measured in units set in 'item_dimensions_unit'. Default value is null. If set, the value must be greater than 0. */
	item_height?: number | null;
	/** A string defining the units used to measure the dimensions of the product. Default value is null. */
	item_dimensions_unit?: string | null;
	/** When true, this is a private listing intended for a specific buyer and hidden from shop view. */
	is_private?: boolean | null;
	/** An array of style strings for this listing, each of which is free-form text string such as "Formal", or "Steampunk". When creating or updating a listing, the listing may have up to two styles. Valid style strings contain only letters, numbers, and whitespace characters. (regex:… */
	style?: Array<string> | null;
	/** A string describing the files attached to a digital listing. */
	file_data?: string | null;
	/** When true, the listing has variations. */
	has_variations?: boolean | null;
	/** When true, renews a listing for four months upon expiration. */
	should_auto_renew?: boolean | null;
	/** The IETF language tag for the default language of the listing. Ex: `de`, `en`, `es`, `fr`, `it`, `ja`, `nl`, `pl`, `pt`, `ru`. */
	language?: string | null;
	/** The positive non-zero price of the product. (Sold product listings are private) Note: The price is the minimum possible price. The [`getListingInventory`](/documentation/reference/#operation/getListingInventory) method requests exact prices for available offerings. */
	price?: EtsyMoney | null;
	/** The listing price converted to the currency requested via the currency parameter. Only present when the currency parameter is provided. Null if the conversion rate is unavailable. */
	converted_price?: EtsyMoney | null;
	/** The numerical taxonomy ID of the listing. See [SellerTaxonomy](/documentation/reference#tag/SellerTaxonomy) and [BuyerTaxonomy](/documentation/reference#tag/BuyerTaxonomy) for more information. */
	taxonomy_id?: number | null;
	/** The numeric ID of the [processing profile](/documentation/reference#operation/getShopReadinessStateDefinition) associated with the listing. Returned only when the listing is `active` and of type `physical`, and the endpoint is either shop-scoped (path contains `shop_id`) or a single-listing… */
	readiness_state_id?: number | null;
	/** A title string suggested by Etsy. Only available for a user's own listings, when allow_suggested_title param is present, and when a shop's language setting is English. Not all listings will have suggestions. */
	suggested_title?: string | null;
	/** Brand or trademark name for the EU commercial guarantee label. */
	ecgt_garan_brand?: string | null;
	/** Duration of the commercial guarantee in whole years (3–99). */
	ecgt_garan_years?: number | null;
	/** Product model or reference number for the EU commercial guarantee label. */
	ecgt_garan_model?: string | null;
	/** Free-text details of the commercial guarantee. */
	ecgt_garan_guarantee_details?: string | null;
	/** Free-text details of any additional commercial guarantee or warranty. */
	ecgt_other_commercial_guarantee_details?: string | null;
	/** After-sales service, repairability, or eco-friendly delivery information. */
	ecgt_after_sales_service_info?: string | null;
	/** For digital or software listings: software update availability and duration. */
	ecgt_software_update_details?: string | null;
	/** True when all four commercial guarantee fields are filled. Read-only; derived server-side. */
	ecgt_commercial_guarantee_enabled?: boolean | null;
	/** Who the manufacturer of this product is, for GPSR (EU General Product Safety Regulation) purposes. Either `seller` (your shop is the manufacturer) or `economic_operator` (a manufacturer record from the [Shop Economic Operators](/documentation/reference#tag/Shop-Economic-Operators) endpoints,… */
	gpsr_manufacturer_type?: string | null;
	/** The `economic_operator_id` of the manufacturer, from the [Shop Economic Operators](/documentation/reference#tag/Shop-Economic-Operators) endpoints. Required when `gpsr_manufacturer_type` is `economic_operator`, and rejected when the type is anything else. The operator must belong to this shop… */
	gpsr_manufacturer_id?: number | null;
	/** Who the EU responsible person for this product is, for GPSR purposes. Either `seller` (your shop; only valid when the shop's legal address, or the address on file, is in the European Union) or `economic_operator` (a record from the [Shop Economic… */
	gpsr_responsible_person_type?: string | null;
	/** The `economic_operator_id` of the EU responsible person, from the [Shop Economic Operators](/documentation/reference#tag/Shop-Economic-Operators) endpoints. Required when `gpsr_responsible_person_type` is `economic_operator`, and rejected when the type is anything else. The operator must belong… */
	gpsr_responsible_person_id?: number | null;
	/** An optional serial number, batch number, or lot identifier that lets the product be traced for GPSR purposes. Maximum 255 characters. Send `null` to clear. */
	gpsr_serial_number?: string | null;
	/** Optional free-text safety warnings and safety information for the product regarding GPSR purposes, shown to buyers as product safety information on the listing page (for example age restrictions, choking hazards, or care and handling instructions). Maximum 102,400 characters. Send `null` to clear. */
	gpsr_safety_warnings?: string | null;
	/** An array of data representing the shipping profile resource. */
	shipping_profile?: EtsyShopShippingProfile | null;
	/** Represents a single user of the site */
	user?: EtsyUser | null;
	/** A shop created by an Etsy user. */
	shop?: EtsyShop | null;
	/** Represents a list of listing image resources, each of which contains the reference URLs and metadata for an image */
	images?: Array<EtsyListingImage> | null;
	/** The single video associated with a listing. */
	videos?: Array<EtsyListingVideo> | null;
	/** An enumerated string that attaches a valid association. Default value is null. */
	inventory?: EtsyListingInventory | null;
	/** Represents a list of production partners for a shop. */
	production_partners?: Array<EtsyShopProductionPartner> | null;
	/** A list of SKU strings for the listing. SKUs will only appear if the requesting user owns the shop and a valid matching OAuth 2 token is provided. When requested without the token it will be an empty array. */
	skus?: Array<string> | null;
	/** A map of translations for the listing. Default value is a map of all supported languages keyed to null. */
	translations?: EtsyListingTranslations | null;
	/** The number of times the listing has been viewed. This value is tabulated once per day and **only for active listings**, so the value is not real-time. If `0`, the listing has either not been viewed, not yet tabulated, was not active during the last tabulation or there was an error fetching the… */
	views?: number | null;
	personalization?: EtsyEtsyModulesListingPersonalizationApiResourcesOpenApiListingPersonalization | null;
	/** The buyer-facing price for a listing, including VAT, inclusive shipping (UK), and active promotions. Requires buyer_country parameter. Shows base_price, shipping_cost, original_price (display price), and discounted_price if a promotion is active. Currently only supported on the /listings/batch… */
	buyer_price?: EtsyListingBuyerPrice | null;
};

/** A set of ShopListing resources. */
export type EtsyShopListings = {
	/** The number of ShopListing resources found. */
	count?: number | null;
	/** The ShopListing resources found. */
	results?: Array<EtsyShopListing> | null;
};

/** A set of ShopListing resources with associations. */
export type EtsyShopListingsWithAssociations = {
	/** The number of ShopListing resources found. */
	count?: number | null;
	/** The ShopListing resources found. */
	results?: Array<EtsyShopListingWithAssociations> | null;
};

/** Represents a processing profile to set a product offering's readiness state and processing time info. */
export type EtsyShopProcessingProfile = {
	/** The unique positive non-zero numeric ID for an Etsy Shop. */
	shop_id?: number | null;
	/** The numeric ID of the [processing profile](/documentation/reference#operation/getShopReadinessStateDefinition) associated with the listing. Returned only when the listing is `active` and of type `physical`, and the endpoint is either shop-scoped (path contains `shop_id`) or a single-listing… */
	readiness_state_id?: number | null;
	/** The readiness state of a product: \"1\" means \"ready_to_ship\", and \"2\" means \"made_to_order\" */
	readiness_state?: string | null;
	/** The minimum number of days for processing a specific product. */
	min_processing_days?: number | null;
	/** The maximum number of days for processing a specific product. */
	max_processing_days?: number | null;
	/** Translated display label string for processing days, for example "3 - 5 days". */
	processing_days_display_label?: string | null;
};

/** Represents several ProcessingProfiles. */
export type EtsyShopProcessingProfiles = {
	count?: number | null;
	results?: Array<EtsyShopProcessingProfile> | null;
};

/** Represents a description of a shop production partner. */
export type EtsyShopProductionPartner = {
	/** The numeric ID of a production partner. */
	production_partner_id?: number | null;
	/** The name or title of the production partner. */
	partner_name?: string | null;
	/** A string representing the production partner location. */
	location?: string | null;
};

/** Represents a list of shop production partners. */
export type EtsyShopProductionPartners = {
	/** The number of results. */
	count?: number | null;
	/** The list of requested resources. */
	results?: Array<EtsyShopProductionPartner> | null;
};

/** The record of a purchase from a shop. Shop receipts display monetary values using the shop's currency. */
export type EtsyShopReceipt = {
	/** The numeric ID for the [receipt](/documentation/reference#tag/Shop-Receipt) associated to this transaction. */
	receipt_id?: number | null;
	/** The numeric value for the Etsy channel that serviced the purchase: 0 or 5 for Etsy.com, 1 for a Pattern shop. */
	receipt_type?: number | null;
	/** The numeric ID for the [user](/documentation/reference#tag/User) (seller) fulfilling the purchase. */
	seller_user_id?: number | null;
	/** The email address string for the seller of the listing. */
	seller_email?: string | null;
	/** The numeric ID for the [user](/documentation/reference#tag/User) making the purchase. */
	buyer_user_id?: number | null;
	/** The email address string for the buyer of the listing. It will be null if access hasn't been granted. Access is case-by-case and subject to approval. */
	buyer_email?: string | null;
	/** The name string for the recipient in the shipping address. */
	name?: string | null;
	/** The first address line string for the recipient in the shipping address. */
	first_line?: string | null;
	/** The optional second address line string for the recipient in the shipping address. */
	second_line?: string | null;
	/** The city string for the recipient in the shipping address. */
	city?: string | null;
	/** The state string for the recipient in the shipping address. */
	state?: string | null;
	/** The zip code string (not necessarily a number) for the recipient in the shipping address. */
	zip?: string | null;
	/** The current order status string. One of: `paid`, `completed`, `open`, `payment processing` or `canceled`. */
	status?: string | null;
	/** The formatted shipping address string for the recipient in the shipping address. */
	formatted_address?: string | null;
	/** The ISO-3166 alpha-2 country code string for the recipient in the shipping address. */
	country_iso?: string | null;
	/** The payment method string identifying purchaser's payment method, which must be one of: 'cc' (credit card), 'paypal', 'check', 'mo' (money order), 'bt' (bank transfer), 'other', 'ideal', 'sofort', 'apple_pay', 'google', 'android_pay', 'google_pay', 'klarna', 'k_pay_in_4' (klarna), 'k_pay_in_3'… */
	payment_method?: string | null;
	/** The email address string for the email address to which to send payment confirmation */
	payment_email?: string | null;
	/** An optional message string from the seller. */
	message_from_seller?: string | null;
	/** An optional message string from the buyer. */
	message_from_buyer?: string | null;
	/** The machine-generated acknowledgement string from the payment system. */
	message_from_payment?: string | null;
	/** When true, buyer paid for this purchase. */
	is_paid?: boolean | null;
	/** When true, seller shipped the products. */
	is_shipped?: boolean | null;
	/** The receipt's creation time, in epoch seconds. */
	create_timestamp?: number | null;
	/** The receipt's creation time, in epoch seconds. */
	created_timestamp?: number | null;
	/** The time of the last update to the receipt, in epoch seconds. */
	update_timestamp?: number | null;
	/** The time of the last update to the receipt, in epoch seconds. */
	updated_timestamp?: number | null;
	/** When true, the buyer indicated this purchase is a gift. */
	is_gift?: boolean | null;
	/** A gift message string the buyer requests delivered with the product. */
	gift_message?: string | null;
	/** The name of the person who sent the gift. */
	gift_sender?: string | null;
	/** A number equal to the total_price minus the coupon discount plus tax and shipping costs. */
	grandtotal?: EtsyMoney | null;
	/** A number equal to the total_price minus coupon discounts. Does not include tax or shipping costs. */
	subtotal?: EtsyMoney | null;
	/** A number equal to the sum of the individual listings' (price * quantity). Does not include tax or shipping costs. */
	total_price?: EtsyMoney | null;
	/** A number equal to the total shipping cost of the receipt. */
	total_shipping_cost?: EtsyMoney | null;
	/** The total sales tax of the receipt. */
	total_tax_cost?: EtsyMoney | null;
	/** A number equal to the total value-added tax (VAT) of the receipt. */
	total_vat_cost?: EtsyMoney | null;
	/** The numeric total discounted price for the receipt when using a discount (percent or fixed) coupon. Free shipping coupons are not included in this discount amount. */
	discount_amt?: EtsyMoney | null;
	/** The numeric price of gift wrap for this receipt. */
	gift_wrap_price?: EtsyMoney | null;
	/** A list of shipment statements for this receipt. */
	shipments?: Array<EtsyShopReceiptShipment> | null;
	/** Array of transactions for the receipt. */
	transactions?: Array<EtsyShopReceiptTransaction> | null;
	/** Refunds for a given receipt. */
	refunds?: Array<EtsyShopRefund> | null;
};

/** The record of one shipment event for a ShopReceipt. A receipt may have many ShopReceiptShipment records. */
export type EtsyShopReceiptShipment = {
	/** The unique numeric ID of a Shop Receipt Shipment record. */
	receipt_shipping_id?: number | null;
	/** The time at which Etsy notified the buyer of the shipment event, in epoch seconds. */
	shipment_notification_timestamp?: number | null;
	/** The name string for the carrier/company responsible for delivering the shipment. */
	carrier_name?: string | null;
	/** The tracking code string provided by the carrier/company for the shipment. */
	tracking_code?: string | null;
};

/** A transaction object associated with a shop receipt. Etsy generates one transaction per listing purchased as recorded on the order receipt. */
export type EtsyShopReceiptTransaction = {
	/** The unique numeric ID for a transaction. */
	transaction_id?: number | null;
	/** The title string of the [listing](/documentation/reference#tag/ShopListing) purchased in this transaction. */
	title?: string | null;
	/** The description string of the [listing](/documentation/reference#tag/ShopListing) purchased in this transaction. */
	description?: string | null;
	/** The numeric user ID for the seller in this transaction. */
	seller_user_id?: number | null;
	/** The numeric user ID for the buyer in this transaction. */
	buyer_user_id?: number | null;
	/** The transaction's creation date and time, in epoch seconds. */
	create_timestamp?: number | null;
	/** The transaction's creation date and time, in epoch seconds. */
	created_timestamp?: number | null;
	/** The transaction's paid date and time, in epoch seconds. */
	paid_timestamp?: number | null;
	/** The transaction's shipping date and time, in epoch seconds. */
	shipped_timestamp?: number | null;
	/** The numeric quantity of products purchased in this transaction. */
	quantity?: number | null;
	/** The numeric ID of the primary [listing image](/documentation/reference#tag/ShopListing-Image) for this transaction. */
	listing_image_id?: number | null;
	/** The numeric ID for the [receipt](/documentation/reference#tag/Shop-Receipt) associated to this transaction. */
	receipt_id?: number | null;
	/** When true, the transaction recorded the purchase of a digital listing. */
	is_digital?: boolean | null;
	/** A string describing the files purchased in this transaction. */
	file_data?: string | null;
	/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
	listing_id?: number | null;
	/** The type string for the transaction, usually "listing". */
	transaction_type?: string | null;
	/** The numeric ID for a specific [product](/documentation/reference#tag/ShopListing-Product) purchased from a listing. */
	product_id?: number | null;
	/** The SKU string for the product */
	sku?: string | null;
	/** A money object representing the price recorded the transaction. */
	price?: EtsyMoney | null;
	/** A money object representing the shipping cost for this transaction. */
	shipping_cost?: EtsyMoney | null;
	/** Array of variations and personalizations the buyer chose. */
	variations?: Array<EtsyTransactionVariations> | null;
	/** A list of property value entries for this product. Note: parenthesis characters (`(` and `)`) are not allowed. */
	product_data?: Array<EtsyListingPropertyValue> | null;
	/** The ID of the shipping profile selected for this listing. */
	shipping_profile_id?: number | null;
	/** The minimum number of days for processing the listing. */
	min_processing_days?: number | null;
	/** The maximum number of days for processing the listing. */
	max_processing_days?: number | null;
	/** Name of the selected shipping method. */
	shipping_method?: string | null;
	/** The name of the shipping upgrade selected for this listing. Default value is null. */
	shipping_upgrade?: string | null;
	/** The date & time of the expected ship date, in epoch seconds. */
	expected_ship_date?: number | null;
	/** The amount of the buyer coupon that was discounted in the shop's currency. */
	buyer_coupon?: number | null;
	/** The amount of the shop coupon that was discounted in the shop's currency. */
	shop_coupon?: number | null;
};

/** A set of ShopReceiptTransaction resources */
export type EtsyShopReceiptTransactions = {
	/** The number of ShopReceiptTransaction resources found. */
	count?: number | null;
	/** The ShopReceiptTransaction resources found. */
	results?: Array<EtsyShopReceiptTransaction> | null;
};

/** The receipts for a specific Shop. */
export type EtsyShopReceipts = {
	/** The number of Shop Receipts found. */
	count?: number | null;
	/** List of Shop Receipt resources found, with all Shop Receipt fields for each resource. */
	results?: Array<EtsyShopReceipt> | null;
};

/** The refund record for a receipt. */
export type EtsyShopRefund = {
	/** A number equal to the refund total. */
	amount?: EtsyMoney | null;
	/** The date & time of the refund, in epoch seconds. */
	created_timestamp?: number | null;
	/** The reason string given for the refund. */
	reason?: string | null;
	/** The note string created by the refund issuer. */
	note_from_issuer?: string | null;
	/** The status indication string for the refund. */
	status?: string | null;
};

/** Represents a shop's listing-level return policies list. */
export type EtsyShopReturnPolicies = {
	count?: number | null;
	results?: Array<EtsyShopReturnPolicy> | null;
};

/** Represents a listing-level return policy. */
export type EtsyShopReturnPolicy = {
	/** The numeric ID of the [Return Policy](/documentation/reference#operation/getShopReturnPolicies). */
	return_policy_id?: number | null;
	/** The unique positive non-zero numeric ID for an Etsy Shop. */
	shop_id?: number | null;
	/** return_policy_accepts_returns */
	accepts_returns?: boolean | null;
	/** return_policy_accepts_exchanges */
	accepts_exchanges?: boolean | null;
	/** The deadline for the Return Policy, measured in days. The value must be one of the following: [7, 14, 21, 30, 45, 60, 90]. */
	return_deadline?: number | null;
};

/** A section within a shop, into which a user can sort listings. */
export type EtsyShopSection = {
	/** The numeric ID of a section in a specific Etsy shop. */
	shop_section_id?: number | null;
	/** The title string for a shop section. */
	title?: string | null;
	/** The positive non-zero numeric position of this section in the section display order for a shop, with rank 1 sections appearing first. */
	rank?: number | null;
	/** The numeric ID of the [user](/documentation/reference#tag/User) who owns this shop section. */
	user_id?: number | null;
	/** The number of active listings in one section of a specific Etsy shop. */
	active_listing_count?: number | null;
};

/** All the sections in a specific Shop. */
export type EtsyShopSections = {
	/** The number of results. */
	count?: number | null;
	/** The list of requested resources. */
	results?: Array<EtsyShopSection> | null;
};

/** Represents a profile used to set a listing's shipping information. Please note that it's not possible to create calculated shipping templates via the API. However, you can associate calculated shipping profiles created from Shop Manager with listings using the API. */
export type EtsyShopShippingProfile = {
	/** The numeric ID of the shipping profile. */
	shipping_profile_id?: number | null;
	/** The name string of this shipping profile. */
	title?: string | null;
	/** The numeric ID for the [user](/documentation/reference#tag/User) who owns the shipping profile. */
	user_id?: number | null;
	/** The ISO code of the country from which the listing ships. */
	origin_country_iso?: string | null;
	/** When true, someone deleted this shipping profile. */
	is_deleted?: boolean | null;
	/** A list of [shipping profile destinations](/documentation/reference/#operation/createShopShippingProfileDestination) available for this shipping profile. */
	shipping_profile_destinations?: Array<EtsyShopShippingProfileDestination> | null;
	/** A list of [shipping profile upgrades](/documentation/reference/#operation/createShopShippingProfileUpgrade) available for this shipping profile. */
	shipping_profile_upgrades?: Array<EtsyShopShippingProfileUpgrade> | null;
	/** The postal code string (not necessarily a number) for the location from which the listing ships. Required if the `origin_country_iso` supports postal codes. See the [Fulfillment Tutorial docs](https://developer.etsy.com/documentation/tutorials/fulfillment/#countries-requiring-postal-codes) for… */
	origin_postal_code?: string | null;
	profile_type?: string | null;
	/** The domestic handling fee added to buyer's shipping total - only available for calculated shipping profiles. */
	domestic_handling_fee?: number | null;
	/** The international handling fee added to buyer's shipping total - only available for calculated shipping profiles. */
	international_handling_fee?: number | null;
};

/** Represents a shipping destination assigned to a shipping profile. */
export type EtsyShopShippingProfileDestination = {
	/** The numeric ID of the shipping profile destination in the [shipping profile](/documentation/reference#tag/Shop-ShippingProfile) associated with the listing. */
	shipping_profile_destination_id?: number | null;
	/** The numeric ID of the shipping profile. */
	shipping_profile_id?: number | null;
	/** The ISO code of the country from which the listing ships. */
	origin_country_iso?: string | null;
	/** The ISO code of the country to which the listing ships. If null, request sets destination to destination_region. Required if destination_region is null or not provided. */
	destination_country_iso?: string | null;
	/** The code of the region to which the listing ships. A region represents a set of countries. Supported regions are Europe Union and Non-Europe Union (countries in Europe not in EU). If `none`, request sets destination to destination_country_iso. Required if destination_country_iso is null or not… */
	destination_region?: string | null;
	/** The cost of shipping to this country/region alone, measured in the store's default currency. */
	primary_cost?: EtsyMoney | null;
	/** The cost of shipping to this country/region with another item, measured in the store's default currency. */
	secondary_cost?: EtsyMoney | null;
	/** The unique ID of a supported shipping carrier, which is used to calculate an Estimated Delivery Date. **Required with `mail_class`** if `min_delivery_days` and `max_delivery_days` are null. */
	shipping_carrier_id?: number | null;
	/** The unique ID string of a shipping carrier's mail class, which is used to calculate an estimated delivery date. **Required with `shipping_carrier_id`** if `min_delivery_days` and `max_delivery_days` are null. */
	mail_class?: string | null;
	/** The minimum number of business days a buyer can expect to wait to receive their purchased item once it has shipped. **Required with `max_delivery_days`** if `mail_class` is null. */
	min_delivery_days?: number | null;
	/** The maximum number of business days a buyer can expect to wait to receive their purchased item once it has shipped. **Required with `min_delivery_days`** if `mail_class` is null. */
	max_delivery_days?: number | null;
};

/** Represents a list of shipping destination objects. */
export type EtsyShopShippingProfileDestinations = {
	/** The number of results. */
	count?: number | null;
	/** The list of requested resources. */
	results?: Array<EtsyShopShippingProfileDestination> | null;
};

/** A representation of a shipping profile upgrade option. */
export type EtsyShopShippingProfileUpgrade = {
	/** The numeric ID of the base shipping profile. */
	shipping_profile_id?: number | null;
	/** The numeric ID that is associated with a shipping upgrade */
	upgrade_id?: number | null;
	/** Name for the shipping upgrade shown to shoppers at checkout, e.g. USPS Priority. */
	upgrade_name?: string | null;
	/** The type of the shipping upgrade. Domestic (0) or international (1). */
	type?: number | null;
	/** The positive non-zero numeric position in the images displayed in a listing, with rank 1 images appearing in the left-most position in a listing. */
	rank?: number | null;
	/** The IETF language tag for the language of the shipping profile. Ex: `de`, `en`, `es`, `fr`, `it`, `ja`, `nl`, `pl`, `pt` */
	language?: string | null;
	/** Additional cost of adding the shipping upgrade. */
	price?: EtsyMoney | null;
	/** Additional cost of adding the shipping upgrade for each additional item. */
	secondary_price?: EtsyMoney | null;
	/** The unique ID of a supported shipping carrier, which is used to calculate an Estimated Delivery Date. **Required with `mail_class`** if `min_delivery_days` and `max_delivery_days` are null. */
	shipping_carrier_id?: number | null;
	/** The unique ID string of a shipping carrier's mail class, which is used to calculate an estimated delivery date. **Required with `shipping_carrier_id`** if `min_delivery_days` and `max_delivery_days` are null. */
	mail_class?: string | null;
	/** The minimum number of business days a buyer can expect to wait to receive their purchased item once it has shipped. **Required with `max_delivery_days`** if `mail_class` is null. */
	min_delivery_days?: number | null;
	/** The maximum number of business days a buyer can expect to wait to receive their purchased item once it has shipped. **Required with `min_delivery_days`** if `mail_class` is null. */
	max_delivery_days?: number | null;
};

/** A list of shipping upgrade options. */
export type EtsyShopShippingProfileUpgrades = {
	/** The number of results. */
	count?: number | null;
	/** The list of requested resources. */
	results?: Array<EtsyShopShippingProfileUpgrade> | null;
};

/** Represents several ShopShippingProfiles. */
export type EtsyShopShippingProfiles = {
	count?: number | null;
	results?: Array<EtsyShopShippingProfile> | null;
};

/** A set of Shop records. */
export type EtsyShops = {
	/** The total number of Shops */
	count?: number | null;
	/** The Shop resources. */
	results?: Array<EtsyShop> | null;
};

/** A list of product property definitions. */
export type EtsyTaxonomyNodeProperties = {
	/** The number of results. */
	count?: number | null;
	/** The list of requested resources. */
	results?: Array<EtsyTaxonomyNodeProperty> | null;
};

/** A product property definition. */
export type EtsyTaxonomyNodeProperty = {
	/** The unique numeric ID of this product property. */
	property_id?: number | null;
	/** The name string for this taxonomy node. */
	name?: string | null;
	/** The human-readable product property name string. */
	display_name?: string | null;
	/** A list of available scales. */
	scales?: Array<EtsyTaxonomyPropertyScale> | null;
	/** When true, listings assigned eligible taxonomy IDs require this property. */
	is_required?: boolean | null;
	/** When true, you can use this property in listing properties. */
	supports_attributes?: boolean | null;
	/** When true, you can use this property in listing inventory. */
	supports_variations?: boolean | null;
	/** When true, you can assign multiple property values to this property */
	is_multivalued?: boolean | null;
	/** When true, you can assign multiple property values to this property */
	max_values_allowed?: number | null;
	/** A list of supported property value strings for this property. */
	possible_values?: Array<EtsyTaxonomyPropertyValue> | null;
	/** A list of property value strings automatically and always selected for the given property. */
	selected_values?: Array<EtsyTaxonomyPropertyValue> | null;
};

/** A scale defining the assignable increments for the property values available to specific product properties. */
export type EtsyTaxonomyPropertyScale = {
	/** The unique numeric ID of a scale. */
	scale_id?: number | null;
	/** The name string for a scale. */
	display_name?: string | null;
	/** The description string for a scale. */
	description?: string | null;
};

/** A property value for a specific product property, which may also employ a specific scale. */
export type EtsyTaxonomyPropertyValue = {
	/** The numeric ID of this property value. */
	value_id?: number | null;
	/** The name string of this property value. */
	name?: string | null;
	/** The numeric scale ID of the scale to which this property value belongs. */
	scale_id?: number | null;
	/** A list of numeric property value IDs this property value is equal to (if any). */
	equal_to?: Array<number> | null;
};

/** A transaction review record left by a User. */
export type EtsyTransactionReview = {
	/** The shop's numeric ID. */
	shop_id?: number | null;
	/** The ID of the ShopListing that the TransactionReview belongs to. */
	listing_id?: number | null;
	/** The ID of the ShopReceipt Transaction that the TransactionReview belongs to. */
	transaction_id?: number | null;
	/** The numeric ID of the user who was the buyer in this transaction. Note: This field may be absent, depending on the buyer's privacy settings. */
	buyer_user_id?: number | null;
	/** Rating value on scale from 1 to 5 */
	rating?: number | null;
	/** A message left by the author, explaining the feedback, if provided. */
	review?: string | null;
	/** The language of the TransactionReview */
	language?: string | null;
	/** The url to a photo provided with the feedback, dimensions fullxfull. Note: This field may be absent, depending on the buyer's privacy settings. */
	image_url_fullxfull?: string | null;
	/** The date and time the TransactionReview was created in epoch seconds. */
	create_timestamp?: number | null;
	/** The date and time the TransactionReview was created in epoch seconds. */
	created_timestamp?: number | null;
	/** The date and time the TransactionReview was updated in epoch seconds. */
	update_timestamp?: number | null;
	/** The date and time the TransactionReview was updated in epoch seconds. */
	updated_timestamp?: number | null;
};

/** A set of transaction review records left by Users. */
export type EtsyTransactionReviews = {
	/** The number of TransactionReview resources found. */
	count?: number | null;
	/** The TransactionReview resources found. */
	results?: Array<EtsyTransactionReview> | null;
};

/** A list of variations chosen by the buyer during checkout. */
export type EtsyTransactionVariations = {
	/** The variation property ID. */
	property_id?: number | null;
	/** The ID of the variation value selected. */
	value_id?: number | null;
	/** Formatted name of the variation. */
	formatted_name?: string | null;
	/** Value of the variation entered by the buyer. */
	formatted_value?: string | null;
	/** [Personalization only] The ID of the original personalization question. */
	question_id?: number | null;
	/** MIME type of an uploaded personalization file. Null for non-upload questions. */
	mime_type?: string | null;
};

/** Represents a single user of the site */
export type EtsyUser = {
	/** The numeric ID of a user. This number is also a valid shop ID for the user's shop. */
	user_id?: number | null;
	/** An email address string for the user's primary email address. Access to this field is granted on a case by case basis for third-party integrations that require full access */
	primary_email?: string | null;
	/** The user's first name. */
	first_name?: string | null;
	/** The user's last name. */
	last_name?: string | null;
	/** The user's avatar URL. */
	image_url_75x75?: string | null;
};

/** Represents a user's address. */
export type EtsyUserAddress = {
	/** The numeric ID of the user's address. */
	user_address_id?: number | null;
	/** The user's numeric ID. */
	user_id?: number | null;
	/** The user's name for this address. */
	name?: string | null;
	/** The first line of the user's address. */
	first_line?: string | null;
	/** The second line of the user's address. */
	second_line?: string | null;
	/** The city field of the user's address. */
	city?: string | null;
	/** The state field of the user's address. */
	state?: string | null;
	/** The zip code field of the user's address. */
	zip?: string | null;
	/** The ISO code of the country in this address. */
	iso_country_code?: string | null;
	/** The name of the user's country. */
	country_name?: string | null;
	/** Is this the user's default shipping address. */
	is_default_shipping_address?: boolean | null;
};

/** Represents several UserAddress records. */
export type EtsyUserAddresses = {
	/** The number of UserAddress records being returned. */
	count?: number | null;
	/** An array of UserAddress resources. */
	results?: Array<EtsyUserAddress> | null;
};

export type EtsyOperationInputs = {
	'app.getTokenScopes': {
		token: string;
	};
	'app.ping': Record<string, never>;
	'buyerTaxonomy.listNodes': Record<string, never>;
	'buyerTaxonomy.listProperties': {
		/** The unique numeric ID of an Etsy taxonomy node, which is a metadata category for listings organized into the seller taxonomy hierarchy tree. For example, the "shoes" taxonomy node (ID: 1429, level: 1) is higher in the hierarchy than "girls' shoes" (ID: 1440, level: 2). The taxonomy nodes… */
		taxonomy_id: number;
	};
	'economicOperators.create': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The legal or trading name of the business or individual acting as economic operator, as it should be shown to buyers and market surveillance authorities. Required, cannot be blank. Maximum 50 characters. */
		operator_name: string;
		/** The contact email address of the economic operator, where buyers and authorities can reach it about product safety. Required and must be a valid email address. Maximum 255 characters. */
		email: string;
		/** The first line of the economic operator's postal address (street and number). Required, cannot be blank. Maximum 50 characters (95 in a few countries, such as India, Brazil, and Japan). */
		first_line: string;
		/** The city or town of the economic operator's postal address. Required, cannot be blank. Maximum 50 characters (95 in a few countries, such as India, Brazil, and Japan). */
		city: string;
		/** The postal code of the economic operator's postal address. Required, cannot be blank. */
		zip: string;
		/** The ISO 3166-1 alpha-2 code of the country of the economic operator's postal address, for example `DE` or `FR`. Not case-sensitive on input; always returned in upper case. Required. */
		country_iso: string;
		/** The contact phone number of the economic operator. Required, cannot be blank. May contain digits, spaces, and the characters ( ) . - + #. Phone number must be valid. */
		phone: string;
		/** The second line of the economic operator's postal address (apartment, suite, building). Optional. Maximum 50 characters (95 in a few countries, such as India, Brazil, and Japan). Send `null` on update to clear it. Returned as `null` when not set. */
		second_line?: string;
		/** The state, province, or region of the economic operator's postal address. Required if the `country_iso` requires a state; optional otherwise. Maximum 50 characters (95 in a few countries, such as India, Brazil, and Japan). See the [list of… */
		state?: string;
		/** The ISO 3166-1 alpha-2 country code that `phone` belongs to, for example `DE`. Optional. Not case-sensitive on input; always returned in upper case. */
		phone_country_iso?: string | null;
		/** The brand or trademark the economic operator trades under, when it differs from `operator_name`. Optional. Maximum 255 characters. Send `null` on update to clear it. Returned as `null` when not set. */
		trademark_name?: string;
	};
	'economicOperators.get': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The unique numeric ID of an economic operator (a manufacturer or EU responsible person record) belonging to a shop, used for GPSR compliance. */
		economic_operator_id: number;
	};
	'economicOperators.list': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
	};
	'economicOperators.update': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The unique numeric ID of an economic operator (a manufacturer or EU responsible person record) belonging to a shop, used for GPSR compliance. */
		economic_operator_id: number;
		/** The legal or trading name of the business or individual acting as economic operator, as it should be shown to buyers and market surveillance authorities. Required, cannot be blank. Maximum 50 characters. */
		operator_name?: string;
		/** The contact email address of the economic operator, where buyers and authorities can reach it about product safety. Required and must be a valid email address. Maximum 255 characters. */
		email?: string;
		/** The first line of the economic operator's postal address (street and number). Required, cannot be blank. Maximum 50 characters (95 in a few countries, such as India, Brazil, and Japan). */
		first_line?: string;
		/** The second line of the economic operator's postal address (apartment, suite, building). Optional. Maximum 50 characters (95 in a few countries, such as India, Brazil, and Japan). Send `null` on update to clear it. Returned as `null` when not set. */
		second_line?: string | null;
		/** The city or town of the economic operator's postal address. Required, cannot be blank. Maximum 50 characters (95 in a few countries, such as India, Brazil, and Japan). */
		city?: string;
		/** The state, province, or region of the economic operator's postal address. Required if the `country_iso` requires a state; optional otherwise. Maximum 50 characters (95 in a few countries, such as India, Brazil, and Japan). See the [list of… */
		state?: string | null;
		/** The postal code of the economic operator's postal address. Required, cannot be blank. */
		zip?: string;
		/** The ISO 3166-1 alpha-2 code of the country of the economic operator's postal address, for example `DE` or `FR`. Not case-sensitive on input; always returned in upper case. Required. */
		country_iso?: string;
		/** The contact phone number of the economic operator. Required, cannot be blank. May contain digits, spaces, and the characters ( ) . - + #. Phone number must be valid. */
		phone?: string;
		/** The ISO 3166-1 alpha-2 country code that `phone` belongs to, for example `DE`. Optional. Not case-sensitive on input; always returned in upper case. */
		phone_country_iso?: string | null;
		/** The brand or trademark the economic operator trades under, when it differs from `operator_name`. Optional. Maximum 255 characters. Send `null` on update to clear it. Returned as `null` when not set. */
		trademark_name?: string | null;
	};
	'holidayPreferences.list': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
	};
	'holidayPreferences.update': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The unique id that maps to the holiday a country observes. See the [Fulfillment Tutorial docs](https://developer.etsy.com/documentation/tutorials/fulfillment/#country-holidays) for more info */
		holiday_id:
			| 1
			| 2
			| 3
			| 4
			| 5
			| 6
			| 7
			| 8
			| 9
			| 10
			| 11
			| 12
			| 13
			| 14
			| 15
			| 16
			| 17
			| 18
			| 19
			| 20
			| 21
			| 22
			| 23
			| 24
			| 25
			| 26
			| 27
			| 28
			| 29
			| 30
			| 31
			| 32
			| 33
			| 34
			| 35
			| 36
			| 37
			| 38
			| 39
			| 40
			| 41
			| 42
			| 43
			| 44
			| 45
			| 46
			| 47
			| 48
			| 49
			| 50
			| 51
			| 52
			| 53
			| 54
			| 55
			| 56
			| 57
			| 58
			| 59
			| 60
			| 61
			| 62
			| 63
			| 64
			| 65
			| 66
			| 67
			| 68
			| 69
			| 70
			| 71
			| 72
			| 73
			| 74
			| 75
			| 76
			| 77
			| 78
			| 79
			| 80
			| 81
			| 82
			| 83
			| 84
			| 85
			| 86
			| 87
			| 88
			| 89
			| 90
			| 91
			| 92
			| 93
			| 94
			| 95
			| 96
			| 97
			| 98
			| 99
			| 100
			| 101
			| 102
			| 103
			| 104
			| 105;
		/** A boolean value for whether the shop will process orders on a particular holiday. */
		is_working: boolean;
	};
	'ledgerEntries.get': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The unique ID of the shop owner ledger entry. */
		ledger_entry_id: number;
	};
	'ledgerEntries.list': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The earliest unix timestamp for when a record was created. */
		min_created: number;
		/** The latest unix timestamp for when a record was created. */
		max_created: number;
		/** The maximum number of results to return. */
		limit?: number;
		/** The number of records to skip before selecting the first result. */
		offset?: number;
	};
	'listingFiles.delete': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** The unique numeric ID of a file associated with a digital listing. */
		listing_file_id: number;
	};
	'listingFiles.get': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** The unique numeric ID of a file associated with a digital listing. */
		listing_file_id: number;
	};
	'listingFiles.list': {
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
	};
	'listingFiles.upload': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** The unique numeric ID of a file associated with a digital listing. */
		listing_file_id?: number;
		/** A binary file to upload. */
		file?: FileInput;
		/** The file name string of a file to upload */
		name?: string;
		/** The positive non-zero numeric position in the images displayed in a listing, with rank 1 images appearing in the left-most position in a listing. */
		rank?: number;
	};
	'listingImages.delete': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** The numeric ID of the primary [listing image](/documentation/reference#tag/ShopListing-Image) for this transaction. */
		listing_image_id: number;
	};
	'listingImages.get': {
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** The numeric ID of the primary [listing image](/documentation/reference#tag/ShopListing-Image) for this transaction. */
		listing_image_id: number;
	};
	'listingImages.list': {
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
	};
	'listingImages.upload': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** The file name string of a file to upload */
		image?: FileInput;
		/** The numeric ID of the primary [listing image](/documentation/reference#tag/ShopListing-Image) for this transaction. */
		listing_image_id?: number;
		/** The positive non-zero numeric position in the images displayed in a listing, with rank 1 images appearing in the left-most position in a listing. */
		rank?: number;
		/** When true, this request replaces the existing image at a given rank. */
		overwrite?: boolean;
		/** When true, indicates that the uploaded image has a watermark. */
		is_watermarked?: boolean;
		/** Alt text for the listing image. Max length 500 characters. */
		alt_text?: string;
	};
	'listingInventory.get': {
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** A boolean value for inventory whether to include deleted products and their offerings. Default value is false. */
		show_deleted?: boolean;
		/** An enumerated string that attaches a valid association. Default value is null. */
		includes?: 'Listing';
	};
	'listingInventory.getProduct': {
		/** The listing to return a ListingProduct for. */
		listing_id: number;
		/** The numeric ID for a specific [product](/documentation/reference#tag/ShopListing-Product) purchased from a listing. */
		product_id: number;
		/** This parameter is needed to enable new parameters and response values related to processing profiles. */
		legacy?: boolean;
	};
	'listingInventory.update': {
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** This parameter determines whether a third variation can be added to or updated for a listing. It accepts values of 2 or 3, where 3 enables third-variation support. */
		max_variations_supported?: '2' | '3';
		/** This temporary parameter indicates whether scale validation should be enabled for the request. It will be removed in the near future, at which point scale validation will be mandatory for all requests. */
		enable_scale_validation?: boolean;
		/** A JSON array of products available in a listing, even if only one product. All field names in the JSON blobs are lowercase. */
		products: Array<{
			/** The SKU string for the product */
			sku?: string | null;
			/** A list of property value entries for this product. Note: parenthesis characters (`(` and `)`) are not allowed. */
			property_values?: Array<{
				/** The unique ID of an Etsy [listing property](/documentation/reference#operation/getListingInventory). */
				property_id: number;
				/** An array of unique IDs of Etsy [listing property](/documentation/reference#operation/getListingInventory) values. */
				value_ids: Array<number>;
				/** The numeric ID of a single Etsy.com measurement scale. For example, for shoe size, there are three `scale_id`s available - `UK`, `US/Canada`, and `EU`, where `US/Canada` has `scale_id` 19. */
				scale_id?: number | null;
				/** The name of the property, in the requested locale language. */
				property_name?: string;
				/** A list of property value entries for this product. Note: parenthesis characters (`(` and `)`) are not allowed. */
				values: Array<string>;
			}>;
			/** A list of product offering entries for this product. */
			offerings: Array<{
				/** The price of the product. */
				price: number;
				/** How many of this product are available? */
				quantity: number;
				/** True if the offering is shown to buyers */
				is_enabled: boolean;
				/** The numeric ID of the [processing profile](/documentation/reference#operation/getShopReadinessStateDefinition) associated with the listing. Returned only when the listing is `active` and of type `physical`, and the endpoint is either shop-scoped (path contains `shop_id`) or a single-listing… */
				readiness_state_id: number | null;
			}>;
		}>;
		/** An array of unique [listing property](/documentation/reference#operation/getListingInventory) ID integers for the properties that change product prices, if any. For example, if you charge specific prices for different sized products in the same listing, then this array contains the property ID… */
		price_on_property?: Array<number>;
		/** An array of unique [listing property](/documentation/reference#operation/getListingInventory) ID integers for the properties that change the quantity of the products, if any. For example, if you stock specific quantities of different colored products in the same listing, then this array contains… */
		quantity_on_property?: Array<number>;
		/** An array of unique [listing property](/documentation/reference#operation/getListingInventory) ID integers for the properties that change the product SKU, if any. For example, if you use specific skus for different colored products in the same listing, then this array contains the property ID for… */
		sku_on_property?: Array<number>;
		/** An array of unique [listing property](/documentation/reference#operation/getListingInventory) ID integers for the properties that change processing profile, if any. For example, if you need specific processing profiles for different colored products in the same listing, then this array contains… */
		readiness_state_on_property?: Array<number> | null;
	};
	'listingPersonalization.delete': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
	};
	'listingPersonalization.get': {
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
	};
	'listingPersonalization.update': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** This query parameter indicates that the caller supports up to 5 personalization questions and the following question types: 'text_input', 'dropdown', 'unlabeled_upload', 'labeled_upload'. Sending this param without updating your application can lead to inadvertently deleting seller-entered data. */
		supports_multiple_personalization_questions?: boolean | null;
		personalization_questions: Array<{
			/** The ID of the personalization question. This field is optional. Include it when updating an existing question; omit it when creating a new question. Note: This value may change if the personalization question is updated. */
			question_id?: number | null;
			/** The title of the personalization question. Must be between 1 and 45 characters. See https://developers.etsy.com/documentation/tutorials/personalization-migration#writing-listing-personalization-data */
			question_text: string;
			/** Optional instructions for a personalization question. This field is not allowed for 'dropdown' questions. See https://developers.etsy.com/documentation/tutorials/personalization-migration#writing-listing-personalization-data */
			instructions?: string | null;
			/** The type of the personalization question. Note: Currently, only a single question with type 'text_input' is supported. See https://developers.etsy.com/documentation/tutorials/personalization-migration for details about new question types. */
			question_type:
				| 'text_input'
				| 'dropdown'
				| 'unlabeled_upload'
				| 'labeled_upload';
			/** When true, the personalization question is required. */
			required: boolean;
			/** The maximum number of files the buyer may upload in response to a personalization question. This field is optional and only applicable to 'unlabeled_upload' and 'labeled_upload' questions. */
			max_allowed_files?: number | null;
			/** The maximum number of characters the buyer may enter in response to a personalization question. This field is optional and only applicable to 'text_input' questions. */
			max_allowed_characters?: number | null;
			/** The list of options for a personalization question. For 'dropdown' questions, this list contains the options for the dropdown. For 'labeled_upload' questions, this list contains the labels for the files that the buyer may upload, and must match the max_allowed_files value.. */
			options?: Array<{
				/** The ID of the option. This field is optional. Include it when updating an existing option; omit it when creating a new option. Note: This value may change if the option or question is updated. */
				option_id?: number | null;
				/** The option label. Note: For 'dropdown' questions, max length is 20 characters. For 'labeled_upload' questions, max length is 45 characters. */
				label: string;
			}> | null;
			/** The add-on price for a question. This field is optional and only supported for optional questions of type text_input. */
			add_on_price?: number | null;
		}>;
	};
	'listingProperties.delete': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** The unique ID of an Etsy [listing property](/documentation/reference#operation/getListingProperties). */
		property_id: number;
	};
	'listingProperties.list': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
	};
	'listingProperties.update': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** The unique ID of an Etsy [listing property](/documentation/reference#operation/getListingProperties). */
		property_id: number;
		/** An array of unique IDs of multiple Etsy [listing property](/documentation/reference#operation/getListingProperties) values. For example, if your listing is composed of different materials, then the value ID list contains value IDs for each material. */
		value_ids: Array<number>;
		/** An array of value strings for multiple Etsy [listing property](/documentation/reference#operation/getListingProperties) values. For example, if your listing is painted in different colors, then the values array contains the color strings for each color. Note: parenthesis characters (`(` and `)`)… */
		values: Array<string>;
		/** The numeric ID of a single Etsy.com measurement scale. For example, for shoe size, there are three `scale_id`s available - `UK`, `US/Canada`, and `EU`, where `US/Canada` has `scale_id` 19. */
		scale_id?: number;
	};
	'listingTranslations.create': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** The IETF language tag for the language of this translation. Ex: `de`, `en`, `es`, `fr`, `it`, `ja`, `nl`, `pl`, `pt`. */
		language: string;
		/** The title of the Listing of this Translation. */
		title: string;
		/** The description of the Listing of this Translation. */
		description: string;
		/** The tags of the Listing of this Translation. */
		tags?: Array<string>;
	};
	'listingTranslations.get': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** The IETF language tag for the language of this translation. Ex: `de`, `en`, `es`, `fr`, `it`, `ja`, `nl`, `pl`, `pt`. */
		language: string;
	};
	'listingTranslations.update': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** The IETF language tag for the language of this translation. Ex: `de`, `en`, `es`, `fr`, `it`, `ja`, `nl`, `pl`, `pt`. */
		language: string;
		/** The title of the Listing of this Translation. */
		title: string;
		/** The description of the Listing of this Translation. */
		description: string;
		/** The tags of the Listing of this Translation. */
		tags?: Array<string>;
	};
	'listingVariationImages.list': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
	};
	'listingVariationImages.update': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** A list of variation image data. */
		variation_images: Array<{
			property_id: number;
			value_id: number;
			image_id: number;
		}>;
	};
	'listingVideos.delete': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** The unique ID of a video associated with a listing. */
		video_id: number;
	};
	'listingVideos.get': {
		/** The unique ID of a video associated with a listing. */
		video_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
	};
	'listingVideos.list': {
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
	};
	'listingVideos.upload': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** The unique ID of a video associated with a listing. */
		video_id?: number;
		/** A video file to upload. */
		video?: FileInput;
		/** The file name string for the video to upload. */
		name?: string;
	};
	'listings.createDraft': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The positive non-zero number of products available for purchase in the listing. Note: The listing quantity is the sum of available offering quantities. You can request the quantities for individual offerings from the ListingInventory resource using the… */
		quantity: number;
		/** The listing's title string. When creating or updating a listing, valid title strings contain only letters, numbers, punctuation marks, mathematical symbols, whitespace characters, ™, ©, and ®. (regex: /[^\p{L}\p{Nd}\p{P}\p{Sm}\p{Zs}™©®]/u) You can only use the %, :, & and + characters once each. */
		title: string;
		/** A description string of the product for sale in the listing. */
		description: string;
		/** The positive non-zero price of the product. (Sold product listings are private) Note: The price is the minimum possible price. The [`getListingInventory`](/documentation/reference/#operation/getListingInventory) method requests exact prices for available offerings. */
		price: number;
		/** An enumerated string indicating who made the product. Helps buyers locate the listing under the Handmade heading. Requires 'is_supply' and 'when_made'. */
		who_made: 'i_did' | 'someone_else' | 'collective';
		/** An enumerated string for the era in which the maker made the product in this listing. Helps buyers locate the listing under the Vintage heading. Requires 'is_supply' and 'who_made'. */
		when_made:
			| 'made_to_order'
			| '2020_2026'
			| '2010_2019'
			| '2007_2009'
			| 'before_2007'
			| '2000_2006'
			| '1990s'
			| '1980s'
			| '1970s'
			| '1960s'
			| '1950s'
			| '1940s'
			| '1930s'
			| '1920s'
			| '1910s'
			| '1900s'
			| '1800s'
			| '1700s'
			| 'before_1700';
		/** The numerical taxonomy ID of the listing. See [SellerTaxonomy](/documentation/reference#tag/SellerTaxonomy) and [BuyerTaxonomy](/documentation/reference#tag/BuyerTaxonomy) for more information. */
		taxonomy_id: number;
		/** The numeric ID of the [shipping profile](/documentation/reference#operation/getShopShippingProfile) associated with the listing. Required when listing type is `physical`. */
		shipping_profile_id?: number | null;
		/** The numeric ID of the [Return Policy](/documentation/reference#operation/getShopReturnPolicies). */
		return_policy_id?: number | null;
		/** A list of material strings for materials used in the product. Valid materials strings contain only letters, numbers, and whitespace characters. (regex: /[^\p{L}\p{Nd}\p{Zs}]/u) Default value is null. */
		materials?: Array<string> | null;
		/** The numeric ID of the [shop section](/documentation/reference#tag/Shop-Section) for this listing. Default value is null. */
		shop_section_id?: number | null;
		/** The minimum number of days required to process this listing. Default value is null. */
		processing_min?: number | null;
		/** The maximum number of days required to process this listing. Default value is null. */
		processing_max?: number | null;
		/** The numeric ID of the [processing profile](/documentation/reference#operation/getShopReadinessStateDefinition) associated with the listing. Returned only when the listing is `active` and of type `physical`, and the endpoint is either shop-scoped (path contains `shop_id`) or a single-listing… */
		readiness_state_id?: number | null;
		/** A comma-separated list of tag strings for the listing. When creating or updating a listing, valid tag strings contain only letters, numbers, whitespace characters, -, ', ™, ©, and ®. (regex: /[^\p{L}\p{Nd}\p{Zs}\-'™©®]/u) Default value is null. */
		tags?: Array<string> | null;
		/** An array of style strings for this listing, each of which is free-form text string such as "Formal", or "Steampunk". When creating or updating a listing, the listing may have up to two styles. Valid style strings contain only letters, numbers, and whitespace characters. (regex:… */
		styles?: Array<string> | null;
		/** The numeric weight of the product measured in units set in 'item_weight_unit'. Default value is null. If set, the value must be greater than 0. */
		item_weight?: number | null;
		/** The numeric length of the product measured in units set in 'item_dimensions_unit'. Default value is null. If set, the value must be greater than 0. */
		item_length?: number | null;
		/** The numeric width of the product measured in units set in 'item_dimensions_unit'. Default value is null. If set, the value must be greater than 0. */
		item_width?: number | null;
		/** The numeric height of the product measured in units set in 'item_dimensions_unit'. Default value is null. If set, the value must be greater than 0. */
		item_height?: number | null;
		/** A string defining the units used to measure the weight of the product. Default value is null. */
		item_weight_unit?: 'oz' | 'lb' | 'g' | 'kg' | null;
		/** A string defining the units used to measure the dimensions of the product. Default value is null. */
		item_dimensions_unit?:
			| 'in'
			| 'ft'
			| 'mm'
			| 'cm'
			| 'm'
			| 'yd'
			| 'inches'
			| null;
		/** An array of unique IDs of production partner ids. */
		production_partner_ids?: Array<number> | null;
		/** An array of numeric image IDs of the images in a listing, which can include up to 20 images. */
		image_ids?: Array<number> | null;
		/** The brand or trademark name for the EU commercial guarantee (required under GPSR/ECGT for eligible EU traders). Maximum 25 characters. See the [Etsy Seller Handbook](https://help.etsy.com/hc/articles/43191692248343) for details. If any one of ecgt_garan_brand, ecgt_garan_model, ecgt_garan_years,… */
		ecgt_garan_brand?: string | null;
		/** Duration of the EU commercial guarantee in whole years (minimum 3, maximum 99). Required together with ecgt_garan_brand, ecgt_garan_model, and ecgt_garan_guarantee_details. Silently ignored for digital listings and for sellers who are not eligible EU traders. */
		ecgt_garan_years?: number | null;
		/** The product model or reference number for the EU commercial guarantee label. Maximum 20 characters. Required together with ecgt_garan_brand, ecgt_garan_years, and ecgt_garan_guarantee_details. Silently ignored for digital listings and for sellers who are not eligible EU traders. */
		ecgt_garan_model?: string | null;
		/** Free-text description of the EU commercial guarantee terms and coverage. Maximum 255 characters. Required together with ecgt_garan_brand, ecgt_garan_model, and ecgt_garan_years. Silently ignored for digital listings and for sellers who are not eligible EU traders. */
		ecgt_garan_guarantee_details?: string | null;
		/** Free-text details of any additional commercial guarantee or warranty beyond the primary EU commercial guarantee. Maximum 255 characters. Silently ignored for digital listings and for sellers who are not eligible EU traders. */
		ecgt_other_commercial_guarantee_details?: string | null;
		/** After-sales service, repairability, or eco-friendly delivery information required under EU GPSR/ECGT regulations. Maximum 255 characters. Silently ignored for digital listings and for sellers who are not eligible EU traders. */
		ecgt_after_sales_service_info?: string | null;
		/** Details of software update availability and the duration of such updates, as required under EU ECGT regulations for digital content. Maximum 255 characters. Silently ignored for physical listings and for sellers who are not eligible EU traders. */
		ecgt_software_update_details?: string | null;
		/** Who the manufacturer of this product is, for GPSR (EU General Product Safety Regulation) purposes. Either `seller` (your shop is the manufacturer) or `economic_operator` (a manufacturer record from the [Shop Economic Operators](/documentation/reference#tag/Shop-Economic-Operators) endpoints,… */
		gpsr_manufacturer_type?: 'seller' | 'economic_operator' | null;
		/** The `economic_operator_id` of the manufacturer, from the [Shop Economic Operators](/documentation/reference#tag/Shop-Economic-Operators) endpoints. Required when `gpsr_manufacturer_type` is `economic_operator`, and rejected when the type is anything else. The operator must belong to this shop… */
		gpsr_manufacturer_id?: number | null;
		/** Who the EU responsible person for this product is, for GPSR purposes. Either `seller` (your shop; only valid when the shop's legal address, or the address on file, is in the European Union) or `economic_operator` (a record from the [Shop Economic… */
		gpsr_responsible_person_type?: 'seller' | 'economic_operator' | null;
		/** The `economic_operator_id` of the EU responsible person, from the [Shop Economic Operators](/documentation/reference#tag/Shop-Economic-Operators) endpoints. Required when `gpsr_responsible_person_type` is `economic_operator`, and rejected when the type is anything else. The operator must belong… */
		gpsr_responsible_person_id?: number | null;
		/** An optional serial number, batch number, or lot identifier that lets the product be traced for GPSR purposes. Maximum 255 characters. Send `null` to clear. */
		gpsr_serial_number?: string | null;
		/** Optional free-text safety warnings and safety information for the product regarding GPSR purposes, shown to buyers as product safety information on the listing page (for example age restrictions, choking hazards, or care and handling instructions). Maximum 102,400 characters. Send `null` to clear. */
		gpsr_safety_warnings?: string | null;
		/** When true, tags the listing as a supply product, else indicates that it's a finished product. Helps buyers locate the listing under the Supplies heading. Requires 'who_made' and 'when_made'. */
		is_supply?: boolean;
		/** When true, a buyer may contact the seller for a customized order. The default value is true when a shop accepts custom orders. Does not apply to shops that do not accept custom orders. */
		is_customizable?: boolean;
		/** When true, renews a listing for four months upon expiration. */
		should_auto_renew?: boolean;
		/** When true, applicable [shop](/documentation/reference#tag/Shop) tax rates apply to this listing at checkout. */
		is_taxable?: boolean;
		/** An enumerated type string that indicates whether the listing is physical or a digital download. */
		type?: 'physical' | 'download' | 'both';
	};
	'listings.delete': {
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
	};
	'listings.get': {
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** An enumerated string that attaches a valid association. Acceptable inputs are 'Shop', 'Images', 'User', 'Translations', 'Videos', 'Personalization' and 'BuyerPrice'. */
		includes?: Array<
			| 'Images'
			| 'Shop'
			| 'User'
			| 'Translations'
			| 'Videos'
			| 'Personalization'
			| 'BuyerPrice'
		>;
		/** The IETF language tag for the language of this translation. Ex: `de`, `en`, `es`, `fr`, `it`, `ja`, `nl`, `pl`, `pt`. */
		language?: string;
		/** This parameter will include in the response a suggested title for the listing, if one is available. Since suggestions are only available to the listing's owner, client must submit an oauth_access_token scoped to the owner of the listing. */
		allow_suggested_title?: boolean;
	};
	'listings.getMany': {
		/** The list of numeric IDS for the listings in a specific Etsy shop. */
		listing_ids: Array<number>;
		/** An enumerated string that attaches a valid association. Acceptable inputs are 'Shop', 'Images', 'User', 'Translations', 'Videos', 'Personalization' and 'BuyerPrice'. */
		includes?: Array<
			| 'Images'
			| 'Shop'
			| 'User'
			| 'Translations'
			| 'Videos'
			| 'Personalization'
			| 'BuyerPrice'
		>;
		/** This parameter is needed to enable new parameters and response values related to processing profiles. */
		legacy?: boolean;
		/** The ISO 4217 alphabetic currency code (e.g., EUR, MXN) for price conversion. If provided, the listing price will be converted to this currency. */
		currency?: string;
		/** The ISO 3166-1 alpha-2 country code (e.g., GB, DE). Used for buyer-facing price calculations (VAT, inclusive shipping). Does not filter listings. */
		buyer_country?: string;
	};
	'listings.getManyInventory': {
		/** The list of numeric IDS for the listings in a specific Etsy shop. */
		listing_ids: Array<number>;
	};
	'listings.getManyShipping': {
		/** The list of numeric IDS for the listings in a specific Etsy shop. */
		listing_ids: Array<number>;
	};
	'listings.listActive': {
		/** The maximum number of results to return. */
		limit?: number;
		/** The number of records to skip before selecting the first result. */
		offset?: number;
		/** Search term or phrase that must appear in all results. */
		keywords?: string;
		/** The value to sort a search result of listings on. NOTES: a) `sort_on` only works when combined with one of the search options (keywords, region, etc.). b) when using `score` the returned results will always be in _descending_ order, regardless of the `sort_order` parameter. */
		sort_on?: 'created' | 'price' | 'updated' | 'score';
		/** The ascending(up) or descending(down) order to sort listings by. NOTE: sort_order only works when combined with one of the search options (keywords, region, etc.). */
		sort_order?: 'asc' | 'ascending' | 'desc' | 'descending' | 'up' | 'down';
		/** The minimum price of listings to be returned by a search result. */
		min_price?: number;
		/** The maximum price of listings to be returned by a search result. */
		max_price?: number;
		/** The numerical taxonomy ID of the listing. See [SellerTaxonomy](/documentation/reference#tag/SellerTaxonomy) and [BuyerTaxonomy](/documentation/reference#tag/BuyerTaxonomy) for more information. */
		taxonomy_id?: number;
		/** Filters by shop location. If location cannot be parsed, Etsy responds with an error. */
		shop_location?: string;
		/** When true, filters out mature/adult content from search results. */
		is_safe?: boolean;
		/** The ISO 4217 alphabetic currency code (e.g., EUR, MXN) for price conversion. If provided, the listing price will be converted to this currency. */
		currency?: string;
		/** The ISO 3166-1 alpha-2 country code (e.g., DE, MX). Filters results to listings that ship to this country. */
		buyer_country?: string;
	};
	'listings.listActiveByShop': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The maximum number of results to return. */
		limit?: number;
		/** The value to sort a search result of listings on. NOTES: a) `sort_on` only works when combined with one of the search options (keywords, region, etc.). b) when using `score` the returned results will always be in _descending_ order, regardless of the `sort_order` parameter. */
		sort_on?: 'created' | 'price' | 'updated' | 'score';
		/** The ascending(up) or descending(down) order to sort listings by. NOTE: sort_order only works when combined with one of the search options (keywords, region, etc.). */
		sort_order?: 'asc' | 'ascending' | 'desc' | 'descending' | 'up' | 'down';
		/** The number of records to skip before selecting the first result. */
		offset?: number;
		/** Search term or phrase that must appear in all results. */
		keywords?: string;
	};
	'listings.listByReceipt': {
		/** The numeric ID for the [receipt](/documentation/reference#tag/Shop-Receipt) associated to this transaction. */
		receipt_id: number;
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The maximum number of results to return. */
		limit?: number;
		/** The number of records to skip before selecting the first result. */
		offset?: number;
		/** This parameter is needed to enable new parameters and response values related to processing profiles. */
		legacy?: boolean;
	};
	'listings.listByReturnPolicy': {
		/** The numeric ID of the [Return Policy](/documentation/reference#operation/getShopReturnPolicies). */
		return_policy_id: number;
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** This parameter is needed to enable new parameters and response values related to processing profiles. */
		legacy?: boolean;
	};
	'listings.listBySections': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** A list of numeric IDS for all sections in a specific Etsy shop. */
		shop_section_ids: Array<number>;
		/** The maximum number of results to return. */
		limit?: number;
		/** The number of records to skip before selecting the first result. */
		offset?: number;
		/** The value to sort a search result of listings on. NOTES: a) `sort_on` only works when combined with one of the search options (keywords, region, etc.). b) when using `score` the returned results will always be in _descending_ order, regardless of the `sort_order` parameter. */
		sort_on?: 'created' | 'price' | 'updated' | 'score';
		/** The ascending(up) or descending(down) order to sort listings by. NOTE: sort_order only works when combined with one of the search options (keywords, region, etc.). */
		sort_order?: 'asc' | 'ascending' | 'desc' | 'descending' | 'up' | 'down';
		/** This parameter is needed to enable new parameters and response values related to processing profiles. */
		legacy?: boolean;
	};
	'listings.listByShop': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** When _updating_ a listing, this value can be either `active` or `inactive`. Note: Setting a `draft` listing to `active` will also publish the listing on etsy.com and requires that the listing have an image set. Setting a `sold_out` listing to active will update the quantity to 1 and renew the… */
		state?:
			| 'active'
			| 'inactive'
			| 'sold_out'
			| 'draft'
			| 'removed'
			| 'expired';
		/** The maximum number of results to return. */
		limit?: number;
		/** The number of records to skip before selecting the first result. */
		offset?: number;
		/** The value to sort a search result of listings on. NOTES: a) `sort_on` only works when combined with one of the search options (keywords, region, etc.). b) when using `score` the returned results will always be in _descending_ order, regardless of the `sort_order` parameter. */
		sort_on?: 'created' | 'price' | 'updated' | 'score';
		/** The ascending(up) or descending(down) order to sort listings by. NOTE: sort_order only works when combined with one of the search options (keywords, region, etc.). */
		sort_order?: 'asc' | 'ascending' | 'desc' | 'descending' | 'up' | 'down';
		/** An enumerated string that attaches a valid association. Acceptable inputs are 'Shipping', 'Shop', 'Images', 'User', 'Translations', 'Videos', 'Inventory' and 'Personalization'. */
		includes?: Array<
			| 'Shipping'
			| 'Images'
			| 'Shop'
			| 'User'
			| 'Translations'
			| 'Inventory'
			| 'Videos'
			| 'Personalization'
			| 'BuyerPrice'
		>;
	};
	'listings.listFeaturedByShop': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The maximum number of results to return. */
		limit?: number;
		/** The number of records to skip before selecting the first result. */
		offset?: number;
		/** This parameter is needed to enable new parameters and response values related to processing profiles. */
		legacy?: boolean;
	};
	'listings.update': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** An array of numeric image IDs of the images in a listing, which can include up to 20 images. */
		image_ids?: Array<number>;
		/** The listing's title string. When creating or updating a listing, valid title strings contain only letters, numbers, punctuation marks, mathematical symbols, whitespace characters, ™, ©, and ®. (regex: /[^\p{L}\p{Nd}\p{P}\p{Sm}\p{Zs}™©®]/u) You can only use the %, :, & and + characters once each. */
		title?: string;
		/** A description string of the product for sale in the listing. */
		description?: string;
		/** A list of material strings for materials used in the product. Valid materials strings contain only letters, numbers, and whitespace characters. (regex: /[^\p{L}\p{Nd}\p{Zs}]/u) Default value is null. */
		materials?: Array<string> | null;
		/** When true, renews a listing for four months upon expiration. */
		should_auto_renew?: boolean;
		/** The numeric ID of the [shipping profile](/documentation/reference#operation/getShopShippingProfile) associated with the listing. Required when listing type is `physical`. */
		shipping_profile_id?: number | null;
		/** The numeric ID of the [Return Policy](/documentation/reference#operation/getShopReturnPolicies). Required for active physical listings. This requirement does not apply to listings of EU-based shops. */
		return_policy_id?: number | null;
		/** The numeric ID of the [shop section](/documentation/reference#tag/Shop-Section) for this listing. Default value is null. */
		shop_section_id?: number | null;
		/** The numeric weight of the product measured in units set in 'item_weight_unit'. Default value is null. If set, the value must be greater than 0. */
		item_weight?: number | null;
		/** The numeric length of the product measured in units set in 'item_dimensions_unit'. Default value is null. If set, the value must be greater than 0. */
		item_length?: number | null;
		/** The numeric width of the product measured in units set in 'item_dimensions_unit'. Default value is null. If set, the value must be greater than 0. */
		item_width?: number | null;
		/** The numeric height of the product measured in units set in 'item_dimensions_unit'. Default value is null. If set, the value must be greater than 0. */
		item_height?: number | null;
		/** A string defining the units used to measure the weight of the product. Default value is null. */
		item_weight_unit?: '' | 'oz' | 'lb' | 'g' | 'kg' | null;
		/** A string defining the units used to measure the dimensions of the product. Default value is null. */
		item_dimensions_unit?:
			| ''
			| 'in'
			| 'ft'
			| 'mm'
			| 'cm'
			| 'm'
			| 'yd'
			| 'inches'
			| null;
		/** When true, applicable [shop](/documentation/reference#tag/Shop) tax rates apply to this listing at checkout. */
		is_taxable?: boolean;
		/** The numerical taxonomy ID of the listing. See [SellerTaxonomy](/documentation/reference#tag/SellerTaxonomy) and [BuyerTaxonomy](/documentation/reference#tag/BuyerTaxonomy) for more information. */
		taxonomy_id?: number;
		/** A comma-separated list of tag strings for the listing. When creating or updating a listing, valid tag strings contain only letters, numbers, whitespace characters, -, ', ™, ©, and ®. (regex: /[^\p{L}\p{Nd}\p{Zs}\-'™©®]/u) Default value is null. */
		tags?: Array<string> | null;
		/** An enumerated string indicating who made the product. Helps buyers locate the listing under the Handmade heading. Requires 'is_supply' and 'when_made'. */
		who_made?: 'i_did' | 'someone_else' | 'collective';
		/** An enumerated string for the era in which the maker made the product in this listing. Helps buyers locate the listing under the Vintage heading. Requires 'is_supply' and 'who_made'. */
		when_made?:
			| 'made_to_order'
			| '2020_2026'
			| '2010_2019'
			| '2007_2009'
			| 'before_2007'
			| '2000_2006'
			| '1990s'
			| '1980s'
			| '1970s'
			| '1960s'
			| '1950s'
			| '1940s'
			| '1930s'
			| '1920s'
			| '1910s'
			| '1900s'
			| '1800s'
			| '1700s'
			| 'before_1700';
		/** When _updating_ a listing, this value can be either `active` or `inactive`. Note: Setting a `draft` listing to `active` will also publish the listing on etsy.com and requires that the listing have an image set. Setting a `sold_out` listing to active will update the quantity to 1 and renew the… */
		state?: 'active' | 'inactive';
		/** When true, tags the listing as a supply product, else indicates that it's a finished product. Helps buyers locate the listing under the Supplies heading. Requires 'who_made' and 'when_made'. */
		is_supply?: boolean;
		/** An array of unique IDs of production partner ids. */
		production_partner_ids?: Array<number> | null;
		/** An enumerated type string that indicates whether the listing is physical or a digital download. */
		type?: 'physical' | 'download' | 'both' | null;
		/** The brand or trademark name for the EU commercial guarantee (required under GPSR/ECGT for eligible EU traders). Maximum 25 characters. See the [Etsy Seller Handbook](https://help.etsy.com/hc/articles/43191692248343) for details. If any one of ecgt_garan_brand, ecgt_garan_model, ecgt_garan_years,… */
		ecgt_garan_brand?: string | null;
		/** Duration of the EU commercial guarantee in whole years (minimum 3, maximum 99). Required together with ecgt_garan_brand, ecgt_garan_model, and ecgt_garan_guarantee_details. Silently ignored for digital listings and for sellers who are not eligible EU traders. */
		ecgt_garan_years?: number | null;
		/** The product model or reference number for the EU commercial guarantee label. Maximum 20 characters. Required together with ecgt_garan_brand, ecgt_garan_years, and ecgt_garan_guarantee_details. Silently ignored for digital listings and for sellers who are not eligible EU traders. */
		ecgt_garan_model?: string | null;
		/** Free-text description of the EU commercial guarantee terms and coverage. Maximum 255 characters. Required together with ecgt_garan_brand, ecgt_garan_model, and ecgt_garan_years. Silently ignored for digital listings and for sellers who are not eligible EU traders. */
		ecgt_garan_guarantee_details?: string | null;
		/** Free-text details of any additional commercial guarantee or warranty beyond the primary EU commercial guarantee. Maximum 255 characters. Silently ignored for digital listings and for sellers who are not eligible EU traders. */
		ecgt_other_commercial_guarantee_details?: string | null;
		/** After-sales service, repairability, or eco-friendly delivery information required under EU GPSR/ECGT regulations. Maximum 255 characters. Silently ignored for digital listings and for sellers who are not eligible EU traders. */
		ecgt_after_sales_service_info?: string | null;
		/** Details of software update availability and the duration of such updates, as required under EU ECGT regulations for digital content. Maximum 255 characters. Silently ignored for physical listings and for sellers who are not eligible EU traders. */
		ecgt_software_update_details?: string | null;
		/** Who the manufacturer of this product is, for GPSR (EU General Product Safety Regulation) purposes. Either `seller` (your shop is the manufacturer) or `economic_operator` (a manufacturer record from the [Shop Economic Operators](/documentation/reference#tag/Shop-Economic-Operators) endpoints,… */
		gpsr_manufacturer_type?: 'seller' | 'economic_operator' | null;
		/** The `economic_operator_id` of the manufacturer, from the [Shop Economic Operators](/documentation/reference#tag/Shop-Economic-Operators) endpoints. Required when `gpsr_manufacturer_type` is `economic_operator`, and rejected when the type is anything else. The operator must belong to this shop… */
		gpsr_manufacturer_id?: number | null;
		/** Who the EU responsible person for this product is, for GPSR purposes. Either `seller` (your shop; only valid when the shop's legal address, or the address on file, is in the European Union) or `economic_operator` (a record from the [Shop Economic… */
		gpsr_responsible_person_type?: 'seller' | 'economic_operator' | null;
		/** The `economic_operator_id` of the EU responsible person, from the [Shop Economic Operators](/documentation/reference#tag/Shop-Economic-Operators) endpoints. Required when `gpsr_responsible_person_type` is `economic_operator`, and rejected when the type is anything else. The operator must belong… */
		gpsr_responsible_person_id?: number | null;
		/** An optional serial number, batch number, or lot identifier that lets the product be traced for GPSR purposes. Maximum 255 characters. Send `null` to clear. */
		gpsr_serial_number?: string | null;
		/** Optional free-text safety warnings and safety information for the product regarding GPSR purposes, shown to buyers as product safety information on the listing page (for example age restrictions, choking hazards, or care and handling instructions). Maximum 102,400 characters. Send `null` to clear. */
		gpsr_safety_warnings?: string | null;
	};
	'payments.list': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** A comma-separated array of Payment IDs numbers. */
		payment_ids: Array<number>;
	};
	'payments.listByLedgerEntries': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		ledger_entry_ids: Array<number>;
	};
	'payments.listByReceipt': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [receipt](/documentation/reference#tag/Shop-Receipt) associated to this transaction. */
		receipt_id: number;
	};
	'productionPartners.list': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
	};
	'readinessStates.create': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The readiness state of a product: \"1\" means \"ready_to_ship\", and \"2\" means \"made_to_order\" */
		readiness_state: 'ready_to_ship' | 'made_to_order';
		/** The minimum number of days or weeks for processing a specific product. */
		min_processing_time: number;
		/** The maximum number of days or weeks for processing a specific product. */
		max_processing_time: number;
		/** The unit used to represent how long a processing time is. A week is equivalent to how many days the seller works per week as stated in their processing schedule. If none is provided, the unit is set to \"days\". */
		processing_time_unit?: 'days' | 'weeks';
	};
	'readinessStates.delete': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [processing profile](/documentation/reference#operation/getShopReadinessStateDefinition) associated with the listing. Returned only when the listing is `active` and of type `physical`, and the endpoint is either shop-scoped (path contains `shop_id`) or a single-listing… */
		readiness_state_definition_id: number;
	};
	'readinessStates.get': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [processing profile](/documentation/reference#operation/getShopReadinessStateDefinition) associated with the listing. Returned only when the listing is `active` and of type `physical`, and the endpoint is either shop-scoped (path contains `shop_id`) or a single-listing… */
		readiness_state_definition_id: number;
	};
	'readinessStates.list': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The maximum number of results to return. */
		limit?: number;
		/** The number of records to skip before selecting the first result. */
		offset?: number;
	};
	'readinessStates.update': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [processing profile](/documentation/reference#operation/getShopReadinessStateDefinition) associated with the listing. Returned only when the listing is `active` and of type `physical`, and the endpoint is either shop-scoped (path contains `shop_id`) or a single-listing… */
		readiness_state_definition_id: number;
		/** The readiness state of a product: \"1\" means \"ready_to_ship\", and \"2\" means \"made_to_order\" */
		readiness_state?: 'ready_to_ship' | 'made_to_order';
		/** The minimum number of days or weeks for processing a specific product. */
		min_processing_time?: number;
		/** The maximum number of days or weeks for processing a specific product. */
		max_processing_time?: number;
		/** The unit used to represent how long a processing time is. A week is equivalent to how many days the seller works per week as stated in their processing schedule. If none is provided, the unit is set to \"days\". */
		processing_time_unit?: 'days' | 'weeks';
	};
	'receipts.createShipment': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The receipt to submit tracking for. */
		receipt_id: number;
		/** This parameter needed to enable new parameters and response values related to processing profiles. */
		legacy?: boolean;
		/** The tracking code for this receipt. */
		tracking_code?: string;
		/** The carrier name for this receipt. */
		carrier_name?: string;
		/** If true, the shipping notification will be sent to the seller as well */
		send_bcc?: boolean;
		/** Message to include in notification to the buyer. */
		note_to_buyer?: string;
		/** The service level of postal or carrier service selected for the shipment (e.g., First-Class, Priority, Ground, Express). */
		mail_class?: string | null;
		/** The total weight of the package. */
		weight?: number | null;
		/** Unit of measurement used for package weight (oz, grams, etc.). */
		weight_units?: string | null;
		/** Longest side of the package. */
		length?: number | null;
		/** Second longest side of the package. */
		width?: number | null;
		/** Third longest side of the package. */
		height?: number | null;
		/** Unit of measurement used for package dimensions (in, cm...). */
		dimension_units?: string | null;
		/** The purchase price the seller paid for the shipping label. */
		shipping_label_cost?: number | null;
		/** The currency in which the shipping label was purchased. */
		shipping_label_currency?: string | null;
		/** A flag indicating if the shipment is tied to a revenue share agreement between Etsy and the vendor. Accepted values are "1" for true and "0" for false. */
		revenue_eligibility?: string | null;
		/** Where the package ships from. */
		ship_from_country?: string | null;
		/** Package destination. */
		ship_to_country?: string | null;
		/** The specific incoterm (e.g., DDU, DDP) designated for the shipment. */
		incoterm?: string | null;
		/** Contains custom data like country of origin, declared value and HS code. */
		customs_data?: Array<{
			/** The country in which the goods originate from. */
			country_of_origin: string | null;
			/** The commercial value of the goods. */
			declared_value: number | null;
			/** The standardized global system (Harmonized System) for classifying traded products. */
			HS_code: string | null;
		}> | null;
		/** The estimated or actual amount of import duties and taxes assessed by customs for the shipment. */
		duty_amount?: number | null;
		/** The currency in which the duty was paid. */
		duty_currency?: string | null;
		/** The date package was shipped. */
		ship_date?: string | null;
	};
	'receipts.get': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [receipt](/documentation/reference#tag/Shop-Receipt) associated to this transaction. */
		receipt_id: number;
		/** This parameter needed to enable new parameters and response values related to processing profiles. */
		legacy?: boolean;
	};
	'receipts.list': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The earliest unix timestamp for when a record was created. */
		min_created?: number;
		/** The latest unix timestamp for when a record was created. */
		max_created?: number;
		/** The earliest unix timestamp for when a record last changed. */
		min_last_modified?: number;
		/** The latest unix timestamp for when a record last changed. */
		max_last_modified?: number;
		/** The maximum number of results to return. */
		limit?: number;
		/** The number of records to skip before selecting the first result. */
		offset?: number;
		/** The value to sort a search result of listings on. */
		sort_on?: 'created' | 'updated' | 'receipt_id';
		/** The ascending(up) or descending(down) order to sort receipts by. */
		sort_order?: 'asc' | 'ascending' | 'desc' | 'descending' | 'up' | 'down';
		/** When `true`, returns receipts where the seller has received payment for the receipt. When `false`, returns receipts where payment has not been received. */
		was_paid?: boolean | null;
		/** When `true`, returns receipts where the seller shipped the product(s) in this receipt. When `false`, returns receipts where shipment has not been set. */
		was_shipped?: boolean | null;
		/** When `true`, returns receipts that have been marked as delivered. When `false`, returns receipts where shipment has not been marked as delivered. */
		was_delivered?: boolean | null;
		/** When `true`, the endpoint will only return the canceled receipts. When `false`, the endpoint will only return non-canceled receipts. */
		was_canceled?: boolean | null;
		/** This parameter needed to enable new parameters and response values related to processing profiles. */
		legacy?: boolean;
	};
	'receipts.update': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [receipt](/documentation/reference#tag/Shop-Receipt) associated to this transaction. */
		receipt_id: number;
		/** This parameter needed to enable new parameters and response values related to processing profiles. */
		legacy?: boolean;
		/** When `true`, returns receipts where the seller shipped the product(s) in this receipt. When `false`, returns receipts where shipment has not been set. */
		was_shipped?: boolean | null;
		/** When `true`, returns receipts where the seller has received payment for the receipt. When `false`, returns receipts where payment has not been received. */
		was_paid?: boolean | null;
	};
	'returnPolicies.consolidate': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [Return Policy](/documentation/reference#operation/getShopReturnPolicies). */
		source_return_policy_id: number;
		/** The numeric ID of the [Return Policy](/documentation/reference#operation/getShopReturnPolicies). */
		destination_return_policy_id: number;
	};
	'returnPolicies.create': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		accepts_returns: boolean;
		accepts_exchanges: boolean;
		/** The deadline for the Return Policy, measured in days. The value must be one of the following: [7, 14, 21, 30, 45, 60, 90]. */
		return_deadline?: number | null;
	};
	'returnPolicies.delete': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [Return Policy](/documentation/reference#operation/getShopReturnPolicies). */
		return_policy_id: number;
	};
	'returnPolicies.get': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [Return Policy](/documentation/reference#operation/getShopReturnPolicies). */
		return_policy_id: number;
	};
	'returnPolicies.list': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
	};
	'returnPolicies.update': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [Return Policy](/documentation/reference#operation/getShopReturnPolicies). */
		return_policy_id: number;
		accepts_returns: boolean;
		accepts_exchanges: boolean;
		/** The deadline for the Return Policy, measured in days. The value must be one of the following: [7, 14, 21, 30, 45, 60, 90]. */
		return_deadline?: number | null;
	};
	'reviews.listByListing': {
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** The maximum number of results to return. */
		limit?: number;
		/** The number of records to skip before selecting the first result. */
		offset?: number;
		/** The earliest unix timestamp for when a record was created. */
		min_created?: number | null;
		/** The latest unix timestamp for when a record was created. */
		max_created?: number | null;
	};
	'reviews.listByShop': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The maximum number of results to return. */
		limit?: number;
		/** The number of records to skip before selecting the first result. */
		offset?: number;
		/** The earliest unix timestamp for when a record was created. */
		min_created?: number | null;
		/** The latest unix timestamp for when a record was created. */
		max_created?: number | null;
	};
	'sellerTaxonomy.listNodes': Record<string, never>;
	'sellerTaxonomy.listProperties': {
		/** The unique numeric ID of an Etsy taxonomy node, which is a metadata category for listings organized into the seller taxonomy hierarchy tree. For example, the "shoes" taxonomy node (ID: 1429, level: 1) is higher in the hierarchy than "girls' shoes" (ID: 1440, level: 2). The taxonomy nodes… */
		taxonomy_id: number;
		/** When `true`, returns properties that support variations. When `false`, returns properties that do not support variations. */
		supports_variations?: boolean | null;
		/** When `true`, returns properties that support attributes. When `false`, returns properties that do not support attributes. */
		supports_attributes?: boolean | null;
	};
	'shippingCarriers.list': {
		/** The ISO code of the country from which the listing ships. */
		origin_country_iso: string;
	};
	'shippingProfiles.create': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The name string of this shipping profile. */
		title: string;
		/** The ISO code of the country from which the listing ships. */
		origin_country_iso: string;
		/** The cost of shipping to this country/region alone, measured in the store's default currency. */
		primary_cost: number;
		/** The cost of shipping to this country/region with another item, measured in the store's default currency. */
		secondary_cost: number;
		/** The minimum time required to process to ship listings with this shipping profile. */
		min_processing_time?: number;
		/** The maximum processing time the listing needs to ship. */
		max_processing_time?: number;
		/** The unit used to represent how long a processing time is. A week is equivalent to the set processing schedule (default to 5 business days). If none is provided, the unit is set to "business_days". */
		processing_time_unit?: 'business_days' | 'weeks';
		/** The ISO code of the country to which the listing ships. If null, request sets destination to destination_region. Required if destination_region is null or not provided. */
		destination_country_iso?: string;
		/** The code of the region to which the listing ships. A region represents a set of countries. Supported regions are Europe Union and Non-Europe Union (countries in Europe not in EU). If `none`, request sets destination to destination_country_iso. Required if destination_country_iso is null or not… */
		destination_region?: 'eu' | 'non_eu' | 'none';
		/** The postal code string (not necessarily a number) for the location from which the listing ships. Required if the `origin_country_iso` supports postal codes. See the [Fulfillment Tutorial docs](https://developer.etsy.com/documentation/tutorials/fulfillment/#countries-requiring-postal-codes) for… */
		origin_postal_code?: string;
		/** The unique ID of a supported shipping carrier, which is used to calculate an Estimated Delivery Date. **Required with `mail_class`** if `min_delivery_days` and `max_delivery_days` are null. */
		shipping_carrier_id?: number;
		/** The unique ID string of a shipping carrier's mail class, which is used to calculate an estimated delivery date. **Required with `shipping_carrier_id`** if `min_delivery_days` and `max_delivery_days` are null. */
		mail_class?: string;
		/** The minimum number of business days a buyer can expect to wait to receive their purchased item once it has shipped. **Required with `max_delivery_days`** if `mail_class` is null. */
		min_delivery_days?: number;
		/** The maximum number of business days a buyer can expect to wait to receive their purchased item once it has shipped. **Required with `min_delivery_days`** if `mail_class` is null. */
		max_delivery_days?: number;
	};
	'shippingProfiles.createDestination': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [shipping profile](/documentation/reference#operation/getShopShippingProfile) associated with the listing. Required when listing type is `physical`. */
		shipping_profile_id: number;
		/** The cost of shipping to this country/region alone, measured in the store's default currency. */
		primary_cost: number;
		/** The cost of shipping to this country/region with another item, measured in the store's default currency. */
		secondary_cost: number;
		/** The ISO code of the country to which the listing ships. If null, request sets destination to destination_region. Required if destination_region is null or not provided. */
		destination_country_iso?: string;
		/** The code of the region to which the listing ships. A region represents a set of countries. Supported regions are Europe Union and Non-Europe Union (countries in Europe not in EU). If `none`, request sets destination to destination_country_iso. Required if destination_country_iso is null or not… */
		destination_region?: 'eu' | 'non_eu' | 'none';
		/** The unique ID of a supported shipping carrier, which is used to calculate an Estimated Delivery Date. **Required with `mail_class`** if `min_delivery_days` and `max_delivery_days` are null. */
		shipping_carrier_id?: number;
		/** The unique ID string of a shipping carrier's mail class, which is used to calculate an estimated delivery date. **Required with `shipping_carrier_id`** if `min_delivery_days` and `max_delivery_days` are null. */
		mail_class?: string;
		/** The minimum number of business days a buyer can expect to wait to receive their purchased item once it has shipped. **Required with `max_delivery_days`** if `mail_class` is null. */
		min_delivery_days?: number;
		/** The maximum number of business days a buyer can expect to wait to receive their purchased item once it has shipped. **Required with `min_delivery_days`** if `mail_class` is null. */
		max_delivery_days?: number;
	};
	'shippingProfiles.createUpgrade': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [shipping profile](/documentation/reference#operation/getShopShippingProfile) associated with the listing. Required when listing type is `physical`. */
		shipping_profile_id: number;
		/** The type of the shipping upgrade. Domestic (0) or international (1). */
		type: 0 | 1;
		/** Name for the shipping upgrade shown to shoppers at checkout, e.g. USPS Priority. */
		upgrade_name: string;
		/** Additional cost of adding the shipping upgrade. */
		price: number;
		/** Additional cost of adding the shipping upgrade for each additional item. */
		secondary_price: number;
		/** The unique ID of a supported shipping carrier, which is used to calculate an Estimated Delivery Date. **Required with `mail_class`** if `min_delivery_days` and `max_delivery_days` are null. */
		shipping_carrier_id?: number;
		/** The unique ID string of a shipping carrier's mail class, which is used to calculate an estimated delivery date. **Required with `shipping_carrier_id`** if `min_delivery_days` and `max_delivery_days` are null. */
		mail_class?: string;
		/** The minimum number of business days a buyer can expect to wait to receive their purchased item once it has shipped. **Required with `max_delivery_days`** if `mail_class` is null. */
		min_delivery_days?: number;
		/** The maximum number of business days a buyer can expect to wait to receive their purchased item once it has shipped. **Required with `min_delivery_days`** if `mail_class` is null. */
		max_delivery_days?: number;
	};
	'shippingProfiles.delete': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [shipping profile](/documentation/reference#operation/getShopShippingProfile) associated with the listing. Required when listing type is `physical`. */
		shipping_profile_id: number;
	};
	'shippingProfiles.deleteDestination': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [shipping profile](/documentation/reference#operation/getShopShippingProfile) associated with the listing. Required when listing type is `physical`. */
		shipping_profile_id: number;
		/** The numeric ID of the shipping profile destination in the [shipping profile](/documentation/reference#tag/Shop-ShippingProfile) associated with the listing. */
		shipping_profile_destination_id: number;
	};
	'shippingProfiles.deleteUpgrade': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the shipping profile. */
		shipping_profile_id: number;
		/** The numeric ID that is associated with a shipping upgrade */
		upgrade_id: number;
	};
	'shippingProfiles.get': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [shipping profile](/documentation/reference#operation/getShopShippingProfile) associated with the listing. Required when listing type is `physical`. */
		shipping_profile_id: number;
	};
	'shippingProfiles.list': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
	};
	'shippingProfiles.listDestinations': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [shipping profile](/documentation/reference#operation/getShopShippingProfile) associated with the listing. Required when listing type is `physical`. */
		shipping_profile_id: number;
		/** The maximum number of results to return. */
		limit?: number;
		/** The number of records to skip before selecting the first result. */
		offset?: number;
	};
	'shippingProfiles.listUpgrades': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [shipping profile](/documentation/reference#operation/getShopShippingProfile) associated with the listing. Required when listing type is `physical`. */
		shipping_profile_id: number;
	};
	'shippingProfiles.update': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [shipping profile](/documentation/reference#operation/getShopShippingProfile) associated with the listing. Required when listing type is `physical`. */
		shipping_profile_id: number;
		/** The name string of this shipping profile. */
		title?: string;
		/** The ISO code of the country from which the listing ships. */
		origin_country_iso?: string;
		/** The minimum time required to process to ship listings with this shipping profile. */
		min_processing_time?: number;
		/** The maximum processing time the listing needs to ship. */
		max_processing_time?: number;
		/** The unit used to represent how long a processing time is. A week is equivalent to the set processing schedule (default to 5 business days). If none is provided, the unit is set to "business_days". */
		processing_time_unit?: 'business_days' | 'weeks';
		/** The postal code string (not necessarily a number) for the location from which the listing ships. Required if the `origin_country_iso` supports postal codes. See the [Fulfillment Tutorial docs](https://developer.etsy.com/documentation/tutorials/fulfillment/#countries-requiring-postal-codes) for… */
		origin_postal_code?: string;
	};
	'shippingProfiles.updateDestination': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [shipping profile](/documentation/reference#operation/getShopShippingProfile) associated with the listing. Required when listing type is `physical`. */
		shipping_profile_id: number;
		/** The numeric ID of the shipping profile destination in the [shipping profile](/documentation/reference#tag/Shop-ShippingProfile) associated with the listing. */
		shipping_profile_destination_id: number;
		/** The cost of shipping to this country/region alone, measured in the store's default currency. */
		primary_cost?: number;
		/** The cost of shipping to this country/region with another item, measured in the store's default currency. */
		secondary_cost?: number;
		/** The ISO code of the country to which the listing ships. If null, request sets destination to destination_region. Required if destination_region is null or not provided. */
		destination_country_iso?: string;
		/** The code of the region to which the listing ships. A region represents a set of countries. Supported regions are Europe Union and Non-Europe Union (countries in Europe not in EU). If `none`, request sets destination to destination_country_iso. Required if destination_country_iso is null or not… */
		destination_region?: 'eu' | 'non_eu' | 'none';
		/** The unique ID of a supported shipping carrier, which is used to calculate an Estimated Delivery Date. **Required with `mail_class`** if `min_delivery_days` and `max_delivery_days` are null. */
		shipping_carrier_id?: number;
		/** The unique ID string of a shipping carrier's mail class, which is used to calculate an estimated delivery date. **Required with `shipping_carrier_id`** if `min_delivery_days` and `max_delivery_days` are null. */
		mail_class?: string;
		/** The minimum number of business days a buyer can expect to wait to receive their purchased item once it has shipped. **Required with `max_delivery_days`** if `mail_class` is null. */
		min_delivery_days?: number;
		/** The maximum number of business days a buyer can expect to wait to receive their purchased item once it has shipped. **Required with `min_delivery_days`** if `mail_class` is null. */
		max_delivery_days?: number;
	};
	'shippingProfiles.updateUpgrade': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of the [shipping profile](/documentation/reference#operation/getShopShippingProfile) associated with the listing. Required when listing type is `physical`. */
		shipping_profile_id: number;
		/** The numeric ID that is associated with a shipping upgrade */
		upgrade_id: number;
		/** Name for the shipping upgrade shown to shoppers at checkout, e.g. USPS Priority. */
		upgrade_name?: string;
		/** The type of the shipping upgrade. Domestic (0) or international (1). */
		type?: 0 | 1;
		/** Additional cost of adding the shipping upgrade. */
		price?: number;
		/** Additional cost of adding the shipping upgrade for each additional item. */
		secondary_price?: number;
		/** The unique ID of a supported shipping carrier, which is used to calculate an Estimated Delivery Date. **Required with `mail_class`** if `min_delivery_days` and `max_delivery_days` are null. */
		shipping_carrier_id?: number;
		/** The unique ID string of a shipping carrier's mail class, which is used to calculate an estimated delivery date. **Required with `shipping_carrier_id`** if `min_delivery_days` and `max_delivery_days` are null. */
		mail_class?: string;
		/** The minimum number of business days a buyer can expect to wait to receive their purchased item once it has shipped. **Required with `max_delivery_days`** if `mail_class` is null. */
		min_delivery_days?: number;
		/** The maximum number of business days a buyer can expect to wait to receive their purchased item once it has shipped. **Required with `min_delivery_days`** if `mail_class` is null. */
		max_delivery_days?: number;
	};
	'shopSections.create': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The title string for a shop section. */
		title: string;
	};
	'shopSections.delete': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of a section in a specific Etsy shop. */
		shop_section_id: number;
	};
	'shopSections.get': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of a section in a specific Etsy shop. */
		shop_section_id: number;
	};
	'shopSections.list': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
	};
	'shopSections.update': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID of a section in a specific Etsy shop. */
		shop_section_id: number;
		/** The title string for a shop section. */
		title: string;
	};
	'shops.get': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
	};
	'shops.getByOwner': {
		/** The numeric user ID of the [user](/documentation/reference#tag/User) who owns this shop. */
		user_id: number;
	};
	'shops.search': {
		/** The shop's name string. */
		shop_name: string;
		/** The maximum number of results to return. */
		limit?: number;
		/** The number of records to skip before selecting the first result. */
		offset?: number;
	};
	'shops.update': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** A brief heading string for the shop's main page. */
		title?: string;
		/** An announcement string to buyers that displays on the shop's homepage. */
		announcement?: string;
		/** A message string sent to users who complete a purchase from this shop. */
		sale_message?: string;
		/** A message string sent to users who purchase a digital item from this shop. */
		digital_sale_message?: string;
		/** The shop's additional policies string (may be blank). */
		policy_additional?: string;
	};
	'transactions.get': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The unique numeric ID for a transaction. */
		transaction_id: number;
	};
	'transactions.list': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The maximum number of results to return. */
		limit?: number;
		/** The number of records to skip before selecting the first result. */
		offset?: number;
		/** This parameter needed to enable new parameters and response values related to processing profiles. */
		legacy?: boolean;
	};
	'transactions.listByListing': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [listing](/documentation/reference#tag/ShopListing) associated to this transaction. */
		listing_id: number;
		/** The maximum number of results to return. */
		limit?: number;
		/** The number of records to skip before selecting the first result. */
		offset?: number;
		/** This parameter needed to enable new parameters and response values related to processing profiles. */
		legacy?: boolean;
	};
	'transactions.listByReceipt': {
		/** The unique positive non-zero numeric ID for an Etsy Shop. */
		shop_id: number;
		/** The numeric ID for the [receipt](/documentation/reference#tag/Shop-Receipt) associated to this transaction. */
		receipt_id: number;
		/** This parameter needed to enable new parameters and response values related to processing profiles. */
		legacy?: boolean;
	};
	'userAddresses.get': {
		/** The numeric ID of the user's address. */
		user_address_id: number;
	};
	'userAddresses.list': {
		/** The maximum number of results to return. */
		limit?: number;
		/** The number of records to skip before selecting the first result. */
		offset?: number;
	};
	'users.get': {
		user_id: number;
	};
	'users.getMe': Record<string, never>;
};

export type EtsyOperationOutputs = {
	'app.getTokenScopes': EtsyScopes;
	'app.ping': EtsyPong;
	'buyerTaxonomy.listNodes': EtsyBuyerTaxonomyNodes;
	'buyerTaxonomy.listProperties': EtsyBuyerTaxonomyNodeProperties;
	'economicOperators.create': EtsyShopEconomicOperator;
	'economicOperators.get': EtsyShopEconomicOperator;
	'economicOperators.list': EtsyShopEconomicOperators;
	'economicOperators.update': EtsyShopEconomicOperator;
	'holidayPreferences.list': Array<EtsyShopHolidayPreference>;
	'holidayPreferences.update': EtsyShopHolidayPreference;
	'ledgerEntries.get': EtsyPaymentAccountLedgerEntry;
	'ledgerEntries.list': EtsyPaymentAccountLedgerEntries;
	'listingFiles.delete': {
		/** Etsy accepted the call; it answered with no body. */
		success: true;
	};
	'listingFiles.get': EtsyShopListingFile;
	'listingFiles.list': EtsyShopListingFiles;
	'listingFiles.upload': EtsyShopListingFile;
	'listingImages.delete': {
		/** Etsy accepted the call; it answered with no body. */
		success: true;
	};
	'listingImages.get': EtsyListingImage;
	'listingImages.list': EtsyListingImages;
	'listingImages.upload': EtsyListingImage;
	'listingInventory.get': EtsyListingInventoryWithAssociations;
	'listingInventory.getProduct': EtsyListingInventoryProduct;
	'listingInventory.update': EtsyListingInventory;
	'listingPersonalization.delete': {
		/** Etsy accepted the call; it answered with no body. */
		success: true;
	};
	'listingPersonalization.get': EtsyEtsyModulesListingPersonalizationApiResourcesOpenApiListingPersonalization;
	'listingPersonalization.update': EtsyEtsyModulesListingPersonalizationApiResourcesOpenApiListingPersonalization;
	'listingProperties.delete': {
		/** Etsy accepted the call; it answered with no body. */
		success: true;
	};
	'listingProperties.list': EtsyListingPropertyValues;
	'listingProperties.update': EtsyListingPropertyValue;
	'listingTranslations.create': EtsyListingTranslation;
	'listingTranslations.get': EtsyListingTranslation;
	'listingTranslations.update': EtsyListingTranslation;
	'listingVariationImages.list': EtsyListingVariationImages;
	'listingVariationImages.update': EtsyListingVariationImages;
	'listingVideos.delete': {
		/** Etsy accepted the call; it answered with no body. */
		success: true;
	};
	'listingVideos.get': EtsyListingVideo;
	'listingVideos.list': EtsyListingVideos;
	'listingVideos.upload': EtsyListingVideo;
	'listings.createDraft': EtsyShopListing;
	'listings.delete': {
		/** Etsy accepted the call; it answered with no body. */
		success: true;
	};
	'listings.get': EtsyShopListingWithAssociations;
	'listings.getMany': EtsyShopListingsWithAssociations;
	'listings.getManyInventory': EtsyShopListingsWithAssociations;
	'listings.getManyShipping': EtsyShopListingsWithAssociations;
	'listings.listActive': EtsyShopListings;
	'listings.listActiveByShop': EtsyShopListings;
	'listings.listByReceipt': EtsyShopListings;
	'listings.listByReturnPolicy': EtsyShopListings;
	'listings.listBySections': EtsyShopListings;
	'listings.listByShop': EtsyShopListingsWithAssociations;
	'listings.listFeaturedByShop': EtsyShopListings;
	'listings.update': EtsyShopListing;
	'payments.list': EtsyPayments;
	'payments.listByLedgerEntries': EtsyPayments;
	'payments.listByReceipt': EtsyPayments;
	'productionPartners.list': EtsyShopProductionPartners;
	'readinessStates.create': EtsyShopProcessingProfile;
	'readinessStates.delete': {
		/** Etsy accepted the call; it answered with no body. */
		success: true;
	};
	'readinessStates.get': EtsyShopProcessingProfile;
	'readinessStates.list': EtsyShopProcessingProfiles;
	'readinessStates.update': EtsyShopProcessingProfile;
	'receipts.createShipment': EtsyShopReceipt;
	'receipts.get': EtsyShopReceipt;
	'receipts.list': EtsyShopReceipts;
	'receipts.update': EtsyShopReceipt;
	'returnPolicies.consolidate': EtsyShopReturnPolicy;
	'returnPolicies.create': EtsyShopReturnPolicy;
	'returnPolicies.delete': {
		/** Etsy accepted the call; it answered with no body. */
		success: true;
	};
	'returnPolicies.get': EtsyShopReturnPolicy;
	'returnPolicies.list': EtsyShopReturnPolicies;
	'returnPolicies.update': EtsyShopReturnPolicy;
	'reviews.listByListing': EtsyListingReviews;
	'reviews.listByShop': EtsyTransactionReviews;
	'sellerTaxonomy.listNodes': EtsySellerTaxonomyNodes;
	'sellerTaxonomy.listProperties': EtsyTaxonomyNodeProperties;
	'shippingCarriers.list': EtsyShippingCarriers;
	'shippingProfiles.create': EtsyShopShippingProfile;
	'shippingProfiles.createDestination': EtsyShopShippingProfileDestination;
	'shippingProfiles.createUpgrade': EtsyShopShippingProfileUpgrade;
	'shippingProfiles.delete': {
		/** Etsy accepted the call; it answered with no body. */
		success: true;
	};
	'shippingProfiles.deleteDestination': {
		/** Etsy accepted the call; it answered with no body. */
		success: true;
	};
	'shippingProfiles.deleteUpgrade': {
		/** Etsy accepted the call; it answered with no body. */
		success: true;
	};
	'shippingProfiles.get': EtsyShopShippingProfile;
	'shippingProfiles.list': EtsyShopShippingProfiles;
	'shippingProfiles.listDestinations': EtsyShopShippingProfileDestinations;
	'shippingProfiles.listUpgrades': EtsyShopShippingProfileUpgrades;
	'shippingProfiles.update': EtsyShopShippingProfile;
	'shippingProfiles.updateDestination': EtsyShopShippingProfileDestination;
	'shippingProfiles.updateUpgrade': EtsyShopShippingProfileUpgrade;
	'shopSections.create': EtsyShopSection;
	'shopSections.delete': {
		/** Etsy accepted the call; it answered with no body. */
		success: true;
	};
	'shopSections.get': EtsyShopSection;
	'shopSections.list': EtsyShopSections;
	'shopSections.update': EtsyShopSection;
	'shops.get': EtsyShop;
	'shops.getByOwner': EtsyShop;
	'shops.search': EtsyShops;
	'shops.update': EtsyShop;
	'transactions.get': EtsyShopReceiptTransaction;
	'transactions.list': EtsyShopReceiptTransactions;
	'transactions.listByListing': EtsyShopReceiptTransactions;
	'transactions.listByReceipt': EtsyShopReceiptTransactions;
	'userAddresses.get': EtsyUserAddress;
	'userAddresses.list': EtsyUserAddresses;
	'users.get': EtsyUser;
	'users.getMe': EtsySelf;
};
