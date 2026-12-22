// Generated from Squarespace's OpenAPI spec (https://developers.squarespace.com/commerce-apis/latest/schema-processor-version-version-latest.json,
// fetched 2026-12-08); squarespace-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type SquarespaceJsonValue =
	| null
	| boolean
	| number
	| string
	| SquarespaceJsonValue[]
	| { [key: string]: SquarespaceJsonValue | undefined };

export const SQUARESPACE_OPERATION_IDS = [
	'addresses.create',
	'addresses.delete',
	'addresses.get',
	'addresses.list',
	'addresses.update',
	'analytics.listTransactionSummaries',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.query',
	'contacts.update',
	'discounts.create',
	'discounts.delete',
	'discounts.get',
	'discounts.list',
	'discounts.update',
	'fulfillmentOptions.list',
	'inventory.adjust',
	'inventory.get',
	'inventory.list',
	'orders.create',
	'orders.fulfill',
	'orders.get',
	'orders.list',
	'productImages.delete',
	'productImages.getStatus',
	'productImages.reorder',
	'productImages.update',
	'productImages.upload',
	'products.create',
	'products.delete',
	'products.get',
	'products.list',
	'products.update',
	'profiles.get',
	'profiles.list',
	'storePages.list',
	'transactions.get',
	'transactions.list',
	'variants.associateImage',
	'variants.create',
	'variants.delete',
	'variants.update',
	'websites.get',
] as const;

export type SquarespaceOperationId = (typeof SQUARESPACE_OPERATION_IDS)[number];

/** Contact's marketing settings with joined on date */
export type SquarespaceAcceptsMarketingWithDateInput = {
	/** If contact's email accepts marketing */
	acceptsMarketing?: boolean;
	joinedOn?: SquarespaceDateFilterInput;
};

/** Customer's shipping address. */
export type SquarespaceAddressRequestInput = {
	address1?: string;
	address2?: string;
	city?: string;
	countryCode?: string;
	firstName?: string;
	lastName?: string;
	phone?: string;
	postalCode?: string;
	state?: string;
};

/** Discount applies to any order. No additional conditions. */
export type SquarespaceAnyOrderCriteriaInput = {
	type: string;
};

/** Trigger for a discount that is automatically applied; no promo code required. */
export type SquarespaceAutoTriggerInput = {
	type: string;
};

/** Discount applies when the cart contains a required quantity of qualifying items (buy side), granting a discount on a quantity of eligible items (reward side). */
export type SquarespaceBuyXGetYCriteriaInput = {
	type: string;
	/** Specifies the possible targets for a BuyXGetYCriteria buy-side. */
	criteriaAppliesTo?: 'PRODUCT';
	/** Product ids the cart must contain. Required if criteriaAppliesTo=PRODUCT. */
	criteriaProductIds?: Array<string>;
	/** Quantity of eligible items the discount applies to. */
	eligibleForDiscountQuantity: number;
	/** Quantity of qualifying items required at full price. */
	requiredFullPriceQuantity: number;
	/** Specifies the possible targets for a BuyXGetYCriteria reward-side. */
	rewardAppliesTo?: 'PRODUCT';
	/** Product ids eligible for the reward. Required if rewardAppliesTo=PRODUCT. */
	rewardProductIds?: Array<string>;
};

/** Apply a fixed monetary amount off each reward item in a BUY_X_GET_Y discount. */
export type SquarespaceBuyXGetYFixedAmountTemplateInput = {
	type: string;
	discountAmount: SquarespaceMonetaryAmountInput;
	/** Caps how many times the discount can be applied per cart. 0 means unlimited. */
	maxApplicationsPerCart?: number;
};

/** Apply a percentage discount off each reward item in a BUY_X_GET_Y discount. */
export type SquarespaceBuyXGetYPercentageTemplateInput = {
	type: string;
	/** Percentage to subtract from each reward item. Range (0, 100]. */
	discountPercentage: number;
	/** Caps how many times the discount can be applied per cart. 0 means unlimited. */
	maxApplicationsPerCart?: number;
};

/** Discount applies when the cart total meets or exceeds a minimum. */
export type SquarespaceCartTotalCriteriaInput = {
	type: string;
	minimumCartTotal: SquarespaceMonetaryAmountInput;
};

export type SquarespaceChangeBooleanInput = {
	present?: boolean;
	value?: boolean;
};

/** Optional; list of event topics that trigger a webhook notification. Possible values include: extension.uninstall, order.create, order.update. */
export type SquarespaceChangeListStringInput = {
	present?: boolean;
	value?: Array<string>;
};

/** Specifies attribute-value pairs for the variant. Supported for PHYSICAL products only. */
export type SquarespaceChangeMapStringStringInput = {
	present?: boolean;
	value?: { [key: string]: string };
};

export type SquarespaceChangeMonetaryAmountInput = {
	present?: boolean;
	value?: SquarespaceMonetaryAmountInput;
};

export type SquarespaceChangeProductDimensionsInput = {
	present?: boolean;
	value?: SquarespaceProductDimensionsInput;
};

export type SquarespaceChangeProductWeightInput = {
	present?: boolean;
	value?: SquarespaceProductWeightInput;
};

/** Options for search engine optimization. */
export type SquarespaceChangeSeoOptionsInput = {
	present?: boolean;
	value?: SquarespaceSeoOptionsInput;
};

/** Optional; HTTPS URL to receive webhook notifications. */
export type SquarespaceChangeStringInput = {
	present?: boolean;
	value?: string;
};

/** Measurements of the variant when it's shipped. Supported for PHYSICAL products only. */
export type SquarespaceChangeUpdateProductMeasurementsInput = {
	present?: boolean;
	value?: SquarespaceUpdateProductMeasurementsInput;
};

/** Pricing data for the product. */
export type SquarespaceChangeUpdateProductPricingInput = {
	present?: boolean;
	value?: SquarespaceUpdateProductPricingInput;
};

/** Address properties for a contact. */
export type SquarespaceContactAddressInput = {
	/** Address' city */
	city?: string;
	/** ISO 3166 alpha-2 country code string. */
	countryCode:
		| 'AF'
		| 'AX'
		| 'AL'
		| 'DZ'
		| 'AS'
		| 'AD'
		| 'AO'
		| 'AI'
		| 'AQ'
		| 'AG'
		| 'AR'
		| 'AM'
		| 'AW'
		| 'AU'
		| 'AT'
		| 'AZ'
		| 'BS'
		| 'BH'
		| 'BD'
		| 'BB'
		| 'BY'
		| 'BE'
		| 'BZ'
		| 'BJ'
		| 'BM'
		| 'BT'
		| 'BO'
		| 'BA'
		| 'BW'
		| 'BV'
		| 'BR'
		| 'IO'
		| 'BN'
		| 'BG'
		| 'BF'
		| 'BI'
		| 'BQ'
		| 'KH'
		| 'CM'
		| 'CA'
		| 'CV'
		| 'KY'
		| 'CF'
		| 'TD'
		| 'CL'
		| 'CN'
		| 'CX'
		| 'CC'
		| 'CO'
		| 'KM'
		| 'CG'
		| 'CD'
		| 'CK'
		| 'CR'
		| 'CI'
		| 'CW'
		| 'HR'
		| 'CU'
		| 'CY'
		| 'CZ'
		| 'DK'
		| 'DJ'
		| 'DM'
		| 'DO'
		| 'EC'
		| 'EG'
		| 'SV'
		| 'GQ'
		| 'ER'
		| 'EE'
		| 'ET'
		| 'FK'
		| 'FO'
		| 'FJ'
		| 'FI'
		| 'FR'
		| 'GF'
		| 'PF'
		| 'TF'
		| 'GA'
		| 'GM'
		| 'GE'
		| 'DE'
		| 'GH'
		| 'GI'
		| 'GR'
		| 'GL'
		| 'GD'
		| 'GP'
		| 'GU'
		| 'GT'
		| 'GG'
		| 'GN'
		| 'GW'
		| 'GY'
		| 'HT'
		| 'HM'
		| 'VA'
		| 'HN'
		| 'HK'
		| 'HU'
		| 'IS'
		| 'IN'
		| 'ID'
		| 'IR'
		| 'IQ'
		| 'IE'
		| 'IM'
		| 'IL'
		| 'IT'
		| 'JM'
		| 'JP'
		| 'JE'
		| 'JO'
		| 'KZ'
		| 'KE'
		| 'KI'
		| 'XK'
		| 'KP'
		| 'KR'
		| 'KW'
		| 'KG'
		| 'LA'
		| 'LV'
		| 'LB'
		| 'LS'
		| 'LR'
		| 'LY'
		| 'LI'
		| 'LT'
		| 'LU'
		| 'MO'
		| 'MF'
		| 'MK'
		| 'MG'
		| 'MW'
		| 'MY'
		| 'MV'
		| 'ML'
		| 'MT'
		| 'MH'
		| 'MQ'
		| 'MR'
		| 'MU'
		| 'YT'
		| 'MX'
		| 'FM'
		| 'MD'
		| 'MC'
		| 'MN'
		| 'ME'
		| 'MS'
		| 'MA'
		| 'MZ'
		| 'MM'
		| 'NA'
		| 'NR'
		| 'NP'
		| 'NL'
		| 'AN'
		| 'NC'
		| 'NZ'
		| 'NI'
		| 'NE'
		| 'NG'
		| 'NU'
		| 'NF'
		| 'MP'
		| 'NO'
		| 'OM'
		| 'PK'
		| 'PW'
		| 'PS'
		| 'PA'
		| 'PG'
		| 'PY'
		| 'PE'
		| 'PH'
		| 'PN'
		| 'PL'
		| 'PT'
		| 'PR'
		| 'QA'
		| 'RE'
		| 'RO'
		| 'RU'
		| 'RW'
		| 'BL'
		| 'SH'
		| 'KN'
		| 'LC'
		| 'PM'
		| 'VC'
		| 'WS'
		| 'SM'
		| 'ST'
		| 'SA'
		| 'SN'
		| 'RS'
		| 'SC'
		| 'SL'
		| 'SG'
		| 'SK'
		| 'SI'
		| 'SB'
		| 'SO'
		| 'SX'
		| 'ZA'
		| 'GS'
		| 'ES'
		| 'LK'
		| 'SD'
		| 'SR'
		| 'SJ'
		| 'SS'
		| 'SZ'
		| 'SY'
		| 'SE'
		| 'CH'
		| 'TW'
		| 'TJ'
		| 'TZ'
		| 'TH'
		| 'TL'
		| 'TG'
		| 'TK'
		| 'TO'
		| 'TT'
		| 'TN'
		| 'TR'
		| 'TM'
		| 'TC'
		| 'TV'
		| 'UG'
		| 'UA'
		| 'AE'
		| 'GB'
		| 'US'
		| 'UM'
		| 'UY'
		| 'UZ'
		| 'VU'
		| 'VE'
		| 'VN'
		| 'VG'
		| 'VI'
		| 'WF'
		| 'EH'
		| 'YE'
		| 'ZM'
		| 'ZW';
	/** Contact's first name */
	firstName?: string;
	/** Contact's last name */
	lastName?: string;
	/** First line of address */
	line1?: string;
	/** Second line of address */
	line2?: string;
	/** Contact's phone number */
	phoneNumber?: string;
	/** zip/postal code */
	postalCode?: string;
	/** General region (State, Province, County, etc...) */
	region?: string;
};

