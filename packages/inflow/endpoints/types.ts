import { z } from 'zod';

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// Below, z.json() and open records stand where the reference gives no fixed shape,
// or where the keys are the customer's own.
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
const moment = z
	.string()
	.regex(/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)?$/)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	);
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*]+\.[^\s@*]+$/);
// inFlow numbers its records with GUIDs.
const guid = z.guid();
// Amounts travel as text, so no digit gets lost.
const decimal = z.union([
	z.string().regex(/^-?\d+(\.\d+)?$/),
	z.number().transform(String),
]);
const when = z.union([day, moment]);
const record = z.record(z.string(), z.json());
const dates = z.strictObject({
	fromDate: day.optional(),
	toDate: day.optional().describe('This whole day counts too.'),
});
const numbers = z.strictObject({
	from: z.number().optional(),
	to: z.number().optional(),
});
const outProduct = z.looseObject({
	autoAssemble: z.boolean().nullish(),
	categoryId: z.string().nullish(),
	createdDttm: z.string().nullish(),
	customFields: record.nullish(),
	defaultImageId: z.string().nullish(),
	description: z.string().nullish(),
	expiryNotificationDays: numeric.nullish(),
	height: numeric.nullish(),
	hsTariffNumber: z.string().nullish(),
	includeQuantityBuildable: z.boolean().nullish(),
	isActive: z.boolean().nullish(),
	isManufacturable: z.boolean().nullish(),
	itemType: z.string().nullish(),
	lastModifiedById: z.string().nullish(),
	lastModifiedDateTime: z.string().nullish(),
	lastVendorId: z.string().nullish(),
	length: numeric.nullish(),
	name: z.string().nullish(),
	originCountry: z.string().nullish(),
	productId: z.string().nullish(),
	purchasingUom: record.nullish(),
	remarks: z.string().nullish(),
	salesUom: record.nullish(),
	sellBeforeExpiryDays: numeric.nullish(),
	shelfLifeDays: numeric.nullish(),
	sku: z.string().nullish(),
	standardUomName: z.string().nullish(),
	timestamp: z.string().nullish(),
	totalQuantityOnHand: numeric.nullish(),
	trackExpiry: z.boolean().nullish(),
	trackLots: z.boolean().nullish(),
	trackSerials: z.boolean().nullish(),
	weight: numeric.nullish(),
	width: numeric.nullish(),
	attachments: z.array(record).nullish(),
	category: record.nullish(),
	cost: record.nullish(),
	defaultImage: record.nullish(),
	defaultPrice: record.nullish(),
	images: z.array(record).nullish(),
	inventoryLines: z.array(record).nullish(),
	itemBoms: z.array(record).nullish(),
	lastModifiedBy: record.nullish(),
	lastVendor: record.nullish(),
	prices: z.array(record).nullish(),
	productBarcodes: z.array(record).nullish(),
	productOperations: z.array(record).nullish(),
	productVariant: record.nullish(),
	reorderSettings: z.array(record).nullish(),
	taxCodes: z.array(record).nullish(),
	vendorItems: z.array(record).nullish(),
});
const lineConversionRatio = z
	.strictObject({
		standardQuantity: decimal
			.optional()
			.describe(
				'A quantity in the standard unit of measure such that the two parts are equal',
			),
		uomQuantity: decimal
			.optional()
			.describe(
				'A quantity in this unit of measure such that the two parts are equal',
			),
	})
	.refine(
		(v) => v.standardQuantity != null || v.uomQuantity != null,
		'Give the quantity',
	);
const linePurchasingUom = z.strictObject({
	name: z
		.string()
		.optional()
		.describe('Name of this alternate unit of measure'),
	conversionRatio: lineConversionRatio
		.optional()
		.describe(
			'Conversion ratio between this unit of measure and the standard unit',
		),
});
const lineDefaultPrice = z.strictObject({
	fixedMarkup: decimal
		.nullable()
		.optional()
		.describe(
			'For FixedMarkup, the percentage markup over the product cost. For FixedPrice, empty.',
		),
	priceType: z
		.enum(['FixedPrice', 'FixedMarkup'])
		.optional()
		.describe(
			'Most commonly FixedPrice for a set price, or FixedMarkup to automatically fluctuate as a markup over the product cost.',
		),
	pricingSchemeId: guid.nullable().optional(),
	unitPrice: decimal
		.nullable()
		.optional()
		.describe(
			"For FixedPrice, the price for 1 sales unit of measure in the pricing scheme's currency. For FixedMarkup, empty.",
		),
});
const lineImages = z.strictObject({
	imageId: guid
		.nullable()
		.optional()
		.describe('The primary identifier for this image. Not shown to users.'),
	largeUrl: z
		.string()
		.optional()
		.describe(
			'The url to find the to the large size of the image (a rectangle in the same aspect ratio as the original but shrunk to a maximum height and width of 960)',
		),
	mediumUncroppedUrl: z
		.string()
		.optional()
		.describe(
			'The url to find the to the medium uncropped size of the image (a rectangle in the same aspect ratio as the original but shrunk to a maximum height and width of 256)',
		),
	mediumUrl: z
		.string()
		.optional()
		.describe('The url to find the to the medium size of the image (256x256)'),
	originalUrl: z
		.string()
		.optional()
		.describe('The url to find the unmodified source of the original image'),
	smallUrl: z
		.string()
		.optional()
		.describe('The url to find the to the small size of the image (128x128)'),
	thumbUrl: z
		.string()
		.optional()
		.describe('The url to find the to the thumb size of the image (48x48)'),
});
const lineQuantity = z
	.strictObject({
		standardQuantity: decimal
			.nullable()
			.optional()
			.describe(
				'The quantity measured in the standard unit of measure for the associated product',
			),
		uomQuantity: decimal
			.nullable()
			.optional()
			.describe('The quantity measured in the unit of measure to be shown'),
		uom: z
			.string()
			.optional()
			.describe('The name of the unit of measure to be shown'),
		serialNumbers: z
			.array(z.string())
			.optional()
			.describe(
				'For serialized products, a list of serial numbers (should be one serial number per standard quantity)',
			),
	})
	.refine(
		(v) => v.standardQuantity != null || v.uomQuantity != null,
		'Give the quantity',
	);
const lineItemBoms = z.strictObject({
	childProductId: guid,
	quantity: lineQuantity,
});
const lineProductBarcodes = z.strictObject({
	barcode: z
		.string()
		.optional()
		.describe('The numeric or text value of this barcode value.'),
	lineNum: z.number().int().optional(),
});
const lineProductOperations = z.strictObject({
	cost: decimal
		.nullable()
		.optional()
		.describe('A fixed per-unit operation cost, in home currency.'),
	estimatedPerHourCost: decimal
		.nullable()
		.optional()
		.describe(
			'Variable per-hour operation cost, in home currency, e.g. worker salary',
		),
	estimatedSeconds: decimal
		.nullable()
		.optional()
		.describe(
			'An estimate of time required to complete this operation. Used together with PerHourCost in calculating the operation costs.',
		),
	instructions: z.string().optional(),
	lineNum: z.number().int().optional(),
	operationTypeId: guid.nullable().optional(),
	trackTime: z.boolean().optional(),
});
const lineProductVariant = z.strictObject({
	defaultPrice: decimal
		.nullable()
		.optional()
		.describe('The default selling price for this variant.'),
	productGroupId: guid.nullable().optional().describe('The product group ID.'),
	productVariantId: z
		.string()
		.optional()
		.describe(
			'The unique identifier of the product variant, in the format "ProductGroupId_ProductId".',
		),
	variantOption: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'The option values that define this variant, keyed by option. Each key is a productGroupOptionId and each value is the productGroupOptionValueId selected for that option.',
		),
});
const lineReorderSettings = z.strictObject({
	defaultSublocation: z
		.string()
		.optional()
		.describe(
			'The default sublocation this product will be received into for this location.',
		),
	enableReordering: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'When true, reordering is enabled. When false, reordering is explicitly disabled.',
		),
	fromLocationId: guid.nullable().optional(),
	locationId: guid.nullable().optional(),
	reorderMethod: z
		.enum(['PurchaseOrder', 'WorkOrder', 'StockTransfer'])
		.optional()
		.describe(
			'The method by which this product should be reordered when low in stock (PurchaseOrder, WorkOrder, or StockTransfer)',
		),
	reorderPoint: decimal
		.optional()
		.describe(
			'If stock levels (including pending orders) fall below the reorder point, then inFlow will suggest replenishing this item in this location. Ignored if EnableReordering is false.',
		),
	reorderQuantity: decimal
		.nullable()
		.optional()
		.describe(
			'This is the minimum units of the product which will be reordered for this location when the quantity falls below the reorder point.',
		),
	vendorId: guid.nullable().optional(),
});
const lineTaxCodes = z.strictObject({
	taxCodeId: guid.nullable().optional(),
	taxingSchemeId: guid.nullable().optional(),
});
const lineVendorItems = z.strictObject({
	cost: decimal
		.nullable()
		.optional()
		.describe(
			"The cost for 1 purchasing unit of measure of this item, in the vendor's currency.",
		),
	leadTimeDays: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			"The lead time for this product and vendor in days. If blank, it falls back to the vendor's default lead time.",
		),
	lineNum: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The order by which this vendor item is sorted'),
	vendorId: guid.nullable().optional(),
	vendorItemCode: z
		.string()
		.optional()
		.describe('The code by which this vendor refers to this item'),
});
const lineDefaultPrice2 = z.strictObject({
	fixedMarkup: decimal
		.nullable()
		.optional()
		.describe(
			'For FixedMarkup, the percentage markup over the product cost. For FixedPrice, empty.',
		),
	priceType: z
		.enum(['FixedPrice', 'FixedMarkup'])
		.optional()
		.describe(
			'Most commonly FixedPrice for a set price, or FixedMarkup to automatically fluctuate as a markup over the product cost.',
		),
	pricingSchemeId: guid.nullable().optional(),
	productId: guid.nullable().optional(),
	productPriceId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	timestamp: z
		.string()
		.optional()
		.describe(
			'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
		),
	unitPrice: decimal
		.nullable()
		.optional()
		.describe(
			"For FixedPrice, the price for 1 sales unit of measure in the pricing scheme's currency. For FixedMarkup, empty.",
		),
});
const lineItemBoms2 = z
	.strictObject({
		childProductId: guid.nullable().optional(),
		itemBomId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		productId: guid.nullable().optional(),
		quantity: lineQuantity.optional(),
		timestamp: z.string().optional(),
	})
	.refine(
		(v) =>
			v.itemBomId != null || (v.childProductId != null && v.quantity != null),
		'A line without its ID is a new one and needs childProductId, quantity',
	);
const lineProductBarcodes2 = z.strictObject({
	barcode: z
		.string()
		.optional()
		.describe('The numeric or text value of this barcode value.'),
	lineNum: z.number().int().optional(),
	productBarcodeId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	productId: guid.nullable().optional(),
	timestamp: z.string().optional(),
});
const lineProductOperations2 = z.strictObject({
	cost: decimal
		.nullable()
		.optional()
		.describe('A fixed per-unit operation cost, in home currency.'),
	estimatedPerHourCost: decimal
		.nullable()
		.optional()
		.describe(
			'Variable per-hour operation cost, in home currency, e.g. worker salary',
		),
	estimatedSeconds: decimal
		.nullable()
		.optional()
		.describe(
			'An estimate of time required to complete this operation. Used together with PerHourCost in calculating the operation costs.',
		),
	instructions: z.string().optional(),
	lineNum: z.number().int().optional(),
	operationTypeId: guid.nullable().optional(),
	productId: guid.nullable().optional(),
	productOperationId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	timestamp: z.string().optional(),
	trackTime: z.boolean().optional(),
});
const lineProductVariant2 = z.strictObject({
	defaultPrice: decimal
		.nullable()
		.optional()
		.describe('The default selling price for this variant.'),
	productGroupId: guid.nullable().optional().describe('The product group ID.'),
	productId: guid.nullable().optional().describe('The product ID.'),
	productVariantId: z
		.string()
		.optional()
		.describe(
			'The unique identifier of the product variant, in the format "ProductGroupId_ProductId".',
		),
	variantOption: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'The option values that define this variant, keyed by option. Each key is a productGroupOptionId and each value is the productGroupOptionValueId selected for that option.',
		),
});
const lineReorderSettings2 = z.strictObject({
	defaultSublocation: z
		.string()
		.optional()
		.describe(
			'The default sublocation this product will be received into for this location.',
		),
	enableReordering: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'When true, reordering is enabled. When false, reordering is explicitly disabled.',
		),
	fromLocationId: guid.nullable().optional(),
	locationId: guid.nullable().optional(),
	productId: guid.nullable().optional(),
	reorderMethod: z
		.enum(['PurchaseOrder', 'WorkOrder', 'StockTransfer'])
		.optional()
		.describe(
			'The method by which this product should be reordered when low in stock (PurchaseOrder, WorkOrder, or StockTransfer)',
		),
	reorderPoint: decimal
		.optional()
		.describe(
			'If stock levels (including pending orders) fall below the reorder point, then inFlow will suggest replenishing this item in this location. Ignored if EnableReordering is false.',
		),
	reorderQuantity: decimal
		.nullable()
		.optional()
		.describe(
			'This is the minimum units of the product which will be reordered for this location when the quantity falls below the reorder point.',
		),
	reorderSettingsId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	timestamp: z
		.string()
		.optional()
		.describe(
			'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
		),
	vendorId: guid.nullable().optional(),
});
const lineTaxCodes2 = z.strictObject({
	productId: guid.nullable().optional(),
	productTaxCodeId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	taxCodeId: guid.nullable().optional(),
	taxingSchemeId: guid.nullable().optional(),
	timestamp: z
		.string()
		.optional()
		.describe(
			'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
		),
});
const lineVendorItems2 = z.strictObject({
	cost: decimal
		.nullable()
		.optional()
		.describe(
			"The cost for 1 purchasing unit of measure of this item, in the vendor's currency.",
		),
	leadTimeDays: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			"The lead time for this product and vendor in days. If blank, it falls back to the vendor's default lead time.",
		),
	lineNum: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The order by which this vendor item is sorted'),
	productId: guid.nullable().optional(),
	timestamp: z
		.string()
		.optional()
		.describe(
			'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
		),
	vendorId: guid.nullable().optional(),
	vendorItemCode: z
		.string()
		.optional()
		.describe('The code by which this vendor refers to this item'),
	vendorItemId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
});
const outProductSummaryResponseModel = z.looseObject({
	productId: z.string().nullish(),
	locationId: z.string().nullish(),
	imageSmallUrl: z.string().nullish(),
	quantityOnHand: numeric.nullish(),
	quantityOnOrder: numeric.nullish(),
	quantityOnPurchaseOrder: numeric.nullish(),
	quantityOnWorkOrder: numeric.nullish(),
	quantityOnTransferOrder: numeric.nullish(),
	quantityReserved: numeric.nullish(),
	quantityReservedForSales: numeric.nullish(),
	quantityReservedForManufacturing: numeric.nullish(),
	quantityReservedForTransfers: numeric.nullish(),
	quantityReservedForBuilds: numeric.nullish(),
	quantityAvailable: numeric.nullish(),
	rawQuantityAvailable: numeric.nullish(),
	quantityPicked: numeric.nullish(),
	quantityInTransit: numeric.nullish(),
	quantityBuildable: numeric.nullish(),
	quantityAnticipated: numeric.nullish(),
});
const outProductGroup = z.looseObject({
	categoryId: z.string().nullish(),
	defaultImageId: z.string().nullish(),
	defaultProductId: z.string().nullish(),
	isActive: z.boolean().nullish(),
	name: z.string().nullish(),
	productGroupId: z.string().nullish(),
	timestamp: z.string().nullish(),
	category: record.nullish(),
	defaultImage: record.nullish(),
	defaultProduct: record.nullish(),
	images: z.array(record).nullish(),
	options: z.array(record).nullish(),
	productVariants: z.array(record).nullish(),
});
const lineImages2 = z.strictObject({ imageId: guid.nullable().optional() });
const lineOptionValues = z.strictObject({
	lineNum: z
		.number()
		.int()
		.optional()
		.describe('The display order of this value within its option.'),
	value: z
		.string()
		.optional()
		.describe('The display value (e.g. "Red", "Large").'),
});
const lineOptions = z.strictObject({
	lineNum: z
		.number()
		.int()
		.optional()
		.describe('The display order of this option within the product group.'),
	name: z
		.string()
		.optional()
		.describe('The name of the option (e.g. "Size", "Color").'),
	optionValues: z
		.array(lineOptionValues)
		.optional()
		.describe(
			'The possible values for this option (e.g. "Small", "Medium", "Large").',
		),
});
const lineProductVariants = z.strictObject({
	defaultPrice: decimal
		.nullable()
		.optional()
		.describe('The default selling price for this variant.'),
	productId: guid.nullable().optional().describe('The product ID.'),
	productVariantId: z
		.string()
		.optional()
		.describe(
			'The unique identifier of the product variant, in the format "ProductGroupId_ProductId".',
		),
	variantOption: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'The option values that define this variant, keyed by option. Each key is a productGroupOptionId and each value is the productGroupOptionValueId selected for that option.',
		),
});
const lineImages3 = z.strictObject({
	imageId: guid.nullable().optional(),
	productGroupId: guid.nullable().optional(),
	productGroupImageId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
});
const lineOptionValues2 = z.strictObject({
	lineNum: z
		.number()
		.int()
		.optional()
		.describe('The display order of this value within its option.'),
	productGroupOptionValueId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	value: z
		.string()
		.optional()
		.describe('The display value (e.g. "Red", "Large").'),
});
const lineOptions2 = z.strictObject({
	lineNum: z
		.number()
		.int()
		.optional()
		.describe('The display order of this option within the product group.'),
	name: z
		.string()
		.optional()
		.describe('The name of the option (e.g. "Size", "Color").'),
	productGroupOptionId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	optionValues: z
		.array(lineOptionValues2)
		.optional()
		.describe(
			'The possible values for this option (e.g. "Small", "Medium", "Large").',
		),
});
const outProductGroupVariantQuantities = z.looseObject({
	productId: z.string().nullish(),
	quantityAvailable: numeric.nullish(),
	quantityOnHand: numeric.nullish(),
});
const outProductCostAdjustment = z.looseObject({
	dateTime: z.string().nullish(),
	lastModifiedById: z.string().nullish(),
	productCostAdjustmentId: z.string().nullish(),
	productId: z.string().nullish(),
	serial: z.string().nullish(),
	timestamp: z.string().nullish(),
	unitCost: numeric.nullish(),
	lastModifiedBy: record.nullish(),
	product: record.nullish(),
});
const outCategory = z.looseObject({
	categoryId: z.string().nullish(),
	isDefault: z.boolean().nullish(),
	name: z.string().nullish(),
	parentCategoryId: z.string().nullish(),
	timestamp: z.string().nullish(),
	parentCategory: record.nullish(),
});
const outCustomer = z.looseObject({
	contactName: z.string().nullish(),
	customerId: z.string().nullish(),
	customFields: record.nullish(),
	defaultBillingAddressId: z.string().nullish(),
	defaultCarrier: z.string().nullish(),
	defaultLocationId: z.string().nullish(),
	defaultPaymentMethod: z.string().nullish(),
	defaultPaymentTermsId: z.string().nullish(),
	defaultSalesRep: z.string().nullish(),
	defaultSalesRepTeamMemberId: z.string().nullish(),
	defaultShippingAddressId: z.string().nullish(),
	discount: numeric.nullish(),
	email: z.string().nullish(),
	fax: z.string().nullish(),
	isActive: z.boolean().nullish(),
	lastModifiedById: z.string().nullish(),
	lastModifiedDateTime: z.string().nullish(),
	name: z.string().nullish(),
	phone: z.string().nullish(),
	pricingSchemeId: z.string().nullish(),
	remarks: z.string().nullish(),
	taxExemptNumber: z.string().nullish(),
	taxingSchemeId: z.string().nullish(),
	timestamp: z.string().nullish(),
	website: z.string().nullish(),
	addresses: z.array(record).nullish(),
	attachments: z.array(record).nullish(),
	balances: z.array(record).nullish(),
	credits: z.array(record).nullish(),
	defaultBillingAddress: record.nullish(),
	defaultLocation: record.nullish(),
	defaultPaymentTerms: record.nullish(),
	defaultSalesRepTeamMember: record.nullish(),
	defaultShippingAddress: record.nullish(),
	dues: z.array(record).nullish(),
	lastModifiedBy: record.nullish(),
	orderHistory: record.nullish(),
	pricingScheme: record.nullish(),
	taxingScheme: record.nullish(),
});
const lineAddress = z.strictObject({
	address1: z
		.string()
		.optional()
		.describe('The first line of the street address'),
	address2: z
		.string()
		.optional()
		.describe('The second line of the street address'),
	city: z.string().optional().describe('The city of this address'),
	state: z
		.string()
		.optional()
		.describe('The state or province of this address'),
	country: z.string().optional().describe('The Country of this address'),
	postalCode: z
		.string()
		.optional()
		.describe('The postal code or zip code of this address'),
	remarks: z
		.string()
		.optional()
		.describe('Any additional remarks about this address'),
	addressType: z
		.enum(['Commercial', 'Residential'])
		.nullable()
		.optional()
		.describe('Whether this is a residential or commercial address'),
});
const lineAddresses = z.strictObject({
	address: lineAddress.optional().describe('The actual street address'),
	customerAddressId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	customerId: guid.nullable().optional(),
	name: z
		.string()
		.optional()
		.describe('A descriptive name of this address, e.g. "New York Store"'),
	timestamp: z
		.string()
		.optional()
		.describe(
			'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
		),
});
const lineBalances = z.strictObject({
	balance: decimal.optional(),
	currencyId: guid.nullable().optional(),
	customerBalanceId: z.string().optional(),
	customerId: guid.nullable().optional(),
});
const lineCredits = z.strictObject({
	credit: decimal.optional(),
	currencyId: guid.nullable().optional(),
	customerCreditId: z.string().optional(),
	customerId: guid.nullable().optional(),
});
const lineDues = z.strictObject({
	amount1To30: decimal.optional(),
	amount31To60: decimal.optional(),
	amount61Plus: decimal.optional(),
	amountCurrent: decimal.optional(),
	currencyId: guid.nullable().optional(),
	customerDueId: z.string().optional(),
});
const lineOrderHistory = z.strictObject({
	id: guid.nullable().optional(),
	lastOrderDate: when.nullable().optional(),
});
const lineAddresses2 = z.strictObject({
	address: lineAddress.optional().describe('The actual street address'),
	name: z
		.string()
		.optional()
		.describe('A descriptive name of this address, e.g. "New York Store"'),
});
const lineBalances2 = z.strictObject({
	balance: decimal.optional(),
	currencyId: guid.nullable().optional(),
	customerBalanceId: z.string().optional(),
});
const lineCredits2 = z.strictObject({
	credit: decimal.optional(),
	currencyId: guid.nullable().optional(),
	customerCreditId: z.string().optional(),
});
const outVendor = z.looseObject({
	contactName: z.string().nullish(),
	currencyId: z.string().nullish(),
	customFields: record.nullish(),
	defaultAddressId: z.string().nullish(),
	defaultCarrier: z.string().nullish(),
	defaultPaymentMethod: z.string().nullish(),
	defaultPaymentTermsId: z.string().nullish(),
	discount: numeric.nullish(),
	email: z.string().nullish(),
	fax: z.string().nullish(),
	isActive: z.boolean().nullish(),
	isTaxInclusivePricing: z.boolean().nullish(),
	lastModifiedById: z.string().nullish(),
	lastModifiedDateTime: z.string().nullish(),
	leadTimeDays: numeric.nullish(),
	name: z.string().nullish(),
	phone: z.string().nullish(),
	remarks: z.string().nullish(),
	taxingSchemeId: z.string().nullish(),
	timestamp: z.string().nullish(),
	vendorId: z.string().nullish(),
	website: z.string().nullish(),
	addresses: z.array(record).nullish(),
	attachments: z.array(record).nullish(),
	balances: z.array(record).nullish(),
	credits: z.array(record).nullish(),
	currency: record.nullish(),
	defaultAddress: record.nullish(),
	defaultPaymentTerms: record.nullish(),
	dues: z.array(record).nullish(),
	lastModifiedBy: record.nullish(),
	taxingScheme: record.nullish(),
	vendorItems: z.array(record).nullish(),
});
const lineAddresses3 = z.strictObject({
	address: lineAddress.optional().describe('The actual street address'),
	name: z
		.string()
		.optional()
		.describe('A descriptive name of this address, e.g. "New York Store"'),
	timestamp: z
		.string()
		.optional()
		.describe(
			'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
		),
	vendorAddressId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	vendorId: guid.nullable().optional(),
});
const lineBalances3 = z.strictObject({
	balance: decimal
		.optional()
		.describe('The amount that you owe this vendor in the specified currency.'),
	currencyId: guid.nullable().optional(),
	vendorBalanceId: z
		.string()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	vendorId: guid.nullable().optional(),
});
const lineCredits3 = z.strictObject({
	credit: decimal
		.optional()
		.describe(
			'The amount of store credit you have with this vendor in the specified currency.',
		),
	currencyId: guid.nullable().optional(),
	vendorCreditId: z
		.string()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	vendorId: guid.nullable().optional(),
});
const lineDues2 = z.strictObject({
	amount1To30: decimal.optional(),
	amount31To60: decimal.optional(),
	amount61Plus: decimal.optional(),
	amountCurrent: decimal.optional(),
	currencyId: guid.nullable().optional(),
	vendorDueId: z.string().optional(),
});
const lineBalances4 = z.strictObject({
	balance: decimal
		.optional()
		.describe('The amount that you owe this vendor in the specified currency.'),
	currencyId: guid.nullable().optional(),
});
const lineCredits4 = z.strictObject({
	credit: decimal
		.optional()
		.describe(
			'The amount of store credit you have with this vendor in the specified currency.',
		),
	currencyId: guid.nullable().optional(),
});
const lineVendorItems3 = z.strictObject({
	cost: decimal
		.nullable()
		.optional()
		.describe(
			"The cost for 1 purchasing unit of measure of this item, in the vendor's currency.",
		),
	leadTimeDays: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			"The lead time for this product and vendor in days. If blank, it falls back to the vendor's default lead time.",
		),
	lineNum: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The order by which this vendor item is sorted'),
	productId: guid.nullable().optional(),
	vendorItemCode: z
		.string()
		.optional()
		.describe('The code by which this vendor refers to this item'),
});
const lineNonCustomerCost = z.strictObject({
	value: decimal.optional().describe('Numerical value'),
	isPercent: z
		.boolean()
		.optional()
		.describe(
			'If true, interpret the Value as a percentage, otherwise, as a currency amount',
		),
});
const lineCostOfGoodsSold = z.strictObject({
	costOfGoodsSold: decimal
		.nullable()
		.optional()
		.describe(
			'For completed orders, the cost of goods sold in your home currency',
		),
	salesOrderCostOfGoodsSoldId: z
		.string()
		.optional()
		.describe('The primary identifier of this cost information.'),
	salesOrderId: guid.nullable().optional(),
});
const lineLines = z
	.strictObject({
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this line, keyed by the propertyName of each custom field definition with entity type salesOrderLine. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		description: z
			.string()
			.optional()
			.describe(
				'A human-readable description for the product being ordered or returned (can be customized specifically this order)',
			),
		discount: lineNonCustomerCost
			.optional()
			.describe('A discount applied to each unit for this line.'),
		isDiscarded: z
			.boolean()
			.optional()
			.describe(
				'For lines with negative quantities, true if the items should be discarded, not restocked (e.g. for damaged items)',
			),
		lineNum: z
			.number()
			.int()
			.optional()
			.describe(
				'The display order position of this line within the order. On save, the position of the line in the Lines list is authoritative.',
			),
		productId: guid.nullable().optional(),
		quantity: lineQuantity
			.optional()
			.describe(
				'The quantity being ordered. If negative, then treat this as a return.',
			),
		returnDate: when
			.nullable()
			.optional()
			.describe(
				'For lines with negative quantities, the date the item was returned.',
			),
		salesOrderLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		serviceCompleted: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'For service lines, whether the service has been completed. Should be null if not a service, or not-null if a service.',
			),
		subTotal: decimal
			.optional()
			.describe(
				'The subtotal for this line (calculated from Quantity, UnitPrice and Discount)',
			),
		tax1Rate: decimal
			.optional()
			.describe('The primary tax rate charged for this line'),
		tax2Rate: decimal
			.optional()
			.describe('The secondary tax rate charged for this line'),
		taxCodeId: guid.nullable().optional(),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
		unitPrice: decimal
			.optional()
			.describe('The price charged per unit of measure'),
	})
	.refine(
		(v) =>
			v.salesOrderLineId != null ||
			(v.productId != null && v.quantity != null && v.unitPrice != null),
		'A line without its ID is a new one and needs productId, quantity, unitPrice',
	);
const linePackLines = z
	.strictObject({
		containerNumber: z
			.string()
			.optional()
			.describe(
				'The container/box number that this product is being packed into',
			),
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this pack line, keyed by the propertyName of each custom field definition with entity type salesOrderPackLine. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		description: z
			.string()
			.optional()
			.describe(
				'A human-readable description for the product being packed (can be customized specifically this order)',
			),
		lotId: guid.nullable().optional(),
		productId: guid.nullable().optional(),
		quantity: lineQuantity.optional().describe('The quantity being picked'),
		salesOrderPackLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
	})
	.refine(
		(v) =>
			v.salesOrderPackLineId != null ||
			(v.productId != null && v.quantity != null),
		'A line without its ID is a new one and needs productId, quantity',
	);