/** Array of discount line items. Describes the promotions redeemed during checkout. */
export type SquarespaceCreateDiscountLineRequestInput = {
	amount?: SquarespaceMonetaryAmountInput;
	name?: string;
	promoCode?: string;
};

/** Primary email supplied when creating a contact. */
export type SquarespaceCreateEmailInput = {
	/** If contact's email accepts marketing */
	acceptsMarketing?: boolean;
	/** The email address. */
	email: string;
};

export type SquarespaceCreateGiftCardProductVariantRequestInput = {
	pricing?: SquarespaceSimpleProductPricingInput;
	sku?: string;
};

/** Array of purchased line items; cannot be empty. */
export type SquarespaceCreateLineItemRequestInput = {
	lineItemType: SquarespaceOrderCreateLineItemTypeInput;
	nonSaleUnitPrice?: SquarespaceMonetaryAmountInput;
	/** Amount of the item purchased. 1,000,000 limit. */
	quantity: number;
	/** Title of the custom line item. */
	title?: string;
	unitPricePaid: SquarespaceMonetaryAmountInput;
	/** Required if lineItemType is PHYSICAL_PRODUCT. Unique id of the ProductVariant sold. */
	variantId?: string;
};

/** Indicates whether to deduct stock quantity for the product variant upon Order creation. Values may be DEDUCT or SKIP. Defaults to SKIP. */
export type SquarespaceCreateOrderInventoryBehaviorInput = 'DEDUCT' | 'SKIP';

/** Array of shipping fulfillments; up to 100 entries. Describes shipment information for the order. */
export type SquarespaceCreateOrderShipmentRequestInput = {
	/** Name of the carrier handling the shipment. */
	carrierName: string;
	/** Carrier's level of service for shipping. */
	service: string;
	/** ISO 8601 UTC date and time string. Represents the moment the shipment occurred. */
	shipDate: string;
	/** Carrier's parcel tracking number. */
	trackingNumber: string;
	/** URL provided by carrier to track the shipment; must adhere to valid URL formatting. */
	trackingUrl?: string;
};

export type SquarespaceCreatePhysicalProductVariantRequestInput = {
	attributes?: { [key: string]: string };
	/** Global Trade Item Number (GTIN). Optional. Must be 8, 12, 13, or 14 numeric digits. Whitespace, hyphens, and underscores are stripped before validation. */
	gtin?: string;
	/** Manufacturer Part Number (MPN). Optional. Must be alphanumeric and 70 characters or fewer. Whitespace, hyphens, and underscores are stripped before validation. */
	mpn?: string;
	pricing?: SquarespaceFullProductPricingInput;
	shippingMeasurements?: SquarespaceProductMeasurementsInput;
	sku?: string;
	stock?: SquarespaceProductStockInput;
};

export type SquarespaceCreateServiceProductVariantRequestInput = {
	attributes?: { [key: string]: string };
	pricing?: SquarespaceFullProductPricingInput;
	sku?: string;
	stock?: SquarespaceProductStockInput;
};

/** Array of shipping line items. Describes the shipping options chosen at checkout. Currently accepts only one shipping entry. */
export type SquarespaceCreateShippingLineRequestInput = {
	amount: SquarespaceMonetaryAmountInput;
	/** Description of the shipping option. */
	method: string;
};

/** Object for filtering by before and after dates */
export type SquarespaceDateFilterInput = {
	/** Filter out any dates after */
	after?: string;
	/** Filter out any dates before */
	before?: string;
};

/** Apply a fixed monetary amount off the cart total. */
export type SquarespaceFixedAmountTemplateInput = {
	type: string;
	discountAmount: SquarespaceMonetaryAmountInput;
};

/** Waive shipping cost for eligible carts. */
export type SquarespaceFreeShippingTemplateInput = {
	type: string;
	/** Fulfillment channel a free-shipping discount applies to. */
	appliesToFulfillmentOptionType?: 'SHIPPING' | 'PICKUP' | 'LOCAL_DELIVERY';
	selectedShippingOption?: SquarespaceSelectedShippingOptionInput;
};

export type SquarespaceFullProductPricingInput = {
	basePrice?: SquarespaceMonetaryAmountInput;
	onSale?: boolean;
	salePrice?: SquarespaceMonetaryAmountInput;
};

/** Object for filtering by a min and max integer */
export type SquarespaceIntegerFilterInput = {
	/** Filter out any numbers greater */
	max?: number;
	/** Filter out any numbers lower */
	min?: number;
};

/** Optional; array of objects. Sets the exact stock quantity for InventoryItems. */
export type SquarespaceInventoryQuantityExpressionInput = {
	/** Quantity value for the inventory operation. */
	quantity?: number;
	/** Unique id for the InventoryItem. */
	variantId?: string;
};

/** A monetary amount with currency code and decimal value. */
export type SquarespaceMonetaryAmountInput = {
	/** ISO 4217 currency code, such as USD. */
	currency?: string;
	/** Decimal monetary value. */
	value?: number;
};

/** Current fulfillment status of the order. Value may be PENDING or FULFILLED. */
export type SquarespaceOrderCreateFulfillmentStatusInput =
	| 'PENDING'
	| 'FULFILLED';

/** Product type sold; values may be PHYSICAL_PRODUCT or CUSTOM. */
export type SquarespaceOrderCreateLineItemTypeInput =
	| 'PHYSICAL_PRODUCT'
	| 'CUSTOM';

/** Primary email fields for an update request. */
export type SquarespacePatchEmailInput = {
	/** If contact's email accepts marketing */
	acceptsMarketing?: boolean;
	/** The email address. */
	email?: string;
};

/** Payment-plan applicability settings for this discount. When omitted from a create or update request, defaults to NONE. */
export type SquarespacePaymentPlanOptionsInput = {
	/** Defines how the discount applies to payment-plan payments. */
	type: 'NONE' | 'ALL_PAYMENTS';
};

/** Apply a percentage discount off the cart total. */
export type SquarespacePercentageTemplateInput = {
	type: string;
	/** Percentage to subtract from the cart total. Range (0, 100]. */
	percentage: number;
};

/** Discount applies when the cart contains a specific product. */
export type SquarespaceProductCriteriaInput = {
	type: string;
	/** Identifier of the product the discount targets. */
	productId?: string;
	/** Display-time snapshot of the product name at the time the discount was created. */
	productName?: string;
};

/** Physical dimensions of the variant. */
export type SquarespaceProductDimensionsInput = {
	/** Height of the variant. */
	height?: number;
	/** Length of the variant. */
	length?: number;
	unit?: SquarespaceProductDimensionsUnitInput;
	/** Width of the variant. */
	width?: number;
};

/** Unit of measurement. Supported values: `INCH`, `CENTIMETER`. */
export type SquarespaceProductDimensionsUnitInput = 'CENTIMETER' | 'INCH';

/** Measurements of the variant when it's shipped. Present for PHYSICAL products only. */
export type SquarespaceProductMeasurementsInput = {
	dimensions?: SquarespaceProductDimensionsInput;
	weight?: SquarespaceProductWeightInput;
};

/** Present for DIGITAL products only. Digital products don't have variants, so pricing is at the product level. */
export type SquarespaceProductPricingInput = {
	basePrice?: SquarespaceMonetaryAmountInput;
	/** Indicates whether the variant is sold according to its sale price. Present for PHYSICAL products only. */
	onSale?: boolean;
	salePrice?: SquarespaceMonetaryAmountInput;
};

/** Available stock for the variant. Present for PHYSICAL products only. */
export type SquarespaceProductStockInput = {
	/** Number of units that can be purchased. */
	quantity?: number;
	/** Indicates whether the variant has unlimited stock. */
	unlimited?: boolean;
};

/** Weight of the variant. */
export type SquarespaceProductWeightInput = {
	unit?: SquarespaceProductWeightUnitInput;
	/** Weight amount. */
	value?: number;
};

/** Unit of measurement. Supported values: `KILOGRAM`, `POUND`. */
export type SquarespaceProductWeightUnitInput = 'KILOGRAM' | 'POUND';

/** Trigger for a discount that is unlocked by a shopper-entered promo code. */
export type SquarespacePromoCodeTriggerInput = {
	type: string;
	/** Shopper-entered promo code. Required, non-empty, 1–50 characters; allowed characters: letters, digits, underscore, hyphen. */
	promoCode: string;
};

/** A shipping option targeted by a free-shipping discount. */
export type SquarespaceSelectedShippingOptionInput = {
	/** If true, all services within the shipping option are eligible. */
	isAllServicesSelected?: boolean;
	/** Carrier service eligible for a free-shipping discount. */
	selectedService?:
		| 'FEDEX_GROUND'
		| 'FEDEX_GROUND_HOME_DELIVERY'
		| 'FEDEX_PRIORITY_OVERNIGHT'
		| 'FEDEX_STANDARD_OVERNIGHT'
		| 'FEDEX_2_DAY'
		| 'FEDEX_2_DAY_AM'
		| 'FEDEX_EXPRESS_SAVER'
		| 'FEDEX_FIRST_OVERNIGHT'
		| 'FEDEX_SAME_DAY'
		| 'FEDEX_SAME_DAY_CITY'
		| 'UPS_GROUND'
		| 'UPS_NEXT_DAY_AIR'
		| 'UPS_NEXT_DAY_AIR_SAVER'
		| 'UPS_NEXT_DAY_AIR_EARLY_AM'
		| 'UPS_TWO_DAY_AIR'
		| 'UPS_TWO_DAY_AIR_AM'
		| 'UPS_THREE_DAY_SELECT'
		| 'USPS_PRIORITY'
		| 'USPS_EXPRESS'
		| 'USPS_STANDARD';
	/** Identifier of the shipping option. */
	shippingOptionId: string;
	/** Display-time snapshot of the shipping option name. */
	shippingOptionName: string;
};

/** Options for search engine optimization. */
export type SquarespaceSeoOptionsInput = {
	description?: string;
	title?: string;
};

/** Indicates whether to send a fulfillment notification email to the customer. Value may be SEND or SKIP. */
export type SquarespaceShopperFulfillmentNotificationBehaviorInput =
	| 'SEND'
	| 'SKIP';

export type SquarespaceSimpleProductPricingInput = {
	basePrice?: SquarespaceMonetaryAmountInput;
};

/** Subscription applicability settings for this discount. When omitted from a create or update request, defaults to EXCLUDED. */
export type SquarespaceSubscriptionOptionsInput = {
	/** Defines how the discount applies to subscription payments. */
	type: 'EXCLUDED' | 'ALL_PAYMENTS' | 'LIMITED_PAYMENTS';
};

/** Indicates that lineItems.unitPricePaid includes tax. Values may be EXCLUSIVE or INCLUSIVE. */
export type SquarespaceTaxInterpretationInput = 'INCLUSIVE' | 'EXCLUSIVE';

export type SquarespaceUpdateProductMeasurementsInput = {
	dimensions?: SquarespaceChangeProductDimensionsInput;
	weight?: SquarespaceChangeProductWeightInput;
};

export type SquarespaceUpdateProductPricingInput = {
	basePrice?: SquarespaceChangeMonetaryAmountInput;
	onSale?: SquarespaceChangeBooleanInput;
	salePrice?: SquarespaceChangeMonetaryAmountInput;
};

/** Marketing subscription state for the contact's email. */
export type SquarespaceAcceptsMarketing = {
	/** Whether the contact accepts marketing email. */
	acceptsMarketing?: boolean | null;
	/** The date and time the contact was added to the marketing list.The value returned in the creation response is a near-real-time estimate; the Get Contact endpoint should be used to verify the exact persisted timestamp. */
	joinedOn?: string | null;
	/** The date and time the contact left Marketing list */
	leftOn?: string | null;
};

/** Customer's shipping address provided at checkout or, for recurring subscription orders, the customer's current mailing address. */
export type SquarespaceAddress = {
	/** Primary street address */
	address1?: string | null;
	/** Secondary address line */
	address2?: string | null;
	/** City */
	city?: string | null;
	/** ISO 3166-1 alpha-2 country code */
	countryCode?: string | null;
	/** First name */
	firstName?: string | null;
	/** Last name */
	lastName?: string | null;
	/** Phone number */
	phone?: string | null;
	/** Postal or ZIP code */
	postalCode?: string | null;
	/** State or province */
	state?: string | null;
};

/** Address settings for a contact. When there is at least one address book entry, exactly one is the default shipping address; default shipping address is always returned on the first page of paginated results). */
export type SquarespaceAddressBook = {
	/** List of Address Book Entries */
	addressBookEntries?: Array<SquarespaceAddressBookEntry> | null;
	/** The id of the address book entry that is the default shipping address. */
	defaultShippingAddressId?: string | null;
};

/** An address book entry for a contact. */
export type SquarespaceAddressBookEntry = {
	address?: SquarespaceContactAddress | null;
	/** Whether this entry is the current default shipping address. When the contact has any address book entries, exactly one entry has this value set to true. */
	defaultShipping?: boolean | null;
	/** The address book entry's ID. */
	id?: string | null;
};

/** Discount applies to any order. No additional conditions. */
export type SquarespaceAnyOrderCriteria = {
	type?: string | null;
};

/** Trigger for a discount that is automatically applied; no promo code required. */
export type SquarespaceAutoTrigger = {
	type?: string | null;
};

/** Discount applies when the cart contains a required quantity of qualifying items (buy side), granting a discount on a quantity of eligible items (reward side). */
export type SquarespaceBuyXGetYCriteria = {
	type?: string | null;
	/** Specifies the possible targets for a BuyXGetYCriteria buy-side. */
	criteriaAppliesTo?: string | null;
	/** Product ids the cart must contain. Required if criteriaAppliesTo=PRODUCT. */
	criteriaProductIds?: Array<string> | null;
	/** Quantity of eligible items the discount applies to. */
	eligibleForDiscountQuantity?: number | null;
	/** Quantity of qualifying items required at full price. */
	requiredFullPriceQuantity?: number | null;
	/** Specifies the possible targets for a BuyXGetYCriteria reward-side. */
	rewardAppliesTo?: string | null;
	/** Product ids eligible for the reward. Required if rewardAppliesTo=PRODUCT. */
	rewardProductIds?: Array<string> | null;
};

/** Apply a fixed monetary amount off each reward item in a BUY_X_GET_Y discount. */
export type SquarespaceBuyXGetYFixedAmountTemplate = {
	type?: string | null;
	discountAmount?: SquarespaceMonetaryAmount | null;
	/** Caps how many times the discount can be applied per cart. 0 means unlimited. */
	maxApplicationsPerCart?: number | null;
};

/** Apply a percentage discount off each reward item in a BUY_X_GET_Y discount. */
export type SquarespaceBuyXGetYPercentageTemplate = {
	type?: string | null;
	/** Percentage to subtract from each reward item. Range (0, 100]. */
	discountPercentage?: number | null;
	/** Caps how many times the discount can be applied per cart. 0 means unlimited. */
	maxApplicationsPerCart?: number | null;
};

/** Carrier service identifier and display name. */
export type SquarespaceCarrierService = {
	/** Human-readable carrier service name. */
	description?: string | null;
	/** Carrier service identifier. */
	name?: string | null;
};

/** Discount applies when the cart total meets or exceeds a minimum. */
export type SquarespaceCartTotalCriteria = {
	type?: string | null;
	minimumCartTotal?: SquarespaceMonetaryAmount | null;
};

/** A contact. */
export type SquarespaceContact = {
	/** The date and time when the contact was created. */
	createdOn?: string | null;
	defaultShippingAddress?: SquarespaceAddressBookEntry | null;
	/** The contact's first name. */
	firstName?: string | null;
	/** The contact's ID. */
	id?: string | null;
	/** The contact's last name. */
	lastName?: string | null;
	/** The contact's locale. */
	locale?: string | null;
	primaryEmail?: SquarespaceEmail | null;
};

/** Address properties for a contact. */
export type SquarespaceContactAddress = {
	/** Address' city */
	city?: string | null;
	/** ISO 3166 alpha-2 country code string. */
	countryCode?: string | null;
	/** Contact's first name */
	firstName?: string | null;
	/** Contact's last name */
	lastName?: string | null;
	/** First line of address */
	line1?: string | null;
	/** Second line of address */
	line2?: string | null;
	/** Contact's phone number */
	phoneNumber?: string | null;
	/** zip/postal code */
	postalCode?: string | null;
	/** General region (State, Province, County, etc...) */
	region?: string | null;
};

export type SquarespaceCreateAddressBookEntryResponse = {
	addressBookEntry?: SquarespaceAddressBookEntry | null;
};

export type SquarespaceCreateContactResponse = {
	contact?: SquarespaceContact | null;
};

/** Present for DIGITAL products only. */
export type SquarespaceDigitalGood = {
	/** Filename of the downloadable file. */
	filename?: string | null;
	/** Unique DigitalGood id. */
	id?: string | null;
};

/** A DIGITAL product. */
export type SquarespaceDigitalProduct = {
	createdOn?: string | null;
	description?: string | null;
	id?: string | null;
	images?: Array<SquarespaceProductImage> | null;
	isVisible?: boolean | null;
	modifiedOn?: string | null;
	name?: string | null;
	seoOptions?: SquarespaceSeoOptions | null;
	storePageId?: string | null;
	tags?: Array<string> | null;
	type?: SquarespaceProductTypeV2 | null;
	url?: string | null;
	urlSlug?: string | null;
	digitalGood?: SquarespaceDigitalGood | null;
	pricing?: SquarespaceProductPricing | null;
};

/** Discount configured for a Commerce store. */
export type SquarespaceDiscount = {
	criteria?:
		| (
				| SquarespaceAnyOrderCriteria
				| SquarespaceBuyXGetYCriteria
				| SquarespaceCartTotalCriteria
				| SquarespaceProductCriteria
		  )
		| null;
	/** Discount id. */
	id?: string | null;
	/** If true, the discount can only be used `maxUsesAllowed` times site-wide. */
	isLimitedUses?: boolean | null;
	/** If true, a given customer can only use this discount once. */
	isOncePerCustomer?: boolean | null;
	/** Timestamp of the most recent redemption. Null if never redeemed. */
	lastRedeemedAt?: string | null;
	/** Maximum site-wide redemptions. Required when isLimitedUses=true; null otherwise. */
	maxUsesAllowed?: number | null;
	/** Display name for the discount. */
	name?: string | null;
	/** Number of times this discount has been redeemed. */
	numberOfUses?: number | null;
	paymentPlanOptions?: SquarespacePaymentPlanOptions | null;
	/** Defines the lifecycle status of a discount. */
	status?: string | null;
	subscriptionOptions?: SquarespaceSubscriptionOptions | null;
	template?:
		| (
				| SquarespaceBuyXGetYFixedAmountTemplate
				| SquarespaceBuyXGetYPercentageTemplate
				| SquarespaceFixedAmountTemplate
				| SquarespaceFreeShippingTemplate
				| SquarespacePercentageTemplate
		  )
		| null;
	trigger?: (SquarespaceAutoTrigger | SquarespacePromoCodeTrigger) | null;
	/** When the discount becomes active. */
	validFrom?: string | null;
	/** When the discount expires. Null = no expiry. */
	validTo?: string | null;
	/** 24-char website id. */
	websiteId?: string | null;
};

/** Array of discount line items; describes the promotions redeemed during checkout. */
export type SquarespaceDiscountLine = {
	amount?: SquarespaceMonetaryAmount | null;
	/** A plain-English description of the promotion */
	description?: string | null;
	/** Name of the promotion */
	name?: string | null;
	/** The user-entered promo code that triggered the discount */
	promoCode?: string | null;
};

/** Envelope for a single discount response. */
export type SquarespaceDiscountResponse = {
	discount?: SquarespaceDiscount | null;
};

/** The contact's primary email. */
export type SquarespaceEmail = {
	acceptsMarketing?: SquarespaceAcceptsMarketing | null;
	/** The date and time when the email was created. */
	createdOn?: string | null;
	/** The email address. */
	email?: string | null;
};

/** Array of properties for the payment transaction provided by the payment gateway. Properties are listed in key/value pairs. */
export type SquarespaceExternalTransactionProperty = {
	key?: string | null;
	value?: string | null;
};