const linePaymentLines = z
	.strictObject({
		amount: decimal.optional().describe('The amount being paid'),
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this payment line, keyed by the propertyName of each custom field definition with entity type salesOrderPaymentLine. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		datePaid: when
			.optional()
			.describe('The date this payment or refund was made'),
		lineNum: z
			.number()
			.int()
			.optional()
			.describe('A number representing the sequence of this payment line'),
		paymentMethod: z.string().optional().describe('Method of payment'),
		paymentType: z
			.enum([
				'Payment',
				'BatchPayment',
				'ApplyCredit',
				'ConvertToCredit',
				'Refund',
				'InFlowPay',
				'Exchange',
			])
			.optional()
			.describe('The type of payment or refund'),
		referenceNumber: z
			.string()
			.optional()
			.describe('A reference number for this payment, e.g. check number'),
		remarks: z
			.string()
			.optional()
			.describe('Any extra remarks about this payment'),
		salesOrderPaymentHistoryLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
	})
	.refine(
		(v) => v.salesOrderPaymentHistoryLineId != null || v.amount != null,
		'A line without its ID is a new one and needs amount',
	);
const linePickAllocationFailures = z
	.strictObject({
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this failure, keyed by the propertyName of each custom field definition with entity type salesOrderPickLine: a failure is a pick list row with nothing to pick from yet, and its values move onto the allocation or pick line that replaces it. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		hasExpiredLotsInStock: z
			.boolean()
			.optional()
			.describe(
				'Whether the product has expired lots in stock (excluded from allocation)',
			),
		lineNum: z
			.number()
			.int()
			.optional()
			.describe(
				'Line number shared with PickLines and PickAllocationLines for UI ordering',
			),
		productId: guid.nullable().optional(),
		quantity: lineQuantity
			.optional()
			.describe('The quantity that could not be allocated'),
		salesOrderPickAllocationFailureId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
	})
	.refine(
		(v) =>
			v.salesOrderPickAllocationFailureId != null ||
			(v.productId != null && v.quantity != null),
		'A line without its ID is a new one and needs productId, quantity',
	);
const linePickAllocationLines = z
	.strictObject({
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this allocation, keyed by the propertyName of each custom field definition with entity type salesOrderPickLine: an allocation is a pick list row that has not been picked yet, and its values move onto the pick line when it is. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		lineNum: z
			.number()
			.int()
			.optional()
			.describe(
				'Line number shared with PickLines and PickAllocationFailures for UI ordering',
			),
		locationId: guid.nullable().optional(),
		lotId: guid.nullable().optional(),
		productId: guid.nullable().optional(),
		quantity: lineQuantity.optional().describe('The quantity being allocated'),
		salesOrderPickAllocationLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		sublocation: z
			.string()
			.optional()
			.describe('The sublocation this product is allocated from'),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
	})
	.refine(
		(v) =>
			v.salesOrderPickAllocationLineId != null ||
			(v.productId != null && v.quantity != null),
		'A line without its ID is a new one and needs productId, quantity',
	);
const linePickLines = z
	.strictObject({
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this pick line, keyed by the propertyName of each custom field definition with entity type salesOrderPickLine. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		description: z
			.string()
			.optional()
			.describe(
				'A human-readable description for the product being picked (can be customized specifically this order)',
			),
		lineNum: z
			.number()
			.int()
			.optional()
			.describe(
				'The display order position of this pick line within the pick list.',
			),
		locationId: guid.nullable().optional(),
		lotId: guid.nullable().optional(),
		pickDate: when.optional().describe('The date that this line was picked'),
		productId: guid.nullable().optional(),
		quantity: lineQuantity.optional().describe('The quantity being picked'),
		salesOrderPickLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		sublocation: z
			.string()
			.optional()
			.describe('The sublocation this product is being picked from'),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
	})
	.refine(
		(v) =>
			v.salesOrderPickLineId != null ||
			(v.productId != null && v.quantity != null),
		'A line without its ID is a new one and needs productId, quantity',
	);
const lineRestockLines = z
	.strictObject({
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this restock line, keyed by the propertyName of each custom field definition with entity type salesOrderRestockLine. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		description: z
			.string()
			.optional()
			.describe(
				'A human-readable description for the product being restocked (can be customized specifically this order)',
			),
		locationId: guid.nullable().optional(),
		lotId: guid.nullable().optional(),
		productId: guid.nullable().optional(),
		quantity: lineQuantity.optional().describe('The quantity being restocked'),
		restockDate: when
			.optional()
			.describe('The date that this item was restocked'),
		salesOrderRestockLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		sublocation: z
			.string()
			.optional()
			.describe('The sublocation that this item is being restocked into'),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
	})
	.refine(
		(v) =>
			v.salesOrderRestockLineId != null ||
			(v.productId != null && v.quantity != null),
		'A line without its ID is a new one and needs productId, quantity',
	);
const lineShipLines = z.strictObject({
	carrier: z
		.string()
		.optional()
		.describe('The carrier or shipping method for these items'),
	containers: z
		.array(z.string())
		.optional()
		.describe(
			'A list of container numbers (see SalesOrderPackLine) being shipped',
		),
	customFields: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'Custom fields for this ship line, keyed by the propertyName of each custom field definition with entity type salesOrderShipLine. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
		),
	easyPostConfirmationEmailAddress: z
		.string()
		.optional()
		.describe(
			'The email address associated with the shipment, will be used for the EasyPost confirmation email when the shipment starts.',
		),
	salesOrderShipLineId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	shippedDate: when
		.nullable()
		.optional()
		.describe('The date these items were shipped'),
	timestamp: z
		.string()
		.optional()
		.describe(
			'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
		),
	trackingNumber: z
		.string()
		.optional()
		.describe('The tracking number associated with shipment'),
});
const outSalesOrder = z.looseObject({
	amountPaid: numeric.nullish(),
	assignedToTeamMemberId: z.string().nullish(),
	balance: numeric.nullish(),
	billingAddress: record.nullish(),
	calculateTax2OnTax1: z.boolean().nullish(),
	confirmerTeamMemberId: z.string().nullish(),
	contactName: z.string().nullish(),
	currencyId: z.string().nullish(),
	customerId: z.string().nullish(),
	customFields: record.nullish(),
	dueDate: z.string().nullish(),
	email: z.string().nullish(),
	exchangeRate: numeric.nullish(),
	exchangeRateAutoPulled: z.string().nullish(),
	externalId: z.string().nullish(),
	inventoryStatus: z.string().nullish(),
	invoicedDate: z.string().nullish(),
	isCancelled: z.boolean().nullish(),
	isCompleted: z.boolean().nullish(),
	isFullyPicked: z.boolean().nullish(),
	isInvoiced: z.boolean().nullish(),
	isPicking: z.boolean().nullish(),
	isPrioritized: z.boolean().nullish(),
	isQuote: z.boolean().nullish(),
	isTaxInclusive: z.boolean().nullish(),
	lastModifiedById: z.string().nullish(),
	lastModifiedDateTime: z.string().nullish(),
	locationId: z.string().nullish(),
	needsConfirmation: z.boolean().nullish(),
	nonCustomerCost: record.nullish(),
	orderDate: z.string().nullish(),
	orderFreight: numeric.nullish(),
	orderNumber: z.string().nullish(),
	orderRemarks: z.string().nullish(),
	packRemarks: z.string().nullish(),
	paymentStatus: z.string().nullish(),
	paymentTermsId: z.string().nullish(),
	phone: z.string().nullish(),
	pickRemarks: z.string().nullish(),
	poNumber: z.string().nullish(),
	pricingSchemeId: z.string().nullish(),
	requestedShipDate: z.string().nullish(),
	restockRemarks: z.string().nullish(),
	returnFee: numeric.nullish(),
	returnFreight: numeric.nullish(),
	returnRemarks: z.string().nullish(),
	salesOrderId: z.string().nullish(),
	salesRep: z.string().nullish(),
	salesRepTeamMemberId: z.string().nullish(),
	sameBillingAndShipping: z.boolean().nullish(),
	shippingAddress: record.nullish(),
	shipRemarks: z.string().nullish(),
	shipToCompanyName: z.string().nullish(),
	showShipping: z.boolean().nullish(),
	source: z.string().nullish(),
	subTotal: numeric.nullish(),
	tax1: numeric.nullish(),
	tax1Name: z.string().nullish(),
	tax1OnShipping: z.boolean().nullish(),
	tax1Rate: numeric.nullish(),
	tax2: numeric.nullish(),
	tax2Name: z.string().nullish(),
	tax2OnShipping: z.boolean().nullish(),
	tax2Rate: numeric.nullish(),
	taxingSchemeId: z.string().nullish(),
	timestamp: z.string().nullish(),
	total: numeric.nullish(),
	assignedToTeamMember: record.nullish(),
	attachments: z.array(record).nullish(),
	confirmerTeamMember: record.nullish(),
	costOfGoodsSold: record.nullish(),
	currency: record.nullish(),
	customer: record.nullish(),
	lastModifiedBy: record.nullish(),
	lines: z.array(record).nullish(),
	location: record.nullish(),
	packLines: z.array(record).nullish(),
	paymentLines: z.array(record).nullish(),
	paymentTerms: record.nullish(),
	pickAllocationFailures: z.array(record).nullish(),
	pickAllocationLines: z.array(record).nullish(),
	pickLines: z.array(record).nullish(),
	pricingScheme: record.nullish(),
	restockLines: z.array(record).nullish(),
	salesRepTeamMember: record.nullish(),
	shipLines: z.array(record).nullish(),
	taxingScheme: record.nullish(),
});
const lineCostOfGoodsSold2 = z.strictObject({
	costOfGoodsSold: decimal
		.nullable()
		.optional()
		.describe(
			'For completed orders, the cost of goods sold in your home currency',
		),
	salesOrderCostOfGoodsSoldId: z
		.string()
		.optional()
		.describe('The primary identifier of this cost information.'),
});
const lineLines2 = z.strictObject({
	customFields: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'Custom fields for this line, keyed by the propertyName of each custom field definition with entity type salesOrderLine. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
		),
	description: z
		.string()
		.optional()
		.describe(
			'A human-readable description for the product being ordered or returned (can be customized specifically this order)',
		),
	discount: lineNonCustomerCost
		.optional()
		.describe('A discount applied to each unit for this line.'),
	isDiscarded: z
		.boolean()
		.optional()
		.describe(
			'For lines with negative quantities, true if the items should be discarded, not restocked (e.g. for damaged items)',
		),
	lineNum: z
		.number()
		.int()
		.optional()
		.describe(
			'The display order position of this line within the order. On save, the position of the line in the Lines list is authoritative.',
		),
	productId: guid,
	quantity: lineQuantity.describe(
		'The quantity being ordered. If negative, then treat this as a return.',
	),
	returnDate: when
		.nullable()
		.optional()
		.describe(
			'For lines with negative quantities, the date the item was returned.',
		),
	serviceCompleted: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'For service lines, whether the service has been completed. Should be null if not a service, or not-null if a service.',
		),
	subTotal: decimal
		.optional()
		.describe(
			'The subtotal for this line (calculated from Quantity, UnitPrice and Discount)',
		),
	tax1Rate: decimal
		.optional()
		.describe('The primary tax rate charged for this line'),
	tax2Rate: decimal
		.optional()
		.describe('The secondary tax rate charged for this line'),
	taxCodeId: guid.nullable().optional(),
	unitPrice: decimal.describe('The price charged per unit of measure'),
});
const linePackLines2 = z.strictObject({
	containerNumber: z
		.string()
		.optional()
		.describe(
			'The container/box number that this product is being packed into',
		),
	customFields: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'Custom fields for this pack line, keyed by the propertyName of each custom field definition with entity type salesOrderPackLine. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
		),
	description: z
		.string()
		.optional()
		.describe(
			'A human-readable description for the product being packed (can be customized specifically this order)',
		),
	lotId: guid.nullable().optional(),
	productId: guid,
	quantity: lineQuantity.describe('The quantity being picked'),
});
const linePaymentLines2 = z.strictObject({
	amount: decimal.describe('The amount being paid'),
	customFields: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'Custom fields for this payment line, keyed by the propertyName of each custom field definition with entity type salesOrderPaymentLine. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
		),
	datePaid: when
		.optional()
		.describe('The date this payment or refund was made'),
	lineNum: z
		.number()
		.int()
		.optional()
		.describe('A number representing the sequence of this payment line'),
	paymentMethod: z.string().optional().describe('Method of payment'),
	paymentType: z
		.enum([
			'Payment',
			'BatchPayment',
			'ApplyCredit',
			'ConvertToCredit',
			'Refund',
			'InFlowPay',
			'Exchange',
		])
		.optional()
		.describe('The type of payment or refund'),
	referenceNumber: z
		.string()
		.optional()
		.describe('A reference number for this payment, e.g. check number'),
	remarks: z
		.string()
		.optional()
		.describe('Any extra remarks about this payment'),
});
const linePickAllocationFailures2 = z.strictObject({
	customFields: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'Custom fields for this failure, keyed by the propertyName of each custom field definition with entity type salesOrderPickLine: a failure is a pick list row with nothing to pick from yet, and its values move onto the allocation or pick line that replaces it. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
		),
	hasExpiredLotsInStock: z
		.boolean()
		.optional()
		.describe(
			'Whether the product has expired lots in stock (excluded from allocation)',
		),
	lineNum: z
		.number()
		.int()
		.optional()
		.describe(
			'Line number shared with PickLines and PickAllocationLines for UI ordering',
		),
	productId: guid,
	quantity: lineQuantity.describe('The quantity that could not be allocated'),
});
const linePickAllocationLines2 = z.strictObject({
	customFields: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'Custom fields for this allocation, keyed by the propertyName of each custom field definition with entity type salesOrderPickLine: an allocation is a pick list row that has not been picked yet, and its values move onto the pick line when it is. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
		),
	lineNum: z
		.number()
		.int()
		.optional()
		.describe(
			'Line number shared with PickLines and PickAllocationFailures for UI ordering',
		),
	locationId: guid.nullable().optional(),
	lotId: guid.nullable().optional(),
	productId: guid,
	quantity: lineQuantity.describe('The quantity being allocated'),
	sublocation: z
		.string()
		.optional()
		.describe('The sublocation this product is allocated from'),
});
const linePickLines2 = z.strictObject({
	customFields: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'Custom fields for this pick line, keyed by the propertyName of each custom field definition with entity type salesOrderPickLine. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
		),
	description: z
		.string()
		.optional()
		.describe(
			'A human-readable description for the product being picked (can be customized specifically this order)',
		),
	lineNum: z
		.number()
		.int()
		.optional()
		.describe(
			'The display order position of this pick line within the pick list.',
		),
	locationId: guid.nullable().optional(),
	lotId: guid.nullable().optional(),
	pickDate: when.optional().describe('The date that this line was picked'),
	productId: guid,
	quantity: lineQuantity.describe('The quantity being picked'),
	sublocation: z
		.string()
		.optional()
		.describe('The sublocation this product is being picked from'),
});
const lineRestockLines2 = z.strictObject({
	customFields: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'Custom fields for this restock line, keyed by the propertyName of each custom field definition with entity type salesOrderRestockLine. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
		),
	description: z
		.string()
		.optional()
		.describe(
			'A human-readable description for the product being restocked (can be customized specifically this order)',
		),
	locationId: guid.nullable().optional(),
	lotId: guid.nullable().optional(),
	productId: guid,
	quantity: lineQuantity.describe('The quantity being restocked'),
	restockDate: when
		.optional()
		.describe('The date that this item was restocked'),
	sublocation: z
		.string()
		.optional()
		.describe('The sublocation that this item is being restocked into'),
});
const lineShipLines2 = z.strictObject({
	carrier: z
		.string()
		.optional()
		.describe('The carrier or shipping method for these items'),
	containers: z
		.array(z.string())
		.optional()
		.describe(
			'A list of container numbers (see SalesOrderPackLine) being shipped',
		),
	customFields: z
		.record(z.string(), z.json())
		.optional()
		.describe(
			'Custom fields for this ship line, keyed by the propertyName of each custom field definition with entity type salesOrderShipLine. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
		),
	easyPostConfirmationEmailAddress: z
		.string()
		.optional()
		.describe(
			'The email address associated with the shipment, will be used for the EasyPost confirmation email when the shipment starts.',
		),
	shippedDate: when
		.nullable()
		.optional()
		.describe('The date these items were shipped'),
	trackingNumber: z
		.string()
		.optional()
		.describe('The tracking number associated with shipment'),
});
const lineLines3 = z
	.strictObject({
		description: z
			.string()
			.optional()
			.describe(
				'A human-readable description for the product being ordered or returned (can be customized specifically this order)',
			),
		discount: lineNonCustomerCost
			.optional()
			.describe('A discount applied to each unit for this line.'),
		lineNum: z
			.number()
			.int()
			.optional()
			.describe(
				'The display order position of this line within the order. On save, the position of the line in the Lines list is authoritative.',
			),
		productHeight: decimal
			.nullable()
			.optional()
			.describe(
				'The per-standard-unit height of the product being ordered. Used as an estimate when purchasing cost is split by volume. Ignored for lines with negative quantity.',
			),
		productId: guid.nullable().optional(),
		productLength: decimal
			.nullable()
			.optional()
			.describe(
				'The per-standard-unit length of the product being ordered. Used as an estimate when purchasing cost is split by volume. Ignored for lines with negative quantity.',
			),
		productWeight: decimal
			.nullable()
			.optional()
			.describe(
				'The per-standard-unit weight of the product being ordered. Used as an estimate when purchasing cost is split by weight. Ignored for lines with negative quantity.',
			),
		productWidth: decimal
			.nullable()
			.optional()
			.describe(
				'The per-standard-unit width of the product being ordered. Used as an estimate when purchasing cost is split by volume. Ignored for lines with negative quantity.',
			),
		purchaseOrderLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		quantity: lineQuantity
			.optional()
			.describe(
				'The quantity being ordered. If negative, then treat this as a return.',
			),
		returnDate: when
			.nullable()
			.optional()
			.describe(
				'For lines with negative quantities, the date the item was returned.',
			),
		serviceCompleted: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'For service lines, whether the service has been completed. Should be null if not a service, or not-null if a service.',
			),
		subTotal: decimal
			.optional()
			.describe(
				'The subtotal for this line (calculated from Quantity, UnitPrice and Discount)',
			),
		tax1Rate: decimal
			.optional()
			.describe('The primary tax rate charged for this line'),
		tax2Rate: decimal
			.optional()
			.describe('The secondary tax rate charged for this line'),
		taxCodeId: guid.nullable().optional(),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
		unitPrice: decimal
			.optional()
			.describe('The price charged per unit of measure'),
		vendorItemCode: z
			.string()
			.optional()
			.describe('The code that this vendor uses to refer to the product'),
	})
	.refine(
		(v) =>
			v.purchaseOrderLineId != null ||
			(v.productId != null && v.quantity != null && v.unitPrice != null),
		'A line without its ID is a new one and needs productId, quantity, unitPrice',
	);
const linePaymentLines3 = z
	.strictObject({
		amount: decimal.optional(),
		datePaid: when.optional(),
		paymentMethod: z.string().optional(),
		paymentType: z
			.enum([
				'Payment',
				'BatchPayment',
				'ApplyCredit',
				'ConvertToCredit',
				'Refund',
				'InFlowPay',
				'Exchange',
			])
			.optional(),
		purchaseOrderPaymentHistoryLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		referenceNumber: z.string().optional(),
		remarks: z.string().optional(),
		timestamp: z.string().optional(),
	})
	.refine(
		(v) => v.purchaseOrderPaymentHistoryLineId != null || v.amount != null,
		'A line without its ID is a new one and needs amount',
	);
const lineReceiveLines = z
	.strictObject({
		description: z
			.string()
			.optional()
			.describe(
				'A human-readable description for the product being received (can be customized specifically this order)',
			),
		locationId: guid.nullable().optional(),
		lotId: guid.nullable().optional(),
		productHeight: decimal
			.nullable()
			.optional()
			.describe(
				'The per-standard-unit height of the product being received. Used when purchasing cost is split by volume.',
			),
		productId: guid.nullable().optional(),
		productLength: decimal
			.nullable()
			.optional()
			.describe(
				'The per-standard-unit length of the product being received. Used when purchasing cost is split by volume.',
			),
		productWeight: decimal
			.nullable()
			.optional()
			.describe(
				'The per-standard-unit weight of the product being received. Used when purchasing cost is split by weight.',
			),
		productWidth: decimal
			.nullable()
			.optional()
			.describe(
				'The per-standard-unit width of the product being received. Used when purchasing cost is split by volume.',
			),
		purchaseOrderReceiveLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		quantity: lineQuantity.optional().describe('The quantity being received'),
		receiveDate: when
			.optional()
			.describe('The date that this line was received'),
		sublocation: z
			.string()
			.optional()
			.describe('The sublocation this product is being received into'),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
		vendorItemCode: z
			.string()
			.optional()
			.describe('The code that this vendor uses to refer to the product'),
	})
	.refine(
		(v) =>
			v.purchaseOrderReceiveLineId != null ||
			(v.productId != null && v.quantity != null),
		'A line without its ID is a new one and needs productId, quantity',
	);
const lineUnstockLines = z
	.strictObject({
		description: z
			.string()
			.optional()
			.describe(
				'A human-readable description for the product being unstocked (can be customized specifically this order)',
			),
		locationId: guid
			.nullable()
			.optional()
			.describe('The location this product is being unstocked from'),
		lotId: guid.nullable().optional(),
		productId: guid.nullable().optional(),
		purchaseOrderUnstockLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		quantity: lineQuantity.optional().describe('The quantity being received'),
		sublocation: z
			.string()
			.optional()
			.describe('The sublocation this product is being unstocked from'),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
		unstockDate: when
			.optional()
			.describe('The date that this line was removed from stock'),
		vendorItemCode: z
			.string()
			.optional()
			.describe('The code that this vendor uses to refer to the product'),
	})
	.refine(
		(v) =>
			v.purchaseOrderUnstockLineId != null ||
			(v.productId != null && v.quantity != null),
		'A line without its ID is a new one and needs productId, quantity',
	);