/** Apply a fixed monetary amount off the cart total. */
export type SquarespaceFixedAmountTemplate = {
	type?: string | null;
	discountAmount?: SquarespaceMonetaryAmount | null;
};

/** Array of form data submitted via the checkout page. */
export type SquarespaceFormItem = {
	/** The name of the form field */
	label?: string | null;
	/** The value of the field, as entered by the shopper */
	value?: string | null;
};

/** Waive shipping cost for eligible carts. */
export type SquarespaceFreeShippingTemplate = {
	type?: string | null;
	/** Fulfillment channel a free-shipping discount applies to. */
	appliesToFulfillmentOptionType?: string | null;
	selectedShippingOption?: SquarespaceSelectedShippingOption | null;
};

/** Array of shipping fulfillments; describes shipment information for the order. */
export type SquarespaceFulfillment = {
	/** Name of the carrier handling the shipment. */
	carrierName?: string | null;
	/** Carrier's level of service for shipping. */
	service?: string | null;
	/** ISO 8601 UTC date and time string; represents the moment the fulfillment was shipped. */
	shipDate?: string | null;
	/** Carrier's parcel tracking number. */
	trackingNumber?: string | null;
	/** URL provided by the carrier to track the shipment. */
	trackingUrl?: string | null;
};

/** Fulfillment option IDs and carrier services for a website. */
export type SquarespaceFulfillmentOption = {
	/** Available carrier services. */
	availableServices?: Array<SquarespaceCarrierService> | null;
	/** Fulfillment option id. */
	id?: string | null;
	/** Display name for the option. */
	name?: string | null;
	/** Fulfillment channel for this option. */
	type?: string | null;
};

/** List of fulfillment option IDs and carrier services. */
export type SquarespaceFulfillmentOptionsList = {
	/** Fulfillment option IDs and carrier services for this website. */
	fulfillmentOptions?: Array<SquarespaceFulfillmentOption> | null;
};

/** Current fulfillment status of the order. Value may be: PENDING, FULFILLED, or CANCELED. */
export type SquarespaceFulfillmentStatus = string;

export type SquarespaceFullProductPricing = {
	basePrice?: SquarespaceMonetaryAmount | null;
	onSale?: boolean | null;
	salePrice?: SquarespaceMonetaryAmount | null;
};

export type SquarespaceGetAddressBookEntryResponse = {
	addressBookEntry?: SquarespaceAddressBookEntry | null;
};

export type SquarespaceGetAddressBookResponse = {
	addressBook?: SquarespaceAddressBook | null;
	pagination?: SquarespacePaginationDetails | null;
};

export type SquarespaceGetContactResponse = {
	contact?: SquarespaceContact | null;
};

/** A GIFT_CARD product. */
export type SquarespaceGiftCardProduct = {
	createdOn?: string | null;
	description?: string | null;
	id?: string | null;
	images?: Array<SquarespaceProductImage> | null;
	isVisible?: boolean | null;
	modifiedOn?: string | null;
	name?: string | null;
	seoOptions?: SquarespaceSeoOptions | null;
	storePageId?: string | null;
	tags?: Array<string> | null;
	type?: SquarespaceProductTypeV2 | null;
	url?: string | null;
	urlSlug?: string | null;
	variants?: Array<SquarespaceGiftCardProductVariant> | null;
};

/** A variant of a GIFT_CARD product. */
export type SquarespaceGiftCardProductVariant = {
	id?: string | null;
	image?: SquarespaceProductImage | null;
	pricing?: SquarespaceSimpleProductPricing | null;
	sku?: string | null;
};

export type SquarespaceImageProcessingStatus = string;

/** Array of InventoryItem resources. If the merchant site doesn't have any physical or service products, this array is empty. */
export type SquarespaceInventoryItem = {
	/** Generated description using the product's title and any available variant attributes including, but not limited to, color and size. */
	descriptor?: string | null;
	/** Indicates whether stock is currently tracked for the item. */
	isUnlimited?: boolean | null;
	/** Current amount in stock, or the last known stock amount prior to becoming unlimited. This value is modified by purchases and returns only when `isUnlimited` is `false`. */
	quantity?: number | null;
	/** Stock keeping unit (SKU) code assigned by the Squarespace merchant for the variant; used to identify an exact variant of a product using a naming scheme preferred by the merchant. */
	sku?: string | null;
	/** The product variant id, which also serves as a unique id for the InventoryItem. */
	variantId?: string | null;
};

export type SquarespaceInventoryItemListResponse = {
	/** Array of InventoryItem resources. If the merchant site doesn't have any physical or service products, this array is empty. */
	inventory?: Array<SquarespaceInventoryItem> | null;
};

/** Array of purchased line items; line items describe what product or product variant was purchased, how many of that item were purchased, and additional details. */
export type SquarespaceLineItem = {
	/** Array of form data submitted via a product's custom form prior to being added to the cart. */
	customizations?: Array<SquarespaceFormItem> | null;
	/** Shipping height of the physical product variant. 0.0 when not specified or when the variant is not a physical product. */
	height?: number | null;
	/** Unique line item id. */
	id?: string | null;
	/** URL of the primary image for the item. */
	imageUrl?: string | null;
	/** Shipping length of the physical product variant. 0.0 when not specified or when the variant is not a physical product. */
	length?: number | null;
	/** Product type of the item. */
	lineItemType?: string | null;
	/** Unique product id; unless null, every line item with a variantId is a variant of a product with productId. */
	productId?: string | null;
	/** Name of the purchased product. */
	productName?: string | null;
	/** Amount of the item purchased. */
	quantity?: number | null;
	/** Stock keeping unit (SKU) code assigned by the Squarespace merchant for a variant. Null for digital products. */
	sku?: string | null;
	unitPricePaid?: SquarespaceMonetaryAmount | null;
	/** Unique id of the ProductVariant sold. Populated for physical, service, or gift card line items created on or after May 28, 2019. */
	variantId?: string | null;
	/** Array of variant options; represents variant choices made by the customer. Null for download and gift card products. */
	variantOptions?: Array<SquarespaceVariantOption> | null;
	/** Shipping weight of the physical product variant. 0.0 when not specified or when the variant is not a physical product. */
	weight?: number | null;
	/** Shipping width of the physical product variant. 0.0 when not specified or when the variant is not a physical product. */
	width?: number | null;
};

export type SquarespaceLocation = {
	country?: string | null;
	region?: string | null;
};

export type SquarespaceMeasurementStandard = string;

/** A monetary amount with currency code and decimal value. */
export type SquarespaceMonetaryAmount = {
	/** ISO 4217 currency code, such as USD. */
	currency?: string | null;
	/** Decimal monetary value. */
	value?: number | null;
};

export type SquarespaceOrder = {
	billingAddress?: SquarespaceAddress | null;
	/** Where the order originated; possible values are: web and pos. */
	channel?: string | null;
	/** Name of the third-party sales channel. */
	channelName?: string | null;
	/** ISO 8601 UTC date and time string; represents the moment when the order was placed. */
	createdOn?: string | null;
	/** Email address entered at checkout or, for recurring subscription orders, the customer's current email address. */
	customerEmail?: string | null;
	/** Unique customer id. */
	customerId?: string | null;
	/** Array of discount line items; describes the promotions redeemed during checkout. */
	discountLines?: Array<SquarespaceDiscountLine> | null;
	discountTotal?: SquarespaceMonetaryAmount | null;
	/** Order reference identifier used by the third-party sales channel. */
	externalOrderReference?: string | null;
	/** Array of form data submitted via the checkout page. */
	formSubmission?: Array<SquarespaceFormItem> | null;
	/** ISO 8601 UTC date and time string; represents the moment the order was fulfilled. */
	fulfilledOn?: string | null;
	fulfillmentStatus?: SquarespaceFulfillmentStatus | null;
	/** Array of shipping fulfillments; describes shipment information for the order. */
	fulfillments?: Array<SquarespaceFulfillment> | null;
	grandTotal?: SquarespaceMonetaryAmount | null;
	/** Unique Order id. */
	id?: string | null;
	/** Array of internal notes added to the order by the merchant. */
	internalNotes?: Array<SquarespaceOrderNote> | null;
	/** Array of purchased line items; line items describe what product or product variant was purchased, how many of that item were purchased, and additional details. */
	lineItems?: Array<SquarespaceLineItem> | null;
	/** ISO 8601 UTC date and time string; represents when the order was last modified. */
	modifiedOn?: string | null;
	/** Unique, sequential number for the Order. */
	orderNumber?: string | null;
	paymentState?: SquarespacePaymentState | null;
	/** Indicates whether lineItems.unitPricePaid includes tax. Values may be EXCLUSIVE or INCLUSIVE. */
	priceTaxInterpretation?: string | null;
	refundedTotal?: SquarespaceMonetaryAmount | null;
	shippingAddress?: SquarespaceAddress | null;
	/** Array of shipping line items; describes the shipping options chosen at checkout. */
	shippingLines?: Array<SquarespaceShippingLine> | null;
	/** the specific shipping service name selected at checkout (e.g. "USPS Ground Advantage", "Royal Mail Tracked 48"). */
	shippingOptionName?: string | null;
	/** The carrier service type identifier. */
	shippingOptionServiceType?: string | null;
	shippingTotal?: SquarespaceMonetaryAmount | null;
	subtotal?: SquarespaceMonetaryAmount | null;
	taxTotal?: SquarespaceMonetaryAmount | null;
	/** If true, the order is a test order created using a payment method in test mode. */
	testmode?: boolean | null;
};

export type SquarespaceOrderListResponse = {
	pagination?: {
		hasNextPage?: boolean | null;
		nextPageCursor?: string | null;
		nextPageUrl?: string | null;
	} | null;
	result?: Array<SquarespaceOrder> | null;
};

/** Array of internal notes added to the order by the merchant. */
export type SquarespaceOrderNote = {
	/** Content for the note */
	content?: string | null;
};

/** Offset-paginated list of discounts for a website. */
export type SquarespacePaginatedDiscountListResponse = {
	/** Discounts for this page. */
	discounts?: Array<SquarespaceDiscount> | null;
	/** True when more results exist after the current window. */
	hasNextPage?: boolean | null;
	/** True when a page of results exists before the current window. */
	hasPreviousPage?: boolean | null;
};

export type SquarespacePaginatedGetContactsResponse = {
	/** paginated list of contacts retrieved */
	contacts?: Array<SquarespaceContact> | null;
	pagination?: {
		hasNextPage?: boolean | null;
		nextPageCursor?: string | null;
		nextPageUrl?: string | null;
	} | null;
};

export type SquarespacePaginatedInventoryItemListResponse = {
	/** Array of InventoryItem resources. If the merchant site doesn't have any physical or service product variants, this array is empty. */
	inventory?: Array<SquarespaceInventoryItem> | null;
	pagination?: {
		hasNextPage?: boolean | null;
		nextPageCursor?: string | null;
		nextPageUrl?: string | null;
	} | null;
};

export type SquarespacePaginatedProductListResponseV2 = {
	pagination?: {
		hasNextPage?: boolean | null;
		nextPageCursor?: string | null;
		nextPageUrl?: string | null;
	} | null;
	products?: Array<
		| SquarespaceDigitalProduct
		| SquarespaceGiftCardProduct
		| SquarespacePhysicalProduct
		| SquarespaceServiceProduct
	> | null;
};

export type SquarespacePaginatedProfileListResponse = {
	pagination?: {
		hasNextPage?: boolean | null;
		nextPageCursor?: string | null;
		nextPageUrl?: string | null;
	} | null;
	profiles?: Array<SquarespaceProfile> | null;
};

export type SquarespacePaginatedQueryContactsResponse = {
	/** paginated list of contacts retrieved */
	contacts?: Array<SquarespaceContact> | null;
	pagination?: {
		hasNextPage?: boolean | null;
		nextPageCursor?: string | null;
		nextPageUrl?: string | null;
	} | null;
};

export type SquarespacePaginatedStorePagesResponse = {
	pagination?: {
		hasNextPage?: boolean | null;
		nextPageCursor?: string | null;
		nextPageUrl?: string | null;
	} | null;
	storePages?: Array<SquarespaceStorePage> | null;
};

export type SquarespacePaginatedTransactionListResponse = {
	/** Array of Document resources. If the merchant site doesn't have any payment transactions for orders or donations, this array is empty. */
	documents?: Array<SquarespaceTransactionDocument> | null;
	pagination?: {
		hasNextPage?: boolean | null;
		nextPageCursor?: string | null;
		nextPageUrl?: string | null;
	} | null;
};

export type SquarespacePaginationDetails = {
	hasNextPage?: boolean | null;
	nextPageCursor?: string | null;
	nextPageUrl?: string | null;
};

export type SquarespacePatchContactResponse = {
	contact?: SquarespaceContact | null;
};

/** Captures errors from the payment gateway; value is null if not applicable. */
export type SquarespacePaymentGatewayError = string;

/** Payment-plan applicability settings for this discount. When omitted from a create or update request, defaults to NONE. */
export type SquarespacePaymentPlanOptions = {
	/** Defines how the discount applies to payment-plan payments. */
	type?: string | null;
};

/** Current state of payment for the order. */
export type SquarespacePaymentState = string;

/** Apply a percentage discount off the cart total. */
export type SquarespacePercentageTemplate = {
	type?: string | null;
	/** Percentage to subtract from the cart total. Range (0, 100]. */
	percentage?: number | null;
};

/** A PHYSICAL product. */
export type SquarespacePhysicalProduct = {
	createdOn?: string | null;
	description?: string | null;
	id?: string | null;
	images?: Array<SquarespaceProductImage> | null;
	isVisible?: boolean | null;
	modifiedOn?: string | null;
	name?: string | null;
	seoOptions?: SquarespaceSeoOptions | null;
	storePageId?: string | null;
	tags?: Array<string> | null;
	type?: SquarespaceProductTypeV2 | null;
	url?: string | null;
	urlSlug?: string | null;
	variantAttributes?: Array<string> | null;
	variants?: Array<SquarespacePhysicalProductVariant> | null;
};

/** A variant of a PHYSICAL product. */
export type SquarespacePhysicalProductVariant = {
	attributes?: { [key: string]: string } | null;
	gtin?: string | null;
	id?: string | null;
	image?: SquarespaceProductImage | null;
	mpn?: string | null;
	pricing?: SquarespaceFullProductPricing | null;
	shippingMeasurements?: SquarespaceProductMeasurements | null;
	sku?: string | null;
	stock?: SquarespaceProductStock | null;
};

/** Discount applies when the cart contains a specific product. */
export type SquarespaceProductCriteria = {
	type?: string | null;
	/** Identifier of the product the discount targets. */
	productId?: string | null;
	/** Display-time snapshot of the product name at the time the discount was created. */
	productName?: string | null;
};

/** Physical dimensions of the variant. */
export type SquarespaceProductDimensions = {
	/** Height of the variant. */
	height?: number | null;
	/** Length of the variant. */
	length?: number | null;
	unit?: SquarespaceProductDimensionsUnit | null;
	/** Width of the variant. */
	width?: number | null;
};

/** Unit of measurement. Supported values: `INCH`, `CENTIMETER`. */
export type SquarespaceProductDimensionsUnit = string;

/** Product image assigned to the variant. */
export type SquarespaceProductImage = {
	/** Alt text for the image; impacts SEO and appears in search results. */
	altText?: string | null;
	/** Available image sizes. Use with `images.url` and a `format` query parameter to retrieve the image at a particular width. */
	availableFormats?: Array<string> | null;
	/** Unique ProductImage id. */
	id?: string | null;
	/** Position of the image in the product's image list. */
	orderIndex?: number | null;
	/** Image size when first uploaded. */
	originalSize?: Record<string, SquarespaceJsonValue> | null;
	/** Absolute URL of the image hosted on Squarespace. */
	url?: string | null;
};

export type SquarespaceProductImageProcessingStatus = {
	id?: string | null;
	status?: SquarespaceImageProcessingStatus | null;
};

export type SquarespaceProductListResponseV2 = {
	products?: Array<
		| SquarespaceDigitalProduct
		| SquarespaceGiftCardProduct
		| SquarespacePhysicalProduct
		| SquarespaceServiceProduct
	> | null;
};

/** Measurements of the variant when it's shipped. Present for PHYSICAL products only. */
export type SquarespaceProductMeasurements = {
	dimensions?: SquarespaceProductDimensions | null;
	weight?: SquarespaceProductWeight | null;
};

/** Present for DIGITAL products only. Digital products don't have variants, so pricing is at the product level. */
export type SquarespaceProductPricing = {
	basePrice?: SquarespaceMonetaryAmount | null;
	/** Indicates whether the variant is sold according to its sale price. Present for PHYSICAL products only. */
	onSale?: boolean | null;
	salePrice?: SquarespaceMonetaryAmount | null;
};

/** Available stock for the variant. Present for PHYSICAL products only. */
export type SquarespaceProductStock = {
	/** Number of units that can be purchased. */
	quantity?: number | null;
	/** Indicates whether the variant has unlimited stock. */
	unlimited?: boolean | null;
};

export type SquarespaceProductTypeV2 = string;

export type SquarespaceProductV2 = {
	createdOn?: string | null;
	description?: string | null;
	id?: string | null;
	images?: Array<SquarespaceProductImage> | null;
	isVisible?: boolean | null;
	modifiedOn?: string | null;
	name?: string | null;
	seoOptions?: SquarespaceSeoOptions | null;
	storePageId?: string | null;
	tags?: Array<string> | null;
	type?: SquarespaceProductTypeV2 | null;
	url?: string | null;
	urlSlug?: string | null;
};

/** A product variant. The shape depends on the product type. */
export type SquarespaceProductVariantV2 =
	| SquarespacePhysicalProductVariant
	| SquarespaceGiftCardProductVariant
	| SquarespaceServiceProductVariant;

/** Weight of the variant. */
export type SquarespaceProductWeight = {
	unit?: SquarespaceProductWeightUnit | null;
	/** Weight amount. */
	value?: number | null;
};

/** Unit of measurement. Supported values: `KILOGRAM`, `POUND`. */
export type SquarespaceProductWeightUnit = string;

export type SquarespaceProfile = {
	/** Indicates whether the profile opted to receive marketing. */
	acceptsMarketing?: boolean | null;
	address?: SquarespaceAddress | null;
	/** ISO 8601 UTC date and time string; represents when the profile was created. */
	createdOn?: string | null;
	/** Profile email address. */
	email?: string | null;
	/** Profile first name. */
	firstName?: string | null;
	/** Indicates whether the profile has an account with the website. */
	hasAccount?: boolean | null;
	/** Unique Profile id. */
	id?: string | null;
	/** Indicates whether the profile has any commerce orders or donations with the website. */
	isCustomer?: boolean | null;
	/** Profile last name. */
	lastName?: string | null;
	transactionsSummary?: SquarespaceTransactionsSummary | null;
};

export type SquarespaceProfileListResponse = {
	profiles?: Array<SquarespaceProfile> | null;
};

/** Trigger for a discount that is unlocked by a shopper-entered promo code. */
export type SquarespacePromoCodeTrigger = {
	type?: string | null;
	/** Shopper-entered promo code. Required, non-empty, 1–50 characters; allowed characters: letters, digits, underscore, hyphen. */
	promoCode?: string | null;
};

export type SquarespaceRetrieveTransactionsSummariesResponse = {
	/** List of transaction summary wrappers */
	transactionsSummaryWrappers?: Array<SquarespaceTransactionsSummaryWrapper> | null;
};

/** A shipping option targeted by a free-shipping discount. */
export type SquarespaceSelectedShippingOption = {
	/** If true, all services within the shipping option are eligible. */
	isAllServicesSelected?: boolean | null;
	/** Carrier service eligible for a free-shipping discount. */
	selectedService?: string | null;
	/** Identifier of the shipping option. */
	shippingOptionId?: string | null;
	/** Display-time snapshot of the shipping option name. */
	shippingOptionName?: string | null;
};

/** Options for search engine optimization. */
export type SquarespaceSeoOptions = {
	description?: string | null;
	title?: string | null;
};

/** A SERVICE product. */
export type SquarespaceServiceProduct = {
	createdOn?: string | null;
	description?: string | null;
	id?: string | null;
	images?: Array<SquarespaceProductImage> | null;
	isVisible?: boolean | null;
	modifiedOn?: string | null;
	name?: string | null;
	seoOptions?: SquarespaceSeoOptions | null;
	storePageId?: string | null;
	tags?: Array<string> | null;
	type?: SquarespaceProductTypeV2 | null;
	url?: string | null;
	urlSlug?: string | null;
	variantAttributes?: Array<string> | null;
	variants?: Array<SquarespaceServiceProductVariant> | null;
};

/** A variant of a SERVICE product. */
export type SquarespaceServiceProductVariant = {
	attributes?: { [key: string]: string } | null;
	id?: string | null;
	image?: SquarespaceProductImage | null;
	pricing?: SquarespaceFullProductPricing | null;
	sku?: string | null;
	stock?: SquarespaceProductStock | null;
};