const outPurchaseOrder = z.looseObject({
	amountPaid: numeric.nullish(),
	approverTeamMemberId: z.string().nullish(),
	assignedToTeamMemberId: z.string().nullish(),
	balance: numeric.nullish(),
	calculateTax2OnTax1: z.boolean().nullish(),
	carrier: z.string().nullish(),
	contactName: z.string().nullish(),
	currencyId: z.string().nullish(),
	customFields: record.nullish(),
	dueDate: z.string().nullish(),
	email: z.string().nullish(),
	exchangeRate: numeric.nullish(),
	exchangeRateAutoPulled: z.string().nullish(),
	freight: numeric.nullish(),
	inventoryStatus: z.string().nullish(),
	isCancelled: z.boolean().nullish(),
	isCompleted: z.boolean().nullish(),
	isQuote: z.boolean().nullish(),
	isTaxInclusive: z.boolean().nullish(),
	lastModifiedById: z.string().nullish(),
	lastModifiedDateTime: z.string().nullish(),
	locationId: z.string().nullish(),
	nonVendorCosts: record.nullish(),
	orderDate: z.string().nullish(),
	orderNumber: z.string().nullish(),
	orderRemarks: z.string().nullish(),
	paymentStatus: z.string().nullish(),
	paymentTermsId: z.string().nullish(),
	phone: z.string().nullish(),
	purchaseOrderId: z.string().nullish(),
	receiveRemarks: z.string().nullish(),
	requestShipDate: z.string().nullish(),
	returnExtra: numeric.nullish(),
	returnFee: numeric.nullish(),
	returnRemarks: z.string().nullish(),
	shipToAddress: record.nullish(),
	shipToCompanyName: z.string().nullish(),
	showShipping: z.boolean().nullish(),
	subTotal: numeric.nullish(),
	tax1: numeric.nullish(),
	tax1Name: z.string().nullish(),
	tax1OnShipping: z.boolean().nullish(),
	tax1Rate: numeric.nullish(),
	tax2: numeric.nullish(),
	tax2Name: z.string().nullish(),
	tax2OnShipping: z.boolean().nullish(),
	tax2Rate: numeric.nullish(),
	taxingSchemeId: z.string().nullish(),
	timestamp: z.string().nullish(),
	total: numeric.nullish(),
	unstockRemarks: z.string().nullish(),
	vendorAddress: record.nullish(),
	vendorId: z.string().nullish(),
	vendorOrderNumber: z.string().nullish(),
	approverTeamMember: record.nullish(),
	assignedToTeamMember: record.nullish(),
	attachments: z.array(record).nullish(),
	currency: record.nullish(),
	lastModifiedBy: record.nullish(),
	lines: z.array(record).nullish(),
	location: record.nullish(),
	paymentLines: z.array(record).nullish(),
	paymentTerms: record.nullish(),
	receiveLines: z.array(record).nullish(),
	taxingScheme: record.nullish(),
	unstockLines: z.array(record).nullish(),
	vendor: record.nullish(),
});
const lineLines4 = z.strictObject({
	description: z
		.string()
		.optional()
		.describe(
			'A human-readable description for the product being ordered or returned (can be customized specifically this order)',
		),
	discount: lineNonCustomerCost
		.optional()
		.describe('A discount applied to each unit for this line.'),
	lineNum: z
		.number()
		.int()
		.optional()
		.describe(
			'The display order position of this line within the order. On save, the position of the line in the Lines list is authoritative.',
		),
	productHeight: decimal
		.nullable()
		.optional()
		.describe(
			'The per-standard-unit height of the product being ordered. Used as an estimate when purchasing cost is split by volume. Ignored for lines with negative quantity.',
		),
	productId: guid,
	productLength: decimal
		.nullable()
		.optional()
		.describe(
			'The per-standard-unit length of the product being ordered. Used as an estimate when purchasing cost is split by volume. Ignored for lines with negative quantity.',
		),
	productWeight: decimal
		.nullable()
		.optional()
		.describe(
			'The per-standard-unit weight of the product being ordered. Used as an estimate when purchasing cost is split by weight. Ignored for lines with negative quantity.',
		),
	productWidth: decimal
		.nullable()
		.optional()
		.describe(
			'The per-standard-unit width of the product being ordered. Used as an estimate when purchasing cost is split by volume. Ignored for lines with negative quantity.',
		),
	quantity: lineQuantity.describe(
		'The quantity being ordered. If negative, then treat this as a return.',
	),
	returnDate: when
		.nullable()
		.optional()
		.describe(
			'For lines with negative quantities, the date the item was returned.',
		),
	serviceCompleted: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'For service lines, whether the service has been completed. Should be null if not a service, or not-null if a service.',
		),
	subTotal: decimal
		.optional()
		.describe(
			'The subtotal for this line (calculated from Quantity, UnitPrice and Discount)',
		),
	tax1Rate: decimal
		.optional()
		.describe('The primary tax rate charged for this line'),
	tax2Rate: decimal
		.optional()
		.describe('The secondary tax rate charged for this line'),
	taxCodeId: guid.nullable().optional(),
	unitPrice: decimal.describe('The price charged per unit of measure'),
	vendorItemCode: z
		.string()
		.optional()
		.describe('The code that this vendor uses to refer to the product'),
});
const linePaymentLines4 = z.strictObject({
	amount: decimal,
	datePaid: when.optional(),
	paymentMethod: z.string().optional(),
	paymentType: z
		.enum([
			'Payment',
			'BatchPayment',
			'ApplyCredit',
			'ConvertToCredit',
			'Refund',
			'InFlowPay',
			'Exchange',
		])
		.optional(),
	referenceNumber: z.string().optional(),
	remarks: z.string().optional(),
});
const lineReceiveLines2 = z.strictObject({
	description: z
		.string()
		.optional()
		.describe(
			'A human-readable description for the product being received (can be customized specifically this order)',
		),
	locationId: guid.nullable().optional(),
	lotId: guid.nullable().optional(),
	productHeight: decimal
		.nullable()
		.optional()
		.describe(
			'The per-standard-unit height of the product being received. Used when purchasing cost is split by volume.',
		),
	productId: guid,
	productLength: decimal
		.nullable()
		.optional()
		.describe(
			'The per-standard-unit length of the product being received. Used when purchasing cost is split by volume.',
		),
	productWeight: decimal
		.nullable()
		.optional()
		.describe(
			'The per-standard-unit weight of the product being received. Used when purchasing cost is split by weight.',
		),
	productWidth: decimal
		.nullable()
		.optional()
		.describe(
			'The per-standard-unit width of the product being received. Used when purchasing cost is split by volume.',
		),
	quantity: lineQuantity.describe('The quantity being received'),
	receiveDate: when.optional().describe('The date that this line was received'),
	sublocation: z
		.string()
		.optional()
		.describe('The sublocation this product is being received into'),
	vendorItemCode: z
		.string()
		.optional()
		.describe('The code that this vendor uses to refer to the product'),
});
const lineUnstockLines2 = z.strictObject({
	description: z
		.string()
		.optional()
		.describe(
			'A human-readable description for the product being unstocked (can be customized specifically this order)',
		),
	locationId: guid
		.nullable()
		.optional()
		.describe('The location this product is being unstocked from'),
	lotId: guid.nullable().optional(),
	productId: guid,
	quantity: lineQuantity.describe('The quantity being received'),
	sublocation: z
		.string()
		.optional()
		.describe('The sublocation this product is being unstocked from'),
	unstockDate: when
		.optional()
		.describe('The date that this line was removed from stock'),
	vendorItemCode: z
		.string()
		.optional()
		.describe('The code that this vendor uses to refer to the product'),
});
const outManufacturingOrder = z.looseObject({
	assignedToTeamMemberId: z.string().nullish(),
	completedDate: z.string().nullish(),
	currencyId: z.string().nullish(),
	customFields: record.nullish(),
	dueDate: z.string().nullish(),
	extraCosts: numeric.nullish(),
	isCancelled: z.boolean().nullish(),
	isCompleted: z.boolean().nullish(),
	isPrioritized: z.boolean().nullish(),
	lastModifiedById: z.string().nullish(),
	lastModifiedDateTime: z.string().nullish(),
	locationId: z.string().nullish(),
	manufacturingOrderId: z.string().nullish(),
	manufacturingOrderNumber: z.string().nullish(),
	numFinishedProducts: numeric.nullish(),
	orderDate: z.string().nullish(),
	pickRemarks: z.string().nullish(),
	primaryFinishedProductId: z.string().nullish(),
	putAwayRemarks: z.string().nullish(),
	remarks: z.string().nullish(),
	splitPartNumber: numeric.nullish(),
	status: z.string().nullish(),
	timestamp: z.string().nullish(),
	assignedToTeamMember: record.nullish(),
	attachments: z.array(record).nullish(),
	currency: record.nullish(),
	lastModifiedBy: record.nullish(),
	lines: z.array(record).nullish(),
	location: record.nullish(),
	pickLines: z.array(record).nullish(),
	pickMatchings: z.array(record).nullish(),
	primaryFinishedProduct: record.nullish(),
	putLines: z.array(record).nullish(),
});
const lineManufacturingOrderOperationTimesheets = z.strictObject({
	endTime: when
		.nullable()
		.optional()
		.describe('End time for this operation timesheet (if done)'),
	perHourCost: decimal
		.nullable()
		.optional()
		.describe(
			'Estimated variable per-hour operation cost, in home currency, e.g. worker salary.',
		),
	startTime: when
		.optional()
		.describe('Start time for this operation timesheet'),
	useEstimatedDuration: z
		.boolean()
		.optional()
		.describe(
			"Whether this timesheet's duration is derived from the operation's estimated duration from BOM.",
		),
	userId: guid
		.nullable()
		.optional()
		.describe(
			'The inFlow Team Member ID that worked on this operation timesheet',
		),
});
const lineManufacturingOrderOperations = z.strictObject({
	completedDate: when
		.nullable()
		.optional()
		.describe(
			"The date this operation was completed, or null if it's not completed.",
		),
	cost: decimal
		.nullable()
		.optional()
		.describe('A fixed per-unit operation cost, in home currency.'),
	estimatedPerHourCost: decimal
		.nullable()
		.optional()
		.describe(
			'Estimated variable per-hour operation cost, in home currency, e.g. worker salary.',
		),
	estimatedSeconds: decimal
		.nullable()
		.optional()
		.describe(
			'The estimated time required to complete this operation, per-unit.',
		),
	instructions: z
		.string()
		.optional()
		.describe('Instructions for completing this operation'),
	operationTypeId: guid.nullable().optional(),
	remarks: z.string().optional().describe('Remarks for this operation'),
	trackTime: z.boolean().optional().describe('If the operation tracks time.'),
	manufacturingOrderOperationTimesheets: z
		.array(lineManufacturingOrderOperationTimesheets)
		.optional()
		.describe('Operations (tasks) required to complete this assembly.'),
});
const lineParentManufacturingOrderLine = z.strictObject({
	description: z
		.string()
		.optional()
		.describe(
			'A human-readable description for the product (can be customized specifically this order)',
		),
	manufacturingOrderLineId: guid
		.nullable()
		.optional()
		.describe('A GUID of your choice, so other lines can point to this one.'),
	parentManufacturingOrderLineId: guid.nullable().optional(),
	productId: guid.describe(
		'The assembly being created or raw material being consumed',
	),
	quantity: lineQuantity,
	manufacturingOrderOperations: z
		.array(lineManufacturingOrderOperations)
		.optional()
		.describe('Operations (tasks) required to complete this assembly.'),
});
const lineLines5 = z.strictObject({
	description: z
		.string()
		.optional()
		.describe(
			'A human-readable description for the product (can be customized specifically this order)',
		),
	manufacturingOrderLineId: guid
		.nullable()
		.optional()
		.describe('A GUID of your choice, so other lines can point to this one.'),
	parentManufacturingOrderLineId: guid.nullable().optional(),
	productId: guid.describe(
		'The assembly being created or raw material being consumed',
	),
	quantity: lineQuantity,
	manufacturingOrderOperations: z
		.array(lineManufacturingOrderOperations)
		.optional()
		.describe('Operations (tasks) required to complete this assembly.'),
	parentManufacturingOrderLine: lineParentManufacturingOrderLine
		.optional()
		.describe(
			'If this line is part of an assembly, then the parent line represents the assembly.',
		),
});
const linePickLines3 = z.strictObject({
	description: z
		.string()
		.optional()
		.describe(
			'A human-readable description for the product being picked (can be customized specifically this order)',
		),
	locationId: guid.nullable().optional(),
	lotId: guid.nullable().optional(),
	manufacturingOrderPickLineId: guid
		.nullable()
		.optional()
		.describe('A GUID of your choice, so other lines can point to this one.'),
	pickDate: when.optional().describe('The date that this line was picked'),
	productId: guid,
	quantity: lineQuantity.describe('The quantity being picked'),
	sublocation: z
		.string()
		.optional()
		.describe('The sublocation this product is being picked from'),
});
const linePickMatchings = z.strictObject({
	manufacturingOrderLineId: guid.nullable().optional(),
	manufacturingOrderPickLineId: guid.nullable().optional(),
	matchedQuantity: decimal.optional(),
	serial: z.string().optional(),
	manufacturingOrderLine: lineParentManufacturingOrderLine.optional(),
	manufacturingOrderPickLine: linePickLines3.optional(),
});
const linePutLines = z.strictObject({
	description: z
		.string()
		.optional()
		.describe(
			'A human-readable description for the product being put away (can be customized specifically this order)',
		),
	locationId: guid.nullable().optional(),
	lotId: guid.nullable().optional(),
	productId: guid.describe('The product that was put away'),
	quantity: lineQuantity.describe('The quantity being put away'),
	sublocation: z
		.string()
		.optional()
		.describe('The sublocation this product is being put away into'),
});
const lineManufacturingOrderOperationTimesheets2 = z.strictObject({
	endTime: when
		.nullable()
		.optional()
		.describe('End time for this operation timesheet (if done)'),
	manufacturingOrderOperationTimesheetId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	perHourCost: decimal
		.nullable()
		.optional()
		.describe(
			'Estimated variable per-hour operation cost, in home currency, e.g. worker salary.',
		),
	startTime: when
		.optional()
		.describe('Start time for this operation timesheet'),
	timestamp: z
		.string()
		.optional()
		.describe(
			'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
		),
	useEstimatedDuration: z
		.boolean()
		.optional()
		.describe(
			"Whether this timesheet's duration is derived from the operation's estimated duration from BOM.",
		),
	userId: guid
		.nullable()
		.optional()
		.describe(
			'The inFlow Team Member ID that worked on this operation timesheet',
		),
});
const lineManufacturingOrderOperations2 = z.strictObject({
	completedDate: when
		.nullable()
		.optional()
		.describe(
			"The date this operation was completed, or null if it's not completed.",
		),
	cost: decimal
		.nullable()
		.optional()
		.describe('A fixed per-unit operation cost, in home currency.'),
	estimatedPerHourCost: decimal
		.nullable()
		.optional()
		.describe(
			'Estimated variable per-hour operation cost, in home currency, e.g. worker salary.',
		),
	estimatedSeconds: decimal
		.nullable()
		.optional()
		.describe(
			'The estimated time required to complete this operation, per-unit.',
		),
	instructions: z
		.string()
		.optional()
		.describe('Instructions for completing this operation'),
	manufacturingOrderOperationId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	operationTypeId: guid.nullable().optional(),
	remarks: z.string().optional().describe('Remarks for this operation'),
	timestamp: z
		.string()
		.optional()
		.describe(
			'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
		),
	trackTime: z.boolean().optional().describe('If the operation tracks time.'),
	manufacturingOrderOperationTimesheets: z
		.array(lineManufacturingOrderOperationTimesheets2)
		.optional()
		.describe('Operations (tasks) required to complete this assembly.'),
});
const lineParentManufacturingOrderLine2 = z
	.strictObject({
		description: z
			.string()
			.optional()
			.describe(
				'A human-readable description for the product (can be customized specifically this order)',
			),
		manufacturingOrderId: guid.nullable().optional(),
		manufacturingOrderLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		parentManufacturingOrderLineId: guid.nullable().optional(),
		productId: guid
			.nullable()
			.optional()
			.describe('The assembly being created or raw material being consumed'),
		quantity: lineQuantity.optional(),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
		manufacturingOrderOperations: z
			.array(lineManufacturingOrderOperations2)
			.optional()
			.describe('Operations (tasks) required to complete this assembly.'),
	})
	.refine(
		(v) =>
			v.manufacturingOrderLineId != null ||
			(v.productId != null && v.quantity != null),
		'A line without its ID is a new one and needs productId, quantity',
	);
const lineLines6 = z
	.strictObject({
		description: z
			.string()
			.optional()
			.describe(
				'A human-readable description for the product (can be customized specifically this order)',
			),
		manufacturingOrderId: guid.nullable().optional(),
		manufacturingOrderLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		parentManufacturingOrderLineId: guid.nullable().optional(),
		productId: guid
			.nullable()
			.optional()
			.describe('The assembly being created or raw material being consumed'),
		quantity: lineQuantity.optional(),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
		manufacturingOrderOperations: z
			.array(lineManufacturingOrderOperations2)
			.optional()
			.describe('Operations (tasks) required to complete this assembly.'),
		parentManufacturingOrderLine: lineParentManufacturingOrderLine2
			.optional()
			.describe(
				'If this line is part of an assembly, then the parent line represents the assembly.',
			),
	})
	.refine(
		(v) =>
			v.manufacturingOrderLineId != null ||
			(v.productId != null && v.quantity != null),
		'A line without its ID is a new one and needs productId, quantity',
	);
const linePickLines4 = z
	.strictObject({
		description: z
			.string()
			.optional()
			.describe(
				'A human-readable description for the product being picked (can be customized specifically this order)',
			),
		locationId: guid.nullable().optional(),
		lotId: guid.nullable().optional(),
		manufacturingOrderId: guid.nullable().optional(),
		manufacturingOrderPickLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		pickDate: when.optional().describe('The date that this line was picked'),
		productId: guid.nullable().optional(),
		quantity: lineQuantity.optional().describe('The quantity being picked'),
		sublocation: z
			.string()
			.optional()
			.describe('The sublocation this product is being picked from'),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
	})
	.refine(
		(v) =>
			v.manufacturingOrderPickLineId != null ||
			(v.productId != null && v.quantity != null),
		'A line without its ID is a new one and needs productId, quantity',
	);
const linePickMatchings2 = z.strictObject({
	manufacturingOrderId: guid.nullable().optional(),
	manufacturingOrderLineId: guid.nullable().optional(),
	manufacturingOrderPickLineId: guid.nullable().optional(),
	manufacturingOrderPickMatchingId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	matchedQuantity: decimal.optional(),
	serial: z.string().optional(),
	timestamp: z
		.string()
		.optional()
		.describe(
			'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
		),
	manufacturingOrderLine: lineParentManufacturingOrderLine2.optional(),
	manufacturingOrderPickLine: linePickLines4.optional(),
});
const linePutLines2 = z
	.strictObject({
		description: z
			.string()
			.optional()
			.describe(
				'A human-readable description for the product being put away (can be customized specifically this order)',
			),
		locationId: guid.nullable().optional(),
		lotId: guid.nullable().optional(),
		manufacturingOrderId: guid.nullable().optional(),
		manufacturingOrderPutLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		productId: guid
			.nullable()
			.optional()
			.describe('The product that was put away'),
		quantity: lineQuantity.optional().describe('The quantity being put away'),
		sublocation: z
			.string()
			.optional()
			.describe('The sublocation this product is being put away into'),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
	})
	.refine(
		(v) =>
			v.manufacturingOrderPutLineId != null ||
			(v.productId != null && v.quantity != null),
		'A line without its ID is a new one and needs productId, quantity',
	);
const outStockAdjustment = z.looseObject({
	adjustmentNumber: z.string().nullish(),
	adjustmentReasonId: z.string().nullish(),
	customFields: record.nullish(),
	date: z.string().nullish(),
	isCancelled: z.boolean().nullish(),
	lastModifiedById: z.string().nullish(),
	lastModifiedDateTime: z.string().nullish(),
	locationId: z.string().nullish(),
	remarks: z.string().nullish(),
	stockAdjustmentId: z.string().nullish(),
	timestamp: z.string().nullish(),
	adjustmentReason: record.nullish(),
	attachments: z.array(record).nullish(),
	lastModifiedBy: record.nullish(),
	lines: z.array(record).nullish(),
	location: record.nullish(),
});
const lineLines7 = z.strictObject({
	description: z
		.string()
		.optional()
		.describe(
			'A human-readable description for the product being adjusted (can be customized specifically for this adjustment)',
		),
	lotId: guid.nullable().optional(),
	productId: guid,
	quantity: lineQuantity.describe('The quantity being adjusted'),
	sublocation: z
		.string()
		.optional()
		.describe('The sublocation this inventory is being adjusted in'),
});
const lineLines8 = z
	.strictObject({
		description: z
			.string()
			.optional()
			.describe(
				'A human-readable description for the product being adjusted (can be customized specifically for this adjustment)',
			),
		lotId: guid.nullable().optional(),
		productId: guid.nullable().optional(),
		quantity: lineQuantity.optional().describe('The quantity being adjusted'),
		stockAdjustmentLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		sublocation: z
			.string()
			.optional()
			.describe('The sublocation this inventory is being adjusted in'),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
	})
	.refine(
		(v) =>
			v.stockAdjustmentLineId != null ||
			(v.productId != null && v.quantity != null),
		'A line without its ID is a new one and needs productId, quantity',
	);
const outStockTransfer = z.looseObject({
	assignedToTeamMemberId: z.string().nullish(),
	customFields: record.nullish(),
	fromLocationId: z.string().nullish(),
	isCancelled: z.boolean().nullish(),
	lastModifiedById: z.string().nullish(),
	lastModifiedDateTime: z.string().nullish(),
	receivedDate: z.string().nullish(),
	remarks: z.string().nullish(),
	sentDate: z.string().nullish(),
	status: z.string().nullish(),
	stockTransferId: z.string().nullish(),
	timestamp: z.string().nullish(),
	toLocationId: z.string().nullish(),
	transferDate: z.string().nullish(),
	transferNumber: z.string().nullish(),
	assignedToTeamMember: record.nullish(),
	attachments: z.array(record).nullish(),
	fromLocation: record.nullish(),
	lastModifiedBy: record.nullish(),
	lines: z.array(record).nullish(),
	toLocation: record.nullish(),
});
const lineLines9 = z.strictObject({
	description: z
		.string()
		.optional()
		.describe(
			'A human-readable description for the product being adjusted (can be customized specifically for this transfer)',
		),
	fromSublocation: z
		.string()
		.optional()
		.describe(
			'The sublocation (within the source location) where inventory is being moved from',
		),
	lotId: guid.nullable().optional(),
	productId: guid,
	quantity: lineQuantity.describe('The quantity being moved'),
	toSublocation: z
		.string()
		.optional()
		.describe(
			'The sublocation (within the destination location) where inventory is being moved to',
		),
});
const lineLines10 = z
	.strictObject({
		description: z
			.string()
			.optional()
			.describe(
				'A human-readable description for the product being adjusted (can be customized specifically for this transfer)',
			),
		fromSublocation: z
			.string()
			.optional()
			.describe(
				'The sublocation (within the source location) where inventory is being moved from',
			),
		lotId: guid.nullable().optional(),
		productId: guid.nullable().optional(),
		quantity: lineQuantity.optional().describe('The quantity being moved'),
		stockTransferLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
		toSublocation: z
			.string()
			.optional()
			.describe(
				'The sublocation (within the destination location) where inventory is being moved to',
			),
	})
	.refine(
		(v) =>
			v.stockTransferLineId != null ||
			(v.productId != null && v.quantity != null),
		'A line without its ID is a new one and needs productId, quantity',
	);
const outStockCount = z.looseObject({
	assignedToTeamMemberId: z.string().nullish(),
	completedDate: z.string().nullish(),
	customFields: record.nullish(),
	isCancelled: z.boolean().nullish(),
	isCompleted: z.boolean().nullish(),
	isPrepared: z.boolean().nullish(),
	isReviewed: z.boolean().nullish(),
	isStarted: z.boolean().nullish(),
	lastModifiedById: z.string().nullish(),
	lastModifiedDateTime: z.string().nullish(),
	locationId: z.string().nullish(),
	remarks: z.string().nullish(),
	startedDate: z.string().nullish(),
	status: z.string().nullish(),
	stockCountId: z.string().nullish(),
	stockCountNumber: z.string().nullish(),
	timestamp: z.string().nullish(),
	assignedToTeamMember: record.nullish(),
	attachments: z.array(record).nullish(),
	lastModifiedBy: record.nullish(),
	location: record.nullish(),
	sheets: z.array(record).nullish(),
});
const lineLines11 = z.strictObject({
	countedQuantity: lineQuantity
		.optional()
		.describe('The quantity actually counted'),
	description: z
		.string()
		.optional()
		.describe(
			'A human-readable description for the product being counted (can be customized specifically for this count sheet)',
		),
	lotId: guid.nullable().optional(),
	productId: guid,
	snapshotQuantity: lineQuantity
		.optional()
		.describe('The quantity as-expected by an inFlow snapshot'),
	sublocation: z
		.string()
		.optional()
		.describe('The sublocation this inventory is being counted for'),
});
const lineSheets = z.strictObject({
	assignedToTeamMemberId: guid.nullable().optional(),
	completedDate: when
		.nullable()
		.optional()
		.describe('The date this sheet was completed'),
	isCancelled: z
		.boolean()
		.optional()
		.describe(
			'Whether this count sheet is cancelled (being cancelled voids inventory adjustments)',
		),
	isCompleted: z
		.boolean()
		.optional()
		.describe(
			'Whether this count sheet is completed (inventory adjustmentments are made when completed)',
		),
	remarks: z
		.string()
		.optional()
		.describe('Any extra comments on this count sheet'),
	sheetNumber: z
		.number()
		.int()
		.optional()
		.describe('The number of this sheet as part of the stock count'),
	startedDate: when
		.nullable()
		.optional()
		.describe('The date this sheet was started'),
	status: z
		.enum(['Open', 'InProgress', 'Completed'])
		.optional()
		.describe('The status of this count sheet'),
	lines: z
		.array(lineLines11)
		.optional()
		.describe('Lines representing which inventory levels are being adjusted'),
});
const lineLines12 = z
	.strictObject({
		countedQuantity: lineQuantity
			.optional()
			.describe('The quantity actually counted'),
		countSheetLineId: guid
			.nullable()
			.optional()
			.describe(
				'The ID of a stored line. One without it is added as a new line.',
			),
		description: z
			.string()
			.optional()
			.describe(
				'A human-readable description for the product being counted (can be customized specifically for this count sheet)',
			),
		lotId: guid.nullable().optional(),
		productId: guid.nullable().optional(),
		snapshotQuantity: lineQuantity
			.optional()
			.describe('The quantity as-expected by an inFlow snapshot'),
		sublocation: z
			.string()
			.optional()
			.describe('The sublocation this inventory is being counted for'),
		timestamp: z
			.string()
			.optional()
			.describe(
				'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
			),
	})
	.refine(
		(v) => v.countSheetLineId != null || v.productId != null,
		'A line without its ID is a new one and needs productId',
	);
const lineSheets2 = z.strictObject({
	assignedToTeamMemberId: guid.nullable().optional(),
	completedDate: when
		.nullable()
		.optional()
		.describe('The date this sheet was completed'),
	countSheetId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	isCancelled: z
		.boolean()
		.optional()
		.describe(
			'Whether this count sheet is cancelled (being cancelled voids inventory adjustments)',
		),
	isCompleted: z
		.boolean()
		.optional()
		.describe(
			'Whether this count sheet is completed (inventory adjustmentments are made when completed)',
		),
	remarks: z
		.string()
		.optional()
		.describe('Any extra comments on this count sheet'),
	sheetNumber: z
		.number()
		.int()
		.optional()
		.describe('The number of this sheet as part of the stock count'),
	startedDate: when
		.nullable()
		.optional()
		.describe('The date this sheet was started'),
	status: z
		.enum(['Open', 'InProgress', 'Completed'])
		.optional()
		.describe('The status of this count sheet'),
	stockCountId: guid.nullable().optional(),
	timestamp: z
		.string()
		.optional()
		.describe(
			'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
		),
	lines: z
		.array(lineLines12)
		.optional()
		.describe('Lines representing which inventory levels are being adjusted'),
});
const outCountSheet = z.looseObject({
	assignedToTeamMemberId: z.string().nullish(),
	completedDate: z.string().nullish(),
	countSheetId: z.string().nullish(),
	isCancelled: z.boolean().nullish(),
	isCompleted: z.boolean().nullish(),
	lastModifiedById: z.string().nullish(),
	lastModifiedDateTime: z.string().nullish(),
	remarks: z.string().nullish(),
	sheetNumber: numeric.nullish(),
	startedDate: z.string().nullish(),
	status: z.string().nullish(),
	stockCountId: z.string().nullish(),
	timestamp: z.string().nullish(),
	assignedToTeamMember: record.nullish(),
	lastModifiedBy: record.nullish(),
	lines: z.array(record).nullish(),
	stockCount: record.nullish(),
});
const outLot = z.looseObject({
	createdDate: z.string().nullish(),
	customFields: record.nullish(),
	expiryDate: z.string().nullish(),
	lotId: z.string().nullish(),
	lotNumber: z.string().nullish(),
	manufactureDate: z.string().nullish(),
	productId: z.string().nullish(),
	sellByDate: z.string().nullish(),
	product: record.nullish(),
});
const outLocation = z.looseObject({
	address: record.nullish(),
	isActive: z.boolean().nullish(),
	isDefault: z.boolean().nullish(),
	locationId: z.string().nullish(),
	name: z.string().nullish(),
	timestamp: z.string().nullish(),
});
const outSuggestedSublocationsObjectSubset = z.looseObject({
	attributes: record.nullish(),
	relationships: record.nullish(),
	meta: record.nullish(),
});
const outAdjustmentReason = z.looseObject({
	adjustmentReasonId: z.string().nullish(),
	isActive: z.boolean().nullish(),
	isInternal: z.boolean().nullish(),
	name: z.string().nullish(),
});
const outOperationType = z.looseObject({
	estimatedPerHourCost: numeric.nullish(),
	isActive: z.boolean().nullish(),
	isDefault: z.boolean().nullish(),
	name: z.string().nullish(),
	operationTypeId: z.string().nullish(),
	timestamp: z.string().nullish(),
	trackTime: z.boolean().nullish(),
});
const outPaymentTerms = z.looseObject({
	daysDue: numeric.nullish(),
	isActive: z.boolean().nullish(),
	name: z.string().nullish(),
	paymentTermsId: z.string().nullish(),
	timestamp: z.string().nullish(),
});
const outPricingScheme = z.looseObject({
	currencyId: z.string().nullish(),
	isActive: z.boolean().nullish(),
	isDefault: z.boolean().nullish(),
	isTaxInclusive: z.boolean().nullish(),
	name: z.string().nullish(),
	pricingSchemeId: z.string().nullish(),
	timestamp: z.string().nullish(),
	currency: record.nullish(),
	productPrices: z.array(record).nullish(),
});
const lineProductPrices = z.strictObject({
	fixedMarkup: decimal
		.nullable()
		.optional()
		.describe(
			'For FixedMarkup, the percentage markup over the product cost. For FixedPrice, empty.',
		),
	priceType: z
		.enum(['FixedPrice', 'FixedMarkup'])
		.optional()
		.describe(
			'Most commonly FixedPrice for a set price, or FixedMarkup to automatically fluctuate as a markup over the product cost.',
		),
	productId: guid.nullable().optional(),
	unitPrice: decimal
		.nullable()
		.optional()
		.describe(
			"For FixedPrice, the price for 1 sales unit of measure in the pricing scheme's currency. For FixedMarkup, empty.",
		),
});
const lineTaxCodes3 = z.strictObject({
	isActive: z
		.boolean()
		.optional()
		.describe(
			'Tax codes with IsActive = false are deactivated and hidden away for new usage.',
		),
	name: z
		.string()
		.optional()
		.describe('Human-readable name for this tax code.'),
	tax1Rate: decimal
		.optional()
		.describe('Percentage of the primary tax for this tax code.'),
	tax2Rate: decimal
		.optional()
		.describe('Percentage of the secondary tax for this tax code.'),
	taxCodeId: guid
		.nullable()
		.optional()
		.describe(
			'The ID of a stored line. One without it is added as a new line.',
		),
	taxingSchemeId: guid
		.nullable()
		.optional()
		.describe('The taxing scheme that this tax code is for'),
	timestamp: z
		.string()
		.optional()
		.describe(
			'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
		),
});
const outTaxingScheme = z.looseObject({
	calculateTax2OnTax1: z.boolean().nullish(),
	defaultTaxCodeId: z.string().nullish(),
	isActive: z.boolean().nullish(),
	isDefault: z.boolean().nullish(),
	name: z.string().nullish(),
	tax1Name: z.string().nullish(),
	tax1OnShipping: z.boolean().nullish(),
	tax2Name: z.string().nullish(),
	tax2OnShipping: z.boolean().nullish(),
	taxingSchemeId: z.string().nullish(),
	timestamp: z.string().nullish(),
	defaultTaxCode: record.nullish(),
	taxCodes: z.array(record).nullish(),
});
const lineTaxCodes4 = z.strictObject({
	isActive: z
		.boolean()
		.optional()
		.describe(
			'Tax codes with IsActive = false are deactivated and hidden away for new usage.',
		),
	name: z
		.string()
		.optional()
		.describe('Human-readable name for this tax code.'),
	tax1Rate: decimal
		.optional()
		.describe('Percentage of the primary tax for this tax code.'),
	tax2Rate: decimal
		.optional()
		.describe('Percentage of the secondary tax for this tax code.'),
});
const outStockroomUser = z.looseObject({
	isActive: z.boolean().nullish(),
	lastModifiedById: z.string().nullish(),
	name: z.string().nullish(),
	stockroomUserId: z.string().nullish(),
	timestamp: z.string().nullish(),
	lastModifiedBy: record.nullish(),
});
const outCurrency = z.looseObject({
	currencyId: z.string().nullish(),
	decimalPlaces: numeric.nullish(),
	decimalSeparator: z.string().nullish(),
	isoCode: z.string().nullish(),
	isSymbolFirst: z.boolean().nullish(),
	name: z.string().nullish(),
	negativeType: z.string().nullish(),
	symbol: z.string().nullish(),
	thousandsSeparator: z.string().nullish(),
	timestamp: z.string().nullish(),
	currencyConversions: z.array(record).nullish(),
});
const outTaxCode = z.looseObject({
	isActive: z.boolean().nullish(),
	name: z.string().nullish(),
	tax1Rate: numeric.nullish(),
	tax2Rate: numeric.nullish(),
	taxCodeId: z.string().nullish(),
	taxingSchemeId: z.string().nullish(),
	timestamp: z.string().nullish(),
	taxingScheme: record.nullish(),
});
const outTeamMember = z.looseObject({
	accessAllLocations: z.boolean().nullish(),
	accessLocationIds: z.array(z.json()).nullish(),
	accessRights: z.array(z.json()).nullish(),
	canBeSalesRep: z.boolean().nullish(),
	email: z.string().nullish(),
	isActive: z.boolean().nullish(),
	isInternal: z.boolean().nullish(),
	name: z.string().nullish(),
	teamMemberId: z.string().nullish(),
});
const outCustomFieldDefinition = z.looseObject({
	categoryId: z.string().nullish(),
	customFieldDefinitionId: z.string().nullish(),
	customFieldType: z.string().nullish(),
	entityType: z.string().nullish(),
	isActive: z.boolean().nullish(),
	label: z.string().nullish(),
	propertyName: z.string().nullish(),
	category: record.nullish(),
});
const outCustomFieldDropdownOptionsDetails = z.looseObject({
	dropdownOptions: z.array(z.json()).nullish(),
	entityType: z.string().nullish(),
	id: z.string().nullish(),
	propertyName: z.string().nullish(),
});
const outCustomFields = z.looseObject({
	customFieldsId: z.string().nullish(),
	purchaseOrderCustomFieldPrintLabels: record.nullish(),
	salesOrderCustomFieldPrintLabels: record.nullish(),
	stockAdjustmentCustomFieldPrintLabels: record.nullish(),
	stockTransferCustomFieldPrintLabels: record.nullish(),
	workOrderCustomFieldPrintLabels: record.nullish(),
});
const linePurchaseOrderCustomFieldPrintLabels = z.strictObject({
	custom1Print: z
		.boolean()
		.optional()
		.describe(
			'Determines if the first custom field should be printed for this type.',
		),
	custom2Print: z
		.boolean()
		.optional()
		.describe(
			'Determines if the second custom field should be printed for this type.',
		),
	custom3Print: z
		.boolean()
		.optional()
		.describe(
			'Determines if the third custom field should be printed for this type.',
		),
});
const outNewSavedReportSettings = z.looseObject({
	createdUserId: z.string().nullish(),
	customReportId: z.string().nullish(),
	description: z.string().nullish(),
	isShared: z.boolean().nullish(),
	lastModifiedById: z.string().nullish(),
	name: z.string().nullish(),
	newSavedReportSettingsId: z.string().nullish(),
	reportType: z.string().nullish(),
	timestamp: z.string().nullish(),
	createdUser: record.nullish(),
	lastModifiedBy: record.nullish(),
});
const outBatchJob = z.looseObject({
	batchJobId: z.string().nullish(),
	createDate: z.string().nullish(),
	endDate: z.string().nullish(),
	errorId: z.string().nullish(),
	errorMessage: z.string().nullish(),
	progress: z.string().nullish(),
	result: z.string().nullish(),
	startDate: z.string().nullish(),
	status: z.string().nullish(),
});
const hookBody = z.strictObject({
	url: z
		.url({ protocol: /^https$/ })
		.refine((v) => !v.includes('***'), 'Send the real address'),
	events: z
		.array(
			z.enum([
				'customer.created',
				'customer.updated',
				'vendor.created',
				'vendor.updated',
				'product.created',
				'product.updated',
				'salesOrder.created',
				'salesOrder.updated',
				'purchaseOrder.created',
				'purchaseOrder.updated',
				'manufacturingOrder.created',
				'manufacturingOrder.updated',
				'stockAdjustment.created',
				'stockAdjustment.updated',
				'stockTransfer.created',
				'stockTransfer.updated',
				'stockCount.created',
				'stockCount.updated',
				'inventory.updated',
			]),
		)
		.min(1),
});
const outWebHookSubscription = z.looseObject({
	consecutiveFailureCount: numeric.nullish(),
	events: z.array(z.string()).nullish(),
	isDisabled: z.boolean().nullish(),
	lastFailureMessage: z.string().nullish(),
	secret: z.string().nullish(),
	url: z.string().nullish(),
	webHookSubscriptionId: z.string().nullish(),
});

const productsListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	filter: z
		.strictObject({
			name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			isActive: z.boolean().optional(),
			barcode: z.string().min(1).optional(),
			itemType: z.string().min(1).optional(),
			categoryId: guid.optional(),
			trackLots: z.boolean().optional(),
			lastModifiedDateTime: dates.optional(),
			smart: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Full-text search on name, description, category, barcode and SKU.',
				),
		})
		.optional(),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: purchasingUom, salesUom, attachments, category, cost, defaultImage, defaultPrice, images, inventoryLines, itemBoms, lastModifiedBy, lastVendor, prices, productBarcodes, productOperations, productVariant, reorderSettings, taxCodes, vendorItems. A dot goes deeper.',
		),
});
const productsGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: purchasingUom, salesUom, attachments, category, cost, defaultImage, defaultPrice, images, inventoryLines, itemBoms, lastModifiedBy, lastVendor, prices, productBarcodes, productOperations, productVariant, reorderSettings, taxCodes, vendorItems. A dot goes deeper.',
		),
});
const productsCreateInput = z.strictObject({
	body: z.strictObject({
		autoAssemble: z
			.boolean()
			.optional()
			.describe(
				"Only relevant for products with a bill of materials. Whether this product should be automatically by manufacture order when it's picked from a location where it's not in stock.",
			),
		categoryId: guid.nullable().optional(),
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this product, keyed by the propertyName of each custom field definition with entity type products. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		defaultImageId: guid.nullable().optional(),
		description: z
			.string()
			.optional()
			.describe('A human-readable description for this product.'),
		expiryNotificationDays: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The notification period before expiry, in days. A notification email will be sent at this point before the expiry date. Only possible for Stocked Products with TrackLots and TrackExpiry.',
			),
		height: decimal
			.nullable()
			.optional()
			.describe('Height of this product (unit depends on global setting)'),
		hsTariffNumber: z
			.string()
			.optional()
			.describe(
				'Harmonized Tariff Schedule code for customs when exporting this item. Used to pre-fill for customs forms when shipping.',
			),
		includeQuantityBuildable: z
			.boolean()
			.optional()
			.describe(
				'Only relevant for products with a bill of materials. Whether this product should add the Quantity Buildable when showing quantities.',
			),
		isActive: z
			.boolean()
			.optional()
			.describe(
				'Products with IsActive = false are deactivated and hidden away for future usage.',
			),
		itemType: z
			.enum(['StockedProduct', 'NonstockedProduct', 'Service'])
			.optional()
			.describe(
				'The type of this item. Cannot be changed once set. Stocked Product is most common.',
			),
		lastModifiedDateTime: when
			.optional()
			.describe('Last modified datetime of this product.'),
		lastVendorId: guid.nullable().optional(),
		length: decimal
			.nullable()
			.optional()
			.describe('Length of this product (unit depends on global setting)'),
		name: z
			.string()
			.describe(
				'An item name or title that should be human readable. Must be unique.',
			),
		originCountry: z
			.string()
			.optional()
			.describe(
				'2-character country code for country of origin. Used to pre-fill for customs forms when shipping.',
			),
		purchasingUom: linePurchasingUom
			.optional()
			.describe(
				'Unit of measure with conversion for buying this product, e.g. cases',
			),
		remarks: z
			.string()
			.optional()
			.describe('A space for any extra remarks about this product.'),
		salesUom: linePurchasingUom
			.optional()
			.describe('Unit of measure with conversion for selling this product'),
		sellBeforeExpiryDays: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of days before the Expiry Date that the Sell By Date should be set to by default. Only possible for Stocked Products with TrackLots and TrackExpiry.',
			),
		shelfLifeDays: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The shelf life of this product, in days. Determines how the expiry date of the product will be set. Only possible for Stocked Products with TrackLots and TrackExpiry.',
			),
		sku: z
			.string()
			.optional()
			.describe(
				'A SKU (stock-keeping-unit) code that represents a product in a concise, machine-friendly, way. Optional, but must be unique if specified.',
			),
		standardUomName: z
			.string()
			.optional()
			.describe('Standard unit of measure for tracking this product'),
		trackExpiry: z
			.boolean()
			.optional()
			.describe(
				'Whether this product requires expiry dates. Cannot be changed once set. Only possible for Stocked Products with TrackLots.',
			),
		trackLots: z
			.boolean()
			.optional()
			.describe(
				'Whether this product requires lot numbers. Cannot be changed once set. Only possible for Stocked Products.',
			),
		trackSerials: z
			.boolean()
			.optional()
			.describe(
				'Whether this product requires serial numbers. Cannot be changed once set. Only possible for Stocked Products.',
			),
		weight: decimal
			.nullable()
			.optional()
			.describe('Weight of this product (unit depends on global setting)'),
		width: decimal
			.nullable()
			.optional()
			.describe('Width of this product (unit depends on global setting)'),
		defaultPrice: lineDefaultPrice.optional(),
		images: z.array(lineImages).optional(),
		itemBoms: z.array(lineItemBoms).optional(),
		prices: z.array(lineDefaultPrice).optional(),
		productBarcodes: z.array(lineProductBarcodes).optional(),
		productOperations: z.array(lineProductOperations).optional(),
		productVariant: lineProductVariant
			.optional()
			.describe(
				'The product variant information for this product, if it belongs to a product group. Null for non-variant products.',
			),
		reorderSettings: z.array(lineReorderSettings).optional(),
		taxCodes: z.array(lineTaxCodes).optional(),
		vendorItems: z
			.array(lineVendorItems)
			.optional()
			.describe('A list of vendors that sell this item to you'),
	}),
});
const productsUpdateDetailsInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			categoryId: guid.nullable().optional(),
			customFields: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Custom fields for this product, keyed by the propertyName of each custom field definition with entity type products. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
				),
			description: z
				.string()
				.optional()
				.describe('A human-readable description for this product.'),
			height: decimal
				.nullable()
				.optional()
				.describe('Height of this product (unit depends on global setting)'),
			hsTariffNumber: z
				.string()
				.optional()
				.describe(
					'Harmonized Tariff Schedule code for customs when exporting this item. Used to pre-fill for customs forms when shipping.',
				),
			length: decimal
				.nullable()
				.optional()
				.describe('Length of this product (unit depends on global setting)'),
			name: z
				.string()
				.optional()
				.describe(
					'An item name or title that should be human readable. Must be unique.',
				),
			originCountry: z
				.string()
				.optional()
				.describe(
					'2-character country code for country of origin. Used to pre-fill for customs forms when shipping.',
				),
			remarks: z
				.string()
				.optional()
				.describe('A space for any extra remarks about this product.'),
			sku: z
				.string()
				.optional()
				.describe(
					'A SKU (stock-keeping-unit) code that represents a product in a concise, machine-friendly, way. Optional, but must be unique if specified.',
				),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			weight: decimal
				.nullable()
				.optional()
				.describe('Weight of this product (unit depends on global setting)'),
			width: decimal
				.nullable()
				.optional()
				.describe('Width of this product (unit depends on global setting)'),
			productBarcodes: z.array(lineProductBarcodes2).optional(),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const productsUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			autoAssemble: z
				.boolean()
				.optional()
				.describe(
					"Only relevant for products with a bill of materials. Whether this product should be automatically by manufacture order when it's picked from a location where it's not in stock.",
				),
			categoryId: guid.nullable().optional(),
			customFields: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Custom fields for this product, keyed by the propertyName of each custom field definition with entity type products. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
				),
			defaultImageId: guid.nullable().optional(),
			description: z
				.string()
				.optional()
				.describe('A human-readable description for this product.'),
			expiryNotificationDays: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The notification period before expiry, in days. A notification email will be sent at this point before the expiry date. Only possible for Stocked Products with TrackLots and TrackExpiry.',
				),
			height: decimal
				.nullable()
				.optional()
				.describe('Height of this product (unit depends on global setting)'),
			hsTariffNumber: z
				.string()
				.optional()
				.describe(
					'Harmonized Tariff Schedule code for customs when exporting this item. Used to pre-fill for customs forms when shipping.',
				),
			includeQuantityBuildable: z
				.boolean()
				.optional()
				.describe(
					'Only relevant for products with a bill of materials. Whether this product should add the Quantity Buildable when showing quantities.',
				),
			isActive: z
				.boolean()
				.optional()
				.describe(
					'Products with IsActive = false are deactivated and hidden away for future usage.',
				),
			itemType: z
				.enum(['StockedProduct', 'NonstockedProduct', 'Service'])
				.optional()
				.describe(
					'The type of this item. Cannot be changed once set. Stocked Product is most common.',
				),
			lastModifiedDateTime: when
				.optional()
				.describe('Last modified datetime of this product.'),
			lastVendorId: guid.nullable().optional(),
			length: decimal
				.nullable()
				.optional()
				.describe('Length of this product (unit depends on global setting)'),
			name: z
				.string()
				.optional()
				.describe(
					'An item name or title that should be human readable. Must be unique.',
				),
			originCountry: z
				.string()
				.optional()
				.describe(
					'2-character country code for country of origin. Used to pre-fill for customs forms when shipping.',
				),
			purchasingUom: linePurchasingUom
				.optional()
				.describe(
					'Unit of measure with conversion for buying this product, e.g. cases',
				),
			remarks: z
				.string()
				.optional()
				.describe('A space for any extra remarks about this product.'),
			salesUom: linePurchasingUom
				.optional()
				.describe('Unit of measure with conversion for selling this product'),
			sellBeforeExpiryDays: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The number of days before the Expiry Date that the Sell By Date should be set to by default. Only possible for Stocked Products with TrackLots and TrackExpiry.',
				),
			shelfLifeDays: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'The shelf life of this product, in days. Determines how the expiry date of the product will be set. Only possible for Stocked Products with TrackLots and TrackExpiry.',
				),
			sku: z
				.string()
				.optional()
				.describe(
					'A SKU (stock-keeping-unit) code that represents a product in a concise, machine-friendly, way. Optional, but must be unique if specified.',
				),
			standardUomName: z
				.string()
				.optional()
				.describe('Standard unit of measure for tracking this product'),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			trackExpiry: z
				.boolean()
				.optional()
				.describe(
					'Whether this product requires expiry dates. Cannot be changed once set. Only possible for Stocked Products with TrackLots.',
				),
			trackLots: z
				.boolean()
				.optional()
				.describe(
					'Whether this product requires lot numbers. Cannot be changed once set. Only possible for Stocked Products.',
				),
			trackSerials: z
				.boolean()
				.optional()
				.describe(
					'Whether this product requires serial numbers. Cannot be changed once set. Only possible for Stocked Products.',
				),
			weight: decimal
				.nullable()
				.optional()
				.describe('Weight of this product (unit depends on global setting)'),
			width: decimal
				.nullable()
				.optional()
				.describe('Width of this product (unit depends on global setting)'),
			defaultPrice: lineDefaultPrice2.optional(),
			images: z.array(lineImages).optional(),
			itemBoms: z.array(lineItemBoms2).optional(),
			prices: z.array(lineDefaultPrice2).optional(),
			productBarcodes: z.array(lineProductBarcodes2).optional(),
			productOperations: z.array(lineProductOperations2).optional(),
			productVariant: lineProductVariant2
				.optional()
				.describe(
					'The product variant information for this product, if it belongs to a product group. Null for non-variant products.',
				),
			reorderSettings: z.array(lineReorderSettings2).optional(),
			taxCodes: z.array(lineTaxCodes2).optional(),
			vendorItems: z
				.array(lineVendorItems2)
				.optional()
				.describe('A list of vendors that sell this item to you'),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const productsGetSummaryInput = z.strictObject({
	id: guid,
	locationId: guid.optional(),
});
const productsListSummariesInput = z.strictObject({
	body: z
		.array(z.strictObject({ productId: guid, locationId: guid.optional() }))
		.min(1)
		.max(100),
});
const productGroupsListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: category, defaultImage, defaultProduct, images, options, productVariants. A dot goes deeper.',
		),
});
const productGroupsGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: category, defaultImage, defaultProduct, images, options, productVariants. A dot goes deeper.',
		),
});
const productGroupsCreateInput = z.strictObject({
	body: z.strictObject({
		categoryId: guid.nullable().optional().describe('The category ID.'),
		defaultImageId: guid
			.nullable()
			.optional()
			.describe('The default image ID.'),
		defaultProductId: guid
			.nullable()
			.optional()
			.describe('The default product ID.'),
		isActive: z
			.boolean()
			.optional()
			.describe(
				'Product groups with IsActive = false are deactivated and hidden away for future usage.',
			),
		name: z
			.string()
			.describe(
				'The name of the product group that should be human readable. Must be unique.',
			),
		images: z
			.array(lineImages2)
			.optional()
			.describe('Images associated with this product group.'),
		options: z
			.array(lineOptions)
			.optional()
			.describe(
				'The variant options defined for this product group (e.g. Size, Color).',
			),
	}),
});
const productGroupsUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			categoryId: guid.nullable().optional().describe('The category ID.'),
			defaultImageId: guid
				.nullable()
				.optional()
				.describe('The default image ID.'),
			defaultProductId: guid
				.nullable()
				.optional()
				.describe('The default product ID.'),
			isActive: z
				.boolean()
				.optional()
				.describe(
					'Product groups with IsActive = false are deactivated and hidden away for future usage.',
				),
			name: z
				.string()
				.optional()
				.describe(
					'The name of the product group that should be human readable. Must be unique.',
				),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			images: z
				.array(lineImages3)
				.optional()
				.describe('Images associated with this product group.'),
			options: z
				.array(lineOptions2)
				.optional()
				.describe(
					'The variant options defined for this product group (e.g. Size, Color).',
				),
			productVariants: z
				.array(lineProductVariant2)
				.optional()
				.describe('The product variants belonging to this product group.'),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const productGroupsListQuantitiesInput = z.strictObject({
	id: guid,
	locationId: guid,
});
const productCostAdjustmentsListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: lastModifiedBy, product. A dot goes deeper.'),
});
const productCostAdjustmentsGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: lastModifiedBy, product. A dot goes deeper.'),
});
const productCostAdjustmentsCreateInput = z.strictObject({
	body: z.strictObject({
		dateTime: when.optional().describe('The effective date of this adjustment'),
		productId: guid.nullable().optional(),
		serial: z
			.string()
			.optional()
			.describe(
				'For serialized products, the serial number whose cost is being adjusted.',
			),
		unitCost: decimal
			.optional()
			.describe('The new target inventory cost per standard unit of measure'),
	}),
});
const productCostAdjustmentsUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			dateTime: when
				.optional()
				.describe('The effective date of this adjustment'),
			productId: guid.nullable().optional(),
			serial: z
				.string()
				.optional()
				.describe(
					'For serialized products, the serial number whose cost is being adjusted.',
				),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			unitCost: decimal
				.optional()
				.describe('The new target inventory cost per standard unit of measure'),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const categoriesListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: parentCategory. A dot goes deeper.'),
});
const categoriesGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: parentCategory. A dot goes deeper.'),
});
const categoriesCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().describe('A human-readable name for this category.'),
		parentCategoryId: guid.nullable().optional(),
	}),
});
const categoriesUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			isDefault: z
				.boolean()
				.optional()
				.describe(
					'Only one category, your company-wide default, should have IsDefault = true.',
				),
			name: z
				.string()
				.optional()
				.describe('A human-readable name for this category.'),
			parentCategoryId: guid.nullable().optional(),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const categoriesDeleteInput = z.strictObject({ id: guid });
const customersListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	filter: z
		.strictObject({
			name: z.string().min(1).optional(),
			contactName: z.string().min(1).optional(),
			phone: z.string().min(1).optional(),
			email: z.string().min(1).optional(),
			website: z.string().min(1).optional(),
			address: z.string().min(1).optional(),
			city: z.string().min(1).optional(),
			state: z.string().min(1).optional(),
			postalCode: z.string().min(1).optional(),
			country: z.string().min(1).optional(),
			pricingSchemeId: guid.optional(),
			defaultLocationId: guid.optional(),
			isActive: z.boolean().optional(),
			smart: z
				.string()
				.min(1)
				.optional()
				.describe('Search across name and contact name.'),
			lastOrder: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Number of days since the customer has last ordered.'),
			lastModifiedDateTime: dates.optional(),
		})
		.optional(),
	customFields: z
		.record(z.string().regex(/^custom\d+$/), z.string())
		.optional()
		.describe(
			'Filter by custom fields, such as {"custom1":"Blue"}. customFields.listDefinitions says which is which.',
		),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: addresses, attachments, balances, credits, defaultBillingAddress, defaultLocation, defaultPaymentTerms, defaultSalesRepTeamMember, defaultShippingAddress, dues, lastModifiedBy, orderHistory, pricingScheme, taxingScheme. A dot goes deeper.',
		),
});
const customersGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: addresses, attachments, balances, credits, defaultBillingAddress, defaultLocation, defaultPaymentTerms, defaultSalesRepTeamMember, defaultShippingAddress, dues, lastModifiedBy, orderHistory, pricingScheme, taxingScheme. A dot goes deeper.',
		),
});
const customersCreateInput = z.strictObject({
	body: z.strictObject({
		contactName: z
			.string()
			.optional()
			.describe(
				"Name of your primary contact for this customer (if it's a business)",
			),
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this customer, keyed by the propertyName of each custom field definition with entity type customers',
			),
		defaultBillingAddressId: guid.nullable().optional(),
		defaultCarrier: z
			.string()
			.optional()
			.describe('The default shipment method for this customer'),
		defaultLocationId: guid.nullable().optional(),
		defaultPaymentMethod: z
			.string()
			.optional()
			.describe(
				'The default payment method that this customer uses to pay you for sales orders',
			),
		defaultPaymentTermsId: guid.nullable().optional(),
		defaultSalesRep: z
			.string()
			.optional()
			.describe(
				'The sales rep for your company that should be assigned to orders from this customer by default Note: this can only be set when legacy free-form sales rep values are allowed.',
			),
		defaultSalesRepTeamMemberId: guid.nullable().optional(),
		defaultShippingAddressId: guid.nullable().optional(),
		discount: decimal
			.optional()
			.describe(
				'Percentage discount that you give by default on orders by this customer',
			),
		email: z
			.string()
			.optional()
			.describe('Primary contact email for this customer'),
		fax: z.string().optional().describe('Fax number for this customer'),
		isActive: z
			.boolean()
			.optional()
			.describe(
				'Customers with IsActive = false are deactivated and hidden away for new usage.',
			),
		name: z
			.string()
			.describe(
				"Customer's name (human-readable, typically a person or business name)",
			),
		phone: z.string().optional().describe('Phone number for this customer'),
		pricingSchemeId: guid.nullable().optional(),
		remarks: z
			.string()
			.optional()
			.describe('Any additional remarks regarding this customer'),
		taxExemptNumber: z
			.string()
			.optional()
			.describe(
				'A government number/identifier documenting why this customer has special tax privileges',
			),
		taxingSchemeId: guid.nullable().optional(),
		website: z.string().optional().describe("Customer's website"),
		addresses: z
			.array(lineAddresses2)
			.optional()
			.describe('All addresses for this customer.'),
		defaultBillingAddress: lineAddresses2
			.optional()
			.describe(
				'The default billing address for this customer (should be one of the addresses).',
			),
		defaultShippingAddress: lineAddresses2
			.optional()
			.describe(
				'The default shipping address for this customer (should be one of the addresses).',
			),
	}),
});
const customersUpdateDetailsInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			contactName: z
				.string()
				.optional()
				.describe(
					"Name of your primary contact for this customer (if it's a business)",
				),
			customFields: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Custom fields for this customer, keyed by the propertyName of each custom field definition with entity type customers',
				),
			email: z
				.string()
				.optional()
				.describe('Primary contact email for this customer'),
			fax: z.string().optional().describe('Fax number for this customer'),
			name: z
				.string()
				.optional()
				.describe(
					"Customer's name (human-readable, typically a person or business name)",
				),
			phone: z.string().optional().describe('Phone number for this customer'),
			remarks: z
				.string()
				.optional()
				.describe('Any additional remarks regarding this customer'),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			website: z.string().optional().describe("Customer's website"),
			addresses: z
				.array(lineAddresses)
				.optional()
				.describe('All addresses for this customer.'),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const customersUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			contactName: z
				.string()
				.optional()
				.describe(
					"Name of your primary contact for this customer (if it's a business)",
				),
			customFields: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Custom fields for this customer, keyed by the propertyName of each custom field definition with entity type customers',
				),
			defaultBillingAddressId: guid.nullable().optional(),
			defaultCarrier: z
				.string()
				.optional()
				.describe('The default shipment method for this customer'),
			defaultLocationId: guid.nullable().optional(),
			defaultPaymentMethod: z
				.string()
				.optional()
				.describe(
					'The default payment method that this customer uses to pay you for sales orders',
				),
			defaultPaymentTermsId: guid.nullable().optional(),
			defaultSalesRep: z
				.string()
				.optional()
				.describe(
					'The sales rep for your company that should be assigned to orders from this customer by default Note: this can only be set when legacy free-form sales rep values are allowed.',
				),
			defaultSalesRepTeamMemberId: guid.nullable().optional(),
			defaultShippingAddressId: guid.nullable().optional(),
			discount: decimal
				.optional()
				.describe(
					'Percentage discount that you give by default on orders by this customer',
				),
			email: z
				.string()
				.optional()
				.describe('Primary contact email for this customer'),
			fax: z.string().optional().describe('Fax number for this customer'),
			isActive: z
				.boolean()
				.optional()
				.describe(
					'Customers with IsActive = false are deactivated and hidden away for new usage.',
				),
			name: z
				.string()
				.optional()
				.describe(
					"Customer's name (human-readable, typically a person or business name)",
				),
			phone: z.string().optional().describe('Phone number for this customer'),
			pricingSchemeId: guid.nullable().optional(),
			remarks: z
				.string()
				.optional()
				.describe('Any additional remarks regarding this customer'),
			taxExemptNumber: z
				.string()
				.optional()
				.describe(
					'A government number/identifier documenting why this customer has special tax privileges',
				),
			taxingSchemeId: guid.nullable().optional(),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			website: z.string().optional().describe("Customer's website"),
			addresses: z
				.array(lineAddresses)
				.optional()
				.describe('All addresses for this customer.'),
			defaultBillingAddress: lineAddresses
				.optional()
				.describe(
					'The default billing address for this customer (should be one of the addresses).',
				),
			defaultShippingAddress: lineAddresses
				.optional()
				.describe(
					'The default shipping address for this customer (should be one of the addresses).',
				),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const vendorsListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	filter: z
		.strictObject({
			name: z.string().min(1).optional(),
			contactName: z.string().min(1).optional(),
			phone: z.string().min(1).optional(),
			email: z.string().min(1).optional(),
			website: z.string().min(1).optional(),
			address: z.string().min(1).optional(),
			city: z.string().min(1).optional(),
			state: z.string().min(1).optional(),
			postalCode: z.string().min(1).optional(),
			country: z.string().min(1).optional(),
			isActive: z.boolean().optional(),
			smart: z
				.string()
				.min(1)
				.optional()
				.describe('Search across name and contact name.'),
			lastModifiedDateTime: dates.optional(),
		})
		.optional(),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: addresses, attachments, balances, credits, currency, defaultAddress, defaultPaymentTerms, dues, lastModifiedBy, taxingScheme, vendorItems. A dot goes deeper.',
		),
});
const vendorsGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: addresses, attachments, balances, credits, currency, defaultAddress, defaultPaymentTerms, dues, lastModifiedBy, taxingScheme, vendorItems. A dot goes deeper.',
		),
});
const vendorsCreateInput = z.strictObject({
	body: z.strictObject({
		contactName: z
			.string()
			.optional()
			.describe('Name of your primary contact for this vendor'),
		currencyId: guid.nullable().optional(),
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this vendor, keyed by the propertyName of each custom field definition with entity type vendors. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		defaultAddressId: guid.nullable().optional(),
		defaultCarrier: z
			.string()
			.optional()
			.describe('The default shipment method for this vendor'),
		defaultPaymentMethod: z
			.string()
			.optional()
			.describe(
				'The default payment method that you use to pay for purchase orders with this vendor',
			),
		defaultPaymentTermsId: guid.nullable().optional(),
		discount: decimal
			.optional()
			.describe(
				'Percentage discount that you receive by default on orders to this vendor',
			),
		email: z
			.string()
			.optional()
			.describe('Primary contact email for this vendor'),
		fax: z.string().optional().describe('Fax number for this vendor'),
		isActive: z
			.boolean()
			.optional()
			.describe(
				'Vendors with IsActive = false are deactivated and hidden away for new usage.',
			),
		isTaxInclusivePricing: z
			.boolean()
			.optional()
			.describe(
				"Whether this vendor's prices are tax-inclusive, or whether tax should be added on top of those prices.",
			),
		leadTimeDays: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'For reordering purposes, how many days it typically takes to receive shipments from this vendor.',
			),
		name: z
			.string()
			.describe("Vendor's name (human-readable, typically a business name)"),
		phone: z.string().optional().describe('Phone number for this vendor'),
		remarks: z
			.string()
			.optional()
			.describe('Any additional remarks regarding this vendor'),
		taxingSchemeId: guid.nullable().optional(),
		website: z.string().optional().describe("Vendor's website"),
		addresses: z
			.array(lineAddresses2)
			.optional()
			.describe('This list of all addresses (e.g. stores) for this vendor'),
		defaultAddress: lineAddresses2
			.optional()
			.describe('The default address for this vendor.'),
		vendorItems: z
			.array(lineVendorItems3)
			.optional()
			.describe('A list of items that this vendor sells to you'),
	}),
});
const vendorsUpdateDetailsInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			contactName: z
				.string()
				.optional()
				.describe('Name of your primary contact for this vendor'),
			customFields: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Custom fields for this vendor, keyed by the propertyName of each custom field definition with entity type vendors. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
				),
			email: z
				.string()
				.optional()
				.describe('Primary contact email for this vendor'),
			fax: z.string().optional().describe('Fax number for this vendor'),
			name: z
				.string()
				.optional()
				.describe("Vendor's name (human-readable, typically a business name)"),
			phone: z.string().optional().describe('Phone number for this vendor'),
			remarks: z
				.string()
				.optional()
				.describe('Any additional remarks regarding this vendor'),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			website: z.string().optional().describe("Vendor's website"),
			addresses: z
				.array(lineAddresses3)
				.optional()
				.describe('This list of all addresses (e.g. stores) for this vendor'),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const vendorsUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			contactName: z
				.string()
				.optional()
				.describe('Name of your primary contact for this vendor'),
			currencyId: guid.nullable().optional(),
			customFields: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Custom fields for this vendor, keyed by the propertyName of each custom field definition with entity type vendors. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
				),
			defaultAddressId: guid.nullable().optional(),
			defaultCarrier: z
				.string()
				.optional()
				.describe('The default shipment method for this vendor'),
			defaultPaymentMethod: z
				.string()
				.optional()
				.describe(
					'The default payment method that you use to pay for purchase orders with this vendor',
				),
			defaultPaymentTermsId: guid.nullable().optional(),
			discount: decimal
				.optional()
				.describe(
					'Percentage discount that you receive by default on orders to this vendor',
				),
			email: z
				.string()
				.optional()
				.describe('Primary contact email for this vendor'),
			fax: z.string().optional().describe('Fax number for this vendor'),
			isActive: z
				.boolean()
				.optional()
				.describe(
					'Vendors with IsActive = false are deactivated and hidden away for new usage.',
				),
			isTaxInclusivePricing: z
				.boolean()
				.optional()
				.describe(
					"Whether this vendor's prices are tax-inclusive, or whether tax should be added on top of those prices.",
				),
			leadTimeDays: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'For reordering purposes, how many days it typically takes to receive shipments from this vendor.',
				),
			name: z
				.string()
				.optional()
				.describe("Vendor's name (human-readable, typically a business name)"),
			phone: z.string().optional().describe('Phone number for this vendor'),
			remarks: z
				.string()
				.optional()
				.describe('Any additional remarks regarding this vendor'),
			taxingSchemeId: guid.nullable().optional(),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			website: z.string().optional().describe("Vendor's website"),
			addresses: z
				.array(lineAddresses3)
				.optional()
				.describe('This list of all addresses (e.g. stores) for this vendor'),
			defaultAddress: lineAddresses3
				.optional()
				.describe('The default address for this vendor.'),
			vendorItems: z
				.array(lineVendorItems2)
				.optional()
				.describe('A list of items that this vendor sells to you'),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const salesOrdersListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	filter: z
		.strictObject({
			orderNumber: z.string().min(1).optional(),
			inventoryStatus: z
				.array(
					z.enum([
						'Unconfirmed',
						'Quote',
						'Unfulfilled',
						'Started',
						'Fulfilled',
					]),
				)
				.min(1)
				.optional(),
			paymentStatus: z
				.array(
					z.enum([
						'Unconfirmed',
						'Quote',
						'Uninvoiced',
						'Invoiced',
						'Partial',
						'Paid',
						'Owing',
					]),
				)
				.min(1)
				.optional(),
			orderDate: dates.optional(),
			dueDate: dates.optional(),
			poNumber: z.string().min(1).optional(),
			locationId: guid.optional(),
			requestedShipDate: dates.optional(),
			invoicedDate: dates.optional(),
			lastModifiedDateTime: dates.optional(),
			total: numbers.optional(),
			balance: numbers.optional(),
			assignedTo: z.array(z.string().min(1)).min(1).optional(),
			isActive: z.boolean().optional(),
			smart: z
				.string()
				.min(1)
				.optional()
				.describe('Search on order number and customer name.'),
			readyToShip: z.boolean().optional(),
		})
		.optional(),
	customFields: z
		.record(z.string().regex(/^custom\d+$/), z.string())
		.optional()
		.describe(
			'Filter by custom fields, such as {"custom1":"Blue"}. customFields.listDefinitions says which is which.',
		),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: billingAddress, nonCustomerCost, shippingAddress, assignedToTeamMember, attachments, confirmerTeamMember, costOfGoodsSold, currency, customer, lastModifiedBy, lines, location, packLines, paymentLines, paymentTerms, pickAllocationFailures, pickAllocationLines, pickLines, pricingScheme, restockLines, salesRepTeamMember, shipLines, taxingScheme. A dot goes deeper.',
		),
});
const salesOrdersGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: billingAddress, nonCustomerCost, shippingAddress, assignedToTeamMember, attachments, confirmerTeamMember, costOfGoodsSold, currency, customer, lastModifiedBy, lines, location, packLines, paymentLines, paymentTerms, pickAllocationFailures, pickAllocationLines, pickLines, pricingScheme, restockLines, salesRepTeamMember, shipLines, taxingScheme. A dot goes deeper.',
		),
});
const salesOrdersCreateQuoteInput = z.strictObject({
	body: z.strictObject({
		assignedToTeamMemberId: guid.nullable().optional(),
		billingAddress: lineAddress
			.optional()
			.describe('The billing address where invoices should be sent'),
		calculateTax2OnTax1: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether a secondary tax should be compounded on top of the primary tax',
			),
		contactName: z
			.string()
			.optional()
			.describe(
				"The name of the customer's employee that you should contact for this order",
			),
		currencyId: guid.nullable().optional(),
		customerId: guid,
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this sales order, keyed by the propertyName of each custom field definition with entity type salesOrders. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		dueDate: when
			.nullable()
			.optional()
			.describe('The date by which payment is due'),
		email: z
			.string()
			.optional()
			.describe(
				'The email address for the customer that you should contact for this order',
			),
		exchangeRate: decimal
			.optional()
			.describe(
				'The exchange rate between the currency in this order and your home currency effective for this order',
			),
		exchangeRateAutoPulled: when
			.nullable()
			.optional()
			.describe(
				'If this exchange rate was automatically pulled, then the date it was set, otherwise null.',
			),
		externalId: z
			.string()
			.optional()
			.describe(
				'An optional external identifier, for use in integrating with other systems',
			),
		isTaxInclusive: z
			.boolean()
			.optional()
			.describe('When true, then prices should be treated as tax-inclusive.'),
		locationId: guid.nullable().optional(),
		needsConfirmation: z
			.boolean()
			.optional()
			.describe(
				'When the following conditions are met, then this order needs confirmation before it should be fulfilled: needsConfirmation = True; confirmerTeamMemberId = Null; isQuote = False',
			),
		nonCustomerCost: lineNonCustomerCost
			.optional()
			.describe(
				'Any extra costs for this customer (not charged to the customer) to be deducted from profit reports.',
			),
		orderDate: when.optional().describe('The date this order was placed.'),
		orderFreight: decimal
			.nullable()
			.optional()
			.describe('The amount you charge this customer for shipping'),
		orderNumber: z
			.string()
			.optional()
			.describe(
				'An identifier for this sales order and shown on printed documents.',
			),
		orderRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order'),
		packRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order regarding packing'),
		paymentTermsId: guid.nullable().optional(),
		phone: z
			.string()
			.optional()
			.describe(
				'The phone number for the customer that you should contact for this order',
			),
		pickRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order regarding picking'),
		poNumber: z
			.string()
			.optional()
			.describe("The customer's Purchase Order number for this order."),
		pricingSchemeId: guid.nullable().optional(),
		requestedShipDate: when
			.nullable()
			.optional()
			.describe('The date that you should ship this order'),
		restockRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order regarding restocking'),
		returnFee: decimal
			.nullable()
			.optional()
			.describe('The amount you charge to this customer for return fees'),
		returnFreight: decimal
			.nullable()
			.optional()
			.describe(
				'The amount that you refund to this customer for returns related to shipping',
			),
		returnRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order regarding returns'),
		salesRep: z
			.string()
			.optional()
			.describe(
				'The name of the sales rep at your company in charge of this order. Note: this can only be set when legacy free-form sales rep values are allowed.',
			),
		salesRepTeamMemberId: guid.nullable().optional(),
		sameBillingAndShipping: z
			.boolean()
			.optional()
			.describe(
				'When true, then the shipping address should be the same as the billing address.',
			),
		shippingAddress: lineAddress
			.optional()
			.describe('The address where this order should be shipped to'),
		shipRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order regarding shipping'),
		shipToCompanyName: z
			.string()
			.optional()
			.describe('The ship-to company name shown on printed documents'),
		showShipping: z
			.boolean()
			.optional()
			.describe(
				'Whether this order will be shipped; this controls whether certain fields like Shipping Address will be shown.',
			),
		source: z
			.string()
			.describe('Where this order originated from, i.e. the name of your app'),
		subTotal: decimal
			.optional()
			.describe('The total of line items for this order'),
		tax1: decimal
			.optional()
			.describe('The calculated primary tax amount for this order'),
		tax1Name: z
			.string()
			.optional()
			.describe('A short name for display of the primary tax'),
		tax1OnShipping: z
			.boolean()
			.optional()
			.describe('Whether the primary tax applies to shipping/freight costs'),
		tax1Rate: decimal
			.nullable()
			.optional()
			.describe('The default percentage primary tax for this order.'),
		tax2: decimal
			.optional()
			.describe('The calculated secondary tax amount for this order'),
		tax2Name: z
			.string()
			.optional()
			.describe('A short name for display of the secondary tax'),
		tax2OnShipping: z
			.boolean()
			.optional()
			.describe('Whether the secondary tax applies to shipping/freight costs'),
		tax2Rate: decimal
			.nullable()
			.optional()
			.describe('The default percentage secondary tax for this order.'),
		taxingSchemeId: guid.nullable().optional(),
		total: decimal
			.optional()
			.describe(
				'The total amount the customer should pay, including taxes and shipping',
			),
		lines: z
			.array(lineLines2)
			.optional()
			.describe(
				'Lines representing which goods have been ordered and returned',
			),
	}),
});
const salesOrdersCreateInput = z.strictObject({
	body: z.strictObject({
		amountPaid: decimal
			.optional()
			.describe('The amount that this customer has paid you.'),
		assignedToTeamMemberId: guid.nullable().optional(),
		billingAddress: lineAddress
			.optional()
			.describe('The billing address where invoices should be sent'),
		calculateTax2OnTax1: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether a secondary tax should be compounded on top of the primary tax',
			),
		confirmerTeamMemberId: guid.nullable().optional(),
		contactName: z
			.string()
			.optional()
			.describe(
				"The name of the customer's employee that you should contact for this order",
			),
		currencyId: guid.nullable().optional(),
		customerId: guid,
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this sales order, keyed by the propertyName of each custom field definition with entity type salesOrders. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		dueDate: when
			.nullable()
			.optional()
			.describe('The date by which payment is due'),
		email: z
			.string()
			.optional()
			.describe(
				'The email address for the customer that you should contact for this order',
			),
		exchangeRate: decimal
			.optional()
			.describe(
				'The exchange rate between the currency in this order and your home currency effective for this order',
			),
		exchangeRateAutoPulled: when
			.nullable()
			.optional()
			.describe(
				'If this exchange rate was automatically pulled, then the date it was set, otherwise null.',
			),
		externalId: z
			.string()
			.optional()
			.describe(
				'An optional external identifier, for use in integrating with other systems',
			),
		invoicedDate: when
			.nullable()
			.optional()
			.describe('The date that you sent an invoice for this customer'),
		isCancelled: z
			.boolean()
			.optional()
			.describe(
				'Whether this order is cancelled (being cancelled voids any payments and inventory movements)',
			),
		isCompleted: z
			.boolean()
			.optional()
			.describe(
				'Whether this order is completed (fully shipped and returns processed)',
			),
		isInvoiced: z
			.boolean()
			.optional()
			.describe(
				'Whether you have issued an invoice to this customer for this order.',
			),
		isPicking: z
			.boolean()
			.optional()
			.describe(
				'Whether this order is currently being picked. When true, inventory is allocated and the order is locked for editing.',
			),
		isQuote: z
			.boolean()
			.optional()
			.describe(
				"When true, then treat this as a sales quote (where the customer hasn't agreed to purchase yet) instead of an order.",
			),
		isTaxInclusive: z
			.boolean()
			.optional()
			.describe('When true, then prices should be treated as tax-inclusive.'),
		locationId: guid.nullable().optional(),
		needsConfirmation: z
			.boolean()
			.optional()
			.describe(
				'When the following conditions are met, then this order needs confirmation before it should be fulfilled: needsConfirmation = True; confirmerTeamMemberId = Null; isQuote = False',
			),
		nonCustomerCost: lineNonCustomerCost
			.optional()
			.describe(
				'Any extra costs for this customer (not charged to the customer) to be deducted from profit reports.',
			),
		orderDate: when.optional().describe('The date this order was placed.'),
		orderFreight: decimal
			.nullable()
			.optional()
			.describe('The amount you charge this customer for shipping'),
		orderNumber: z
			.string()
			.optional()
			.describe(
				'An identifier for this sales order and shown on printed documents.',
			),
		orderRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order'),
		packRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order regarding packing'),
		paymentTermsId: guid.nullable().optional(),
		phone: z
			.string()
			.optional()
			.describe(
				'The phone number for the customer that you should contact for this order',
			),
		pickRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order regarding picking'),
		poNumber: z
			.string()
			.optional()
			.describe("The customer's Purchase Order number for this order."),
		pricingSchemeId: guid.nullable().optional(),
		requestedShipDate: when
			.nullable()
			.optional()
			.describe('The date that you should ship this order'),
		restockRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order regarding restocking'),
		returnFee: decimal
			.nullable()
			.optional()
			.describe('The amount you charge to this customer for return fees'),
		returnFreight: decimal
			.nullable()
			.optional()
			.describe(
				'The amount that you refund to this customer for returns related to shipping',
			),
		returnRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order regarding returns'),
		salesRep: z
			.string()
			.optional()
			.describe(
				'The name of the sales rep at your company in charge of this order. Note: this can only be set when legacy free-form sales rep values are allowed.',
			),
		salesRepTeamMemberId: guid.nullable().optional(),
		sameBillingAndShipping: z
			.boolean()
			.optional()
			.describe(
				'When true, then the shipping address should be the same as the billing address.',
			),
		shippingAddress: lineAddress
			.optional()
			.describe('The address where this order should be shipped to'),
		shipRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order regarding shipping'),
		shipToCompanyName: z
			.string()
			.optional()
			.describe('The ship-to company name shown on printed documents'),
		showShipping: z
			.boolean()
			.optional()
			.describe(
				'Whether this order will be shipped; this controls whether certain fields like Shipping Address will be shown.',
			),
		source: z
			.string()
			.describe('Where this order originated from, i.e. the name of your app'),
		subTotal: decimal
			.optional()
			.describe('The total of line items for this order'),
		tax1: decimal
			.optional()
			.describe('The calculated primary tax amount for this order'),
		tax1Name: z
			.string()
			.optional()
			.describe('A short name for display of the primary tax'),
		tax1OnShipping: z
			.boolean()
			.optional()
			.describe('Whether the primary tax applies to shipping/freight costs'),
		tax1Rate: decimal
			.nullable()
			.optional()
			.describe('The default percentage primary tax for this order.'),
		tax2: decimal
			.optional()
			.describe('The calculated secondary tax amount for this order'),
		tax2Name: z
			.string()
			.optional()
			.describe('A short name for display of the secondary tax'),
		tax2OnShipping: z
			.boolean()
			.optional()
			.describe('Whether the secondary tax applies to shipping/freight costs'),
		tax2Rate: decimal
			.nullable()
			.optional()
			.describe('The default percentage secondary tax for this order.'),
		taxingSchemeId: guid.nullable().optional(),
		total: decimal
			.optional()
			.describe(
				'The total amount the customer should pay, including taxes and shipping',
			),
		lines: z
			.array(lineLines2)
			.optional()
			.describe(
				'Lines representing which goods have been ordered and returned',
			),
		packLines: z
			.array(linePackLines2)
			.optional()
			.describe(
				'Lines representing which goods have been packed into which boxes for shipping',
			),
		paymentLines: z
			.array(linePaymentLines2)
			.optional()
			.describe(
				'Lines representing a history of payment details for this order.',
			),
		pickAllocationLines: z
			.array(linePickAllocationLines2)
			.optional()
			.describe(
				'Lines representing inventory allocated for picking (created when picking starts)',
			),
		pickLines: z
			.array(linePickLines2)
			.optional()
			.describe(
				'Lines representing which goods have been picked from your warehouse',
			),
		restockLines: z
			.array(lineRestockLines2)
			.optional()
			.describe('Lines representing which returned items have been restocked'),
		shipLines: z
			.array(lineShipLines2)
			.optional()
			.describe('Lines representing which boxes have been shipped'),
	}),
	allowNegativeStock: z
		.literal(true)
		.optional()
		.describe('Lets stock go below zero. Without it inFlow refuses.'),
});
const salesOrdersUpdateDetailsInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			assignedToTeamMemberId: guid.nullable().optional(),
			customFields: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Custom fields for this sales order, keyed by the propertyName of each custom field definition with entity type salesOrders. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
				),
			orderRemarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order'),
			packRemarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order regarding packing'),
			pickRemarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order regarding picking'),
			poNumber: z
				.string()
				.optional()
				.describe("The customer's Purchase Order number for this order."),
			shipRemarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order regarding shipping'),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const salesOrdersUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			amountPaid: decimal
				.optional()
				.describe('The amount that this customer has paid you.'),
			assignedToTeamMemberId: guid.nullable().optional(),
			billingAddress: lineAddress
				.optional()
				.describe('The billing address where invoices should be sent'),
			calculateTax2OnTax1: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Whether a secondary tax should be compounded on top of the primary tax',
				),
			confirmerTeamMemberId: guid.nullable().optional(),
			contactName: z
				.string()
				.optional()
				.describe(
					"The name of the customer's employee that you should contact for this order",
				),
			currencyId: guid.nullable().optional(),
			customerId: guid.nullable().optional(),
			customFields: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Custom fields for this sales order, keyed by the propertyName of each custom field definition with entity type salesOrders. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
				),
			dueDate: when
				.nullable()
				.optional()
				.describe('The date by which payment is due'),
			email: z
				.string()
				.optional()
				.describe(
					'The email address for the customer that you should contact for this order',
				),
			exchangeRate: decimal
				.optional()
				.describe(
					'The exchange rate between the currency in this order and your home currency effective for this order',
				),
			exchangeRateAutoPulled: when
				.nullable()
				.optional()
				.describe(
					'If this exchange rate was automatically pulled, then the date it was set, otherwise null.',
				),
			externalId: z
				.string()
				.optional()
				.describe(
					'An optional external identifier, for use in integrating with other systems',
				),
			invoicedDate: when
				.nullable()
				.optional()
				.describe('The date that you sent an invoice for this customer'),
			isCancelled: z
				.boolean()
				.optional()
				.describe(
					'Whether this order is cancelled (being cancelled voids any payments and inventory movements)',
				),
			isCompleted: z
				.boolean()
				.optional()
				.describe(
					'Whether this order is completed (fully shipped and returns processed)',
				),
			isInvoiced: z
				.boolean()
				.optional()
				.describe(
					'Whether you have issued an invoice to this customer for this order.',
				),
			isPicking: z
				.boolean()
				.optional()
				.describe(
					'Whether this order is currently being picked. When true, inventory is allocated and the order is locked for editing.',
				),
			isQuote: z
				.boolean()
				.optional()
				.describe(
					"When true, then treat this as a sales quote (where the customer hasn't agreed to purchase yet) instead of an order.",
				),
			isTaxInclusive: z
				.boolean()
				.optional()
				.describe('When true, then prices should be treated as tax-inclusive.'),
			locationId: guid.nullable().optional(),
			needsConfirmation: z
				.boolean()
				.optional()
				.describe(
					'When the following conditions are met, then this order needs confirmation before it should be fulfilled: needsConfirmation = True; confirmerTeamMemberId = Null; isQuote = False',
				),
			nonCustomerCost: lineNonCustomerCost
				.optional()
				.describe(
					'Any extra costs for this customer (not charged to the customer) to be deducted from profit reports.',
				),
			orderDate: when.optional().describe('The date this order was placed.'),
			orderFreight: decimal
				.nullable()
				.optional()
				.describe('The amount you charge this customer for shipping'),
			orderNumber: z
				.string()
				.optional()
				.describe(
					'An identifier for this sales order and shown on printed documents.',
				),
			orderRemarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order'),
			packRemarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order regarding packing'),
			paymentTermsId: guid.nullable().optional(),
			phone: z
				.string()
				.optional()
				.describe(
					'The phone number for the customer that you should contact for this order',
				),
			pickRemarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order regarding picking'),
			poNumber: z
				.string()
				.optional()
				.describe("The customer's Purchase Order number for this order."),
			pricingSchemeId: guid.nullable().optional(),
			requestedShipDate: when
				.nullable()
				.optional()
				.describe('The date that you should ship this order'),
			restockRemarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order regarding restocking'),
			returnFee: decimal
				.nullable()
				.optional()
				.describe('The amount you charge to this customer for return fees'),
			returnFreight: decimal
				.nullable()
				.optional()
				.describe(
					'The amount that you refund to this customer for returns related to shipping',
				),
			returnRemarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order regarding returns'),
			salesRep: z
				.string()
				.optional()
				.describe(
					'The name of the sales rep at your company in charge of this order. Note: this can only be set when legacy free-form sales rep values are allowed.',
				),
			salesRepTeamMemberId: guid.nullable().optional(),
			sameBillingAndShipping: z
				.boolean()
				.optional()
				.describe(
					'When true, then the shipping address should be the same as the billing address.',
				),
			shippingAddress: lineAddress
				.optional()
				.describe('The address where this order should be shipped to'),
			shipRemarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order regarding shipping'),
			shipToCompanyName: z
				.string()
				.optional()
				.describe('The ship-to company name shown on printed documents'),
			showShipping: z
				.boolean()
				.optional()
				.describe(
					'Whether this order will be shipped; this controls whether certain fields like Shipping Address will be shown.',
				),
			source: z
				.string()
				.optional()
				.describe(
					'Where this order originated from, i.e. the name of your app',
				),
			subTotal: decimal
				.optional()
				.describe('The total of line items for this order'),
			tax1: decimal
				.optional()
				.describe('The calculated primary tax amount for this order'),
			tax1Name: z
				.string()
				.optional()
				.describe('A short name for display of the primary tax'),
			tax1OnShipping: z
				.boolean()
				.optional()
				.describe('Whether the primary tax applies to shipping/freight costs'),
			tax1Rate: decimal
				.nullable()
				.optional()
				.describe('The default percentage primary tax for this order.'),
			tax2: decimal
				.optional()
				.describe('The calculated secondary tax amount for this order'),
			tax2Name: z
				.string()
				.optional()
				.describe('A short name for display of the secondary tax'),
			tax2OnShipping: z
				.boolean()
				.optional()
				.describe(
					'Whether the secondary tax applies to shipping/freight costs',
				),
			tax2Rate: decimal
				.nullable()
				.optional()
				.describe('The default percentage secondary tax for this order.'),
			taxingSchemeId: guid.nullable().optional(),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			total: decimal
				.optional()
				.describe(
					'The total amount the customer should pay, including taxes and shipping',
				),
			lines: z
				.array(lineLines)
				.optional()
				.describe(
					'Lines representing which goods have been ordered and returned',
				),
			packLines: z
				.array(linePackLines)
				.optional()
				.describe(
					'Lines representing which goods have been packed into which boxes for shipping',
				),
			paymentLines: z
				.array(linePaymentLines)
				.optional()
				.describe(
					'Lines representing a history of payment details for this order.',
				),
			pickAllocationLines: z
				.array(linePickAllocationLines)
				.optional()
				.describe(
					'Lines representing inventory allocated for picking (created when picking starts)',
				),
			pickLines: z
				.array(linePickLines)
				.optional()
				.describe(
					'Lines representing which goods have been picked from your warehouse',
				),
			restockLines: z
				.array(lineRestockLines)
				.optional()
				.describe(
					'Lines representing which returned items have been restocked',
				),
			shipLines: z
				.array(lineShipLines)
				.optional()
				.describe('Lines representing which boxes have been shipped'),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
	allowNegativeStock: z
		.literal(true)
		.optional()
		.describe('Lets stock go below zero. Without it inFlow refuses.'),
});
const purchaseOrdersListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	filter: z
		.strictObject({
			orderNumber: z.string().min(1).optional(),
			inventoryStatus: z
				.array(
					z.enum([
						'Quote',
						'Unapproved',
						'Unfulfilled',
						'Started',
						'Fulfilled',
					]),
				)
				.min(1)
				.optional(),
			paymentStatus: z
				.array(
					z.enum(['Quote', 'Unapproved', 'Unpaid', 'Partial', 'Paid', 'Owing']),
				)
				.min(1)
				.optional(),
			vendorId: guid.optional(),
			orderDate: dates.optional(),
			dueDate: dates.optional(),
			vendorOrderNumber: z.string().min(1).optional(),
			locationId: guid.optional(),
			requestShipDate: dates.optional(),
			lastModifiedDateTime: dates.optional(),
			total: numbers.optional(),
			balance: numbers.optional(),
			assignedTo: z.array(z.string().min(1)).min(1).optional(),
			isActive: z.boolean().optional(),
			smart: z
				.string()
				.min(1)
				.optional()
				.describe('Search on order number and vendor name.'),
		})
		.optional(),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: nonVendorCosts, shipToAddress, vendorAddress, approverTeamMember, assignedToTeamMember, attachments, currency, lastModifiedBy, lines, location, paymentLines, paymentTerms, receiveLines, taxingScheme, unstockLines, vendor. A dot goes deeper.',
		),
});
const purchaseOrdersGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: nonVendorCosts, shipToAddress, vendorAddress, approverTeamMember, assignedToTeamMember, attachments, currency, lastModifiedBy, lines, location, paymentLines, paymentTerms, receiveLines, taxingScheme, unstockLines, vendor. A dot goes deeper.',
		),
});
const purchaseOrdersCreateQuoteInput = z.strictObject({
	body: z.strictObject({
		assignedToTeamMemberId: guid.nullable().optional(),
		calculateTax2OnTax1: z
			.boolean()
			.optional()
			.describe(
				'Whether a secondary tax should be compounded on top of the primary tax',
			),
		carrier: z
			.string()
			.optional()
			.describe('The carrier or shipping method for this order'),
		contactName: z
			.string()
			.optional()
			.describe(
				"The name of the vendor's employee that you should contact for this order",
			),
		currencyId: guid.nullable().optional(),
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this purchase order, keyed by the propertyName of each custom field definition with entity type purchaseOrders. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		dueDate: when
			.nullable()
			.optional()
			.describe('The date by which payment is due'),
		email: z
			.string()
			.optional()
			.describe(
				'The email address for the vendor that you should contact for this order',
			),
		exchangeRate: decimal
			.optional()
			.describe(
				'The exchange rate between the currency in this order and your home currency effective for this order',
			),
		exchangeRateAutoPulled: when
			.nullable()
			.optional()
			.describe(
				'If this exchange rate was automatically pulled, then the date it was set, otherwise null.',
			),
		freight: decimal
			.nullable()
			.optional()
			.describe('The amount this vendor charges you for shipping'),
		isTaxInclusive: z
			.boolean()
			.optional()
			.describe('When true, then prices should be treated as tax-inclusive.'),
		locationId: guid.nullable().optional(),
		nonVendorCosts: lineNonCustomerCost
			.optional()
			.describe(
				'Any extra costs for this purchase order (not charged to you by the vendor) for inventory costing purposes.',
			),
		orderDate: when.optional().describe('The date this order was placed.'),
		orderNumber: z
			.string()
			.optional()
			.describe(
				'An identifier for this purchase order and shown on printed documents.',
			),
		orderRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order'),
		paymentTermsId: guid.nullable().optional(),
		phone: z
			.string()
			.optional()
			.describe(
				'The phone number for the vendor that you should contact for this order',
			),
		receiveRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order regarding receiving'),
		requestShipDate: when
			.nullable()
			.optional()
			.describe('The date that you request that this order be shipped'),
		returnExtra: decimal
			.nullable()
			.optional()
			.describe(
				'The amount that this vendor refunds you for returns related to shipping',
			),
		returnFee: decimal
			.optional()
			.describe('The amount this vendor charges you for return fees'),
		returnRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order regarding returns'),
		shipToAddress: lineAddress
			.optional()
			.describe(
				'The address that you want this purchase order to be shipped to',
			),
		shipToCompanyName: z
			.string()
			.optional()
			.describe(
				'The ship-to company name shown on printed documents, e.g. for dropshipping',
			),
		showShipping: z
			.boolean()
			.optional()
			.describe(
				'Whether this order will be shipped; this controls whether certain fields will be shown.',
			),
		subTotal: decimal
			.optional()
			.describe('The total of line items for this order'),
		tax1: decimal
			.optional()
			.describe('The calculated primary tax amount for this order'),
		tax1Name: z
			.string()
			.optional()
			.describe('A short name for display of the primary tax'),
		tax1OnShipping: z
			.boolean()
			.optional()
			.describe('Whether the primary tax applies to shipping/freight costs'),
		tax1Rate: decimal
			.nullable()
			.optional()
			.describe('The default percentage primary tax for this order.'),
		tax2: decimal
			.optional()
			.describe('The calculated secondary tax amount for this order'),
		tax2Name: z
			.string()
			.optional()
			.describe('A short name for display of the secondary tax'),
		tax2OnShipping: z
			.boolean()
			.optional()
			.describe('Whether the secondary tax applies to shipping/freight costs'),
		tax2Rate: decimal
			.nullable()
			.optional()
			.describe('The default percentage secondary tax for this order.'),
		taxingSchemeId: guid.nullable().optional(),
		total: decimal
			.optional()
			.describe(
				'The total amount you should pay, including taxes and shipping',
			),
		unstockRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order regarding unstocking'),
		vendorAddress: lineAddress
			.optional()
			.describe('The primary address for the vendor'),
		vendorId: guid,
		vendorOrderNumber: z
			.string()
			.optional()
			.describe("The vendor's number for this order."),
		lines: z
			.array(lineLines4)
			.optional()
			.describe(
				'Lines representing which goods have been ordered and returned',
			),
	}),
});
const purchaseOrdersCreateInput = z.strictObject({
	body: z.strictObject({
		amountPaid: decimal
			.optional()
			.describe('The amount that you have paid this vendor.'),
		approverTeamMemberId: guid.nullable().optional(),
		assignedToTeamMemberId: guid.nullable().optional(),
		calculateTax2OnTax1: z
			.boolean()
			.optional()
			.describe(
				'Whether a secondary tax should be compounded on top of the primary tax',
			),
		carrier: z
			.string()
			.optional()
			.describe('The carrier or shipping method for this order'),
		contactName: z
			.string()
			.optional()
			.describe(
				"The name of the vendor's employee that you should contact for this order",
			),
		currencyId: guid.nullable().optional(),
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this purchase order, keyed by the propertyName of each custom field definition with entity type purchaseOrders. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		dueDate: when
			.nullable()
			.optional()
			.describe('The date by which payment is due'),
		email: z
			.string()
			.optional()
			.describe(
				'The email address for the vendor that you should contact for this order',
			),
		exchangeRate: decimal
			.optional()
			.describe(
				'The exchange rate between the currency in this order and your home currency effective for this order',
			),
		exchangeRateAutoPulled: when
			.nullable()
			.optional()
			.describe(
				'If this exchange rate was automatically pulled, then the date it was set, otherwise null.',
			),
		freight: decimal
			.nullable()
			.optional()
			.describe('The amount this vendor charges you for shipping'),
		isCancelled: z
			.boolean()
			.optional()
			.describe(
				'Whether this order is cancelled (being cancelled voids any payments and inventory movements)',
			),
		isCompleted: z
			.boolean()
			.optional()
			.describe('Whether this order is completed (fully received)'),
		isQuote: z.boolean().optional().describe('Whether this order is a quote'),
		isTaxInclusive: z
			.boolean()
			.optional()
			.describe('When true, then prices should be treated as tax-inclusive.'),
		locationId: guid.nullable().optional(),
		nonVendorCosts: lineNonCustomerCost
			.optional()
			.describe(
				'Any extra costs for this purchase order (not charged to you by the vendor) for inventory costing purposes.',
			),
		orderDate: when.optional().describe('The date this order was placed.'),
		orderNumber: z
			.string()
			.optional()
			.describe(
				'An identifier for this purchase order and shown on printed documents.',
			),
		orderRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order'),
		paymentTermsId: guid.nullable().optional(),
		phone: z
			.string()
			.optional()
			.describe(
				'The phone number for the vendor that you should contact for this order',
			),
		receiveRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order regarding receiving'),
		requestShipDate: when
			.nullable()
			.optional()
			.describe('The date that you request that this order be shipped'),
		returnExtra: decimal
			.nullable()
			.optional()
			.describe(
				'The amount that this vendor refunds you for returns related to shipping',
			),
		returnFee: decimal
			.optional()
			.describe('The amount this vendor charges you for return fees'),
		returnRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order regarding returns'),
		shipToAddress: lineAddress
			.optional()
			.describe(
				'The address that you want this purchase order to be shipped to',
			),
		shipToCompanyName: z
			.string()
			.optional()
			.describe(
				'The ship-to company name shown on printed documents, e.g. for dropshipping',
			),
		showShipping: z
			.boolean()
			.optional()
			.describe(
				'Whether this order will be shipped; this controls whether certain fields will be shown.',
			),
		subTotal: decimal
			.optional()
			.describe('The total of line items for this order'),
		tax1: decimal
			.optional()
			.describe('The calculated primary tax amount for this order'),
		tax1Name: z
			.string()
			.optional()
			.describe('A short name for display of the primary tax'),
		tax1OnShipping: z
			.boolean()
			.optional()
			.describe('Whether the primary tax applies to shipping/freight costs'),
		tax1Rate: decimal
			.nullable()
			.optional()
			.describe('The default percentage primary tax for this order.'),
		tax2: decimal
			.optional()
			.describe('The calculated secondary tax amount for this order'),
		tax2Name: z
			.string()
			.optional()
			.describe('A short name for display of the secondary tax'),
		tax2OnShipping: z
			.boolean()
			.optional()
			.describe('Whether the secondary tax applies to shipping/freight costs'),
		tax2Rate: decimal
			.nullable()
			.optional()
			.describe('The default percentage secondary tax for this order.'),
		taxingSchemeId: guid.nullable().optional(),
		total: decimal
			.optional()
			.describe(
				'The total amount you should pay, including taxes and shipping',
			),
		unstockRemarks: z
			.string()
			.optional()
			.describe('Any extra comments on this order regarding unstocking'),
		vendorAddress: lineAddress
			.optional()
			.describe('The primary address for the vendor'),
		vendorId: guid,
		vendorOrderNumber: z
			.string()
			.optional()
			.describe("The vendor's number for this order."),
		lines: z
			.array(lineLines4)
			.optional()
			.describe(
				'Lines representing which goods have been ordered and returned',
			),
		paymentLines: z
			.array(linePaymentLines4)
			.optional()
			.describe(
				'Lines representing a history of payment details for this order.',
			),
		receiveLines: z
			.array(lineReceiveLines2)
			.optional()
			.describe(
				'Lines representing which goods have been received into your warehouse',
			),
		unstockLines: z
			.array(lineUnstockLines2)
			.optional()
			.describe('Lines representing which returned items have been unstocked'),
	}),
});
const purchaseOrdersUpdateDetailsInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			assignedToTeamMemberId: guid.nullable().optional(),
			customFields: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Custom fields for this purchase order, keyed by the propertyName of each custom field definition with entity type purchaseOrders. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
				),
			orderRemarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order'),
			receiveRemarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order regarding receiving'),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			vendorOrderNumber: z
				.string()
				.optional()
				.describe("The vendor's number for this order."),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const purchaseOrdersUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			amountPaid: decimal
				.optional()
				.describe('The amount that you have paid this vendor.'),
			approverTeamMemberId: guid.nullable().optional(),
			assignedToTeamMemberId: guid.nullable().optional(),
			calculateTax2OnTax1: z
				.boolean()
				.optional()
				.describe(
					'Whether a secondary tax should be compounded on top of the primary tax',
				),
			carrier: z
				.string()
				.optional()
				.describe('The carrier or shipping method for this order'),
			contactName: z
				.string()
				.optional()
				.describe(
					"The name of the vendor's employee that you should contact for this order",
				),
			currencyId: guid.nullable().optional(),
			customFields: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Custom fields for this purchase order, keyed by the propertyName of each custom field definition with entity type purchaseOrders. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
				),
			dueDate: when
				.nullable()
				.optional()
				.describe('The date by which payment is due'),
			email: z
				.string()
				.optional()
				.describe(
					'The email address for the vendor that you should contact for this order',
				),
			exchangeRate: decimal
				.optional()
				.describe(
					'The exchange rate between the currency in this order and your home currency effective for this order',
				),
			exchangeRateAutoPulled: when
				.nullable()
				.optional()
				.describe(
					'If this exchange rate was automatically pulled, then the date it was set, otherwise null.',
				),
			freight: decimal
				.nullable()
				.optional()
				.describe('The amount this vendor charges you for shipping'),
			isCancelled: z
				.boolean()
				.optional()
				.describe(
					'Whether this order is cancelled (being cancelled voids any payments and inventory movements)',
				),
			isCompleted: z
				.boolean()
				.optional()
				.describe('Whether this order is completed (fully received)'),
			isQuote: z.boolean().optional().describe('Whether this order is a quote'),
			isTaxInclusive: z
				.boolean()
				.optional()
				.describe('When true, then prices should be treated as tax-inclusive.'),
			locationId: guid.nullable().optional(),
			nonVendorCosts: lineNonCustomerCost
				.optional()
				.describe(
					'Any extra costs for this purchase order (not charged to you by the vendor) for inventory costing purposes.',
				),
			orderDate: when.optional().describe('The date this order was placed.'),
			orderNumber: z
				.string()
				.optional()
				.describe(
					'An identifier for this purchase order and shown on printed documents.',
				),
			orderRemarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order'),
			paymentTermsId: guid.nullable().optional(),
			phone: z
				.string()
				.optional()
				.describe(
					'The phone number for the vendor that you should contact for this order',
				),
			receiveRemarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order regarding receiving'),
			requestShipDate: when
				.nullable()
				.optional()
				.describe('The date that you request that this order be shipped'),
			returnExtra: decimal
				.nullable()
				.optional()
				.describe(
					'The amount that this vendor refunds you for returns related to shipping',
				),
			returnFee: decimal
				.optional()
				.describe('The amount this vendor charges you for return fees'),
			returnRemarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order regarding returns'),
			shipToAddress: lineAddress
				.optional()
				.describe(
					'The address that you want this purchase order to be shipped to',
				),
			shipToCompanyName: z
				.string()
				.optional()
				.describe(
					'The ship-to company name shown on printed documents, e.g. for dropshipping',
				),
			showShipping: z
				.boolean()
				.optional()
				.describe(
					'Whether this order will be shipped; this controls whether certain fields will be shown.',
				),
			subTotal: decimal
				.optional()
				.describe('The total of line items for this order'),
			tax1: decimal
				.optional()
				.describe('The calculated primary tax amount for this order'),
			tax1Name: z
				.string()
				.optional()
				.describe('A short name for display of the primary tax'),
			tax1OnShipping: z
				.boolean()
				.optional()
				.describe('Whether the primary tax applies to shipping/freight costs'),
			tax1Rate: decimal
				.nullable()
				.optional()
				.describe('The default percentage primary tax for this order.'),
			tax2: decimal
				.optional()
				.describe('The calculated secondary tax amount for this order'),
			tax2Name: z
				.string()
				.optional()
				.describe('A short name for display of the secondary tax'),
			tax2OnShipping: z
				.boolean()
				.optional()
				.describe(
					'Whether the secondary tax applies to shipping/freight costs',
				),
			tax2Rate: decimal
				.nullable()
				.optional()
				.describe('The default percentage secondary tax for this order.'),
			taxingSchemeId: guid.nullable().optional(),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			total: decimal
				.optional()
				.describe(
					'The total amount you should pay, including taxes and shipping',
				),
			unstockRemarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order regarding unstocking'),
			vendorAddress: lineAddress
				.optional()
				.describe('The primary address for the vendor'),
			vendorId: guid.nullable().optional(),
			vendorOrderNumber: z
				.string()
				.optional()
				.describe("The vendor's number for this order."),
			lines: z
				.array(lineLines3)
				.optional()
				.describe(
					'Lines representing which goods have been ordered and returned',
				),
			paymentLines: z
				.array(linePaymentLines3)
				.optional()
				.describe(
					'Lines representing a history of payment details for this order.',
				),
			receiveLines: z
				.array(lineReceiveLines)
				.optional()
				.describe(
					'Lines representing which goods have been received into your warehouse',
				),
			unstockLines: z
				.array(lineUnstockLines)
				.optional()
				.describe(
					'Lines representing which returned items have been unstocked',
				),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const salesOrdersConfirmInput = z.strictObject({ id: guid });