/** Array of shipping line items; describes the shipping options chosen at checkout. */
export type SquarespaceShippingLine = {
	amount?: SquarespaceMonetaryAmount | null;
	/** Description of the shipping option */
	method?: string | null;
};

export type SquarespaceSimpleProductPricing = {
	basePrice?: SquarespaceMonetaryAmount | null;
};

export type SquarespaceStorePage = {
	id?: string | null;
	isEnabled?: boolean | null;
	title?: string | null;
	urlSlug?: string | null;
};

/** Subscription applicability settings for this discount. When omitted from a create or update request, defaults to EXCLUDED. */
export type SquarespaceSubscriptionOptions = {
	/** Defines how the discount applies to subscription payments. */
	type?: string | null;
};

/** Array of discounts for an order payment transaction; empty for donations. */
export type SquarespaceTransactionDiscount = {
	amount?: SquarespaceMonetaryAmount | null;
	/** Discount description. */
	description?: string | null;
	/** Discount name. */
	name?: string | null;
};

/** Array of Document resources. */
export type SquarespaceTransactionDocument = {
	/** ISO 8601 UTC date and time string; represents when the Document was created. */
	createdOn?: string | null;
	/** Customer or donor email address. May be null for point of sale orders because email wasn't collected. */
	customerEmail?: string | null;
	/** Array of discounts for an order payment transaction; empty for donations. */
	discounts?: Array<SquarespaceTransactionDiscount> | null;
	/** Unique Document id. */
	id?: string | null;
	/** ISO 8601 UTC date and time string; represents when the Document was last modified. */
	modifiedOn?: string | null;
	paymentGatewayError?: SquarespacePaymentGatewayError | null;
	/** Array of payment transactions for the order or donation. */
	payments?: Array<SquarespaceTransactionPayment> | null;
	/** Array of sales items for an order payment transaction; empty for donations. */
	salesLineItems?: Array<SquarespaceTransactionSalesLineItem> | null;
	/** Unique order id; not applicable if payment transaction is a donation. */
	salesOrderId?: string | null;
	/** Array of shipping line items. */
	shippingLineItems?: Array<SquarespaceTransactionShippingLineItem> | null;
	total?: SquarespaceMonetaryAmount | null;
	totalNetPayment?: SquarespaceMonetaryAmount | null;
	totalNetSales?: SquarespaceMonetaryAmount | null;
	totalNetShipping?: SquarespaceMonetaryAmount | null;
	totalSales?: SquarespaceMonetaryAmount | null;
	totalTaxes?: SquarespaceMonetaryAmount | null;
	/** Flag; indicates order cancellation. */
	voided?: boolean | null;
};

export type SquarespaceTransactionListResponse = {
	/** Array of Document resources. */
	documents?: Array<SquarespaceTransactionDocument> | null;
};

/** Array of payment transactions for the order or donation. */
export type SquarespaceTransactionPayment = {
	amount?: SquarespaceMonetaryAmount | null;
	/** Payment credit card type; possible values: VISA, MASTERCARD, DISCOVER, AMEX, JCB, and OTHER. null if credit card processing isn't available for the payment gateway. */
	creditCardType?: string | null;
	/** Unique customer id for the payment transaction provided by the payment gateway. Value is null if not available. */
	externalCustomerId?: string | null;
	/** Unique id for the payment transaction provided by the payment gateway. */
	externalTransactionId?: string | null;
	/** Array of properties for the payment transaction provided by the payment gateway. Properties are listed in key/value pairs. */
	externalTransactionProperties?: Array<SquarespaceExternalTransactionProperty> | null;
	/** Unique id for a Squarespace gift card. Value is null if a gift card was not used. */
	giftCardId?: string | null;
	/** Unique payment id. */
	id?: string | null;
	netAmount?: SquarespaceMonetaryAmount | null;
	/** ISO 8601 UTC date and time string; represents when the payment was made. */
	paidOn?: string | null;
	/** Array of processing fees associated with the payment. */
	processingFees?: Array<SquarespaceTransactionProcessingFee> | null;
	/** Payment gateway used for processing. */
	provider?: string | null;
	refundedAmount?: SquarespaceMonetaryAmount | null;
	/** Array of refunds for the payment transaction. */
	refunds?: Array<SquarespaceTransactionRefund> | null;
};

/** Array of processing fees associated with the payment. */
export type SquarespaceTransactionProcessingFee = {
	amount?: SquarespaceMonetaryAmount | null;
	amountGatewayCurrency?: SquarespaceMonetaryAmount | null;
	/** Foreign exchange rate between the payment gateway's and payment's currencies; determined when the payment is processed. */
	exchangeRate?: number | null;
	/** Array of processing fee refunds for the payment. */
	feeRefunds?: Array<SquarespaceTransactionProcessingFeeRefund> | null;
	/** Unique processing fee id. */
	id?: string | null;
	netAmount?: SquarespaceMonetaryAmount | null;
	netAmountGatewayCurrency?: SquarespaceMonetaryAmount | null;
	refundedAmount?: SquarespaceMonetaryAmount | null;
	refundedAmountGatewayCurrency?: SquarespaceMonetaryAmount | null;
};

/** Array of processing fee refunds for the payment. */
export type SquarespaceTransactionProcessingFeeRefund = {
	amount?: SquarespaceMonetaryAmount | null;
	amountGatewayCurrency?: SquarespaceMonetaryAmount | null;
	/** Foreign exchange rate between the payment gateway's and payment's currencies; determined when the payment is processed. */
	exchangeRate?: number | null;
	/** Unique id for the processing fee refund transaction provided by the payment gateway. */
	externalTransactionId?: string | null;
	/** Unique processing fee refund id. */
	id?: string | null;
	/** ISO 8601 UTC date and time string; represents when the processing fee refund was issued. */
	refundedOn?: string | null;
};

/** Array of refunds for the payment transaction. */
export type SquarespaceTransactionRefund = {
	amount?: SquarespaceMonetaryAmount | null;
	/** Unique id for the refund transaction provided by the payment gateway. */
	externalTransactionId?: string | null;
	/** Unique refund id. */
	id?: string | null;
	/** ISO 8601 UTC date and time string; represents refund issue date. */
	refundedOn?: string | null;
};

/** Array of sales items for an order payment transaction; empty for donations. */
export type SquarespaceTransactionSalesLineItem = {
	discountAmount?: SquarespaceMonetaryAmount | null;
	/** Unique id for the sales item. */
	id?: string | null;
	/** Array of taxes for the sale item. */
	taxes?: Array<SquarespaceTransactionTax> | null;
	total?: SquarespaceMonetaryAmount | null;
	totalNetSales?: SquarespaceMonetaryAmount | null;
	totalSales?: SquarespaceMonetaryAmount | null;
};

/** Array of shipping line items. */
export type SquarespaceTransactionShippingLineItem = {
	amount?: SquarespaceMonetaryAmount | null;
	/** Description of the shipping line item as defined by the Squarespace merchant. */
	description?: string | null;
	discountAmount?: SquarespaceMonetaryAmount | null;
	/** Unique id for the shipping line item. */
	id?: string | null;
	netAmount?: SquarespaceMonetaryAmount | null;
	/** Array of taxes for the shipping line item. */
	taxes?: Array<SquarespaceTransactionTax> | null;
};

/** Array of taxes for the shipping line item. */
export type SquarespaceTransactionTax = {
	amount?: SquarespaceMonetaryAmount | null;
	/** Tax jurisdiction in COUNTRY:{value},STATE:{value},LOCAL:{value} format. Examples: COUNTRY:US, COUNTRY:US,STATE:NY, and COUNTRY:US,STATE:NY,LOCAL:10001. */
	jurisdiction?: string | null;
	/** Tax classification as defined by the Squarespace merchant. */
	name?: string | null;
	/** Tax rate as a percent. For example, a value of 7.00 is a 7% tax. */
	rate?: string | null;
};

/** Summary of profile's commerce transactions. If a profile has no commerce transactions, the object is still returned with null or 0 values. This information is calculated asynchronously; there may be a slight delay between when an order is created, and when it's reflected in the object. */
export type SquarespaceTransactionsSummary = {
	/** Count of donations submitted. */
	donationCount?: number | null;
	/** ISO 8601 UTC date and time string; represents when the profile's first donation was submitted. */
	firstDonationSubmittedOn?: string | null;
	/** ISO 8601 UTC date and time string; represents when the profile's first order was submitted. */
	firstOrderSubmittedOn?: string | null;
	/** ISO 8601 UTC date and time string; represents when the profile's latest donation was submitted. */
	lastDonationSubmittedOn?: string | null;
	/** ISO 8601 UTC date and time string; represents when the profile's latest order was submitted. */
	lastOrderSubmittedOn?: string | null;
	/** Count of orders submitted. */
	orderCount?: number | null;
	totalDonationAmount?: SquarespaceMonetaryAmount | null;
	totalOrderAmount?: SquarespaceMonetaryAmount | null;
	totalRefundAmount?: SquarespaceMonetaryAmount | null;
};

/** List of transaction summary wrappers */
export type SquarespaceTransactionsSummaryWrapper = {
	/** Unique contact identifier */
	contactId?: string | null;
	transactionsSummary?: SquarespaceTransactionsSummary | null;
};

export type SquarespaceUpdateAddressBookEntryResponse = {
	addressBookEntry?: SquarespaceAddressBookEntry | null;
};

export type SquarespaceUploadProductImageResponse = {
	/** Unique ProductImage id. */
	imageId?: string | null;
};

/** Array of variant options; represents variant choices made by the customer. Null for download and gift card products. */
export type SquarespaceVariantOption = {
	/** The name of the option (e.g. color, size, material) */
	optionName?: string | null;
	/** The shopper-selected value for the option (e.g. red, small, cotton) */
	value?: string | null;
};

export type SquarespaceWebsiteProfile = {
	currency?: string | null;
	id?: string | null;
	language?: string | null;
	location?: SquarespaceLocation | null;
	measurementStandard?: SquarespaceMeasurementStandard | null;
	siteId?: string | null;
	timeZone?: string | null;
	title?: string | null;
	url?: string | null;
};

export type SquarespaceOperationInputs = {
	'addresses.create': {
		/** The contact's ID. */
		contactId: string;
		address: SquarespaceContactAddressInput;
		/** Whether this entry should be the default shipping address. If this is the only address book entry for the contact after creation, it becomes the default even when set to false. */
		defaultShipping?: boolean;
	};
	'addresses.delete': {
		/** The contact's ID. */
		contactId: string;
		/** The address book entry's ID. */
		addressBookEntryId: string;
	};
	'addresses.get': {
		/** The contact's ID. */
		contactId: string;
		/** The address book entry's ID. */
		addressBookEntryId: string;
	};
	'addresses.list': {
		/** The contact's ID. */
		contactId: string;
		/** number of contacts to retrieve per request */
		pageSize?: number;
		/** where next page of results begins. should be {pagination.nextPageCursor} from previous response. */
		cursor?: string;
	};
	'addresses.update': {
		/** The contact's ID. */
		contactId: string;
		/** The address book entry's ID. */
		addressBookEntryId: string;
		address: SquarespaceContactAddressInput;
		/** Whether this entry should be the default shipping address. When updating the entry that is currently the default, changing this value from true to false has no effect. */
		defaultShipping?: boolean;
	};
	'analytics.listTransactionSummaries': {
		contactIds: Array<string>;
		/** Field to group results by, should be a contactId */
		groupBy: 'contactId';
	};
	'contacts.create': {
		/** Contact's first name */
		firstName: string;
		/** Contact's last name */
		lastName: string;
		/** Contact's locale */
		locale: string;
		primaryEmail: SquarespaceCreateEmailInput;
	};
	'contacts.delete': {
		/** The contact's ID. */
		contactId: string;
	};
	'contacts.get': {
		/** The contact's ID. */
		contactId: string;
	};
	'contacts.list': {
		/** number of contacts to retrieve per request */
		pageSize?: number;
		/** where next page of results begins. should be {pagination.nextPageCursor} from previous response. */
		cursor?: string;
	};
	'contacts.query': {
		acceptsMarketingWithDate?: SquarespaceAcceptsMarketingWithDateInput;
		/** The cursor for the next page of results. Use the value of `pagination.nextPageCursor` from the previous response. */
		cursor?: string;
		donationAmount?: SquarespaceIntegerFilterInput;
		donationCount?: SquarespaceIntegerFilterInput;
		firstDonationOn?: SquarespaceDateFilterInput;
		firstOrderOn?: SquarespaceDateFilterInput;
		lastDonationOn?: SquarespaceDateFilterInput;
		lastOrderOn?: SquarespaceDateFilterInput;
		orderAmount?: SquarespaceIntegerFilterInput;
		orderCount?: SquarespaceIntegerFilterInput;
		/** The number of contacts to return per request. */
		pageSize?: number;
		/** Search string for Name and Email address */
		searchString?: string;
		/** Direction to sort results, ASCENDING or DESCENDING */
		sortDirection?: 'ASCENDING' | 'DESCENDING';
		/** Field to sort results by */
		sortField?:
			| 'ID'
			| 'CREATED_ON'
			| 'EMAIL'
			| 'ACCEPTS_MARKETING_JOINED_ON'
			| 'FIRST_NAME'
			| 'LAST_NAME'
			| 'ORDER_COUNT'
			| 'LAST_ORDER_ON'
			| 'ORDER_AMOUNT'
			| 'DONATION_COUNT'
			| 'LAST_DONATION_ON'
			| 'DONATION_AMOUNT';
	};
	'contacts.update': {
		/** The contact's ID. */
		contactId: string;
		/** The contact's first name. */
		firstName?: string;
		/** The contact's last name. */
		lastName?: string;
		/** The contact's locale. */
		locale?: string;
		primaryEmail?: SquarespacePatchEmailInput;
	};
	'discounts.create': {
		criteria:
			| SquarespaceAnyOrderCriteriaInput
			| SquarespaceBuyXGetYCriteriaInput
			| SquarespaceCartTotalCriteriaInput
			| SquarespaceProductCriteriaInput;
		/** If true, the discount can only be used `maxUsesAllowed` times site-wide. */
		isLimitedUses?: boolean;
		/** If true, a given customer can only use this discount once. */
		isOncePerCustomer?: boolean;
		/** Maximum site-wide redemptions. Required when isLimitedUses=true; null otherwise. */
		maxUsesAllowed?: number;
		/** Display name for the discount. */
		name: string;
		paymentPlanOptions?: SquarespacePaymentPlanOptionsInput;
		subscriptionOptions?: SquarespaceSubscriptionOptionsInput;
		template:
			| SquarespaceBuyXGetYFixedAmountTemplateInput
			| SquarespaceBuyXGetYPercentageTemplateInput
			| SquarespaceFixedAmountTemplateInput
			| SquarespaceFreeShippingTemplateInput
			| SquarespacePercentageTemplateInput;
		trigger: SquarespaceAutoTriggerInput | SquarespacePromoCodeTriggerInput;
		/** When the discount becomes active. */
		validFrom: string;
		/** When the discount expires. Null = no expiry. */
		validTo?: string;
	};
	'discounts.delete': {
		/** The discount's ID. */
		discountId: string;
	};
	'discounts.get': {
		/** The discount's ID */
		discountId: string;
	};
	'discounts.list': {
		/** Sort field for the result set. */
		sortBy?: 'CREATED_ON' | 'PROMO_CODE' | 'USES_COUNT';
		/** Sort direction. */
		sortDirection?: 'ASCENDING' | 'DESCENDING';
		/** Free-text search across a discount's name and promo code. */
		search?: string;
		/** Filter by discount lifecycle status. */
		status?: 'ALL' | 'ACTIVE' | 'EXPIRED' | 'SCHEDULED';
		/** Filter by one or more criteria types (comma-separated). When omitted, defaults to all allowable values. */
		criteria?: Array<'ANY_ORDER' | 'CART_TOTAL' | 'PRODUCT' | 'BUY_X_GET_Y'>;
		/** Filter by one or more template types (comma-separated). When omitted, defaults to all allowable values. */
		template?: Array<
			| 'FIXED_AMOUNT'
			| 'PERCENTAGE'
			| 'BUY_X_GET_Y_FIXED_AMOUNT'
			| 'BUY_X_GET_Y_PERCENTAGE'
			| 'FREE_SHIPPING'
		>;
		/** Filter by one or more trigger types (comma-separated): AUTO (auto-applied) or CODE (promo code). When omitted, or when all allowable values are supplied, defaults to all allowable values. */
		trigger?: 'AUTO' | 'CODE';
		/** When true, only discounts with limited-use semantics (per product rules) are returned. */
		limitedUseOnly?: boolean;
		/** Zero-based offset into the result set. Must be non-negative. Default 0. */
		offset?: number;
		/** Page size (1–1000; default 50). */
		limit?: number;
	};
	'discounts.update': {
		/** The discount's unique identifier. */
		discountId: string;
		criteria:
			| SquarespaceAnyOrderCriteriaInput
			| SquarespaceBuyXGetYCriteriaInput
			| SquarespaceCartTotalCriteriaInput
			| SquarespaceProductCriteriaInput;
		/** If true, the discount can only be used `maxUsesAllowed` times site-wide. */
		isLimitedUses?: boolean;
		/** If true, a given customer can only use this discount once. */
		isOncePerCustomer?: boolean;
		/** Maximum site-wide redemptions. Required when isLimitedUses=true; null otherwise. */
		maxUsesAllowed?: number;
		/** Display name for the discount. */
		name: string;
		paymentPlanOptions?: SquarespacePaymentPlanOptionsInput;
		subscriptionOptions?: SquarespaceSubscriptionOptionsInput;
		template:
			| SquarespaceBuyXGetYFixedAmountTemplateInput
			| SquarespaceBuyXGetYPercentageTemplateInput
			| SquarespaceFixedAmountTemplateInput
			| SquarespaceFreeShippingTemplateInput
			| SquarespacePercentageTemplateInput;
		trigger: SquarespaceAutoTriggerInput | SquarespacePromoCodeTriggerInput;
		/** When the discount becomes active. */
		validFrom: string;
		/** When the discount expires. Null = no expiry. */
		validTo?: string;
	};
	'fulfillmentOptions.list': Record<string, never>;
	'inventory.adjust': {
		/** Required for idempotent requests. Refer to the idempotency key guide for requirements. */
		idempotencyKey: string;
		/** Optional; array of objects. Subtracts stock quantity for InventoryItems. */
		decrementOperations?: Array<SquarespaceInventoryQuantityExpressionInput>;
		/** Optional; array of objects. Increments stock quantity for InventoryItems. */
		incrementOperations?: Array<SquarespaceInventoryQuantityExpressionInput>;
		/** Optional; array of objects. Sets the exact stock quantity for InventoryItems. */
		setFiniteOperations?: Array<SquarespaceInventoryQuantityExpressionInput>;
		/** Optional; array of InventoryItem ids. Marks stock quantity as "unlimited" for the given InventoryItems. */
		setUnlimitedOperations?: Array<string>;
	};
	'inventory.get': {
		/** Specifies the InventoryItems to retrieve. Multiple InventoryItems can be retrieved by providing a comma-separated list: {id1},{id2}..., though the same sequence is not guaranteed in the response. */
		variantIdCsvs: string;
	};
	'inventory.list': {
		/** Identifies where the next page of results should begin. Should be the value of pagination.nextPageCursor from a previous response. If not present or empty, the endpoint returns up to 50 InventoryItems. */
		cursor?: string;
	};
	'orders.create': {
		/** Idempotency key to prevent duplicate order creation. */
		idempotencyKey: string;
		billingAddress?: SquarespaceAddressRequestInput;
		/** Name of third-party sales channel. */
		channelName: string;
		/** ISO 8601 UTC date and time string. Represents the date and time when the order was placed through the third-party sales channel. */
		createdOn: string;
		/** Email address provided at checkout on the third-party sales channel. */
		customerEmail?: string;
		/** Array of discount line items. Describes the promotions redeemed during checkout. */
		discountLines?: Array<SquarespaceCreateDiscountLineRequestInput>;
		discountTotal?: SquarespaceMonetaryAmountInput;
		/** Order reference identifier used by the third-party sales channel. */
		externalOrderReference: string;
		/** ISO 8601 UTC date and time string. Represents the moment the order was fulfilled. Required if fulfillmentStatus is FULFILLED. */
		fulfilledOn?: string;
		fulfillmentStatus?: SquarespaceOrderCreateFulfillmentStatusInput;
		/** Array of shipping fulfillments; up to 100 entries. Describes shipment information for the order. */
		fulfillments: Array<SquarespaceCreateOrderShipmentRequestInput>;
		grandTotal: SquarespaceMonetaryAmountInput;
		inventoryBehavior?: SquarespaceCreateOrderInventoryBehaviorInput;
		/** Array of purchased line items; cannot be empty. */
		lineItems: Array<SquarespaceCreateLineItemRequestInput>;
		priceTaxInterpretation: SquarespaceTaxInterpretationInput;
		shippingAddress?: SquarespaceAddressRequestInput;
		/** Array of shipping line items. Describes the shipping options chosen at checkout. Currently accepts only one shipping entry. */
		shippingLines?: Array<SquarespaceCreateShippingLineRequestInput>;
		shippingTotal?: SquarespaceMonetaryAmountInput;
		shopperFulfillmentNotificationBehavior?: SquarespaceShopperFulfillmentNotificationBehaviorInput;
		subtotal?: SquarespaceMonetaryAmountInput;
		taxTotal?: SquarespaceMonetaryAmountInput;
	};
	'orders.fulfill': {
		/** Specifies the Order to update. */
		id: string;
		/** Array of shipment data. */
		shipments?: Array<SquarespaceCreateOrderShipmentRequestInput>;
		/** Indicates whether the customer should receive an email notification about the added shipments. */
		shouldSendNotification?: boolean;
	};
	'orders.get': {
		/** Specifies the Order to retrieve. */
		id: string;
	};
	'orders.list': {
		/** Used to filter Orders by Customer ID. */
		customerId?: string;
		/** Time-boxes the request to Orders that were modified after a given ISO 8601 UTC date and time string (YYYY-MM-DDThh:mm:ss.sZ). Required when modifiedBefore is passed; cannot be used with cursor. */
		modifiedAfter?: string;
		/** Time-boxes the request to Orders that were modified before a given ISO 8601 UTC date and time string (YYYY-MM-DDThh:mm:ss.sZ). Required when modifiedAfter is passed; cannot be used with cursor. */
		modifiedBefore?: string;
		/** Identifies where the next page of results should begin. Should be the value of pagination.nextPageCursor from a previous response. Cannot be used with other parameters. */
		cursor?: string;
		/** Used to filter Orders by fulfillment status. Values may be PENDING, FULFILLED, or CANCELED. */
		fulfillmentStatus?: string;
		/** Used to filter Orders by payment state. Accepts a comma-separated list of values. Possible values are: NOT_CHARGED, AUTHORIZED, PAID, REFUNDED, PENDING, FAILED, REFUND_PENDING, REFUND_FAILED, PARTIALLY_PAID. If not specified, defaults to NOT_CHARGED, AUTHORIZED, PAID, and REFUNDED. */
		paymentStates?: string;
	};
	'productImages.delete': {
		productId: string;
		imageId: string;
	};
	'productImages.getStatus': {
		productId: string;
		imageId: string;
	};
	'productImages.reorder': {
		productId: string;
		imageId: string;
		afterImageId?: SquarespaceChangeStringInput;
	};
	'productImages.update': {
		productId: string;
		imageId: string;
		altText?: SquarespaceChangeStringInput;
	};
	'productImages.upload': {
		productId: string;
		/** JPEG, PNG or GIF image up to 20 MB. */
		file: FileInput;
	};
	'products.create': {
		description?: string;
		isVisible?: boolean;
		name?: string;
		storePageId?: string;
		tags?: Array<string>;
		type?: string;
		urlSlug?: string;
		variants?:
			| Array<SquarespaceCreateGiftCardProductVariantRequestInput>
			| Array<SquarespaceCreatePhysicalProductVariantRequestInput>
			| Array<SquarespaceCreateServiceProductVariantRequestInput>;
		variantAttributes?: Array<string>;
	};
	'products.delete': {
		productId: string;
	};
	'products.get': {
		productIdCsvs: string;
	};
	'products.list': {
		modifiedAfter?: string;
		modifiedBefore?: string;
		cursor?: string;
		query?: string;
		type?: Array<string>;
	};
	'products.update': {
		productId: string;
		description?: SquarespaceChangeStringInput;
		isVisible?: SquarespaceChangeBooleanInput;
		name?: SquarespaceChangeStringInput;
		pricing?: SquarespaceChangeUpdateProductPricingInput;
		productAttributeNames?: SquarespaceChangeListStringInput;
		seoData?: SquarespaceChangeSeoOptionsInput;
		tags?: SquarespaceChangeListStringInput;
		urlSlug?: SquarespaceChangeStringInput;
	};
	'profiles.get': {
		/** Specifies the profiles to retrieve. Multiple Profiles can be retrieved by providing a comma-separated list of profile ids. */
		profileIdCsvs: string;
	};
	'profiles.list': {
		/** Identifies the sort direction of the result list; asc for ascending or dsc for descending. If not specified, the returned list is in descending order. */
		sortDirection?: string;
		/** Identifies the sort field of the result list. Values include: createdOn, id, email, or lastName. If not specified, the returned list is sorted by id. */
		sortField?: string;
		/** Semicolon separated list used to filter profile results. Values include: isCustomer and/or hasAccount, or email. The email filter cannot be used with isCustomer or hasAccount. */
		filter?: string;
		/** Email address filter (URL-encoded, case insensitive). */
		email?: string;
		/** Identifies where the next page of results should begin. Should be the value of pagination.nextPageCursor from a previous response. Cannot be used with other parameters. */
		cursor?: string;
	};
	'storePages.list': {
		cursor?: string;
	};
	'transactions.get': {
		/** Specifies the Documents to retrieve. Multiple Documents can be retrieved by providing a comma-separated list of Document ids. */
		documentIds: string;
	};
	'transactions.list': {
		/** Identifies where the next page of results should begin. Should be the value of pagination.nextPageCursor from a previous response. */
		cursor?: string;
		/** Time-boxes the request to Documents that were modified after a given ISO 8601 UTC date and time string (YYYY-MM-DDThh:mm:ss.sZ). */
		modifiedAfter?: string;
		/** Time-boxes the request to Documents that were modified before a given ISO 8601 UTC date and time string (YYYY-MM-DDThh:mm:ss.sZ). */
		modifiedBefore?: string;
		orderId?: string;
	};
	'variants.associateImage': {
		productId: string;
		variantId: string;
		imageId: SquarespaceChangeStringInput;
	};
	'variants.create': {
		productId: string;
		/** Specifies attribute-value pairs for the variant. 100 char limit per key and per value with no more than six key-value pairs. Supported for PHYSICAL products only. */
		attributes?: { [key: string]: string };
		/** Global Trade Item Number (GTIN). Optional. Must be 8, 12, 13, or 14 numeric digits. Whitespace, hyphens, and underscores are stripped before validation. Supported for PHYSICAL products only. */
		gtin?: string;
		/** Manufacturer Part Number (MPN). Optional. Must be alphanumeric and 70 characters or fewer. Whitespace, hyphens, and underscores are stripped before validation. Supported for PHYSICAL products only. */
		mpn?: string;
		pricing: SquarespaceProductPricingInput;
		shippingMeasurements?: SquarespaceProductMeasurementsInput;
		/** Merchant-defined code that identifies the product variant. Value must be unique among variants. Leading and trailing whitespace is removed. */
		sku: string;
		stock?: SquarespaceProductStockInput;
	};
	'variants.delete': {
		productId: string;
		variantId: string;
	};
	'variants.update': {
		productId: string;
		variantId: string;
		attributes?: SquarespaceChangeMapStringStringInput;
		gtin?: SquarespaceChangeStringInput;
		mpn?: SquarespaceChangeStringInput;
		pricing?: SquarespaceChangeUpdateProductPricingInput;
		shippingMeasurements?: SquarespaceChangeUpdateProductMeasurementsInput;
		sku?: SquarespaceChangeStringInput;
	};
	'websites.get': Record<string, never>;
};