const salesOrdersCancelInput = z.strictObject({ id: guid });
const salesOrdersConvertToOrderInput = z.strictObject({ id: guid });
const salesOrdersConvertToQuoteInput = z.strictObject({ id: guid });
const salesOrdersInvoiceInput = z.strictObject({ id: guid });
const salesOrdersUninvoiceInput = z.strictObject({ id: guid });
const salesOrdersMarkPaidInput = z.strictObject({ id: guid });
const salesOrdersMarkUnpaidInput = z.strictObject({ id: guid });
const salesOrdersPickInput = z.strictObject({ id: guid });
const salesOrdersPackInput = z.strictObject({ id: guid });
const salesOrdersShipInput = z.strictObject({ id: guid });
const salesOrdersFulfillInput = z.strictObject({ id: guid });
const salesOrdersUnfulfillInput = z.strictObject({ id: guid });
const salesOrdersRestockInput = z.strictObject({ id: guid });
const salesOrdersStartPickingInput = z.strictObject({ id: guid });
const salesOrdersStopPickingInput = z.strictObject({ id: guid });
const purchaseOrdersApproveInput = z.strictObject({ id: guid });
const purchaseOrdersCancelInput = z.strictObject({ id: guid });
const purchaseOrdersConvertToOrderInput = z.strictObject({ id: guid });
const purchaseOrdersConvertToQuoteInput = z.strictObject({ id: guid });
const purchaseOrdersFulfillInput = z.strictObject({ id: guid });
const purchaseOrdersUnfulfillInput = z.strictObject({ id: guid });
const purchaseOrdersMarkPaidInput = z.strictObject({ id: guid });
const manufacturingOrdersListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	filter: z
		.strictObject({
			manufacturingOrderNumber: z.string().min(1).optional(),
			status: z.array(z.string().min(1)).min(1).optional(),
			isPrioritized: z.boolean().optional(),
			orderDate: dates.optional(),
			dueDate: dates.optional(),
			lastModifiedDateTime: dates.optional(),
			locationId: guid.optional(),
			assignedTo: z.array(z.string().min(1)).min(1).optional(),
			isActive: z.boolean().optional(),
			hasPlannedOperations: z.boolean().optional(),
		})
		.optional(),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: assignedToTeamMember, attachments, currency, lastModifiedBy, lines, location, pickLines, pickMatchings, primaryFinishedProduct, putLines. A dot goes deeper.',
		),
});
const manufacturingOrdersGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: assignedToTeamMember, attachments, currency, lastModifiedBy, lines, location, pickLines, pickMatchings, primaryFinishedProduct, putLines. A dot goes deeper.',
		),
});
const manufacturingOrdersCreateInput = z.strictObject({
	body: z.strictObject({
		assignedToTeamMemberId: guid.nullable().optional(),
		completedDate: when
			.nullable()
			.optional()
			.describe('The date this order was completed.'),
		currencyId: guid.nullable().optional(),
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this manufacture order, keyed by the propertyName of each custom field definition with entity type manufacturingOrders. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		dueDate: when
			.nullable()
			.optional()
			.describe('The due date this order should be completed by.'),
		extraCosts: decimal
			.nullable()
			.optional()
			.describe(
				'Deprecated - use operation costs instead. Any extra costs for this order, in your home currency.',
			),
		isCancelled: z
			.boolean()
			.optional()
			.describe(
				'Whether this order is cancelled (being cancelled voids any inventory movements)',
			),
		isCompleted: z
			.boolean()
			.optional()
			.describe(
				'Whether this order is completed (put-away lines do not take effect until completed)',
			),
		locationId: guid.nullable().optional(),
		manufacturingOrderNumber: z
			.string()
			.optional()
			.describe(
				'An identifier for this manufacture order and shown on printed documents.',
			),
		numFinishedProducts: z
			.number()
			.int()
			.optional()
			.describe(
				'The total number of finished product (by different kind) of this order',
			),
		orderDate: when
			.optional()
			.describe('The date this manufacture order was created.'),
		pickRemarks: z
			.string()
			.optional()
			.describe(
				'Any extra comments on this order regarding picking raw materials',
			),
		primaryFinishedProductId: guid.nullable().optional(),
		putAwayRemarks: z
			.string()
			.optional()
			.describe(
				'Any extra comments on this order regarding putting finished products away',
			),
		remarks: z.string().optional().describe('Any extra comments on this order'),
		splitPartNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Deprecated - to be deleted'),
		lines: z
			.array(lineLines5)
			.optional()
			.describe(
				'Lines representing the definition of the finished products and raw materials.',
			),
		pickLines: z
			.array(linePickLines3)
			.optional()
			.describe(
				'Lines representing which raw materials have been picked from your warehouse',
			),
		pickMatchings: z
			.array(linePickMatchings)
			.optional()
			.describe(
				'Lines representing which pick lines correspond to which order lines',
			),
		putLines: z
			.array(linePutLines)
			.optional()
			.describe(
				'Lines representing which finished products have been put away',
			),
	}),
	fillDefaultBom: z
		.boolean()
		.optional()
		.describe('Fills in the materials and operations of the product.'),
});
const manufacturingOrdersUpdateDetailsInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			assignedToTeamMemberId: guid.nullable().optional(),
			customFields: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Custom fields for this manufacture order, keyed by the propertyName of each custom field definition with entity type manufacturingOrders. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
				),
			pickRemarks: z
				.string()
				.optional()
				.describe(
					'Any extra comments on this order regarding picking raw materials',
				),
			putAwayRemarks: z
				.string()
				.optional()
				.describe(
					'Any extra comments on this order regarding putting finished products away',
				),
			remarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order'),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const manufacturingOrdersUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			assignedToTeamMemberId: guid.nullable().optional(),
			completedDate: when
				.nullable()
				.optional()
				.describe('The date this order was completed.'),
			currencyId: guid.nullable().optional(),
			customFields: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Custom fields for this manufacture order, keyed by the propertyName of each custom field definition with entity type manufacturingOrders. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
				),
			dueDate: when
				.nullable()
				.optional()
				.describe('The due date this order should be completed by.'),
			extraCosts: decimal
				.nullable()
				.optional()
				.describe(
					'Deprecated - use operation costs instead. Any extra costs for this order, in your home currency.',
				),
			isCancelled: z
				.boolean()
				.optional()
				.describe(
					'Whether this order is cancelled (being cancelled voids any inventory movements)',
				),
			isCompleted: z
				.boolean()
				.optional()
				.describe(
					'Whether this order is completed (put-away lines do not take effect until completed)',
				),
			locationId: guid.nullable().optional(),
			manufacturingOrderNumber: z
				.string()
				.optional()
				.describe(
					'An identifier for this manufacture order and shown on printed documents.',
				),
			numFinishedProducts: z
				.number()
				.int()
				.optional()
				.describe(
					'The total number of finished product (by different kind) of this order',
				),
			orderDate: when
				.optional()
				.describe('The date this manufacture order was created.'),
			pickRemarks: z
				.string()
				.optional()
				.describe(
					'Any extra comments on this order regarding picking raw materials',
				),
			primaryFinishedProductId: guid.nullable().optional(),
			putAwayRemarks: z
				.string()
				.optional()
				.describe(
					'Any extra comments on this order regarding putting finished products away',
				),
			remarks: z
				.string()
				.optional()
				.describe('Any extra comments on this order'),
			splitPartNumber: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Deprecated - to be deleted'),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			lines: z
				.array(lineLines6)
				.optional()
				.describe(
					'Lines representing the definition of the finished products and raw materials.',
				),
			pickLines: z
				.array(linePickLines4)
				.optional()
				.describe(
					'Lines representing which raw materials have been picked from your warehouse',
				),
			pickMatchings: z
				.array(linePickMatchings2)
				.optional()
				.describe(
					'Lines representing which pick lines correspond to which order lines',
				),
			putLines: z
				.array(linePutLines2)
				.optional()
				.describe(
					'Lines representing which finished products have been put away',
				),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const stockAdjustmentsListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	filter: z
		.strictObject({
			adjustmentNumber: z.string().min(1).optional(),
			date: dates.optional(),
			lastModifiedDateTime: dates.optional(),
			locationId: guid.optional(),
			adjustmentReason: guid.optional(),
			isActive: z.boolean().optional(),
		})
		.optional(),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: adjustmentReason, attachments, lastModifiedBy, lines, location. A dot goes deeper.',
		),
});
const stockAdjustmentsGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: adjustmentReason, attachments, lastModifiedBy, lines, location. A dot goes deeper.',
		),
});
const stockAdjustmentsCreateInput = z.strictObject({
	body: z.strictObject({
		adjustmentNumber: z
			.string()
			.optional()
			.describe(
				'An identifier for this stock adjustment and shown on printed documents.',
			),
		adjustmentReasonId: guid.nullable().optional(),
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this stock adjustment, keyed by the propertyName of each custom field definition with entity type stockAdjustments. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		date: when
			.optional()
			.describe('The effective date of this stock adjustment.'),
		isCancelled: z
			.boolean()
			.optional()
			.describe(
				'Whether this adjustment is cancelled (being cancelled voids inventory movements)',
			),
		locationId: guid,
		remarks: z
			.string()
			.optional()
			.describe('Any extra comments on this stock adjustment'),
		lines: z
			.array(lineLines7)
			.describe('Lines representing which inventory levels are being adjusted'),
	}),
});
const stockAdjustmentsUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			adjustmentNumber: z
				.string()
				.optional()
				.describe(
					'An identifier for this stock adjustment and shown on printed documents.',
				),
			adjustmentReasonId: guid.nullable().optional(),
			customFields: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Custom fields for this stock adjustment, keyed by the propertyName of each custom field definition with entity type stockAdjustments. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
				),
			date: when
				.optional()
				.describe('The effective date of this stock adjustment.'),
			isCancelled: z
				.boolean()
				.optional()
				.describe(
					'Whether this adjustment is cancelled (being cancelled voids inventory movements)',
				),
			locationId: guid.nullable().optional(),
			remarks: z
				.string()
				.optional()
				.describe('Any extra comments on this stock adjustment'),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			lines: z
				.array(lineLines8)
				.optional()
				.describe(
					'Lines representing which inventory levels are being adjusted',
				),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const stockTransfersListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	filter: z
		.strictObject({
			transferNumber: z.string().min(1).optional(),
			stockTransferStatus: z.array(z.string().min(1)).min(1).optional(),
			transferDate: dates.optional(),
			sentDate: dates.optional(),
			receivedDate: dates.optional(),
			lastModifiedDateTime: dates.optional(),
			fromLocationId: guid.optional(),
			toLocationId: guid.optional(),
			assignedTo: z.array(z.string().min(1)).min(1).optional(),
			isActive: z.boolean().optional(),
		})
		.optional(),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: assignedToTeamMember, attachments, fromLocation, lastModifiedBy, lines, toLocation. A dot goes deeper.',
		),
});
const stockTransfersGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: assignedToTeamMember, attachments, fromLocation, lastModifiedBy, lines, toLocation. A dot goes deeper.',
		),
});
const stockTransfersCreateInput = z.strictObject({
	body: z.strictObject({
		assignedToTeamMemberId: guid.nullable().optional(),
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this stock transfer, keyed by the propertyName of each custom field definition with entity type stockTransfers. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		fromLocationId: guid,
		isCancelled: z
			.boolean()
			.optional()
			.describe(
				'Whether this adjustment is cancelled (being cancelled voids inventory movements)',
			),
		receivedDate: when
			.nullable()
			.optional()
			.describe('The date stock was added to the destination location.'),
		remarks: z
			.string()
			.optional()
			.describe('Any extra comments on this stock transfer'),
		sentDate: when
			.nullable()
			.optional()
			.describe('The date stock was removed from the source location.'),
		status: z
			.enum(['Open', 'InTransit', 'Completed'])
			.optional()
			.describe(
				'The status of the stock transfer (this determines when stock is removed and added)',
			),
		toLocationId: guid,
		transferDate: when
			.optional()
			.describe('The date this stock transfer was requested.'),
		transferNumber: z
			.string()
			.optional()
			.describe(
				'An identifier for this stock transfer and shown on printed documents.',
			),
		lines: z
			.array(lineLines9)
			.describe('Lines representing which the inventory movements'),
	}),
});
const stockTransfersUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			assignedToTeamMemberId: guid.nullable().optional(),
			customFields: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Custom fields for this stock transfer, keyed by the propertyName of each custom field definition with entity type stockTransfers. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
				),
			fromLocationId: guid.nullable().optional(),
			isCancelled: z
				.boolean()
				.optional()
				.describe(
					'Whether this adjustment is cancelled (being cancelled voids inventory movements)',
				),
			receivedDate: when
				.nullable()
				.optional()
				.describe('The date stock was added to the destination location.'),
			remarks: z
				.string()
				.optional()
				.describe('Any extra comments on this stock transfer'),
			sentDate: when
				.nullable()
				.optional()
				.describe('The date stock was removed from the source location.'),
			status: z
				.enum(['Open', 'InTransit', 'Completed'])
				.optional()
				.describe(
					'The status of the stock transfer (this determines when stock is removed and added)',
				),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			toLocationId: guid.nullable().optional(),
			transferDate: when
				.optional()
				.describe('The date this stock transfer was requested.'),
			transferNumber: z
				.string()
				.optional()
				.describe(
					'An identifier for this stock transfer and shown on printed documents.',
				),
			lines: z
				.array(lineLines10)
				.optional()
				.describe('Lines representing which the inventory movements'),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const stockCountsListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	filter: z
		.strictObject({
			stockCountNumber: z.string().min(1).optional(),
			status: z.array(z.string().min(1)).min(1).optional(),
			startedDate: dates.optional(),
			completedDate: dates.optional(),
			lastModifiedDateTime: dates.optional(),
			locationId: guid.optional(),
			isActive: z.boolean().optional(),
		})
		.optional(),
	customFields: z
		.record(z.string().regex(/^custom\d+$/), z.string())
		.optional()
		.describe(
			'Filter by custom fields, such as {"custom1":"Blue"}. customFields.listDefinitions says which is which.',
		),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: assignedToTeamMember, attachments, lastModifiedBy, location, sheets. A dot goes deeper.',
		),
});
const stockCountsGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: assignedToTeamMember, attachments, lastModifiedBy, location, sheets. A dot goes deeper.',
		),
});
const stockCountsCreateInput = z.strictObject({
	body: z.strictObject({
		assignedToTeamMemberId: guid.nullable().optional(),
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this stock count, keyed by the propertyName of each custom field definition with entity type stockCounts. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
			),
		locationId: guid.nullable().optional(),
		remarks: z
			.string()
			.optional()
			.describe('Any extra comments on this stock count'),
		stockCountNumber: z
			.string()
			.optional()
			.describe('The number of this stock count'),
	}),
});
const stockCountsUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			assignedToTeamMemberId: guid.nullable().optional(),
			completedDate: when
				.nullable()
				.optional()
				.describe('The date this stock count was completed'),
			customFields: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Custom fields for this stock count, keyed by the propertyName of each custom field definition with entity type stockCounts. Writes merge per key: keys you omit are left unchanged and an empty string clears a value.',
				),
			isCancelled: z
				.boolean()
				.optional()
				.describe(
					'Whether this count sheet is cancelled (being cancelled voids inventory adjustments)',
				),
			isCompleted: z
				.boolean()
				.optional()
				.describe(
					'Whether this stock count is completed (inventory adjustmentments are made when completed)',
				),
			isPrepared: z
				.boolean()
				.optional()
				.describe(
					'Whether or not the user has gone through the prepare count modal',
				),
			isReviewed: z
				.boolean()
				.optional()
				.describe('Whether this stock count has been reviewed'),
			isStarted: z
				.boolean()
				.optional()
				.describe('Whether this stock count is ready for counting'),
			locationId: guid.nullable().optional(),
			remarks: z
				.string()
				.optional()
				.describe('Any extra comments on this stock count'),
			startedDate: when
				.nullable()
				.optional()
				.describe('The date this stock count was started'),
			stockCountNumber: z
				.string()
				.optional()
				.describe('The number of this stock count'),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			sheets: z
				.array(lineSheets2)
				.optional()
				.describe('Count sheets that are part of this stock count'),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const countSheetsGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: assignedToTeamMember, lastModifiedBy, lines, stockCount. A dot goes deeper.',
		),
});
const countSheetsCreateInput = z.strictObject({
	stockCountId: guid,
	body: z.strictObject({
		assignedToTeamMemberId: guid.nullable().optional(),
		completedDate: when
			.nullable()
			.optional()
			.describe('The date this sheet was completed'),
		isCancelled: z
			.boolean()
			.optional()
			.describe(
				'Whether this count sheet is cancelled (being cancelled voids inventory adjustments)',
			),
		isCompleted: z
			.boolean()
			.optional()
			.describe(
				'Whether this count sheet is completed (inventory adjustmentments are made when completed)',
			),
		remarks: z
			.string()
			.optional()
			.describe('Any extra comments on this count sheet'),
		sheetNumber: z
			.number()
			.int()
			.optional()
			.describe('The number of this sheet as part of the stock count'),
		startedDate: when
			.nullable()
			.optional()
			.describe('The date this sheet was started'),
		lines: z
			.array(lineLines11)
			.optional()
			.describe('Lines representing which inventory levels are being adjusted'),
	}),
});
const countSheetsUpdateInput = z.strictObject({
	stockCountId: guid,
	id: guid,
	body: z
		.strictObject({
			assignedToTeamMemberId: guid.nullable().optional(),
			completedDate: when
				.nullable()
				.optional()
				.describe('The date this sheet was completed'),
			isCancelled: z
				.boolean()
				.optional()
				.describe(
					'Whether this count sheet is cancelled (being cancelled voids inventory adjustments)',
				),
			isCompleted: z
				.boolean()
				.optional()
				.describe(
					'Whether this count sheet is completed (inventory adjustmentments are made when completed)',
				),
			remarks: z
				.string()
				.optional()
				.describe('Any extra comments on this count sheet'),
			sheetNumber: z
				.number()
				.int()
				.optional()
				.describe('The number of this sheet as part of the stock count'),
			startedDate: when
				.nullable()
				.optional()
				.describe('The date this sheet was started'),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			lines: z
				.array(lineLines12)
				.optional()
				.describe(
					'Lines representing which inventory levels are being adjusted',
				),
		})
		.refine((v) => Object.keys(v).length > 0, 'Send at least one field'),
});
const countSheetsDeleteInput = z.strictObject({ stockCountId: guid, id: guid });
const lotsFindInput = z.strictObject({
	lotNumber: z.string().min(1),
	productId: guid,
});
const lotsGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: product. A dot goes deeper.'),
});
const lotsCreateInput = z.strictObject({
	body: z.strictObject({
		createdDate: when.optional().describe('The date this lot was created'),
		customFields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				'Custom fields for this lot, keyed by the propertyName of each custom field definition with entity type lots',
			),
		expiryDate: when
			.nullable()
			.optional()
			.describe(
				'The expiry date of this lot. Only possible for products with TrackExpiry.',
			),
		lotNumber: z
			.string()
			.describe(
				'The lot number identifying this batch of the product. Shown to users.',
			),
		manufactureDate: when
			.nullable()
			.optional()
			.describe('The date this lot was manufactured'),
		productId: guid,
		sellByDate: when
			.nullable()
			.optional()
			.describe(
				'The date this lot should be sold by. Only possible for products with TrackExpiry.',
			),
	}),
});
const lotsUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			createdDate: when.optional().describe('The date this lot was created'),
			customFields: z
				.record(z.string(), z.json())
				.optional()
				.describe(
					'Custom fields for this lot, keyed by the propertyName of each custom field definition with entity type lots',
				),
			expiryDate: when
				.nullable()
				.optional()
				.describe(
					'The expiry date of this lot. Only possible for products with TrackExpiry.',
				),
			lotNumber: z
				.string()
				.describe(
					'The lot number identifying this batch of the product. Shown to users.',
				),
			manufactureDate: when
				.nullable()
				.optional()
				.describe('The date this lot was manufactured'),
			productId: guid,
			sellByDate: when
				.nullable()
				.optional()
				.describe(
					'The date this lot should be sold by. Only possible for products with TrackExpiry.',
				),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const locationsListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: address. A dot goes deeper.'),
});
const locationsGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: address. A dot goes deeper.'),
});
const locationsCreateInput = z.strictObject({
	body: z.strictObject({
		address: lineAddress
			.optional()
			.describe('The address associated with this location. Optional.'),
		isActive: z
			.boolean()
			.optional()
			.describe(
				'Locations with IsActive = false are deactivated and hidden away for new usage, but inventory is not removed from that location.',
			),
		name: z
			.string()
			.describe(
				'Human-readable name for this location. A location most typically represents a warehouse or store.',
			),
	}),
});
const locationsUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			address: lineAddress
				.optional()
				.describe('The address associated with this location. Optional.'),
			isActive: z
				.boolean()
				.optional()
				.describe(
					'Locations with IsActive = false are deactivated and hidden away for new usage, but inventory is not removed from that location.',
				),
			isDefault: z
				.boolean()
				.optional()
				.describe(
					'Only one location, your company-wide default, should have IsDefault = true.',
				),
			name: z
				.string()
				.optional()
				.describe(
					'Human-readable name for this location. A location most typically represents a warehouse or store.',
				),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const locationsListSublocationsInput = z.strictObject({ id: guid });
const locationsListProductSublocationsInput = z.strictObject({
	id: guid,
	productId: guid,
});
const adjustmentReasonsListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
});
const adjustmentReasonsGetInput = z.strictObject({ id: guid });
const adjustmentReasonsCreateInput = z.strictObject({
	body: z.strictObject({
		isActive: z
			.boolean()
			.optional()
			.describe(
				'Adjustment reasons with IsActive = false are deactivated and hidden away for new usage.',
			),
		name: z.string().describe('A short description of this adjustment reason'),
	}),
});
const adjustmentReasonsUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			isActive: z
				.boolean()
				.optional()
				.describe(
					'Adjustment reasons with IsActive = false are deactivated and hidden away for new usage.',
				),
			name: z
				.string()
				.optional()
				.describe('A short description of this adjustment reason'),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const operationTypesListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
});
const operationTypesGetInput = z.strictObject({ id: guid });
const operationTypesCreateInput = z.strictObject({
	body: z.strictObject({
		estimatedPerHourCost: decimal
			.nullable()
			.optional()
			.describe(
				'The estimated per-hour cost (typically labor) when this manufacturing operation is performed. Only visible to those with cost access rights.',
			),
		isActive: z
			.boolean()
			.optional()
			.describe(
				'Operation types with IsActive = false are deactivated and hidden away for new usage.',
			),
		name: z.string().describe('Operation type name (human-readable)'),
		trackTime: z
			.boolean()
			.optional()
			.describe(
				'Whether the operation should track the time spent on it. If true, users will be able to log time against this operation when performing work orders.',
			),
	}),
});
const operationTypesUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			estimatedPerHourCost: decimal
				.nullable()
				.optional()
				.describe(
					'The estimated per-hour cost (typically labor) when this manufacturing operation is performed. Only visible to those with cost access rights.',
				),
			isActive: z
				.boolean()
				.optional()
				.describe(
					'Operation types with IsActive = false are deactivated and hidden away for new usage.',
				),
			isDefault: z
				.boolean()
				.optional()
				.describe(
					'Only one operation type, your company-wide default, should have IsDefault = true.',
				),
			name: z
				.string()
				.optional()
				.describe('Operation type name (human-readable)'),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			trackTime: z
				.boolean()
				.optional()
				.describe(
					'Whether the operation should track the time spent on it. If true, users will be able to log time against this operation when performing work orders.',
				),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const paymentTermsListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
});
const paymentTermsGetInput = z.strictObject({ id: guid });
const paymentTermsCreateInput = z.strictObject({
	body: z.strictObject({
		daysDue: z
			.number()
			.int()
			.optional()
			.describe('How many days from invoice until the payment is due'),
		isActive: z
			.boolean()
			.optional()
			.describe(
				'Payment terms IsActive = false are deactivated and hidden away for new usage.',
			),
		name: z
			.string()
			.describe(
				'Payment terms name (human-readable, typically include how many days until due)',
			),
	}),
});
const paymentTermsUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			daysDue: z
				.number()
				.int()
				.optional()
				.describe('How many days from invoice until the payment is due'),
			isActive: z
				.boolean()
				.optional()
				.describe(
					'Payment terms IsActive = false are deactivated and hidden away for new usage.',
				),
			name: z
				.string()
				.optional()
				.describe(
					'Payment terms name (human-readable, typically include how many days until due)',
				),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const pricingSchemesListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: currency, productPrices. A dot goes deeper.'),
});
const pricingSchemesGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: currency, productPrices. A dot goes deeper.'),
});
const pricingSchemesCreateInput = z.strictObject({
	body: z.strictObject({
		currencyId: guid.nullable().optional(),
		isActive: z
			.boolean()
			.optional()
			.describe(
				'Pricing schemes with IsActive = false are deactivated and hidden away for new usage.',
			),
		isTaxInclusive: z
			.boolean()
			.optional()
			.describe(
				'Set IsTaxInclusive if prices should be interpreted as tax-inclusive, otherwise tax will be added on top of listed prices.',
			),
		name: z
			.string()
			.describe(
				'Human-readable name for this pricing scheme. Not shown to customers on invoices, etc.',
			),
	}),
});
const pricingSchemesUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			currencyId: guid.nullable().optional(),
			isActive: z
				.boolean()
				.optional()
				.describe(
					'Pricing schemes with IsActive = false are deactivated and hidden away for new usage.',
				),
			isDefault: z
				.boolean()
				.optional()
				.describe(
					'Only one pricing scheme, your company-wide default, should have IsDefault = true.',
				),
			isTaxInclusive: z
				.boolean()
				.optional()
				.describe(
					'Set IsTaxInclusive if prices should be interpreted as tax-inclusive, otherwise tax will be added on top of listed prices.',
				),
			name: z
				.string()
				.optional()
				.describe(
					'Human-readable name for this pricing scheme. Not shown to customers on invoices, etc.',
				),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			productPrices: z
				.array(lineDefaultPrice2)
				.optional()
				.describe('The list of prices under this pricing scheme.'),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const taxingSchemesListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	filter: z.strictObject({ name: z.string().min(1).optional() }).optional(),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: defaultTaxCode, taxCodes. A dot goes deeper.'),
});
const taxingSchemesGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: defaultTaxCode, taxCodes. A dot goes deeper.'),
});
const taxingSchemesCreateInput = z.strictObject({
	body: z.strictObject({
		calculateTax2OnTax1: z
			.boolean()
			.optional()
			.describe(
				'Whether a secondary tax should be compounded on top of the primary tax',
			),
		defaultTaxCodeId: guid.nullable().optional(),
		isActive: z
			.boolean()
			.optional()
			.describe(
				'Taxing schemes with IsActive = false are deactivated and hidden away for new usage.',
			),
		name: z
			.string()
			.describe(
				'Human-readable name for this pricing scheme. Not shown to customers on invoices, etc.',
			),
		tax1Name: z
			.string()
			.optional()
			.describe('A short name for display of the primary tax'),
		tax1OnShipping: z
			.boolean()
			.optional()
			.describe('Whether the primary tax applies to shipping/freight costs'),
		tax2Name: z
			.string()
			.optional()
			.describe('A short name for display of the secondary tax'),
		tax2OnShipping: z
			.boolean()
			.optional()
			.describe('Whether the secondary tax applies to shipping/freight costs'),
		taxCodes: z
			.array(lineTaxCodes4)
			.optional()
			.describe(
				'A list of other potential tax codes (percentages) for this taxing scheme, e.g. for tax-exempt items',
			),
	}),
});
const taxingSchemesUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			calculateTax2OnTax1: z
				.boolean()
				.optional()
				.describe(
					'Whether a secondary tax should be compounded on top of the primary tax',
				),
			defaultTaxCodeId: guid.nullable().optional(),
			isActive: z
				.boolean()
				.optional()
				.describe(
					'Taxing schemes with IsActive = false are deactivated and hidden away for new usage.',
				),
			isDefault: z
				.boolean()
				.optional()
				.describe(
					'Only one taxing scheme, your company-wide default, should have IsDefault = true.',
				),
			name: z
				.string()
				.optional()
				.describe(
					'Human-readable name for this pricing scheme. Not shown to customers on invoices, etc.',
				),
			tax1Name: z
				.string()
				.optional()
				.describe('A short name for display of the primary tax'),
			tax1OnShipping: z
				.boolean()
				.optional()
				.describe('Whether the primary tax applies to shipping/freight costs'),
			tax2Name: z
				.string()
				.optional()
				.describe('A short name for display of the secondary tax'),
			tax2OnShipping: z
				.boolean()
				.optional()
				.describe(
					'Whether the secondary tax applies to shipping/freight costs',
				),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
			taxCodes: z
				.array(lineTaxCodes3)
				.optional()
				.describe(
					'A list of other potential tax codes (percentages) for this taxing scheme, e.g. for tax-exempt items',
				),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const stockroomUsersListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: lastModifiedBy. A dot goes deeper.'),
});
const stockroomUsersGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: lastModifiedBy. A dot goes deeper.'),
});
const stockroomUsersCreateInput = z.strictObject({
	body: z.strictObject({
		isActive: z
			.boolean()
			.optional()
			.describe('Whether this stockroom user is active'),
		name: z.string().describe('The name of this stockroom user'),
	}),
});
const stockroomUsersUpdateInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			isActive: z
				.boolean()
				.optional()
				.describe('Whether this stockroom user is active'),
			name: z.string().optional().describe('The name of this stockroom user'),
			timestamp: z
				.string()
				.optional()
				.describe(
					'You can optionally include the last-known timestamp when modifying to protect against concurrent modifications.',
				),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const currenciesListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: currencyConversions. A dot goes deeper.'),
});
const currenciesGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: currencyConversions. A dot goes deeper.'),
});
const taxCodesListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: taxingScheme. A dot goes deeper.'),
});
const taxCodesGetInput = z.strictObject({
	id: guid,
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Related records: taxingScheme. A dot goes deeper.'),
});
const teamMembersListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
});
const customFieldsListDefinitionsInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
});
const customFieldsCreateDefinitionInput = z.strictObject({
	body: z.strictObject({
		categoryId: guid.nullable().optional(),
		customFieldType: z
			.enum(['Text', 'Dropdown', 'Date', 'Checkbox', 'Numeric'])
			.optional()
			.describe(
				'The type of custom field and how it will be displayed to the user',
			),
		entityType: z
			.enum([
				'SalesOrder',
				'PurchaseOrder',
				'Product',
				'Vendor',
				'Customer',
				'CountSheet',
				'StockTransfer',
				'StockAdjustment',
				'StockCount',
				'ManufacturingOrder',
				'Lot',
				'SalesOrderLine',
				'SalesOrderPickLine',
				'SalesOrderPackLine',
				'SalesOrderShipLine',
				'SalesOrderRestockLine',
				'SalesOrderPaymentLine',
			])
			.optional()
			.describe('The entity type of the custom field, e.g. product'),
		isActive: z
			.boolean()
			.optional()
			.describe('Whether this custom field is active and should be displayed'),
		label: z.string().describe('Human-readable name for this custom field.'),
		propertyName: z
			.string()
			.optional()
			.describe(
				'The property name for the custom field, should be one of custom1 through custom10',
			),
	}),
});
const customFieldsUpdateDefinitionInput = z.strictObject({
	id: guid,
	body: z
		.strictObject({
			categoryId: guid.nullable().optional(),
			customFieldType: z
				.enum(['Text', 'Dropdown', 'Date', 'Checkbox', 'Numeric'])
				.optional()
				.describe(
					'The type of custom field and how it will be displayed to the user',
				),
			entityType: z
				.enum([
					'SalesOrder',
					'PurchaseOrder',
					'Product',
					'Vendor',
					'Customer',
					'CountSheet',
					'StockTransfer',
					'StockAdjustment',
					'StockCount',
					'ManufacturingOrder',
					'Lot',
					'SalesOrderLine',
					'SalesOrderPickLine',
					'SalesOrderPackLine',
					'SalesOrderShipLine',
					'SalesOrderRestockLine',
					'SalesOrderPaymentLine',
				])
				.optional()
				.describe('The entity type of the custom field, e.g. product'),
			isActive: z
				.boolean()
				.optional()
				.describe(
					'Whether this custom field is active and should be displayed',
				),
			label: z
				.string()
				.optional()
				.describe('Human-readable name for this custom field.'),
			propertyName: z
				.string()
				.optional()
				.describe(
					'The property name for the custom field, should be one of custom1 through custom10',
				),
		})
		.refine(
			(v) => Object.values(v).some((x) => x !== undefined),
			'Send at least one field',
		),
});
const customFieldsListDropdownOptionsInput = z.strictObject({
	entityType: z.enum([
		'SalesOrder',
		'PurchaseOrder',
		'Product',
		'Vendor',
		'Customer',
		'CountSheet',
		'StockTransfer',
		'StockAdjustment',
		'StockCount',
		'ManufacturingOrder',
		'Lot',
		'SalesOrderLine',
		'SalesOrderPickLine',
		'SalesOrderPackLine',
		'SalesOrderShipLine',
		'SalesOrderRestockLine',
		'SalesOrderPaymentLine',
	]),
});
const customFieldsReplaceDropdownOptionsInput = z.strictObject({
	body: z.strictObject({
		dropdownOptions: z
			.array(z.string())
			.optional()
			.describe('The list of valid options for this custom field'),
		entityType: z
			.enum([
				'SalesOrder',
				'PurchaseOrder',
				'Product',
				'Vendor',
				'Customer',
				'CountSheet',
				'StockTransfer',
				'StockAdjustment',
				'StockCount',
				'ManufacturingOrder',
				'Lot',
				'SalesOrderLine',
				'SalesOrderPickLine',
				'SalesOrderPackLine',
				'SalesOrderShipLine',
				'SalesOrderRestockLine',
				'SalesOrderPaymentLine',
			])
			.optional()
			.describe(
				'The entity type (e.g. Product) that this custom field applies to',
			),
		id: z.string().optional().describe('Ignored'),
		propertyName: z
			.string()
			.optional()
			.describe(
				'The property name of the custom field. Should be one of Custom1, Custom2, ... Custom10',
			),
	}),
});
const customFieldsGetPrintLabelsInput = z.strictObject({});
const customFieldsUpdatePrintLabelsInput = z.strictObject({
	body: z.strictObject({
		customFieldsId: guid
			.nullable()
			.optional()
			.describe(
				'Although the name of the ID is custom fields, this value represents the company ID.',
			),
		purchaseOrderCustomFieldPrintLabels: linePurchaseOrderCustomFieldPrintLabels
			.optional()
			.describe('Contains the purchase order custom fields print settings.'),
		salesOrderCustomFieldPrintLabels: linePurchaseOrderCustomFieldPrintLabels
			.optional()
			.describe('Contains the sales order custom fields print settings.'),
		stockAdjustmentCustomFieldPrintLabels:
			linePurchaseOrderCustomFieldPrintLabels
				.optional()
				.describe(
					'Contains the stock adjustment custom fields print settings.',
				),
		stockTransferCustomFieldPrintLabels: linePurchaseOrderCustomFieldPrintLabels
			.optional()
			.describe('Contains the stock transfer custom fields print settings.'),
		workOrderCustomFieldPrintLabels: linePurchaseOrderCustomFieldPrintLabels
			.optional()
			.describe('Contains the manufacture order custom fields print settings.'),
	}),
});
const reportsListInput = z.strictObject({
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.default(100)
		.describe('100 if you leave it out, the most inFlow returns at once.'),
	after: guid
		.optional()
		.describe('The ID of the last record you have, for the next page.'),
	before: guid.optional(),
	skip: z.number().int().min(0).optional(),
	sort: z.string().min(1).optional().describe('The field to sort by.'),
	sortDesc: z.boolean().optional(),
	include: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe(
			'Related records: createdUser, lastModifiedBy. A dot goes deeper.',
		),
});
const reportsGenerateInput = z.strictObject({
	id: guid,
	generateReportType: z.enum(['Json', 'Pdf', 'Csv']).optional(),
});
const reportsGetResultInput = z.strictObject({
	id: guid.describe('batchJobId from reports.generate.'),
	hoursToExpiry: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'The length of time (hours) that the link should last before expiring',
		),
});
const webhooksListInput = z.strictObject({});
const webhooksGetInput = z.strictObject({ id: guid });
const webhooksCreateInput = z.strictObject({ body: hookBody });
const webhooksUpdateInput = z.strictObject({ id: guid, body: hookBody });
const webhooksDeleteInput = z.strictObject({ id: guid });
export const inflowEndpointInputSchemas: {
	'products.list': typeof productsListInput;
	'products.get': typeof productsGetInput;
	'products.create': typeof productsCreateInput;
	'products.updateDetails': typeof productsUpdateDetailsInput;
	'products.update': typeof productsUpdateInput;
	'products.getSummary': typeof productsGetSummaryInput;
	'products.listSummaries': typeof productsListSummariesInput;
	'productGroups.list': typeof productGroupsListInput;
	'productGroups.get': typeof productGroupsGetInput;
	'productGroups.create': typeof productGroupsCreateInput;
	'productGroups.update': typeof productGroupsUpdateInput;
	'productGroups.listQuantities': typeof productGroupsListQuantitiesInput;
	'productCostAdjustments.list': typeof productCostAdjustmentsListInput;
	'productCostAdjustments.get': typeof productCostAdjustmentsGetInput;
	'productCostAdjustments.create': typeof productCostAdjustmentsCreateInput;
	'productCostAdjustments.update': typeof productCostAdjustmentsUpdateInput;
	'categories.list': typeof categoriesListInput;
	'categories.get': typeof categoriesGetInput;
	'categories.create': typeof categoriesCreateInput;
	'categories.update': typeof categoriesUpdateInput;
	'categories.delete': typeof categoriesDeleteInput;
	'customers.list': typeof customersListInput;
	'customers.get': typeof customersGetInput;
	'customers.create': typeof customersCreateInput;
	'customers.updateDetails': typeof customersUpdateDetailsInput;
	'customers.update': typeof customersUpdateInput;
	'vendors.list': typeof vendorsListInput;
	'vendors.get': typeof vendorsGetInput;
	'vendors.create': typeof vendorsCreateInput;
	'vendors.updateDetails': typeof vendorsUpdateDetailsInput;
	'vendors.update': typeof vendorsUpdateInput;
	'salesOrders.list': typeof salesOrdersListInput;
	'salesOrders.get': typeof salesOrdersGetInput;
	'salesOrders.createQuote': typeof salesOrdersCreateQuoteInput;
	'salesOrders.create': typeof salesOrdersCreateInput;
	'salesOrders.updateDetails': typeof salesOrdersUpdateDetailsInput;
	'salesOrders.update': typeof salesOrdersUpdateInput;
	'purchaseOrders.list': typeof purchaseOrdersListInput;
	'purchaseOrders.get': typeof purchaseOrdersGetInput;
	'purchaseOrders.createQuote': typeof purchaseOrdersCreateQuoteInput;
	'purchaseOrders.create': typeof purchaseOrdersCreateInput;
	'purchaseOrders.updateDetails': typeof purchaseOrdersUpdateDetailsInput;
	'purchaseOrders.update': typeof purchaseOrdersUpdateInput;
	'salesOrders.confirm': typeof salesOrdersConfirmInput;
	'salesOrders.cancel': typeof salesOrdersCancelInput;
	'salesOrders.convertToOrder': typeof salesOrdersConvertToOrderInput;
	'salesOrders.convertToQuote': typeof salesOrdersConvertToQuoteInput;
	'salesOrders.invoice': typeof salesOrdersInvoiceInput;
	'salesOrders.uninvoice': typeof salesOrdersUninvoiceInput;
	'salesOrders.markPaid': typeof salesOrdersMarkPaidInput;
	'salesOrders.markUnpaid': typeof salesOrdersMarkUnpaidInput;
	'salesOrders.pick': typeof salesOrdersPickInput;
	'salesOrders.pack': typeof salesOrdersPackInput;
	'salesOrders.ship': typeof salesOrdersShipInput;
	'salesOrders.fulfill': typeof salesOrdersFulfillInput;
	'salesOrders.unfulfill': typeof salesOrdersUnfulfillInput;
	'salesOrders.restock': typeof salesOrdersRestockInput;
	'salesOrders.startPicking': typeof salesOrdersStartPickingInput;
	'salesOrders.stopPicking': typeof salesOrdersStopPickingInput;
	'purchaseOrders.approve': typeof purchaseOrdersApproveInput;
	'purchaseOrders.cancel': typeof purchaseOrdersCancelInput;
	'purchaseOrders.convertToOrder': typeof purchaseOrdersConvertToOrderInput;
	'purchaseOrders.convertToQuote': typeof purchaseOrdersConvertToQuoteInput;
	'purchaseOrders.fulfill': typeof purchaseOrdersFulfillInput;
	'purchaseOrders.unfulfill': typeof purchaseOrdersUnfulfillInput;
	'purchaseOrders.markPaid': typeof purchaseOrdersMarkPaidInput;
	'manufacturingOrders.list': typeof manufacturingOrdersListInput;
	'manufacturingOrders.get': typeof manufacturingOrdersGetInput;
	'manufacturingOrders.create': typeof manufacturingOrdersCreateInput;
	'manufacturingOrders.updateDetails': typeof manufacturingOrdersUpdateDetailsInput;
	'manufacturingOrders.update': typeof manufacturingOrdersUpdateInput;
	'stockAdjustments.list': typeof stockAdjustmentsListInput;
	'stockAdjustments.get': typeof stockAdjustmentsGetInput;
	'stockAdjustments.create': typeof stockAdjustmentsCreateInput;
	'stockAdjustments.update': typeof stockAdjustmentsUpdateInput;
	'stockTransfers.list': typeof stockTransfersListInput;
	'stockTransfers.get': typeof stockTransfersGetInput;
	'stockTransfers.create': typeof stockTransfersCreateInput;
	'stockTransfers.update': typeof stockTransfersUpdateInput;
	'stockCounts.list': typeof stockCountsListInput;
	'stockCounts.get': typeof stockCountsGetInput;
	'stockCounts.create': typeof stockCountsCreateInput;
	'stockCounts.update': typeof stockCountsUpdateInput;
	'countSheets.get': typeof countSheetsGetInput;
	'countSheets.create': typeof countSheetsCreateInput;
	'countSheets.update': typeof countSheetsUpdateInput;
	'countSheets.delete': typeof countSheetsDeleteInput;
	'lots.find': typeof lotsFindInput;
	'lots.get': typeof lotsGetInput;
	'lots.create': typeof lotsCreateInput;
	'lots.update': typeof lotsUpdateInput;
	'locations.list': typeof locationsListInput;
	'locations.get': typeof locationsGetInput;
	'locations.create': typeof locationsCreateInput;
	'locations.update': typeof locationsUpdateInput;
	'locations.listSublocations': typeof locationsListSublocationsInput;
	'locations.listProductSublocations': typeof locationsListProductSublocationsInput;
	'adjustmentReasons.list': typeof adjustmentReasonsListInput;
	'adjustmentReasons.get': typeof adjustmentReasonsGetInput;
	'adjustmentReasons.create': typeof adjustmentReasonsCreateInput;
	'adjustmentReasons.update': typeof adjustmentReasonsUpdateInput;
	'operationTypes.list': typeof operationTypesListInput;
	'operationTypes.get': typeof operationTypesGetInput;
	'operationTypes.create': typeof operationTypesCreateInput;
	'operationTypes.update': typeof operationTypesUpdateInput;
	'paymentTerms.list': typeof paymentTermsListInput;
	'paymentTerms.get': typeof paymentTermsGetInput;
	'paymentTerms.create': typeof paymentTermsCreateInput;
	'paymentTerms.update': typeof paymentTermsUpdateInput;
	'pricingSchemes.list': typeof pricingSchemesListInput;
	'pricingSchemes.get': typeof pricingSchemesGetInput;
	'pricingSchemes.create': typeof pricingSchemesCreateInput;
	'pricingSchemes.update': typeof pricingSchemesUpdateInput;
	'taxingSchemes.list': typeof taxingSchemesListInput;
	'taxingSchemes.get': typeof taxingSchemesGetInput;
	'taxingSchemes.create': typeof taxingSchemesCreateInput;
	'taxingSchemes.update': typeof taxingSchemesUpdateInput;
	'stockroomUsers.list': typeof stockroomUsersListInput;
	'stockroomUsers.get': typeof stockroomUsersGetInput;
	'stockroomUsers.create': typeof stockroomUsersCreateInput;
	'stockroomUsers.update': typeof stockroomUsersUpdateInput;
	'currencies.list': typeof currenciesListInput;
	'currencies.get': typeof currenciesGetInput;
	'taxCodes.list': typeof taxCodesListInput;
	'taxCodes.get': typeof taxCodesGetInput;
	'teamMembers.list': typeof teamMembersListInput;
	'customFields.listDefinitions': typeof customFieldsListDefinitionsInput;
	'customFields.createDefinition': typeof customFieldsCreateDefinitionInput;
	'customFields.updateDefinition': typeof customFieldsUpdateDefinitionInput;
	'customFields.listDropdownOptions': typeof customFieldsListDropdownOptionsInput;
	'customFields.replaceDropdownOptions': typeof customFieldsReplaceDropdownOptionsInput;
	'customFields.getPrintLabels': typeof customFieldsGetPrintLabelsInput;
	'customFields.updatePrintLabels': typeof customFieldsUpdatePrintLabelsInput;
	'reports.list': typeof reportsListInput;
	'reports.generate': typeof reportsGenerateInput;
	'reports.getResult': typeof reportsGetResultInput;
	'webhooks.list': typeof webhooksListInput;
	'webhooks.get': typeof webhooksGetInput;
	'webhooks.create': typeof webhooksCreateInput;
	'webhooks.update': typeof webhooksUpdateInput;
	'webhooks.delete': typeof webhooksDeleteInput;
} = {
	'products.list': productsListInput,
	'products.get': productsGetInput,
	'products.create': productsCreateInput,
	'products.updateDetails': productsUpdateDetailsInput,
	'products.update': productsUpdateInput,
	'products.getSummary': productsGetSummaryInput,
	'products.listSummaries': productsListSummariesInput,
	'productGroups.list': productGroupsListInput,
	'productGroups.get': productGroupsGetInput,
	'productGroups.create': productGroupsCreateInput,
	'productGroups.update': productGroupsUpdateInput,
	'productGroups.listQuantities': productGroupsListQuantitiesInput,
	'productCostAdjustments.list': productCostAdjustmentsListInput,
	'productCostAdjustments.get': productCostAdjustmentsGetInput,
	'productCostAdjustments.create': productCostAdjustmentsCreateInput,
	'productCostAdjustments.update': productCostAdjustmentsUpdateInput,
	'categories.list': categoriesListInput,
	'categories.get': categoriesGetInput,
	'categories.create': categoriesCreateInput,
	'categories.update': categoriesUpdateInput,
	'categories.delete': categoriesDeleteInput,
	'customers.list': customersListInput,
	'customers.get': customersGetInput,
	'customers.create': customersCreateInput,
	'customers.updateDetails': customersUpdateDetailsInput,
	'customers.update': customersUpdateInput,
	'vendors.list': vendorsListInput,
	'vendors.get': vendorsGetInput,
	'vendors.create': vendorsCreateInput,
	'vendors.updateDetails': vendorsUpdateDetailsInput,
	'vendors.update': vendorsUpdateInput,
	'salesOrders.list': salesOrdersListInput,
	'salesOrders.get': salesOrdersGetInput,
	'salesOrders.createQuote': salesOrdersCreateQuoteInput,
	'salesOrders.create': salesOrdersCreateInput,
	'salesOrders.updateDetails': salesOrdersUpdateDetailsInput,
	'salesOrders.update': salesOrdersUpdateInput,
	'purchaseOrders.list': purchaseOrdersListInput,
	'purchaseOrders.get': purchaseOrdersGetInput,
	'purchaseOrders.createQuote': purchaseOrdersCreateQuoteInput,
	'purchaseOrders.create': purchaseOrdersCreateInput,
	'purchaseOrders.updateDetails': purchaseOrdersUpdateDetailsInput,
	'purchaseOrders.update': purchaseOrdersUpdateInput,
	'salesOrders.confirm': salesOrdersConfirmInput,
	'salesOrders.cancel': salesOrdersCancelInput,
	'salesOrders.convertToOrder': salesOrdersConvertToOrderInput,
	'salesOrders.convertToQuote': salesOrdersConvertToQuoteInput,
	'salesOrders.invoice': salesOrdersInvoiceInput,
	'salesOrders.uninvoice': salesOrdersUninvoiceInput,
	'salesOrders.markPaid': salesOrdersMarkPaidInput,
	'salesOrders.markUnpaid': salesOrdersMarkUnpaidInput,
	'salesOrders.pick': salesOrdersPickInput,
	'salesOrders.pack': salesOrdersPackInput,
	'salesOrders.ship': salesOrdersShipInput,
	'salesOrders.fulfill': salesOrdersFulfillInput,
	'salesOrders.unfulfill': salesOrdersUnfulfillInput,
	'salesOrders.restock': salesOrdersRestockInput,
	'salesOrders.startPicking': salesOrdersStartPickingInput,
	'salesOrders.stopPicking': salesOrdersStopPickingInput,
	'purchaseOrders.approve': purchaseOrdersApproveInput,
	'purchaseOrders.cancel': purchaseOrdersCancelInput,
	'purchaseOrders.convertToOrder': purchaseOrdersConvertToOrderInput,
	'purchaseOrders.convertToQuote': purchaseOrdersConvertToQuoteInput,
	'purchaseOrders.fulfill': purchaseOrdersFulfillInput,
	'purchaseOrders.unfulfill': purchaseOrdersUnfulfillInput,
	'purchaseOrders.markPaid': purchaseOrdersMarkPaidInput,
	'manufacturingOrders.list': manufacturingOrdersListInput,
	'manufacturingOrders.get': manufacturingOrdersGetInput,
	'manufacturingOrders.create': manufacturingOrdersCreateInput,
	'manufacturingOrders.updateDetails': manufacturingOrdersUpdateDetailsInput,
	'manufacturingOrders.update': manufacturingOrdersUpdateInput,
	'stockAdjustments.list': stockAdjustmentsListInput,
	'stockAdjustments.get': stockAdjustmentsGetInput,
	'stockAdjustments.create': stockAdjustmentsCreateInput,
	'stockAdjustments.update': stockAdjustmentsUpdateInput,
	'stockTransfers.list': stockTransfersListInput,
	'stockTransfers.get': stockTransfersGetInput,
	'stockTransfers.create': stockTransfersCreateInput,
	'stockTransfers.update': stockTransfersUpdateInput,
	'stockCounts.list': stockCountsListInput,
	'stockCounts.get': stockCountsGetInput,
	'stockCounts.create': stockCountsCreateInput,
	'stockCounts.update': stockCountsUpdateInput,
	'countSheets.get': countSheetsGetInput,
	'countSheets.create': countSheetsCreateInput,
	'countSheets.update': countSheetsUpdateInput,
	'countSheets.delete': countSheetsDeleteInput,
	'lots.find': lotsFindInput,
	'lots.get': lotsGetInput,
	'lots.create': lotsCreateInput,
	'lots.update': lotsUpdateInput,
	'locations.list': locationsListInput,
	'locations.get': locationsGetInput,
	'locations.create': locationsCreateInput,
	'locations.update': locationsUpdateInput,
	'locations.listSublocations': locationsListSublocationsInput,
	'locations.listProductSublocations': locationsListProductSublocationsInput,
	'adjustmentReasons.list': adjustmentReasonsListInput,
	'adjustmentReasons.get': adjustmentReasonsGetInput,
	'adjustmentReasons.create': adjustmentReasonsCreateInput,
	'adjustmentReasons.update': adjustmentReasonsUpdateInput,
	'operationTypes.list': operationTypesListInput,
	'operationTypes.get': operationTypesGetInput,
	'operationTypes.create': operationTypesCreateInput,
	'operationTypes.update': operationTypesUpdateInput,
	'paymentTerms.list': paymentTermsListInput,
	'paymentTerms.get': paymentTermsGetInput,
	'paymentTerms.create': paymentTermsCreateInput,
	'paymentTerms.update': paymentTermsUpdateInput,
	'pricingSchemes.list': pricingSchemesListInput,
	'pricingSchemes.get': pricingSchemesGetInput,
	'pricingSchemes.create': pricingSchemesCreateInput,
	'pricingSchemes.update': pricingSchemesUpdateInput,
	'taxingSchemes.list': taxingSchemesListInput,
	'taxingSchemes.get': taxingSchemesGetInput,
	'taxingSchemes.create': taxingSchemesCreateInput,
	'taxingSchemes.update': taxingSchemesUpdateInput,
	'stockroomUsers.list': stockroomUsersListInput,
	'stockroomUsers.get': stockroomUsersGetInput,
	'stockroomUsers.create': stockroomUsersCreateInput,
	'stockroomUsers.update': stockroomUsersUpdateInput,
	'currencies.list': currenciesListInput,
	'currencies.get': currenciesGetInput,
	'taxCodes.list': taxCodesListInput,
	'taxCodes.get': taxCodesGetInput,
	'teamMembers.list': teamMembersListInput,
	'customFields.listDefinitions': customFieldsListDefinitionsInput,
	'customFields.createDefinition': customFieldsCreateDefinitionInput,
	'customFields.updateDefinition': customFieldsUpdateDefinitionInput,
	'customFields.listDropdownOptions': customFieldsListDropdownOptionsInput,
	'customFields.replaceDropdownOptions':
		customFieldsReplaceDropdownOptionsInput,
	'customFields.getPrintLabels': customFieldsGetPrintLabelsInput,
	'customFields.updatePrintLabels': customFieldsUpdatePrintLabelsInput,
	'reports.list': reportsListInput,
	'reports.generate': reportsGenerateInput,
	'reports.getResult': reportsGetResultInput,
	'webhooks.list': webhooksListInput,
	'webhooks.get': webhooksGetInput,
	'webhooks.create': webhooksCreateInput,
	'webhooks.update': webhooksUpdateInput,
	'webhooks.delete': webhooksDeleteInput,
};
const productsListOutput = z.array(outProduct);
const productsGetOutput = outProduct;
const productsCreateOutput = outProduct;
const productsUpdateDetailsOutput = outProduct;
const productsUpdateOutput = outProduct;
const productsGetSummaryOutput = outProductSummaryResponseModel;
const productsListSummariesOutput = z.array(outProductSummaryResponseModel);
const productGroupsListOutput = z.array(outProductGroup);
const productGroupsGetOutput = outProductGroup;
const productGroupsCreateOutput = outProductGroup;
const productGroupsUpdateOutput = outProductGroup;
const productGroupsListQuantitiesOutput = z.array(
	outProductGroupVariantQuantities,
);
const productCostAdjustmentsListOutput = z.array(outProductCostAdjustment);
const productCostAdjustmentsGetOutput = outProductCostAdjustment;
const productCostAdjustmentsCreateOutput = outProductCostAdjustment;
const productCostAdjustmentsUpdateOutput = outProductCostAdjustment;
const categoriesListOutput = z.array(outCategory);
const categoriesGetOutput = outCategory;
const categoriesCreateOutput = outCategory;
const categoriesUpdateOutput = outCategory;
const categoriesDeleteOutput = z.null();
const customersListOutput = z.array(outCustomer);
const customersGetOutput = outCustomer;
const customersCreateOutput = outCustomer;
const customersUpdateDetailsOutput = outCustomer;
const customersUpdateOutput = outCustomer;
const vendorsListOutput = z.array(outVendor);
const vendorsGetOutput = outVendor;
const vendorsCreateOutput = outVendor;
const vendorsUpdateDetailsOutput = outVendor;
const vendorsUpdateOutput = outVendor;
const salesOrdersListOutput = z.array(outSalesOrder);
const salesOrdersGetOutput = outSalesOrder;
const salesOrdersCreateQuoteOutput = outSalesOrder;
const salesOrdersCreateOutput = outSalesOrder;
const salesOrdersUpdateDetailsOutput = outSalesOrder;
const salesOrdersUpdateOutput = outSalesOrder;
const purchaseOrdersListOutput = z.array(outPurchaseOrder);
const purchaseOrdersGetOutput = outPurchaseOrder;
const purchaseOrdersCreateQuoteOutput = outPurchaseOrder;
const purchaseOrdersCreateOutput = outPurchaseOrder;
const purchaseOrdersUpdateDetailsOutput = outPurchaseOrder;
const purchaseOrdersUpdateOutput = outPurchaseOrder;
const salesOrdersConfirmOutput = outSalesOrder;
const salesOrdersCancelOutput = outSalesOrder;
const salesOrdersConvertToOrderOutput = outSalesOrder;
const salesOrdersConvertToQuoteOutput = outSalesOrder;
const salesOrdersInvoiceOutput = outSalesOrder;
const salesOrdersUninvoiceOutput = outSalesOrder;
const salesOrdersMarkPaidOutput = outSalesOrder;
const salesOrdersMarkUnpaidOutput = outSalesOrder;
const salesOrdersPickOutput = outSalesOrder;
const salesOrdersPackOutput = outSalesOrder;
const salesOrdersShipOutput = outSalesOrder;
const salesOrdersFulfillOutput = outSalesOrder;
const salesOrdersUnfulfillOutput = outSalesOrder;
const salesOrdersRestockOutput = outSalesOrder;
const salesOrdersStartPickingOutput = outSalesOrder;
const salesOrdersStopPickingOutput = outSalesOrder;
const purchaseOrdersApproveOutput = outPurchaseOrder;
const purchaseOrdersCancelOutput = outPurchaseOrder;
const purchaseOrdersConvertToOrderOutput = outPurchaseOrder;
const purchaseOrdersConvertToQuoteOutput = outPurchaseOrder;
const purchaseOrdersFulfillOutput = outPurchaseOrder;
const purchaseOrdersUnfulfillOutput = outPurchaseOrder;
const purchaseOrdersMarkPaidOutput = outPurchaseOrder;
const manufacturingOrdersListOutput = z.array(outManufacturingOrder);
const manufacturingOrdersGetOutput = outManufacturingOrder;
const manufacturingOrdersCreateOutput = outManufacturingOrder;
const manufacturingOrdersUpdateDetailsOutput = outManufacturingOrder;
const manufacturingOrdersUpdateOutput = outManufacturingOrder;
const stockAdjustmentsListOutput = z.array(outStockAdjustment);
const stockAdjustmentsGetOutput = outStockAdjustment;
const stockAdjustmentsCreateOutput = outStockAdjustment;
const stockAdjustmentsUpdateOutput = outStockAdjustment;
const stockTransfersListOutput = z.array(outStockTransfer);
const stockTransfersGetOutput = outStockTransfer;
const stockTransfersCreateOutput = outStockTransfer;
const stockTransfersUpdateOutput = outStockTransfer;
const stockCountsListOutput = z.array(outStockCount);
const stockCountsGetOutput = outStockCount;
const stockCountsCreateOutput = outStockCount;
const stockCountsUpdateOutput = outStockCount;
const countSheetsGetOutput = outCountSheet;
const countSheetsCreateOutput = outCountSheet;
const countSheetsUpdateOutput = outCountSheet;
const countSheetsDeleteOutput = outStockCount;
const lotsFindOutput = outLot;
const lotsGetOutput = outLot;
const lotsCreateOutput = outLot;
const lotsUpdateOutput = outLot;
const locationsListOutput = z.array(outLocation);
const locationsGetOutput = outLocation;
const locationsCreateOutput = outLocation;
const locationsUpdateOutput = outLocation;
const locationsListSublocationsOutput = outSuggestedSublocationsObjectSubset;
const locationsListProductSublocationsOutput = z.array(
	outSuggestedSublocationsObjectSubset,
);
const adjustmentReasonsListOutput = z.array(outAdjustmentReason);
const adjustmentReasonsGetOutput = outAdjustmentReason;
const adjustmentReasonsCreateOutput = outAdjustmentReason;
const adjustmentReasonsUpdateOutput = outAdjustmentReason;
const operationTypesListOutput = z.array(outOperationType);
const operationTypesGetOutput = outOperationType;
const operationTypesCreateOutput = outOperationType;
const operationTypesUpdateOutput = outOperationType;
const paymentTermsListOutput = z.array(outPaymentTerms);
const paymentTermsGetOutput = outPaymentTerms;
const paymentTermsCreateOutput = outPaymentTerms;
const paymentTermsUpdateOutput = outPaymentTerms;
const pricingSchemesListOutput = z.array(outPricingScheme);
const pricingSchemesGetOutput = outPricingScheme;
const pricingSchemesCreateOutput = outPricingScheme;
const pricingSchemesUpdateOutput = outPricingScheme;
const taxingSchemesListOutput = z.array(outTaxingScheme);
const taxingSchemesGetOutput = outTaxingScheme;
const taxingSchemesCreateOutput = outTaxingScheme;
const taxingSchemesUpdateOutput = outTaxingScheme;
const stockroomUsersListOutput = z.array(outStockroomUser);
const stockroomUsersGetOutput = outStockroomUser;
const stockroomUsersCreateOutput = outStockroomUser;
const stockroomUsersUpdateOutput = outStockroomUser;
const currenciesListOutput = z.array(outCurrency);
const currenciesGetOutput = outCurrency;
const taxCodesListOutput = z.array(outTaxCode);
const taxCodesGetOutput = outTaxCode;
const teamMembersListOutput = z.array(outTeamMember);
const customFieldsListDefinitionsOutput = z.array(outCustomFieldDefinition);
const customFieldsCreateDefinitionOutput = outCustomFieldDefinition;
const customFieldsUpdateDefinitionOutput = outCustomFieldDefinition;
const customFieldsListDropdownOptionsOutput = z.array(record);
const customFieldsReplaceDropdownOptionsOutput =
	outCustomFieldDropdownOptionsDetails;