export type SquarespaceOperationOutputs = {
	'addresses.create': SquarespaceCreateAddressBookEntryResponse;
	'addresses.delete': {
		/** Squarespace accepted the call; it answered with no body. */
		success: true;
	};
	'addresses.get': SquarespaceGetAddressBookEntryResponse;
	'addresses.list': SquarespaceGetAddressBookResponse;
	'addresses.update': SquarespaceUpdateAddressBookEntryResponse;
	'analytics.listTransactionSummaries': SquarespaceRetrieveTransactionsSummariesResponse;
	'contacts.create': SquarespaceCreateContactResponse;
	'contacts.delete': {
		/** Squarespace accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.get': SquarespaceGetContactResponse;
	'contacts.list': SquarespacePaginatedGetContactsResponse;
	'contacts.query': SquarespacePaginatedQueryContactsResponse;
	'contacts.update': SquarespacePatchContactResponse;
	'discounts.create': SquarespaceDiscountResponse;
	'discounts.delete': {
		/** Squarespace accepted the call; it answered with no body. */
		success: true;
	};
	'discounts.get': SquarespaceDiscountResponse;
	'discounts.list': SquarespacePaginatedDiscountListResponse;
	'discounts.update': SquarespaceDiscountResponse;
	'fulfillmentOptions.list': SquarespaceFulfillmentOptionsList;
	'inventory.adjust': {
		/** Squarespace accepted the call; it answered with no body. */
		success: true;
	};
	'inventory.get': SquarespaceInventoryItemListResponse;
	'inventory.list': SquarespacePaginatedInventoryItemListResponse;
	'orders.create': SquarespaceOrder;
	'orders.fulfill': {
		/** Squarespace accepted the call; it answered with no body. */
		success: true;
	};
	'orders.get': SquarespaceOrder;
	'orders.list': SquarespaceOrderListResponse;
	'productImages.delete': {
		/** Squarespace accepted the call; it answered with no body. */
		success: true;
	};
	'productImages.getStatus': SquarespaceProductImageProcessingStatus;
	'productImages.reorder': {
		/** Squarespace accepted the call; it answered with no body. */
		success: true;
	};
	'productImages.update': SquarespaceProductImage;
	'productImages.upload': SquarespaceUploadProductImageResponse;
	'products.create': SquarespaceProductV2;
	'products.delete': {
		/** Squarespace accepted the call; it answered with no body. */
		success: true;
	};
	'products.get': SquarespaceProductListResponseV2;
	'products.list': SquarespacePaginatedProductListResponseV2;
	'products.update': SquarespaceProductV2;
	'profiles.get': SquarespaceProfileListResponse;
	'profiles.list': SquarespacePaginatedProfileListResponse;
	'storePages.list': SquarespacePaginatedStorePagesResponse;
	'transactions.get': SquarespaceTransactionListResponse;
	'transactions.list': SquarespacePaginatedTransactionListResponse;
	'variants.associateImage': {
		/** Squarespace accepted the call; it answered with no body. */
		success: true;
	};
	'variants.create': SquarespaceProductVariantV2;
	'variants.delete': {
		/** Squarespace accepted the call; it answered with no body. */
		success: true;
	};
	'variants.update': SquarespaceProductVariantV2;
	'websites.get': SquarespaceWebsiteProfile;
};