const customFieldsGetPrintLabelsOutput = outCustomFields;
const customFieldsUpdatePrintLabelsOutput = outCustomFields;
const reportsListOutput = z.array(outNewSavedReportSettings);
const reportsGenerateOutput = outBatchJob;
const reportsGetResultOutput = outBatchJob;
const webhooksListOutput = z.array(outWebHookSubscription);
const webhooksGetOutput = outWebHookSubscription;
const webhooksCreateOutput = outWebHookSubscription.extend({
	secret: z.string().min(1),
});
const webhooksUpdateOutput = outWebHookSubscription;
const webhooksDeleteOutput = z.null();
export const inflowEndpointOutputSchemas: {
	'products.list': typeof productsListOutput;
	'products.get': typeof productsGetOutput;
	'products.create': typeof productsCreateOutput;
	'products.updateDetails': typeof productsUpdateDetailsOutput;
	'products.update': typeof productsUpdateOutput;
	'products.getSummary': typeof productsGetSummaryOutput;
	'products.listSummaries': typeof productsListSummariesOutput;
	'productGroups.list': typeof productGroupsListOutput;
	'productGroups.get': typeof productGroupsGetOutput;
	'productGroups.create': typeof productGroupsCreateOutput;
	'productGroups.update': typeof productGroupsUpdateOutput;
	'productGroups.listQuantities': typeof productGroupsListQuantitiesOutput;
	'productCostAdjustments.list': typeof productCostAdjustmentsListOutput;
	'productCostAdjustments.get': typeof productCostAdjustmentsGetOutput;
	'productCostAdjustments.create': typeof productCostAdjustmentsCreateOutput;
	'productCostAdjustments.update': typeof productCostAdjustmentsUpdateOutput;
	'categories.list': typeof categoriesListOutput;
	'categories.get': typeof categoriesGetOutput;
	'categories.create': typeof categoriesCreateOutput;
	'categories.update': typeof categoriesUpdateOutput;
	'categories.delete': typeof categoriesDeleteOutput;
	'customers.list': typeof customersListOutput;
	'customers.get': typeof customersGetOutput;
	'customers.create': typeof customersCreateOutput;
	'customers.updateDetails': typeof customersUpdateDetailsOutput;
	'customers.update': typeof customersUpdateOutput;
	'vendors.list': typeof vendorsListOutput;
	'vendors.get': typeof vendorsGetOutput;
	'vendors.create': typeof vendorsCreateOutput;
	'vendors.updateDetails': typeof vendorsUpdateDetailsOutput;
	'vendors.update': typeof vendorsUpdateOutput;
	'salesOrders.list': typeof salesOrdersListOutput;
	'salesOrders.get': typeof salesOrdersGetOutput;
	'salesOrders.createQuote': typeof salesOrdersCreateQuoteOutput;
	'salesOrders.create': typeof salesOrdersCreateOutput;
	'salesOrders.updateDetails': typeof salesOrdersUpdateDetailsOutput;
	'salesOrders.update': typeof salesOrdersUpdateOutput;
	'purchaseOrders.list': typeof purchaseOrdersListOutput;
	'purchaseOrders.get': typeof purchaseOrdersGetOutput;
	'purchaseOrders.createQuote': typeof purchaseOrdersCreateQuoteOutput;
	'purchaseOrders.create': typeof purchaseOrdersCreateOutput;
	'purchaseOrders.updateDetails': typeof purchaseOrdersUpdateDetailsOutput;
	'purchaseOrders.update': typeof purchaseOrdersUpdateOutput;
	'salesOrders.confirm': typeof salesOrdersConfirmOutput;
	'salesOrders.cancel': typeof salesOrdersCancelOutput;
	'salesOrders.convertToOrder': typeof salesOrdersConvertToOrderOutput;
	'salesOrders.convertToQuote': typeof salesOrdersConvertToQuoteOutput;
	'salesOrders.invoice': typeof salesOrdersInvoiceOutput;
	'salesOrders.uninvoice': typeof salesOrdersUninvoiceOutput;
	'salesOrders.markPaid': typeof salesOrdersMarkPaidOutput;
	'salesOrders.markUnpaid': typeof salesOrdersMarkUnpaidOutput;
	'salesOrders.pick': typeof salesOrdersPickOutput;
	'salesOrders.pack': typeof salesOrdersPackOutput;
	'salesOrders.ship': typeof salesOrdersShipOutput;
	'salesOrders.fulfill': typeof salesOrdersFulfillOutput;
	'salesOrders.unfulfill': typeof salesOrdersUnfulfillOutput;
	'salesOrders.restock': typeof salesOrdersRestockOutput;
	'salesOrders.startPicking': typeof salesOrdersStartPickingOutput;
	'salesOrders.stopPicking': typeof salesOrdersStopPickingOutput;
	'purchaseOrders.approve': typeof purchaseOrdersApproveOutput;
	'purchaseOrders.cancel': typeof purchaseOrdersCancelOutput;
	'purchaseOrders.convertToOrder': typeof purchaseOrdersConvertToOrderOutput;
	'purchaseOrders.convertToQuote': typeof purchaseOrdersConvertToQuoteOutput;
	'purchaseOrders.fulfill': typeof purchaseOrdersFulfillOutput;
	'purchaseOrders.unfulfill': typeof purchaseOrdersUnfulfillOutput;
	'purchaseOrders.markPaid': typeof purchaseOrdersMarkPaidOutput;
	'manufacturingOrders.list': typeof manufacturingOrdersListOutput;
	'manufacturingOrders.get': typeof manufacturingOrdersGetOutput;
	'manufacturingOrders.create': typeof manufacturingOrdersCreateOutput;
	'manufacturingOrders.updateDetails': typeof manufacturingOrdersUpdateDetailsOutput;
	'manufacturingOrders.update': typeof manufacturingOrdersUpdateOutput;
	'stockAdjustments.list': typeof stockAdjustmentsListOutput;
	'stockAdjustments.get': typeof stockAdjustmentsGetOutput;
	'stockAdjustments.create': typeof stockAdjustmentsCreateOutput;
	'stockAdjustments.update': typeof stockAdjustmentsUpdateOutput;
	'stockTransfers.list': typeof stockTransfersListOutput;
	'stockTransfers.get': typeof stockTransfersGetOutput;
	'stockTransfers.create': typeof stockTransfersCreateOutput;
	'stockTransfers.update': typeof stockTransfersUpdateOutput;
	'stockCounts.list': typeof stockCountsListOutput;
	'stockCounts.get': typeof stockCountsGetOutput;
	'stockCounts.create': typeof stockCountsCreateOutput;
	'stockCounts.update': typeof stockCountsUpdateOutput;
	'countSheets.get': typeof countSheetsGetOutput;
	'countSheets.create': typeof countSheetsCreateOutput;
	'countSheets.update': typeof countSheetsUpdateOutput;
	'countSheets.delete': typeof countSheetsDeleteOutput;
	'lots.find': typeof lotsFindOutput;
	'lots.get': typeof lotsGetOutput;
	'lots.create': typeof lotsCreateOutput;
	'lots.update': typeof lotsUpdateOutput;
	'locations.list': typeof locationsListOutput;
	'locations.get': typeof locationsGetOutput;
	'locations.create': typeof locationsCreateOutput;
	'locations.update': typeof locationsUpdateOutput;
	'locations.listSublocations': typeof locationsListSublocationsOutput;
	'locations.listProductSublocations': typeof locationsListProductSublocationsOutput;
	'adjustmentReasons.list': typeof adjustmentReasonsListOutput;
	'adjustmentReasons.get': typeof adjustmentReasonsGetOutput;
	'adjustmentReasons.create': typeof adjustmentReasonsCreateOutput;
	'adjustmentReasons.update': typeof adjustmentReasonsUpdateOutput;
	'operationTypes.list': typeof operationTypesListOutput;
	'operationTypes.get': typeof operationTypesGetOutput;
	'operationTypes.create': typeof operationTypesCreateOutput;
	'operationTypes.update': typeof operationTypesUpdateOutput;
	'paymentTerms.list': typeof paymentTermsListOutput;
	'paymentTerms.get': typeof paymentTermsGetOutput;
	'paymentTerms.create': typeof paymentTermsCreateOutput;
	'paymentTerms.update': typeof paymentTermsUpdateOutput;
	'pricingSchemes.list': typeof pricingSchemesListOutput;
	'pricingSchemes.get': typeof pricingSchemesGetOutput;
	'pricingSchemes.create': typeof pricingSchemesCreateOutput;
	'pricingSchemes.update': typeof pricingSchemesUpdateOutput;
	'taxingSchemes.list': typeof taxingSchemesListOutput;
	'taxingSchemes.get': typeof taxingSchemesGetOutput;
	'taxingSchemes.create': typeof taxingSchemesCreateOutput;
	'taxingSchemes.update': typeof taxingSchemesUpdateOutput;
	'stockroomUsers.list': typeof stockroomUsersListOutput;
	'stockroomUsers.get': typeof stockroomUsersGetOutput;
	'stockroomUsers.create': typeof stockroomUsersCreateOutput;
	'stockroomUsers.update': typeof stockroomUsersUpdateOutput;
	'currencies.list': typeof currenciesListOutput;
	'currencies.get': typeof currenciesGetOutput;
	'taxCodes.list': typeof taxCodesListOutput;
	'taxCodes.get': typeof taxCodesGetOutput;
	'teamMembers.list': typeof teamMembersListOutput;
	'customFields.listDefinitions': typeof customFieldsListDefinitionsOutput;
	'customFields.createDefinition': typeof customFieldsCreateDefinitionOutput;
	'customFields.updateDefinition': typeof customFieldsUpdateDefinitionOutput;
	'customFields.listDropdownOptions': typeof customFieldsListDropdownOptionsOutput;
	'customFields.replaceDropdownOptions': typeof customFieldsReplaceDropdownOptionsOutput;
	'customFields.getPrintLabels': typeof customFieldsGetPrintLabelsOutput;
	'customFields.updatePrintLabels': typeof customFieldsUpdatePrintLabelsOutput;
	'reports.list': typeof reportsListOutput;
	'reports.generate': typeof reportsGenerateOutput;
	'reports.getResult': typeof reportsGetResultOutput;
	'webhooks.list': typeof webhooksListOutput;
	'webhooks.get': typeof webhooksGetOutput;
	'webhooks.create': typeof webhooksCreateOutput;
	'webhooks.update': typeof webhooksUpdateOutput;
	'webhooks.delete': typeof webhooksDeleteOutput;
} = {
	'products.list': productsListOutput,
	'products.get': productsGetOutput,
	'products.create': productsCreateOutput,
	'products.updateDetails': productsUpdateDetailsOutput,
	'products.update': productsUpdateOutput,
	'products.getSummary': productsGetSummaryOutput,
	'products.listSummaries': productsListSummariesOutput,
	'productGroups.list': productGroupsListOutput,
	'productGroups.get': productGroupsGetOutput,
	'productGroups.create': productGroupsCreateOutput,
	'productGroups.update': productGroupsUpdateOutput,
	'productGroups.listQuantities': productGroupsListQuantitiesOutput,
	'productCostAdjustments.list': productCostAdjustmentsListOutput,
	'productCostAdjustments.get': productCostAdjustmentsGetOutput,
	'productCostAdjustments.create': productCostAdjustmentsCreateOutput,
	'productCostAdjustments.update': productCostAdjustmentsUpdateOutput,
	'categories.list': categoriesListOutput,
	'categories.get': categoriesGetOutput,
	'categories.create': categoriesCreateOutput,
	'categories.update': categoriesUpdateOutput,
	'categories.delete': categoriesDeleteOutput,
	'customers.list': customersListOutput,
	'customers.get': customersGetOutput,
	'customers.create': customersCreateOutput,
	'customers.updateDetails': customersUpdateDetailsOutput,
	'customers.update': customersUpdateOutput,
	'vendors.list': vendorsListOutput,
	'vendors.get': vendorsGetOutput,
	'vendors.create': vendorsCreateOutput,
	'vendors.updateDetails': vendorsUpdateDetailsOutput,
	'vendors.update': vendorsUpdateOutput,
	'salesOrders.list': salesOrdersListOutput,
	'salesOrders.get': salesOrdersGetOutput,
	'salesOrders.createQuote': salesOrdersCreateQuoteOutput,
	'salesOrders.create': salesOrdersCreateOutput,
	'salesOrders.updateDetails': salesOrdersUpdateDetailsOutput,
	'salesOrders.update': salesOrdersUpdateOutput,
	'purchaseOrders.list': purchaseOrdersListOutput,
	'purchaseOrders.get': purchaseOrdersGetOutput,
	'purchaseOrders.createQuote': purchaseOrdersCreateQuoteOutput,
	'purchaseOrders.create': purchaseOrdersCreateOutput,
	'purchaseOrders.updateDetails': purchaseOrdersUpdateDetailsOutput,
	'purchaseOrders.update': purchaseOrdersUpdateOutput,
	'salesOrders.confirm': salesOrdersConfirmOutput,
	'salesOrders.cancel': salesOrdersCancelOutput,
	'salesOrders.convertToOrder': salesOrdersConvertToOrderOutput,
	'salesOrders.convertToQuote': salesOrdersConvertToQuoteOutput,
	'salesOrders.invoice': salesOrdersInvoiceOutput,
	'salesOrders.uninvoice': salesOrdersUninvoiceOutput,
	'salesOrders.markPaid': salesOrdersMarkPaidOutput,
	'salesOrders.markUnpaid': salesOrdersMarkUnpaidOutput,
	'salesOrders.pick': salesOrdersPickOutput,
	'salesOrders.pack': salesOrdersPackOutput,
	'salesOrders.ship': salesOrdersShipOutput,
	'salesOrders.fulfill': salesOrdersFulfillOutput,
	'salesOrders.unfulfill': salesOrdersUnfulfillOutput,
	'salesOrders.restock': salesOrdersRestockOutput,
	'salesOrders.startPicking': salesOrdersStartPickingOutput,
	'salesOrders.stopPicking': salesOrdersStopPickingOutput,
	'purchaseOrders.approve': purchaseOrdersApproveOutput,
	'purchaseOrders.cancel': purchaseOrdersCancelOutput,
	'purchaseOrders.convertToOrder': purchaseOrdersConvertToOrderOutput,
	'purchaseOrders.convertToQuote': purchaseOrdersConvertToQuoteOutput,
	'purchaseOrders.fulfill': purchaseOrdersFulfillOutput,
	'purchaseOrders.unfulfill': purchaseOrdersUnfulfillOutput,
	'purchaseOrders.markPaid': purchaseOrdersMarkPaidOutput,
	'manufacturingOrders.list': manufacturingOrdersListOutput,
	'manufacturingOrders.get': manufacturingOrdersGetOutput,
	'manufacturingOrders.create': manufacturingOrdersCreateOutput,
	'manufacturingOrders.updateDetails': manufacturingOrdersUpdateDetailsOutput,
	'manufacturingOrders.update': manufacturingOrdersUpdateOutput,
	'stockAdjustments.list': stockAdjustmentsListOutput,
	'stockAdjustments.get': stockAdjustmentsGetOutput,
	'stockAdjustments.create': stockAdjustmentsCreateOutput,
	'stockAdjustments.update': stockAdjustmentsUpdateOutput,
	'stockTransfers.list': stockTransfersListOutput,
	'stockTransfers.get': stockTransfersGetOutput,
	'stockTransfers.create': stockTransfersCreateOutput,
	'stockTransfers.update': stockTransfersUpdateOutput,
	'stockCounts.list': stockCountsListOutput,
	'stockCounts.get': stockCountsGetOutput,
	'stockCounts.create': stockCountsCreateOutput,
	'stockCounts.update': stockCountsUpdateOutput,
	'countSheets.get': countSheetsGetOutput,
	'countSheets.create': countSheetsCreateOutput,
	'countSheets.update': countSheetsUpdateOutput,
	'countSheets.delete': countSheetsDeleteOutput,
	'lots.find': lotsFindOutput,
	'lots.get': lotsGetOutput,
	'lots.create': lotsCreateOutput,
	'lots.update': lotsUpdateOutput,
	'locations.list': locationsListOutput,
	'locations.get': locationsGetOutput,
	'locations.create': locationsCreateOutput,
	'locations.update': locationsUpdateOutput,
	'locations.listSublocations': locationsListSublocationsOutput,
	'locations.listProductSublocations': locationsListProductSublocationsOutput,
	'adjustmentReasons.list': adjustmentReasonsListOutput,
	'adjustmentReasons.get': adjustmentReasonsGetOutput,
	'adjustmentReasons.create': adjustmentReasonsCreateOutput,
	'adjustmentReasons.update': adjustmentReasonsUpdateOutput,
	'operationTypes.list': operationTypesListOutput,
	'operationTypes.get': operationTypesGetOutput,
	'operationTypes.create': operationTypesCreateOutput,
	'operationTypes.update': operationTypesUpdateOutput,
	'paymentTerms.list': paymentTermsListOutput,
	'paymentTerms.get': paymentTermsGetOutput,
	'paymentTerms.create': paymentTermsCreateOutput,
	'paymentTerms.update': paymentTermsUpdateOutput,
	'pricingSchemes.list': pricingSchemesListOutput,
	'pricingSchemes.get': pricingSchemesGetOutput,
	'pricingSchemes.create': pricingSchemesCreateOutput,
	'pricingSchemes.update': pricingSchemesUpdateOutput,
	'taxingSchemes.list': taxingSchemesListOutput,
	'taxingSchemes.get': taxingSchemesGetOutput,
	'taxingSchemes.create': taxingSchemesCreateOutput,
	'taxingSchemes.update': taxingSchemesUpdateOutput,
	'stockroomUsers.list': stockroomUsersListOutput,
	'stockroomUsers.get': stockroomUsersGetOutput,
	'stockroomUsers.create': stockroomUsersCreateOutput,
	'stockroomUsers.update': stockroomUsersUpdateOutput,
	'currencies.list': currenciesListOutput,
	'currencies.get': currenciesGetOutput,
	'taxCodes.list': taxCodesListOutput,
	'taxCodes.get': taxCodesGetOutput,
	'teamMembers.list': teamMembersListOutput,
	'customFields.listDefinitions': customFieldsListDefinitionsOutput,
	'customFields.createDefinition': customFieldsCreateDefinitionOutput,
	'customFields.updateDefinition': customFieldsUpdateDefinitionOutput,
	'customFields.listDropdownOptions': customFieldsListDropdownOptionsOutput,
	'customFields.replaceDropdownOptions':
		customFieldsReplaceDropdownOptionsOutput,
	'customFields.getPrintLabels': customFieldsGetPrintLabelsOutput,
	'customFields.updatePrintLabels': customFieldsUpdatePrintLabelsOutput,
	'reports.list': reportsListOutput,
	'reports.generate': reportsGenerateOutput,
	'reports.getResult': reportsGetResultOutput,
	'webhooks.list': webhooksListOutput,
	'webhooks.get': webhooksGetOutput,
	'webhooks.create': webhooksCreateOutput,
	'webhooks.update': webhooksUpdateOutput,
	'webhooks.delete': webhooksDeleteOutput,
};
