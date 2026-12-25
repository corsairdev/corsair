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
const guid = z.guid();
// Deliveries hold names and email addresses of customers, so only https will do.
const address = z
	.url({ protocol: /^https$/ })
	.refine((v) => !v.includes('***'), 'Send the real address');
const inProductPriceModel = z.strictObject({
	ProductID: z.string().nullable().optional(),
	CustomerID: z.string().nullable().optional(),
	CustomerName: z.string().nullable().optional(),
	ProductSKU: z.string().nullable().optional(),
	Price: z.number().nullable().optional(),
});
const inSupplierAddressModel = z.strictObject({
	ID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'If passed in PUT method, entry will be searched by id, found entry will be updated, otherwise created.',
		),
	Line1: z.string().nullable().optional().describe('Address Line 1.'),
	Line2: z.string().nullable().optional().describe('Address Line 2.'),
	City: z.string().nullable().optional().describe('City / Suburb.'),
	State: z.string().nullable().optional().describe('State / Province.'),
	Postcode: z.string().nullable().optional().describe('Zip / PostCode.'),
	Country: z.string().nullable().optional().describe('Country name'),
	Type: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Address Type. Should be one of the following values: Billing, Business or Shipping.',
		),
	DefaultForType: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'Points that Address is used as default for chosen Type. False as default.',
		),
	CustomerID: z.string().nullable().optional(),
});
const inSupplierContactModel = z.strictObject({
	ID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'If passed in PUT method, entry will be searched by id, found entry will be updated, otherwise created.',
		),
	Name: z.string().nullable().optional().describe('Name of Contact.'),
	Phone: z.string().nullable().optional().describe('Phone'),
	MobilePhone: z.string().nullable().optional().describe('Mobile Phone'),
	Fax: z.string().nullable().optional().describe('Fax'),
	Email: z.string().nullable().optional().describe('Email'),
	Website: z.string().nullable().optional().describe('Website'),
	Comment: z.string().nullable().optional().describe('Comment'),
	Default: z
		.boolean()
		.nullable()
		.optional()
		.describe('Points that Contact is used as default. False as default.'),
	IncludeInEmail: z
		.boolean()
		.nullable()
		.optional()
		.describe('Points that Contact is included in Email. false as default.'),
	MarketingConsent: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'Customer’s consent to receive marketing emails and communications. Available values are 1 - Unknown, 2 - Opt in, 3 - Opt out.',
		),
	CustomerID: z.string().nullable().optional(),
	JobTitle: z.json().optional(),
});
const inChildCustomerModel = z.strictObject({
	CustomerID: z.string().nullable().optional().describe('Customer ID'),
	CustomerName: z.string().nullable().optional().describe('Customer name'),
});
const outProductPriceModel = z.looseObject({
	ProductID: z.string().nullish(),
	CustomerID: z.string().nullish(),
	CustomerName: z.string().nullish(),
	ProductSKU: z.string().nullish(),
	ProductName: z.string().nullish(),
	Price: numeric.nullish(),
});
const outSupplierAddressModel = z.looseObject({
	ID: z.string().nullish(),
	Line1: z.string().nullish(),
	Line2: z.string().nullish(),
	City: z.string().nullish(),
	State: z.string().nullish(),
	Postcode: z.string().nullish(),
	Country: z.string().nullish(),
	Type: z.string().nullish(),
	DefaultForType: z.boolean().nullish(),
	CustomerID: z.string().nullish(),
});
const outSupplierContactModel = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
	Phone: z.string().nullish(),
	MobilePhone: z.string().nullish(),
	Fax: z.string().nullish(),
	Email: z.string().nullish(),
	Website: z.string().nullish(),
	Comment: z.string().nullish(),
	Default: z.boolean().nullish(),
	IncludeInEmail: z.boolean().nullish(),
	MarketingConsent: numeric.nullish(),
	CustomerID: z.string().nullish(),
	JobTitle: z.json().nullish(),
});
const outChildCustomerModel = z.looseObject({
	CustomerID: z.string().nullish(),
	CustomerName: z.string().nullish(),
});
const outCustomer = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
	DisplayName: z.string().nullish(),
	Status: z.string().nullish(),
	Currency: z.string().nullish(),
	PaymentTerm: z.string().nullish(),
	AccountReceivable: z.string().nullish(),
	RevenueAccount: z.string().nullish(),
	TaxRule: z.string().nullish(),
	PriceTier: z.string().nullish(),
	Carrier: z.string().nullish(),
	SalesRepresentative: z.string().nullish(),
	Location: z.string().nullish(),
	Discount: numeric.nullish(),
	Comments: z.string().nullish(),
	TaxNumber: numeric.nullish(),
	CreditLimit: numeric.nullish(),
	Tags: z.string().nullish(),
	AttributeSet: z.string().nullish(),
	AdditionalAttribute1: z.string().nullish(),
	AdditionalAttribute2: z.string().nullish(),
	AdditionalAttribute3: z.string().nullish(),
	AdditionalAttribute4: z.string().nullish(),
	AdditionalAttribute5: z.string().nullish(),
	AdditionalAttribute6: z.string().nullish(),
	AdditionalAttribute7: z.string().nullish(),
	AdditionalAttribute8: z.string().nullish(),
	AdditionalAttribute9: z.string().nullish(),
	AdditionalAttribute10: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	IsOnCreditHold: z.boolean().nullish(),
	IsLegalEntity: z.boolean().nullish(),
	CustomerParentID: z.string().nullish(),
	CustomerParentName: z.string().nullish(),
	IsBillParent: z.boolean().nullish(),
	ProductPrices: z.array(outProductPriceModel).nullish(),
	Addresses: z.array(outSupplierAddressModel).nullish(),
	Contacts: z.array(outSupplierContactModel).nullish(),
	ChildCustomers: z.array(outChildCustomerModel).nullish(),
});
const inCustomerDefaultTemplate = z.strictObject({
	CustomerID: z.string().nullable().optional().describe('Customer ID.'),
	TemplateID: z.string().nullable().optional().describe('Template ID.'),
});
const outProductSupplierOptionsIntervalModel = z.looseObject({
	ID: z.string().nullish(),
	DeliveryMethod: z.string().nullish(),
	IntervalDays: numeric.nullish(),
	IntervalStartDate: z.string().nullish(),
	IsMonday: z.boolean().nullish(),
	IsTuesday: z.boolean().nullish(),
	IsWednesday: z.boolean().nullish(),
	IsThursday: z.boolean().nullish(),
	IsFriday: z.boolean().nullish(),
	IsSaturday: z.boolean().nullish(),
	IsSunday: z.boolean().nullish(),
});
const outProductSupplierOptionsModel = z.looseObject({
	ID: z.string().nullish(),
	LocationID: z.string().nullish(),
	LocationName: z.string().nullish(),
	ReorderQuantity: numeric.nullish(),
	Lead: numeric.nullish(),
	Safety: numeric.nullish(),
	MinimumToReorder: numeric.nullish(),
	SupplyIntervals: z.array(outProductSupplierOptionsIntervalModel).nullish(),
});
const outProductSupplierModel = z.looseObject({
	SupplierID: z.string().nullish(),
	SupplierName: z.string().nullish(),
	ProductID: z.string().nullish(),
	ProductSKU: z.string().nullish(),
	ProductSupplierID: z.string().nullish(),
	SupplierInventoryCode: z.string().nullish(),
	SupplierProductName: z.string().nullish(),
	Cost: numeric.nullish(),
	FixedCost: numeric.nullish(),
	Currency: z.string().nullish(),
	DropShip: z.boolean().nullish(),
	IncludeInPricing: z.boolean().nullish(),
	SupplierProductURL: z.string().nullish(),
	LastSupplied: z.string().nullish(),
	ProductSupplierOptions: z.array(outProductSupplierOptionsModel).nullish(),
	URL: z.string().nullish(),
});
const outReorderLevelModel = z.looseObject({
	LocationID: z.string().nullish(),
	LocationName: z.string().nullish(),
	MinimumBeforeReorder: numeric.nullish(),
	ReorderQuantity: numeric.nullish(),
	StockLocator: z.string().nullish(),
	PickZones: z.string().nullish(),
});
const outBillOfMaterialProductModel = z.looseObject({
	ComponentProductID: z.string().nullish(),
	ProductCode: z.string().nullish(),
	Name: z.string().nullish(),
	Quantity: numeric.nullish(),
	WastagePercent: numeric.nullish(),
	WastageQuantity: numeric.nullish(),
	CostPercentage: numeric.nullish(),
});
const outBillOfMaterialServiceModel = z.looseObject({
	ComponentProductID: z.string().nullish(),
	Name: z.string().nullish(),
	Quantity: numeric.nullish(),
	ExpenseAccount: z.string().nullish(),
	PriceTier: numeric.nullish(),
});
const outProductMovementModel = z.looseObject({
	TaskID: z.string().nullish(),
	Type: z.string().nullish(),
	Date: z.string().nullish(),
	Number: z.string().nullish(),
	Status: numeric.nullish(),
	Quantity: numeric.nullish(),
	Amount: numeric.nullish(),
	Location: z.string().nullish(),
	BatchSN: numeric.nullish(),
	ExpiryDate: z.string().nullish(),
	FromTo: z.string().nullish(),
});
const outAttachmentLineModel = z.looseObject({
	ID: z.string().nullish(),
	ContentType: z.string().nullish(),
	IsDefault: z.boolean().nullish(),
	FileName: z.string().nullish(),
	DownloadUrl: z.string().nullish(),
});
const outProduct = z.looseObject({
	ID: z.string().nullish(),
	SKU: z.string().nullish(),
	Name: z.string().nullish(),
	Category: z.string().nullish(),
	Brand: z.string().nullish(),
	Type: z.string().nullish(),
	CostingMethod: z.string().nullish(),
	DropShipMode: z.string().nullish(),
	DefaultLocation: z.string().nullish(),
	Length: numeric.nullish(),
	Width: numeric.nullish(),
	Height: numeric.nullish(),
	Weight: numeric.nullish(),
	CartonLength: numeric.nullish(),
	CartonWidth: numeric.nullish(),
	CartonHeight: numeric.nullish(),
	CartonQuantity: numeric.nullish(),
	CartonInnerQuantity: numeric.nullish(),
	UOM: z.string().nullish(),
	WeightUnits: z.string().nullish(),
	DimensionsUnits: z.string().nullish(),
	Barcode: z.string().nullish(),
	MinimumBeforeReorder: numeric.nullish(),
	ReorderQuantity: numeric.nullish(),
	PriceTier1: numeric.nullish(),
	PriceTier2: numeric.nullish(),
	PriceTier3: numeric.nullish(),
	PriceTier4: numeric.nullish(),
	PriceTier5: numeric.nullish(),
	PriceTier6: numeric.nullish(),
	PriceTier7: numeric.nullish(),
	PriceTier8: numeric.nullish(),
	PriceTier9: numeric.nullish(),
	PriceTier10: numeric.nullish(),
	PriceTiers: z.record(z.string(), numeric).nullish(),
	AverageCost: numeric.nullish(),
	ShortDescription: z.string().nullish(),
	Description: z.string().nullish(),
	InternalNote: z.string().nullish(),
	AdditionalAttribute1: z.string().nullish(),
	AdditionalAttribute2: z.string().nullish(),
	AdditionalAttribute3: z.string().nullish(),
	AdditionalAttribute4: z.string().nullish(),
	AdditionalAttribute5: z.string().nullish(),
	AdditionalAttribute6: z.string().nullish(),
	AdditionalAttribute7: z.string().nullish(),
	AdditionalAttribute8: z.string().nullish(),
	AdditionalAttribute9: z.string().nullish(),
	AdditionalAttribute10: z.string().nullish(),
	AttributeSet: z.string().nullish(),
	DiscountRule: z.string().nullish(),
	Tags: z.string().nullish(),
	Status: z.string().nullish(),
	StockLocator: z.string().nullish(),
	COGSAccount: z.string().nullish(),
	RevenueAccount: z.string().nullish(),
	ExpenseAccount: z.string().nullish(),
	InventoryAccount: z.string().nullish(),
	PurchaseTaxRule: z.string().nullish(),
	SaleTaxRule: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Sellable: z.boolean().nullish(),
	PickZones: z.string().nullish(),
	BillOfMaterial: z.boolean().nullish(),
	AutoAssembly: z.boolean().nullish(),
	AutoDisassembly: z.boolean().nullish(),
	QuantityToProduce: numeric.nullish(),
	AssemblyInstructionURL: z.string().nullish(),
	AssemblyCostEstimationMethod: z.string().nullish(),
	BOMType: z.string().nullish(),
	HSCode: z.string().nullish(),
	CountryOfOrigin: z.string().nullish(),
	CountryOfOriginCode: z.string().nullish(),
	Suppliers: z.array(outProductSupplierModel).nullish(),
	ReorderLevels: z.array(outReorderLevelModel).nullish(),
	BillOfMaterialsProducts: z.array(outBillOfMaterialProductModel).nullish(),
	BillOfMaterialsServices: z.array(outBillOfMaterialServiceModel).nullish(),
	Movements: z.array(outProductMovementModel).nullish(),
	Attachments: z.array(outAttachmentLineModel).nullish(),
	CustomPrices: z.array(outProductPriceModel).nullish(),
});
const inProductSupplierOptionsIntervalModel = z.strictObject({
	ID: z
		.string()
		.nullable()
		.optional()
		.describe('ID of product supplier option Interval settings set.'),
	DeliveryMethod: z
		.string()
		.nullable()
		.optional()
		.describe("Delivery method: can be 'Fixed' and 'Interval'"),
	IntervalDays: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Interval Days, required when DeliveryMethod = Interval'),
	IntervalStartDate: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Start of an interval schedule. The API returns a timestamp at midnight, for example 2022-01-19T00:00:00. Required when DeliveryMethod is Interval. Null when DeliveryMethod is Fixed.',
		),
	IsMonday: z
		.boolean()
		.nullable()
		.optional()
		.describe('Required when DeliveryMethod = Fixed.'),
	IsTuesday: z
		.boolean()
		.nullable()
		.optional()
		.describe('Required when DeliveryMethod = Fixed.'),
	IsWednesday: z
		.boolean()
		.nullable()
		.optional()
		.describe('Required when DeliveryMethod = Fixed.'),
	IsThursday: z
		.boolean()
		.nullable()
		.optional()
		.describe('Required when DeliveryMethod = Fixed.'),
	IsFriday: z
		.boolean()
		.nullable()
		.optional()
		.describe('Required when DeliveryMethod = Fixed.'),
	IsSaturday: z
		.boolean()
		.nullable()
		.optional()
		.describe('Required when DeliveryMethod = Fixed.'),
	IsSunday: z
		.boolean()
		.nullable()
		.optional()
		.describe('Required when DeliveryMethod = Fixed.'),
});
const inProductSupplierOptionsModel = z.strictObject({
	ID: z
		.string()
		.nullable()
		.optional()
		.describe('ID of product supplier option set.'),
	LocationID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'ID of location. Required if LocationName is empty. Null for the default option, which applies to every location.',
		),
	LocationName: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Name of Location. Required if LocationID is empty. Null for the default option, which applies to every location.',
		),
	ReorderQuantity: z
		.number()
		.nullable()
		.optional()
		.describe('Reorder Quantity'),
	Lead: z.number().int().nullable().optional().describe('Lead'),
	Safety: z.number().int().nullable().optional().describe('Safety.'),
	MinimumToReorder: z.number().nullable().optional(),
	SupplyIntervals: z.array(inProductSupplierOptionsIntervalModel).optional(),
});
const inProductSupplierModel = z.strictObject({
	SupplierID: z
		.string()
		.nullable()
		.optional()
		.describe('ID of supplier. Required if SupplierName is empty'),
	SupplierName: z
		.string()
		.nullable()
		.optional()
		.describe('Name of supplier. Required if SupplierID is empty'),
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'ID of product. Required when not nested within the Product and ProductSKU is empty',
		),
	ProductSKU: z
		.string()
		.nullable()
		.optional()
		.describe(
			'SKU of product. Required when not nested within the Product and ProductID is empty',
		),
	ProductSupplierID: z
		.string()
		.nullable()
		.optional()
		.describe('ID of ProductSupplier record.'),
	SupplierInventoryCode: z
		.string()
		.nullable()
		.optional()
		.describe('Supplier Product SKU'),
	SupplierProductName: z
		.string()
		.nullable()
		.optional()
		.describe('Supplier Product Name'),
	Cost: z.number().nullable().optional().describe('Latest purchase cost'),
	FixedCost: z.number().nullable().optional().describe('Fixed Cost'),
	DropShip: z.boolean().nullable().optional(),
	IncludeInPricing: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'true if this supplier is included in the highest supplier cost calculations (HL / HF markup price UsePriceType); false to exclude it. Defaults to true when omitted on POST.',
		),
	SupplierProductURL: z
		.string()
		.nullable()
		.optional()
		.describe('Link to supplier product specification.'),
	LastSupplied: z
		.string()
		.nullable()
		.optional()
		.describe('The latest supplied date of a product.'),
	ProductSupplierOptions: z.array(inProductSupplierOptionsModel).optional(),
	URL: z.string().nullable().optional(),
});
const inReorderLevelModel = z.strictObject({
	LocationID: z
		.string()
		.nullable()
		.optional()
		.describe('ID of location. Required if LocationName is empty'),
	LocationName: z
		.string()
		.nullable()
		.optional()
		.describe('Name of Location. Required if LocationID is empty'),
	MinimumBeforeReorder: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Minimum available product quantity for this product to appear on Reorder report/forms. Defaults to 0',
		),
	ReorderQuantity: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Default quantity to put into purchase order when reordering this product. Not applicable to reorder backordered form. Defaults to 0',
		),
	StockLocator: z
		.string()
		.nullable()
		.optional()
		.describe('Location of this product in your warehouse'),
	PickZones: z
		.string()
		.nullable()
		.optional()
		.describe('Comma delimited list of pick zones'),
});
const inBillOfMaterialProductModel = z.strictObject({
	ComponentProductID: z
		.string()
		.nullable()
		.optional()
		.describe('ID of product. Required if ProductCode is empty'),
	ProductCode: z
		.string()
		.nullable()
		.optional()
		.describe('SKU of product. Required if ComponentProductID is empty'),
	Quantity: z.number().nullable().optional().describe('Quantity'),
	WastagePercent: z
		.number()
		.nullable()
		.optional()
		.describe('WastagePercent and WastageQuantity are mutually exclusive.'),
	WastageQuantity: z
		.number()
		.nullable()
		.optional()
		.describe('WastagePercent and WastageQuantity are mutually exclusive.'),
	CostPercentage: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Prorated cost distribution of a product that has been disassembled to current component. If left as zero equal distribution will be used between components.',
		),
});
const inBillOfMaterialServiceModel = z.strictObject({
	ComponentProductID: z
		.string()
		.nullable()
		.optional()
		.describe('ID of service product. Required if Name is empty'),
	Name: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Name of service product. Required if ComponentProductID is empty',
		),
	Quantity: z.number().nullable().optional().describe('Quantity'),
	ExpenseAccount: z.string().nullable().optional().describe('Expense Account'),
	PriceTier: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Price Tier Number'),
});
const inProductMovementModel = z.strictObject({
	TaskID: z.string().nullable().optional().describe('Movement task ID'),
	Type: z
		.string()
		.nullable()
		.optional()
		.describe('Movement type. Possible values are Values'),
	Date: z.string().nullable().optional().describe('Movement date'),
	Number: z.string().nullable().optional().describe('Task Number'),
	Status: z.number().int().nullable().optional().describe('Task Status'),
	Quantity: z
		.number()
		.nullable()
		.optional()
		.describe('Quantity of goods reallocated'),
	Amount: z
		.number()
		.nullable()
		.optional()
		.describe('Cost of the reallocated goods'),
	Location: z.string().nullable().optional().describe('Location name'),
	BatchSN: z.number().nullable().optional().describe('Batch #'),
	ExpiryDate: z.string().nullable().optional().describe('Expiry Date'),
	FromTo: z.string().nullable().optional().describe('Supplier/CustomerName'),
});
const inAttachmentLineModel = z.strictObject({
	ID: z.string().nullable().optional().describe('Attached file ID'),
	ContentType: z
		.string()
		.nullable()
		.optional()
		.describe('Attached file content type'),
	IsDefault: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'Is this attachment will be used as default product image. Is visible only for product Attachment Endpoint.',
		),
	FileName: z.string().nullable().optional().describe('Attached file name'),
	DownloadUrl: z
		.string()
		.nullable()
		.optional()
		.describe('Url to download attached File'),
});
const inProductSupplierOptionsIntervalRequestModel = z.strictObject({
	ID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'ID of product supplier option Interval settings set. Omit it when creating an interval.',
		),
	DeliveryMethod: z
		.string()
		.nullable()
		.optional()
		.describe("Delivery method: can be 'Fixed' and 'Interval'"),
	IntervalDays: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Interval Days, required when DeliveryMethod = Interval'),
	IntervalStartDate: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Start of an interval schedule. The API returns a timestamp at midnight, for example 2022-01-19T00:00:00. Required when DeliveryMethod is Interval. Null when DeliveryMethod is Fixed.',
		),
	IsMonday: z
		.boolean()
		.nullable()
		.optional()
		.describe('Required when DeliveryMethod = Fixed.'),
	IsTuesday: z
		.boolean()
		.nullable()
		.optional()
		.describe('Required when DeliveryMethod = Fixed.'),
	IsWednesday: z
		.boolean()
		.nullable()
		.optional()
		.describe('Required when DeliveryMethod = Fixed.'),
	IsThursday: z
		.boolean()
		.nullable()
		.optional()
		.describe('Required when DeliveryMethod = Fixed.'),
	IsFriday: z
		.boolean()
		.nullable()
		.optional()
		.describe('Required when DeliveryMethod = Fixed.'),
	IsSaturday: z
		.boolean()
		.nullable()
		.optional()
		.describe('Required when DeliveryMethod = Fixed.'),
	IsSunday: z
		.boolean()
		.nullable()
		.optional()
		.describe('Required when DeliveryMethod = Fixed.'),
});
const inProductSupplierOptionsRequestModel = z.strictObject({
	ID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'ID of product supplier option set. Omit it when creating an option.',
		),
	LocationID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'ID of location. Required if LocationName is empty. Null for the default option, which applies to every location.',
		),
	LocationName: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Name of Location. Required if LocationID is empty. Null for the default option, which applies to every location.',
		),
	ReorderQuantity: z
		.number()
		.nullable()
		.optional()
		.describe('Reorder Quantity'),
	Lead: z.number().int().nullable().optional().describe('Lead'),
	Safety: z.number().int().nullable().optional().describe('Safety.'),
	MinimumToReorder: z.number().nullable().optional(),
	SupplyIntervals: z
		.array(inProductSupplierOptionsIntervalRequestModel)
		.optional(),
});
const inProductSupplierRequestModel = z.strictObject({
	SupplierID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'ID of supplier. Required if SupplierName is empty. Null when SupplierName is sent.',
		),
	SupplierName: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Name of supplier. Required if SupplierID is empty. Null when SupplierID is sent.',
		),
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'ID of product. Required when ProductSKU is empty. Null when ProductSKU is sent.',
		),
	ProductSKU: z
		.string()
		.nullable()
		.optional()
		.describe(
			'SKU of product. Required when ProductID is empty. Null when ProductID is sent.',
		),
	ProductSupplierID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'ID of ProductSupplier record. Omit it when creating a supplier record.',
		),
	SupplierInventoryCode: z
		.string()
		.nullable()
		.optional()
		.describe('Supplier Product SKU'),
	SupplierProductName: z
		.string()
		.nullable()
		.optional()
		.describe('Supplier Product Name'),
	Cost: z.number().nullable().optional().describe('Latest purchase cost'),
	FixedCost: z.number().nullable().optional().describe('Fixed Cost'),
	DropShip: z.boolean().nullable().optional(),
	IncludeInPricing: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'true if this supplier is included in the highest supplier cost calculations (HL / HF markup price UsePriceType); false to exclude it. Defaults to true when omitted on POST.',
		),
	SupplierProductURL: z
		.string()
		.nullable()
		.optional()
		.describe('Link to supplier product specification.'),
	LastSupplied: z
		.string()
		.nullable()
		.optional()
		.describe('The latest supplied date of a product.'),
	ProductSupplierOptions: z
		.array(inProductSupplierOptionsRequestModel)
		.optional(),
	PurchaseCost: z.number().nullable().optional(),
});
const inProductFamilyProductLineModel = z.strictObject({
	ID: z.string().nullable().optional().describe('Unique Product ID'),
	SKU: z
		.string()
		.nullable()
		.optional()
		.describe('Must be unique across all products. Ignored in POST and PUT'),
	Name: z
		.string()
		.nullable()
		.optional()
		.describe('Product variation name. Ignored in POST and PUT'),
	Option1: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The value that corresponds to the Option 1. Should be included in Option1Values.',
		),
	Option2: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The value that corresponds to the Option 2. Should be included in Option2Values. Should be empty if Option 2 wasn’t set.',
		),
	Option3: z
		.string()
		.nullable()
		.optional()
		.describe(
			'The value that corresponds to the Option 2. Should be included in Option3Values. Should be empty if Option 3 wasn’t set.',
		),
});
const inProductDealCustomerModel = z.strictObject({
	ID: z.string().nullable().optional(),
	CustomerName: z.string().nullable().optional(),
	CustomerID: z.string().nullable().optional(),
});
const inProductDealTagModel = z.strictObject({
	ID: z.string().nullable().optional(),
	TagName: z.string().nullable().optional(),
});
const inDiscountLineModel = z.strictObject({
	ID: z.string().nullable().optional(),
	MinValue: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Applicable only when Product Discount Rule Type = QuantityBase and only for the first item in the list. Subsequent items MinValue is being calculated as previous item MaxValue + 0.0001.',
		),
	MaxValue: z
		.number()
		.nullable()
		.optional()
		.describe('Applicable only when Product Discount Rule Type = QuantityBase'),
	DiscountType: z
		.string()
		.nullable()
		.optional()
		.describe(
			'DiscountAmount, DiscountPercent, MarkupAmount, MarkupPercent, PriceOverride, FlatAmount, FreeShipping',
		),
	Amount: z.number().nullable().optional(),
	OrderExceeds: z
		.number()
		.nullable()
		.optional()
		.describe('Required when DiscountType = FreeShipping'),
});
const inProductDiscountRuleModel = z.strictObject({
	ID: z.string().nullable().optional(),
	Name: z.string().nullable().optional().describe('Deal Name'),
	IsActive: z.boolean().nullable().optional(),
	Type: z
		.string()
		.nullable()
		.optional()
		.describe('Simple, QuantityBased, FreeShipping'),
	DiscountLines: z.array(inDiscountLineModel).optional(),
});
const inTaxComponentModel = z.strictObject({
	Percent: z
		.union([z.number(), z.string()])
		.nullable()
		.optional()
		.describe('Cost. Required if product type is Service. Default value = 0.'),
	AccountCode: z
		.string()
		.nullable()
		.optional()
		.describe(
			'ChartOfAccount Code with Class == LIABILITY && Status == ACTIVE',
		),
	ComponentOrder: z
		.union([z.number().int(), z.string()])
		.nullable()
		.optional()
		.describe('The order of sequence taxes components.'),
	Compound: z.string().nullable().optional(),
	ID: z.string().nullable().optional(),
});
const inShipZoneAppliesToModel = z.strictObject({
	ID: z.string().nullable().optional(),
	Country2: z.string().nullable().optional().describe('US, SO, NG etc.'),
	StateID: z.number().int().nullable().optional(),
	StateName: z.string().nullable().optional().describe('AL, LA, CA etc.'),
	PostCodeFrom: z.string().nullable().optional(),
	PostCodeTo: z.string().nullable().optional(),
	PostCodesList: z.string().nullable().optional(),
	ShippingRate: z.number().nullable().optional(),
});
const inAddressModel = z.strictObject({
	ID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Address ID, optional, applicable for sales only, POST/PUT methods. If specified then existing address is taken by ID.',
		),
	DisplayAddressLine1: z
		.string()
		.nullable()
		.optional()
		.describe('Address Line 1 as displayed on Sale form. = Line1 + Line2'),
	DisplayAddressLine2: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Address Line 2 as displayed on Sale form. = City + State/Region + Zip/Postcode + Country',
		),
	Line1: z.string().nullable().optional().describe('Address Line 1'),
	Line2: z.string().nullable().optional().describe('Address Line 2'),
	City: z.string().nullable().optional().describe('City'),
	State: z.string().nullable().optional().describe('State'),
	Postcode: z.string().nullable().optional().describe('Post code'),
	Country: z.string().nullable().optional().describe('Country'),
});
const inSaleShippingAddressModel = z.strictObject({
	ID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Address ID, optional. If specified then existing address is taken by ID. Ignored if ShipToOther = true',
		),
	DisplayAddressLine1: z
		.string()
		.nullable()
		.optional()
		.describe('Address Line 1 as displayed on Sale form. = Line1 + Line2'),
	DisplayAddressLine2: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Address Line 2 as displayed on Sale form. = City + State/Region + Zip/Postcode + Country',
		),
	Line1: z.string().nullable().optional().describe('Address Line 1'),
	Line2: z.string().nullable().optional().describe('Address Line 2'),
	City: z.string().nullable().optional().describe('City'),
	State: z.string().nullable().optional().describe('State'),
	Postcode: z.string().nullable().optional().describe('Post code'),
	Country: z.string().nullable().optional().describe('Country'),
	Company: z.string().nullable().optional().describe('Company Name'),
	Contact: z.string().nullable().optional().describe('Contact'),
	ShipToOther: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			"If false and Customer's address matching Line 1 not found, than new customer shipping address will be created.",
		),
});
const inAdditionalAttributeModel = z.strictObject({
	AdditionalAttribute1: z
		.string()
		.nullable()
		.optional()
		.describe('Additional Attribute 1 value'),
	AdditionalAttribute2: z
		.string()
		.nullable()
		.optional()
		.describe('Additional Attribute 2 value'),
	AdditionalAttribute3: z
		.string()
		.nullable()
		.optional()
		.describe('Additional Attribute 3 value'),
	AdditionalAttribute4: z
		.string()
		.nullable()
		.optional()
		.describe('Additional Attribute 4 value'),
	AdditionalAttribute5: z
		.string()
		.nullable()
		.optional()
		.describe('Additional Attribute 5 value'),
	AdditionalAttribute6: z
		.string()
		.nullable()
		.optional()
		.describe('Additional Attribute 6 value'),
	AdditionalAttribute7: z
		.string()
		.nullable()
		.optional()
		.describe('Additional Attribute 7 value'),
	AdditionalAttribute8: z
		.string()
		.nullable()
		.optional()
		.describe('Additional Attribute 8 value'),
	AdditionalAttribute9: z
		.string()
		.nullable()
		.optional()
		.describe('Additional Attribute 9 value'),
	AdditionalAttribute10: z
		.string()
		.nullable()
		.optional()
		.describe('Additional Attribute 10 value'),
});
const inSaleQuoteLineModel = z.strictObject({
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Product identifier referenced by this Line. Required If CombineAdditionalCharges param exist for this endpoint and it have values = false',
		),
	SKU: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Product SKU referenced by this Line. Required If CombineAdditionalCharges param exist for this endpoint and it have values = false',
		),
	Name: z
		.string()
		.nullable()
		.optional()
		.describe('Product Name referenced by this Line'),
	Quantity: z
		.number()
		.nullable()
		.optional()
		.describe('Product or service quantity. Minimal value is 1.'),
	Price: z
		.number()
		.nullable()
		.optional()
		.describe('Price per unit in Customer currency'),
	Discount: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Discount. Value between 0 and 100. For free items discount is 100. Default value is 0',
		),
	Tax: z.number().nullable().optional().describe('Tax'),
	AverageCost: z
		.number()
		.nullable()
		.optional()
		.describe('Average product cost'),
	TaxRule: z.string().nullable().optional().describe('Line Tax Rule name.'),
	Comment: z.string().nullable().optional().describe('Comment for this line'),
	Total: z.number().nullable().optional().describe('Line Total.For validation'),
	ProductLength: z.number().optional(),
	ProductWidth: z.number().optional(),
	ProductHeight: z.number().optional(),
	ProductWeight: z.number().optional(),
	WeightUnits: z.string().optional(),
	DimensionsUnits: z.string().optional(),
	ProductCustomField1: z.json().optional(),
	ProductCustomField2: z.json().optional(),
	ProductCustomField3: z.json().optional(),
	ProductCustomField4: z.json().optional(),
	ProductCustomField5: z.json().optional(),
	ProductCustomField6: z.json().optional(),
	ProductCustomField7: z.json().optional(),
	ProductCustomField8: z.json().optional(),
	ProductCustomField9: z.json().optional(),
	ProductCustomField10: z.json().optional(),
});
const inSaleAdditionalChargeModel = z.strictObject({
	Description: z
		.string()
		.nullable()
		.optional()
		.describe('Name of Service Product referenced by this Line'),
	Price: z
		.number()
		.nullable()
		.optional()
		.describe('Price per unit in Customer currency'),
	Quantity: z
		.number()
		.nullable()
		.optional()
		.describe('Product or service quantity. Minimal value is 1.'),
	Discount: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Discount. Value between 0 and 100. For free items discount is 100. Default value is 0',
		),
	Tax: z.number().nullable().optional().describe('Tax'),
	Total: z
		.number()
		.nullable()
		.optional()
		.describe('Line Total. For validation'),
	TaxRule: z.string().nullable().optional().describe('Line Tax Rule name.'),
	Comment: z.string().nullable().optional().describe('Comment'),
});
const inSaleOrderLineModel = z.strictObject({
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Product identifier referenced by this Line. Required If CombineAdditionalCharges param exist for this endpoint and it have values = false',
		),
	SKU: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Product SKU referenced by this Line. Required If CombineAdditionalCharges param exist for this endpoint and it have values = false',
		),
	Name: z
		.string()
		.nullable()
		.optional()
		.describe('Product Name referenced by this Line'),
	Quantity: z
		.number()
		.nullable()
		.optional()
		.describe('Product or service quantity. Minimal value is 1.'),
	Price: z
		.number()
		.nullable()
		.optional()
		.describe('Price per unit in Customer currency'),
	Discount: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Discount. Value between 0 and 100. For free items discount is 100. Default value is 0',
		),
	Tax: z.number().nullable().optional().describe('Tax'),
	AverageCost: z
		.number()
		.nullable()
		.optional()
		.describe('Average product cost'),
	TaxRule: z.string().nullable().optional().describe('Line Tax Rule name.'),
	Comment: z.string().nullable().optional().describe('Comment for this line'),
	DropShip: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'Required if product is not a service with “Optional Drop Ship” mode. Otherwise it ignored.',
		),
	BackorderQuantity: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Quantity of the ordered product on backorder. Read Only for POST',
		),
	Total: z.number().nullable().optional().describe('Line Total.For validation'),
	Backorder: z.boolean().optional(),
	ProductLength: z.number().optional(),
	ProductWidth: z.number().optional(),
	ProductHeight: z.number().optional(),
	ProductWeight: z.number().optional(),
	WeightUnits: z.string().optional(),
	DimensionsUnits: z.string().optional(),
	ProductCustomField1: z.json().optional(),
	ProductCustomField2: z.json().optional(),
	ProductCustomField3: z.json().optional(),
	ProductCustomField4: z.json().optional(),
	ProductCustomField5: z.json().optional(),
	ProductCustomField6: z.json().optional(),
	ProductCustomField7: z.json().optional(),
	ProductCustomField8: z.json().optional(),
	ProductCustomField9: z.json().optional(),
	ProductCustomField10: z.json().optional(),
});
const inSaleInvoiceLineModel = z.strictObject({
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Product identifier referenced by this Line. Required If CombineAdditionalCharges param exist for this endpoint and it have values = false',
		),
	SKU: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Product SKU referenced by this Line. Required If CombineAdditionalCharges param exist for this endpoint and it have values = false',
		),
	Name: z
		.string()
		.nullable()
		.optional()
		.describe('Product Name referenced by this Line'),
	Quantity: z
		.number()
		.nullable()
		.optional()
		.describe('Product or service quantity. Minimal value is 1.'),
	Price: z
		.number()
		.nullable()
		.optional()
		.describe('Price per unit in Customer currency'),
	Discount: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Discount. Value between 0 and 100. For free items discount is 100. Default value is 0',
		),
	Tax: z.number().nullable().optional().describe('Tax'),
	Total: z
		.number()
		.nullable()
		.optional()
		.describe('Line Total. For validation'),
	AverageCost: z
		.number()
		.nullable()
		.optional()
		.describe('Average product cost'),
	TaxRule: z.string().nullable().optional().describe('Line Tax Rule name.'),
	Account: z.string().nullable().optional().describe('Revenue account'),
	Comment: z.string().nullable().optional().describe('Comment for this line'),
	ProductLength: z.number().optional(),
	ProductWidth: z.number().optional(),
	ProductHeight: z.number().optional(),
	ProductWeight: z.number().optional(),
	WeightUnits: z.string().optional(),
	DimensionsUnits: z.string().optional(),
	ProductCustomField1: z.json().optional(),
	ProductCustomField2: z.json().optional(),
	ProductCustomField3: z.json().optional(),
	ProductCustomField4: z.json().optional(),
	ProductCustomField5: z.json().optional(),
	ProductCustomField6: z.json().optional(),
	ProductCustomField7: z.json().optional(),
	ProductCustomField8: z.json().optional(),
	ProductCustomField9: z.json().optional(),
	ProductCustomField10: z.json().optional(),
});
const inSaleInvoiceAdditionalChargeModel = z.strictObject({
	Description: z
		.string()
		.nullable()
		.optional()
		.describe('Name of Service Product referenced by this Line'),
	Quantity: z
		.number()
		.nullable()
		.optional()
		.describe('Product or service quantity. Minimal value is 1.'),
	Price: z
		.number()
		.nullable()
		.optional()
		.describe('Price per unit in Customer currency'),
	Discount: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Discount. Value between 0 and 100. For free items discount is 100. Default value is 0',
		),
	Tax: z.number().nullable().optional().describe('Tax'),
	Total: z.number().nullable().optional().describe('Line Total.For validation'),
	TaxRule: z.string().nullable().optional().describe('Line Tax Rule name.'),
	Account: z.string().nullable().optional().describe('Revenue account'),
	Comment: z.string().nullable().optional().describe('Comment'),
});
const inSaleFulfilmentPickPackLineModel = z.strictObject({
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe('Product identifier referenced by this Line.'),
	SKU: z
		.string()
		.nullable()
		.optional()
		.describe('Product SKU referenced by this Line.'),
	Name: z
		.string()
		.nullable()
		.optional()
		.describe('Product Name referenced by this Line'),
	Location: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Location from which pick product. Required if LocationID is empty',
		),
	LocationID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'LocationID from which pick product. Required if Location is empty',
		),
	Quantity: z
		.number()
		.nullable()
		.optional()
		.describe('Product quantity. Minimal value is 1.'),
	BatchSN: z.string().nullable().optional().describe('Batch Serial Number'),
	ExpiryDate: z.string().nullable().optional().describe('Expiry Date'),
	Box: z
		.string()
		.nullable()
		.optional()
		.describe('Pack box name. This field available only for packing.'),
	NonInventory: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			"Indication that this line relates to non-inventory product and won't involve any stock movement.",
		),
	WarrantyRegistrationNumber: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Warranty registration number. This field available only for packing.',
		),
	RestockLocation: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Used only for CreditNote. Location name of return of the product.',
		),
	RestockLocationID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Used only for CreditNote. Location ID of return of the product.',
		),
	RestockDate: z
		.string()
		.nullable()
		.optional()
		.describe('Used only for CreditNote. Date of return of the product.'),
	ProductLength: z.number().optional(),
	ProductWidth: z.number().optional(),
	ProductHeight: z.number().optional(),
	ProductWeight: z.number().optional(),
	WeightUnits: z.string().optional(),
	DimensionsUnits: z.string().optional(),
	ProductCustomField1: z.json().optional(),
	ProductCustomField2: z.json().optional(),
	ProductCustomField3: z.json().optional(),
	ProductCustomField4: z.json().optional(),
	ProductCustomField5: z.json().optional(),
	ProductCustomField6: z.json().optional(),
	ProductCustomField7: z.json().optional(),
	ProductCustomField8: z.json().optional(),
	ProductCustomField9: z.json().optional(),
	ProductCustomField10: z.json().optional(),
});
const inSaleFulfilmentPickPackModel = z.strictObject({
	Status: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Pick/Pack status. Possible Values are NOT AVAILABLE, DRAFT, AUTHORISED, VOIDED',
		),
	Lines: z.array(inSaleFulfilmentPickPackLineModel).optional(),
});
const inSaleFulfilmentShipLineModel = z.strictObject({
	ID: z
		.string()
		.nullable()
		.optional()
		.describe('Shipment identifier. Not Required for POST/PUT'),
	ShipmentDate: z.string().nullable().optional().describe('Shipment Date'),
	Carrier: z
		.string()
		.nullable()
		.optional()
		.describe('Carrier referenced by this Line.'),
	TrackingNumber: z
		.string()
		.nullable()
		.optional()
		.describe('Shipment tracking number.'),
	IsShipped: z.boolean().nullable().optional().describe('Is package shipped.'),
	Box: z
		.string()
		.nullable()
		.optional()
		.describe('The box the line is in. Use commas for several.'),
});
const inSaleFulfilmentShipModel = z.strictObject({
	Status: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Ship status. Possible Values are NOT AVAILABLE, DRAFT, PARTIALLY AUTHORISED, AUTHORISED, VOIDED',
		),
	RequireBy: z.string().nullable().optional().describe('Require By Date'),
	ShippingAddress: inSaleShippingAddressModel
		.optional()
		.describe('Shipping Address'),
	ShippingNotes: z.string().nullable().optional().describe('Shipping Notes'),
	Lines: z.array(inSaleFulfilmentShipLineModel).optional(),
});
const inSaleFulfilmentModel = z.strictObject({
	TaskID: z
		.string()
		.nullable()
		.optional()
		.describe('Identifier of sale fulfilment task'),
	FulfillmentNumber: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('Fulfillment Number (auto-generated)'),
	LinkedInvoiceNumber: z
		.string()
		.nullable()
		.optional()
		.describe('Invoice number linked to this fulfilment'),
	FulFilmentStatus: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Fulfilment status. Possible Values are NOT AVAILABLE, NOT FULFILLED, FULFILLED, PARTIALLY FULFILLED, VOIDED',
		),
	Pick: inSaleFulfilmentPickPackModel.optional(),
	Pack: inSaleFulfilmentPickPackModel.optional(),
	Ship: inSaleFulfilmentShipModel.optional(),
});
const inSaleManualJournalLineModel = z.strictObject({
	Reference: z
		.string()
		.nullable()
		.optional()
		.describe('Reference Service Product'),
	Amount: z
		.number()
		.nullable()
		.optional()
		.describe('Amount in base currency for manual journal'),
	Date: z
		.string()
		.nullable()
		.optional()
		.describe('Effective date of manual journal'),
	Debit: z.string().nullable().optional().describe('Debit Account'),
	Credit: z.string().nullable().optional().describe('Credit Account'),
});
const inPurchaseShippingAddressModel = z.strictObject({
	DisplayAddressLine1: z
		.string()
		.nullable()
		.optional()
		.describe('Address Line 1 as displayed on Sale form. = Line1 + Line2'),
	DisplayAddressLine2: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Address Line 2 as displayed on Sale form. = City + State/Region + Zip/Postcode + Country',
		),
	Line1: z.string().nullable().optional().describe('Address Line 1'),
	Line2: z.string().nullable().optional().describe('Address Line 2'),
	City: z.string().nullable().optional().describe('City'),
	State: z.string().nullable().optional().describe('State'),
	Postcode: z.string().nullable().optional().describe('Post code'),
	Country: z.string().nullable().optional().describe('Country'),
	ShipToOther: z
		.boolean()
		.nullable()
		.optional()
		.describe('Ship to different company'),
	Company: z
		.string()
		.nullable()
		.optional()
		.describe('Company name when ShipToOther is set to True'),
});
const inPurchaseOrderLineModel = z.strictObject({
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Product identifier referenced by this Line. Required If CombineAdditionalCharges param exist for this endpoint and it have values = false',
		),
	SKU: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Product SKU referenced by this Line. Required If CombineAdditionalCharges param exist for this endpoint and it have values = false',
		),
	Name: z
		.string()
		.nullable()
		.optional()
		.describe('Product Name referenced by this Line'),
	Quantity: z
		.number()
		.nullable()
		.optional()
		.describe('Product or service quantity. Minimal value is 1.'),
	Price: z
		.number()
		.nullable()
		.optional()
		.describe('Price per unit in Customer currency'),
	Discount: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Discount. Value between 0 and 100. For free items discount is 100. Default value is 0',
		),
	Tax: z.number().nullable().optional().describe('Tax'),
	TaxRule: z.string().nullable().optional().describe('Line Tax Rule name.'),
	SupplierSKU: z
		.string()
		.nullable()
		.optional()
		.describe('Supplier SKU referenced by this line.'),
	Comment: z.string().nullable().optional().describe('Comment for this line'),
	Total: z
		.number()
		.nullable()
		.optional()
		.describe('Line Total. For validation'),
	ProductLength: z.number().optional(),
	ProductWidth: z.number().optional(),
	ProductHeight: z.number().optional(),
	ProductWeight: z.number().optional(),
	WeightUnits: z.string().optional(),
	DimensionsUnits: z.string().optional(),
	ProductCustomField1: z.json().optional(),
	ProductCustomField2: z.json().optional(),
	ProductCustomField3: z.json().optional(),
	ProductCustomField4: z.json().optional(),
	ProductCustomField5: z.json().optional(),
	ProductCustomField6: z.json().optional(),
	ProductCustomField7: z.json().optional(),
	ProductCustomField8: z.json().optional(),
	ProductCustomField9: z.json().optional(),
	ProductCustomField10: z.json().optional(),
});
const inPurchaseAdditionalChargeModel = z.strictObject({
	Description: z
		.string()
		.nullable()
		.optional()
		.describe('Name of Service Product referenced by this Line'),
	Reference: z.string().nullable().optional().describe('Comment for this Line'),
	Price: z
		.number()
		.nullable()
		.optional()
		.describe('Price per unit in Customer currency'),
	Quantity: z
		.number()
		.nullable()
		.optional()
		.describe('Product or service quantity. Minimal value is 1.'),
	Discount: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Discount. Value between 0 and 100. For free items discount is 100. Default value is 0',
		),
	Tax: z.number().nullable().optional().describe('Tax'),
	Total: z
		.number()
		.nullable()
		.optional()
		.describe('Line Total. For validation'),
	TaxRule: z.string().nullable().optional().describe('Line Tax Rule name.'),
});
const inPurchaseStockLineModel = z.strictObject({
	Date: z
		.string()
		.nullable()
		.optional()
		.describe('Date when items were received'),
	Quantity: z
		.number()
		.nullable()
		.optional()
		.describe('Product or service quantity. Minimal value is 1.'),
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe('Product identifier referenced by this Line.'),
	SKU: z
		.string()
		.nullable()
		.optional()
		.describe('Product SKU referenced by this Line'),
	Location: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Location where the product would be stock to/from. Required if LocationID is empty.',
		),
	LocationID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'LocationID where the product would be stock to/from. Required if Location is empty.',
		),
	BatchSN: z.string().nullable().optional().describe('Batch Serial Number'),
	SupplierSKU: z
		.string()
		.nullable()
		.optional()
		.describe('Supplier SKU referenced by this line.'),
	ExpiryDate: z
		.string()
		.nullable()
		.optional()
		.describe('Date when selected Batch expires'),
	CardID: z.string().nullable().optional().describe('Stock Batch ID'),
	ProductLength: z.number().optional(),
	ProductWidth: z.number().optional(),
	ProductHeight: z.number().optional(),
	ProductWeight: z.number().optional(),
	WeightUnits: z.string().optional(),
	DimensionsUnits: z.string().optional(),
	ProductCustomField1: z.json().optional(),
	ProductCustomField2: z.json().optional(),
	ProductCustomField3: z.json().optional(),
	ProductCustomField4: z.json().optional(),
	ProductCustomField5: z.json().optional(),
	ProductCustomField6: z.json().optional(),
	ProductCustomField7: z.json().optional(),
	ProductCustomField8: z.json().optional(),
	ProductCustomField9: z.json().optional(),
	ProductCustomField10: z.json().optional(),
});
const inPurchaseInvoiceLineModel = z.strictObject({
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Product identifier referenced by this Line. Required If CombineAdditionalCharges param exist for this endpoint and it have values = false',
		),
	SKU: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Product SKU referenced by this Line. Required If CombineAdditionalCharges param exist for this endpoint and it have values = false',
		),
	Name: z
		.string()
		.nullable()
		.optional()
		.describe('Product Name referenced by this Line'),
	Quantity: z
		.number()
		.nullable()
		.optional()
		.describe('Product or service quantity. Minimal value is 1.'),
	Price: z
		.number()
		.nullable()
		.optional()
		.describe('Price per unit in Customer currency'),
	Discount: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Discount. Value between 0 and 100. For free items discount is 100. Default value is 0',
		),
	Tax: z.number().nullable().optional().describe('Tax'),
	TaxRule: z.string().nullable().optional().describe('Line Tax Rule name.'),
	Account: z.string().nullable().optional().describe('Revenue account'),
	Comment: z.string().nullable().optional().describe('Comment for this line'),
	Total: z
		.number()
		.nullable()
		.optional()
		.describe('Line Total. For validation'),
	ProductLength: z.number().optional(),
	ProductWidth: z.number().optional(),
	ProductHeight: z.number().optional(),
	ProductWeight: z.number().optional(),
	WeightUnits: z.string().optional(),
	DimensionsUnits: z.string().optional(),
	ProductCustomField1: z.json().optional(),
	ProductCustomField2: z.json().optional(),
	ProductCustomField3: z.json().optional(),
	ProductCustomField4: z.json().optional(),
	ProductCustomField5: z.json().optional(),
	ProductCustomField6: z.json().optional(),
	ProductCustomField7: z.json().optional(),
	ProductCustomField8: z.json().optional(),
	ProductCustomField9: z.json().optional(),
	ProductCustomField10: z.json().optional(),
});
const inPurchaseInvoiceAdditionalChargeModel = z.strictObject({
	Description: z
		.string()
		.nullable()
		.optional()
		.describe('Name of Service Product referenced by this Line'),
	Reference: z.string().nullable().optional().describe('Comment for this Line'),
	Quantity: z
		.number()
		.nullable()
		.optional()
		.describe('Product or service quantity. Minimal value is 1.'),
	Price: z
		.number()
		.nullable()
		.optional()
		.describe('Price per unit in Customer currency'),
	Discount: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Discount. Value between 0 and 100. For free items discount is 100. Default value is 0',
		),
	Tax: z.number().nullable().optional().describe('Tax'),
	TaxRule: z.string().nullable().optional().describe('Line Tax Rule name.'),
	Account: z.string().nullable().optional().describe('Revenue account'),
	Total: z
		.number()
		.nullable()
		.optional()
		.describe('Line Total. For validation'),
});
const inPurchaseUnStockLineModel = z.strictObject({
	CardID: z.string().nullable().optional().describe('Stock Batch ID'),
	Date: z
		.string()
		.nullable()
		.optional()
		.describe('Date when items were received'),
	Quantity: z
		.number()
		.nullable()
		.optional()
		.describe('Product or service quantity. Value should me more than zero.'),
});
const inPurchaseManualJournalLineModel = z.strictObject({
	Reference: z
		.string()
		.nullable()
		.optional()
		.describe('Reference Service Object'),
	Amount: z
		.number()
		.nullable()
		.optional()
		.describe('Amount in base currency for manual journal'),
	Date: z
		.string()
		.nullable()
		.optional()
		.describe('Effective date of manual journal'),
	Debit: z.string().nullable().optional().describe('Debit Account'),
	Credit: z.string().nullable().optional().describe('Credit Account'),
	IsSystem: z
		.boolean()
		.nullable()
		.optional()
		.describe('Read only. rows with true value cannot be deleted or modified.'),
});
const inAdvancedPurchaseStockLineModel = z.strictObject({
	Date: z
		.string()
		.nullable()
		.optional()
		.describe('Date when items were received'),
	Quantity: z
		.number()
		.nullable()
		.optional()
		.describe('Product or service quantity. Minimal value is 1.'),
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe('Product identifier referenced by this Line.'),
	SKU: z
		.string()
		.nullable()
		.optional()
		.describe('Product SKU referenced by this Line'),
	Location: z
		.string()
		.nullable()
		.optional()
		.describe('Location where the product would be stock to/from.'),
	LocationID: z
		.string()
		.nullable()
		.optional()
		.describe('LocationID where the product would be stock to/from.'),
	BatchSN: z.string().nullable().optional().describe('Batch Serial Number'),
	SupplierSKU: z
		.string()
		.nullable()
		.optional()
		.describe('Supplier SKU referenced by this line.'),
	ExpiryDate: z
		.string()
		.nullable()
		.optional()
		.describe('Date when selected Batch expires'),
	CardID: z.string().optional(),
	ProductLength: z.number().optional(),
	ProductWidth: z.number().optional(),
	ProductHeight: z.number().optional(),
	ProductWeight: z.number().optional(),
	WeightUnits: z.string().optional(),
	DimensionsUnits: z.string().optional(),
	ProductCustomField1: z.string().optional(),
	ProductCustomField2: z.string().optional(),
	ProductCustomField3: z.string().optional(),
	ProductCustomField4: z.string().optional(),
	ProductCustomField5: z.string().optional(),
	ProductCustomField6: z.string().optional(),
	ProductCustomField7: z.string().optional(),
	ProductCustomField8: z.string().optional(),
	ProductCustomField9: z.string().optional(),
	ProductCustomField10: z.string().optional(),
});
const inAdvancedPurchasePutAwayLineRequest = z.strictObject({
	Date: z
		.string()
		.nullable()
		.optional()
		.describe('Date when items were received'),
	Quantity: z
		.number()
		.nullable()
		.optional()
		.describe('Product or service quantity. Minimal value is 1.'),
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe('Product identifier referenced by this Line.'),
	SKU: z
		.string()
		.nullable()
		.optional()
		.describe('Product SKU referenced by this Line'),
	Location: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Location where the product would be stock to/from. Required if LocationID is empty.',
		),
	LocationID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'LocationID where the product would be stock to/from. Required if Location is empty.',
		),
	BatchSN: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Batch Serial Number. Null when the product is not batch or serial tracked.',
		),
	SupplierSKU: z
		.string()
		.nullable()
		.optional()
		.describe('Supplier SKU referenced by this line.'),
	ExpiryDate: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Date when the selected batch expires. Null when the product has no expiry.',
		),
	CardID: z.string().nullable().optional().describe('Stock Batch ID'),
});
const inNewStockLineModel = z.strictObject({
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Product identifier referenced by this Line. Required if SKU is empty.',
		),
	SKU: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Product SKU referenced by this Line. Required if ProductID is empty.',
		),
	ProductName: z
		.string()
		.nullable()
		.optional()
		.describe('Product Name referenced by this Line'),
	Quantity: z
		.number()
		.nullable()
		.optional()
		.describe('New value for QuantityOnHand'),
	UnitCost: z
		.number()
		.nullable()
		.optional()
		.describe('Cost of 1 product unit.'),
	LocationID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Id of location on which stock changes will be done. Required if Location is empty.',
		),
	Location: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Name of location on which stock changes will be done. Required if LocationID is empty.',
		),
	BatchSN: z
		.string()
		.nullable()
		.optional()
		.describe(
			"Batch Serial Number. Required if Product's Costing Method is not FIFO.",
		),
	ExpiryDate: z
		.string()
		.nullable()
		.optional()
		.describe(
			"Date when Batch expires. Required if Product's Costing Method is FESN",
		),
	ReceivedDate: z
		.string()
		.nullable()
		.optional()
		.describe('Date when new stock is received'),
	Comments: z.string().nullable().optional().describe('Comment'),
	WeightUnits: z
		.string()
		.nullable()
		.optional()
		.describe('Unit of measure for unit weight. Available Values are values'),
	DimensionsUnits: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Unit of measure for unit length/width/height. Available Values are values',
		),
	Image: inAttachmentLineModel
		.optional()
		.describe(
			'Product Image. Read-only. this field is available for stock take',
		),
});
const inIDNameModel = z.strictObject({
	ID: z.string().nullable().optional().describe('Identifier'),
	Name: z.string().nullable().optional().describe('Name'),
});
const inExistingStockLineModel = z.strictObject({
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe('Product identifier referenced by this Line'),
	SKU: z
		.string()
		.nullable()
		.optional()
		.describe('Product SKU referenced by this Line.'),
	ProductName: z
		.string()
		.nullable()
		.optional()
		.describe('Product Name referenced by this Line'),
	QuantityOnHand: z
		.number()
		.nullable()
		.optional()
		.describe('Quantity of Stock ‘‘On Hand’’'),
	Available: z
		.number()
		.nullable()
		.optional()
		.describe('Available quantity of stock'),
	Adjustment: z
		.number()
		.nullable()
		.optional()
		.describe('New value for QuantityOnHand'),
	LocationID: z
		.string()
		.nullable()
		.optional()
		.describe('Id of location where stock changes will be done'),
	Location: z
		.string()
		.nullable()
		.optional()
		.describe('Name of location where stock changes will be done'),
	BatchSN: z.string().nullable().optional().describe('Batch Serial Number'),
	ExpiryDate: z
		.string()
		.nullable()
		.optional()
		.describe('Date when Batch expires'),
	Comments: z.string().nullable().optional().describe('Comment'),
	WeightUnits: z
		.string()
		.nullable()
		.optional()
		.describe('Unit of measure for unit weight. Available Values are values'),
	DimensionsUnits: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Unit of measure for unit length/width/height. Available Values are values',
		),
	Image: inAttachmentLineModel
		.optional()
		.describe(
			'Product Image. Read-only. this field is available for stock take',
		),
});
const inTransactionStockLineModel = z.strictObject({
	ID: z.string().nullable().optional().describe('ID of transaction.'),
	Debit: z.string().nullable().optional().describe('Debit Account.'),
	Credit: z.string().nullable().optional().describe('Credit Account.'),
	Amount: z
		.number()
		.nullable()
		.optional()
		.describe('Amount on which products quantity changed.'),
	EffectiveDate: z.string().nullable().optional().describe('Transaction Date'),
});
const inStockTransferLineModel = z.strictObject({
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Product identifier referenced by this Line. Required if SKU is empty.',
		),
	SKU: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Product SKU referenced by this Line. Required if ProductID is empty.',
		),
	ProductName: z
		.string()
		.nullable()
		.optional()
		.describe('Product Name referenced by this Line'),
	QuantityOnHand: z
		.number()
		.nullable()
		.optional()
		.describe('Quantity of Stock ‘‘On Hand’’'),
	QuantityAvailable: z
		.number()
		.nullable()
		.optional()
		.describe('Available quantity of stock'),
	TransferQuantity: z
		.number()
		.nullable()
		.optional()
		.describe('Quantity to transfer from one location to another.'),
	BatchSN: z
		.string()
		.nullable()
		.optional()
		.describe(
			"Batch Serial Number. Required if Product's Costing Method is not FIFO.",
		),
	ExpiryDate: z
		.string()
		.nullable()
		.optional()
		.describe(
			"Date when Batch expires. Required if Product's Costing Method is FESN",
		),
	Comments: z.string().nullable().optional().describe('Comment'),
	WeightUnits: z
		.string()
		.nullable()
		.optional()
		.describe('Unit of measure for unit weight. Available Values are values'),
	DimensionsUnits: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Unit of measure for unit length/width/height. Available Values are values',
		),
});
const inStockTransferOrderLineModel = z.strictObject({
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Product identifier referenced by this Line. Required if SKU is empty.',
		),
	SKU: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Product SKU referenced by this Line. Required if ProductID is empty.',
		),
	ProductName: z
		.string()
		.nullable()
		.optional()
		.describe('Product Name referenced by this Line'),
	QuantityOnHand: z
		.number()
		.nullable()
		.optional()
		.describe('Quantity of Stock ‘‘On Hand’’'),
	QuantityAvailable: z
		.number()
		.nullable()
		.optional()
		.describe('Available quantity of stock'),
	TransferQuantity: z
		.number()
		.nullable()
		.optional()
		.describe('Quantity to transfer from one location to another.'),
	Comments: z.string().nullable().optional().describe('Comment'),
	WeightUnits: z
		.string()
		.nullable()
		.optional()
		.describe('Unit of measure for unit weight. Available Values are values'),
	DimensionsUnits: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Unit of measure for unit length/width/height. Available Values are values',
		),
});
const inStockTransferOrderModel = z.strictObject({
	Status: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Status of stock transfer order. Possible values are NOT AVAILABLE, DRAFT, AUTHORISED',
		),
	Lines: z.array(inStockTransferOrderLineModel).optional(),
});
const inInventoryWriteOffLineModel = z.strictObject({
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe('ID of product. Required if ProductCode is empty'),
	ProductCode: z
		.string()
		.nullable()
		.optional()
		.describe('SKU of product. Required if ProductID is empty'),
	BinID: z.string().nullable().optional().describe('ID of Bin.'),
	Bin: z.string().nullable().optional().describe('Name of Bin.'),
	BatchSN: z.string().nullable().optional().describe('Batch serial number'),
	ExpiryDate: z.string().nullable().optional().describe('Batch Expiry Date'),
	ExpenseAccount: z
		.string()
		.nullable()
		.optional()
		.describe('Required if product type is Service'),
	Quantity: z.number().nullable().optional().describe('Quantity'),
	Cost: z
		.number()
		.nullable()
		.optional()
		.describe('Cost. Required if product type is Service. Default value = 0.'),
});
const inFinishedGoodsOrderLineModel = z.strictObject({
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe('ID of product. Required if ProductCode is empty'),
	ProductCode: z
		.string()
		.nullable()
		.optional()
		.describe('SKU of product. Required if ProductID is empty'),
	ExpenseAccount: z
		.string()
		.nullable()
		.optional()
		.describe('Required if product type is Service'),
	Quantity: z.number().nullable().optional().describe('Quantity'),
	WastagePercent: z
		.number()
		.nullable()
		.optional()
		.describe('WastagePercent and WastageQuantity are mutually exclusive.'),
	WastageQuantity: z
		.number()
		.nullable()
		.optional()
		.describe('WastagePercent and WastageQuantity are mutually exclusive.'),
	TotalCost: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Total cost. For products with type = Stock this parameter is auto-calculated, for other type’s its required.',
		),
});
const inFinishedGoodsPickLineModel = z.strictObject({
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe('ID of product. Required if ProductCode is empty'),
	ProductCode: z
		.string()
		.nullable()
		.optional()
		.describe('SKU of product. Required if ProductID is empty'),
	BinID: z.string().nullable().optional().describe('ID of Bin.'),
	Bin: z.string().nullable().optional().describe('Name of Bin.'),
	BatchSN: z.string().nullable().optional().describe('Batch serial number'),
	ExpiryDate: z.string().nullable().optional().describe('Batch Expiry Date'),
	Quantity: z.number().nullable().optional().describe('Quantity'),
});
const inDisassemblyOrderLineModel = z.strictObject({
	ProductID: z
		.string()
		.nullable()
		.optional()
		.describe('ID of product. Required if ProductCode is empty'),
	ProductCode: z
		.string()
		.nullable()
		.optional()
		.describe('SKU of product. Required if ProductID is empty'),
	BinID: z.string().nullable().optional().describe('ID of Bin.'),
	Bin: z.string().nullable().optional().describe('Name of Bin.'),
	BatchSN: z.string().nullable().optional().describe('Batch serial number'),
	ExpiryDate: z.string().nullable().optional().describe('Batch Expiry Date'),
	Account: z.string().nullable().optional().describe('Inventory Account'),
	Quantity: z.number().nullable().optional().describe('Quantity'),
	Cost: z.number().nullable().optional().describe('Cost.'),
});
const inJournalLineModel = z.strictObject({
	Debit: z.string().nullable().optional().describe('Debit Account'),
	Credit: z.string().nullable().optional().describe('Credit Account'),
	Reference: z.string().nullable().optional().describe('Custom Reference'),
	Amount: z
		.number()
		.nullable()
		.optional()
		.describe('Amount in selected currency.'),
	BaseAmount: z
		.number()
		.nullable()
		.optional()
		.describe('Amount in base currency.'),
});
const inMoneyTaskLineModel = z.strictObject({
	Name: z.string().nullable().optional().describe('Name'),
	Comment: z.string().nullable().optional().describe('Comment for this Line'),
	Quantity: z.number().nullable().optional().describe('Quantity.'),
	Price: z
		.number()
		.nullable()
		.optional()
		.describe('Price per unit in Base currency. Default value is 0'),
	Discount: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Discount. Value between 0 and 100. For free items discount is 100. Default value is 0',
		),
	Tax: z.number().nullable().optional().describe('Tax. Default value is 0'),
	TaxRule: z.string().nullable().optional().describe('Line Tax Rule name.'),
	Account: z.string().nullable().optional().describe('Revenue account'),
	Total: z
		.number()
		.nullable()
		.optional()
		.describe('Line Total. For validation'),
	TaxRuleName: z.string().nullable().optional(),
	AccountCode: z.string().nullable().optional(),
});
const inProductionBOMVariationComponent = z.strictObject({
	BOMVariationComponentID: z
		.string()
		.nullable()
		.optional()
		.describe('Identifier of a Production BOM Variation Component.'),
	ProductFamilyID: z.string().nullable().optional(),
	ProductFamilySKU: z.string().nullable().optional(),
	QuantitySettingsJSON: z.string().nullable().optional(),
	MapVariationsJSON: z.string().nullable().optional(),
	QuantityOptionName: z.string().nullable().optional(),
	Position: z.number().int().nullable().optional(),
	SalePriceTier: z.number().int().nullable().optional(),
});
const inProductionBOMOperation = z.strictObject({
	VariationComponents: z.array(inProductionBOMVariationComponent).optional(),
	OperationID: z.string().nullable().optional(),
	Order: z.number().nullable().optional(),
	Name: z.string().nullable().optional(),
	CycleTime: z.number().nullable().optional(),
	CycleTimeString: z.string().nullable().optional(),
	UnitsPerCycle: z.number().nullable().optional(),
	WorkCenterID: z.string().nullable().optional(),
	OperationType: z.union([z.number(), z.string()]).nullable().optional(),
	TotalCost: z.number().nullable().optional(),
	IsDropShip: z.boolean().nullable().optional(),
	IsBackflush: z.boolean().nullable().optional(),
	Resources: z
		.array(
			z.strictObject({
				BOMResourceID: z.string().nullable().optional(),
				ResourceID: z.string().nullable().optional(),
				ResourceName: z.string().nullable().optional(),
				ResourceCode: z.string().nullable().optional(),
				Quantity: z.number().nullable().optional(),
				CycleTime: z.number().nullable().optional(),
				Cost: z.number().nullable().optional(),
				Position: z.number().nullable().optional(),
				CostCalculationType: z.string().nullable().optional(),
			}),
		)
		.optional(),
	Components: z
		.array(
			z.strictObject({
				BOMComponentID: z.string().nullable().optional(),
				ProductID: z.string().nullable().optional(),
				ProductName: z.string().nullable().optional(),
				ProductSKU: z.string().nullable().optional(),
				Quantity: z.number().nullable().optional(),
				WastageQty: z.number().nullable().optional(),
				WastagePercent: z.number().nullable().optional(),
				Cost: z.number().nullable().optional(),
				CostingMethod: z.string().nullable().optional(),
				Position: z.number().nullable().optional(),
				Unit: z.string().nullable().optional(),
				SalePriceTier: z.json().optional(),
				IsBackflush: z.boolean().nullable().optional(),
			}),
		)
		.optional(),
	Attachments: z
		.array(
			z.strictObject({
				FileName: z.string().nullable().optional(),
				ContentType: z.string().nullable().optional(),
				Position: z.number().nullable().optional(),
				Content: z.string().nullable().optional(),
			}),
		)
		.optional(),
	Notes: z.array(z.json()).optional(),
	OperationLinks: z.array(z.json()).optional(),
	InputProducts: z.array(z.json()).optional(),
	OutputProducts: z.array(z.json()).optional(),
	FinishedProducts: z.array(z.json()).optional(),
	WorkCenterName: z.string().nullable().optional(),
	IsTracing: z.boolean().nullable().optional(),
	WorkCenterCoManProcurementType: z.json().optional(),
});
const inProductionBOM = z.strictObject({
	BOMID: z
		.string()
		.nullable()
		.optional()
		.describe('Identifier of a Production BOM.'),
	OutputQuantity: z.number().nullable().optional(),
	BufferPercent: z.number().nullable().optional(),
	InstructionUrl: z.string().nullable().optional(),
	IgnoreCumulativeLeadTime: z
		.boolean()
		.nullable()
		.optional()
		.describe('Default = false'),
	ComponentProductionLeadTime: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			"Required when IgnoreCumulativeLeadTime is set to 'true'. Default = 0.",
		),
	Version: z.number().int().nullable().optional(),
	Name: z.string().nullable().optional(),
	IsDefault: z.boolean().nullable().optional(),
	IsTracing: z.boolean().nullable().optional(),
	DeliveryToID: z
		.string()
		.nullable()
		.optional()
		.describe('Location: Bin / Location.'),
	DeliveryToName: z.string().nullable().optional(),
	Operations: z.array(inProductionBOMOperation).optional(),
	IssueMethodComponent: z
		.union([z.string(), z.number()])
		.nullable()
		.optional()
		.describe('Can be Manual = 1, Backflush = 2'),
	IssueMethodParameter: z
		.union([z.string(), z.number()])
		.nullable()
		.optional()
		.describe(
			'Ignored when IssueMethodComponent = Manual. Possible values: BackflushForBOM = 1, BackflushForOperation = 2, BackflushForComponent = 3',
		),
	MinQuantity: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Minimum Quantity to Produce Per Production Order defines the minimum quantity threshold to initiate the Production Order creation. If this quantity is not met, Production Order is not created automatically based on the Sales Order.',
		),
	MaxQuantity: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Maximum Quantity to Produce Per Production Order defines the maximum quantity threshold to split the Production Order while creating.',
		),
	DeviationPercent: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Order Quantity Deviation % defines the deviation from Min/Max Quantity to Produce Per Production Order. If Order Quantity Deviation % is set to 0, the Min/Max Quantity to Produce Per Production Order is a fixed quantity.',
		),
	RunSize: z
		.number()
		.nullable()
		.optional()
		.describe('Run Size defines the multiplicity factor for Production Run.'),
	ProductID: z.string().nullable().optional(),
	CreatedDate: z.string().nullable().optional(),
	CreatedBy: z.string().nullable().optional(),
	DeliveryTo: z.string().nullable().optional(),
});
const inProductionRunManualJournal = z.strictObject({
	JournalID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Unique identifier of Production Run Manual Journals. Required for Update action.',
		),
	Reference: z.string().nullable().optional(),
	Amount: z.number().nullable().optional(),
	Date: z.string().nullable().optional(),
	Debit: z.string().nullable().optional().describe('Account code.'),
	Credit: z.string().nullable().optional().describe('Account code.'),
	OperationID: z
		.string()
		.nullable()
		.optional()
		.describe('Nullable, Operation identifier.'),
});
const inResource = z.strictObject({
	ResourceID: z
		.string()
		.nullable()
		.optional()
		.describe('The ID of the resource.'),
	Code: z
		.string()
		.nullable()
		.optional()
		.describe('Resource Code, required for PUT if there is no ResourceID'),
	Name: z
		.string()
		.nullable()
		.optional()
		.describe('Resource name, required for POST'),
	ResourceType: z
		.string()
		.nullable()
		.optional()
		.describe('Possible values are values'),
	CycleDuration: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('In seconds, should be between 1 and 7776000'),
	IsActive: z.boolean().nullable().optional().describe('Default false'),
	IsInfinite: z.boolean().nullable().optional().describe('Default false'),
	IsAllowAllCapacityUsage: z
		.boolean()
		.nullable()
		.optional()
		.describe('Default false'),
	IsAvailableOnHolidays: z
		.boolean()
		.nullable()
		.optional()
		.describe('Default false'),
	IsAvailableOnWeekends: z
		.boolean()
		.nullable()
		.optional()
		.describe('Default false'),
	Tags: z.string().nullable().optional(),
	ResourceCapacities: z
		.array(z.union([z.string(), z.record(z.string(), z.json())]))
		.optional(),
	ResourceCosts: z
		.array(z.union([z.string(), z.record(z.string(), z.json())]))
		.optional(),
	ResourceRemarks: z
		.array(z.union([z.string(), z.record(z.string(), z.json())]))
		.optional(),
	ResourceAttachments: z
		.array(z.union([z.string(), z.record(z.string(), z.json())]))
		.optional(),
});
const outWorkCenterLocation = z.looseObject({
	ID: z.string().nullish(),
	LocationID: z.string().nullish(),
	Type: z.string().nullish(),
	ParentLocationID: z.string().nullish(),
	LocationName: z.string().nullish(),
	WorkCenterID: z.string().nullish(),
	ParentLocationName: z.json().nullish(),
});
const outWorkCenterSupplier = z.looseObject({
	SupplierID: z.string().nullish(),
	SupplierName: z.string().nullish(),
});
const outWorkCenter = z.looseObject({
	WorkCenterID: z.string().nullish(),
	Code: z.string().nullish(),
	Name: z.string().nullish(),
	IsActive: z.boolean().nullish(),
	IsCoMan: z.boolean().nullish(),
	IsCoManPurchase: z.boolean().nullish(),
	SupplierID: z.string().nullish(),
	SupplierName: z.string().nullish(),
	CoManProcurementType: z.string().nullish(),
	WorkCenterLocations: z.array(outWorkCenterLocation).nullish(),
	WorkCenterSuppliers: z.array(outWorkCenterSupplier).nullish(),
});
const inWorkCenterLocation = z.strictObject({
	ID: z
		.string()
		.nullable()
		.optional()
		.describe('Identifier of a WorkCenter Location'),
	LocationID: z
		.string()
		.nullable()
		.optional()
		.describe('Can be LocationID or BinID if current location is a Bin'),
	Type: z.string().nullable().optional().describe('Consumption, Output'),
	ParentLocationID: z
		.string()
		.nullable()
		.optional()
		.describe('Parent location ID when current location is Bin'),
	LocationName: z.string().nullable().optional(),
	WorkCenterID: z.string().nullable().optional(),
	ParentLocationName: z.json().optional(),
});
const inWorkCenterSupplier = z.strictObject({
	SupplierID: z
		.string()
		.nullable()
		.optional()
		.describe('Is required when SupplierName is empty.'),
	SupplierName: z
		.string()
		.nullable()
		.optional()
		.describe('Is required if SupplierID is empty'),
});
const inWorkCenter = z.strictObject({
	WorkCenterID: z
		.string()
		.nullable()
		.optional()
		.describe('Identifier of a Workcenter'),
	Code: z.string().nullable().optional(),
	Name: z.string().nullable().optional(),
	IsActive: z.boolean().nullable().optional(),
	IsCoMan: z.boolean().nullable().optional(),
	IsCoManPurchase: z.boolean().nullable().optional(),
	SupplierID: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Is required when IsCoMan = true or IsCoMan = true and IsCoManPurchase = true.',
		),
	SupplierName: z.string().nullable().optional(),
	CoManProcurementType: z
		.string()
		.nullable()
		.optional()
		.describe(
			"It may be 'Transfer' or 'Buysell' or 'Purchase'. Required for Co-man workcenters only.",
		),
	WorkCenterLocations: z
		.array(inWorkCenterLocation)
		.optional()
		.describe(
			'Empty when components are picked directly from a shopfloor location.',
		),
	WorkCenterSuppliers: z
		.array(inWorkCenterSupplier)
		.optional()
		.describe('Required when IsCoMan = false and IsCoManPurchase = true'),
});

const accountGetInput = z.strictObject({});
const companyAddressesListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	ID: z
		.string()
		.optional()
		.describe('Only return MeAddress with the specific ID'),
	Type: z
		.string()
		.optional()
		.describe('Only return MeAddresses with the specific Type'),
	DefaultForType: z
		.boolean()
		.optional()
		.describe(
			'Only return MeAddresses which are marked as default for chosen Type',
		),
	Country: z
		.string()
		.optional()
		.describe('Only return MeAddresses with the specific Country'),
	StateProvince: z
		.string()
		.optional()
		.describe('Only return MeAddresses with the specific StateProvince'),
	CitySuburb: z
		.string()
		.optional()
		.describe('Only return MeAddresses with the specific CitySuburb'),
});
const companyAddressesCreateInput = z.strictObject({
	body: z.strictObject({
		AddressID: z.string().nullable().optional().describe('Unique Address ID.'),
		Line1: z.string().nullable().describe('Address Line 1.'),
		Line2: z.string().nullable().optional().describe('Address Line 2.'),
		CitySuburb: z.string().nullable().describe('City / Suburb.'),
		StateProvince: z.string().nullable().describe('State / Province.'),
		ZipPostCode: z.string().nullable().describe('Zip / PostCode.'),
		Country: z.string().nullable().describe('Country name'),
		Type: z
			.string()
			.describe(
				'Address Type. Should be one of the following values: Billing, Business or Shipping.',
			),
		DefaultForType: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Points that Address is used as default for chosen Type. False as default.',
			),
	}),
});
const companyAddressesUpdateInput = z.strictObject({
	body: z
		.strictObject({
			AddressID: guid.describe('Unique Address ID.'),
			Line1: z.string().nullable().describe('Address Line 1.'),
			Line2: z.string().nullable().optional().describe('Address Line 2.'),
			CitySuburb: z.string().nullable().describe('City / Suburb.'),
			StateProvince: z.string().nullable().describe('State / Province.'),
			ZipPostCode: z.string().nullable().describe('Zip / PostCode.'),
			Country: z.string().nullable().describe('Country name'),
			Type: z
				.string()
				.describe(
					'Address Type. Should be one of the following values: Billing, Business or Shipping.',
				),
			DefaultForType: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Points that Address is used as default for chosen Type. False as default.',
				),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const companyAddressesDeleteInput = z.strictObject({
	ID: guid.describe('ID of MeAddress to Delete'),
});
const companyContactsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	ID: z
		.string()
		.optional()
		.describe('Only return MeContact with the specific ID'),
	Name: z
		.string()
		.optional()
		.describe('Only return MeContact that start with the specific Name'),
	Type: z
		.string()
		.optional()
		.describe('Only return MeContact with the specific Type'),
	DefaultForType: z
		.boolean()
		.optional()
		.describe(
			'Only return MeContact which are marked as default for chosen Type',
		),
	Phone: z
		.string()
		.optional()
		.describe('Only return MeContact with the specific Phone'),
	Fax: z
		.string()
		.optional()
		.describe('Only return MeContact with the specific Fax'),
	Email: z
		.string()
		.optional()
		.describe('Only return MeContact with the specific Email'),
});
const companyContactsCreateInput = z.strictObject({
	body: z.strictObject({
		ContactID: z
			.string()
			.nullable()
			.optional()
			.describe('Unique MeContact ID.'),
		Name: z.string().nullable().describe('Name of MeContact.'),
		Phone: z.string().nullable().optional().describe('Phone'),
		Fax: z.string().nullable().optional().describe('Fax'),
		Email: z.string().nullable().optional().describe('Email'),
		Website: z.string().nullable().optional().describe('Website'),
		Comment: z.string().nullable().optional().describe('Comment'),
		Type: z
			.string()
			.nullable()
			.optional()
			.describe(
				'MeContact Type. Should be one of the following values: Billing, Business, Sale, Shipping or Employee.',
			),
		DefaultForType: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Points that MeContact is used as default for chosen Type. False as default.',
			),
	}),
});
const companyContactsUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ContactID: guid.describe('Unique MeContact ID.'),
			Name: z.string().nullable().describe('Name of MeContact.'),
			Phone: z.string().nullable().optional().describe('Phone'),
			Fax: z.string().nullable().optional().describe('Fax'),
			Email: z.string().nullable().optional().describe('Email'),
			Website: z.string().nullable().optional().describe('Website'),
			Comment: z.string().nullable().optional().describe('Comment'),
			Type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'MeContact Type. Should be one of the following values: Billing, Business, Sale, Shipping or Employee.',
				),
			DefaultForType: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Points that MeContact is used as default for chosen Type. False as default.',
				),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const companyContactsDeleteInput = z.strictObject({
	ID: guid.describe('ID of MeContact to Delete'),
});
const customersListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	ID: z
		.string()
		.optional()
		.describe('Only return Customer with the specific ID'),
	Name: z
		.string()
		.optional()
		.describe('Only return Customers which name starts with the specific name'),
	ContactFilter: z
		.string()
		.optional()
		.describe(
			'Only return Customers which contact name starts with the specified value of contact email equals to specified value',
		),
	ModifiedSince: moment
		.optional()
		.describe(
			'Only return Customers modified since specified date (UTC time) in ISO 8601 format.',
		),
	IncludeDeprecated: z
		.boolean()
		.optional()
		.describe(
			'Returns all Customers, including deprecated, if set to true. If set to false or if it is not specified then returns only active (ie. non-deprecated) Suppliers"',
		),
	IncludeProductPrices: z
		.boolean()
		.optional()
		.describe(
			'Returns all Customers, including customer specific product prices, if set to true. If set to false or if it is not specified then no Product Prices will be returned."',
		),
});
const customersCreateInput = z.strictObject({
	body: z.strictObject({
		Name: z.string().nullable().describe('Customer name. Must be unique.'),
		DisplayName: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Preferred customer name. Unlike Name, multiple customers can use this DisplayName. It does not need to be unique.',
			),
		Status: z
			.enum(['Active', 'Deprecated'])
			.describe(
				'Points that Customer is Active. Available values are Active and Deprecated. Required for POST',
			),
		Currency: z.string().nullable().describe('Currency code of Customer.'),
		PaymentTerm: z.string().nullable().describe('Payment term.'),
		AccountReceivable: z
			.string()
			.nullable()
			.describe('Account receivable code of Customer.'),
		RevenueAccount: z
			.string()
			.nullable()
			.describe('Sale account code of Customer.'),
		TaxRule: z.string().nullable().describe('Tax rule name.'),
		PriceTier: z.string().nullable().optional().describe('Price tier.'),
		Carrier: z.string().nullable().optional().describe('Carrier name.'),
		SalesRepresentative: z
			.string()
			.nullable()
			.optional()
			.describe('Sales representative.'),
		Location: z.string().nullable().optional().describe('Location.'),
		Discount: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Discount must be between 0% and 100%.'),
		Comments: z.string().nullable().optional().describe('Comments.'),
		TaxNumber: z
			.union([z.number().int(), z.string()])
			.nullable()
			.optional()
			.describe('Tax number.'),
		CreditLimit: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Credit limit.'),
		Tags: z.string().nullable().optional().describe('Tags string.'),
		AttributeSet: z
			.string()
			.nullable()
			.optional()
			.describe('AttributeSet name.'),
		AdditionalAttribute1: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute2: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute3: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute4: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute5: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute6: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute7: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute8: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute9: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute10: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		LastModifiedOn: z
			.string()
			.nullable()
			.optional()
			.describe('Date of last modification.'),
		IsOnCreditHold: z
			.boolean()
			.nullable()
			.optional()
			.describe('Is On Credit Hold.'),
		IsLegalEntity: z
			.boolean()
			.nullable()
			.optional()
			.describe('true if a customer is a Legal Entity. Default false.'),
		CustomerParentID: z
			.string()
			.nullable()
			.optional()
			.describe('The unique Customer ID for a parent customer or null.'),
		CustomerParentName: z
			.string()
			.nullable()
			.optional()
			.describe('Name of the parent customer.'),
		IsBillParent: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				"Default false. Not available if the Parent is empty or null. If true, Child uses the Parent's billing address and sales history.",
			),
		ProductPrices: z
			.array(inProductPriceModel)
			.optional()
			.describe('Customer specific Product Prices.'),
		Addresses: z
			.array(inSupplierAddressModel)
			.optional()
			.describe('List of addresses.'),
		Contacts: z
			.array(inSupplierContactModel)
			.optional()
			.describe('List of contacts.'),
		ChildCustomers: z
			.array(inChildCustomerModel)
			.optional()
			.describe('Customers’s child records (available only in the responses)'),
	}),
});
const customersUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ID: guid.describe('Unique Customer ID.'),
			Name: z.string().nullable().describe('Customer name. Must be unique.'),
			DisplayName: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Preferred customer name. Unlike Name, multiple customers can use this DisplayName. It does not need to be unique.',
				),
			Status: z
				.enum(['Active', 'Deprecated'])
				.describe(
					'Points that Customer is Active. Available values are Active and Deprecated. Required for POST',
				),
			Currency: z.string().nullable().describe('Currency code of Customer.'),
			PaymentTerm: z.string().nullable().describe('Payment term.'),
			AccountReceivable: z
				.string()
				.nullable()
				.describe('Account receivable code of Customer.'),
			RevenueAccount: z
				.string()
				.nullable()
				.describe('Sale account code of Customer.'),
			TaxRule: z.string().nullable().describe('Tax rule name.'),
			PriceTier: z.string().nullable().optional().describe('Price tier.'),
			Carrier: z.string().nullable().optional().describe('Carrier name.'),
			SalesRepresentative: z
				.string()
				.nullable()
				.optional()
				.describe('Sales representative.'),
			Location: z.string().nullable().optional().describe('Location.'),
			Discount: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Discount must be between 0% and 100%.'),
			Comments: z.string().nullable().optional().describe('Comments.'),
			TaxNumber: z
				.union([z.number().int(), z.string()])
				.nullable()
				.optional()
				.describe('Tax number.'),
			CreditLimit: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Credit limit.'),
			Tags: z.string().nullable().optional().describe('Tags string.'),
			AttributeSet: z
				.string()
				.nullable()
				.optional()
				.describe('AttributeSet name.'),
			AdditionalAttribute1: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute2: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute3: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute4: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute5: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute6: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute7: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute8: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute9: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute10: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			LastModifiedOn: z
				.string()
				.nullable()
				.optional()
				.describe('Date of last modification.'),
			IsOnCreditHold: z
				.boolean()
				.nullable()
				.optional()
				.describe('Is On Credit Hold.'),
			IsLegalEntity: z
				.boolean()
				.nullable()
				.optional()
				.describe('true if a customer is a Legal Entity. Default false.'),
			CustomerParentID: z
				.string()
				.nullable()
				.optional()
				.describe('The unique Customer ID for a parent customer or null.'),
			CustomerParentName: z
				.string()
				.nullable()
				.optional()
				.describe('Name of the parent customer.'),
			IsBillParent: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					"Default false. Not available if the Parent is empty or null. If true, Child uses the Parent's billing address and sales history.",
				),
			ProductPrices: z
				.array(inProductPriceModel)
				.optional()
				.describe('Customer specific Product Prices.'),
			Addresses: z
				.array(inSupplierAddressModel)
				.optional()
				.describe('List of addresses.'),
			Contacts: z
				.array(inSupplierContactModel)
				.optional()
				.describe('List of contacts.'),
			ChildCustomers: z
				.array(inChildCustomerModel)
				.optional()
				.describe(
					'Customers’s child records (available only in the responses)',
				),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const customersListCreditsInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	CustomerID: z
		.string()
		.optional()
		.describe('Only return Customer Credits for specified CustomerID.'),
	ShowUsedCredits: z
		.boolean()
		.optional()
		.describe('Return Customer Credits included already used.'),
});
const customersListTemplatesInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	CustomerId: identifier
		.optional()
		.describe(
			'Only return Customer Default Templates for specified CustomerId.',
		),
});
const customersSetTemplateInput = z.strictObject({
	body: z.strictObject({
		CustomerTemplates: z.array(inCustomerDefaultTemplate),
	}),
});
const customersDeleteTemplateInput = z.strictObject({
	TemplateId: identifier.describe('Provide Template ID.'),
	CustomerId: identifier.describe('Provide Customer ID.'),
});
const suppliersListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	ID: z
		.string()
		.optional()
		.describe('Only return Supplier with the specific ID'),
	Name: z
		.string()
		.optional()
		.describe('Only return Suppliers which name starts with the specific name'),
	ModifiedSince: moment
		.optional()
		.describe(
			'Only return Suppliers modified since specified date (UTC time) in ISO 8601 format.',
		),
	IncludeDeprecated: z
		.boolean()
		.optional()
		.describe(
			'Returns all Suppliers, including deprecated, if set to true. If set to false or if it is not specified then returns only active (ie. non-deprecated) Suppliers"',
		),
});
const suppliersCreateInput = z.strictObject({
	body: z.strictObject({
		Name: z.string().nullable().describe('Name of Supplier.'),
		Currency: z.string().nullable().describe('Currency code of Supplier.'),
		PaymentTerm: z.string().nullable().describe('PaymentTerm name.'),
		AccountPayable: z
			.string()
			.nullable()
			.describe('AccountPayable code of Supplier.'),
		TaxRule: z.string().nullable().describe('TaxRule name.'),
		Status: z
			.string()
			.describe('Points that Supplier is Active. Can be Active or Deprecated'),
		Discount: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Discount must be between 0% and 100%. 0% used as default.'),
		Comments: z.string().nullable().optional().describe('Comments.'),
		TaxNumber: z
			.union([z.number().int(), z.string()])
			.nullable()
			.optional()
			.describe('TaxNumber.'),
		AttributeSet: z
			.string()
			.nullable()
			.optional()
			.describe('AttributeSet name.'),
		AdditionalAttribute1: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute2: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute3: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute4: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute5: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute6: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute7: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute8: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute9: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		AdditionalAttribute10: z
			.string()
			.nullable()
			.optional()
			.describe('Additional attribute value. # - int(1-10).'),
		LastModifiedOn: z
			.string()
			.nullable()
			.optional()
			.describe('Date of last modification.'),
		Addresses: z
			.array(inSupplierAddressModel)
			.optional()
			.describe('List of addresses.'),
		Contacts: z
			.array(inSupplierContactModel)
			.optional()
			.describe('List of contacts.'),
	}),
});
const suppliersUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ID: guid.describe('Unique Supplier ID.'),
			Name: z.string().nullable().describe('Name of Supplier.'),
			Currency: z.string().nullable().describe('Currency code of Supplier.'),
			PaymentTerm: z.string().nullable().describe('PaymentTerm name.'),
			AccountPayable: z
				.string()
				.nullable()
				.describe('AccountPayable code of Supplier.'),
			TaxRule: z.string().nullable().describe('TaxRule name.'),
			Status: z
				.string()
				.describe(
					'Points that Supplier is Active. Can be Active or Deprecated',
				),
			Discount: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Discount must be between 0% and 100%. 0% used as default.'),
			Comments: z.string().nullable().optional().describe('Comments.'),
			TaxNumber: z
				.union([z.number().int(), z.string()])
				.nullable()
				.optional()
				.describe('TaxNumber.'),
			AttributeSet: z
				.string()
				.nullable()
				.optional()
				.describe('AttributeSet name.'),
			AdditionalAttribute1: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute2: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute3: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute4: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute5: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute6: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute7: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute8: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute9: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			AdditionalAttribute10: z
				.string()
				.nullable()
				.optional()
				.describe('Additional attribute value. # - int(1-10).'),
			LastModifiedOn: z
				.string()
				.nullable()
				.optional()
				.describe('Date of last modification.'),
			Addresses: z
				.array(inSupplierAddressModel)
				.optional()
				.describe('List of addresses.'),
			Contacts: z
				.array(inSupplierContactModel)
				.optional()
				.describe('List of contacts.'),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const suppliersListDepositsInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	SupplierID: z
		.string()
		.optional()
		.describe('Only return Supplier Deposits for specified SupplierID.'),
	ShowUsedDeposits: z.boolean().optional().describe('Show used deposits.'),
});
const productsListInput = z.strictObject({
	ID: z
		.string()
		.optional()
		.describe('Returns stock info of a particular product (Default: null)'),
	Page: z.number().int().min(1).optional().describe('Page (Default: 1)'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100. (Default: 100)',
		),
	Name: z
		.string()
		.optional()
		.describe(
			'Only return products with product name containing specified name value (Default: null)',
		),
	Sku: z
		.string()
		.optional()
		.describe(
			'Only return products with product sku containing specified sku value (Default: null)',
		),
	ModifiedSince: moment
		.optional()
		.describe(
			'Only return Products modified since specified date (UTC time) in ISO 8601 format. (Default: null)',
		),
	IncludeDeprecated: z
		.boolean()
		.optional()
		.describe(
			'Returns all Products, including deprecated, if set to true. If set to false or if it is not specified then returns only active (ie. non-deprecated) Products (Default: false)',
		),
	IncludeBOM: z
		.boolean()
		.optional()
		.describe('Include Bill Of Materials information (Default: false)'),
	IncludeSuppliers: z
		.boolean()
		.optional()
		.describe('Include Suppliers information (Default: false)'),
	IncludeMovements: z
		.boolean()
		.optional()
		.describe('Include Movements information (Default: false)'),
	IncludeAttachments: z
		.boolean()
		.optional()
		.describe('Include Attachments information (Default: false)'),
	IncludeReorderLevels: z
		.boolean()
		.optional()
		.describe('Include Reorder Levels information (Default: false)'),
	IncludeCustomPrices: z
		.boolean()
		.optional()
		.describe('Include Customer specific Prices (Default: false)'),
});
const productsCreateInput = z.strictObject({
	body: z.strictObject({
		SKU: z.string().nullable().describe('Product SKU must be unique.'),
		Name: z
			.string()
			.nullable()
			.describe(
				'Product name. Quickbooks Online limitations: maximum length is 100 characters and must be unique',
			),
		Category: z.string().nullable().describe('Category name'),
		Brand: z.string().nullable().optional().describe('Brand name'),
		Type: z
			.string()
			.describe(
				'Product Type. Valid values: Stock or Service. Read-only for PUT.',
			),
		CostingMethod: z
			.string()
			.nullable()
			.describe(
				'Valid values: FIFO, Special - Batch, Special - Serial Number, FIFO - Serial Number, FIFO - Batch, FEFO - Batch, FEFO - Serial Number',
			),
		DropShipMode: z
			.string()
			.nullable()
			.optional()
			.describe(
				'One of these values: No Drop Ship, Optional Drop Ship, Always Drop Ship. Default value is No Drop Ship',
			),
		DefaultLocation: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Name of the default Location for product. (Location with this name must exist in reference books under locations)',
			),
		Length: z
			.number()
			.nullable()
			.optional()
			.describe('Length dimension, Defaults to 0'),
		Width: z
			.number()
			.nullable()
			.optional()
			.describe('Width dimension, Defaults to 0'),
		Height: z
			.number()
			.nullable()
			.optional()
			.describe('Height dimension, Defaults to 0'),
		Weight: z
			.number()
			.nullable()
			.optional()
			.describe('Product Weight (in kilograms) , Defaults to 0'),
		CartonLength: z
			.number()
			.nullable()
			.optional()
			.describe('Carton Length dimension, Defaults to 0'),
		CartonWidth: z
			.number()
			.nullable()
			.optional()
			.describe('Carton Width dimension, Defaults to 0'),
		CartonHeight: z
			.number()
			.nullable()
			.optional()
			.describe('Carton Height dimension, Defaults to 0'),
		CartonQuantity: z
			.number()
			.nullable()
			.optional()
			.describe('Carton Quantity, Defaults to 0'),
		CartonInnerQuantity: z
			.number()
			.nullable()
			.optional()
			.describe('Carton Inner Quantity, Defaults to 0'),
		UOM: z
			.string()
			.nullable()
			.describe(
				'Product Unit of Measure (A unit of measure with this name must exist in reference books under units)',
			),
		WeightUnits: z
			.string()
			.nullable()
			.optional()
			.describe('Unit of measure for unit weight. Available Values are values'),
		DimensionsUnits: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Unit of measure for unit length/width/height. Available Values are values',
			),
		Barcode: z.string().nullable().optional().describe('Product barcode'),
		MinimumBeforeReorder: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Minimum available product quantity for this product to appear on Reorder report/forms. Defaults to 0',
			),
		ReorderQuantity: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Default quantity to put into purchase order when reordering this product. Not applicable to reorder backordered form. Defaults to 0',
			),
		PriceTier1: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 1 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier2: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 2 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier3: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 3 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier4: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 4 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier5: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 5 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier6: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 6 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier7: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 7 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier8: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 8 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier9: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 9 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier10: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 10 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTiers: z
			.record(z.string(), z.number())
			.optional()
			.describe(
				"Object contains list with real price tier names and values for each listed price. This parameter is optional for specifying price. It's required if PriceTierN parameters are not specified.",
			),
		ShortDescription: z
			.string()
			.nullable()
			.optional()
			.describe('Multiline short description of the product'),
		Description: z
			.string()
			.nullable()
			.optional()
			.describe('Multiline description of the product'),
		InternalNote: z.string().nullable().optional().describe('Internal Note'),
		AdditionalAttribute1: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 1. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute2: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 2. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute3: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 3. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute4: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 4. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute5: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 5. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute6: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 6. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute7: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 7. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute8: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 8. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute9: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 9. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute10: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 10. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AttributeSet: z
			.string()
			.nullable()
			.optional()
			.describe('Name of the product’s additional attribute set.'),
		DiscountRule: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Valid discount name (discount with this name must exist in Product Discounts reference book and should be active)',
			),
		Tags: z
			.string()
			.nullable()
			.optional()
			.describe('Comma delimited list of custom tags'),
		Status: z
			.string()
			.describe(
				'The only valid values are Active, Setup required and Deprecated',
			),
		StockLocator: z
			.string()
			.nullable()
			.optional()
			.describe('Location of this product in your warehouse'),
		COGSAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Account code of an active EXPENSE class account from Chart Of Accounts. Only applicable to products of type Stock and ignored for Service products.',
			),
		RevenueAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Account code of an active REVENUE class account from Chart Of Accounts',
			),
		ExpenseAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Account code of an active EXPENSE class account from Chart Of Accounts. Only applicable to products of type Stock and ignored for Service products.',
			),
		InventoryAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Account code of an active ASSET class account from Chart Of Accounts with Type not equal to FIXED or BANK. Only applicable to products of type Stock and ignored for Service products.',
			),
		PurchaseTaxRule: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Tax rule used for this product in Purchases. Tax Rule with this name must exist in Taxation Rules reference book and should be Active and have For Purchases flag set to “true” in API',
			),
		SaleTaxRule: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Tax rule used for this product in Sales. Tax Rule with this name must exist in Taxation Rules reference book and should be Active and have For Sales flag set to “true” in API',
			),
		Sellable: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Value for field I am selling this product on product page. Available values for this field: true, false. If value of field is not specified then true will be accepted by default.',
			),
		PickZones: z
			.string()
			.nullable()
			.optional()
			.describe('Comma delimited list of pick zones'),
		BillOfMaterial: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'true if this product can be assembled from components or disassembled to components or this product is a secondary unit of measure of base product.',
			),
		AutoAssembly: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'true if this product is a kit and should be autoassembled from components on sale order authorisation or this product is a secondary unit of measure of base product.',
			),
		AutoDisassembly: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'true if when receiving this product during purchase it should be automatically disassembled to components or this product is a secondary unit of measure of a base product.',
			),
		QuantityToProduce: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Specify how many products will be assembled as per Bill of Materials. Required if BillOfMaterial is true',
			),
		AssemblyInstructionURL: z
			.string()
			.nullable()
			.optional()
			.describe('Url to external resource describing assembly instruction.'),
		AssemblyCostEstimationMethod: z
			.string()
			.nullable()
			.optional()
			.describe('.Required if BillOfMaterial is true'),
		HSCode: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Specifies the HS Code used in the process of product export. It is a numeric value of minimum 6 digits.',
			),
		CountryOfOrigin: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Specifies the country of manufacture, production, design, or brand origin where a product comes from.',
			),
		CountryOfOriginCode: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Specifies the country code of manufacture, production, design, or brand origin where a product comes from.',
			),
		Suppliers: z.array(inProductSupplierModel).optional(),
		ReorderLevels: z.array(inReorderLevelModel).optional(),
		BillOfMaterialsProducts: z.array(inBillOfMaterialProductModel).optional(),
		BillOfMaterialsServices: z.array(inBillOfMaterialServiceModel).optional(),
		Movements: z.array(inProductMovementModel).optional(),
		Attachments: z.array(inAttachmentLineModel).optional(),
		CustomPrices: z
			.array(inProductPriceModel)
			.optional()
			.describe('Customer specific Product Prices.'),
	}),
});
const productsUpdateInput = z.strictObject({
	body: z.strictObject({
		ID: guid.describe('Ignored by POST action. Required for PUT action'),
		SKU: z.string().nullable().describe('Product SKU must be unique.'),
		Name: z
			.string()
			.nullable()
			.describe(
				'Product name. Quickbooks Online limitations: maximum length is 100 characters and must be unique',
			),
		Category: z.string().nullable().describe('Category name'),
		Brand: z.string().nullable().optional().describe('Brand name'),
		CostingMethod: z
			.string()
			.nullable()
			.describe(
				'Valid values: FIFO, Special - Batch, Special - Serial Number, FIFO - Serial Number, FIFO - Batch, FEFO - Batch, FEFO - Serial Number',
			),
		DropShipMode: z
			.string()
			.nullable()
			.optional()
			.describe(
				'One of these values: No Drop Ship, Optional Drop Ship, Always Drop Ship. Default value is No Drop Ship',
			),
		DefaultLocation: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Name of the default Location for product. (Location with this name must exist in reference books under locations)',
			),
		Length: z
			.number()
			.nullable()
			.optional()
			.describe('Length dimension, Defaults to 0'),
		Width: z
			.number()
			.nullable()
			.optional()
			.describe('Width dimension, Defaults to 0'),
		Height: z
			.number()
			.nullable()
			.optional()
			.describe('Height dimension, Defaults to 0'),
		Weight: z
			.number()
			.nullable()
			.optional()
			.describe('Product Weight (in kilograms) , Defaults to 0'),
		CartonLength: z
			.number()
			.nullable()
			.optional()
			.describe('Carton Length dimension, Defaults to 0'),
		CartonWidth: z
			.number()
			.nullable()
			.optional()
			.describe('Carton Width dimension, Defaults to 0'),
		CartonHeight: z
			.number()
			.nullable()
			.optional()
			.describe('Carton Height dimension, Defaults to 0'),
		CartonQuantity: z
			.number()
			.nullable()
			.optional()
			.describe('Carton Quantity, Defaults to 0'),
		CartonInnerQuantity: z
			.number()
			.nullable()
			.optional()
			.describe('Carton Inner Quantity, Defaults to 0'),
		UOM: z
			.string()
			.nullable()
			.describe(
				'Product Unit of Measure (A unit of measure with this name must exist in reference books under units)',
			),
		WeightUnits: z
			.string()
			.nullable()
			.optional()
			.describe('Unit of measure for unit weight. Available Values are values'),
		DimensionsUnits: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Unit of measure for unit length/width/height. Available Values are values',
			),
		Barcode: z.string().nullable().optional().describe('Product barcode'),
		MinimumBeforeReorder: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Minimum available product quantity for this product to appear on Reorder report/forms. Defaults to 0',
			),
		ReorderQuantity: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Default quantity to put into purchase order when reordering this product. Not applicable to reorder backordered form. Defaults to 0',
			),
		PriceTier1: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 1 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier2: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 2 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier3: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 3 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier4: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 4 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier5: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 5 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier6: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 6 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier7: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 7 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier8: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 8 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier9: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 9 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTier10: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 10 is selected in Sale Task. Up to 4 decimal places.',
			),
		PriceTiers: z
			.record(z.string(), z.number())
			.optional()
			.describe(
				"Object contains list with real price tier names and values for each listed price. This parameter is optional for specifying price. It's required if PriceTierN parameters are not specified.",
			),
		ShortDescription: z
			.string()
			.nullable()
			.optional()
			.describe('Multiline short description of the product'),
		Description: z
			.string()
			.nullable()
			.optional()
			.describe('Multiline description of the product'),
		InternalNote: z.string().nullable().optional().describe('Internal Note'),
		AdditionalAttribute1: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 1. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute2: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 2. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute3: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 3. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute4: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 4. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute5: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 5. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute6: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 6. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute7: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 7. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute8: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 8. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute9: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 9. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AdditionalAttribute10: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of the product’s additional attribute 10. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		AttributeSet: z
			.string()
			.nullable()
			.optional()
			.describe('Name of the product’s additional attribute set.'),
		DiscountRule: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Valid discount name (discount with this name must exist in Product Discounts reference book and should be active)',
			),
		Tags: z
			.string()
			.nullable()
			.optional()
			.describe('Comma delimited list of custom tags'),
		Status: z
			.string()
			.describe(
				'The only valid values are Active, Setup required and Deprecated',
			),
		StockLocator: z
			.string()
			.nullable()
			.optional()
			.describe('Location of this product in your warehouse'),
		COGSAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Account code of an active EXPENSE class account from Chart Of Accounts. Only applicable to products of type Stock and ignored for Service products.',
			),
		RevenueAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Account code of an active REVENUE class account from Chart Of Accounts',
			),
		ExpenseAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Account code of an active EXPENSE class account from Chart Of Accounts. Only applicable to products of type Stock and ignored for Service products.',
			),
		InventoryAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Account code of an active ASSET class account from Chart Of Accounts with Type not equal to FIXED or BANK. Only applicable to products of type Stock and ignored for Service products.',
			),
		PurchaseTaxRule: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Tax rule used for this product in Purchases. Tax Rule with this name must exist in Taxation Rules reference book and should be Active and have For Purchases flag set to “true” in API',
			),
		SaleTaxRule: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Tax rule used for this product in Sales. Tax Rule with this name must exist in Taxation Rules reference book and should be Active and have For Sales flag set to “true” in API',
			),
		Sellable: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Value for field I am selling this product on product page. Available values for this field: true, false. If value of field is not specified then true will be accepted by default.',
			),
		PickZones: z
			.string()
			.nullable()
			.optional()
			.describe('Comma delimited list of pick zones'),
		BillOfMaterial: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'true if this product can be assembled from components or disassembled to components or this product is a secondary unit of measure of base product.',
			),
		AutoAssembly: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'true if this product is a kit and should be autoassembled from components on sale order authorisation or this product is a secondary unit of measure of base product.',
			),
		AutoDisassembly: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'true if when receiving this product during purchase it should be automatically disassembled to components or this product is a secondary unit of measure of a base product.',
			),
		QuantityToProduce: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Specify how many products will be assembled as per Bill of Materials. Required if BillOfMaterial is true',
			),
		AssemblyInstructionURL: z
			.string()
			.nullable()
			.optional()
			.describe('Url to external resource describing assembly instruction.'),
		AssemblyCostEstimationMethod: z
			.string()
			.nullable()
			.optional()
			.describe('.Required if BillOfMaterial is true'),
		HSCode: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Specifies the HS Code used in the process of product export. It is a numeric value of minimum 6 digits.',
			),
		CountryOfOrigin: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Specifies the country of manufacture, production, design, or brand origin where a product comes from.',
			),
		CountryOfOriginCode: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Specifies the country code of manufacture, production, design, or brand origin where a product comes from.',
			),
		Suppliers: z.array(inProductSupplierModel).optional(),
		ReorderLevels: z.array(inReorderLevelModel).optional(),
		BillOfMaterialsProducts: z.array(inBillOfMaterialProductModel).optional(),
		BillOfMaterialsServices: z.array(inBillOfMaterialServiceModel).optional(),
		Movements: z.array(inProductMovementModel).optional(),
		Attachments: z.array(inAttachmentLineModel).optional(),
		CustomPrices: z
			.array(inProductPriceModel)
			.optional()
			.describe('Customer specific Product Prices.'),
	}),
});
const productsListAvailabilityInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	ID: z
		.string()
		.optional()
		.describe('Only return Product with the specific ID'),
	Name: z
		.string()
		.optional()
		.describe('Only return Products which name starts with the specific name'),
	Sku: z
		.string()
		.optional()
		.describe('Only return Products with the specific sku'),
	Location: z
		.string()
		.optional()
		.describe(
			'Returns products with stock information only for specified location name',
		),
	Batch: z
		.string()
		.optional()
		.describe(
			'Returns products with stock information only for specified batch/serial number',
		),
	Category: z
		.string()
		.optional()
		.describe(
			'Returns products with stock information only for specified product category name',
		),
	NonZeroProductsOnly: z.boolean().optional(),
});
const productsListAttachmentsInput = z.strictObject({
	ProductID: guid.describe('Returns attachments info of a particular product'),
});
const productsDeleteAttachmentInput = z.strictObject({
	ID: guid.describe('ID of Product Attachment to delete'),
});
const productSuppliersListInput = z.strictObject({
	productID: guid.describe('Return product suppliers of a particular Product'),
});
const productSuppliersCreateInput = z.strictObject({
	body: z.strictObject({
		ProductSuppliers: z.array(inProductSupplierRequestModel),
	}),
});
const productSuppliersUpdateInput = z.strictObject({
	body: z.strictObject({
		ProductSuppliers: z.array(inProductSupplierRequestModel),
	}),
});
const productSuppliersDeleteInput = z.strictObject({
	productID: guid.describe('Identifier of the Product'),
	supplierID: guid.describe('Identifier of a Supplier'),
});
const productFamiliesListInput = z.strictObject({
	ID: z
		.string()
		.optional()
		.describe('Returns stock info of a particular product (Default: null)'),
	Page: z.number().int().min(1).optional().describe('Page (Default: 1)'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100. (Default: 100)',
		),
	Name: z
		.string()
		.optional()
		.describe(
			'Only return products with product name containing specified name value (Default: null)',
		),
	SKU: z
		.string()
		.optional()
		.describe(
			'Only return products with product sku containing specified sku value (Default: null)',
		),
	ModifiedSince: moment
		.optional()
		.describe(
			'Only return Products modified since specified date (UTC time) in ISO 8601 format. (Default: null)',
		),
});
const productFamiliesCreateInput = z.strictObject({
	body: z.strictObject({
		Products: z
			.array(inProductFamilyProductLineModel)
			.optional()
			.describe('List of Products included in the Family.'),
		SKU: z
			.string()
			.nullable()
			.describe(
				'Must be unique. Product Family SKU, used to generate Product SKUs',
			),
		Name: z
			.string()
			.nullable()
			.describe('Product Family name, used to generate Product names'),
		Category: z.string().nullable().describe('Category name'),
		Brand: z.string().nullable().optional().describe('Brand name'),
		CostingMethod: z
			.string()
			.nullable()
			.describe(
				'Valid values: FIFO, Special - Batch, Special - Serial Number, FIFO - Serial Number, FIFO - Batch, FEFO - Batch, FEFO - Serial Number',
			),
		DefaultLocation: z
			.string()
			.nullable()
			.describe(
				'Name of the default Location for product family. (Location with this name must exist in Reference Books>Locations and Bins)',
			),
		UOM: z
			.string()
			.nullable()
			.describe(
				'Unit of Measure (Unit of measure with this name must exist in Reference Books > Units of Measure)',
			),
		MinimumBeforeReorder: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Minimum available product quantity for this product to appear on Reorder report/forms. Defaults to 0',
			),
		ReorderQuantity: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Default quantity to put into purchase order when reordering this product. Not applicable to reorder backordered form. Defaults to 0',
			),
		PriceTier1: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 1 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier2: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 2 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier3: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 3 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier4: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 4 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier5: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 5 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier6: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 6 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier7: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 7 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier8: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 8 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier9: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 9 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier10: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 10 is selected in Sale Task. Up to 4 decimal places',
			),
		ShortDescription: z
			.string()
			.nullable()
			.optional()
			.describe('Multiline short description of the product'),
		Description: z
			.string()
			.nullable()
			.optional()
			.describe('Multiline description of the product family'),
		AttributeSet: z
			.string()
			.nullable()
			.optional()
			.describe('Name of the product’s additional attribute set.'),
		DiscountRule: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Valid discount name (discount with this name must exist in Product Discounts reference book and should be active)',
			),
		Tags: z
			.string()
			.nullable()
			.optional()
			.describe('Comma delimited list of custom tags'),
		COGSAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Account code of an active EXPENSE class account from Chart Of Accounts.',
			),
		RevenueAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Account code of an active REVENUE class account from Chart Of Accounts.',
			),
		InventoryAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Account code of an active ASSET class account from Chart Of Accounts with Type not equal to FIXED or BANK.',
			),
		PurchaseTaxRule: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Tax rule used for this product in Purchases. Tax Rule with this name must exist in Reference Books> Taxation Rules and should be Active. Purchases flag needs to be set to true in API.',
			),
		SaleTaxRule: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Tax rule used for this product in Sales. Tax Rule with this name must exist in Reference Books > Taxation Rules and should be Active. Sales flag needs to be set to true in API.',
			),
		DropShipMode: z
			.string()
			.nullable()
			.optional()
			.describe(
				'One of these values: No Drop Ship, Optional Drop Ship, Always Drop Ship. Default value is No Drop Ship.',
			),
		Option1Name: z
			.string()
			.nullable()
			.describe(
				'Family Option 1 name. I.e. Size, Colour, etc. Defaults to Option 1',
			),
		Option2Name: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Family Option 2 name. I.e. Size, Colour, etc. Defaults to Option 1',
			),
		Option3Name: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Family Option 3 name. I.e. Size, Colour, etc. Defaults to Option 1',
			),
		LastModifiedOn: z.string().nullable().optional().describe('UTC Time'),
		Attachments: z.array(inAttachmentLineModel).optional(),
		HSCode: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Specifies the HS Codes used in the process of product export. It is a numeric value of minimum 6 digits.',
			),
		CountryOfOrigin: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Specifies the country of manufacture, production, design, or brand origin where a product comes from.',
			),
		CountryOfOriginCode: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Specifies the country code of manufacture, production, design, or brand origin where a product comes from.',
			),
	}),
});
const productFamiliesUpdateInput = z.strictObject({
	body: z.strictObject({
		Products: z
			.array(inProductFamilyProductLineModel)
			.optional()
			.describe('List of Products included in the Family.'),
		ID: guid.describe(
			'Unique ID. Ignored by POST action. Required for PUT action',
		),
		SKU: z
			.string()
			.nullable()
			.describe(
				'Must be unique. Product Family SKU, used to generate Product SKUs',
			),
		Name: z
			.string()
			.nullable()
			.describe('Product Family name, used to generate Product names'),
		Category: z.string().nullable().describe('Category name'),
		Brand: z.string().nullable().optional().describe('Brand name'),
		CostingMethod: z
			.string()
			.nullable()
			.describe(
				'Valid values: FIFO, Special - Batch, Special - Serial Number, FIFO - Serial Number, FIFO - Batch, FEFO - Batch, FEFO - Serial Number',
			),
		DefaultLocation: z
			.string()
			.nullable()
			.describe(
				'Name of the default Location for product family. (Location with this name must exist in Reference Books>Locations and Bins)',
			),
		UOM: z
			.string()
			.nullable()
			.describe(
				'Unit of Measure (Unit of measure with this name must exist in Reference Books > Units of Measure)',
			),
		MinimumBeforeReorder: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Minimum available product quantity for this product to appear on Reorder report/forms. Defaults to 0',
			),
		ReorderQuantity: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Default quantity to put into purchase order when reordering this product. Not applicable to reorder backordered form. Defaults to 0',
			),
		PriceTier1: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 1 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier2: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 2 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier3: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 3 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier4: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 4 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier5: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 5 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier6: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 6 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier7: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 7 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier8: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 8 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier9: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 9 is selected in Sale Task. Up to 4 decimal places',
			),
		PriceTier10: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Product Sale Price used when Price Tier 10 is selected in Sale Task. Up to 4 decimal places',
			),
		ShortDescription: z
			.string()
			.nullable()
			.optional()
			.describe('Multiline short description of the product'),
		Description: z
			.string()
			.nullable()
			.optional()
			.describe('Multiline description of the product family'),
		AttributeSet: z
			.string()
			.nullable()
			.optional()
			.describe('Name of the product’s additional attribute set.'),
		DiscountRule: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Valid discount name (discount with this name must exist in Product Discounts reference book and should be active)',
			),
		Tags: z
			.string()
			.nullable()
			.optional()
			.describe('Comma delimited list of custom tags'),
		COGSAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Account code of an active EXPENSE class account from Chart Of Accounts.',
			),
		RevenueAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Account code of an active REVENUE class account from Chart Of Accounts.',
			),
		InventoryAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Account code of an active ASSET class account from Chart Of Accounts with Type not equal to FIXED or BANK.',
			),
		PurchaseTaxRule: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Tax rule used for this product in Purchases. Tax Rule with this name must exist in Reference Books> Taxation Rules and should be Active. Purchases flag needs to be set to true in API.',
			),
		SaleTaxRule: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Tax rule used for this product in Sales. Tax Rule with this name must exist in Reference Books > Taxation Rules and should be Active. Sales flag needs to be set to true in API.',
			),
		DropShipMode: z
			.string()
			.nullable()
			.optional()
			.describe(
				'One of these values: No Drop Ship, Optional Drop Ship, Always Drop Ship. Default value is No Drop Ship.',
			),
		Option1Name: z
			.string()
			.nullable()
			.describe(
				'Family Option 1 name. I.e. Size, Colour, etc. Defaults to Option 1',
			),
		Option2Name: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Family Option 2 name. I.e. Size, Colour, etc. Defaults to Option 1',
			),
		Option3Name: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Family Option 3 name. I.e. Size, Colour, etc. Defaults to Option 1',
			),
		LastModifiedOn: z.string().nullable().optional().describe('UTC Time'),
		Attachments: z.array(inAttachmentLineModel).optional(),
		HSCode: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Specifies the HS Codes used in the process of product export. It is a numeric value of minimum 6 digits.',
			),
		CountryOfOrigin: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Specifies the country of manufacture, production, design, or brand origin where a product comes from.',
			),
		CountryOfOriginCode: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Specifies the country code of manufacture, production, design, or brand origin where a product comes from.',
			),
	}),
});
const productFamiliesListAttachmentsInput = z.strictObject({
	FamilyID: guid.describe(
		'Returns attachments info of a particular product family',
	),
});
const productFamiliesDeleteAttachmentInput = z.strictObject({
	ID: guid.describe('ID of Product Family Attachment to delete'),
});
const customPricesCreateInput = z.strictObject({
	body: z.strictObject({ CustomPrices: z.array(inProductPriceModel) }),
});
const customPricesUpdateInput = z.strictObject({
	body: z.strictObject({ CustomPrices: z.array(inProductPriceModel) }),
});
const customPricesDeleteInput = z.strictObject({
	productID: guid.describe(
		'Identifier of the Product whose Custom Price will be deleted',
	),
	customerID: guid.describe(
		'Identifier of a Customer whose Custom Price will be deleted',
	),
});
const priceTiersListInput = z.strictObject({});
const dealsListInput = z.strictObject({
	id: identifier
		.optional()
		.describe('Returns detailed info of a particular Product Deal'),
	page: z.number().int().min(1).optional().describe('Page (Default: 1)'),
	limit: z
		.number()
		.int()
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 25 (Default: 25)',
		),
	search: z
		.string()
		.optional()
		.describe(
			'Only return Product Deal that have the provided text in Name (Default: not set)',
		),
});
const dealsCreateInput = z.strictObject({
	body: z.strictObject({
		ID: z.string().nullable().optional(),
		Name: z.string().nullable().describe('Deal Name'),
		DateFrom: z.string().nullable().optional(),
		DateTo: z.string().nullable().optional(),
		IsActive: z.boolean().nullable().optional(),
		AllowCoupons: z.boolean().nullable().optional(),
		SingleCouponCodeUsage: z.boolean().nullable().optional(),
		CustomersGroup: z
			.string()
			.nullable()
			.optional()
			.describe('All, B2B, POS, Specified, CustomerTags'),
		CouponCodes: z.string().nullable().optional(),
		DealCustomers: z.array(inProductDealCustomerModel).optional(),
		DealCustomerTags: z.array(inProductDealTagModel).optional(),
		DealDiscounts: z.array(z.record(z.string(), z.json())).optional(),
	}),
});
const dealsUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ID: guid,
			Name: z.string().nullable().describe('Deal Name'),
			DateFrom: z.string().nullable().optional(),
			DateTo: z.string().nullable().optional(),
			IsActive: z.boolean().nullable().optional(),
			AllowCoupons: z.boolean().nullable().optional(),
			SingleCouponCodeUsage: z.boolean().nullable().optional(),
			CustomersGroup: z
				.string()
				.nullable()
				.optional()
				.describe('All, B2B, POS, Specified, CustomerTags'),
			CouponCodes: z.string().nullable().optional(),
			DealCustomers: z.array(inProductDealCustomerModel).optional(),
			DealCustomerTags: z.array(inProductDealTagModel).optional(),
			DealDiscounts: z.array(z.record(z.string(), z.json())).optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const discountsListInput = z.strictObject({
	id: identifier
		.optional()
		.describe('Returns detailed info of a particular Discount Rule'),
	page: z.number().int().min(1).optional().describe('Page (Default: 1)'),
	limit: z
		.number()
		.int()
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 25 (Default: 25)',
		),
	search: z
		.string()
		.optional()
		.describe(
			'Only return Discount Rules that have the provided text in Name (Default: not set)',
		),
});
const discountsCreateInput = z.strictObject({
	body: z.strictObject({ DiscountRules: z.array(inProductDiscountRuleModel) }),
});
const discountsUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ID: guid,
			Name: z.string().nullable().describe('Deal Name'),
			IsActive: z.boolean().nullable().optional(),
			Type: z
				.string()
				.nullable()
				.optional()
				.describe('Simple, QuantityBased, FreeShipping'),
			DiscountLines: z.array(inDiscountLineModel).optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const categoriesListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	Name: z
		.string()
		.optional()
		.describe('Only return product category that start with the specific name'),
});
const categoriesCreateInput = z.strictObject({
	body: z.strictObject({
		Name: z.string().nullable().describe('Category name for product'),
	}),
});
const categoriesUpdateInput = z.strictObject({
	body: z.strictObject({
		ID: guid.describe('Required for PUT, Ignored for POST operations'),
		Name: z.string().nullable().describe('Category name for product'),
	}),
});
const categoriesDeleteInput = z.strictObject({
	ID: guid.describe('ID of ProductCategories to Delete'),
});
const brandsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	Name: z
		.string()
		.optional()
		.describe('Only return brands that start with the specific name'),
});
const brandsCreateInput = z.strictObject({
	body: z.strictObject({ Name: z.string().nullable().describe('Brand name') }),
});
const brandsUpdateInput = z.strictObject({
	body: z.strictObject({
		ID: guid.describe('Required for PUT, Ignored for POST operations'),
		Name: z.string().nullable().describe('Brand name'),
	}),
});
const brandsDeleteInput = z.strictObject({
	ID: guid.describe('ID of Brand to Delete'),
});
const unitsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	Name: z
		.string()
		.optional()
		.describe('Only return units of measure that start with the specific name'),
});
const unitsCreateInput = z.strictObject({
	body: z.strictObject({
		Name: z.string().nullable().describe('Unit of Measure name'),
	}),
});
const unitsUpdateInput = z.strictObject({
	body: z.strictObject({
		ID: guid.describe('Required for PUT, Ignored for POST operations'),
		Name: z.string().nullable().describe('Unit of Measure name'),
	}),
});
const unitsDeleteInput = z.strictObject({
	ID: guid.describe('ID of Unit of Measure to Delete'),
});
const attributeSetsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	ID: z
		.string()
		.optional()
		.describe('Only return location with the specific ID'),
	Name: z
		.string()
		.optional()
		.describe('Only return locations that start with the specific name'),
});
const attributeSetsCreateInput = z.strictObject({
	body: z.strictObject({
		Name: z.string().nullable().describe('Attribute Set name'),
		Attribute1Name: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
			),
		Attribute2Name: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
			),
		Attribute3Name: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
			),
		Attribute4Name: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
			),
		Attribute5Name: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
			),
		Attribute6Name: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
			),
		Attribute7Name: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
			),
		Attribute8Name: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
			),
		Attribute9Name: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
			),
		Attribute10Name: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
			),
		Attribute1Type: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
			),
		Attribute2Type: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
			),
		Attribute3Type: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
			),
		Attribute4Type: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
			),
		Attribute5Type: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
			),
		Attribute6Type: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
			),
		Attribute7Type: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
			),
		Attribute8Type: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
			),
		Attribute9Type: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
			),
		Attribute10Type: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
			),
		Attribute1Values: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
			),
		Attribute2Values: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
			),
		Attribute3Values: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
			),
		Attribute4Values: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
			),
		Attribute5Values: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
			),
		Attribute6Values: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
			),
		Attribute7Values: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
			),
		Attribute8Values: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
			),
		Attribute9Values: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
			),
		Attribute10Values: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
			),
	}),
});
const attributeSetsUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ID: guid.describe(
				'Required for PUT and DELETE, Ignored for POST operations',
			),
			Name: z.string().nullable().describe('Attribute Set name'),
			Attribute1Name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
				),
			Attribute2Name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
				),
			Attribute3Name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
				),
			Attribute4Name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
				),
			Attribute5Name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
				),
			Attribute6Name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
				),
			Attribute7Name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
				),
			Attribute8Name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
				),
			Attribute9Name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
				),
			Attribute10Name: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute name. # - int(1-10). Attribute1Name is required for POST, PUT.',
				),
			Attribute1Type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
				),
			Attribute2Type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
				),
			Attribute3Type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
				),
			Attribute4Type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
				),
			Attribute5Type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
				),
			Attribute6Type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
				),
			Attribute7Type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
				),
			Attribute8Type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
				),
			Attribute9Type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
				),
			Attribute10Type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute type. # - int(1-10). Attribute1Type is required for POST, PUT. Available values are Not used, Text, Checkbox, List, Date, Numeric.',
				),
			Attribute1Values: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
				),
			Attribute2Values: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
				),
			Attribute3Values: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
				),
			Attribute4Values: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
				),
			Attribute5Values: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
				),
			Attribute6Values: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
				),
			Attribute7Values: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
				),
			Attribute8Values: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
				),
			Attribute9Values: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
				),
			Attribute10Values: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Attribute Set attribute values. Delimiter ",". # - int(1-10). Attribute1Values is required for POST, PUT.',
				),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const attributeSetsDeleteInput = z.strictObject({
	ID: guid.describe('ID of Location to Delete'),
});
const locationsListInput = z.strictObject({
	ID: z
		.string()
		.optional()
		.describe('Only return location that with the specific ID'),
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	Deprecated: z
		.boolean()
		.optional()
		.describe('Only return deprecated locations'),
	Name: z
		.string()
		.optional()
		.describe('Only return locations that start with the specific name'),
});
const locationsCreateInput = z.strictObject({
	body: z.strictObject({
		Name: z.string().nullable().describe('Location name'),
		Deprecated: z
			.boolean()
			.nullable()
			.optional()
			.describe('Points that location is deprecated'),
		Bins: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('Array (ID, Name) with related Bins'),
		FixedAssetsLocation: z
			.boolean()
			.nullable()
			.optional()
			.describe('Points that location is used as Fixed Asset'),
		ParentID: z
			.string()
			.nullable()
			.optional()
			.describe('Parent ID (used for Bins)'),
		ReferenceCount: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Reference linked to current location'),
		AddressLine1: z.string().nullable().optional().describe('Address line'),
		AddressLine2: z
			.string()
			.nullable()
			.optional()
			.describe('Address line second'),
		AddressCitySuburb: z.string().nullable().optional().describe('City suburb'),
		AddressStateProvince: z
			.string()
			.nullable()
			.optional()
			.describe('State province'),
		AddressZipPostCode: z
			.string()
			.nullable()
			.optional()
			.describe('Zip post code'),
		AddressCountry: z.string().nullable().optional().describe('Country'),
		PickZones: z.string().nullable().optional().describe('Pick zones'),
		IsShopfloor: z
			.boolean()
			.nullable()
			.optional()
			.describe('Points that location is shopfloor'),
		IsCoMan: z
			.boolean()
			.nullable()
			.optional()
			.describe('Points that location is location of co-manufacturer'),
		IsStaging: z
			.boolean()
			.nullable()
			.optional()
			.describe('Points that location is staging. It is used only for Bins.'),
	}),
});
const locationsUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ID: guid.describe(
				'Required for PUT and DELETE, Ignored for POST operations',
			),
			Name: z.string().nullable().describe('Location name'),
			IsDefault: z
				.boolean()
				.nullable()
				.optional()
				.describe('Points that location is used as default'),
			Deprecated: z
				.boolean()
				.nullable()
				.optional()
				.describe('Points that location is deprecated'),
			Bins: z
				.array(z.string())
				.nullable()
				.optional()
				.describe('Array (ID, Name) with related Bins'),
			FixedAssetsLocation: z
				.boolean()
				.nullable()
				.optional()
				.describe('Points that location is used as Fixed Asset'),
			ParentID: z
				.string()
				.nullable()
				.optional()
				.describe('Parent ID (used for Bins)'),
			ReferenceCount: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Reference linked to current location'),
			AddressLine1: z.string().nullable().optional().describe('Address line'),
			AddressLine2: z
				.string()
				.nullable()
				.optional()
				.describe('Address line second'),
			AddressCitySuburb: z
				.string()
				.nullable()
				.optional()
				.describe('City suburb'),
			AddressStateProvince: z
				.string()
				.nullable()
				.optional()
				.describe('State province'),
			AddressZipPostCode: z
				.string()
				.nullable()
				.optional()
				.describe('Zip post code'),
			AddressCountry: z.string().nullable().optional().describe('Country'),
			PickZones: z.string().nullable().optional().describe('Pick zones'),
			IsShopfloor: z
				.boolean()
				.nullable()
				.optional()
				.describe('Points that location is shopfloor'),
			IsCoMan: z
				.boolean()
				.nullable()
				.optional()
				.describe('Points that location is location of co-manufacturer'),
			IsStaging: z
				.boolean()
				.nullable()
				.optional()
				.describe('Points that location is staging. It is used only for Bins.'),
			AllowReorder: z.boolean().optional(),
			IsDeprecated: z.boolean().optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const locationsDeleteInput = z.strictObject({
	ID: guid.describe('ID of Location to Delete'),
});
const carriersListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	CarrierID: z
		.string()
		.optional()
		.describe('Only return Carrier with the specific CarrierID'),
	Description: z
		.string()
		.optional()
		.describe('Only return Carriers that start with the specific Description'),
});
const carriersCreateInput = z.strictObject({
	body: z.strictObject({
		Description: z.string().nullable().describe('Name of Carrier.'),
	}),
});
const carriersUpdateInput = z.strictObject({
	body: z.strictObject({
		CarrierID: guid.describe('Unique Carrier ID.'),
		Description: z.string().nullable().describe('Name of Carrier.'),
	}),
});
const carriersDeleteInput = z.strictObject({
	ID: guid.describe('ID of Carrier to Delete'),
});
const paymentTermsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	ID: z
		.string()
		.optional()
		.describe('Only return Payment Term with the specific ID'),
	Name: z
		.string()
		.optional()
		.describe('Only return Payment Terms that start with the specific Name'),
	Method: z
		.string()
		.optional()
		.describe('Only return Payment Terms with the specific Method'),
	IsActive: z
		.boolean()
		.optional()
		.describe('Only return Payment Terms which are marked as active.'),
	IsDefault: z
		.boolean()
		.optional()
		.describe('Only return Payment Terms which are marked as default.'),
});
const paymentTermsCreateInput = z.strictObject({
	body: z.strictObject({
		Name: z.string().nullable().describe('Name of Payment Term.'),
		Duration: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Minimum Payment Term duration in days'),
		Method: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Method of Payment Term. Should be one of the following values: number of days, day of next month, last day of next month, days since the end of the month',
			),
		IsActive: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Points that Payment Term is Active. True as default for POST.',
			),
	}),
});
const paymentTermsUpdateInput = z.strictObject({
	body: z.strictObject({
		ID: guid.describe('Unique Payment Term ID.'),
		Name: z.string().nullable().describe('Name of Payment Term.'),
		Duration: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Minimum Payment Term duration in days'),
		Method: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Method of Payment Term. Should be one of the following values: number of days, day of next month, last day of next month, days since the end of the month',
			),
		IsActive: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Points that Payment Term is Active. True as default for POST.',
			),
		IsDefault: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Points that Payment Term is Default. False as default for POST.',
			),
	}),
});
const paymentTermsDeleteInput = z.strictObject({
	ID: guid.describe('ID of Payment Term to Delete'),
});
const taxesListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	ID: z.string().optional().describe('Only the tax rule with this ID.'),
	Name: z.string().optional().describe('Only the tax rule with this Name.'),
	IsActive: z
		.boolean()
		.optional()
		.describe('Only return ACTIVE taxation rules'),
	IsTaxForSale: z
		.boolean()
		.optional()
		.describe('Only return taxation rules which are applicable for Sales'),
	IsTaxForPurchase: z
		.boolean()
		.optional()
		.describe('Only return taxation rules which are applicable for Purchase'),
	Account: z
		.string()
		.optional()
		.describe('Only return taxation rules linked to specific account'),
});
const taxesCreateInput = z.strictObject({
	body: z.strictObject({
		Name: z.string().nullable().describe('Tax name'),
		Account: z
			.string()
			.nullable()
			.describe(
				'ChartOfAccount Code with Class == LIABILITY && Status == ACTIVE',
			),
		IsActive: z.boolean().describe('Points that tax is Active'),
		TaxInclusive: z
			.boolean()
			.nullable()
			.describe('Points that tax is Inclusive'),
		IsTaxForSale: z
			.boolean()
			.nullable()
			.optional()
			.describe('Points that tax is used for Sale'),
		IsTaxForPurchase: z
			.boolean()
			.nullable()
			.optional()
			.describe('Points that tax is used for Purchase'),
		Components: z.array(inTaxComponentModel).optional(),
	}),
});
const taxesUpdateInput = z.strictObject({
	body: z.strictObject({
		ID: guid.describe('Unique ID'),
		Name: z.string().nullable().describe('Tax name'),
		Account: z
			.string()
			.nullable()
			.describe(
				'ChartOfAccount Code with Class == LIABILITY && Status == ACTIVE',
			),
		IsActive: z.boolean().describe('Points that tax is Active'),
		TaxInclusive: z
			.boolean()
			.nullable()
			.describe('Points that tax is Inclusive'),
		IsTaxForSale: z
			.boolean()
			.nullable()
			.optional()
			.describe('Points that tax is used for Sale'),
		IsTaxForPurchase: z
			.boolean()
			.nullable()
			.optional()
			.describe('Points that tax is used for Purchase'),
		Components: z.array(inTaxComponentModel).optional(),
	}),
});
const accountsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	Code: z
		.string()
		.optional()
		.describe('Only return accounts with the specific code'),
	Name: z
		.string()
		.optional()
		.describe('Only return accounts that start with the specific name'),
	Class: z
		.string()
		.optional()
		.describe('Only return Accounts with the specific class'),
	Type: z
		.string()
		.optional()
		.describe('Only return accounts with the specific type'),
	Status: z
		.string()
		.optional()
		.describe('Only return accounts with the specific status'),
});
const accountsCreateInput = z.strictObject({
	body: z.strictObject({
		Code: z.string().nullable().describe('Unique code of Account'),
		Name: z.string().nullable().describe('Account name'),
		Type: z
			.string()
			.describe(
				'Should be one of the following values: BANK, CURRLIAB, LIABILITY, TERMLIA, PAYGLIABILITY, SUPERANNUATIONLIABILITY, WAGESPAYABLELIABILITY',
			),
		Status: z.string().describe('Account status'),
		Description: z
			.string()
			.nullable()
			.optional()
			.describe('Account description'),
		Class: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Should be one of the following values: ASSET, LIABILITY, EXPENSE, EQUITY, REVENUE',
			),
		SystemAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Read-only for PUT. For POST requests, the user may optionally provide a value for either SystemAccount or SystemAccountCode. If both fields are provided, the account code and name must correspond to the same account.',
			),
		SystemAccountCode: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Read-only for PUT. Should be one of the following values: BANKCURRENCYGAIN, CREDITORS, DEBTORS, GST, GSTONIMPORTS, HISTORICAL, REALISEDCURRENCYGAIN, RETAINEDEARNINGS, ROUNDING, TRACKINGTRANSFERS, UNPAIDEXPCLM, UNREALISEDCURRENCYGAIN, WAGEPAYABLES".',
			),
		ForPayments: z
			.union([z.string(), z.boolean()])
			.nullable()
			.optional()
			.describe('Account status'),
		Bank: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Name of the Bank. Only for PUT and POST. Required if Account Type is BANK.',
			),
		BankAccountNumber: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Bank Account Number. Only for PUT and POST. Required if Account Type is BANK.',
			),
	}),
});
const accountsUpdateInput = z.strictObject({
	body: z.strictObject({
		Code: z.string().nullable().describe('Unique code of Account'),
		Name: z.string().nullable().describe('Account name'),
		Type: z
			.string()
			.describe(
				'Should be one of the following values: BANK, CURRLIAB, LIABILITY, TERMLIA, PAYGLIABILITY, SUPERANNUATIONLIABILITY, WAGESPAYABLELIABILITY',
			),
		Status: z.string().describe('Account status'),
		Description: z
			.string()
			.nullable()
			.optional()
			.describe('Account description'),
		Class: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Should be one of the following values: ASSET, LIABILITY, EXPENSE, EQUITY, REVENUE',
			),
		ForPayments: z
			.union([z.string(), z.boolean()])
			.nullable()
			.optional()
			.describe('Account status'),
		Bank: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Name of the Bank. Only for PUT and POST. Required if Account Type is BANK.',
			),
		BankAccountNumber: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Bank Account Number. Only for PUT and POST. Required if Account Type is BANK.',
			),
	}),
});
const accountsDeleteInput = z.strictObject({
	Code: z.string().describe('Code of account to Delete'),
});
const bankAccountsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	ID: z
		.string()
		.optional()
		.describe('Only return accounts with the specific code'),
	Name: z
		.string()
		.optional()
		.describe('Only return accounts that start with the specific name'),
	Bank: z
		.string()
		.optional()
		.describe('Only return accounts with the specific bank'),
});
const fixedAssetTypesListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	ID: z
		.string()
		.optional()
		.describe('Only return Fixed Asset Type with the specific ID'),
	Name: z
		.string()
		.optional()
		.describe('Only return accounts that start with the specific name'),
});
const fixedAssetTypesCreateInput = z.strictObject({
	body: z.strictObject({
		FixedAssetTypeID: z.string().nullable().optional().describe('Unique ID'),
		Name: z.string().nullable().describe('Fixed Asset Type name'),
		DepreciationMethod: z
			.string()
			.nullable()
			.describe(
				"Should be one of the following values: No Depreciation, Straight Line, Declining Balance, Declining Balance (150%), Declining Balance (200%), Sum of the Years' Digits, Full Depreciation at Purchase",
			),
		AveragingMethod: z
			.string()
			.nullable()
			.describe(
				'Should be one of the following values: Full Month, Actual Days',
			),
		Rate: z
			.number()
			.nullable()
			.describe('Rate (%). Unable to set if Effective Life attribute is set'),
		EffectiveLife: z
			.number()
			.nullable()
			.optional()
			.describe('Effective Life (Yrs). Unable to set if Rate attribute is set'),
		AssetAccountCode: z
			.union([z.number(), z.string()])
			.nullable()
			.describe(
				'ChartOfAccount Code with Type == FIXED && Class == ASSET && Status == ACTIVE',
			),
		AccumulatedDepreciationAccountCode: z
			.string()
			.nullable()
			.describe(
				'ChartOfAccount Code with Type == FIXED && Class == ASSET && Status == ACTIVE',
			),
		DepreciationExpenseAccountCode: z.string().nullable().optional(),
	}),
});
const fixedAssetTypesUpdateInput = z.strictObject({
	body: z
		.strictObject({
			FixedAssetTypeID: guid.describe('Unique ID'),
			Name: z.string().nullable().describe('Fixed Asset Type name'),
			DepreciationMethod: z
				.string()
				.nullable()
				.describe(
					"Should be one of the following values: No Depreciation, Straight Line, Declining Balance, Declining Balance (150%), Declining Balance (200%), Sum of the Years' Digits, Full Depreciation at Purchase",
				),
			AveragingMethod: z
				.string()
				.nullable()
				.describe(
					'Should be one of the following values: Full Month, Actual Days',
				),
			Rate: z
				.number()
				.nullable()
				.describe('Rate (%). Unable to set if Effective Life attribute is set'),
			EffectiveLife: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Effective Life (Yrs). Unable to set if Rate attribute is set',
				),
			AssetAccountCode: z
				.union([z.number(), z.string()])
				.nullable()
				.describe(
					'ChartOfAccount Code with Type == FIXED && Class == ASSET && Status == ACTIVE',
				),
			AccumulatedDepreciationAccountCode: z
				.string()
				.nullable()
				.describe(
					'ChartOfAccount Code with Type == FIXED && Class == ASSET && Status == ACTIVE',
				),
			DepreciationExpenseAccountCode: z.string().nullable().optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const templatesListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	Type: z
		.string()
		.optional()
		.describe('Only return templates with the specific Type'),
	Name: z
		.string()
		.optional()
		.describe('Only return templates with the specific Name'),
});
const transactionsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page (Default: 1)'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100. (Default: 100)',
		),
	FromDate: moment
		.optional()
		.describe(
			'Only return Transactions with EffectiveDate more than FromDate (Default: null)',
		),
	ToDate: moment
		.optional()
		.describe(
			'Only return Transactions with EffectiveDate less than ToDate (Default: null)',
		),
	Account: z
		.string()
		.optional()
		.describe(
			'Only return Transactions filtered by debit or credit account code (Default: null)',
		),
});
const shipZonesListInput = z.strictObject({
	id: identifier
		.optional()
		.describe('Returns detailed info of a particular Shipping zone'),
	page: z.number().int().min(1).optional().describe('Page (Default: 1)'),
	limit: z
		.number()
		.int()
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 25 (Default: 25)',
		),
	search: z
		.string()
		.optional()
		.describe(
			'Only return Shipping Zones that have the provided text in Name (Default: not set)',
		),
});
const shipZonesCreateInput = z.strictObject({
	body: z.strictObject({
		ZoneID: z.string().nullable().optional(),
		Name: z.string().nullable(),
		IsRestZone: z.boolean().nullable(),
		PricesInclTax: z.boolean().nullable(),
		Negative: z.boolean().nullable(),
		DefaultShippingCost: z.number().nullable().optional(),
		TaxRuleID: guid,
		TaxRuleName: z.string().nullable().optional(),
		AppliesTo: z.array(inShipZoneAppliesToModel).optional(),
		Conditions: z.array(z.record(z.string(), z.json())).optional(),
	}),
});
const shipZonesUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ZoneID: guid,
			Name: z.string().nullable(),
			IsRestZone: z.boolean().nullable().optional(),
			PricesInclTax: z.boolean().nullable().optional(),
			Negative: z.boolean().nullable().optional(),
			DefaultShippingCost: z.number().nullable().optional(),
			TaxRuleID: z.string().nullable().optional(),
			TaxRuleName: z.string().nullable().optional(),
			AppliesTo: z.array(inShipZoneAppliesToModel).optional(),
			Conditions: z.array(z.record(z.string(), z.json())).optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const shipZonesDeleteInput = z.strictObject({
	shipZoneID: guid.describe('ID of Ship Zone to delete'),
});
const shipZonesIsEnabledInput = z.strictObject({});
const shipZonesSetEnabledInput = z.strictObject({
	body: z.strictObject({ IsEnabled: z.boolean() }),
});
const salesListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	Search: z
		.string()
		.optional()
		.describe(
			'Only return sales with search value contained in one of these fields: OrderNumber, Status, Customer, invoiceNumber, CustomerReference, CreditNoteNumber',
		),
	CreatedSince: moment
		.optional()
		.describe(
			'Only return sales created after specified date. Date must follow ISO 8601 format.',
		),
	UpdatedSince: moment
		.optional()
		.describe(
			'Only return sales changed after specified date. Date must follow ISO 8601 format.',
		),
	UpdatedUntil: moment
		.optional()
		.describe(
			'Only return sales changed before specified date. Date must follow ISO 8601 format.',
		),
	ShipBy: moment
		.optional()
		.describe(
			'Only return sales with Ship By date on or before specified date, with not authorised Shipment. Date must follow ISO 8601 format.',
		),
	QuoteStatus: z
		.string()
		.optional()
		.describe('Only return sales with specified quote status'),
	OrderStatus: z
		.string()
		.optional()
		.describe('Only return sales with specified order status'),
	CombinedPickStatus: z
		.string()
		.optional()
		.describe('Only return sales with specified CombinedPickingStatus'),
	CombinedPackStatus: z
		.string()
		.optional()
		.describe('Only return sales with specified CombinedPackingStatus'),
	CombinedShippStatus: z
		.string()
		.optional()
		.describe(
			'Only return sales whose combined shipping status equals this value. CombinedShippingStatus is the same filter.',
		),
	CombinedShippingStatus: z
		.string()
		.optional()
		.describe('Only return sales with specified CombinedShippingStatus'),
	CombinedInvoiceStatus: z
		.string()
		.optional()
		.describe('Only return sales with specified CombinedInvoiceStatus'),
	CreditNoteStatus: z
		.string()
		.optional()
		.describe('Only return sales with specified credit note status'),
	ExternalID: z
		.string()
		.optional()
		.describe('Only return sales with specified External ID'),
	Status: z
		.string()
		.optional()
		.describe('Only return sales with specified sale status'),
	ReadyForShipping: z
		.boolean()
		.optional()
		.describe(
			"Only return sales with 'Authorised' pack and not 'Authorised' shipping",
		),
	CustomerID: z
		.string()
		.optional()
		.describe('Only return sales with specified Customer ID'),
	OrderLocationID: z
		.string()
		.optional()
		.describe('Only return sales with specified Order Location ID'),
});
const salesGetInput = z.strictObject({
	ID: guid.describe('Returns detailed info of a particular sale'),
	CombineAdditionalCharges: z
		.boolean()
		.optional()
		.describe("Show additional charges in 'Lines' array (Default = false)"),
	HideInventoryMovements: z
		.boolean()
		.optional()
		.describe('Hide inventory movements (Default = false)'),
	IncludeTransactions: z
		.boolean()
		.optional()
		.describe('Show related transactions (Default = false)'),
	CountryFormat: z
		.string()
		.optional()
		.describe(
			'Return Country Names or Country Codes. Can be Regular, Code2 or Code (Default = Regular)',
		),
});
const salesCreateInput = z.strictObject({
	body: z
		.strictObject({
			Customer: z
				.string()
				.nullable()
				.optional()
				.describe('Customer name. Required if CustomerID not provided'),
			CustomerID: z
				.string()
				.nullable()
				.optional()
				.describe('Customer identifier'),
			Contact: z
				.string()
				.nullable()
				.optional()
				.describe('Customer Contact name'),
			Phone: z
				.string()
				.nullable()
				.optional()
				.describe('Customer Contact phone'),
			Email: z
				.string()
				.nullable()
				.optional()
				.describe('Customer Contact email'),
			DefaultAccount: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Account code used by default for invoice lines when no revenue account is defined on Product. By default it is equal to Customer Sale account',
				),
			SkipQuote: z
				.union([z.boolean(), z.string()])
				.nullable()
				.optional()
				.describe('True if there is no quote in the sale'),
			BillingAddress: inAddressModel
				.optional()
				.describe('Sale Billing address'),
			ShippingAddress: inSaleShippingAddressModel
				.optional()
				.describe('Sale Shipping address'),
			ShippingNotes: z
				.string()
				.nullable()
				.optional()
				.describe('Shipping Notes'),
			TaxRule: z
				.string()
				.nullable()
				.optional()
				.describe('Default Tax Rule name selected for Sale'),
			TaxInclusive: z
				.union([z.boolean(), z.string()])
				.nullable()
				.optional()
				.describe('true if inclusive'),
			Terms: z.string().nullable().optional().describe('Payment terms name'),
			PriceTier: z
				.string()
				.nullable()
				.optional()
				.describe('Price Tier name selected for Sale'),
			ShipBy: z
				.string()
				.nullable()
				.optional()
				.describe('Date when shipment is due'),
			Location: z
				.string()
				.nullable()
				.describe('Default location to pick stock from'),
			SaleOrderDate: z
				.string()
				.nullable()
				.optional()
				.describe('Date when task was created'),
			LastModifiedOn: z.string().nullable().optional().describe('UTC Time'),
			Note: z.string().nullable().optional().describe('Custom Sale note'),
			CustomerReference: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Reference number used by customer to identify this sale. Could be a purchase order number generated by customer.',
				),
			CurrencyRate: z
				.union([z.number(), z.string()])
				.nullable()
				.optional()
				.describe(
					'Conversion Rate expressed as number of Base currency units for one Customer currency unit. Required if Customer currency is different from base currency.',
				),
			SalesRepresentative: z
				.string()
				.nullable()
				.optional()
				.describe('Sales representative name'),
			Carrier: z
				.string()
				.nullable()
				.optional()
				.describe('Name of Carrier/shipping method'),
			ExternalID: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Custom field that is only available in API and allows to set arbitrary value for the sale for later search and any custom logic',
				),
			AdditionalAttributes: inAdditionalAttributeModel
				.optional()
				.describe('Sale Additional Attributes'),
			SaleType: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Available only for POST method. Type of sale, available values are Simple, Advanced',
				),
		})
		.refine((v) => Boolean(v.CustomerID || v.Customer), {
			path: ['CustomerID'],
			message: 'Send CustomerID or Customer',
		}),
});
const salesUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ID: guid.describe('Unique Cin7 Core Sale ID. Required for PUT'),
			Customer: z
				.string()
				.nullable()
				.optional()
				.describe('Customer name. Required if CustomerID not provided'),
			CustomerID: z
				.string()
				.nullable()
				.optional()
				.describe('Customer identifier'),
			Contact: z
				.string()
				.nullable()
				.optional()
				.describe('Customer Contact name'),
			Phone: z
				.string()
				.nullable()
				.optional()
				.describe('Customer Contact phone'),
			Email: z
				.string()
				.nullable()
				.optional()
				.describe('Customer Contact email'),
			DefaultAccount: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Account code used by default for invoice lines when no revenue account is defined on Product. By default it is equal to Customer Sale account',
				),
			SkipQuote: z
				.union([z.boolean(), z.string()])
				.nullable()
				.optional()
				.describe('True if there is no quote in the sale'),
			BillingAddress: inAddressModel
				.optional()
				.describe('Sale Billing address'),
			ShippingAddress: inSaleShippingAddressModel
				.optional()
				.describe('Sale Shipping address'),
			ShippingNotes: z
				.string()
				.nullable()
				.optional()
				.describe('Shipping Notes'),
			TaxRule: z
				.string()
				.nullable()
				.optional()
				.describe('Default Tax Rule name selected for Sale'),
			TaxInclusive: z
				.union([z.boolean(), z.string()])
				.nullable()
				.optional()
				.describe('true if inclusive'),
			Terms: z.string().nullable().optional().describe('Payment terms name'),
			PriceTier: z
				.string()
				.nullable()
				.optional()
				.describe('Price Tier name selected for Sale'),
			ShipBy: z
				.string()
				.nullable()
				.optional()
				.describe('Date when shipment is due'),
			Location: z
				.string()
				.nullable()
				.describe('Default location to pick stock from'),
			SaleOrderDate: z
				.string()
				.nullable()
				.optional()
				.describe('Date when task was created'),
			LastModifiedOn: z.string().nullable().optional().describe('UTC Time'),
			Note: z.string().nullable().optional().describe('Custom Sale note'),
			CustomerReference: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Reference number used by customer to identify this sale. Could be a purchase order number generated by customer.',
				),
			CurrencyRate: z
				.union([z.number(), z.string()])
				.nullable()
				.optional()
				.describe(
					'Conversion Rate expressed as number of Base currency units for one Customer currency unit. Required if Customer currency is different from base currency.',
				),
			SalesRepresentative: z
				.string()
				.nullable()
				.optional()
				.describe('Sales representative name'),
			Carrier: z
				.string()
				.nullable()
				.optional()
				.describe('Name of Carrier/shipping method'),
			ExternalID: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Custom field that is only available in API and allows to set arbitrary value for the sale for later search and any custom logic',
				),
			AdditionalAttributes: inAdditionalAttributeModel
				.optional()
				.describe('Sale Additional Attributes'),
			SaleType: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Available only for POST method. Type of sale, available values are Simple, Advanced',
				),
			AutoPickPackShipMode: z.string().nullable().optional(),
			BaseCurrency: z.string().optional(),
			CustomerCurrency: z.string().optional(),
			TaxCalculation: z.string().optional(),
			COGSAmount: z.number().optional(),
			Status: z.string().optional(),
			CombinedPickingStatus: z.string().optional(),
			CombinedPackingStatus: z.string().optional(),
			CombinedShippingStatus: z.string().optional(),
			FulFilmentStatus: z.string().optional(),
			CombinedInvoiceStatus: z.string().optional(),
			CombinedPaymentStatus: z.string().optional(),
			CombinedTrackingNumbers: z.string().optional(),
			ServiceOnly: z.boolean().optional(),
			Type: z.string().optional(),
			SourceChannel: z.string().optional(),
			Quote: z
				.strictObject({
					Memo: z.string().optional(),
					Status: z.string().optional(),
					Prepayments: z.array(z.json()).optional(),
					Lines: z
						.array(
							z.strictObject({
								ProductID: z.string().optional(),
								SKU: z.string().optional(),
								Name: z.string().optional(),
								Quantity: z.number().optional(),
								Price: z.number().optional(),
								Discount: z.number().optional(),
								Tax: z.number().optional(),
								AverageCost: z.number().optional(),
								TaxRule: z.string().optional(),
								Comment: z.string().optional(),
								Total: z.number().optional(),
								ProductLength: z.number().optional(),
								ProductWidth: z.number().optional(),
								ProductHeight: z.number().optional(),
								ProductWeight: z.number().optional(),
								WeightUnits: z.string().optional(),
								DimensionsUnits: z.string().optional(),
								ProductCustomField1: z.json().optional(),
								ProductCustomField2: z.json().optional(),
								ProductCustomField3: z.json().optional(),
								ProductCustomField4: z.json().optional(),
								ProductCustomField5: z.json().optional(),
								ProductCustomField6: z.json().optional(),
								ProductCustomField7: z.json().optional(),
								ProductCustomField8: z.json().optional(),
								ProductCustomField9: z.json().optional(),
								ProductCustomField10: z.json().optional(),
							}),
						)
						.optional(),
					AdditionalCharges: z
						.array(
							z.strictObject({
								Description: z.string().optional(),
								Price: z.number().optional(),
								Quantity: z.number().optional(),
								Discount: z.number().optional(),
								Tax: z.number().optional(),
								Total: z.number().optional(),
								TaxRule: z.string().optional(),
								Comment: z.string().optional(),
							}),
						)
						.optional(),
					TotalBeforeTax: z.number().optional(),
					Tax: z.number().optional(),
					Total: z.number().optional(),
				})
				.optional(),
			Order: z
				.strictObject({
					SaleOrderNumber: z.string().optional(),
					Memo: z.string().optional(),
					Status: z.string().optional(),
					Lines: z
						.array(
							z.strictObject({
								ProductID: z.string().optional(),
								SKU: z.string().optional(),
								Name: z.string().optional(),
								Quantity: z.number().optional(),
								Price: z.number().optional(),
								Discount: z.number().optional(),
								Tax: z.number().optional(),
								AverageCost: z.number().optional(),
								TaxRule: z.string().optional(),
								Comment: z.string().optional(),
								DropShip: z.boolean().optional(),
								Backorder: z.boolean().optional(),
								BackorderQuantity: z.number().optional(),
								Total: z.number().optional(),
								ProductLength: z.number().optional(),
								ProductWidth: z.number().optional(),
								ProductHeight: z.number().optional(),
								ProductWeight: z.number().optional(),
								WeightUnits: z.string().optional(),
								DimensionsUnits: z.string().optional(),
								ProductCustomField1: z.json().optional(),
								ProductCustomField2: z.json().optional(),
								ProductCustomField3: z.json().optional(),
								ProductCustomField4: z.json().optional(),
								ProductCustomField5: z.json().optional(),
								ProductCustomField6: z.json().optional(),
								ProductCustomField7: z.json().optional(),
								ProductCustomField8: z.json().optional(),
								ProductCustomField9: z.json().optional(),
								ProductCustomField10: z.json().optional(),
							}),
						)
						.optional(),
					AdditionalCharges: z
						.array(
							z.strictObject({
								Description: z.string().optional(),
								Price: z.number().optional(),
								Quantity: z.number().optional(),
								Discount: z.number().optional(),
								Tax: z.number().optional(),
								Total: z.number().optional(),
								TaxRule: z.string().optional(),
								Comment: z.string().optional(),
							}),
						)
						.optional(),
					TotalBeforeTax: z.number().optional(),
					Tax: z.number().optional(),
					Total: z.number().optional(),
				})
				.optional(),
			Fulfilments: z
				.array(
					z.strictObject({
						TaskID: z.string().optional(),
						FulfillmentNumber: z.number().optional(),
						LinkedInvoiceNumber: z.string().optional(),
						FulFilmentStatus: z.string().optional(),
						Pick: z
							.strictObject({
								Status: z.string().optional(),
								Lines: z
									.array(
										z.strictObject({
											ProductID: z.string().optional(),
											SKU: z.string().optional(),
											Name: z.string().optional(),
											Location: z.string().optional(),
											LocationID: z.string().optional(),
											Quantity: z.number().optional(),
											BatchSN: z.string().optional(),
											ExpiryDate: z.string().optional(),
											ProductLength: z.number().optional(),
											ProductWidth: z.number().optional(),
											ProductHeight: z.number().optional(),
											ProductWeight: z.number().optional(),
											WeightUnits: z.string().optional(),
											DimensionsUnits: z.string().optional(),
											ProductCustomField1: z.json().optional(),
											ProductCustomField2: z.json().optional(),
											ProductCustomField3: z.json().optional(),
											ProductCustomField4: z.json().optional(),
											ProductCustomField5: z.json().optional(),
											ProductCustomField6: z.json().optional(),
											ProductCustomField7: z.json().optional(),
											ProductCustomField8: z.json().optional(),
											ProductCustomField9: z.json().optional(),
											ProductCustomField10: z.json().optional(),
										}),
									)
									.optional(),
							})
							.optional(),
						Pack: z
							.strictObject({
								Status: z.string().optional(),
								Lines: z
									.array(
										z.strictObject({
											ProductID: z.string().optional(),
											SKU: z.string().optional(),
											Name: z.string().optional(),
											Location: z.string().optional(),
											LocationID: z.string().optional(),
											Box: z.string().optional(),
											Quantity: z.number().optional(),
											BatchSN: z.string().optional(),
											ExpiryDate: z.string().optional(),
											ProductLength: z.number().optional(),
											ProductWidth: z.number().optional(),
											ProductHeight: z.number().optional(),
											ProductWeight: z.number().optional(),
											WeightUnits: z.string().optional(),
											DimensionsUnits: z.string().optional(),
											ProductCustomField1: z.json().optional(),
											ProductCustomField2: z.json().optional(),
											ProductCustomField3: z.json().optional(),
											ProductCustomField4: z.json().optional(),
											ProductCustomField5: z.json().optional(),
											ProductCustomField6: z.json().optional(),
											ProductCustomField7: z.json().optional(),
											ProductCustomField8: z.json().optional(),
											ProductCustomField9: z.json().optional(),
											ProductCustomField10: z.json().optional(),
										}),
									)
									.optional(),
							})
							.optional(),
						Ship: z
							.strictObject({
								Status: z.string().optional(),
								RequireBy: z.json().optional(),
								ShippingAddress: z
									.strictObject({
										DisplayAddressLine1: z.string().optional(),
										DisplayAddressLine2: z.string().optional(),
										Line1: z.string().optional(),
										Line2: z.string().optional(),
										City: z.string().optional(),
										State: z.string().optional(),
										Postcode: z.string().optional(),
										Country: z.string().optional(),
										Company: z.string().optional(),
										Contact: z.string().optional(),
										ShipToOther: z.boolean().optional(),
									})
									.optional(),
								ShippingNotes: z.string().optional(),
								Lines: z
									.array(
										z.strictObject({
											ID: z.string().optional(),
											ShipmentDate: z.string().optional(),
											Carrier: z.string().optional(),
											Boxes: z.string().optional(),
											TrackingNumber: z.string().optional(),
											TrackingURL: z.string().optional(),
											IsShipped: z.boolean().optional(),
										}),
									)
									.optional(),
							})
							.optional(),
					}),
				)
				.optional(),
			Invoices: z
				.array(
					z.strictObject({
						TaskID: z.string().optional(),
						InvoiceNumber: z.string().optional(),
						Memo: z.string().optional(),
						Status: z.string().optional(),
						InvoiceDate: z.string().optional(),
						InvoiceDueDate: z.string().optional(),
						CurrencyConversionRate: z.number().optional(),
						BillingAddressLine1: z.string().optional(),
						BillingAddressLine2: z.string().optional(),
						LinkedFulfillmentNumber: z.string().optional(),
						Lines: z
							.array(
								z.strictObject({
									ProductID: z.string().optional(),
									SKU: z.string().optional(),
									Name: z.string().optional(),
									Quantity: z.number().optional(),
									Price: z.number().optional(),
									Discount: z.number().optional(),
									Tax: z.number().optional(),
									Total: z.number().optional(),
									AverageCost: z.number().optional(),
									TaxRule: z.string().optional(),
									Account: z.string().optional(),
									Comment: z.string().optional(),
									ProductLength: z.number().optional(),
									ProductWidth: z.number().optional(),
									ProductHeight: z.number().optional(),
									ProductWeight: z.number().optional(),
									WeightUnits: z.string().optional(),
									DimensionsUnits: z.string().optional(),
									ProductCustomField1: z.json().optional(),
									ProductCustomField2: z.json().optional(),
									ProductCustomField3: z.json().optional(),
									ProductCustomField4: z.json().optional(),
									ProductCustomField5: z.json().optional(),
									ProductCustomField6: z.json().optional(),
									ProductCustomField7: z.json().optional(),
									ProductCustomField8: z.json().optional(),
									ProductCustomField9: z.json().optional(),
									ProductCustomField10: z.json().optional(),
								}),
							)
							.optional(),
						AdditionalCharges: z
							.array(
								z.strictObject({
									Description: z.string().optional(),
									Quantity: z.number().optional(),
									Price: z.number().optional(),
									Discount: z.number().optional(),
									Tax: z.number().optional(),
									Total: z.number().optional(),
									TaxRule: z.string().optional(),
									Account: z.string().optional(),
									Comment: z.string().optional(),
								}),
							)
							.optional(),
						Payments: z.array(z.json()).optional(),
						TotalBeforeTax: z.number().optional(),
						Tax: z.number().optional(),
						Total: z.number().optional(),
						Paid: z.number().optional(),
					}),
				)
				.optional(),
			CreditNotes: z
				.array(
					z.strictObject({
						TaskID: z.string().optional(),
						CreditNoteInvoiceNumber: z.string().optional(),
						Memo: z.string().optional(),
						Status: z.string().optional(),
						CreditNoteDate: z.string().optional(),
						CreditNoteNumber: z.string().optional(),
						CreditNoteConversionRate: z.number().optional(),
						Lines: z
							.array(
								z.strictObject({
									ProductID: z.string().optional(),
									SKU: z.string().optional(),
									Name: z.string().optional(),
									Quantity: z.number().optional(),
									Price: z.number().optional(),
									Discount: z.number().optional(),
									Tax: z.number().optional(),
									Total: z.number().optional(),
									AverageCost: z.number().optional(),
									TaxRule: z.string().optional(),
									Account: z.string().optional(),
									Comment: z.string().optional(),
									ProductLength: z.number().optional(),
									ProductWidth: z.number().optional(),
									ProductHeight: z.number().optional(),
									ProductWeight: z.number().optional(),
									WeightUnits: z.string().optional(),
									DimensionsUnits: z.string().optional(),
									ProductCustomField1: z.json().optional(),
									ProductCustomField2: z.json().optional(),
									ProductCustomField3: z.json().optional(),
									ProductCustomField4: z.json().optional(),
									ProductCustomField5: z.json().optional(),
									ProductCustomField6: z.json().optional(),
									ProductCustomField7: z.json().optional(),
									ProductCustomField8: z.json().optional(),
									ProductCustomField9: z.json().optional(),
									ProductCustomField10: z.json().optional(),
								}),
							)
							.optional(),
						AdditionalCharges: z
							.array(
								z.strictObject({
									Description: z.string().optional(),
									Quantity: z.number().optional(),
									Price: z.number().optional(),
									Discount: z.number().optional(),
									Tax: z.number().optional(),
									Total: z.number().optional(),
									TaxRule: z.string().optional(),
									Account: z.string().optional(),
									Comment: z.string().optional(),
								}),
							)
							.optional(),
						Refunds: z
							.array(
								z.strictObject({
									ID: z.string().optional(),
									Reference: z.string().optional(),
									Amount: z.number().optional(),
									DatePaid: z.string().optional(),
									Account: z.string().optional(),
									CurrencyRate: z.number().optional(),
									DateCreated: z.string().optional(),
								}),
							)
							.optional(),
						Restock: z
							.array(
								z.strictObject({
									ProductID: z.string().optional(),
									SKU: z.string().optional(),
									Name: z.string().optional(),
									Location: z.string().optional(),
									LocationID: z.string().optional(),
									Quantity: z.number().optional(),
									BatchSN: z.string().optional(),
									ExpiryDate: z.string().optional(),
								}),
							)
							.optional(),
						TotalBeforeTax: z.number().optional(),
						Tax: z.number().optional(),
						Total: z.number().optional(),
					}),
				)
				.optional(),
			ManualJournals: z
				.strictObject({
					Status: z.string().optional(),
					Lines: z.array(z.json()).optional(),
				})
				.optional(),
			Attachments: z
				.array(
					z.strictObject({
						ID: z.string().optional(),
						ContentType: z.string().optional(),
						FileName: z.string().optional(),
						DownloadUrl: z.string().optional(),
					}),
				)
				.optional(),
			InventoryMovements: z
				.array(
					z.strictObject({
						TaskID: z.string().optional(),
						ProductID: z.string().optional(),
						Date: z.string().optional(),
						COGS: z.number().optional(),
						ProductLength: z.number().optional(),
						ProductWidth: z.number().optional(),
						ProductHeight: z.number().optional(),
						ProductWeight: z.number().optional(),
						WeightUnits: z.string().optional(),
						DimensionsUnits: z.string().optional(),
						ProductCustomField1: z.json().optional(),
						ProductCustomField2: z.json().optional(),
						ProductCustomField3: z.json().optional(),
						ProductCustomField4: z.json().optional(),
						ProductCustomField5: z.json().optional(),
						ProductCustomField6: z.json().optional(),
						ProductCustomField7: z.json().optional(),
						ProductCustomField8: z.json().optional(),
						ProductCustomField9: z.json().optional(),
						ProductCustomField10: z.json().optional(),
					}),
				)
				.optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change')
		.refine((v) => Boolean(v.CustomerID || v.Customer), {
			path: ['CustomerID'],
			message: 'Send CustomerID or Customer',
		}),
});
const salesVoidInput = z.strictObject({
	ID: guid.describe('ID of Sale to Void or Undo'),
});
const salesUndoInput = z.strictObject({
	ID: guid.describe('ID of Sale to Void or Undo'),
});
const salesGetQuoteInput = z.strictObject({
	SaleID: guid.describe('SaleID of Quotes'),
	CombineAdditionalCharges: z
		.boolean()
		.optional()
		.describe("Show additional charges in 'Lines' array (Default = false)"),
	IncludeProductInfo: z
		.boolean()
		.optional()
		.describe('Show all used products in additional array (Default = false)'),
});
const salesSaveQuoteDraftInput = z.strictObject({
	body: z
		.strictObject({
			SaleID: guid.describe('Unique Cin7 Core Sale ID'),
			CombineAdditionalCharges: z
				.boolean()
				.nullable()
				.describe(
					'if true then additional charges lines displayed in Lines array',
				),
			Memo: z.string().nullable().describe('Additional information for Quote'),
			Lines: z.array(inSaleQuoteLineModel),
			AdditionalCharges: z.array(inSaleAdditionalChargeModel).optional(),
			TotalBeforeTax: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of quote lines and additional charges without taxes. Not required for POST.',
				),
			Tax: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of quote lines and additional charges taxes. Not required for POST.',
				),
			Total: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of quote lines and additional charges with taxes. Not required for POST.',
				),
			Prepayments: z.array(z.json()).optional(),
		})
		.refine((v) => v.Lines.length > 0 || Boolean(v.AdditionalCharges?.length), {
			path: ['Lines'],
			message: 'An empty list would empty the document',
		}),
});
const salesSaveQuoteInput = z.strictObject({
	body: z.strictObject({
		SaleID: guid.describe('Unique Cin7 Core Sale ID'),
		CombineAdditionalCharges: z
			.boolean()
			.nullable()
			.describe(
				'if true then additional charges lines displayed in Lines array',
			),
		Memo: z.string().nullable().describe('Additional information for Quote'),
		Status: z
			.string()
			.describe(
				'Quote Status. Possible Values are values: NOT AVAILABLE (Not ready for processing.); DRAFT (Contains some lines, ready for processing); AUTHORISED (AUTHORISED); VOIDED (VOIDED). For POST only DRAFT and AUTHORISED values accepted.',
			),
		Lines: z.array(inSaleQuoteLineModel),
		AdditionalCharges: z.array(inSaleAdditionalChargeModel).optional(),
		TotalBeforeTax: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of quote lines and additional charges without taxes. Not required for POST.',
			),
		Tax: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of quote lines and additional charges taxes. Not required for POST.',
			),
		Total: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of quote lines and additional charges with taxes. Not required for POST.',
			),
		Prepayments: z.array(z.json()).optional(),
	}),
});
const salesGetOrderInput = z.strictObject({
	SaleID: guid.describe('SaleID of Orders'),
	CombineAdditionalCharges: z
		.boolean()
		.optional()
		.describe("Show additional charges in 'Lines' array (Default = false)"),
	IncludeProductInfo: z
		.boolean()
		.optional()
		.describe('Show all used products in additional array (Default = false)'),
});
const salesSaveOrderDraftInput = z.strictObject({
	body: z
		.strictObject({
			SaleID: guid.describe('Unique Cin7 Core Sale ID'),
			SaleOrderNumber: z
				.string()
				.nullable()
				.optional()
				.describe('Sale Order Number (auto-generated)'),
			CombineAdditionalCharges: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'if true then additional charges lines displayed in Lines array',
				),
			Memo: z.string().nullable().describe('Additional information for Order'),
			Lines: z.array(inSaleOrderLineModel),
			AdditionalCharges: z.array(inSaleAdditionalChargeModel).optional(),
			TotalBeforeTax: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges without taxes. Not required for POST.',
				),
			Tax: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges taxes. Not required for POST.',
				),
			Total: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges with taxes. Not required for POST.',
				),
		})
		.refine((v) => v.Lines.length > 0 || Boolean(v.AdditionalCharges?.length), {
			path: ['Lines'],
			message: 'An empty list would empty the document',
		}),
});
const salesSaveOrderInput = z.strictObject({
	body: z.strictObject({
		SaleID: guid.describe('Unique Cin7 Core Sale ID'),
		SaleOrderNumber: z
			.string()
			.nullable()
			.optional()
			.describe('Sale Order Number (auto-generated)'),
		CombineAdditionalCharges: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'if true then additional charges lines displayed in Lines array',
			),
		Memo: z.string().nullable().describe('Additional information for Order'),
		Status: z
			.string()
			.describe(
				'Order Status. For POST only DRAFT and AUTHORISED values accepted.',
			),
		Lines: z.array(inSaleOrderLineModel),
		AdditionalCharges: z.array(inSaleAdditionalChargeModel).optional(),
		TotalBeforeTax: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges without taxes. Not required for POST.',
			),
		Tax: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges taxes. Not required for POST.',
			),
		Total: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges with taxes. Not required for POST.',
			),
		AutoPickPackShipMode: z
			.enum(['NOPICK', 'AUTOPICK', 'AUTOPICKPACK', 'AUTOPICKPACKSHIP'])
			.nullable()
			.optional()
			.describe(
				'NOPICK if you leave it out. AUTOPICKPACKSHIP sends the goods too. For a Simple Sale without a backorder only.',
			),
	}),
});
const salesGetInvoicesInput = z.strictObject({
	SaleID: guid.describe('Returns Invoice info of a particular sale'),
	CombineAdditionalCharges: z
		.boolean()
		.optional()
		.describe("Show additional charges in 'Lines' array (Default = false)"),
	IncludeProductInfo: z
		.boolean()
		.optional()
		.describe('Show all used products in additional array (Default = false)'),
});
const salesSaveInvoiceDraftInput = z.strictObject({
	body: z
		.strictObject({
			SaleID: guid.describe('Unique Cin7 Core Sale ID'),
			TaskID: guid.describe('Identifier of sale Invoice task'),
			CombineAdditionalCharges: z
				.boolean()
				.nullable()
				.describe(
					'if true then additional charges lines displayed in Lines array',
				),
			Memo: z
				.string()
				.nullable()
				.optional()
				.describe('Additional information for Invoice.'),
			InvoiceDate: z.string().nullable().describe('Invoice Date.'),
			InvoiceDueDate: z.string().nullable().describe('Invoice Due Date.'),
			CurrencyConversionRate: z
				.number()
				.nullable()
				.optional()
				.describe('Conversion rate between customers and base currency.'),
			BillingAddressLine1: z
				.string()
				.nullable()
				.optional()
				.describe('Billing Address Line 1'),
			BillingAddressLine2: z
				.string()
				.nullable()
				.optional()
				.describe('Billing Address Line 1'),
			LinkedFulfillmentNumber: z
				.string()
				.nullable()
				.optional()
				.describe('Number of Fulfilment linked to this invoice'),
			Lines: z.array(inSaleInvoiceLineModel),
			AdditionalCharges: z.array(inSaleInvoiceAdditionalChargeModel).optional(),
		})
		.refine((v) => v.Lines.length > 0 || Boolean(v.AdditionalCharges?.length), {
			path: ['Lines'],
			message: 'An empty list would empty the document',
		}),
});
const salesSaveInvoiceInput = z.strictObject({
	body: z.strictObject({
		SaleID: guid.describe('Unique Cin7 Core Sale ID'),
		TaskID: guid.describe('Identifier of sale Invoice task'),
		CombineAdditionalCharges: z
			.boolean()
			.nullable()
			.describe(
				'if true then additional charges lines displayed in Lines array',
			),
		Memo: z
			.string()
			.nullable()
			.optional()
			.describe('Additional information for Invoice.'),
		Status: z
			.string()
			.describe('Invoice status. Possible Values are DRAFT, AUTHORISED'),
		InvoiceDate: z.string().nullable().describe('Invoice Date.'),
		InvoiceDueDate: z.string().nullable().describe('Invoice Due Date.'),
		CurrencyConversionRate: z
			.number()
			.nullable()
			.optional()
			.describe('Conversion rate between customers and base currency.'),
		BillingAddressLine1: z
			.string()
			.nullable()
			.optional()
			.describe('Billing Address Line 1'),
		BillingAddressLine2: z
			.string()
			.nullable()
			.optional()
			.describe('Billing Address Line 1'),
		LinkedFulfillmentNumber: z
			.string()
			.nullable()
			.optional()
			.describe('Number of Fulfilment linked to this invoice'),
		Lines: z.array(inSaleInvoiceLineModel),
		AdditionalCharges: z.array(inSaleInvoiceAdditionalChargeModel).optional(),
		Invoices: z
			.array(
				z.strictObject({
					TaskID: z.string().optional(),
					CombineAdditionalCharges: z.boolean().optional(),
					InvoiceNumber: z.string().optional(),
					Memo: z.string().optional(),
					Status: z.string().optional(),
					InvoiceDate: z.string().optional(),
					InvoiceDueDate: z.string().optional(),
					CurrencyConversionRate: z.number().optional(),
					BillingAddressLine1: z.string().optional(),
					BillingAddressLine2: z.string().optional(),
					LinkedFulfillmentNumber: z.string().optional(),
					Lines: z
						.array(
							z.strictObject({
								ProductID: z.string().optional(),
								SKU: z.string().optional(),
								Name: z.string().optional(),
								Quantity: z.number().optional(),
								Price: z.number().optional(),
								Discount: z.number().optional(),
								Tax: z.number().optional(),
								Total: z.number().optional(),
								AverageCost: z.number().optional(),
								TaxRule: z.string().optional(),
								Account: z.string().optional(),
								Comment: z.string().optional(),
							}),
						)
						.optional(),
					AdditionalCharges: z
						.array(
							z.strictObject({
								Description: z.string().optional(),
								Quantity: z.number().optional(),
								Price: z.number().optional(),
								Discount: z.number().optional(),
								Tax: z.number().optional(),
								Total: z.number().optional(),
								TaxRule: z.string().optional(),
								Account: z.string().optional(),
								Comment: z.string().optional(),
							}),
						)
						.optional(),
				}),
			)
			.optional(),
	}),
});
const salesGetCreditNotesInput = z.strictObject({
	SaleID: guid.describe('Returns Credit Notes info of a particular sale'),
	CombineAdditionalCharges: z
		.boolean()
		.optional()
		.describe("Show additional charges in 'Lines' array (Default = false)"),
	IncludeProductInfo: z
		.boolean()
		.optional()
		.describe('Show all used products in additional array (Default = false)'),
	IncludePaymentInfo: z
		.boolean()
		.optional()
		.describe(
			'Show all Credit Note payments in additional array and calculate the Credit Note balance (Default = false)',
		),
});
const salesSaveCreditNoteDraftInput = z.strictObject({
	body: z
		.strictObject({
			SaleID: guid.describe('Unique Cin7 Core Sale ID'),
			TaskID: guid.describe('Identifier of sale Credit Note task'),
			CombineAdditionalCharges: z
				.boolean()
				.nullable()
				.describe(
					'if true then additional charges lines displayed in Lines array',
				),
			CreditNoteInvoiceNumber: z
				.string()
				.nullable()
				.describe('Number of Invoice linked to this Credit Note'),
			Memo: z
				.string()
				.nullable()
				.optional()
				.describe('Additional information for Credit Note.'),
			CreditNoteDate: z.string().nullable().describe('Credit Note Date.'),
			CreditNoteConversionRate: z
				.number()
				.nullable()
				.optional()
				.describe('Conversion rate between customers and base currency.'),
			Lines: z.array(inSaleInvoiceLineModel),
			AdditionalCharges: z.array(inSaleInvoiceAdditionalChargeModel).optional(),
			Restock: z.array(inSaleFulfilmentPickPackLineModel).optional(),
		})
		.refine((v) => v.Lines.length > 0 || Boolean(v.AdditionalCharges?.length), {
			path: ['Lines'],
			message: 'An empty list would empty the document',
		}),
});
const salesSaveCreditNoteInput = z.strictObject({
	body: z.strictObject({
		SaleID: guid.describe('Unique Cin7 Core Sale ID'),
		TaskID: guid.describe('Identifier of sale Credit Note task'),
		CombineAdditionalCharges: z
			.boolean()
			.nullable()
			.describe(
				'if true then additional charges lines displayed in Lines array',
			),
		CreditNoteInvoiceNumber: z
			.string()
			.nullable()
			.describe('Number of Invoice linked to this Credit Note'),
		Memo: z
			.string()
			.nullable()
			.optional()
			.describe('Additional information for Credit Note.'),
		Status: z
			.string()
			.describe('Credit Note status. Possible Values are DRAFT, AUTHORISED'),
		CreditNoteDate: z.string().nullable().describe('Credit Note Date.'),
		CreditNoteConversionRate: z
			.number()
			.nullable()
			.optional()
			.describe('Conversion rate between customers and base currency.'),
		Lines: z.array(inSaleInvoiceLineModel),
		AdditionalCharges: z.array(inSaleInvoiceAdditionalChargeModel).optional(),
		Restock: z.array(inSaleFulfilmentPickPackLineModel).optional(),
		CreditNotes: z
			.array(
				z.strictObject({
					TaskID: z.string().optional(),
					CombineAdditionalCharges: z.boolean().optional(),
					CreditNoteInvoiceNumber: z.string().optional(),
					Memo: z.string().optional(),
					Status: z.string().optional(),
					CreditNoteDate: z.string().optional(),
					CreditNoteNumber: z.string().optional(),
					CreditNoteConversionRate: z.number().optional(),
					Lines: z
						.array(
							z.strictObject({
								ProductID: z.string().optional(),
								SKU: z.string().optional(),
								Name: z.string().optional(),
								Quantity: z.number().optional(),
								Price: z.number().optional(),
								Discount: z.number().optional(),
								Tax: z.number().optional(),
								Total: z.number().optional(),
								AverageCost: z.number().optional(),
								TaxRule: z.string().optional(),
								Account: z.string().optional(),
								Comment: z.string().optional(),
							}),
						)
						.optional(),
					AdditionalCharges: z
						.array(
							z.strictObject({
								Description: z.string().optional(),
								Quantity: z.number().optional(),
								Price: z.number().optional(),
								Discount: z.number().optional(),
								Tax: z.number().optional(),
								Total: z.number().optional(),
								TaxRule: z.string().optional(),
								Account: z.string().optional(),
								Comment: z.string().optional(),
							}),
						)
						.optional(),
					Restock: z
						.array(
							z.strictObject({
								ProductID: z.string().optional(),
								SKU: z.string().optional(),
								Name: z.string().optional(),
								Location: z.string().optional(),
								LocationID: z.string().optional(),
								Quantity: z.number().optional(),
								BatchSN: z.json().optional(),
								ExpiryDate: z.string().optional(),
								RestockLocation: z.string().optional(),
								RestockLocationID: z.string().optional(),
							}),
						)
						.optional(),
				}),
			)
			.optional(),
	}),
});
const salesUpdateInvoiceInput = z.strictObject({
	body: z.strictObject({
		SaleID: guid,
		TaskID: guid.describe('Identifier of sale Invoice task'),
		CombineAdditionalCharges: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'if true then additional charges lines displayed in Lines array',
			),
		InvoiceNumber: z
			.string()
			.nullable()
			.optional()
			.describe('Invoice Number (auto-generated)'),
		Memo: z
			.string()
			.nullable()
			.optional()
			.describe('Additional information for Invoice.'),
		Status: z
			.enum(['DRAFT', 'AUTHORISED'])
			.describe(
				'Invoice status. Possible Values are values: NOT AVAILABLE (Not ready for processing.); DRAFT (Contains some lines, ready for processing); AUTHORISED (AUTHORISED); VOIDED (VOIDED); PAID (Fully Paid). For POST available values are DRAFT, AUTHORISED.',
			),
		InvoiceDate: z.string().nullable().optional().describe('Invoice Date.'),
		InvoiceDueDate: z
			.string()
			.nullable()
			.optional()
			.describe('Invoice Due Date.'),
		CurrencyConversionRate: z.number().nullable().optional(),
		BillingAddressLine1: z
			.string()
			.nullable()
			.optional()
			.describe('Billing Address Line 1'),
		BillingAddressLine2: z
			.string()
			.nullable()
			.optional()
			.describe('Billing Address Line 2'),
		LinkedFulfillmentNumber: z
			.string()
			.nullable()
			.optional()
			.describe('Number of Fulfilment linked to this invoice'),
		Lines: z.array(inSaleInvoiceLineModel).optional(),
		AdditionalCharges: z.array(inSaleInvoiceAdditionalChargeModel).optional(),
	}),
});
const saleInvoicesVoidInput = z.strictObject({
	TaskID: guid.describe('ID of Sale task to Void or Undo'),
});
const saleInvoicesUndoInput = z.strictObject({
	TaskID: guid.describe('ID of Sale task to Void or Undo'),
});
const saleCreditNotesVoidInput = z.strictObject({
	TaskID: guid.describe('ID of Sale task to Void or Undo'),
});
const saleCreditNotesUndoInput = z.strictObject({
	TaskID: guid.describe('ID of Sale task to Void or Undo'),
});
const saleCreditNotesListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	Search: z
		.string()
		.optional()
		.describe(
			'Only return sales with search value contained in one of these fields: OrderNumber, Status, Customer, invoiceNumber, CustomerReference, CreditNoteNumber',
		),
	CreatedSince: moment
		.optional()
		.describe(
			'Only return sales created after specified date. Date must follow ISO 8601 format.',
		),
	UpdatedSince: moment
		.optional()
		.describe(
			'Only return sales changed after specified date. Date must follow ISO 8601 format.',
		),
	UpdatedUntil: moment
		.optional()
		.describe(
			'Only return sales changed before specified date. Date must follow ISO 8601 format.',
		),
	CreditNoteStatus: z
		.string()
		.optional()
		.describe('Only return sales with specified credit note status'),
	Status: z
		.string()
		.optional()
		.describe('Only return sales with specified sale status'),
});
const fulfilmentsListInput = z.strictObject({
	SaleID: guid.describe('Returns Fulfilment info of a particular sale'),
	IncludeProductInfo: z
		.boolean()
		.optional()
		.describe('Show all used products in additional array (Default = false)'),
});
const fulfilmentsCreateInput = z.strictObject({
	body: z.strictObject({
		SaleID: guid.describe('Unique Cin7 Core Sale ID'),
		Fulfilments: z.array(inSaleFulfilmentModel).optional(),
	}),
});
const fulfilmentsVoidInput = z.strictObject({
	TaskID: guid.describe('ID of Sale task to Void or Undo'),
});
const fulfilmentsUndoInput = z.strictObject({
	TaskID: guid.describe('ID of Sale task to Void or Undo'),
});
const fulfilmentsGetPickInput = z.strictObject({
	TaskID: guid.describe('TaskID of Fulfilment'),
	IncludeProductInfo: z
		.boolean()
		.optional()
		.describe('Show all used products in additional array (Default = false)'),
	recommendError: z
		.string()
		.optional()
		.describe('When set, the response includes PickRecommendationWarning.'),
});
const fulfilmentsSavePickDraftInput = z.strictObject({
	body: z
		.strictObject({
			TaskID: guid.describe('Unique Cin7 Core Sale Task ID'),
			Lines: z.array(inSaleFulfilmentPickPackLineModel),
		})
		.refine((v) => v.Lines.length > 0, {
			path: ['Lines'],
			message: 'An empty list would empty the document',
		}),
});
const fulfilmentsSavePickInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique Cin7 Core Sale Task ID'),
		Status: z
			.enum(['NOT AVAILABLE', 'DRAFT', 'AUTHORISED', 'VOIDED'])
			.describe(
				'Pick status. Possible Values are NOT AVAILABLE, DRAFT, AUTHORISED, VOIDED. For POST available values are DRAFT, AUTHORISED',
			),
		Lines: z.array(inSaleFulfilmentPickPackLineModel),
	}),
});
const fulfilmentsUpdatePickInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique Cin7 Core Sale Task ID'),
		Status: z
			.enum(['NOT AVAILABLE', 'DRAFT', 'AUTHORISED', 'VOIDED'])
			.describe(
				'Pick status. Possible Values are NOT AVAILABLE, DRAFT, AUTHORISED, VOIDED. For POST available values are DRAFT, AUTHORISED',
			),
		Lines: z.array(inSaleFulfilmentPickPackLineModel).optional(),
	}),
});
const fulfilmentsGetPackInput = z.strictObject({
	TaskID: guid.describe('TaskID of Fulfilment'),
	IncludeProductInfo: z
		.boolean()
		.optional()
		.describe('Show all used products in additional array (Default = false)'),
});
const fulfilmentsSavePackDraftInput = z.strictObject({
	body: z
		.strictObject({
			TaskID: guid.describe('Unique Cin7 Core Sale Task ID'),
			Lines: z.array(inSaleFulfilmentPickPackLineModel),
		})
		.refine((v) => v.Lines.length > 0, {
			path: ['Lines'],
			message: 'An empty list would empty the document',
		}),
});
const fulfilmentsSavePackInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique Cin7 Core Sale Task ID'),
		Status: z
			.enum(['NOT AVAILABLE', 'DRAFT', 'AUTHORISED', 'VOIDED'])
			.describe(
				'Pack status. Possible Values are NOT AVAILABLE, DRAFT, AUTHORISED, VOIDED. For POST available values are DRAFT, AUTHORISED',
			),
		Lines: z.array(inSaleFulfilmentPickPackLineModel),
	}),
});
const fulfilmentsUpdatePackInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique Cin7 Core Sale Task ID'),
		Status: z
			.enum(['NOT AVAILABLE', 'DRAFT', 'AUTHORISED', 'VOIDED'])
			.describe(
				'Pack status. Possible Values are NOT AVAILABLE, DRAFT, AUTHORISED, VOIDED. For POST available values are DRAFT, AUTHORISED',
			),
		Lines: z.array(inSaleFulfilmentPickPackLineModel).optional(),
	}),
});
const fulfilmentsGetShipmentInput = z.strictObject({
	TaskID: guid.describe('TaskID of Fulfilment'),
});
const fulfilmentsSaveShipmentDraftInput = z.strictObject({
	body: z
		.strictObject({
			TaskID: guid.describe('Unique Cin7 Core Sale Task ID'),
			RequireBy: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Require By Date. Setting this will set or override the Required by date of the sale order.',
				),
			ShippingAddress: inSaleShippingAddressModel
				.optional()
				.describe('Shipping Address'),
			ShippingNotes: z
				.string()
				.nullable()
				.optional()
				.describe('Shipping Notes'),
			Lines: z.array(inSaleFulfilmentShipLineModel),
		})
		.refine((v) => v.Lines.length > 0, {
			path: ['Lines'],
			message: 'An empty list would empty the document',
		}),
});
const fulfilmentsSaveShipmentInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique Cin7 Core Sale Task ID'),
		Status: z
			.enum([
				'NOT AVAILABLE',
				'DRAFT',
				'PARTIALLY AUTHORISED',
				'AUTHORISED',
				'VOIDED',
			])
			.describe(
				'Ship status. Possible Values are NOT AVAILABLE, DRAFT, PARTIALLY AUTHORISED, AUTHORISED, VOIDED. For POST/PUT available values are DRAFT, PARTIALLY AUTHORISED, AUTHORISED',
			),
		RequireBy: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Require By Date. Setting this will set or override the Required by date of the sale order.',
			),
		ShippingAddress: inSaleShippingAddressModel
			.optional()
			.describe('Shipping Address'),
		ShippingNotes: z.string().nullable().optional().describe('Shipping Notes'),
		Lines: z.array(inSaleFulfilmentShipLineModel),
	}),
});
const fulfilmentsUpdateShipmentInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique Cin7 Core Sale Task ID'),
		Status: z
			.enum([
				'NOT AVAILABLE',
				'DRAFT',
				'PARTIALLY AUTHORISED',
				'AUTHORISED',
				'VOIDED',
			])
			.describe(
				'Ship status. Possible Values are NOT AVAILABLE, DRAFT, PARTIALLY AUTHORISED, AUTHORISED, VOIDED. For POST/PUT available values are DRAFT, PARTIALLY AUTHORISED, AUTHORISED',
			),
		RequireBy: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Require By Date. Setting this will set or override the Required by date of the sale order.',
			),
		ShippingAddress: inSaleShippingAddressModel
			.optional()
			.describe('Shipping Address'),
		ShippingNotes: z.string().nullable().optional().describe('Shipping Notes'),
		Lines: z.array(inSaleFulfilmentShipLineModel).optional(),
	}),
});
const salePaymentsListInput = z.strictObject({
	SaleID: guid.describe('Returns Payment info of a particular sale'),
	OrderNumber: z.string().optional().describe('Order number of Sale Task'),
	InvoiceNumber: z.string().optional().describe('Invoice number of Sale Task'),
	CreditNoteNumber: z
		.string()
		.optional()
		.describe('Credit Note number of Sale Task'),
});
const salePaymentsCreateInput = z.strictObject({
	body: z.strictObject({
		SaleID: z
			.string()
			.nullable()
			.optional()
			.describe('Unique Cin7 Core Sale ID.'),
		TaskID: guid.describe('Unique Cin7 Core Sale Task ID. Available for POST'),
		SaleOrderNumber: z
			.string()
			.nullable()
			.optional()
			.describe('Sale Order Number'),
		InvoiceNumber: z
			.string()
			.nullable()
			.optional()
			.describe('Sale Task Invoice Number'),
		CreditNoteNumber: z
			.string()
			.nullable()
			.optional()
			.describe('Sale Task Credit Note Number'),
		Type: z
			.string()
			.describe(
				'Available values are PREPAYMENT,PAYMENT,REFUND. Available for POST',
			),
		Reference: z
			.string()
			.nullable()
			.optional()
			.describe('Payment reference number. Available for POST/PUT'),
		Amount: z
			.number()
			.positive()
			.describe(
				'Payment amount in customer currency. Available for POST/PUT. For PUT is not available when payment is a credit.',
			),
		DatePaid: z
			.string()
			.nullable()
			.describe('Date when payment has been made. Available for POST/PUT'),
		Account: z
			.string()
			.nullable()
			.describe(
				'Account Code of the bank/payment account from Chart of accounts. Available for POST/PUT, ignored if CreditID is specified. For PUT is not available when payment is a credit.',
			),
		CurrencyRate: z
			.number()
			.nullable()
			.describe(
				'Currency Conversion rate expressed as number of Base currency units for one Customer currency unit. Available for POST/PUT, ignored if CreditID is specified.',
			),
		DateCreated: z
			.string()
			.nullable()
			.optional()
			.describe('Date of creation payment record.'),
		CreditID: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Id for Sale Credit entry. Available for PUT. The payment is taken from a credit, if it is specified. Can be used only with Type=PAYMENT.',
			),
	}),
});
const salePaymentsUpdateInput = z.strictObject({
	body: z
		.strictObject({
			SaleID: z
				.string()
				.nullable()
				.optional()
				.describe('Unique Cin7 Core Sale ID.'),
			TaskID: z
				.string()
				.nullable()
				.optional()
				.describe('Unique Cin7 Core Sale Task ID. Available for POST'),
			ID: guid.describe('Identifier of payment. Available for PUT'),
			SaleOrderNumber: z
				.string()
				.nullable()
				.optional()
				.describe('Sale Order Number'),
			InvoiceNumber: z
				.string()
				.nullable()
				.optional()
				.describe('Sale Task Invoice Number'),
			CreditNoteNumber: z
				.string()
				.nullable()
				.optional()
				.describe('Sale Task Credit Note Number'),
			Type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Available values are PREPAYMENT,PAYMENT,REFUND. Available for POST',
				),
			Reference: z
				.string()
				.nullable()
				.optional()
				.describe('Payment reference number. Available for POST/PUT'),
			Amount: z
				.number()
				.positive()
				.describe(
					'Payment amount in customer currency. Available for POST/PUT. For PUT is not available when payment is a credit.',
				),
			DatePaid: z
				.string()
				.nullable()
				.describe('Date when payment has been made. Available for POST/PUT'),
			Account: z
				.string()
				.nullable()
				.describe(
					'Account Code of the bank/payment account from Chart of accounts. Available for POST/PUT, ignored if CreditID is specified. For PUT is not available when payment is a credit.',
				),
			CurrencyRate: z
				.number()
				.nullable()
				.describe(
					'Currency Conversion rate expressed as number of Base currency units for one Customer currency unit. Available for POST/PUT, ignored if CreditID is specified.',
				),
			DateCreated: z
				.string()
				.nullable()
				.optional()
				.describe('Date of creation payment record.'),
			CreditID: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Id for Sale Credit entry. Available for PUT. The payment is taken from a credit, if it is specified. Can be used only with Type=PAYMENT.',
				),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const salePaymentsDeleteInput = z.strictObject({
	ID: guid.describe('ID of Payment to Delete'),
	DeleteAllocation: z.boolean().optional().describe('Delete allocation.'),
});
const saleJournalsGetInput = z.strictObject({
	SaleID: guid.describe('Returns Payment info of a particular sale'),
});
const saleJournalsSaveDraftInput = z.strictObject({
	body: z
		.strictObject({
			SaleID: guid.describe('Unique Cin7 Core Sale ID'),
			Lines: z.array(inSaleManualJournalLineModel),
		})
		.refine((v) => v.Lines.length > 0, {
			path: ['Lines'],
			message: 'An empty list would empty the document',
		}),
});
const saleJournalsSaveInput = z.strictObject({
	body: z.strictObject({
		SaleID: guid.describe('Unique Cin7 Core Sale ID'),
		Status: z
			.enum(['NOT AVAILABLE', 'DRAFT', 'AUTHORISED'])
			.describe(
				'Manual Journal Status. Available values are NOT AVAILABLE, DRAFT, AUTHORISED. Available values for POST are DRAFT, AUTHORISED',
			),
		Lines: z.array(inSaleManualJournalLineModel),
	}),
});
const salesListAttachmentsInput = z.strictObject({
	SaleID: guid.describe('Returns Attachments of a particular sale'),
});
const salesDeleteAttachmentInput = z.strictObject({
	ID: guid.describe('ID of Sale Attachment to delete'),
});
const purchasesListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	Search: z
		.string()
		.optional()
		.describe(
			'Only return purchase orders with search value contained in one of these fields: OrderNumber, Status, Supplier, InvoiceNumber, CreditNoteNumber',
		),
	RequiredBy: moment
		.optional()
		.describe(
			'Only return purchase orders with Required By date on or before specified date. Date must follow ISO 8601 format.',
		),
	UpdatedSince: moment
		.optional()
		.describe(
			'Only return purchase changed after specified date. Date must follow ISO 8601 format.',
		),
	UpdatedUntil: moment
		.optional()
		.describe(
			'Only return sales changed before specified date. Date must follow ISO 8601 format.',
		),
	OrderStatus: z
		.string()
		.optional()
		.describe('Only return purchase orders with specified order status'),
	StockReceivedStatus: z
		.string()
		.optional()
		.describe(
			'Only return purchase orders with specified stock received status',
		),
	RestockReceivedStatus: z
		.string()
		.optional()
		.describe(
			'Only return purchase orders with specified stock received (put away) status',
		),
	InvoiceStatus: z
		.string()
		.optional()
		.describe('Only return purchase orders with specified invoice status'),
	CreditNoteStatus: z
		.string()
		.optional()
		.describe('Only return purchase orders with specified credit note status'),
	UnstockStatus: z
		.string()
		.optional()
		.describe('Only return purchase orders with specified unstock status'),
	Status: z
		.string()
		.optional()
		.describe('Only return purchase orders with specified purchase status'),
	DropShipTaskID: z
		.string()
		.optional()
		.describe(
			'Only return drop ship purchase which was created by specified sale task ID',
		),
});
const purchaseCreditNotesListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	Search: z
		.string()
		.optional()
		.describe(
			'Only return purchase orders with search value contained in one of these fields: OrderNumber, Status, Supplier, InvoiceNumber, CreditNoteNumber',
		),
	UpdatedSince: moment
		.optional()
		.describe(
			'Only return purchase changed after specified date. Date must follow ISO 8601 format.',
		),
	UpdatedUntil: moment
		.optional()
		.describe(
			'Only return sales changed before specified date. Date must follow ISO 8601 format.',
		),
	CreditNoteStatus: z
		.string()
		.optional()
		.describe('Only return purchase orders with specified credit note status'),
	Status: z
		.string()
		.optional()
		.describe('Only return purchase orders with specified purchase status'),
});
const purchasesGetInput = z.strictObject({
	ID: guid.describe('Returns detailed info of a particular Purchase'),
	CombineAdditionalCharges: z
		.boolean()
		.optional()
		.describe("Show additional charges in 'Lines' array (Default = false)"),
});
const purchasesCreateInput = z.strictObject({
	body: z
		.strictObject({
			SupplierID: z
				.string()
				.nullable()
				.optional()
				.describe('Identifier of Supplier. Required if Supplier not provided'),
			Supplier: z
				.string()
				.nullable()
				.optional()
				.describe('Supplier name. Required if SupplierID not provided'),
			Contact: z
				.string()
				.nullable()
				.optional()
				.describe('Supplier Contact name'),
			Phone: z
				.string()
				.nullable()
				.optional()
				.describe('Supplier Contact phone'),
			BlindReceipt: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True if there is no order in the purchase. False is default',
				),
			Approach: z
				.string()
				.nullable()
				.describe('INVOICE for Invoice First, or STOCK for Stock First'),
			BillingAddress: inAddressModel
				.optional()
				.describe('Purchase Billing address'),
			ShippingAddress: inPurchaseShippingAddressModel
				.optional()
				.describe('Purchase Shipping address'),
			TaxRule: z
				.string()
				.nullable()
				.optional()
				.describe('Default Tax Rule name selected for Purchase'),
			TaxCalculation: z
				.string()
				.nullable()
				.optional()
				.describe('Inclusive or Exclusive'),
			Terms: z.string().nullable().optional().describe('Payment terms name'),
			RequiredBy: z
				.string()
				.nullable()
				.optional()
				.describe('Date when shipment is due'),
			Location: z
				.string()
				.nullable()
				.describe('Default location to store stock to'),
			Note: z.string().nullable().optional().describe('Custom Purchase note'),
			CurrencyRate: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Conversion Rate expressed as number of Base currency units for one Supplier currency unit',
				),
			AdditionalAttributes: inAdditionalAttributeModel
				.optional()
				.describe('Purchase Additional Attributes'),
		})
		.refine((v) => Boolean(v.SupplierID || v.Supplier), {
			path: ['SupplierID'],
			message: 'Send SupplierID or Supplier',
		}),
});
const purchasesUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ID: guid.describe('Unique Cin7 Core Purchase ID.Required for PUT'),
			SupplierID: z
				.string()
				.nullable()
				.optional()
				.describe('Identifier of Supplier. Required if Supplier not provided'),
			Supplier: z
				.string()
				.nullable()
				.optional()
				.describe('Supplier name. Required if SupplierID not provided'),
			Contact: z
				.string()
				.nullable()
				.optional()
				.describe('Supplier Contact name'),
			Phone: z
				.string()
				.nullable()
				.optional()
				.describe('Supplier Contact phone'),
			BlindReceipt: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True if there is no order in the purchase. False is default',
				),
			Approach: z
				.string()
				.nullable()
				.describe('INVOICE for Invoice First, or STOCK for Stock First'),
			BillingAddress: inAddressModel
				.optional()
				.describe('Purchase Billing address'),
			ShippingAddress: inPurchaseShippingAddressModel
				.optional()
				.describe('Purchase Shipping address'),
			TaxRule: z
				.string()
				.nullable()
				.optional()
				.describe('Default Tax Rule name selected for Purchase'),
			TaxCalculation: z
				.string()
				.nullable()
				.optional()
				.describe('Inclusive or Exclusive'),
			Terms: z.string().nullable().optional().describe('Payment terms name'),
			RequiredBy: z
				.string()
				.nullable()
				.optional()
				.describe('Date when shipment is due'),
			Location: z
				.string()
				.nullable()
				.describe('Default location to store stock to'),
			Note: z.string().nullable().optional().describe('Custom Purchase note'),
			CurrencyRate: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Conversion Rate expressed as number of Base currency units for one Supplier currency unit',
				),
			AdditionalAttributes: inAdditionalAttributeModel
				.optional()
				.describe('Purchase Additional Attributes'),
			InventoryAccount: z.string().optional(),
			BaseCurrency: z.string().optional(),
			SupplierCurrency: z.string().optional(),
			OrderNumber: z.string().optional(),
			OrderDate: z.string().optional(),
			Status: z.string().optional(),
			RelatedDropShipSaleTask: z.json().optional(),
			LastUpdatedDate: z.string().optional(),
			Order: z
				.strictObject({
					Memo: z.json().optional(),
					Status: z.string().optional(),
					Lines: z.array(z.json()).optional(),
					AdditionalCharges: z.array(z.json()).optional(),
					Prepayments: z.array(z.json()).optional(),
					TotalBeforeTax: z.number().optional(),
					Tax: z.number().optional(),
					Total: z.number().optional(),
				})
				.optional(),
			StockReceived: z
				.strictObject({
					Status: z.string().optional(),
					Lines: z.array(z.json()).optional(),
				})
				.optional(),
			Invoice: z
				.strictObject({
					InvoiceDate: z.string().optional(),
					InvoiceDueDate: z.json().optional(),
					InvocieNumber: z.json().optional(),
					Status: z.string().optional(),
					Lines: z.array(z.json()).optional(),
					AdditionalCharges: z.array(z.json()).optional(),
					Payments: z.array(z.json()).optional(),
					TotalBeforeTax: z.number().optional(),
					Tax: z.number().optional(),
					Total: z.number().optional(),
					Paid: z.number().optional(),
				})
				.optional(),
			CreditNote: z
				.strictObject({
					CreditNoteNumber: z.string().optional(),
					CreditNoteDate: z.json().optional(),
					Status: z.string().optional(),
					Lines: z.array(z.json()).optional(),
					AdditionalCharges: z.array(z.json()).optional(),
					Refunds: z.array(z.json()).optional(),
					Unstock: z
						.strictObject({
							Status: z.string().optional(),
							Lines: z.array(z.json()).optional(),
						})
						.optional(),
					TotalBeforeTax: z.number().optional(),
					Tax: z.number().optional(),
					Total: z.number().optional(),
				})
				.optional(),
			ManualJournals: z
				.strictObject({
					Status: z.string().optional(),
					Lines: z.array(z.json()).optional(),
				})
				.optional(),
			Attachments: z.array(z.json()).optional(),
			InventoryMovements: z.array(z.json()).optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change')
		.refine((v) => Boolean(v.SupplierID || v.Supplier), {
			path: ['SupplierID'],
			message: 'Send SupplierID or Supplier',
		}),
});
const purchasesVoidInput = z.strictObject({
	ID: guid.describe('ID of Purchase to Void or Undo'),
});
const purchasesUndoInput = z.strictObject({
	ID: guid.describe('ID of Purchase to Void or Undo'),
});
const purchasesGetOrderInput = z.strictObject({
	TaskID: guid.describe('Returns detailed info of a particular Purchase Order'),
	CombineAdditionalCharges: z
		.boolean()
		.optional()
		.describe("Show additional charges in 'Lines' array (Default = false)"),
});
const purchasesSaveOrderDraftInput = z.strictObject({
	body: z
		.strictObject({
			TaskID: guid.describe('Unique Cin7 Core Purchase Task ID'),
			CombineAdditionalCharges: z
				.boolean()
				.nullable()
				.describe(
					'if true then additional charges lines displayed in Lines array',
				),
			Memo: z.string().nullable().describe('Additional information for Order'),
			Lines: z.array(inPurchaseOrderLineModel),
			AdditionalCharges: z.array(inPurchaseAdditionalChargeModel).optional(),
			TotalBeforeTax: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges without taxes. Not required for POST.',
				),
			Tax: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges taxes. Not required for POST.',
				),
			Total: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges with taxes. Not required for POST.',
				),
		})
		.refine((v) => v.Lines.length > 0 || Boolean(v.AdditionalCharges?.length), {
			path: ['Lines'],
			message: 'An empty list would empty the document',
		}),
});
const purchasesSaveOrderInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique Cin7 Core Purchase Task ID'),
		CombineAdditionalCharges: z
			.boolean()
			.nullable()
			.describe(
				'if true then additional charges lines displayed in Lines array',
			),
		Memo: z.string().nullable().describe('Additional information for Order'),
		Status: z
			.string()
			.describe(
				'Purchase Order Status. Possible Values are NOT AVAILABLE,DRAFT,AUTHORISED,VOIDED. For POST only DRAFT and AUTHORISED values accepted',
			),
		Lines: z.array(inPurchaseOrderLineModel),
		AdditionalCharges: z.array(inPurchaseAdditionalChargeModel).optional(),
		TotalBeforeTax: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges without taxes. Not required for POST.',
			),
		Tax: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges taxes. Not required for POST.',
			),
		Total: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges with taxes. Not required for POST.',
			),
	}),
});
const purchasesGetReceiptsInput = z.strictObject({
	TaskID: guid.describe(
		'Returns detailed info of a particular Purchase Stock Received',
	),
});
const purchasesSaveReceiptDraftInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique Cin7 Core Purchase Task ID'),
		Lines: z.array(inPurchaseStockLineModel).optional(),
	}),
});
const purchasesSaveReceiptInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique Cin7 Core Purchase Task ID'),
		Status: z
			.string()
			.describe(
				'Purchase Stock Received Status. Possible Values are NOT AVAILABLE,DRAFT,AUTHORISED,VOIDED. For POST only DRAFT and AUTHORISED values accepted',
			),
		Lines: z.array(inPurchaseStockLineModel).optional(),
	}),
});
const purchasesGetInvoicesInput = z.strictObject({
	TaskID: guid.describe(
		'Returns detailed info of a particular Purchase Invoice',
	),
	CombineAdditionalCharges: z
		.boolean()
		.optional()
		.describe("Show additional charges in 'Lines' array (Default = false)"),
});
const purchasesSaveInvoiceDraftInput = z.strictObject({
	body: z
		.strictObject({
			TaskID: guid.describe('Unique Cin7 Core Purchase Task ID'),
			CombineAdditionalCharges: z
				.boolean()
				.nullable()
				.describe(
					'if true then additional charges lines displayed in Lines array',
				),
			InvoiceDate: z
				.string()
				.nullable()
				.describe(
					'Date when invoice created. Default value is current date, used if not specified.',
				),
			InvoiceDueDate: z
				.string()
				.nullable()
				.describe(
					'Date until invoice is valid. If not specified, used default value from Terms.',
				),
			InvoiceNumber: z
				.string()
				.nullable()
				.optional()
				.describe('Invoice Number (auto-generated)'),
			Lines: z.array(inPurchaseInvoiceLineModel),
			AdditionalCharges: z
				.array(inPurchaseInvoiceAdditionalChargeModel)
				.optional(),
			TotalBeforeTax: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges without taxes. Not required for POST.',
				),
			Tax: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges taxes. Not required for POST.',
				),
			Total: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges with taxes. Not required for POST.',
				),
			InvoiceTotalAmount: z
				.number()
				.nullable()
				.optional()
				.describe('Not required for POST.'),
			InvoiceTotalTaxAmount: z
				.number()
				.nullable()
				.optional()
				.describe('Not required for POST.'),
		})
		.refine((v) => v.Lines.length > 0 || Boolean(v.AdditionalCharges?.length), {
			path: ['Lines'],
			message: 'An empty list would empty the document',
		}),
});
const purchasesSaveInvoiceInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique Cin7 Core Purchase Task ID'),
		CombineAdditionalCharges: z
			.boolean()
			.nullable()
			.describe(
				'if true then additional charges lines displayed in Lines array',
			),
		InvoiceDate: z
			.string()
			.nullable()
			.describe(
				'Date when invoice created. Default value is current date, used if not specified.',
			),
		InvoiceDueDate: z
			.string()
			.nullable()
			.describe(
				'Date until invoice is valid. If not specified, used default value from Terms.',
			),
		InvoiceNumber: z
			.string()
			.nullable()
			.optional()
			.describe('Invoice Number (auto-generated)'),
		Status: z
			.string()
			.describe(
				'Purchase Invoice Status. Possible Values are NOT AVAILABLE,DRAFT,AUTHORISED,VOIDED, PAID. For POST only DRAFT and AUTHORISED values accepted',
			),
		Lines: z.array(inPurchaseInvoiceLineModel),
		AdditionalCharges: z
			.array(inPurchaseInvoiceAdditionalChargeModel)
			.optional(),
		TotalBeforeTax: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges without taxes. Not required for POST.',
			),
		Tax: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges taxes. Not required for POST.',
			),
		Total: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges with taxes. Not required for POST.',
			),
		InvoiceTotalAmount: z
			.number()
			.nullable()
			.optional()
			.describe('Not required for POST.'),
		InvoiceTotalTaxAmount: z
			.number()
			.nullable()
			.optional()
			.describe('Not required for POST.'),
	}),
});
const purchasesGetCreditNotesInput = z.strictObject({
	TaskID: guid.describe(
		'Returns detailed info of a particular Purchase Credit Note',
	),
	CombineAdditionalCharges: z
		.boolean()
		.optional()
		.describe("Show additional charges in 'Lines' array (Default = false)"),
});
const purchasesSaveCreditNoteDraftInput = z.strictObject({
	body: z
		.strictObject({
			TaskID: guid.describe('Unique Cin7 Core Purchase Task ID'),
			CombineAdditionalCharges: z
				.boolean()
				.nullable()
				.describe(
					'if true then additional charges lines displayed in Lines array',
				),
			CreditNoteNumber: z.string().nullable().describe('Credit Note Number'),
			CreditNoteDate: z.string().nullable().describe('Credit Note Date'),
			Lines: z.array(inPurchaseInvoiceLineModel),
			AdditionalCharges: z
				.array(inPurchaseInvoiceAdditionalChargeModel)
				.optional(),
			Unstock: z.array(inPurchaseUnStockLineModel),
			TotalBeforeTax: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges without taxes. Not required for POST.',
				),
			Tax: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges taxes. Not required for POST.',
				),
			Total: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges with taxes. Not required for POST.',
				),
		})
		.refine((v) => v.Lines.length > 0 || Boolean(v.AdditionalCharges?.length), {
			path: ['Lines'],
			message: 'An empty list would empty the document',
		}),
});
const purchasesSaveCreditNoteInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique Cin7 Core Purchase Task ID'),
		CombineAdditionalCharges: z
			.boolean()
			.nullable()
			.describe(
				'if true then additional charges lines displayed in Lines array',
			),
		CreditNoteNumber: z.string().nullable().describe('Credit Note Number'),
		CreditNoteDate: z.string().nullable().describe('Credit Note Date'),
		Status: z
			.string()
			.describe(
				'Purchase Credit Note Status. Possible Values are NOT AVAILABLE,DRAFT,AUTHORISED,VOIDED. For POST only DRAFT and AUTHORISED values accepted',
			),
		Lines: z.array(inPurchaseInvoiceLineModel),
		AdditionalCharges: z
			.array(inPurchaseInvoiceAdditionalChargeModel)
			.optional(),
		Unstock: z.array(inPurchaseUnStockLineModel),
		TotalBeforeTax: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges without taxes. Not required for POST.',
			),
		Tax: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges taxes. Not required for POST.',
			),
		Total: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges with taxes. Not required for POST.',
			),
	}),
});
const purchasePaymentsListInput = z.strictObject({
	TaskID: guid.describe(
		'Returns detailed info of a particular Purchase Payments',
	),
});
const purchasePaymentsCreateInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique Cin7 Core Purchase Task ID.'),
		Type: z
			.string()
			.describe(
				'Available values are PREPAYMENT,PAYMENT,REFUND. Available for POST',
			),
		Reference: z
			.string()
			.nullable()
			.optional()
			.describe('Payment reference number. Available for POST/PUT'),
		Amount: z
			.number()
			.positive()
			.describe(
				'Payment amount in customer currency. Available for POST/PUT. For PUT is not available when payment is a deposit.',
			),
		DatePaid: z
			.string()
			.nullable()
			.describe('Date when payment has been made. Available for POST/PUT'),
		Account: z
			.string()
			.nullable()
			.describe(
				'Account Code of the bank/payment account from Chart of accounts. Available for POST/PUT. For PUT is not available when payment is a deposit.',
			),
		CurrencyRate: z
			.number()
			.nullable()
			.describe(
				'Currency Conversion rate expressed as number of Base currency units for one Customer currency unit. Available for POST/PUT',
			),
		DateCreated: z
			.string()
			.nullable()
			.optional()
			.describe('Date of creation payment record.'),
		DepositID: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Identifier of deposit. Available for POST. The payment is taken from deposit if it is specified. Can be used only with Type=PAYMENT.',
			),
	}),
});
const purchasePaymentsUpdateInput = z.strictObject({
	body: z
		.strictObject({
			TaskID: guid.describe('Unique Cin7 Core Purchase Task ID.'),
			ID: guid.describe('Identifier of payment. Available for PUT'),
			Type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Available values are PREPAYMENT,PAYMENT,REFUND. Available for POST',
				),
			Reference: z
				.string()
				.nullable()
				.optional()
				.describe('Payment reference number. Available for POST/PUT'),
			Amount: z
				.number()
				.positive()
				.describe(
					'Payment amount in customer currency. Available for POST/PUT. For PUT is not available when payment is a deposit.',
				),
			DatePaid: z
				.string()
				.nullable()
				.describe('Date when payment has been made. Available for POST/PUT'),
			Account: z
				.string()
				.nullable()
				.describe(
					'Account Code of the bank/payment account from Chart of accounts. Available for POST/PUT. For PUT is not available when payment is a deposit.',
				),
			CurrencyRate: z
				.number()
				.nullable()
				.describe(
					'Currency Conversion rate expressed as number of Base currency units for one Customer currency unit. Available for POST/PUT',
				),
			DateCreated: z
				.string()
				.nullable()
				.optional()
				.describe('Date of creation payment record.'),
			DepositID: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Identifier of deposit. Available for POST. The payment is taken from deposit if it is specified. Can be used only with Type=PAYMENT.',
				),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const purchasePaymentsDeleteInput = z.strictObject({
	ID: guid.describe('ID of Payment to Delete'),
	DeleteAllocation: z
		.boolean()
		.optional()
		.describe('Delete allocated payments (Default = true)'),
});
const purchaseJournalsGetInput = z.strictObject({
	TaskID: guid.describe(
		'Returns detailed info of a particular Purchase Manual Journals',
	),
});
const purchaseJournalsSaveDraftInput = z.strictObject({
	body: z
		.strictObject({
			TaskID: guid.describe('Unique Cin7 Core Purchase ID'),
			Lines: z.array(inPurchaseManualJournalLineModel),
		})
		.refine((v) => v.Lines.length > 0, {
			path: ['Lines'],
			message: 'An empty list would empty the document',
		}),
});
const purchaseJournalsSaveInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique Cin7 Core Purchase ID'),
		Status: z
			.enum(['NOT AVAILABLE', 'DRAFT', 'AUTHORISED'])
			.describe(
				'Manual Journal Status. Available values are NOT AVAILABLE, DRAFT, AUTHORISED. Available values for POST are DRAFT, AUTHORISED',
			),
		Lines: z.array(inPurchaseManualJournalLineModel),
	}),
});
const purchasesListAttachmentsInput = z.strictObject({
	TaskID: guid.describe('Returns Payment info of a particular purchase'),
});
const purchasesDeleteAttachmentInput = z.strictObject({
	ID: guid.describe('ID of Purchase Attachment to delete'),
});
const advancedPurchasesGetInput = z.strictObject({
	ID: guid.describe('Returns detailed info of a particular Purchase'),
	CombineAdditionalCharges: z
		.boolean()
		.optional()
		.describe("Show additional charges in 'Lines' array (Default = false)"),
});
const advancedPurchasesCreateInput = z.strictObject({
	body: z
		.strictObject({
			SupplierID: z
				.string()
				.nullable()
				.optional()
				.describe('Identifier of Supplier. Required if Supplier not provided'),
			Supplier: z
				.string()
				.nullable()
				.optional()
				.describe('Supplier name. Required if SupplierID not provided'),
			Contact: z
				.string()
				.nullable()
				.optional()
				.describe('Supplier Contact name'),
			Phone: z
				.string()
				.nullable()
				.optional()
				.describe('Supplier Contact phone'),
			BlindReceipt: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True if there is no order in the purchase. False is default',
				),
			Approach: z
				.string()
				.nullable()
				.describe(
					'INVOICE for Invoice First, or STOCK for Stock First. For Service Purchases Approach is always Invoice First',
				),
			BillingAddress: inAddressModel
				.optional()
				.describe('Purchase Billing address'),
			ShippingAddress: inPurchaseShippingAddressModel
				.optional()
				.describe('Purchase Shipping address'),
			TaxRule: z
				.string()
				.nullable()
				.optional()
				.describe('Default Tax Rule name selected for Purchase'),
			TaxCalculation: z
				.string()
				.nullable()
				.optional()
				.describe('Inclusive or Exclusive'),
			Terms: z.string().nullable().optional().describe('Payment terms name'),
			RequiredBy: z
				.string()
				.nullable()
				.optional()
				.describe('Date when shipment is due'),
			Location: z
				.string()
				.nullable()
				.describe('Default location to store stock to'),
			PurchaseType: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Can be used only in POST. Available values: Simple and Advanced',
				),
			Note: z.string().nullable().optional().describe('Custom Purchase note'),
			IsServiceOnly: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True if purchase is Service-Only Purchase. False is for Simple and Advanced purchases',
				),
			CurrencyRate: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Conversion Rate expressed as number of Base currency units for one Supplier currency unit',
				),
			AdditionalAttributes: inAdditionalAttributeModel
				.optional()
				.describe('Purchase Additional Attributes'),
		})
		.refine((v) => Boolean(v.SupplierID || v.Supplier), {
			path: ['SupplierID'],
			message: 'Send SupplierID or Supplier',
		}),
});
const advancedPurchasesUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ID: guid.describe('Unique Cin7 Core Purchase ID.Required for PUT'),
			SupplierID: z
				.string()
				.nullable()
				.optional()
				.describe('Identifier of Supplier. Required if Supplier not provided'),
			Supplier: z
				.string()
				.nullable()
				.optional()
				.describe('Supplier name. Required if SupplierID not provided'),
			Contact: z
				.string()
				.nullable()
				.optional()
				.describe('Supplier Contact name'),
			Phone: z
				.string()
				.nullable()
				.optional()
				.describe('Supplier Contact phone'),
			BlindReceipt: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True if there is no order in the purchase. False is default',
				),
			Approach: z
				.string()
				.nullable()
				.optional()
				.describe(
					'INVOICE for Invoice First, or STOCK for Stock First. For Service Purchases Approach is always Invoice First',
				),
			BillingAddress: inAddressModel
				.optional()
				.describe('Purchase Billing address'),
			ShippingAddress: inPurchaseShippingAddressModel
				.optional()
				.describe('Purchase Shipping address'),
			TaxRule: z
				.string()
				.nullable()
				.optional()
				.describe('Default Tax Rule name selected for Purchase'),
			TaxCalculation: z
				.string()
				.nullable()
				.optional()
				.describe('Inclusive or Exclusive'),
			Terms: z.string().nullable().optional().describe('Payment terms name'),
			RequiredBy: z
				.string()
				.nullable()
				.optional()
				.describe('Date when shipment is due'),
			Location: z
				.string()
				.nullable()
				.describe('Default location to store stock to'),
			PurchaseType: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Can be used only in POST. Available values: Simple and Advanced',
				),
			Note: z.string().nullable().optional().describe('Custom Purchase note'),
			IsServiceOnly: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'True if purchase is Service-Only Purchase. False is for Simple and Advanced purchases',
				),
			CurrencyRate: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Conversion Rate expressed as number of Base currency units for one Supplier currency unit',
				),
			AdditionalAttributes: inAdditionalAttributeModel
				.optional()
				.describe('Purchase Additional Attributes'),
			InventoryAccount: z.string().optional(),
			BaseCurrency: z.string().optional(),
			SupplierCurrency: z.string().optional(),
			OrderNumber: z.string().optional(),
			Type: z.string().optional(),
			CombinedInvoiceStatus: z.string().optional(),
			CombinedReceivingStatus: z.string().optional(),
			CombinedPaymentStatus: z.string().optional(),
			OrderDate: z.string().optional(),
			Status: z.string().optional(),
			RelatedDropShipSaleTask: z.json().optional(),
			LastUpdatedDate: z.string().optional(),
			Order: z
				.strictObject({
					Memo: z.string().optional(),
					Status: z.string().optional(),
					Lines: z.array(z.json()).optional(),
					AdditionalCharges: z.array(z.json()).optional(),
					Prepayments: z.array(z.json()).optional(),
					TotalBeforeTax: z.number().optional(),
					Tax: z.number().optional(),
					Total: z.number().optional(),
				})
				.optional(),
			StockReceived: z
				.array(
					z.strictObject({
						TaskID: z.string().optional(),
						InvoicingAndReceivingNumber: z.number().optional(),
						Status: z.string().optional(),
						Lines: z.array(z.json()).optional(),
					}),
				)
				.optional(),
			PutAway: z
				.array(
					z.strictObject({
						TaskID: z.string().optional(),
						InvoicingAndReceivingNumber: z.number().optional(),
						Status: z.string().optional(),
						Lines: z.array(z.json()).optional(),
					}),
				)
				.optional(),
			Invoice: z
				.array(
					z.strictObject({
						TaskID: z.string().optional(),
						InvoicingAndReceivingNumber: z.number().optional(),
						InvoiceDate: z.json().optional(),
						InvoiceDueDate: z.json().optional(),
						InvoiceNumber: z.string().optional(),
						Status: z.string().optional(),
						Lines: z.array(z.json()).optional(),
						AdditionalCharges: z.array(z.json()).optional(),
						Payments: z.array(z.json()).optional(),
						TotalBeforeTax: z.number().optional(),
						Tax: z.number().optional(),
						Total: z.number().optional(),
						Paid: z.number().optional(),
					}),
				)
				.optional(),
			CreditNote: z
				.array(
					z.strictObject({
						TaskID: z.string().optional(),
						CreditNoteInvoiceNumber: z.string().optional(),
						CreditNoteNumber: z.string().optional(),
						CreditNoteDate: z.json().optional(),
						Status: z.string().optional(),
						Lines: z.array(z.json()).optional(),
						AdditionalCharges: z.array(z.json()).optional(),
						Refunds: z.array(z.json()).optional(),
						Unstock: z.array(z.json()).optional(),
						TotalBeforeTax: z.number().optional(),
						Tax: z.number().optional(),
						Total: z.number().optional(),
					}),
				)
				.optional(),
			ManualJournals: z
				.array(
					z.strictObject({
						TaskID: z.string().optional(),
						InvoicingAndReceivingNumber: z.number().optional(),
						Status: z.string().optional(),
						Lines: z.array(z.json()).optional(),
					}),
				)
				.optional(),
			Attachments: z.array(z.json()).optional(),
			InventoryMovements: z.array(z.json()).optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change')
		.refine((v) => Boolean(v.SupplierID || v.Supplier), {
			path: ['SupplierID'],
			message: 'Send SupplierID or Supplier',
		}),
});
const advancedPurchasesVoidInput = z.strictObject({
	ID: guid.describe('ID of Purchase to Void or Undo'),
});
const advancedPurchasesUndoInput = z.strictObject({
	ID: guid.describe('ID of Purchase to Void or Undo'),
});
const advancedPurchasesGetReceiptsInput = z.strictObject({
	PurchaseID: guid.describe(
		'Returns detailed info of a particular Advanced Purchase Stock Received',
	),
});
const advancedPurchasesSaveReceiptDraftInput = z.strictObject({
	body: z.strictObject({
		PurchaseID: guid.describe('Unique Cin7 Core Purchase Master Task ID'),
		TaskID: z
			.string()
			.nullable()
			.optional()
			.describe('Unique Cin7 Core Purchase Stock Receiving Task ID'),
		Lines: z.array(inAdvancedPurchaseStockLineModel).optional(),
	}),
});
const advancedPurchasesSaveReceiptInput = z.strictObject({
	body: z.strictObject({
		PurchaseID: guid.describe('Unique Cin7 Core Purchase Master Task ID'),
		TaskID: z
			.string()
			.nullable()
			.optional()
			.describe('Unique Cin7 Core Purchase Stock Receiving Task ID'),
		Status: z
			.string()
			.describe(
				'Purchase Stock Received Status. Possible Values are NOT AVAILABLE,DRAFT,AUTHORISED,VOIDED. For POST and PUT only DRAFT and AUTHORISED values accepted',
			),
		Lines: z.array(inAdvancedPurchaseStockLineModel).optional(),
		StockReceiving: z
			.array(
				z.strictObject({
					TaskID: z.string().optional(),
					Status: z.string().optional(),
					Lines: z
						.array(
							z.strictObject({
								Date: z.string().optional(),
								Quantity: z.number().optional(),
								ProductID: z.string().optional(),
								SKU: z.string().optional(),
								Name: z.string().optional(),
								LocationID: z.json().optional(),
								Location: z.json().optional(),
								Received: z.boolean().optional(),
								BatchSN: z.string().optional(),
								SupplierSKU: z.string().optional(),
								ExpiryDate: z.string().nullable().optional(),
							}),
						)
						.optional(),
				}),
			)
			.optional(),
	}),
});
const advancedPurchasesGetInvoicesInput = z.strictObject({
	PurchaseID: guid.describe(
		'Returns detailed info of a particular Advanced Purchase Invoice',
	),
	CombineAdditionalCharges: z
		.boolean()
		.optional()
		.describe("Show additional charges in 'Lines' array (Default = false)"),
});
const advancedPurchasesSaveInvoiceDraftInput = z.strictObject({
	body: z
		.strictObject({
			PurchaseID: guid,
			TaskID: guid.describe('Unique Cin7 Core Purchase Invoice Task ID'),
			CombineAdditionalCharges: z
				.boolean()
				.nullable()
				.describe(
					'if true then additional charges lines displayed in Lines array',
				),
			InvoiceDate: z
				.string()
				.nullable()
				.describe(
					'Date when invoice created. Default value is current date, used if not specified.',
				),
			InvoiceDueDate: z
				.string()
				.nullable()
				.describe(
					'Date until invoice is valid. If not specified, used default value from Terms.',
				),
			InvoiceNumber: z
				.string()
				.nullable()
				.optional()
				.describe('Invoice Number (auto-generated)'),
			Lines: z.array(inPurchaseInvoiceLineModel),
			AdditionalCharges: z
				.array(inPurchaseInvoiceAdditionalChargeModel)
				.optional(),
			TotalBeforeTax: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges without taxes. Not required for POST.',
				),
			Tax: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges taxes. Not required for POST.',
				),
			Total: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges with taxes. Not required for POST.',
				),
			InvoiceTotalAmount: z
				.number()
				.nullable()
				.optional()
				.describe('Not required for POST.'),
			InvoiceTotalTaxAmount: z
				.number()
				.nullable()
				.optional()
				.describe('Not required for POST.'),
		})
		.refine((v) => v.Lines.length > 0 || Boolean(v.AdditionalCharges?.length), {
			path: ['Lines'],
			message: 'An empty list would empty the document',
		}),
});
const advancedPurchasesSaveInvoiceInput = z.strictObject({
	body: z.strictObject({
		PurchaseID: guid,
		TaskID: guid.describe('Unique Cin7 Core Purchase Invoice Task ID'),
		CombineAdditionalCharges: z
			.boolean()
			.nullable()
			.describe(
				'if true then additional charges lines displayed in Lines array',
			),
		InvoiceDate: z
			.string()
			.nullable()
			.describe(
				'Date when invoice created. Default value is current date, used if not specified.',
			),
		InvoiceDueDate: z
			.string()
			.nullable()
			.describe(
				'Date until invoice is valid. If not specified, used default value from Terms.',
			),
		InvoiceNumber: z
			.string()
			.nullable()
			.optional()
			.describe('Invoice Number (auto-generated)'),
		Status: z
			.string()
			.describe(
				'Purchase Invoice Status. Possible Values are NOT AVAILABLE,DRAFT,AUTHORISED,VOIDED, PAID. For POST only DRAFT and AUTHORISED values accepted',
			),
		Lines: z.array(inPurchaseInvoiceLineModel),
		AdditionalCharges: z
			.array(inPurchaseInvoiceAdditionalChargeModel)
			.optional(),
		TotalBeforeTax: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges without taxes. Not required for POST.',
			),
		Tax: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges taxes. Not required for POST.',
			),
		Total: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges with taxes. Not required for POST.',
			),
		InvoiceTotalAmount: z
			.number()
			.nullable()
			.optional()
			.describe('Not required for POST.'),
		InvoiceTotalTaxAmount: z
			.number()
			.nullable()
			.optional()
			.describe('Not required for POST.'),
	}),
});
const advancedPurchasesGetCreditNotesInput = z.strictObject({
	PurchaseID: guid.describe(
		'Returns detailed info of a particular Purchase Credit Notes',
	),
	CombineAdditionalCharges: z
		.boolean()
		.optional()
		.describe("Show additional charges in 'Lines' array (Default = false)"),
});
const advancedPurchasesSaveCreditNoteDraftInput = z.strictObject({
	body: z
		.strictObject({
			PurchaseID: guid,
			TaskID: guid.describe('Unique Cin7 Core Purchase Credit Note Task ID'),
			CombineAdditionalCharges: z
				.boolean()
				.nullable()
				.describe(
					'if true then additional charges lines displayed in Lines array',
				),
			CreditNoteNumber: z.string().nullable().describe('Credit Note Number'),
			CreditNoteDate: z.string().nullable().describe('Credit Note Date'),
			CreditNoteInvoiceNumber: z
				.string()
				.nullable()
				.describe('Invoice Number for Credit Note'),
			Lines: z.array(inPurchaseInvoiceLineModel),
			AdditionalCharges: z
				.array(inPurchaseInvoiceAdditionalChargeModel)
				.optional(),
			Unstock: z.array(inPurchaseUnStockLineModel),
			TotalBeforeTax: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges without taxes. Not required for POST.',
				),
			Tax: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges taxes. Not required for POST.',
				),
			Total: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sum of order lines and additional charges with taxes. Not required for POST.',
				),
		})
		.refine((v) => v.Lines.length > 0 || Boolean(v.AdditionalCharges?.length), {
			path: ['Lines'],
			message: 'An empty list would empty the document',
		}),
});
const advancedPurchasesSaveCreditNoteInput = z.strictObject({
	body: z.strictObject({
		PurchaseID: guid,
		TaskID: guid.describe('Unique Cin7 Core Purchase Credit Note Task ID'),
		CombineAdditionalCharges: z
			.boolean()
			.nullable()
			.describe(
				'if true then additional charges lines displayed in Lines array',
			),
		CreditNoteNumber: z.string().nullable().describe('Credit Note Number'),
		CreditNoteDate: z.string().nullable().describe('Credit Note Date'),
		CreditNoteInvoiceNumber: z
			.string()
			.nullable()
			.describe('Invoice Number for Credit Note'),
		Status: z
			.string()
			.describe(
				'Purchase Credit Note Status. Possible Values are NOT AVAILABLE,DRAFT,AUTHORISED,VOIDED. For POST only DRAFT and AUTHORISED values accepted',
			),
		Lines: z.array(inPurchaseInvoiceLineModel),
		AdditionalCharges: z
			.array(inPurchaseInvoiceAdditionalChargeModel)
			.optional(),
		Unstock: z.array(inPurchaseUnStockLineModel),
		TotalBeforeTax: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges without taxes. Not required for POST.',
			),
		Tax: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges taxes. Not required for POST.',
			),
		Total: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sum of order lines and additional charges with taxes. Not required for POST.',
			),
	}),
});
const advancedPurchasesUpdateReceiptInput = z.strictObject({
	body: z.strictObject({
		PurchaseID: guid.describe('Unique Cin7 Core Purchase Master Task ID'),
		TaskID: z
			.string()
			.nullable()
			.optional()
			.describe('Unique Cin7 Core Purchase Stock Receiving Task ID'),
		Status: z
			.string()
			.describe(
				'Purchase Stock Received Status. Possible Values are NOT AVAILABLE,DRAFT,AUTHORISED,VOIDED. For POST and PUT only DRAFT and AUTHORISED values accepted',
			),
		Lines: z.array(inAdvancedPurchaseStockLineModel),
		StockReceiving: z
			.array(
				z.strictObject({
					TaskID: z.string().optional(),
					Status: z.string().optional(),
					Lines: z
						.array(
							z.strictObject({
								Date: z.string().optional(),
								Quantity: z.number().optional(),
								ProductID: z.string().optional(),
								SKU: z.string().optional(),
								Name: z.string().optional(),
								LocationID: z.json().optional(),
								Location: z.json().optional(),
								Received: z.boolean().optional(),
								BatchSN: z.string().optional(),
								SupplierSKU: z.string().optional(),
								ExpiryDate: z.string().nullable().optional(),
							}),
						)
						.optional(),
				}),
			)
			.optional(),
	}),
});
const purchaseReceiptsVoidInput = z.strictObject({
	TaskID: guid.describe('ID of Stock Receiving Purchase to Void or Undo'),
});
const purchaseReceiptsUndoInput = z.strictObject({
	TaskID: guid.describe('ID of Stock Receiving Purchase to Void or Undo'),
});
const purchaseInvoicesVoidInput = z.strictObject({
	TaskID: guid.describe('ID of Invoice Purchase to Void or Undo'),
});
const purchaseInvoicesUndoInput = z.strictObject({
	TaskID: guid.describe('ID of Invoice Purchase to Void or Undo'),
});
const purchaseCreditNotesDeleteInput = z.strictObject({
	TaskID: guid.describe('ID of Credit Note Purchase to Void'),
});
const advancedPurchasesGetPutAwayInput = z.strictObject({
	PurchaseID: guid.describe(
		'Returns detailed info of a particular Advanced Purchase Put Away',
	),
});
const advancedPurchasesSavePutAwayDraftInput = z.strictObject({
	body: z.strictObject({
		PurchaseID: guid.describe('Unique Cin7 Core Purchase ID.'),
		TaskID: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Identifier of the Purchase Put Away task. Optional. When it is omitted or equals 00000000-0000-0000-0000-000000000000, a new stock receiving task is created.',
			),
		Lines: z
			.array(inAdvancedPurchasePutAwayLineRequest)
			.optional()
			.describe(
				'Stock lines to add. Send an empty list to authorise an existing put away.',
			),
	}),
});
const advancedPurchasesSavePutAwayInput = z.strictObject({
	body: z.strictObject({
		PurchaseID: guid.describe('Unique Cin7 Core Purchase ID.'),
		TaskID: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Identifier of the Purchase Put Away task. Optional. When it is omitted or equals 00000000-0000-0000-0000-000000000000, a new stock receiving task is created.',
			),
		Status: z
			.string()
			.describe('Purchase Put Away status. POST accepts DRAFT and AUTHORISED.'),
		Lines: z
			.array(inAdvancedPurchasePutAwayLineRequest)
			.optional()
			.describe(
				'Stock lines to add. Send an empty list to authorise an existing put away.',
			),
	}),
});
const advancedPurchasePaymentsListInput = z.strictObject({
	PurchaseID: guid.describe(
		'Returns detailed info of a particular Purchase Payments',
	),
	OrderNumber: z
		.string()
		.optional()
		.describe(
			'Returns detailed info of a particular Purchase Payments with Purchase Order Number',
		),
	InvoiceNumber: z
		.string()
		.optional()
		.describe(
			'Returns detailed info of a particular Purchase Payments with Invoice Number',
		),
	CreditNoteNumber: z
		.string()
		.optional()
		.describe(
			'Returns detailed info of a particular Purchase Payments with Credit Note Number',
		),
});
const advancedPurchasePaymentsCreateInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique Cin7 Core Purchase Task ID.'),
		Type: z
			.string()
			.describe(
				'Available values are PREPAYMENT,PAYMENT,REFUND. Available for POST',
			),
		Reference: z
			.string()
			.nullable()
			.optional()
			.describe('Payment reference number. Available for POST/PUT'),
		Amount: z
			.number()
			.positive()
			.describe(
				'Payment amount in customer currency. Available for POST/PUT. For PUT is not available when payment is a deposit.',
			),
		DatePaid: z
			.string()
			.nullable()
			.describe('Date when payment has been made. Available for POST/PUT'),
		Account: z
			.string()
			.nullable()
			.describe(
				'Account Code of the bank/payment account from Chart of accounts. Available for POST/PUT. For PUT is not available when payment is a deposit.',
			),
		CurrencyRate: z
			.number()
			.nullable()
			.describe(
				'Currency Conversion rate expressed as number of Base currency units for one Customer currency unit. Available for POST/PUT',
			),
		DateCreated: z
			.string()
			.nullable()
			.optional()
			.describe('Date of creation payment record.'),
		DepositID: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Identifier of deposit. Available for POST. The payment is taken from deposit if it is specified. Can be used only with Type=PAYMENT.',
			),
	}),
});
const advancedPurchasePaymentsUpdateInput = z.strictObject({
	body: z
		.strictObject({
			TaskID: guid.describe('Unique Cin7 Core Purchase Task ID.'),
			ID: guid.describe('Identifier of payment. Available for PUT'),
			Type: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Available values are PREPAYMENT,PAYMENT,REFUND. Available for POST',
				),
			Reference: z
				.string()
				.nullable()
				.optional()
				.describe('Payment reference number. Available for POST/PUT'),
			Amount: z
				.number()
				.positive()
				.describe(
					'Payment amount in customer currency. Available for POST/PUT. For PUT is not available when payment is a deposit.',
				),
			DatePaid: z
				.string()
				.nullable()
				.describe('Date when payment has been made. Available for POST/PUT'),
			Account: z
				.string()
				.nullable()
				.describe(
					'Account Code of the bank/payment account from Chart of accounts. Available for POST/PUT. For PUT is not available when payment is a deposit.',
				),
			CurrencyRate: z
				.number()
				.nullable()
				.describe(
					'Currency Conversion rate expressed as number of Base currency units for one Customer currency unit. Available for POST/PUT',
				),
			DateCreated: z
				.string()
				.nullable()
				.optional()
				.describe('Date of creation payment record.'),
			DepositID: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Identifier of deposit. Available for POST. The payment is taken from deposit if it is specified. Can be used only with Type=PAYMENT.',
				),
			PurchaseID: z.string().optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const advancedPurchasePaymentsDeleteInput = z.strictObject({
	ID: guid.describe('ID of Payment to Delete'),
	DeleteAllocation: z
		.boolean()
		.optional()
		.describe('Delete allocated payments (Default = true)'),
});
const advancedPurchaseJournalsGetInput = z.strictObject({
	PurchaseID: guid.describe(
		'Returns detailed info of a particular Purchase Manual Journals',
	),
});
const advancedPurchaseJournalsSaveDraftInput = z.strictObject({
	body: z
		.strictObject({
			PurchaseID: guid,
			TaskID: guid.describe('Unique Cin7 Core Purchase Invoice Task ID'),
			Lines: z.array(inPurchaseManualJournalLineModel),
		})
		.refine((v) => v.Lines.length > 0, {
			path: ['Lines'],
			message: 'An empty list would empty the document',
		}),
});
const advancedPurchaseJournalsSaveInput = z.strictObject({
	body: z.strictObject({
		PurchaseID: guid,
		TaskID: guid.describe('Unique Cin7 Core Purchase Invoice Task ID'),
		Status: z
			.enum(['NOT AVAILABLE', 'DRAFT', 'AUTHORISED'])
			.describe(
				'Manual Journal Status. Available values are NOT AVAILABLE, DRAFT, AUTHORISED. Available values for POST are DRAFT, AUTHORISED',
			),
		Lines: z.array(inPurchaseManualJournalLineModel),
	}),
});
const advancedPurchaseJournalsDeleteInput = z.strictObject({
	TaskID: guid.describe('ID of Purchase task to undo manual journals'),
});
const stockAdjustmentsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	Status: z
		.string()
		.optional()
		.describe('Only return stock adjustments with specified status'),
});
const stockAdjustmentsGetInput = z.strictObject({
	TaskID: guid.describe(
		'Returns detailed info of a particular Stock Adjustment',
	),
});
const stockAdjustmentsCreateDraftInput = z.strictObject({
	body: z.strictObject({
		EffectiveDate: z.string().nullable().describe('Date of transaction'),
		Account: z
			.string()
			.nullable()
			.optional()
			.describe('Expense account for inventory adjustment'),
		Reference: z.string().nullable().optional().describe('Custom reference'),
		Comment: z.string().nullable().optional().describe('Comment'),
		UpdateOnHand: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'If true, adjusts on hand quantity, otherwise adjusts available quantity. If UpdateOnHand is not provided, it will be treated as false by default.',
			),
		Lines: z.array(inNewStockLineModel),
		StocktakeNumber: z.string().nullable().optional(),
	}),
});
const stockAdjustmentsCreateInput = z.strictObject({
	body: z.strictObject({
		EffectiveDate: z.string().nullable().describe('Date of transaction'),
		Status: z
			.enum(['DRAFT', 'COMPLETED'])
			.describe(
				'Status of stock adjustment. Available values are DRAFT,COMPLETED.',
			),
		Account: z
			.string()
			.nullable()
			.optional()
			.describe('Expense account for inventory adjustment'),
		Reference: z.string().nullable().optional().describe('Custom reference'),
		Comment: z.string().nullable().optional().describe('Comment'),
		UpdateOnHand: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'If true, adjusts on hand quantity, otherwise adjusts available quantity. If UpdateOnHand is not provided, it will be treated as false by default.',
			),
		Lines: z.array(inNewStockLineModel),
		StocktakeNumber: z.string().nullable().optional(),
		ExistingStockLines: z
			.array(
				z.strictObject({
					ProductID: z.string().optional(),
					SKU: z.string().optional(),
					ProductName: z.string().optional(),
					QuantityOnHand: z.number().optional(),
					Available: z.number().optional(),
					Adjustment: z.number().optional(),
					LocationID: z.string().optional(),
					Location: z.string().optional(),
					BatchSN: z.json().optional(),
					ExpiryDate: z.json().optional(),
					Comments: z.string().optional(),
					ProductLength: z.number().optional(),
					ProductWidth: z.number().optional(),
					ProductHeight: z.number().optional(),
					ProductWeight: z.number().optional(),
					ProductCustomField1: z.json().optional(),
					ProductCustomField2: z.json().optional(),
					ProductCustomField3: z.json().optional(),
					ProductCustomField4: z.json().optional(),
					ProductCustomField5: z.json().optional(),
					ProductCustomField6: z.json().optional(),
					ProductCustomField7: z.json().optional(),
					ProductCustomField8: z.json().optional(),
					ProductCustomField9: z.json().optional(),
					ProductCustomField10: z.json().optional(),
				}),
			)
			.optional(),
		NewStockLines: z.array(z.json()).optional(),
		Transactions: z.array(z.json()).optional(),
	}),
});
const stockAdjustmentsUpdateInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe(
			'Unique Cin7 Core Stock Adjustment ID. Required for PUT',
		),
		EffectiveDate: z.string().nullable().describe('Date of transaction'),
		Status: z
			.enum(['DRAFT', 'COMPLETED'])
			.describe(
				'Status of stock adjustment. Available values are DRAFT,COMPLETED.',
			),
		Account: z
			.string()
			.nullable()
			.optional()
			.describe('Expense account for inventory adjustment'),
		Reference: z.string().nullable().optional().describe('Custom reference'),
		Comment: z.string().nullable().optional().describe('Comment'),
		UpdateOnHand: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'If true, adjusts on hand quantity, otherwise adjusts available quantity. If UpdateOnHand is not provided, it will be treated as false by default.',
			),
		Lines: z.array(inNewStockLineModel),
		StocktakeNumber: z.string().nullable().optional(),
		ExistingStockLines: z
			.array(
				z.strictObject({
					ProductID: z.string().optional(),
					SKU: z.string().optional(),
					ProductName: z.string().optional(),
					QuantityOnHand: z.number().optional(),
					Available: z.number().optional(),
					Adjustment: z.number().optional(),
					LocationID: z.string().optional(),
					Location: z.string().optional(),
					BatchSN: z.json().optional(),
					ExpiryDate: z.json().optional(),
					Comments: z.string().optional(),
					ProductLength: z.number().optional(),
					ProductWidth: z.number().optional(),
					ProductHeight: z.number().optional(),
					ProductWeight: z.number().optional(),
					ProductCustomField1: z.json().optional(),
					ProductCustomField2: z.json().optional(),
					ProductCustomField3: z.json().optional(),
					ProductCustomField4: z.json().optional(),
					ProductCustomField5: z.json().optional(),
					ProductCustomField6: z.json().optional(),
					ProductCustomField7: z.json().optional(),
					ProductCustomField8: z.json().optional(),
					ProductCustomField9: z.json().optional(),
					ProductCustomField10: z.json().optional(),
				}),
			)
			.optional(),
		NewStockLines: z.array(z.json()).optional(),
		Transactions: z.array(z.json()).optional(),
	}),
});
const stockAdjustmentsVoidInput = z.strictObject({
	ID: guid.describe('ID of Stock Adjustment to Void'),
});
const stockAdjustmentsUndoInput = z.strictObject({
	ID: guid.describe('ID of Stock Adjustment to Void'),
});
const stockTakesListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	Status: z
		.string()
		.optional()
		.describe('Only return stock take with specified status'),
	Search: z
		.string()
		.optional()
		.describe(
			'Only return stock takes with search value contained in one of these fields: StocktakeNumber, LastUpdatedBy, Reference',
		),
	LocationID: z
		.string()
		.optional()
		.describe('Only return stock takes with specified location'),
});
const stockTakesGetInput = z.strictObject({
	TaskID: guid.describe('Returns detailed info of a particular Stock Take'),
	includeAUOM: z
		.boolean()
		.optional()
		.describe(
			'When true, include additional units of measure on the stock take lines.',
		),
});
const stockTakesCreateDraftInput = z.strictObject({
	body: z
		.strictObject({
			EffectiveDate: z.string().nullable().describe('Date of transaction'),
			StocktakeNumber: z
				.string()
				.nullable()
				.optional()
				.describe('Stock Take Number (auto-generated).'),
			Account: z
				.string()
				.nullable()
				.describe('Expense account for inventory adjustment'),
			LocationID: z
				.string()
				.nullable()
				.optional()
				.describe('Location ID. Required if Location is empty'),
			Location: z
				.string()
				.nullable()
				.optional()
				.describe('Location Name. Required if LocationID is empty'),
			Tags: z
				.array(z.string())
				.optional()
				.describe(
					'Tags used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			PickZones: z
				.array(z.string())
				.optional()
				.describe(
					'Pick Zones used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			StockLocators: z
				.array(z.string())
				.optional()
				.describe(
					'Stock Locators used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			Categories: z
				.array(inIDNameModel)
				.optional()
				.describe(
					'Categories used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			Brands: z
				.array(inIDNameModel)
				.optional()
				.describe(
					'Brands used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			Bins: z
				.array(inIDNameModel)
				.optional()
				.describe(
					'Bins used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			Reference: z.string().nullable().optional().describe('Custom reference'),
			NonZeroStockOnHandProducts: z
				.array(inExistingStockLineModel)
				.optional()
				.describe(
					'Lines will be automatically filled with filtered products which have non empty stock.(in POST method or in PUT method if status is changing from DRAFT to IN PROGRESS.',
				),
			ZeroStockOnHandProducts: z.array(inNewStockLineModel).optional(),
			Transactions: z
				.array(inTransactionStockLineModel)
				.optional()
				.describe('Created transactions due to stock changes.'),
			UseRelativeQuantity: z
				.union([z.boolean(), z.number()])
				.nullable()
				.optional()
				.describe(
					'Indicates whether zero-stock products should be included in the stocktake.true – includes products with zero stockfalse – excludes products with zero stock',
				),
		})
		.refine((v) => Boolean(v.LocationID || v.Location), {
			path: ['LocationID'],
			message: 'Send LocationID or Location',
		}),
});
const stockTakesCreateInput = z.strictObject({
	body: z
		.strictObject({
			EffectiveDate: z.string().nullable().describe('Date of transaction'),
			StocktakeNumber: z
				.string()
				.nullable()
				.optional()
				.describe('Stock Take Number (auto-generated).'),
			Status: z
				.enum(['DRAFT', 'IN PROGRESS', 'COMPLETED', 'VOIDED'])
				.nullable()
				.optional()
				.describe(
					'Status of stocktake. Available values are DRAFT, IN PROGRESS, COMPLETED, VOIDED. Required for PUT',
				),
			Account: z
				.string()
				.nullable()
				.describe('Expense account for inventory adjustment'),
			LocationID: z
				.string()
				.nullable()
				.optional()
				.describe('Location ID. Required if Location is empty'),
			Location: z
				.string()
				.nullable()
				.optional()
				.describe('Location Name. Required if LocationID is empty'),
			Tags: z
				.array(z.string())
				.optional()
				.describe(
					'Tags used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			PickZones: z
				.array(z.string())
				.optional()
				.describe(
					'Pick Zones used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			StockLocators: z
				.array(z.string())
				.optional()
				.describe(
					'Stock Locators used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			Categories: z
				.array(inIDNameModel)
				.optional()
				.describe(
					'Categories used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			Brands: z
				.array(inIDNameModel)
				.optional()
				.describe(
					'Brands used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			Bins: z
				.array(inIDNameModel)
				.optional()
				.describe(
					'Bins used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			Reference: z.string().nullable().optional().describe('Custom reference'),
			NonZeroStockOnHandProducts: z
				.array(inExistingStockLineModel)
				.optional()
				.describe(
					'Lines will be automatically filled with filtered products which have non empty stock.(in POST method or in PUT method if status is changing from DRAFT to IN PROGRESS.',
				),
			ZeroStockOnHandProducts: z.array(inNewStockLineModel).optional(),
			Transactions: z
				.array(inTransactionStockLineModel)
				.optional()
				.describe('Created transactions due to stock changes.'),
			UseRelativeQuantity: z
				.union([z.boolean(), z.number()])
				.nullable()
				.optional()
				.describe(
					'Indicates whether zero-stock products should be included in the stocktake.true – includes products with zero stockfalse – excludes products with zero stock',
				),
		})
		.refine((v) => Boolean(v.LocationID || v.Location), {
			path: ['LocationID'],
			message: 'Send LocationID or Location',
		}),
});
const stockTakesUpdateInput = z.strictObject({
	body: z
		.strictObject({
			TaskID: guid.describe('Unique Cin7 Core Stock Take ID. Required for PUT'),
			EffectiveDate: z.string().nullable().describe('Date of transaction'),
			StocktakeNumber: z
				.string()
				.nullable()
				.optional()
				.describe('Stock Take Number (auto-generated).'),
			Status: z
				.enum(['DRAFT', 'IN PROGRESS', 'COMPLETED', 'VOIDED'])
				.describe(
					'Status of stocktake. Available values are DRAFT, IN PROGRESS, COMPLETED, VOIDED. Required for PUT',
				),
			Account: z
				.string()
				.nullable()
				.describe('Expense account for inventory adjustment'),
			LocationID: z
				.string()
				.nullable()
				.optional()
				.describe('Location ID. Required if Location is empty'),
			Location: z
				.string()
				.nullable()
				.optional()
				.describe('Location Name. Required if LocationID is empty'),
			Tags: z
				.array(z.string())
				.optional()
				.describe(
					'Tags used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			PickZones: z
				.array(z.string())
				.optional()
				.describe(
					'Pick Zones used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			StockLocators: z
				.array(z.string())
				.optional()
				.describe(
					'Stock Locators used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			Categories: z
				.array(inIDNameModel)
				.optional()
				.describe(
					'Categories used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			Brands: z
				.array(inIDNameModel)
				.optional()
				.describe(
					'Brands used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			Bins: z
				.array(inIDNameModel)
				.optional()
				.describe(
					'Bins used for additional product filtration. Can be used to filter NonZeroStockOnHandProducts',
				),
			Reference: z.string().nullable().optional().describe('Custom reference'),
			NonZeroStockOnHandProducts: z
				.array(inExistingStockLineModel)
				.optional()
				.describe(
					'Lines will be automatically filled with filtered products which have non empty stock.(in POST method or in PUT method if status is changing from DRAFT to IN PROGRESS.',
				),
			ZeroStockOnHandProducts: z.array(inNewStockLineModel).optional(),
			Transactions: z
				.array(inTransactionStockLineModel)
				.optional()
				.describe('Created transactions due to stock changes.'),
			UseRelativeQuantity: z
				.union([z.boolean(), z.number()])
				.nullable()
				.optional()
				.describe(
					'Indicates whether zero-stock products should be included in the stocktake.true – includes products with zero stockfalse – excludes products with zero stock',
				),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change')
		.refine((v) => Boolean(v.LocationID || v.Location), {
			path: ['LocationID'],
			message: 'Send LocationID or Location',
		}),
});
const stockTakesVoidInput = z.strictObject({
	ID: guid.describe('ID of Stock Transfer to Void'),
});
const stockTakesUndoInput = z.strictObject({
	ID: guid.describe('ID of Stock Transfer to Void'),
});
const stockTransfersListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	Status: z
		.string()
		.optional()
		.describe('Only return stock take with specified status'),
	Search: z
		.string()
		.optional()
		.describe(
			'Only return stock transfers with search value contained in one of these fields: FromLocation, ToLocation, Status, CustomerReference, Number',
		),
});
const stockTransfersGetInput = z.strictObject({
	TaskID: guid.describe('Returns detailed info of a particular Stock Transfer'),
});
const stockTransfersCreateDraftInput = z.strictObject({
	body: z.strictObject({
		From: z
			.string()
			.nullable()
			.optional()
			.describe(
				'ID of location from which transfer was done. Required if FromLocation is null',
			),
		FromLocation: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Name of location from which transfer was done. Required if From is null',
			),
		To: z
			.string()
			.nullable()
			.optional()
			.describe(
				'ID of location to which transfer was done. Required if ToLocation is null',
			),
		ToLocation: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Name of location to which transfer was done. Required if To is null',
			),
		Number: z
			.string()
			.nullable()
			.optional()
			.describe('Stock Transfer Number (auto-generated).'),
		CostDistributionType: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Type of additional journals capitalization cost distribution. Available values are Cost, Quantity,Weight,Volume. Default value is Cost',
			),
		InTransitAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Asset Account holding stock value while it is in transit. Required if Status is IN TRANSIT.',
			),
		DepartureDate: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Date when stock left the From warehouse. Required if Status is IN TRANSIT.',
			),
		CompletionDate: z.string().nullable().describe('Date of transaction'),
		RequiredByDate: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Date when stock is required to be delivered to destination warehouse.',
			),
		Reference: z.string().nullable().optional().describe('Custom reference'),
		SkipOrder: z
			.boolean()
			.nullable()
			.optional()
			.describe('Skip stock transfer order. Default value true.'),
		Lines: z.array(inStockTransferLineModel),
		ManualJournals: z.array(z.json()).optional(),
	}),
});
const stockTransfersCreateInput = z.strictObject({
	body: z.strictObject({
		From: z
			.string()
			.nullable()
			.optional()
			.describe(
				'ID of location from which transfer was done. Required if FromLocation is null',
			),
		FromLocation: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Name of location from which transfer was done. Required if From is null',
			),
		To: z
			.string()
			.nullable()
			.optional()
			.describe(
				'ID of location to which transfer was done. Required if ToLocation is null',
			),
		ToLocation: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Name of location to which transfer was done. Required if To is null',
			),
		Status: z
			.enum(['DRAFT', 'IN TRANSIT', 'COMPLETED', 'VOIDED'])
			.describe(
				'Status of stock transfer. Available values are DRAFT, IN TRANSIT,COMPLETED,VOIDED.',
			),
		Number: z
			.string()
			.nullable()
			.optional()
			.describe('Stock Transfer Number (auto-generated).'),
		CostDistributionType: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Type of additional journals capitalization cost distribution. Available values are Cost, Quantity,Weight,Volume. Default value is Cost',
			),
		InTransitAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Asset Account holding stock value while it is in transit. Required if Status is IN TRANSIT.',
			),
		DepartureDate: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Date when stock left the From warehouse. Required if Status is IN TRANSIT.',
			),
		CompletionDate: z.string().nullable().describe('Date of transaction'),
		RequiredByDate: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Date when stock is required to be delivered to destination warehouse.',
			),
		Reference: z.string().nullable().optional().describe('Custom reference'),
		SkipOrder: z
			.boolean()
			.nullable()
			.optional()
			.describe('Skip stock transfer order. Default value true.'),
		Lines: z.array(inStockTransferLineModel),
		Order: inStockTransferOrderModel.optional(),
		ManualJournals: z.array(z.json()).optional(),
	}),
});
const stockTransfersUpdateInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe(
			'Unique Cin7 Core Stock Transfer ID.Required for PUT',
		),
		From: z
			.string()
			.nullable()
			.optional()
			.describe(
				'ID of location from which transfer was done. Required if FromLocation is null',
			),
		FromLocation: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Name of location from which transfer was done. Required if From is null',
			),
		To: z
			.string()
			.nullable()
			.optional()
			.describe(
				'ID of location to which transfer was done. Required if ToLocation is null',
			),
		ToLocation: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Name of location to which transfer was done. Required if To is null',
			),
		Status: z
			.enum(['DRAFT', 'IN TRANSIT', 'COMPLETED', 'VOIDED'])
			.describe(
				'Status of stock transfer. Available values are DRAFT, IN TRANSIT,COMPLETED,VOIDED.',
			),
		Number: z
			.string()
			.nullable()
			.optional()
			.describe('Stock Transfer Number (auto-generated).'),
		CostDistributionType: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Type of additional journals capitalization cost distribution. Available values are Cost, Quantity,Weight,Volume. Default value is Cost',
			),
		InTransitAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Asset Account holding stock value while it is in transit. Required if Status is IN TRANSIT.',
			),
		DepartureDate: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Date when stock left the From warehouse. Required if Status is IN TRANSIT.',
			),
		CompletionDate: z
			.string()
			.nullable()
			.optional()
			.describe('Date of transaction'),
		RequiredByDate: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Date when stock is required to be delivered to destination warehouse.',
			),
		Reference: z.string().nullable().optional().describe('Custom reference'),
		SkipOrder: z
			.boolean()
			.nullable()
			.optional()
			.describe('Skip stock transfer order. Default value true.'),
		Lines: z.array(inStockTransferLineModel).optional(),
		Order: inStockTransferOrderModel.optional(),
		ManualJournals: z.array(z.json()).optional(),
	}),
});
const stockTransfersVoidInput = z.strictObject({
	ID: guid.describe('ID of Stock Transfer to Void'),
});
const stockTransfersUndoInput = z.strictObject({
	ID: guid.describe('ID of Stock Transfer to Void'),
});
const stockTransfersGetOrderInput = z.strictObject({
	TaskID: guid.describe(
		'Returns detailed info of a particular Stock Transfer Order',
	),
});
const stockTransfersSaveOrderDraftInput = z.strictObject({
	body: z
		.strictObject({
			TaskID: guid.describe('Unique Cin7 Core Stock Transfer ID'),
			Lines: z.array(inStockTransferOrderLineModel),
		})
		.refine((v) => v.Lines.length > 0, {
			path: ['Lines'],
			message: 'An empty list would empty the document',
		}),
});
const stockTransfersSaveOrderInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique Cin7 Core Stock Transfer ID'),
		Status: z
			.enum(['DRAFT', 'AUTHORISED', 'NOT AVAILABLE'])
			.describe(
				'Status of stock transfer order. Available values are DRAFT, AUTHORISED, NOT AVAILABLE.',
			),
		Lines: z.array(inStockTransferOrderLineModel),
	}),
});
const writeOffsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page (Default: 1)'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100. (Default: 100)',
		),
	Status: z
		.string()
		.optional()
		.describe(
			'Only return Inventory Write-Off with specified status (Default: null)',
		),
	Search: z
		.string()
		.optional()
		.describe(
			'Only return Inventory Write-Off with search value contained in one of these fields: InventoryWriteOffNumber, Location, Status, Notes (Default: null)',
		),
});
const writeOffsGetInput = z.strictObject({
	TaskID: guid.describe(
		'Returns detailed info of a particular Inventory Write-Off',
	),
});
const writeOffsCreateDraftInput = z.strictObject({
	body: z
		.strictObject({
			LocationID: z
				.string()
				.nullable()
				.optional()
				.describe('Location ID. Required if Location is empty.'),
			Location: z
				.union([z.number(), z.string()])
				.nullable()
				.optional()
				.describe('Location Name. Required if LocationID is empty.'),
			Account: z.string().nullable().describe('Expense Account'),
			EffectiveDate: z
				.string()
				.nullable()
				.optional()
				.describe('Effective Date. Required if Status = COMPLETED.'),
			Notes: z.string().nullable().optional().describe('Notes'),
			Lines: z.array(inInventoryWriteOffLineModel).optional(),
		})
		.refine((v) => Boolean(v.LocationID || v.Location), {
			path: ['LocationID'],
			message: 'Send LocationID or Location',
		}),
});
const writeOffsCreateInput = z.strictObject({
	body: z
		.strictObject({
			Status: z
				.enum(['DRAFT', 'COMPLETED'])
				.describe(
					'Inventory Write-Off Task Status. Available values are DRAFT, COMPLETED',
				),
			LocationID: z
				.string()
				.nullable()
				.optional()
				.describe('Location ID. Required if Location is empty.'),
			Location: z
				.union([z.number(), z.string()])
				.nullable()
				.optional()
				.describe('Location Name. Required if LocationID is empty.'),
			Account: z.string().nullable().describe('Expense Account'),
			EffectiveDate: z
				.string()
				.nullable()
				.optional()
				.describe('Effective Date. Required if Status = COMPLETED.'),
			Notes: z.string().nullable().optional().describe('Notes'),
			Lines: z.array(inInventoryWriteOffLineModel).optional(),
			InventoryWriteOffNumber: z.string().optional(),
			Transactions: z.array(z.json()).optional(),
			Errors: z.array(z.json()).optional(),
		})
		.refine((v) => Boolean(v.LocationID || v.Location), {
			path: ['LocationID'],
			message: 'Send LocationID or Location',
		}),
});
const writeOffsUpdateInput = z.strictObject({
	body: z
		.strictObject({
			TaskID: guid.describe('Unique ID. Required for PUT.'),
			Status: z
				.enum(['DRAFT', 'COMPLETED'])
				.describe(
					'Inventory Write-Off Task Status. Available values are DRAFT, COMPLETED',
				),
			LocationID: z
				.string()
				.nullable()
				.optional()
				.describe('Location ID. Required if Location is empty.'),
			Location: z
				.union([z.number(), z.string()])
				.nullable()
				.optional()
				.describe('Location Name. Required if LocationID is empty.'),
			Account: z.string().nullable().describe('Expense Account'),
			EffectiveDate: z
				.string()
				.nullable()
				.optional()
				.describe('Effective Date. Required if Status = COMPLETED.'),
			Notes: z.string().nullable().optional().describe('Notes'),
			Lines: z.array(inInventoryWriteOffLineModel).optional(),
			InventoryWriteOffNumber: z.string().optional(),
			Transactions: z.array(z.json()).optional(),
			Errors: z.array(z.json()).optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change')
		.refine((v) => Boolean(v.LocationID || v.Location), {
			path: ['LocationID'],
			message: 'Send LocationID or Location',
		}),
});
const writeOffsVoidInput = z.strictObject({
	ID: guid.describe('ID of Inventory Write-Off to Void or Undo'),
});
const writeOffsUndoInput = z.strictObject({
	ID: guid.describe('ID of Inventory Write-Off to Void or Undo'),
});
const assembliesListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page (Default: 1)'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100. (Default: 100)',
		),
	Status: z
		.string()
		.optional()
		.describe(
			'Only return Finished Goods with specified status (Default: null)',
		),
	Search: z
		.string()
		.optional()
		.describe(
			'Only return Finished Goods with search value contained in one of these fields: AssemblyNumber, Location, Status, Name, ProductCode, BatchSN, Notes (Default: null)',
		),
	SaleID: z
		.string()
		.optional()
		.describe('Only return Finished Goods related to particular Sale'),
});
const assembliesGetInput = z.strictObject({
	TaskID: guid.describe('Returns detailed info of a particular Finished Goods'),
});
const assembliesCreateDraftInput = z.strictObject({
	body: z
		.strictObject({
			ProductID: z
				.string()
				.nullable()
				.optional()
				.describe('Product ID. Required if ProductCode is empty'),
			ProductCode: z
				.string()
				.nullable()
				.optional()
				.describe('Product Code. Required if ProductID is empty'),
			LocationID: z
				.string()
				.nullable()
				.optional()
				.describe('Location ID. Required if Location is empty'),
			Location: z
				.union([z.number(), z.string()])
				.nullable()
				.optional()
				.describe('Location Name. Required if LocationID is empty'),
			BinID: z.string().nullable().optional().describe('Bin ID'),
			Bin: z
				.union([z.number(), z.string()])
				.nullable()
				.optional()
				.describe('Bin Name'),
			WIPAccount: z.string().nullable().describe('Work in Progress Account'),
			WIPDate: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Work in Progress Date. Required if Status is AUTHORISED, IN PROGRESS or COMPLETED.',
				),
			Account: z.string().nullable().describe('Finished Goods Account'),
			Quantity: z.number().describe('Quantity'),
			CompletionDate: z
				.string()
				.nullable()
				.optional()
				.describe('Completion Date. Required if Status is COMPLETED'),
			BatchSN: z.string().nullable().optional().describe('Batch serial number'),
			ExpiryDate: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Batch Expiry Date. Required if Product CostingMethod is FESN or FEBATCH.',
				),
			Notes: z.string().nullable().optional().describe('Notes'),
			CustomField1: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 1 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField2: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 2 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField3: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 3 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField4: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 4 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField5: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 5 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField6: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 6 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField7: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 7 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField8: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 8 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField9: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 9 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField10: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 10 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			ProductName: z.string().nullable().optional(),
		})
		.refine((v) => Boolean(v.ProductID || v.ProductCode), {
			path: ['ProductID'],
			message: 'Send ProductID or ProductCode',
		})
		.refine((v) => Boolean(v.LocationID || v.Location), {
			path: ['LocationID'],
			message: 'Send LocationID or Location',
		}),
});
const assembliesCreateInput = z.strictObject({
	body: z
		.strictObject({
			Status: z
				.enum(['DRAFT', 'AUTHORISED', 'IN PROGRESS', 'COMPLETED'])
				.describe(
					'Finished Goods Task Status. Available values are DRAFT,AUTHORISED,IN PROGRESS,COMPLETED.',
				),
			ProductID: z
				.string()
				.nullable()
				.optional()
				.describe('Product ID. Required if ProductCode is empty'),
			ProductCode: z
				.string()
				.nullable()
				.optional()
				.describe('Product Code. Required if ProductID is empty'),
			LocationID: z
				.string()
				.nullable()
				.optional()
				.describe('Location ID. Required if Location is empty'),
			Location: z
				.union([z.number(), z.string()])
				.nullable()
				.optional()
				.describe('Location Name. Required if LocationID is empty'),
			BinID: z.string().nullable().optional().describe('Bin ID'),
			Bin: z
				.union([z.number(), z.string()])
				.nullable()
				.optional()
				.describe('Bin Name'),
			WIPAccount: z.string().nullable().describe('Work in Progress Account'),
			WIPDate: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Work in Progress Date. Required if Status is AUTHORISED, IN PROGRESS or COMPLETED.',
				),
			Account: z.string().nullable().describe('Finished Goods Account'),
			Quantity: z.number().describe('Quantity'),
			CompletionDate: z
				.string()
				.nullable()
				.optional()
				.describe('Completion Date. Required if Status is COMPLETED'),
			BatchSN: z.string().nullable().optional().describe('Batch serial number'),
			ExpiryDate: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Batch Expiry Date. Required if Product CostingMethod is FESN or FEBATCH.',
				),
			Notes: z.string().nullable().optional().describe('Notes'),
			CustomField1: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 1 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField2: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 2 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField3: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 3 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField4: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 4 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField5: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 5 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField6: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 6 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField7: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 7 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField8: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 8 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField9: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 9 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField10: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 10 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			ProductName: z.string().nullable().optional(),
			AssemblyNumber: z.string().optional(),
			AssemblyInstructionURL: z.string().optional(),
			OrderLines: z
				.array(
					z.strictObject({
						ProductID: z.string().optional(),
						ProductCode: z.string().optional(),
						Name: z.string().optional(),
						ExpenseAccount: z.json().optional(),
						Quantity: z.number().optional(),
						Unit: z.string().optional(),
						WastagePercent: z.number().optional(),
						WastageQuantity: z.number().optional(),
						TotalQuantity: z.number().optional(),
						TotalCost: z.number().optional(),
					}),
				)
				.optional(),
			PickLines: z
				.array(
					z.strictObject({
						ProductID: z.string().optional(),
						ProductCode: z.string().optional(),
						Name: z.string().optional(),
						BinID: z.string().optional(),
						Bin: z.string().optional(),
						BatchSN: z.json().optional(),
						ExpiryDate: z.json().optional(),
						Quantity: z.number().optional(),
						Unit: z.string().optional(),
						Cost: z.number().optional(),
					}),
				)
				.optional(),
			Transactions: z.array(z.json()).optional(),
			Errors: z.array(z.json()).optional(),
		})
		.refine((v) => Boolean(v.ProductID || v.ProductCode), {
			path: ['ProductID'],
			message: 'Send ProductID or ProductCode',
		})
		.refine((v) => Boolean(v.LocationID || v.Location), {
			path: ['LocationID'],
			message: 'Send LocationID or Location',
		}),
});
const assembliesUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ID: guid.describe('ID of Finished Goods.'),
			ProductID: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Product ID. Required if ProductCode is empty. Can only be changed in DRAFT status, otherwise ignored.',
				),
			ProductCode: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Product Code. Required if ProductID is empty. Can only be changed in DRAFT status, otherwise ignored.',
				),
			LocationID: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Location ID. Required if Location is empty. Can only be changed in DRAFT status, otherwise ignored.',
				),
			Location: z
				.union([z.number(), z.string()])
				.nullable()
				.optional()
				.describe(
					'Location Name. Required if LocationID is empty. Can only be changed in DRAFT status, otherwise ignored.',
				),
			BinID: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Bin ID. Can only be changed in DRAFT status, otherwise ignored.',
				),
			Bin: z
				.union([z.number(), z.string()])
				.nullable()
				.optional()
				.describe(
					'Bin Name. Can only be changed in DRAFT status, otherwise ignored.',
				),
			WIPAccount: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Work in Progress Account. Can only be changed in DRAFT, AUTHORISED statuses, otherwise ignored.',
				),
			WIPDate: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Work in Progress Date. Can only be changed in DRAFT, AUTHORISED statuses, otherwise ignored.',
				),
			Account: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Finished Goods Account. Can only be changed in DRAFT status, otherwise ignored.',
				),
			Quantity: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Quantity. Can only be changed in DRAFT, AUTHORISED, IN PROGRESS statuses, otherwise ignored.',
				),
			CompletionDate: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Completion Date. Can only be changed in DRAFT, AUTHORISED, IN PROGRESS statuses, otherwise ignored.',
				),
			BatchSN: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Batch serial number. Can only be changed in DRAFT, AUTHORISED, IN PROGRESS statuses, otherwise ignored.',
				),
			ExpiryDate: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Batch Expiry Date. Can only be changed in DRAFT, AUTHORISED, IN PROGRESS statuses, otherwise ignored.',
				),
			Notes: z.string().nullable().optional().describe('Notes'),
			CustomField1: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 1 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField2: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 2 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField3: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 3 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField4: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 4 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField5: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 5 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField6: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 6 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField7: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 7 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField8: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 8 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField9: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 9 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			CustomField10: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Value of Finished Goods additional attribute 10 Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
				),
			ProductName: z.string().nullable().optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change')
		.refine((v) => Boolean(v.ProductID || v.ProductCode), {
			path: ['ProductID'],
			message: 'Send ProductID or ProductCode',
		})
		.refine((v) => Boolean(v.LocationID || v.Location), {
			path: ['LocationID'],
			message: 'Send LocationID or Location',
		}),
});
const assembliesVoidInput = z.strictObject({
	ID: guid.describe('ID of Finished Goods to Void or Undo'),
});
const assembliesUndoInput = z.strictObject({
	ID: guid.describe('ID of Finished Goods to Void or Undo'),
});
const assembliesGetOrderInput = z.strictObject({
	TaskID: guid.describe('Returns Order info of a particular Finished Goods'),
});
const assembliesSaveOrderDraftInput = z.strictObject({
	body: z
		.strictObject({
			TaskID: guid.describe('Unique ID.'),
			OrderLines: z.array(inFinishedGoodsOrderLineModel),
		})
		.refine((v) => v.OrderLines.length > 0, {
			path: ['OrderLines'],
			message: 'An empty list would empty the document',
		}),
});
const assembliesSaveOrderInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique ID.'),
		Status: z
			.enum(['DRAFT', 'AUTHORISED', 'IN PROGRESS', 'COMPLETED', 'VOIDED'])
			.describe(
				'Finished Goods Task Status. Available values are DRAFT,AUTHORISED,IN PROGRESS,COMPLETED,VOIDED. Available values for POST are DRAFT and AUTHORISED.',
			),
		OrderLines: z.array(inFinishedGoodsOrderLineModel),
	}),
});
const assembliesGetPickInput = z.strictObject({
	TaskID: guid.describe('Returns Pick info of a particular Finished Goods'),
});
const assembliesSavePickInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique ID.'),
		Status: z
			.enum(['DRAFT', 'AUTHORISED', 'IN PROGRESS', 'COMPLETED', 'VOIDED'])
			.describe(
				'Finished Goods Task Status. Available values are DRAFT,AUTHORISED,IN PROGRESS,COMPLETED,VOIDED. Available values for POST are AUTHORISED, IN PROGRESS and COMPLETED.',
			),
		WIPAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Work in Progress Account. Read-only if current Status is not AUTHORISED',
			),
		WIPDate: z
			.string()
			.nullable()
			.optional()
			.describe(
				"Work in Progress Date. If Status is COMPLETED but task's WIPDate is empty, current date will be set. Read-only if current Status is not AUTHORISED",
			),
		Account: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Finished Goods Account. Read-only if current Status is not AUTHORISED or IN PROGRESS',
			),
		CompletionDate: z
			.string()
			.nullable()
			.describe(
				"Completion Date. If Status is COMPLETED but task's CompletionDate is empty, current date will be set. Read-only if current Status is not AUTHORISED or IN PROGRESS",
			),
		PickLines: z.array(inFinishedGoodsPickLineModel),
	}),
});
const disassembliesListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page (Default: 1)'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100. (Default: 100)',
		),
	Status: z
		.string()
		.optional()
		.describe('Only return Disassembly with specified status (Default: null)'),
	Search: z
		.string()
		.optional()
		.describe(
			'Only return Disassembly with search value contained in one of these fields: DisassemblyNumber, Location, Status, Name, ProductCode (Default: null)',
		),
});
const disassembliesGetInput = z.strictObject({
	TaskID: guid.describe('Returns detailed info of a particular Disassembly'),
});
const disassembliesCreateDraftInput = z.strictObject({
	body: z
		.strictObject({
			ProductID: z
				.string()
				.nullable()
				.optional()
				.describe('Product ID. Required if ProductCode is empty'),
			ProductCode: z
				.string()
				.nullable()
				.optional()
				.describe('Product Code. Required if ProductID is empty'),
			LocationID: z
				.string()
				.nullable()
				.optional()
				.describe('Location ID. Required if Location is empty'),
			Location: z
				.union([z.number(), z.string()])
				.nullable()
				.optional()
				.describe('Location Name. Required if LocationID is empty'),
			WIPAccount: z.string().nullable().describe('Work in Progress Account'),
			Quantity: z.number().describe('Quantity'),
			ProductName: z.string().nullable().optional(),
			CompletionDate: z.string().nullable().optional(),
		})
		.refine((v) => Boolean(v.ProductID || v.ProductCode), {
			path: ['ProductID'],
			message: 'Send ProductID or ProductCode',
		})
		.refine((v) => Boolean(v.LocationID || v.Location), {
			path: ['LocationID'],
			message: 'Send LocationID or Location',
		}),
});
const disassembliesCreateInput = z.strictObject({
	body: z
		.strictObject({
			Status: z
				.enum(['DRAFT', 'AUTHORISED', 'IN PROGRESS', 'COMPLETED'])
				.describe(
					'Disassembly Task Status. Available values are DRAFT,AUTHORISED,IN PROGRESS,COMPLETED.',
				),
			ProductID: z
				.string()
				.nullable()
				.optional()
				.describe('Product ID. Required if ProductCode is empty'),
			ProductCode: z
				.string()
				.nullable()
				.optional()
				.describe('Product Code. Required if ProductID is empty'),
			LocationID: z
				.string()
				.nullable()
				.optional()
				.describe('Location ID. Required if Location is empty'),
			Location: z
				.union([z.number(), z.string()])
				.nullable()
				.optional()
				.describe('Location Name. Required if LocationID is empty'),
			WIPAccount: z.string().nullable().describe('Work in Progress Account'),
			Quantity: z.number().describe('Quantity'),
			ProductName: z.string().nullable().optional(),
			CompletionDate: z.string().nullable().optional(),
			DisassemblyNumber: z.string().optional(),
			AssemblyInstructionURL: z.string().optional(),
			PickLines: z
				.array(
					z.strictObject({
						BinID: z.json().optional(),
						Bin: z.json().optional(),
						Date: z.string().optional(),
						BatchSN: z.string().optional(),
						ExpiryDate: z.string().optional(),
						Available: z.number().optional(),
						UnitCost: z.number().optional(),
						Quantity: z.number().optional(),
						TotalCost: z.number().optional(),
					}),
				)
				.optional(),
			OrderLines: z
				.array(
					z.strictObject({
						ProductID: z.string().optional(),
						ProductCode: z.string().optional(),
						Name: z.string().optional(),
						BinID: z.json().optional(),
						Bin: z.json().optional(),
						Unit: z.string().optional(),
						BatchSN: z.json().optional(),
						ExpiryDate: z.json().optional(),
						Account: z.string().optional(),
						Quantity: z.number().optional(),
						Cost: z.number().optional(),
					}),
				)
				.optional(),
			OrderServiceLines: z
				.array(
					z.strictObject({
						ProductID: z.string().optional(),
						Name: z.string().optional(),
						Account: z.string().optional(),
						Comments: z.string().optional(),
						Amount: z.number().optional(),
					}),
				)
				.optional(),
			Transactions: z
				.array(
					z.strictObject({
						ID: z.string().optional(),
						EffectiveDate: z.string().optional(),
						Debit: z.string().optional(),
						Credit: z.string().optional(),
						Amount: z.number().optional(),
					}),
				)
				.optional(),
			Errors: z.array(z.json()).optional(),
		})
		.refine((v) => Boolean(v.ProductID || v.ProductCode), {
			path: ['ProductID'],
			message: 'Send ProductID or ProductCode',
		})
		.refine((v) => Boolean(v.LocationID || v.Location), {
			path: ['LocationID'],
			message: 'Send LocationID or Location',
		}),
});
const disassembliesVoidInput = z.strictObject({
	ID: guid.describe('ID of Disassembly to Void or Undo'),
});
const disassembliesUndoInput = z.strictObject({
	ID: guid.describe('ID of Disassembly to Void or Undo'),
});
const disassembliesGetOrderInput = z.strictObject({
	TaskID: guid.describe('Returns Order info of a particular Disassembly'),
});
const disassembliesSaveOrderInput = z.strictObject({
	body: z.strictObject({
		TaskID: guid.describe('Unique ID.'),
		Status: z
			.enum(['DRAFT', 'WORK IN PROGRESS', 'COMPLETED', 'VOIDED'])
			.describe(
				'Disassembly Task Status. Available values are DRAFT,WORK IN PROGRESS,COMPLETED,VOIDED. Available values for POST are WORK IN PROGRESS and COMPLETED.',
			),
		OrderLines: z.array(inDisassemblyOrderLineModel),
		CompletionDate: z.string().nullable().optional(),
		OrderServiceLines: z
			.array(
				z.strictObject({
					ProductID: z.string().nullable().optional(),
					Name: z.string().nullable().optional(),
					Account: z.string().nullable().optional(),
					Comments: z.string().nullable().optional(),
					Amount: z.number().nullable().optional(),
				}),
			)
			.optional(),
	}),
});
const journalsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page (Default: 1)'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100. (Default: 100)',
		),
	TaskID: z
		.string()
		.optional()
		.describe('Returns detailed info of a particular Journal'),
	Status: z
		.string()
		.optional()
		.describe('"Only return Journals with specified status (Default: null)'),
	Search: z
		.string()
		.optional()
		.describe(
			'Only return Journals with search value contained in one of these fields: JournalNumber, Status, Narration, Notes (Default: null)',
		),
});
const journalsCreateDraftInput = z.strictObject({
	body: z.strictObject({
		Currency: z.string().nullable().describe('Currency code.'),
		CurrencyConversionRate: z
			.number()
			.nullable()
			.describe(
				'Conversion rate between tenant currency and Currency currency.',
			),
		EffectiveDate: z.string().nullable().describe('Effective Date.'),
		Narration: z.string().nullable().optional().describe('Narration'),
		Notes: z.string().nullable().optional().describe('Notes'),
		Lines: z.array(inJournalLineModel).optional(),
		Attachments: z.array(inAttachmentLineModel).optional(),
	}),
});
const journalsCreateInput = z.strictObject({
	body: z.strictObject({
		Status: z
			.enum(['DRAFT', 'COMPLETED', 'VOIDED'])
			.describe(
				'Journal Status. Available values are DRAFT, COMPLETED, VOIDED',
			),
		Currency: z.string().nullable().describe('Currency code.'),
		CurrencyConversionRate: z
			.number()
			.nullable()
			.describe(
				'Conversion rate between tenant currency and Currency currency.',
			),
		EffectiveDate: z.string().nullable().describe('Effective Date.'),
		Narration: z.string().nullable().optional().describe('Narration'),
		Notes: z.string().nullable().optional().describe('Notes'),
		Lines: z.array(inJournalLineModel).optional(),
		Attachments: z.array(inAttachmentLineModel).optional(),
	}),
});
const journalsUpdateInput = z.strictObject({
	body: z
		.strictObject({
			TaskID: guid.describe('Unique ID. Required for PUT'),
			Status: z
				.enum(['DRAFT', 'COMPLETED', 'VOIDED'])
				.describe(
					'Journal Status. Available values are DRAFT, COMPLETED, VOIDED',
				),
			Currency: z.string().nullable().describe('Currency code.'),
			CurrencyConversionRate: z
				.number()
				.nullable()
				.describe(
					'Conversion rate between tenant currency and Currency currency.',
				),
			EffectiveDate: z.string().nullable().describe('Effective Date.'),
			Narration: z.string().nullable().optional().describe('Narration'),
			Notes: z.string().nullable().optional().describe('Notes'),
			Lines: z.array(inJournalLineModel).optional(),
			Attachments: z.array(inAttachmentLineModel).optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const journalsVoidInput = z.strictObject({
	ID: guid.describe('ID of Journal to Void or Undo'),
});
const journalsUndoInput = z.strictObject({
	ID: guid.describe('ID of Journal to Void or Undo'),
});
const moneyTasksListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page (Default: 1)'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100. (Default: 100)',
		),
	Status: z
		.string()
		.optional()
		.describe('"Only return Money Task with specified status (Default: null)'),
	Search: z
		.string()
		.optional()
		.describe(
			'Only return Money Task with search value contained in one of these fields: SupplierCustomerName, Reference, BankAccountCode, Memo, TotalAmount, CustomField(1-10) (Default: null)',
		),
	TaskType: z
		.string()
		.optional()
		.describe(
			'"Only return Money Task with specified TaskType (Default: null)',
		),
});
const moneyTasksGetInput = z.strictObject({
	TaskID: guid.describe('Returns detailed info of a particular Money Task'),
});
const moneyTasksCreateDraftInput = z.strictObject({
	body: z.strictObject({
		TaskType: z
			.string()
			.nullable()
			.describe(
				'Task Type. Available values are Spend Money, Receive Money, Transfer Money',
			),
		BankAccount: z.string().nullable().describe('Bank Account Number.'),
		CurrencyConversionRate: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Conversion rate between BankAccount currency and base currency. If not passed, will be calculated automatically as base currency / bank account currency.',
			),
		SupplierCustomerName: z
			.string()
			.nullable()
			.optional()
			.describe('Customer or Supplier who receive/spend money.'),
		SupplierID: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Supplier ID. CustomerID and SupplierID are mutually exclusive.',
			),
		CustomerID: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Customer ID. CustomerID and SupplierID are mutually exclusive.',
			),
		Reference: z.string().nullable().optional().describe('Custom reference'),
		Date: z.string().nullable().describe('Date of money operation.'),
		TaxInclusive: z
			.boolean()
			.nullable()
			.optional()
			.describe('true if inclusive. Default false.'),
		Note: z.string().nullable().optional().describe('Custom note.'),
		Lines: z.array(inMoneyTaskLineModel).optional(),
		Transactions: z.array(inTransactionStockLineModel).optional(),
		Attachments: z
			.array(inAttachmentLineModel)
			.optional()
			.describe('Sale Attachments'),
		SupplierCustomer: z.string().optional(),
	}),
});
const moneyTasksCreateInput = z.strictObject({
	body: z.strictObject({
		TaskType: z
			.string()
			.nullable()
			.describe(
				'Task Type. Available values are Spend Money, Receive Money, Transfer Money',
			),
		Status: z
			.enum(['DRAFT', 'COMPLETED', 'VOIDED'])
			.describe(
				'Money Task Status. Available values are DRAFT, COMPLETED, VOIDED',
			),
		BankAccount: z.string().nullable().describe('Bank Account Number.'),
		CurrencyConversionRate: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Conversion rate between BankAccount currency and base currency. If not passed, will be calculated automatically as base currency / bank account currency.',
			),
		SupplierCustomerName: z
			.string()
			.nullable()
			.optional()
			.describe('Customer or Supplier who receive/spend money.'),
		SupplierID: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Supplier ID. CustomerID and SupplierID are mutually exclusive.',
			),
		CustomerID: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Customer ID. CustomerID and SupplierID are mutually exclusive.',
			),
		Reference: z.string().nullable().optional().describe('Custom reference'),
		Date: z.string().nullable().describe('Date of money operation.'),
		TaxInclusive: z
			.boolean()
			.nullable()
			.optional()
			.describe('true if inclusive. Default false.'),
		Note: z.string().nullable().optional().describe('Custom note.'),
		Lines: z.array(inMoneyTaskLineModel).optional(),
		Transactions: z.array(inTransactionStockLineModel).optional(),
		Attachments: z
			.array(inAttachmentLineModel)
			.optional()
			.describe('Sale Attachments'),
		SupplierCustomer: z.string().optional(),
	}),
});
const moneyTasksUpdateInput = z.strictObject({
	body: z
		.strictObject({
			TaskID: guid.describe('Unique ID. Required for PUT'),
			TaskType: z
				.string()
				.nullable()
				.describe(
					'Task Type. Available values are Spend Money, Receive Money, Transfer Money',
				),
			Status: z
				.enum(['DRAFT', 'COMPLETED', 'VOIDED'])
				.describe(
					'Money Task Status. Available values are DRAFT, COMPLETED, VOIDED',
				),
			BankAccount: z.string().nullable().describe('Bank Account Number.'),
			CurrencyConversionRate: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Conversion rate between BankAccount currency and base currency. If not passed, will be calculated automatically as base currency / bank account currency.',
				),
			SupplierCustomerName: z
				.string()
				.nullable()
				.optional()
				.describe('Customer or Supplier who receive/spend money.'),
			SupplierID: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Supplier ID. CustomerID and SupplierID are mutually exclusive.',
				),
			CustomerID: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Customer ID. CustomerID and SupplierID are mutually exclusive.',
				),
			Reference: z.string().nullable().optional().describe('Custom reference'),
			Date: z.string().nullable().describe('Date of money operation.'),
			TaxInclusive: z
				.boolean()
				.nullable()
				.optional()
				.describe('true if inclusive. Default false.'),
			Note: z.string().nullable().optional().describe('Custom note.'),
			Lines: z.array(inMoneyTaskLineModel).optional(),
			Transactions: z.array(inTransactionStockLineModel).optional(),
			Attachments: z
				.array(inAttachmentLineModel)
				.optional()
				.describe('Sale Attachments'),
			SupplierCustomer: z.string().optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const moneyTasksVoidInput = z.strictObject({
	ID: guid.describe('ID of Money Task to Void or Undo'),
});
const moneyTasksUndoInput = z.strictObject({
	ID: guid.describe('ID of Money Task to Void or Undo'),
});
const bankTransfersGetInput = z.strictObject({
	TaskID: guid.describe('Returns detailed info of a particular Bank Transfer'),
});
const bankTransfersCreateDraftInput = z.strictObject({
	body: z.strictObject({
		FromAccount: z.string().nullable().describe('From Bank Account Number.'),
		ToAccount: z.string().nullable().describe('To Bank Account Number.'),
		FromAmount: z
			.number()
			.nullable()
			.describe('From Amount. In From Bank Account currency.'),
		ToAmount: z
			.number()
			.nullable()
			.describe('To Amount. In To Bank Account currency.'),
		CurrencyConversionRate: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Conversion rate between BankAccount currency and base currency. Will be calculated automatically as From Bank Account currency / To Bank Account currency.',
			),
		Reference: z.string().nullable().optional().describe('Custom reference'),
		Date: z.string().nullable().describe('Date of Bank Transfer.'),
		Note: z.string().nullable().optional().describe('Custom note.'),
		Transactions: z.array(inTransactionStockLineModel).optional(),
		Attachments: z
			.array(inAttachmentLineModel)
			.optional()
			.describe('Sale Attachments'),
	}),
});
const bankTransfersCreateInput = z.strictObject({
	body: z.strictObject({
		Status: z
			.enum(['DRAFT', 'COMPLETED', 'VOIDED'])
			.describe(
				'Bank Transfer Status. Available values are DRAFT, COMPLETED, VOIDED',
			),
		FromAccount: z.string().nullable().describe('From Bank Account Number.'),
		ToAccount: z.string().nullable().describe('To Bank Account Number.'),
		FromAmount: z
			.number()
			.nullable()
			.describe('From Amount. In From Bank Account currency.'),
		ToAmount: z
			.number()
			.nullable()
			.describe('To Amount. In To Bank Account currency.'),
		CurrencyConversionRate: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Conversion rate between BankAccount currency and base currency. Will be calculated automatically as From Bank Account currency / To Bank Account currency.',
			),
		Reference: z.string().nullable().optional().describe('Custom reference'),
		Date: z.string().nullable().describe('Date of Bank Transfer.'),
		Note: z.string().nullable().optional().describe('Custom note.'),
		Transactions: z.array(inTransactionStockLineModel).optional(),
		Attachments: z
			.array(inAttachmentLineModel)
			.optional()
			.describe('Sale Attachments'),
	}),
});
const bankTransfersUpdateInput = z.strictObject({
	body: z
		.strictObject({
			TaskID: guid.describe('Unique ID. Required for PUT'),
			Status: z
				.enum(['DRAFT', 'COMPLETED', 'VOIDED'])
				.describe(
					'Bank Transfer Status. Available values are DRAFT, COMPLETED, VOIDED',
				),
			FromAccount: z.string().nullable().describe('From Bank Account Number.'),
			ToAccount: z.string().nullable().describe('To Bank Account Number.'),
			FromAmount: z
				.number()
				.nullable()
				.describe('From Amount. In From Bank Account currency.'),
			ToAmount: z
				.number()
				.nullable()
				.describe('To Amount. In To Bank Account currency.'),
			CurrencyConversionRate: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Conversion rate between BankAccount currency and base currency. Will be calculated automatically as From Bank Account currency / To Bank Account currency.',
				),
			Reference: z.string().nullable().optional().describe('Custom reference'),
			Date: z.string().nullable().describe('Date of Bank Transfer.'),
			Note: z.string().nullable().optional().describe('Custom note.'),
			Transactions: z.array(inTransactionStockLineModel).optional(),
			Attachments: z
				.array(inAttachmentLineModel)
				.optional()
				.describe('Sale Attachments'),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const bankTransfersVoidInput = z.strictObject({
	ID: guid.describe('ID of Money Task to Void or Undo'),
});
const bankTransfersUndoInput = z.strictObject({
	ID: guid.describe('ID of Money Task to Void or Undo'),
});
const factoryCalendarsGetInput = z.strictObject({
	Year: z.number().int().describe('The year of the Factory Calendar'),
});
const factoryCalendarsCreateInput = z.strictObject({
	body: z.strictObject({
		Year: z.union([z.string(), z.number()]).nullable().describe('Short'),
		WeekStart: z
			.string()
			.nullable()
			.describe(
				'Required for POST. Possible values are values: Monday; Tuesday; Wednesday; Thursday; Friday; Saturday; Sunday.',
			),
		FactoryCalendarDays: z
			.array(z.union([z.string(), z.record(z.string(), z.json())]))
			.describe(
				'Required for POST. There should be data for each days in a week (7 items).',
			),
		FactoryCalendarSpecialDays: z
			.array(z.union([z.string(), z.record(z.string(), z.json())]))
			.optional()
			.describe('Data will be deleted if received collection is empty.'),
	}),
});
const factoryCalendarsUpdateInput = z.strictObject({
	body: z.strictObject({
		Year: z.union([z.string(), z.number()]).nullable().describe('Short'),
		WeekStart: z
			.string()
			.nullable()
			.describe(
				'Required for POST. Possible values are values: Monday; Tuesday; Wednesday; Thursday; Friday; Saturday; Sunday.',
			),
		FactoryCalendarDays: z
			.array(z.union([z.string(), z.record(z.string(), z.json())]))
			.describe(
				'Required for POST. There should be data for each days in a week (7 items).',
			),
		FactoryCalendarSpecialDays: z
			.array(z.union([z.string(), z.record(z.string(), z.json())]))
			.optional()
			.describe('Data will be deleted if received collection is empty.'),
	}),
});
const productionBomsGetInput = z.strictObject({
	ProductID: guid.describe(
		'Identifier of the Product to return Production BOMs for',
	),
	ProductFamilyID: guid.describe(
		'Identifier of the Product Family to return Production BOMs for',
	),
	ReturnAttachmentsContent: z
		.boolean()
		.optional()
		.describe('Flag specifies if attachment contents should be returned'),
});
const productionBomsCreateInput = z.strictObject({
	body: z.strictObject({
		ProductID: z.string().nullable().optional(),
		ProductFamilyID: z.string().nullable().optional(),
		SetParentHasProductionBom: z.boolean().nullable().optional(),
		ProductionBOMs: z.array(inProductionBOM),
	}),
});
const productionBomsUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ProductID: z.string().nullable().optional(),
			ProductFamilyID: z.string().nullable().optional(),
			BOMID: guid.describe('Identifier of a Production BOM.'),
			OutputQuantity: z.number().nullable().optional(),
			BufferPercent: z.number().nullable().optional(),
			InstructionUrl: z.string().nullable().optional(),
			IgnoreCumulativeLeadTime: z
				.boolean()
				.nullable()
				.optional()
				.describe('Default = false'),
			ComponentProductionLeadTime: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					"Required when IgnoreCumulativeLeadTime is set to 'true'. Default = 0.",
				),
			Version: z.number().int().nullable().optional(),
			Name: z.string().nullable().optional(),
			IsDefault: z.boolean().nullable().optional(),
			IsTracing: z.boolean().nullable().optional(),
			DeliveryToID: z
				.string()
				.nullable()
				.optional()
				.describe('Location: Bin / Location.'),
			DeliveryToName: z.string().nullable().optional(),
			Operations: z.array(inProductionBOMOperation).optional(),
			IssueMethodComponent: z
				.union([z.string(), z.number()])
				.nullable()
				.optional()
				.describe('Can be Manual = 1, Backflush = 2'),
			IssueMethodParameter: z
				.union([z.string(), z.number()])
				.nullable()
				.optional()
				.describe(
					'Ignored when IssueMethodComponent = Manual. Possible values: BackflushForBOM = 1, BackflushForOperation = 2, BackflushForComponent = 3',
				),
			MinQuantity: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Minimum Quantity to Produce Per Production Order defines the minimum quantity threshold to initiate the Production Order creation. If this quantity is not met, Production Order is not created automatically based on the Sales Order.',
				),
			MaxQuantity: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Maximum Quantity to Produce Per Production Order defines the maximum quantity threshold to split the Production Order while creating.',
				),
			DeviationPercent: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Order Quantity Deviation % defines the deviation from Min/Max Quantity to Produce Per Production Order. If Order Quantity Deviation % is set to 0, the Min/Max Quantity to Produce Per Production Order is a fixed quantity.',
				),
			RunSize: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Run Size defines the multiplicity factor for Production Run.',
				),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const productionBomsDeleteInput = z.strictObject({
	BomID: guid.describe('Identifier of a Product BOM to be deleted'),
	ProductID: guid.describe(
		'Identifier of the Product whose Production BOMs will be deleted',
	),
	ProductFamilyID: guid.describe(
		'Identifier of a Product Family whose Production BOMs are to be deleted',
	),
});
const productionOrdersListInput = z.strictObject({
	LocationID: z
		.string()
		.optional()
		.describe(
			'Only return Production Orders that have LocationID equal to provided value (Default: not set)',
		),
	Page: z.number().int().min(1).optional().describe('Page (Default: 1)'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100 (Default: 100)',
		),
	Search: z
		.string()
		.optional()
		.describe(
			'Only return Production Orders that have the provided text in Product Code or Product Name, Production Order Number, Tags, Comments, in Location name (Default: not set)',
		),
	Status: z
		.string()
		.optional()
		.describe(
			'Filter by status, value on of the list: AllButVoided, Draft, Planned, Released, InProgress, Completed (Default: not set)',
		),
	DateFrom: moment.optional(),
	DateTo: moment.optional(),
	RequiredByDateFrom: moment
		.optional()
		.describe(
			'Only return Production Orders that have RequiredByDate field greater than the provided value Default: not set)',
		),
	RequiredByDateTo: moment
		.optional()
		.describe(
			'Only return Production Orders that have RequiredByDate field less than the provided value (Default: not set)',
		),
	CompletionDateFrom: moment
		.optional()
		.describe(
			'Only return Production Orders that have CompletionDate field greater than the provided value (Default: not set)',
		),
	CompletionDateTo: moment
		.optional()
		.describe(
			'Only return Production Orders that have CompletionDate field less than the provided value (Default: not set)',
		),
	SourceTaskID: z
		.string()
		.optional()
		.describe(
			'Only return Production Orders that are created as a result of execution a Sale Task with ID = SourceTaskID Default: not set)',
		),
});
const productionOrdersGetInput = z.strictObject({
	ProductionOrderID: guid.describe('Identifier of a Production Order'),
	ReturnAttachmentsContent: z
		.boolean()
		.optional()
		.describe('ReturnAttachmentsContent'),
});
const productionOrdersCreateInput = z.strictObject({
	recalculateDates: z
		.boolean()
		.optional()
		.describe(
			'Flag specifies if Capacity Calculation should be performed. If calculation is not successful then a warning will be returned.',
		),
	body: z.strictObject({
		ProductID: z.string().nullable().optional(),
		ProductSKU: z.string().nullable().optional(),
		LocationID: z.string().nullable().optional(),
		LocationName: z.string().nullable().optional(),
		FinishedGoodsAccountCode: z.string().nullable().optional(),
		WIPAccountCode: z.string().nullable().optional(),
		Quantity: z.number(),
		CapacityCalculationType: z.string().nullable().optional(),
		StartDate: z.string().nullable().optional(),
		BOMVersion: z.number().nullable().optional(),
		IsIgnoreLeadTime: z.boolean().nullable().optional(),
	}),
});
const productionOrdersUpdateInput = z.strictObject({
	allowRecalculateDates: z
		.boolean()
		.optional()
		.describe(
			'Flag specifies if Capacity Calculation should be performed. If calculation is not successful then warning will be returned.',
		),
	allowRecalculateCyclesAndQuantities: z
		.boolean()
		.optional()
		.describe(
			'Flag specifies if Production Order Operations cycles and quantities can be recalculated in case of Production Order Quantity update.',
		),
	body: z
		.strictObject({
			ProductionOrderID: guid,
			LocationID: z.string().nullable().optional(),
			Quantity: z.number().nullable().optional(),
			BOMVersion: z.number().nullable().optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const productionOrdersAuthoriseInput = z.strictObject({
	body: z.strictObject({ productionOrderID: guid }),
});
const productionOrdersReleaseInput = z.strictObject({
	body: z.strictObject({
		productionOrderID: guid,
		releaseDate: z.string().nullable().optional(),
	}),
});
const productionOrdersUndoInput = z.strictObject({
	body: z.strictObject({
		productionOrderID: guid,
		ApplyToTasks: z.boolean().nullable().optional(),
	}),
});
const productionOrdersVoidInput = z.strictObject({
	body: z.strictObject({
		productionOrderID: guid,
		ApplyToTasks: z.boolean().nullable().optional(),
	}),
});
const productionOrdersGetReferenceDataInput = z.strictObject({});
const productionOrdersListAttachmentsInput = z.strictObject({
	ProductionOrderID: guid.describe(
		'Identifier of a Production Order Attachment',
	),
	ReturnAttachmentsContent: z
		.boolean()
		.optional()
		.describe('Flag specifies if attachment contents should be returned'),
});
const productionOrdersMarkAttachmentInput = z.strictObject({
	body: z.strictObject({ AttachmentID: guid, IsProcessed: z.boolean() }),
});
const productionOrdersDeleteAttachmentInput = z.strictObject({
	ProductionOrderAttachmentID: guid.describe(
		'Identifier of a Production Order Attachment',
	),
});
const productionRunsListInput = z.strictObject({
	ProductionOrderID: guid.describe('Production Order identifier'),
	IncludeAttachmentContent: z
		.boolean()
		.optional()
		.describe('Will be returned content for attachments.'),
});
const productionRunsCreateInput = z.strictObject({
	body: z.strictObject({
		ProductionOrderID: guid,
		IncreaseOrderQuantity: z.boolean().nullable().optional(),
		Runs: z.array(
			z.looseObject({
				Quantity: z.number().nullable().optional(),
				WIPAccount: z.string().nullable().optional(),
			}),
		),
	}),
});
const productionRunsUpdateInput = z.strictObject({
	ProductionOrderID: guid.describe('Production Order identifier'),
	IncreaseOrderQuantity: z
		.boolean()
		.describe(
			"Will increase order quantity if sum all run's quantity more then order quantity.",
		),
	body: z
		.strictObject({ RunID: guid, Quantity: z.number() })
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const productionRunsCompleteInput = z.strictObject({
	body: z.strictObject({
		ProductionOrderID: guid,
		ProductionRunID: guid,
		EffectiveDate: z.string().nullable().optional(),
		FinishedProducts: z
			.array(
				z.looseObject({
					Quantity: z.number().nullable().optional(),
					WastageQuantity: z.number().nullable().optional(),
					Received: z.boolean().nullable().optional(),
					ReceivedDate: z.string().nullable().optional(),
					LocationID: z.string().nullable().optional(),
					ProductID: z.string().nullable().optional(),
					BatchSN: z.string().nullable().optional(),
					ExpiryDate: z.json().optional(),
				}),
			)
			.optional(),
	}),
});
const productionRunsUndoInput = z.strictObject({
	body: z.strictObject({
		ProductionOrderID: guid,
		ProductionRunID: guid,
		ApplyToRelatedTasks: z.boolean().nullable().optional(),
	}),
});
const productionRunsVoidInput = z.strictObject({
	body: z.strictObject({
		ProductionOrderID: guid,
		ProductionRunID: guid,
		ApplyToRelatedTasks: z.boolean().nullable().optional(),
	}),
});
const productionRunsSaveJournalsInput = z.strictObject({
	ProductionOrderID: guid.describe('Production Order identifier'),
	body: z.strictObject({
		RunID: guid,
		ManualJournals: z.array(inProductionRunManualJournal),
	}),
});
const productionRunsStartOperationInput = z.strictObject({
	body: z.strictObject({
		ProductionOrderID: guid,
		ProductionRunID: guid,
		RunOperationID: guid,
		WithAutoConsume: z.boolean().nullable().optional(),
		ManualStartDate: z.string().nullable().optional(),
		InputProducts: z
			.array(
				z.looseObject({
					ProductID: z.json().optional(),
					ProductCode: z.string().nullable().optional(),
					BatchSN: z.string().nullable().optional(),
					Quantity: z.number().nullable().optional(),
				}),
			)
			.optional(),
	}),
});
const productionRunsSuspendOperationInput = z.strictObject({
	body: z.strictObject({
		ProductionOrderID: guid,
		ProductionRunID: guid,
		RunOperationID: guid,
		SuspendReasonID: z.string().nullable().optional(),
	}),
});
const productionRunsResumeOperationInput = z.strictObject({
	body: z.strictObject({
		ProductionOrderID: guid,
		ProductionRunID: guid,
		RunOperationID: guid,
	}),
});
const productionRunsCompleteOperationInput = z.strictObject({
	body: z.strictObject({
		ProductionOrderID: guid,
		ProductionRunID: guid,
		RunOperationID: guid,
		WithAutoConsume: z.boolean().nullable().optional(),
		WithoutOutput: z.boolean().nullable().optional(),
		AutoGenerateBatchSerialNumbers: z.boolean().nullable().optional(),
		ManualEndDate: z.string().nullable().optional(),
		FinishedProducts: z
			.array(
				z.looseObject({
					Quantity: z.number().nullable().optional(),
					WastageQuantity: z.number().nullable().optional(),
					BatchSN: z.string().nullable().optional(),
					ExpiryDate: z.string().nullable().optional(),
					ReceivedDate: z.string().nullable().optional(),
					LocationID: z.string().nullable().optional(),
					ProductID: z.string().nullable().optional(),
					Received: z.boolean().nullable().optional(),
				}),
			)
			.optional(),
	}),
});
const productionResourcesListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	Name: z
		.string()
		.optional()
		.describe(
			'Only return Resources that start with the specific Name or Code',
		),
	OnlyActive: z.boolean().optional().describe('Only return active resources.'),
});
const productionResourcesGetInput = z.strictObject({
	ResourceID: guid.describe('Identifier of Resource'),
	IncludeAttachments: z
		.boolean()
		.optional()
		.describe('Include Attachments information.'),
});
const productionResourcesCreateInput = z.strictObject({
	body: z.strictObject({ Resources: z.array(inResource) }),
});
const productionResourcesUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ResourceID: z
				.string()
				.nullable()
				.optional()
				.describe('The ID of the resource.'),
			Code: z
				.string()
				.nullable()
				.optional()
				.describe('Resource Code, required for PUT if there is no ResourceID'),
			Name: z.string().nullable().describe('Resource name, required for POST'),
			ResourceType: z
				.string()
				.nullable()
				.describe('Possible values are values'),
			CycleDuration: z
				.number()
				.int()
				.nullable()
				.describe('In seconds, should be between 1 and 7776000'),
			IsActive: z.boolean().describe('Default false'),
			IsInfinite: z.boolean().nullable().describe('Default false'),
			IsAllowAllCapacityUsage: z.boolean().nullable().describe('Default false'),
			IsAvailableOnHolidays: z.boolean().nullable().describe('Default false'),
			IsAvailableOnWeekends: z.boolean().nullable().describe('Default false'),
			Tags: z.string().nullable().optional(),
			ResourceCapacities: z
				.array(z.union([z.string(), z.record(z.string(), z.json())]))
				.optional(),
			ResourceCosts: z
				.array(z.union([z.string(), z.record(z.string(), z.json())]))
				.optional(),
			ResourceRemarks: z
				.array(z.union([z.string(), z.record(z.string(), z.json())]))
				.optional(),
			ResourceAttachments: z
				.array(z.union([z.string(), z.record(z.string(), z.json())]))
				.optional(),
		})
		.refine((v) => Boolean(v.ResourceID || v.Code), {
			path: ['ResourceID'],
			message: 'Send ResourceID or Code',
		}),
});
const productionResourcesDeleteInput = z.strictObject({
	ResourceID: guid.describe('Identifier of Resource'),
});
const workCentersListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	Name: z
		.string()
		.optional()
		.describe('Only return WorkCenters that start with the specific Name'),
});
const workCentersCreateInput = z.strictObject({
	body: z.strictObject({ Workcenters: z.array(inWorkCenter) }),
});
const workCentersUpdateInput = z.strictObject({
	body: z.strictObject({ Workcenters: z.array(inWorkCenter) }),
});
const workCentersDeleteInput = z.strictObject({
	workcenterID: guid.describe('Identifier of WorkCenter to delete'),
});
const suspendReasonsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	WorkcenterID: z
		.string()
		.optional()
		.describe('Only return suspend reasons with specified work center.'),
});
const suspendReasonsDeleteInput = z.strictObject({ suspendReasonID: guid });
const leadsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	ID: z.string().optional().describe('Only return Lead with the specific ID'),
	Name: z
		.string()
		.optional()
		.describe('Only return Leads which name starts with the specific name'),
	ModifiedSince: moment
		.optional()
		.describe(
			'Only return Leads modified since specified date (UTC time) in ISO 8601 format.',
		),
});
const leadsCreateInput = z.strictObject({
	body: z.strictObject({
		LeadStatus: z
			.string()
			.nullable()
			.describe(
				'Lead status. Available values are NEW, ATTEMPTING TO CONTACT, QUALIFIED, DISQUALIFIED.',
			),
		Name: z.string().nullable().describe('Name of the lead.'),
		Currency: z.string().nullable().describe('Currency code of the lead.'),
		PaymentTerm: z
			.union([z.number().int(), z.string()])
			.nullable()
			.describe('Payment term for the lead.'),
		PriceTier: z.string().nullable().describe('Price tier.'),
		SalesRepresentative: z
			.string()
			.nullable()
			.describe('Sale representative name.'),
		TaxRule: z.string().nullable().describe('Tax rule name for the lead.'),
		Amount: z.number().nullable().optional().describe('Lead value.'),
		CloseChance: z
			.number()
			.int()
			.nullable()
			.describe(
				'% chance of wining a lead. Available values are 0%, 10%, 20%, 30%..... etc.',
			),
		CloseDate: z
			.string()
			.nullable()
			.describe('Lead deal estimated close date.'),
		Comments: z.string().nullable().optional().describe('Additional comments.'),
		Contacts: z
			.array(inSupplierContactModel)
			.optional()
			.describe('List of contacts.'),
		Addresses: z
			.array(inSupplierAddressModel)
			.optional()
			.describe('List of addresses.'),
	}),
});
const leadsUpdateInput = z.strictObject({
	body: z.strictObject({
		ID: guid.describe('Unique lead ID generated by Cin7 Core.'),
		LeadStatus: z
			.string()
			.nullable()
			.describe(
				'Lead status. Available values are NEW, ATTEMPTING TO CONTACT, QUALIFIED, DISQUALIFIED.',
			),
		Name: z.string().nullable().describe('Name of the lead.'),
		Currency: z.string().nullable().describe('Currency code of the lead.'),
		PaymentTerm: z
			.union([z.number().int(), z.string()])
			.nullable()
			.describe('Payment term for the lead.'),
		PriceTier: z.string().nullable().describe('Price tier.'),
		SalesRepresentative: z
			.string()
			.nullable()
			.describe('Sale representative name.'),
		TaxRule: z.string().nullable().describe('Tax rule name for the lead.'),
		Amount: z.number().nullable().optional().describe('Lead value.'),
		CloseChance: z
			.number()
			.int()
			.nullable()
			.describe(
				'% chance of wining a lead. Available values are 0%, 10%, 20%, 30%..... etc.',
			),
		CloseDate: z
			.string()
			.nullable()
			.describe('Lead deal estimated close date.'),
		Comments: z.string().nullable().optional().describe('Additional comments.'),
		Contacts: z
			.array(inSupplierContactModel)
			.optional()
			.describe('List of contacts.'),
		Addresses: z
			.array(inSupplierAddressModel)
			.optional()
			.describe('List of addresses.'),
	}),
});
const opportunitiesListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	ID: z
		.string()
		.optional()
		.describe('Only return Opportunity with the specific ID'),
	ModifiedSince: moment
		.optional()
		.describe(
			'Only return Opportunities modified since specified date (UTC time) in ISO 8601 format.',
		),
});
const opportunitiesCreateInput = z.strictObject({
	body: z.strictObject({
		CustomerID: z
			.string()
			.nullable()
			.optional()
			.describe('Customer identifier.'),
		LeadID: z.string().nullable().optional().describe('Lead identifier.'),
		CustomerName: z.string().nullable().describe('Lead or customer name.'),
		Contact: z
			.string()
			.nullable()
			.optional()
			.describe('Lead or customer contact name.'),
		Phone: z
			.string()
			.nullable()
			.optional()
			.describe('Lead or customer phone number.'),
		DefaultAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Account code used by default for invoice lines when no revenue account is defined on Product. By default it is set to default revenue account.',
			),
		BillingAddressLine1: z
			.string()
			.nullable()
			.describe('Opportunity billing address line 1.'),
		BillingAddressLine2: z
			.string()
			.nullable()
			.optional()
			.describe('Opportunity billing address line 2.'),
		Currency: z.string().nullable().describe('Opportunity Currency.'),
		TaxPercent: z.number().nullable().optional().describe('Opportunity Tax %.'),
		TaxInclusive: z
			.boolean()
			.nullable()
			.optional()
			.describe('Opportunity is tax Inclusive or Exclusive.'),
		TaxRule: z
			.string()
			.nullable()
			.describe('Default Tax Rule name selected for opportunity.'),
		TermDays: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Opportunity payment term number of days.'),
		Terms: z.string().nullable().describe('Opportunity payment term name.'),
		PriceTier: z
			.string()
			.nullable()
			.describe('Price Tier name selected for opportunity.'),
		ShippingAddressLine1: z
			.string()
			.nullable()
			.optional()
			.describe('Opportunity shipping address line 1.'),
		ShippingAddressLine2: z
			.string()
			.nullable()
			.optional()
			.describe('Opportunity shipping address line 2.'),
		OpportunityLocation: z
			.string()
			.nullable()
			.describe('Default location to pick stock from once converted to sale.'),
		OpportunityNumber: z
			.string()
			.nullable()
			.optional()
			.describe('Number of opportunities.'),
		OpportunityDate: z
			.string()
			.nullable()
			.optional()
			.describe('Date opportunity is created.'),
		OpportunityComment: z
			.string()
			.nullable()
			.optional()
			.describe('Additional comments added on opportunity.'),
		OpportunityMemo: z
			.string()
			.nullable()
			.optional()
			.describe('Additional information for the opportunity.'),
		OpportunityStatus: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Status of the opportunity. Possible values: Draft, In Progress, Won, Lost.',
			),
		TaxTotal: z
			.number()
			.nullable()
			.optional()
			.describe('Total tax amount for the opportunity.'),
		Total: z.number().nullable().optional().describe('Total opportunity.'),
		CustomerReference: z
			.string()
			.nullable()
			.optional()
			.describe('Customer reference.'),
		CurrencyConversionRate: z
			.number()
			.nullable()
			.optional()
			.describe('Currency conversion rate.'),
		CustomerCurrency: z.string().nullable().describe('Customer Currency.'),
		TermMethod: z.number().int().nullable(),
		SalesRepresentative: z
			.string()
			.nullable()
			.describe('Sales Representative name.'),
		TermDueNextMonth: z.number().int().nullable().optional(),
		ShipToOther: z
			.boolean()
			.nullable()
			.describe(
				"If false and customer or leads' address matching Line 1 not found, then a new customer/ lead shipping address will be created.",
			),
		ShipToCompany: z
			.string()
			.nullable()
			.optional()
			.describe('Ship to company name when ShipToOther is true.'),
		ShipToContact: z
			.string()
			.nullable()
			.optional()
			.describe('Ship to contact name when ShipToOther is true.'),
		ShipToCountry: z
			.string()
			.nullable()
			.optional()
			.describe('Ship to country when ShipToOther is true.'),
		ShipToPostCode: z
			.string()
			.nullable()
			.optional()
			.describe('Ship to post code when ShipToOther is true.'),
		ShipToState: z
			.string()
			.nullable()
			.optional()
			.describe('Ship to state when ShipToOther is true.'),
		ShipToCity: z
			.string()
			.nullable()
			.optional()
			.describe('Ship to city when ShipToOther is true.'),
		ShipToAddress1: z
			.string()
			.nullable()
			.optional()
			.describe('Ship to address line 1.'),
		ShipToAddress2: z
			.string()
			.nullable()
			.optional()
			.describe('Ship to address line 2.'),
		CustomField1: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 1. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField2: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 2. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField3: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 3. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField4: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 4. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField5: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 5. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField6: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 6. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField7: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 7. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField8: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 8. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField9: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 9. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField10: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 10. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		Lines: z
			.union([z.string(), z.array(z.json())])
			.nullable()
			.optional()
			.describe('Opportunity line items.'),
		AdditionalCharges: z
			.union([z.string(), z.array(z.json())])
			.nullable()
			.optional()
			.describe(
				'Opportunity line additional charges. If true then additional charges lines displayed in Lines array.',
			),
	}),
});
const opportunitiesUpdateInput = z.strictObject({
	body: z.strictObject({
		ID: guid.describe('Unique Cin7 Core opportunity ID.'),
		CustomerID: z
			.string()
			.nullable()
			.optional()
			.describe('Customer identifier.'),
		LeadID: z.string().nullable().optional().describe('Lead identifier.'),
		CustomerName: z.string().nullable().describe('Lead or customer name.'),
		Contact: z
			.string()
			.nullable()
			.optional()
			.describe('Lead or customer contact name.'),
		Phone: z
			.string()
			.nullable()
			.optional()
			.describe('Lead or customer phone number.'),
		DefaultAccount: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Account code used by default for invoice lines when no revenue account is defined on Product. By default it is set to default revenue account.',
			),
		BillingAddressLine1: z
			.string()
			.nullable()
			.describe('Opportunity billing address line 1.'),
		BillingAddressLine2: z
			.string()
			.nullable()
			.optional()
			.describe('Opportunity billing address line 2.'),
		Currency: z.string().nullable().describe('Opportunity Currency.'),
		TaxPercent: z.number().nullable().optional().describe('Opportunity Tax %.'),
		TaxInclusive: z
			.boolean()
			.nullable()
			.optional()
			.describe('Opportunity is tax Inclusive or Exclusive.'),
		TaxRule: z
			.string()
			.nullable()
			.describe('Default Tax Rule name selected for opportunity.'),
		TermDays: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Opportunity payment term number of days.'),
		Terms: z.string().nullable().describe('Opportunity payment term name.'),
		PriceTier: z
			.string()
			.nullable()
			.describe('Price Tier name selected for opportunity.'),
		ShippingAddressLine1: z
			.string()
			.nullable()
			.optional()
			.describe('Opportunity shipping address line 1.'),
		ShippingAddressLine2: z
			.string()
			.nullable()
			.optional()
			.describe('Opportunity shipping address line 2.'),
		OpportunityLocation: z
			.string()
			.nullable()
			.describe('Default location to pick stock from once converted to sale.'),
		OpportunityNumber: z
			.string()
			.nullable()
			.optional()
			.describe('Number of opportunities.'),
		OpportunityDate: z
			.string()
			.nullable()
			.optional()
			.describe('Date opportunity is created.'),
		OpportunityComment: z
			.string()
			.nullable()
			.optional()
			.describe('Additional comments added on opportunity.'),
		OpportunityMemo: z
			.string()
			.nullable()
			.optional()
			.describe('Additional information for the opportunity.'),
		OpportunityStatus: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Status of the opportunity. Possible values: Draft, In Progress, Won, Lost.',
			),
		TaxTotal: z
			.number()
			.nullable()
			.optional()
			.describe('Total tax amount for the opportunity.'),
		Total: z.number().nullable().optional().describe('Total opportunity.'),
		CustomerReference: z
			.string()
			.nullable()
			.optional()
			.describe('Customer reference.'),
		CurrencyConversionRate: z
			.number()
			.nullable()
			.optional()
			.describe('Currency conversion rate.'),
		CustomerCurrency: z.string().nullable().describe('Customer Currency.'),
		TermMethod: z.number().int().nullable(),
		SalesRepresentative: z
			.string()
			.nullable()
			.describe('Sales Representative name.'),
		TermDueNextMonth: z.number().int().nullable().optional(),
		ShipToOther: z
			.boolean()
			.nullable()
			.describe(
				"If false and customer or leads' address matching Line 1 not found, then a new customer/ lead shipping address will be created.",
			),
		ShipToCompany: z
			.string()
			.nullable()
			.optional()
			.describe('Ship to company name when ShipToOther is true.'),
		ShipToContact: z
			.string()
			.nullable()
			.optional()
			.describe('Ship to contact name when ShipToOther is true.'),
		ShipToCountry: z
			.string()
			.nullable()
			.optional()
			.describe('Ship to country when ShipToOther is true.'),
		ShipToPostCode: z
			.string()
			.nullable()
			.optional()
			.describe('Ship to post code when ShipToOther is true.'),
		ShipToState: z
			.string()
			.nullable()
			.optional()
			.describe('Ship to state when ShipToOther is true.'),
		ShipToCity: z
			.string()
			.nullable()
			.optional()
			.describe('Ship to city when ShipToOther is true.'),
		ShipToAddress1: z
			.string()
			.nullable()
			.optional()
			.describe('Ship to address line 1.'),
		ShipToAddress2: z
			.string()
			.nullable()
			.optional()
			.describe('Ship to address line 2.'),
		CustomField1: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 1. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField2: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 2. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField3: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 3. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField4: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 4. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField5: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 5. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField6: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 6. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField7: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 7. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField8: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 8. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField9: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 9. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		CustomField10: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Value of opportunity additional attribute 10. Date format: Use yyyy-mm-dd Numeric format: Enter a number with max 4 decimal places',
			),
		Lines: z
			.union([z.string(), z.array(z.json())])
			.nullable()
			.optional()
			.describe('Opportunity line items.'),
		AdditionalCharges: z
			.union([z.string(), z.array(z.json())])
			.nullable()
			.optional()
			.describe(
				'Opportunity line additional charges. If true then additional charges lines displayed in Lines array.',
			),
	}),
});
const crmTasksListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	ID: z.string().optional().describe('Only return Task with the specific ID'),
	Name: z
		.string()
		.optional()
		.describe('Only return Tasks which name starts with the specific name'),
	StartDateFrom: moment
		.optional()
		.describe(
			'Only return tasks which Start date and time equals or greater than specified.',
		),
	StartDateTo: moment
		.optional()
		.describe(
			'Only return tasks which Start date and time equals or lesser than specified.',
		),
	EndDateFrom: moment
		.optional()
		.describe(
			'"Only return tasks which End date and time equals or greater than specified.',
		),
	EndDateTo: moment
		.optional()
		.describe(
			'Only return tasks which End date and time equals or lesser than specified.',
		),
	CompleteDateFrom: moment
		.optional()
		.describe(
			'Only return tasks which Complete date and time equals or greater than specified.',
		),
	CompleteDateTo: moment
		.optional()
		.describe(
			'Only return tasks which Complete date and time equals or lesser than specified.',
		),
	AssignedTo: moment
		.optional()
		.describe('Only return tasks assigned to specific user.'),
	Category: z
		.string()
		.optional()
		.describe('Only return tasks from specific category.'),
});
const crmTasksCreateInput = z.strictObject({
	body: z.strictObject({
		Name: z.string().nullable(),
		Description: z.string().nullable().optional(),
		StartDate: z.string().nullable(),
		EndDate: z.string().nullable(),
		IsAllDay: z.boolean().nullable().optional(),
		CompletedDate: z.string().nullable().optional(),
		Category: z.string().nullable().optional(),
		WorkflowName: z.string().nullable().optional(),
		AssignedTo: z.string().nullable().optional(),
		EntityType: z.string().nullable().describe('See available types below'),
		EntityID: guid,
		IsImportant: z.boolean().nullable().optional(),
		TaskStatus: z.string().nullable(),
		AssignedBy: z.string().nullable().optional(),
		VoidDate: z.string().nullable().optional(),
	}),
});
const crmTasksUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ID: guid,
			Name: z.string().nullable(),
			Description: z.string().nullable().optional(),
			StartDate: z.string().nullable(),
			EndDate: z.string().nullable(),
			IsAllDay: z.boolean().nullable().optional(),
			CompletedDate: z.string().nullable().optional(),
			Category: z.string().nullable().optional(),
			WorkflowName: z.string().nullable().optional(),
			AssignedTo: z.string().nullable().optional(),
			EntityType: z.string().nullable().describe('See available types below'),
			EntityID: guid,
			IsImportant: z.boolean().nullable().optional(),
			TaskStatus: z.string().nullable(),
			AssignedBy: z.string().nullable().optional(),
			VoidDate: z.string().nullable().optional(),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const crmTaskCategoriesListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	ID: z
		.string()
		.optional()
		.describe('Only return Task Category with the specific ID'),
	Name: z
		.string()
		.optional()
		.describe(
			'Only return Task Categories which name starts with the specific name',
		),
});
const crmTaskCategoriesCreateInput = z.strictObject({
	body: z.strictObject({
		Name: z.string().nullable(),
		Color: z
			.string()
			.nullable()
			.optional()
			.describe('RGB HEX color string, e.g. F7CAFE'),
		BackgroundColor: z
			.string()
			.nullable()
			.optional()
			.describe('RGB HEX color string, e.g. F7CAFE'),
	}),
});
const crmTaskCategoriesUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ID: guid,
			Name: z.string().nullable(),
			Color: z
				.string()
				.nullable()
				.optional()
				.describe('RGB HEX color string, e.g. F7CAFE'),
			BackgroundColor: z
				.string()
				.nullable()
				.optional()
				.describe('RGB HEX color string, e.g. F7CAFE'),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const crmWorkflowsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('Page'),
	Limit: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe(
			'Specifies the page size for pagination. Default page size is 100.',
		),
	ID: z
		.string()
		.optional()
		.describe('Only return Workflow with the specific ID'),
	Name: z
		.string()
		.optional()
		.describe('Only return Workflows which name starts with the specific name'),
});
const crmWorkflowsCreateInput = z.strictObject({
	body: z.strictObject({
		Name: z.string().nullable(),
		IsActive: z.boolean().nullable().optional(),
		EntityType: z.string().nullable().describe('same types as for Task'),
		DueDaysType: z
			.string()
			.nullable()
			.describe('can be “COMPLETED_DATE” or “START_DATE”'),
		Steps: z
			.union([z.string(), z.array(z.json())])
			.nullable()
			.optional()
			.describe('WorkflowStep[]'),
	}),
});
const crmWorkflowsUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ID: guid,
			Name: z.string().nullable(),
			IsActive: z.boolean().nullable().optional(),
			EntityType: z.string().nullable().describe('same types as for Task'),
			DueDaysType: z
				.string()
				.nullable()
				.describe('can be “COMPLETED_DATE” or “START_DATE”'),
			Steps: z
				.union([z.string(), z.array(z.json())])
				.nullable()
				.optional()
				.describe('WorkflowStep[]'),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const opportunitiesVoidInput = z.strictObject({
	ID: guid.describe('ID of Opportunity to Void or Undo'),
});
const opportunitiesUndoInput = z.strictObject({
	ID: guid.describe('ID of Opportunity to Void or Undo'),
});
const crmTaskCategoriesDeleteInput = z.strictObject({
	ID: guid.describe('ID of Task Category to delete'),
});
const crmWorkflowsStartInput = z
	.strictObject({
		ID: z.string().min(1).optional(),
		Name: z.string().min(1).optional(),
		StartDate: moment.describe('Start date'),
		EnityType: z.string().describe('Enity Type'),
		EntityID: guid.describe('Entity ID'),
		body: z.strictObject({}).default({}),
	})
	.refine((v) => (v.ID === undefined) !== (v.Name === undefined), {
		path: ['ID'],
		message: 'Send the ID or the name of the workflow',
	});
const webhooksListInput = z.strictObject({});
const webhooksCreateInput = z.strictObject({
	body: z.strictObject({
		Type: z.string().describe('Webhook Type. Available values are values'),
		IsActive: z.boolean().describe('Is webhook active.'),
		ExternalURL: address.describe('Callback url.'),
		ExternalAuthorizationType: z
			.enum(['noauth', 'basicauth', 'bearerauth'])
			.describe(
				'Authorisation type. Available values are noauth,basicauth, and bearerauth',
			),
		ExternalUserName: z
			.string()
			.nullable()
			.optional()
			.describe(
				'User name. Required if ExternalAuthorizationType is basicauth',
			),
		ExternalPassword: z
			.string()
			.nullable()
			.optional()
			.describe('Password. Required if ExternalAuthorizationType is basicauth'),
		ExternalBearerToken: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Bearer token. Required if ExternalAuthorizationType is bearerauth',
			),
		ExternalHeaders: z
			.array(z.union([z.string(), z.record(z.string(), z.json())]))
			.optional()
			.describe('Additional headers.'),
	}),
});
const webhooksUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ID: guid.describe('Unique ID. Required for PUT'),
			Type: z.string().describe('Webhook Type. Available values are values'),
			IsActive: z.boolean().describe('Is webhook active.'),
			ExternalURL: address.describe('Callback url.'),
			ExternalAuthorizationType: z
				.enum(['noauth', 'basicauth', 'bearerauth'])
				.describe(
					'Authorisation type. Available values are noauth,basicauth, and bearerauth',
				),
			ExternalUserName: z
				.string()
				.nullable()
				.optional()
				.describe(
					'User name. Required if ExternalAuthorizationType is basicauth',
				),
			ExternalPassword: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Password. Required if ExternalAuthorizationType is basicauth',
				),
			ExternalBearerToken: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Bearer token. Required if ExternalAuthorizationType is bearerauth',
				),
			ExternalHeaders: z
				.array(z.union([z.string(), z.record(z.string(), z.json())]))
				.optional()
				.describe('Additional headers.'),
		})
		.refine((v) => Object.keys(v).length > 1, 'Send something to change'),
});
const webhooksDeleteInput = z.strictObject({
	ID: guid.describe('ID of Webhook to Delete.'),
});
export const cin7EndpointInputSchemas: {
	'account.get': typeof accountGetInput;
	'companyAddresses.list': typeof companyAddressesListInput;
	'companyAddresses.create': typeof companyAddressesCreateInput;
	'companyAddresses.update': typeof companyAddressesUpdateInput;
	'companyAddresses.delete': typeof companyAddressesDeleteInput;
	'companyContacts.list': typeof companyContactsListInput;
	'companyContacts.create': typeof companyContactsCreateInput;
	'companyContacts.update': typeof companyContactsUpdateInput;
	'companyContacts.delete': typeof companyContactsDeleteInput;
	'customers.list': typeof customersListInput;
	'customers.create': typeof customersCreateInput;
	'customers.update': typeof customersUpdateInput;
	'customers.listCredits': typeof customersListCreditsInput;
	'customers.listTemplates': typeof customersListTemplatesInput;
	'customers.setTemplate': typeof customersSetTemplateInput;
	'customers.deleteTemplate': typeof customersDeleteTemplateInput;
	'suppliers.list': typeof suppliersListInput;
	'suppliers.create': typeof suppliersCreateInput;
	'suppliers.update': typeof suppliersUpdateInput;
	'suppliers.listDeposits': typeof suppliersListDepositsInput;
	'products.list': typeof productsListInput;
	'products.create': typeof productsCreateInput;
	'products.update': typeof productsUpdateInput;
	'products.listAvailability': typeof productsListAvailabilityInput;
	'products.listAttachments': typeof productsListAttachmentsInput;
	'products.deleteAttachment': typeof productsDeleteAttachmentInput;
	'productSuppliers.list': typeof productSuppliersListInput;
	'productSuppliers.create': typeof productSuppliersCreateInput;
	'productSuppliers.update': typeof productSuppliersUpdateInput;
	'productSuppliers.delete': typeof productSuppliersDeleteInput;
	'productFamilies.list': typeof productFamiliesListInput;
	'productFamilies.create': typeof productFamiliesCreateInput;
	'productFamilies.update': typeof productFamiliesUpdateInput;
	'productFamilies.listAttachments': typeof productFamiliesListAttachmentsInput;
	'productFamilies.deleteAttachment': typeof productFamiliesDeleteAttachmentInput;
	'customPrices.create': typeof customPricesCreateInput;
	'customPrices.update': typeof customPricesUpdateInput;
	'customPrices.delete': typeof customPricesDeleteInput;
	'priceTiers.list': typeof priceTiersListInput;
	'deals.list': typeof dealsListInput;
	'deals.create': typeof dealsCreateInput;
	'deals.update': typeof dealsUpdateInput;
	'discounts.list': typeof discountsListInput;
	'discounts.create': typeof discountsCreateInput;
	'discounts.update': typeof discountsUpdateInput;
	'categories.list': typeof categoriesListInput;
	'categories.create': typeof categoriesCreateInput;
	'categories.update': typeof categoriesUpdateInput;
	'categories.delete': typeof categoriesDeleteInput;
	'brands.list': typeof brandsListInput;
	'brands.create': typeof brandsCreateInput;
	'brands.update': typeof brandsUpdateInput;
	'brands.delete': typeof brandsDeleteInput;
	'units.list': typeof unitsListInput;
	'units.create': typeof unitsCreateInput;
	'units.update': typeof unitsUpdateInput;
	'units.delete': typeof unitsDeleteInput;
	'attributeSets.list': typeof attributeSetsListInput;
	'attributeSets.create': typeof attributeSetsCreateInput;
	'attributeSets.update': typeof attributeSetsUpdateInput;
	'attributeSets.delete': typeof attributeSetsDeleteInput;
	'locations.list': typeof locationsListInput;
	'locations.create': typeof locationsCreateInput;
	'locations.update': typeof locationsUpdateInput;
	'locations.delete': typeof locationsDeleteInput;
	'carriers.list': typeof carriersListInput;
	'carriers.create': typeof carriersCreateInput;
	'carriers.update': typeof carriersUpdateInput;
	'carriers.delete': typeof carriersDeleteInput;
	'paymentTerms.list': typeof paymentTermsListInput;
	'paymentTerms.create': typeof paymentTermsCreateInput;
	'paymentTerms.update': typeof paymentTermsUpdateInput;
	'paymentTerms.delete': typeof paymentTermsDeleteInput;
	'taxes.list': typeof taxesListInput;
	'taxes.create': typeof taxesCreateInput;
	'taxes.update': typeof taxesUpdateInput;
	'accounts.list': typeof accountsListInput;
	'accounts.create': typeof accountsCreateInput;
	'accounts.update': typeof accountsUpdateInput;
	'accounts.delete': typeof accountsDeleteInput;
	'bankAccounts.list': typeof bankAccountsListInput;
	'fixedAssetTypes.list': typeof fixedAssetTypesListInput;
	'fixedAssetTypes.create': typeof fixedAssetTypesCreateInput;
	'fixedAssetTypes.update': typeof fixedAssetTypesUpdateInput;
	'templates.list': typeof templatesListInput;
	'transactions.list': typeof transactionsListInput;
	'shipZones.list': typeof shipZonesListInput;
	'shipZones.create': typeof shipZonesCreateInput;
	'shipZones.update': typeof shipZonesUpdateInput;
	'shipZones.delete': typeof shipZonesDeleteInput;
	'shipZones.isEnabled': typeof shipZonesIsEnabledInput;
	'shipZones.setEnabled': typeof shipZonesSetEnabledInput;
	'sales.list': typeof salesListInput;
	'sales.get': typeof salesGetInput;
	'sales.create': typeof salesCreateInput;
	'sales.update': typeof salesUpdateInput;
	'sales.void': typeof salesVoidInput;
	'sales.undo': typeof salesUndoInput;
	'sales.getQuote': typeof salesGetQuoteInput;
	'sales.saveQuoteDraft': typeof salesSaveQuoteDraftInput;
	'sales.saveQuote': typeof salesSaveQuoteInput;
	'sales.getOrder': typeof salesGetOrderInput;
	'sales.saveOrderDraft': typeof salesSaveOrderDraftInput;
	'sales.saveOrder': typeof salesSaveOrderInput;
	'sales.getInvoices': typeof salesGetInvoicesInput;
	'sales.saveInvoiceDraft': typeof salesSaveInvoiceDraftInput;
	'sales.saveInvoice': typeof salesSaveInvoiceInput;
	'sales.getCreditNotes': typeof salesGetCreditNotesInput;
	'sales.saveCreditNoteDraft': typeof salesSaveCreditNoteDraftInput;
	'sales.saveCreditNote': typeof salesSaveCreditNoteInput;
	'sales.updateInvoice': typeof salesUpdateInvoiceInput;
	'saleInvoices.void': typeof saleInvoicesVoidInput;
	'saleInvoices.undo': typeof saleInvoicesUndoInput;
	'saleCreditNotes.void': typeof saleCreditNotesVoidInput;
	'saleCreditNotes.undo': typeof saleCreditNotesUndoInput;
	'saleCreditNotes.list': typeof saleCreditNotesListInput;
	'fulfilments.list': typeof fulfilmentsListInput;
	'fulfilments.create': typeof fulfilmentsCreateInput;
	'fulfilments.void': typeof fulfilmentsVoidInput;
	'fulfilments.undo': typeof fulfilmentsUndoInput;
	'fulfilments.getPick': typeof fulfilmentsGetPickInput;
	'fulfilments.savePickDraft': typeof fulfilmentsSavePickDraftInput;
	'fulfilments.savePick': typeof fulfilmentsSavePickInput;
	'fulfilments.updatePick': typeof fulfilmentsUpdatePickInput;
	'fulfilments.getPack': typeof fulfilmentsGetPackInput;
	'fulfilments.savePackDraft': typeof fulfilmentsSavePackDraftInput;
	'fulfilments.savePack': typeof fulfilmentsSavePackInput;
	'fulfilments.updatePack': typeof fulfilmentsUpdatePackInput;
	'fulfilments.getShipment': typeof fulfilmentsGetShipmentInput;
	'fulfilments.saveShipmentDraft': typeof fulfilmentsSaveShipmentDraftInput;
	'fulfilments.saveShipment': typeof fulfilmentsSaveShipmentInput;
	'fulfilments.updateShipment': typeof fulfilmentsUpdateShipmentInput;
	'salePayments.list': typeof salePaymentsListInput;
	'salePayments.create': typeof salePaymentsCreateInput;
	'salePayments.update': typeof salePaymentsUpdateInput;
	'salePayments.delete': typeof salePaymentsDeleteInput;
	'saleJournals.get': typeof saleJournalsGetInput;
	'saleJournals.saveDraft': typeof saleJournalsSaveDraftInput;
	'saleJournals.save': typeof saleJournalsSaveInput;
	'sales.listAttachments': typeof salesListAttachmentsInput;
	'sales.deleteAttachment': typeof salesDeleteAttachmentInput;
	'purchases.list': typeof purchasesListInput;
	'purchaseCreditNotes.list': typeof purchaseCreditNotesListInput;
	'purchases.get': typeof purchasesGetInput;
	'purchases.create': typeof purchasesCreateInput;
	'purchases.update': typeof purchasesUpdateInput;
	'purchases.void': typeof purchasesVoidInput;
	'purchases.undo': typeof purchasesUndoInput;
	'purchases.getOrder': typeof purchasesGetOrderInput;
	'purchases.saveOrderDraft': typeof purchasesSaveOrderDraftInput;
	'purchases.saveOrder': typeof purchasesSaveOrderInput;
	'purchases.getReceipts': typeof purchasesGetReceiptsInput;
	'purchases.saveReceiptDraft': typeof purchasesSaveReceiptDraftInput;
	'purchases.saveReceipt': typeof purchasesSaveReceiptInput;
	'purchases.getInvoices': typeof purchasesGetInvoicesInput;
	'purchases.saveInvoiceDraft': typeof purchasesSaveInvoiceDraftInput;
	'purchases.saveInvoice': typeof purchasesSaveInvoiceInput;
	'purchases.getCreditNotes': typeof purchasesGetCreditNotesInput;
	'purchases.saveCreditNoteDraft': typeof purchasesSaveCreditNoteDraftInput;
	'purchases.saveCreditNote': typeof purchasesSaveCreditNoteInput;
	'purchasePayments.list': typeof purchasePaymentsListInput;
	'purchasePayments.create': typeof purchasePaymentsCreateInput;
	'purchasePayments.update': typeof purchasePaymentsUpdateInput;
	'purchasePayments.delete': typeof purchasePaymentsDeleteInput;
	'purchaseJournals.get': typeof purchaseJournalsGetInput;
	'purchaseJournals.saveDraft': typeof purchaseJournalsSaveDraftInput;
	'purchaseJournals.save': typeof purchaseJournalsSaveInput;
	'purchases.listAttachments': typeof purchasesListAttachmentsInput;
	'purchases.deleteAttachment': typeof purchasesDeleteAttachmentInput;
	'advancedPurchases.get': typeof advancedPurchasesGetInput;
	'advancedPurchases.create': typeof advancedPurchasesCreateInput;
	'advancedPurchases.update': typeof advancedPurchasesUpdateInput;
	'advancedPurchases.void': typeof advancedPurchasesVoidInput;
	'advancedPurchases.undo': typeof advancedPurchasesUndoInput;
	'advancedPurchases.getReceipts': typeof advancedPurchasesGetReceiptsInput;
	'advancedPurchases.saveReceiptDraft': typeof advancedPurchasesSaveReceiptDraftInput;
	'advancedPurchases.saveReceipt': typeof advancedPurchasesSaveReceiptInput;
	'advancedPurchases.getInvoices': typeof advancedPurchasesGetInvoicesInput;
	'advancedPurchases.saveInvoiceDraft': typeof advancedPurchasesSaveInvoiceDraftInput;
	'advancedPurchases.saveInvoice': typeof advancedPurchasesSaveInvoiceInput;
	'advancedPurchases.getCreditNotes': typeof advancedPurchasesGetCreditNotesInput;
	'advancedPurchases.saveCreditNoteDraft': typeof advancedPurchasesSaveCreditNoteDraftInput;
	'advancedPurchases.saveCreditNote': typeof advancedPurchasesSaveCreditNoteInput;
	'advancedPurchases.updateReceipt': typeof advancedPurchasesUpdateReceiptInput;
	'purchaseReceipts.void': typeof purchaseReceiptsVoidInput;
	'purchaseReceipts.undo': typeof purchaseReceiptsUndoInput;
	'purchaseInvoices.void': typeof purchaseInvoicesVoidInput;
	'purchaseInvoices.undo': typeof purchaseInvoicesUndoInput;
	'purchaseCreditNotes.delete': typeof purchaseCreditNotesDeleteInput;
	'advancedPurchases.getPutAway': typeof advancedPurchasesGetPutAwayInput;
	'advancedPurchases.savePutAwayDraft': typeof advancedPurchasesSavePutAwayDraftInput;
	'advancedPurchases.savePutAway': typeof advancedPurchasesSavePutAwayInput;
	'advancedPurchasePayments.list': typeof advancedPurchasePaymentsListInput;
	'advancedPurchasePayments.create': typeof advancedPurchasePaymentsCreateInput;
	'advancedPurchasePayments.update': typeof advancedPurchasePaymentsUpdateInput;
	'advancedPurchasePayments.delete': typeof advancedPurchasePaymentsDeleteInput;
	'advancedPurchaseJournals.get': typeof advancedPurchaseJournalsGetInput;
	'advancedPurchaseJournals.saveDraft': typeof advancedPurchaseJournalsSaveDraftInput;
	'advancedPurchaseJournals.save': typeof advancedPurchaseJournalsSaveInput;
	'advancedPurchaseJournals.delete': typeof advancedPurchaseJournalsDeleteInput;
	'stockAdjustments.list': typeof stockAdjustmentsListInput;
	'stockAdjustments.get': typeof stockAdjustmentsGetInput;
	'stockAdjustments.createDraft': typeof stockAdjustmentsCreateDraftInput;
	'stockAdjustments.create': typeof stockAdjustmentsCreateInput;
	'stockAdjustments.update': typeof stockAdjustmentsUpdateInput;
	'stockAdjustments.void': typeof stockAdjustmentsVoidInput;
	'stockAdjustments.undo': typeof stockAdjustmentsUndoInput;
	'stockTakes.list': typeof stockTakesListInput;
	'stockTakes.get': typeof stockTakesGetInput;
	'stockTakes.createDraft': typeof stockTakesCreateDraftInput;
	'stockTakes.create': typeof stockTakesCreateInput;
	'stockTakes.update': typeof stockTakesUpdateInput;
	'stockTakes.void': typeof stockTakesVoidInput;
	'stockTakes.undo': typeof stockTakesUndoInput;
	'stockTransfers.list': typeof stockTransfersListInput;
	'stockTransfers.get': typeof stockTransfersGetInput;
	'stockTransfers.createDraft': typeof stockTransfersCreateDraftInput;
	'stockTransfers.create': typeof stockTransfersCreateInput;
	'stockTransfers.update': typeof stockTransfersUpdateInput;
	'stockTransfers.void': typeof stockTransfersVoidInput;
	'stockTransfers.undo': typeof stockTransfersUndoInput;
	'stockTransfers.getOrder': typeof stockTransfersGetOrderInput;
	'stockTransfers.saveOrderDraft': typeof stockTransfersSaveOrderDraftInput;
	'stockTransfers.saveOrder': typeof stockTransfersSaveOrderInput;
	'writeOffs.list': typeof writeOffsListInput;
	'writeOffs.get': typeof writeOffsGetInput;
	'writeOffs.createDraft': typeof writeOffsCreateDraftInput;
	'writeOffs.create': typeof writeOffsCreateInput;
	'writeOffs.update': typeof writeOffsUpdateInput;
	'writeOffs.void': typeof writeOffsVoidInput;
	'writeOffs.undo': typeof writeOffsUndoInput;
	'assemblies.list': typeof assembliesListInput;
	'assemblies.get': typeof assembliesGetInput;
	'assemblies.createDraft': typeof assembliesCreateDraftInput;
	'assemblies.create': typeof assembliesCreateInput;
	'assemblies.update': typeof assembliesUpdateInput;
	'assemblies.void': typeof assembliesVoidInput;
	'assemblies.undo': typeof assembliesUndoInput;
	'assemblies.getOrder': typeof assembliesGetOrderInput;
	'assemblies.saveOrderDraft': typeof assembliesSaveOrderDraftInput;
	'assemblies.saveOrder': typeof assembliesSaveOrderInput;
	'assemblies.getPick': typeof assembliesGetPickInput;
	'assemblies.savePick': typeof assembliesSavePickInput;
	'disassemblies.list': typeof disassembliesListInput;
	'disassemblies.get': typeof disassembliesGetInput;
	'disassemblies.createDraft': typeof disassembliesCreateDraftInput;
	'disassemblies.create': typeof disassembliesCreateInput;
	'disassemblies.void': typeof disassembliesVoidInput;
	'disassemblies.undo': typeof disassembliesUndoInput;
	'disassemblies.getOrder': typeof disassembliesGetOrderInput;
	'disassemblies.saveOrder': typeof disassembliesSaveOrderInput;
	'journals.list': typeof journalsListInput;
	'journals.createDraft': typeof journalsCreateDraftInput;
	'journals.create': typeof journalsCreateInput;
	'journals.update': typeof journalsUpdateInput;
	'journals.void': typeof journalsVoidInput;
	'journals.undo': typeof journalsUndoInput;
	'moneyTasks.list': typeof moneyTasksListInput;
	'moneyTasks.get': typeof moneyTasksGetInput;
	'moneyTasks.createDraft': typeof moneyTasksCreateDraftInput;
	'moneyTasks.create': typeof moneyTasksCreateInput;
	'moneyTasks.update': typeof moneyTasksUpdateInput;
	'moneyTasks.void': typeof moneyTasksVoidInput;
	'moneyTasks.undo': typeof moneyTasksUndoInput;
	'bankTransfers.get': typeof bankTransfersGetInput;
	'bankTransfers.createDraft': typeof bankTransfersCreateDraftInput;
	'bankTransfers.create': typeof bankTransfersCreateInput;
	'bankTransfers.update': typeof bankTransfersUpdateInput;
	'bankTransfers.void': typeof bankTransfersVoidInput;
	'bankTransfers.undo': typeof bankTransfersUndoInput;
	'factoryCalendars.get': typeof factoryCalendarsGetInput;
	'factoryCalendars.create': typeof factoryCalendarsCreateInput;
	'factoryCalendars.update': typeof factoryCalendarsUpdateInput;
	'productionBoms.get': typeof productionBomsGetInput;
	'productionBoms.create': typeof productionBomsCreateInput;
	'productionBoms.update': typeof productionBomsUpdateInput;
	'productionBoms.delete': typeof productionBomsDeleteInput;
	'productionOrders.list': typeof productionOrdersListInput;
	'productionOrders.get': typeof productionOrdersGetInput;
	'productionOrders.create': typeof productionOrdersCreateInput;
	'productionOrders.update': typeof productionOrdersUpdateInput;
	'productionOrders.authorise': typeof productionOrdersAuthoriseInput;
	'productionOrders.release': typeof productionOrdersReleaseInput;
	'productionOrders.undo': typeof productionOrdersUndoInput;
	'productionOrders.void': typeof productionOrdersVoidInput;
	'productionOrders.getReferenceData': typeof productionOrdersGetReferenceDataInput;
	'productionOrders.listAttachments': typeof productionOrdersListAttachmentsInput;
	'productionOrders.markAttachment': typeof productionOrdersMarkAttachmentInput;
	'productionOrders.deleteAttachment': typeof productionOrdersDeleteAttachmentInput;
	'productionRuns.list': typeof productionRunsListInput;
	'productionRuns.create': typeof productionRunsCreateInput;
	'productionRuns.update': typeof productionRunsUpdateInput;
	'productionRuns.complete': typeof productionRunsCompleteInput;
	'productionRuns.undo': typeof productionRunsUndoInput;
	'productionRuns.void': typeof productionRunsVoidInput;
	'productionRuns.saveJournals': typeof productionRunsSaveJournalsInput;
	'productionRuns.startOperation': typeof productionRunsStartOperationInput;
	'productionRuns.suspendOperation': typeof productionRunsSuspendOperationInput;
	'productionRuns.resumeOperation': typeof productionRunsResumeOperationInput;
	'productionRuns.completeOperation': typeof productionRunsCompleteOperationInput;
	'productionResources.list': typeof productionResourcesListInput;
	'productionResources.get': typeof productionResourcesGetInput;
	'productionResources.create': typeof productionResourcesCreateInput;
	'productionResources.update': typeof productionResourcesUpdateInput;
	'productionResources.delete': typeof productionResourcesDeleteInput;
	'workCenters.list': typeof workCentersListInput;
	'workCenters.create': typeof workCentersCreateInput;
	'workCenters.update': typeof workCentersUpdateInput;
	'workCenters.delete': typeof workCentersDeleteInput;
	'suspendReasons.list': typeof suspendReasonsListInput;
	'suspendReasons.delete': typeof suspendReasonsDeleteInput;
	'leads.list': typeof leadsListInput;
	'leads.create': typeof leadsCreateInput;
	'leads.update': typeof leadsUpdateInput;
	'opportunities.list': typeof opportunitiesListInput;
	'opportunities.create': typeof opportunitiesCreateInput;
	'opportunities.update': typeof opportunitiesUpdateInput;
	'crmTasks.list': typeof crmTasksListInput;
	'crmTasks.create': typeof crmTasksCreateInput;
	'crmTasks.update': typeof crmTasksUpdateInput;
	'crmTaskCategories.list': typeof crmTaskCategoriesListInput;
	'crmTaskCategories.create': typeof crmTaskCategoriesCreateInput;
	'crmTaskCategories.update': typeof crmTaskCategoriesUpdateInput;
	'crmWorkflows.list': typeof crmWorkflowsListInput;
	'crmWorkflows.create': typeof crmWorkflowsCreateInput;
	'crmWorkflows.update': typeof crmWorkflowsUpdateInput;
	'opportunities.void': typeof opportunitiesVoidInput;
	'opportunities.undo': typeof opportunitiesUndoInput;
	'crmTaskCategories.delete': typeof crmTaskCategoriesDeleteInput;
	'crmWorkflows.start': typeof crmWorkflowsStartInput;
	'webhooks.list': typeof webhooksListInput;
	'webhooks.create': typeof webhooksCreateInput;
	'webhooks.update': typeof webhooksUpdateInput;
	'webhooks.delete': typeof webhooksDeleteInput;
} = {
	'account.get': accountGetInput,
	'companyAddresses.list': companyAddressesListInput,
	'companyAddresses.create': companyAddressesCreateInput,
	'companyAddresses.update': companyAddressesUpdateInput,
	'companyAddresses.delete': companyAddressesDeleteInput,
	'companyContacts.list': companyContactsListInput,
	'companyContacts.create': companyContactsCreateInput,
	'companyContacts.update': companyContactsUpdateInput,
	'companyContacts.delete': companyContactsDeleteInput,
	'customers.list': customersListInput,
	'customers.create': customersCreateInput,
	'customers.update': customersUpdateInput,
	'customers.listCredits': customersListCreditsInput,
	'customers.listTemplates': customersListTemplatesInput,
	'customers.setTemplate': customersSetTemplateInput,
	'customers.deleteTemplate': customersDeleteTemplateInput,
	'suppliers.list': suppliersListInput,
	'suppliers.create': suppliersCreateInput,
	'suppliers.update': suppliersUpdateInput,
	'suppliers.listDeposits': suppliersListDepositsInput,
	'products.list': productsListInput,
	'products.create': productsCreateInput,
	'products.update': productsUpdateInput,
	'products.listAvailability': productsListAvailabilityInput,
	'products.listAttachments': productsListAttachmentsInput,
	'products.deleteAttachment': productsDeleteAttachmentInput,
	'productSuppliers.list': productSuppliersListInput,
	'productSuppliers.create': productSuppliersCreateInput,
	'productSuppliers.update': productSuppliersUpdateInput,
	'productSuppliers.delete': productSuppliersDeleteInput,
	'productFamilies.list': productFamiliesListInput,
	'productFamilies.create': productFamiliesCreateInput,
	'productFamilies.update': productFamiliesUpdateInput,
	'productFamilies.listAttachments': productFamiliesListAttachmentsInput,
	'productFamilies.deleteAttachment': productFamiliesDeleteAttachmentInput,
	'customPrices.create': customPricesCreateInput,
	'customPrices.update': customPricesUpdateInput,
	'customPrices.delete': customPricesDeleteInput,
	'priceTiers.list': priceTiersListInput,
	'deals.list': dealsListInput,
	'deals.create': dealsCreateInput,
	'deals.update': dealsUpdateInput,
	'discounts.list': discountsListInput,
	'discounts.create': discountsCreateInput,
	'discounts.update': discountsUpdateInput,
	'categories.list': categoriesListInput,
	'categories.create': categoriesCreateInput,
	'categories.update': categoriesUpdateInput,
	'categories.delete': categoriesDeleteInput,
	'brands.list': brandsListInput,
	'brands.create': brandsCreateInput,
	'brands.update': brandsUpdateInput,
	'brands.delete': brandsDeleteInput,
	'units.list': unitsListInput,
	'units.create': unitsCreateInput,
	'units.update': unitsUpdateInput,
	'units.delete': unitsDeleteInput,
	'attributeSets.list': attributeSetsListInput,
	'attributeSets.create': attributeSetsCreateInput,
	'attributeSets.update': attributeSetsUpdateInput,
	'attributeSets.delete': attributeSetsDeleteInput,
	'locations.list': locationsListInput,
	'locations.create': locationsCreateInput,
	'locations.update': locationsUpdateInput,
	'locations.delete': locationsDeleteInput,
	'carriers.list': carriersListInput,
	'carriers.create': carriersCreateInput,
	'carriers.update': carriersUpdateInput,
	'carriers.delete': carriersDeleteInput,
	'paymentTerms.list': paymentTermsListInput,
	'paymentTerms.create': paymentTermsCreateInput,
	'paymentTerms.update': paymentTermsUpdateInput,
	'paymentTerms.delete': paymentTermsDeleteInput,
	'taxes.list': taxesListInput,
	'taxes.create': taxesCreateInput,
	'taxes.update': taxesUpdateInput,
	'accounts.list': accountsListInput,
	'accounts.create': accountsCreateInput,
	'accounts.update': accountsUpdateInput,
	'accounts.delete': accountsDeleteInput,
	'bankAccounts.list': bankAccountsListInput,
	'fixedAssetTypes.list': fixedAssetTypesListInput,
	'fixedAssetTypes.create': fixedAssetTypesCreateInput,
	'fixedAssetTypes.update': fixedAssetTypesUpdateInput,
	'templates.list': templatesListInput,
	'transactions.list': transactionsListInput,
	'shipZones.list': shipZonesListInput,
	'shipZones.create': shipZonesCreateInput,
	'shipZones.update': shipZonesUpdateInput,
	'shipZones.delete': shipZonesDeleteInput,
	'shipZones.isEnabled': shipZonesIsEnabledInput,
	'shipZones.setEnabled': shipZonesSetEnabledInput,
	'sales.list': salesListInput,
	'sales.get': salesGetInput,
	'sales.create': salesCreateInput,
	'sales.update': salesUpdateInput,
	'sales.void': salesVoidInput,
	'sales.undo': salesUndoInput,
	'sales.getQuote': salesGetQuoteInput,
	'sales.saveQuoteDraft': salesSaveQuoteDraftInput,
	'sales.saveQuote': salesSaveQuoteInput,
	'sales.getOrder': salesGetOrderInput,
	'sales.saveOrderDraft': salesSaveOrderDraftInput,
	'sales.saveOrder': salesSaveOrderInput,
	'sales.getInvoices': salesGetInvoicesInput,
	'sales.saveInvoiceDraft': salesSaveInvoiceDraftInput,
	'sales.saveInvoice': salesSaveInvoiceInput,
	'sales.getCreditNotes': salesGetCreditNotesInput,
	'sales.saveCreditNoteDraft': salesSaveCreditNoteDraftInput,
	'sales.saveCreditNote': salesSaveCreditNoteInput,
	'sales.updateInvoice': salesUpdateInvoiceInput,
	'saleInvoices.void': saleInvoicesVoidInput,
	'saleInvoices.undo': saleInvoicesUndoInput,
	'saleCreditNotes.void': saleCreditNotesVoidInput,
	'saleCreditNotes.undo': saleCreditNotesUndoInput,
	'saleCreditNotes.list': saleCreditNotesListInput,
	'fulfilments.list': fulfilmentsListInput,
	'fulfilments.create': fulfilmentsCreateInput,
	'fulfilments.void': fulfilmentsVoidInput,
	'fulfilments.undo': fulfilmentsUndoInput,
	'fulfilments.getPick': fulfilmentsGetPickInput,
	'fulfilments.savePickDraft': fulfilmentsSavePickDraftInput,
	'fulfilments.savePick': fulfilmentsSavePickInput,
	'fulfilments.updatePick': fulfilmentsUpdatePickInput,
	'fulfilments.getPack': fulfilmentsGetPackInput,
	'fulfilments.savePackDraft': fulfilmentsSavePackDraftInput,
	'fulfilments.savePack': fulfilmentsSavePackInput,
	'fulfilments.updatePack': fulfilmentsUpdatePackInput,
	'fulfilments.getShipment': fulfilmentsGetShipmentInput,
	'fulfilments.saveShipmentDraft': fulfilmentsSaveShipmentDraftInput,
	'fulfilments.saveShipment': fulfilmentsSaveShipmentInput,
	'fulfilments.updateShipment': fulfilmentsUpdateShipmentInput,
	'salePayments.list': salePaymentsListInput,
	'salePayments.create': salePaymentsCreateInput,
	'salePayments.update': salePaymentsUpdateInput,
	'salePayments.delete': salePaymentsDeleteInput,
	'saleJournals.get': saleJournalsGetInput,
	'saleJournals.saveDraft': saleJournalsSaveDraftInput,
	'saleJournals.save': saleJournalsSaveInput,
	'sales.listAttachments': salesListAttachmentsInput,
	'sales.deleteAttachment': salesDeleteAttachmentInput,
	'purchases.list': purchasesListInput,
	'purchaseCreditNotes.list': purchaseCreditNotesListInput,
	'purchases.get': purchasesGetInput,
	'purchases.create': purchasesCreateInput,
	'purchases.update': purchasesUpdateInput,
	'purchases.void': purchasesVoidInput,
	'purchases.undo': purchasesUndoInput,
	'purchases.getOrder': purchasesGetOrderInput,
	'purchases.saveOrderDraft': purchasesSaveOrderDraftInput,
	'purchases.saveOrder': purchasesSaveOrderInput,
	'purchases.getReceipts': purchasesGetReceiptsInput,
	'purchases.saveReceiptDraft': purchasesSaveReceiptDraftInput,
	'purchases.saveReceipt': purchasesSaveReceiptInput,
	'purchases.getInvoices': purchasesGetInvoicesInput,
	'purchases.saveInvoiceDraft': purchasesSaveInvoiceDraftInput,
	'purchases.saveInvoice': purchasesSaveInvoiceInput,
	'purchases.getCreditNotes': purchasesGetCreditNotesInput,
	'purchases.saveCreditNoteDraft': purchasesSaveCreditNoteDraftInput,
	'purchases.saveCreditNote': purchasesSaveCreditNoteInput,
	'purchasePayments.list': purchasePaymentsListInput,
	'purchasePayments.create': purchasePaymentsCreateInput,
	'purchasePayments.update': purchasePaymentsUpdateInput,
	'purchasePayments.delete': purchasePaymentsDeleteInput,
	'purchaseJournals.get': purchaseJournalsGetInput,
	'purchaseJournals.saveDraft': purchaseJournalsSaveDraftInput,
	'purchaseJournals.save': purchaseJournalsSaveInput,
	'purchases.listAttachments': purchasesListAttachmentsInput,
	'purchases.deleteAttachment': purchasesDeleteAttachmentInput,
	'advancedPurchases.get': advancedPurchasesGetInput,
	'advancedPurchases.create': advancedPurchasesCreateInput,
	'advancedPurchases.update': advancedPurchasesUpdateInput,
	'advancedPurchases.void': advancedPurchasesVoidInput,
	'advancedPurchases.undo': advancedPurchasesUndoInput,
	'advancedPurchases.getReceipts': advancedPurchasesGetReceiptsInput,
	'advancedPurchases.saveReceiptDraft': advancedPurchasesSaveReceiptDraftInput,
	'advancedPurchases.saveReceipt': advancedPurchasesSaveReceiptInput,
	'advancedPurchases.getInvoices': advancedPurchasesGetInvoicesInput,
	'advancedPurchases.saveInvoiceDraft': advancedPurchasesSaveInvoiceDraftInput,
	'advancedPurchases.saveInvoice': advancedPurchasesSaveInvoiceInput,
	'advancedPurchases.getCreditNotes': advancedPurchasesGetCreditNotesInput,
	'advancedPurchases.saveCreditNoteDraft':
		advancedPurchasesSaveCreditNoteDraftInput,
	'advancedPurchases.saveCreditNote': advancedPurchasesSaveCreditNoteInput,
	'advancedPurchases.updateReceipt': advancedPurchasesUpdateReceiptInput,
	'purchaseReceipts.void': purchaseReceiptsVoidInput,
	'purchaseReceipts.undo': purchaseReceiptsUndoInput,
	'purchaseInvoices.void': purchaseInvoicesVoidInput,
	'purchaseInvoices.undo': purchaseInvoicesUndoInput,
	'purchaseCreditNotes.delete': purchaseCreditNotesDeleteInput,
	'advancedPurchases.getPutAway': advancedPurchasesGetPutAwayInput,
	'advancedPurchases.savePutAwayDraft': advancedPurchasesSavePutAwayDraftInput,
	'advancedPurchases.savePutAway': advancedPurchasesSavePutAwayInput,
	'advancedPurchasePayments.list': advancedPurchasePaymentsListInput,
	'advancedPurchasePayments.create': advancedPurchasePaymentsCreateInput,
	'advancedPurchasePayments.update': advancedPurchasePaymentsUpdateInput,
	'advancedPurchasePayments.delete': advancedPurchasePaymentsDeleteInput,
	'advancedPurchaseJournals.get': advancedPurchaseJournalsGetInput,
	'advancedPurchaseJournals.saveDraft': advancedPurchaseJournalsSaveDraftInput,
	'advancedPurchaseJournals.save': advancedPurchaseJournalsSaveInput,
	'advancedPurchaseJournals.delete': advancedPurchaseJournalsDeleteInput,
	'stockAdjustments.list': stockAdjustmentsListInput,
	'stockAdjustments.get': stockAdjustmentsGetInput,
	'stockAdjustments.createDraft': stockAdjustmentsCreateDraftInput,
	'stockAdjustments.create': stockAdjustmentsCreateInput,
	'stockAdjustments.update': stockAdjustmentsUpdateInput,
	'stockAdjustments.void': stockAdjustmentsVoidInput,
	'stockAdjustments.undo': stockAdjustmentsUndoInput,
	'stockTakes.list': stockTakesListInput,
	'stockTakes.get': stockTakesGetInput,
	'stockTakes.createDraft': stockTakesCreateDraftInput,
	'stockTakes.create': stockTakesCreateInput,
	'stockTakes.update': stockTakesUpdateInput,
	'stockTakes.void': stockTakesVoidInput,
	'stockTakes.undo': stockTakesUndoInput,
	'stockTransfers.list': stockTransfersListInput,
	'stockTransfers.get': stockTransfersGetInput,
	'stockTransfers.createDraft': stockTransfersCreateDraftInput,
	'stockTransfers.create': stockTransfersCreateInput,
	'stockTransfers.update': stockTransfersUpdateInput,
	'stockTransfers.void': stockTransfersVoidInput,
	'stockTransfers.undo': stockTransfersUndoInput,
	'stockTransfers.getOrder': stockTransfersGetOrderInput,
	'stockTransfers.saveOrderDraft': stockTransfersSaveOrderDraftInput,
	'stockTransfers.saveOrder': stockTransfersSaveOrderInput,
	'writeOffs.list': writeOffsListInput,
	'writeOffs.get': writeOffsGetInput,
	'writeOffs.createDraft': writeOffsCreateDraftInput,
	'writeOffs.create': writeOffsCreateInput,
	'writeOffs.update': writeOffsUpdateInput,
	'writeOffs.void': writeOffsVoidInput,
	'writeOffs.undo': writeOffsUndoInput,
	'assemblies.list': assembliesListInput,
	'assemblies.get': assembliesGetInput,
	'assemblies.createDraft': assembliesCreateDraftInput,
	'assemblies.create': assembliesCreateInput,
	'assemblies.update': assembliesUpdateInput,
	'assemblies.void': assembliesVoidInput,
	'assemblies.undo': assembliesUndoInput,
	'assemblies.getOrder': assembliesGetOrderInput,
	'assemblies.saveOrderDraft': assembliesSaveOrderDraftInput,
	'assemblies.saveOrder': assembliesSaveOrderInput,
	'assemblies.getPick': assembliesGetPickInput,
	'assemblies.savePick': assembliesSavePickInput,
	'disassemblies.list': disassembliesListInput,
	'disassemblies.get': disassembliesGetInput,
	'disassemblies.createDraft': disassembliesCreateDraftInput,
	'disassemblies.create': disassembliesCreateInput,
	'disassemblies.void': disassembliesVoidInput,
	'disassemblies.undo': disassembliesUndoInput,
	'disassemblies.getOrder': disassembliesGetOrderInput,
	'disassemblies.saveOrder': disassembliesSaveOrderInput,
	'journals.list': journalsListInput,
	'journals.createDraft': journalsCreateDraftInput,
	'journals.create': journalsCreateInput,
	'journals.update': journalsUpdateInput,
	'journals.void': journalsVoidInput,
	'journals.undo': journalsUndoInput,
	'moneyTasks.list': moneyTasksListInput,
	'moneyTasks.get': moneyTasksGetInput,
	'moneyTasks.createDraft': moneyTasksCreateDraftInput,
	'moneyTasks.create': moneyTasksCreateInput,
	'moneyTasks.update': moneyTasksUpdateInput,
	'moneyTasks.void': moneyTasksVoidInput,
	'moneyTasks.undo': moneyTasksUndoInput,
	'bankTransfers.get': bankTransfersGetInput,
	'bankTransfers.createDraft': bankTransfersCreateDraftInput,
	'bankTransfers.create': bankTransfersCreateInput,
	'bankTransfers.update': bankTransfersUpdateInput,
	'bankTransfers.void': bankTransfersVoidInput,
	'bankTransfers.undo': bankTransfersUndoInput,
	'factoryCalendars.get': factoryCalendarsGetInput,
	'factoryCalendars.create': factoryCalendarsCreateInput,
	'factoryCalendars.update': factoryCalendarsUpdateInput,
	'productionBoms.get': productionBomsGetInput,
	'productionBoms.create': productionBomsCreateInput,
	'productionBoms.update': productionBomsUpdateInput,
	'productionBoms.delete': productionBomsDeleteInput,
	'productionOrders.list': productionOrdersListInput,
	'productionOrders.get': productionOrdersGetInput,
	'productionOrders.create': productionOrdersCreateInput,
	'productionOrders.update': productionOrdersUpdateInput,
	'productionOrders.authorise': productionOrdersAuthoriseInput,
	'productionOrders.release': productionOrdersReleaseInput,
	'productionOrders.undo': productionOrdersUndoInput,
	'productionOrders.void': productionOrdersVoidInput,
	'productionOrders.getReferenceData': productionOrdersGetReferenceDataInput,
	'productionOrders.listAttachments': productionOrdersListAttachmentsInput,
	'productionOrders.markAttachment': productionOrdersMarkAttachmentInput,
	'productionOrders.deleteAttachment': productionOrdersDeleteAttachmentInput,
	'productionRuns.list': productionRunsListInput,
	'productionRuns.create': productionRunsCreateInput,
	'productionRuns.update': productionRunsUpdateInput,
	'productionRuns.complete': productionRunsCompleteInput,
	'productionRuns.undo': productionRunsUndoInput,
	'productionRuns.void': productionRunsVoidInput,
	'productionRuns.saveJournals': productionRunsSaveJournalsInput,
	'productionRuns.startOperation': productionRunsStartOperationInput,
	'productionRuns.suspendOperation': productionRunsSuspendOperationInput,
	'productionRuns.resumeOperation': productionRunsResumeOperationInput,
	'productionRuns.completeOperation': productionRunsCompleteOperationInput,
	'productionResources.list': productionResourcesListInput,
	'productionResources.get': productionResourcesGetInput,
	'productionResources.create': productionResourcesCreateInput,
	'productionResources.update': productionResourcesUpdateInput,
	'productionResources.delete': productionResourcesDeleteInput,
	'workCenters.list': workCentersListInput,
	'workCenters.create': workCentersCreateInput,
	'workCenters.update': workCentersUpdateInput,
	'workCenters.delete': workCentersDeleteInput,
	'suspendReasons.list': suspendReasonsListInput,
	'suspendReasons.delete': suspendReasonsDeleteInput,
	'leads.list': leadsListInput,
	'leads.create': leadsCreateInput,
	'leads.update': leadsUpdateInput,
	'opportunities.list': opportunitiesListInput,
	'opportunities.create': opportunitiesCreateInput,
	'opportunities.update': opportunitiesUpdateInput,
	'crmTasks.list': crmTasksListInput,
	'crmTasks.create': crmTasksCreateInput,
	'crmTasks.update': crmTasksUpdateInput,
	'crmTaskCategories.list': crmTaskCategoriesListInput,
	'crmTaskCategories.create': crmTaskCategoriesCreateInput,
	'crmTaskCategories.update': crmTaskCategoriesUpdateInput,
	'crmWorkflows.list': crmWorkflowsListInput,
	'crmWorkflows.create': crmWorkflowsCreateInput,
	'crmWorkflows.update': crmWorkflowsUpdateInput,
	'opportunities.void': opportunitiesVoidInput,
	'opportunities.undo': opportunitiesUndoInput,
	'crmTaskCategories.delete': crmTaskCategoriesDeleteInput,
	'crmWorkflows.start': crmWorkflowsStartInput,
	'webhooks.list': webhooksListInput,
	'webhooks.create': webhooksCreateInput,
	'webhooks.update': webhooksUpdateInput,
	'webhooks.delete': webhooksDeleteInput,
};
const accountGetOutput = z.looseObject({
	Company: z.string().nullish(),
	Currency: z.string().nullish(),
	TimeZone: z.string().nullish(),
	DefaultWeightUnits: z.string().nullish(),
	DefaultDimensionsUnits: z.string().nullish(),
	LockDate: z.json().nullish(),
	OpeningBalanceDate: z.string().nullish(),
	TaxCalculationMethod: z.string().nullish(),
	DefaultSaleTaxRuleId: reference.nullish(),
	DefaultSaleTaxRuleName: z.string().nullish(),
	MaximumDecimalPlacesInQuantity: z.string().nullish(),
	ApplyCustomerDiscountsAfterOtherDiscounts: z.boolean().nullish(),
	DiscountRule: z.string().nullish(),
	AutomaticallyApplyDiscounts: z.boolean().nullish(),
	RoundingTable: z
		.array(
			z.looseObject({
				RangeTo: numeric.nullish(),
				RoundToNearest: numeric.nullish(),
				AdjustmentRule: z.string().nullish(),
				AdjustmentValue: numeric.nullish(),
			}),
		)
		.nullish(),
});
const companyAddressesListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	MeAddressesList: z
		.array(
			z.looseObject({
				AddressID: z.string().nullish(),
				Line1: z.string().nullish(),
				Line2: z.json().nullish(),
				CitySuburb: z.string().nullish(),
				StateProvince: z.string().nullish(),
				ZipPostCode: z.string().nullish(),
				Country: z.string().nullish(),
				Type: z.string().nullish(),
				DefaultForType: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const companyAddressesCreateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	MeAddressesList: z
		.array(
			z.looseObject({
				AddressID: z.string().nullish(),
				Line1: z.string().nullish(),
				Line2: z.json().nullish(),
				CitySuburb: z.string().nullish(),
				StateProvince: z.string().nullish(),
				ZipPostCode: z.string().nullish(),
				Country: z.string().nullish(),
				Type: z.string().nullish(),
				DefaultForType: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const companyAddressesUpdateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	MeAddressesList: z
		.array(
			z.looseObject({
				AddressID: z.string().nullish(),
				Line1: z.string().nullish(),
				Line2: z.json().nullish(),
				CitySuburb: z.string().nullish(),
				StateProvince: z.string().nullish(),
				ZipPostCode: z.string().nullish(),
				Country: z.string().nullish(),
				Type: z.string().nullish(),
				DefaultForType: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const companyAddressesDeleteOutput = z.looseObject({
	Success: z.boolean().nullish(),
});
const companyContactsListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	MeContactsList: z
		.array(
			z.looseObject({
				ContactID: z.string().nullish(),
				Name: z.string().nullish(),
				Phone: z.string().nullish(),
				Fax: z.json().nullish(),
				Email: z.string().nullish(),
				Website: z.json().nullish(),
				Comment: z.json().nullish(),
				Type: z.string().nullish(),
				DefaultForType: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const companyContactsCreateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	MeContactsList: z
		.array(
			z.looseObject({
				ContactID: z.string().nullish(),
				Name: z.string().nullish(),
				Phone: z.string().nullish(),
				Fax: z.json().nullish(),
				Email: z.string().nullish(),
				Website: z.json().nullish(),
				Comment: z.json().nullish(),
				Type: z.string().nullish(),
				DefaultForType: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const companyContactsUpdateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	MeContactsList: z
		.array(
			z.looseObject({
				ContactID: z.string().nullish(),
				Name: z.string().nullish(),
				Phone: z.string().nullish(),
				Fax: z.json().nullish(),
				Email: z.string().nullish(),
				Website: z.json().nullish(),
				Comment: z.json().nullish(),
				Type: z.string().nullish(),
				CRMID: z.json().nullish(),
				DefaultForType: z.boolean().nullish(),
				ReferenceCount: numeric.nullish(),
			}),
		)
		.nullish(),
});
const companyContactsDeleteOutput = z.looseObject({
	Success: z.boolean().nullish(),
});
const customersListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	CustomerList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				DisplayName: z.string().nullish(),
				Currency: z.string().nullish(),
				PaymentTerm: z.string().nullish(),
				Discount: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Carrier: z.string().nullish(),
				SalesRepresentative: z.json().nullish(),
				Location: z.string().nullish(),
				Comments: z.string().nullish(),
				AccountReceivable: z.string().nullish(),
				RevenueAccount: z.string().nullish(),
				PriceTier: z.string().nullish(),
				TaxNumber: z.string().nullish(),
				AdditionalAttribute1: z.string().nullish(),
				AdditionalAttribute2: z.string().nullish(),
				AdditionalAttribute3: z.string().nullish(),
				AdditionalAttribute4: z.string().nullish(),
				AdditionalAttribute5: z.string().nullish(),
				AdditionalAttribute6: z.string().nullish(),
				AdditionalAttribute7: z.string().nullish(),
				AdditionalAttribute8: z.string().nullish(),
				AdditionalAttribute9: z.string().nullish(),
				AdditionalAttribute10: z.string().nullish(),
				AttributeSet: z.json().nullish(),
				Tags: z.string().nullish(),
				Status: z.string().nullish(),
				CreditLimit: numeric.nullish(),
				IsOnCreditHold: z.boolean().nullish(),
				IsLegalEntity: z.boolean().nullish(),
				CustomerParentID: z.string().nullish(),
				CustomerParentName: z.string().nullish(),
				IsBillParent: z.boolean().nullish(),
				LastModifiedOn: z.string().nullish(),
				Addresses: z
					.array(
						z.looseObject({
							Line1: z.string().nullish(),
							Line2: z.string().nullish(),
							City: z.string().nullish(),
							State: z.string().nullish(),
							Postcode: z.string().nullish(),
							Country: z.string().nullish(),
							Type: z.string().nullish(),
							DefaultForType: z.boolean().nullish(),
							ID: z.string().nullish(),
						}),
					)
					.nullish(),
				Contacts: z
					.array(
						z.looseObject({
							Name: z.string().nullish(),
							JobTitle: z.json().nullish(),
							Phone: z.string().nullish(),
							MobilePhone: z.json().nullish(),
							Fax: z.json().nullish(),
							Email: z.string().nullish(),
							Website: z.json().nullish(),
							Default: z.boolean().nullish(),
							Comment: z.json().nullish(),
							IncludeInEmail: z.boolean().nullish(),
							MarketingConsent: numeric.nullish(),
							ID: z.string().nullish(),
						}),
					)
					.nullish(),
				ChildCustomers: z
					.array(
						z.looseObject({
							CustomerID: z.string().nullish(),
							CustomerName: z.string().nullish(),
						}),
					)
					.nullish(),
				ProductPrices: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							ProductName: z.string().nullish(),
							ProductSKU: z.string().nullish(),
							Price: numeric.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const customersCreateOutput = outCustomer;
const customersUpdateOutput = outCustomer;
const customersListCreditsOutput = z.looseObject({
	Page: numeric.nullish(),
	CustomerCredits: z
		.array(
			z.looseObject({
				CreditID: z.string().nullish(),
				CustomerID: z.string().nullish(),
				CustomerName: z.string().nullish(),
				Account: z.string().nullish(),
				Amount: numeric.nullish(),
				RemainingAmount: numeric.nullish(),
				Currency: z.string().nullish(),
				ConvRate: numeric.nullish(),
				Date: z.string().nullish(),
				Description: z.string().nullish(),
			}),
		)
		.nullish(),
});
const customersListTemplatesOutput = z.looseObject({
	Page: numeric.nullish(),
	CustomerTemplates: z
		.array(
			z.looseObject({
				CustomerID: z.string().nullish(),
				TemplateID: z.string().nullish(),
			}),
		)
		.nullish(),
});
const customersSetTemplateOutput = z.looseObject({
	Page: numeric.nullish(),
	CustomerTemplates: z
		.array(
			z.looseObject({
				CustomerID: z.string().nullish(),
				TemplateID: z.string().nullish(),
			}),
		)
		.nullish(),
});
const customersDeleteTemplateOutput = z.looseObject({
	Page: numeric.nullish(),
	CustomerTemplates: z
		.array(
			z.looseObject({
				CustomerID: z.string().nullish(),
				TemplateID: z.string().nullish(),
			}),
		)
		.nullish(),
});
const suppliersListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	SupplierList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Currency: z.string().nullish(),
				PaymentTerm: z.string().nullish(),
				TaxRule: z.string().nullish(),
				Discount: numeric.nullish(),
				Comments: z.string().nullish(),
				AccountPayable: z.string().nullish(),
				TaxNumber: z.string().nullish(),
				AdditionalAttribute1: z.string().nullish(),
				AdditionalAttribute2: z.string().nullish(),
				AdditionalAttribute3: z.string().nullish(),
				AdditionalAttribute4: z.string().nullish(),
				AdditionalAttribute5: z.string().nullish(),
				AdditionalAttribute6: z.string().nullish(),
				AdditionalAttribute7: z.string().nullish(),
				AdditionalAttribute8: z.string().nullish(),
				AdditionalAttribute9: z.string().nullish(),
				AdditionalAttribute10: z.string().nullish(),
				AttributeSet: z.string().nullish(),
				Status: z.string().nullish(),
				LastModifiedOn: z.string().nullish(),
				Addresses: z
					.array(
						z.looseObject({
							Line1: z.string().nullish(),
							Line2: z.string().nullish(),
							City: z.string().nullish(),
							State: z.string().nullish(),
							Postcode: z.string().nullish(),
							Country: z.string().nullish(),
							Type: z.string().nullish(),
							DefaultForType: z.boolean().nullish(),
						}),
					)
					.nullish(),
				Contacts: z
					.array(
						z.looseObject({
							Name: z.string().nullish(),
							Phone: z.string().nullish(),
							MobilePhone: z.string().nullish(),
							Fax: z.string().nullish(),
							Email: z.string().nullish(),
							Website: z.string().nullish(),
							Default: z.boolean().nullish(),
							Comment: z.string().nullish(),
							IncludeInEmail: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const suppliersCreateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	SupplierList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Currency: z.string().nullish(),
				PaymentTerm: z.string().nullish(),
				TaxRule: z.string().nullish(),
				Discount: numeric.nullish(),
				Comments: z.string().nullish(),
				AccountPayable: z.string().nullish(),
				TaxNumber: z.string().nullish(),
				AdditionalAttribute1: z.string().nullish(),
				AdditionalAttribute2: z.string().nullish(),
				AdditionalAttribute3: z.string().nullish(),
				AdditionalAttribute4: z.string().nullish(),
				AdditionalAttribute5: z.string().nullish(),
				AdditionalAttribute6: z.string().nullish(),
				AdditionalAttribute7: z.string().nullish(),
				AdditionalAttribute8: z.string().nullish(),
				AdditionalAttribute9: z.string().nullish(),
				AdditionalAttribute10: z.string().nullish(),
				AttributeSet: z.string().nullish(),
				Status: z.string().nullish(),
				LastModifiedOn: z.string().nullish(),
				Addresses: z.array(z.json()).nullish(),
				Contacts: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const suppliersUpdateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	SupplierList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Currency: z.string().nullish(),
				PaymentTerm: z.string().nullish(),
				TaxRule: z.string().nullish(),
				Discount: numeric.nullish(),
				Comments: z.string().nullish(),
				AccountPayable: z.string().nullish(),
				TaxNumber: z.string().nullish(),
				AdditionalAttribute1: z.string().nullish(),
				AdditionalAttribute2: z.string().nullish(),
				AdditionalAttribute3: z.string().nullish(),
				AdditionalAttribute4: z.string().nullish(),
				AdditionalAttribute5: z.string().nullish(),
				AdditionalAttribute6: z.string().nullish(),
				AdditionalAttribute7: z.string().nullish(),
				AdditionalAttribute8: z.string().nullish(),
				AdditionalAttribute9: z.string().nullish(),
				AdditionalAttribute10: z.string().nullish(),
				AttributeSet: z.string().nullish(),
				Status: z.string().nullish(),
				LastModifiedOn: z.string().nullish(),
				Addresses: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							SupplierID: z.string().nullish(),
							Line1: z.string().nullish(),
							Line2: z.string().nullish(),
							City: z.json().nullish(),
							State: z.json().nullish(),
							Postcode: z.json().nullish(),
							Country: z.string().nullish(),
							Type: z.string().nullish(),
							DefaultForType: z.boolean().nullish(),
						}),
					)
					.nullish(),
				Contacts: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							SupplierID: z.string().nullish(),
							Name: z.string().nullish(),
							Phone: z.string().nullish(),
							MobilePhone: z.string().nullish(),
							Fax: z.string().nullish(),
							Email: z.string().nullish(),
							Website: z.string().nullish(),
							Default: z.boolean().nullish(),
							Comment: z.string().nullish(),
							IncludeInEmail: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const suppliersListDepositsOutput = z.looseObject({
	Page: numeric.nullish(),
	SupplierDeposits: z
		.array(
			z.looseObject({
				DepositID: z.string().nullish(),
				SupplierID: z.string().nullish(),
				SupplierName: z.string().nullish(),
				Account: z.string().nullish(),
				Amount: numeric.nullish(),
				RemainingAmount: numeric.nullish(),
				Currency: z.string().nullish(),
				ConvRate: numeric.nullish(),
				Date: z.string().nullish(),
				Description: z.string().nullish(),
			}),
		)
		.nullish(),
});
const productsListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Products: z.array(outProduct).nullish(),
});
const productsCreateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Products: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Category: z.string().nullish(),
				Brand: z.json().nullish(),
				Type: z.string().nullish(),
				CostingMethod: z.string().nullish(),
				DropShipMode: z.string().nullish(),
				DefaultLocation: z.string().nullish(),
				Length: numeric.nullish(),
				Width: numeric.nullish(),
				Height: numeric.nullish(),
				Weight: numeric.nullish(),
				UOM: z.string().nullish(),
				Barcode: z.json().nullish(),
				MinimumBeforeReorder: numeric.nullish(),
				ReorderQuantity: numeric.nullish(),
				PriceTier1: numeric.nullish(),
				PriceTier2: numeric.nullish(),
				PriceTier3: numeric.nullish(),
				PriceTier4: numeric.nullish(),
				PriceTier5: numeric.nullish(),
				PriceTier6: numeric.nullish(),
				PriceTier7: numeric.nullish(),
				PriceTier8: numeric.nullish(),
				PriceTier9: numeric.nullish(),
				PriceTier10: numeric.nullish(),
				PriceTiers: z.record(z.string(), z.json()).nullish(),
				AverageCost: numeric.nullish(),
				ShortDescription: z.json().nullish(),
				Description: z.json().nullish(),
				InternalNote: z.string().nullish(),
				AdditionalAttribute1: z.json().nullish(),
				AdditionalAttribute2: z.json().nullish(),
				AdditionalAttribute3: z.json().nullish(),
				AdditionalAttribute4: z.json().nullish(),
				AdditionalAttribute5: z.json().nullish(),
				AdditionalAttribute6: z.json().nullish(),
				AdditionalAttribute7: z.json().nullish(),
				AdditionalAttribute8: z.json().nullish(),
				AdditionalAttribute9: z.json().nullish(),
				AdditionalAttribute10: z.json().nullish(),
				AttributeSet: z.json().nullish(),
				DiscountRule: z.json().nullish(),
				Tags: z.string().nullish(),
				Status: z.string().nullish(),
				StockLocator: z.json().nullish(),
				COGSAccount: z.json().nullish(),
				RevenueAccount: z.json().nullish(),
				ExpenseAccount: z.json().nullish(),
				InventoryAccount: z.json().nullish(),
				PurchaseTaxRule: z.json().nullish(),
				SaleTaxRule: z.json().nullish(),
				LastModifiedOn: z.string().nullish(),
				Sellable: z.boolean().nullish(),
				PickZones: z.string().nullish(),
				BillOfMaterial: z.boolean().nullish(),
				AutoAssembly: z.boolean().nullish(),
				AutoDisassembly: z.boolean().nullish(),
				QuantityToProduce: numeric.nullish(),
				AssemblyInstructionURL: z.json().nullish(),
				AssemblyCostEstimationMethod: z.string().nullish(),
				Suppliers: z
					.array(
						z.looseObject({
							SupplierID: z.string().nullish(),
							SupplierName: z.string().nullish(),
							SupplierInventoryCode: z.string().nullish(),
							SupplierProductName: z.string().nullish(),
							Cost: numeric.nullish(),
							FixedCost: numeric.nullish(),
							Currency: z.string().nullish(),
							DropShip: z.boolean().nullish(),
							IncludeInPricing: z.boolean().nullish(),
							URL: z.string().nullish(),
						}),
					)
					.nullish(),
				ReorderLevels: z
					.array(
						z.looseObject({
							LocationID: z.string().nullish(),
							LocationName: z.string().nullish(),
							MinimumBeforeReorder: numeric.nullish(),
							ReorderQuantity: numeric.nullish(),
							StockLocator: z.string().nullish(),
							PickZones: z.string().nullish(),
						}),
					)
					.nullish(),
				BillOfMaterialsProducts: z
					.array(
						z.looseObject({
							ComponentProductID: z.string().nullish(),
							ProductCode: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							WastagePercent: numeric.nullish(),
							WastageQuantity: numeric.nullish(),
							CostPercentage: numeric.nullish(),
						}),
					)
					.nullish(),
				BillOfMaterialsServices: z
					.array(
						z.looseObject({
							ComponentProductID: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							ExpenseAccount: z.string().nullish(),
							PriceTier: numeric.nullish(),
						}),
					)
					.nullish(),
				Movements: z.array(z.json()).nullish(),
				Attachments: z.array(z.json()).nullish(),
				CartonHeight: numeric.nullish(),
				CartonWidth: numeric.nullish(),
				CartonLength: numeric.nullish(),
				CartonQuantity: numeric.nullish(),
				CartonInnerQuantity: numeric.nullish(),
				HSCode: z.string().nullish(),
				CountryOfOrigin: z.string().nullish(),
				CountryOfOriginCode: z.string().nullish(),
			}),
		)
		.nullish(),
});
const productsUpdateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Products: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Category: z.string().nullish(),
				Brand: z.json().nullish(),
				Type: z.string().nullish(),
				CostingMethod: z.string().nullish(),
				DropShipMode: z.string().nullish(),
				DefaultLocation: z.string().nullish(),
				Length: numeric.nullish(),
				Width: numeric.nullish(),
				Height: numeric.nullish(),
				Weight: numeric.nullish(),
				UOM: z.string().nullish(),
				Barcode: z.string().nullish(),
				MinimumBeforeReorder: numeric.nullish(),
				ReorderQuantity: numeric.nullish(),
				PriceTier1: numeric.nullish(),
				PriceTier2: numeric.nullish(),
				PriceTier3: numeric.nullish(),
				PriceTier4: numeric.nullish(),
				PriceTier5: numeric.nullish(),
				PriceTier6: numeric.nullish(),
				PriceTier7: numeric.nullish(),
				PriceTier8: numeric.nullish(),
				PriceTier9: numeric.nullish(),
				PriceTier10: numeric.nullish(),
				PriceTiers: z.record(z.string(), z.json()).nullish(),
				AverageCost: numeric.nullish(),
				ShortDescription: z.string().nullish(),
				Description: z.string().nullish(),
				InternalNote: z.string().nullish(),
				AdditionalAttribute1: z.string().nullish(),
				AdditionalAttribute2: z.string().nullish(),
				AdditionalAttribute3: z.string().nullish(),
				AdditionalAttribute4: z.string().nullish(),
				AdditionalAttribute5: z.string().nullish(),
				AdditionalAttribute6: z.string().nullish(),
				AdditionalAttribute7: z.string().nullish(),
				AdditionalAttribute8: z.string().nullish(),
				AdditionalAttribute9: z.string().nullish(),
				AdditionalAttribute10: z.string().nullish(),
				AttributeSet: z.json().nullish(),
				DiscountRule: z.json().nullish(),
				Tags: z.string().nullish(),
				Status: z.string().nullish(),
				StockLocator: z.string().nullish(),
				COGSAccount: z.json().nullish(),
				RevenueAccount: z.json().nullish(),
				ExpenseAccount: z.json().nullish(),
				InventoryAccount: z.json().nullish(),
				PurchaseTaxRule: z.json().nullish(),
				SaleTaxRule: z.json().nullish(),
				LastModifiedOn: z.string().nullish(),
				Sellable: z.boolean().nullish(),
				PickZones: z.string().nullish(),
				BillOfMaterial: z.boolean().nullish(),
				AutoAssembly: z.boolean().nullish(),
				AutoDisassembly: z.boolean().nullish(),
				QuantityToProduce: numeric.nullish(),
				AssemblyInstructionURL: z.string().nullish(),
				AssemblyCostEstimationMethod: z.string().nullish(),
				Suppliers: z
					.array(
						z.looseObject({
							SupplierID: z.string().nullish(),
							SupplierName: z.string().nullish(),
							SupplierInventoryCode: z.string().nullish(),
							SupplierProductName: z.string().nullish(),
							Cost: numeric.nullish(),
							FixedCost: numeric.nullish(),
							Currency: z.string().nullish(),
							DropShip: z.boolean().nullish(),
							IncludeInPricing: z.boolean().nullish(),
							URL: z.string().nullish(),
						}),
					)
					.nullish(),
				ReorderLevels: z
					.array(
						z.looseObject({
							LocationID: z.string().nullish(),
							LocationName: z.string().nullish(),
							MinimumBeforeReorder: numeric.nullish(),
							ReorderQuantity: numeric.nullish(),
							StockLocator: z.string().nullish(),
							PickZones: z.string().nullish(),
						}),
					)
					.nullish(),
				BillOfMaterialsProducts: z
					.array(
						z.looseObject({
							ComponentProductID: z.string().nullish(),
							ProductCode: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							WastagePercent: numeric.nullish(),
							WastageQuantity: numeric.nullish(),
							CostPercentage: numeric.nullish(),
						}),
					)
					.nullish(),
				BillOfMaterialsServices: z
					.array(
						z.looseObject({
							ComponentProductID: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							ExpenseAccount: z.string().nullish(),
							PriceTier: numeric.nullish(),
						}),
					)
					.nullish(),
				Movements: z
					.array(
						z.looseObject({
							TaskID: z.string().nullish(),
							Type: z.string().nullish(),
							Date: z.string().nullish(),
							Number: z.string().nullish(),
							Quantity: numeric.nullish(),
							Amount: numeric.nullish(),
							Location: z.string().nullish(),
							BatchSN: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
							FromTo: z.string().nullish(),
						}),
					)
					.nullish(),
				Attachments: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							ContentType: z.string().nullish(),
							FileName: z.string().nullish(),
							DownloadUrl: z.string().nullish(),
						}),
					)
					.nullish(),
				CartonHeight: numeric.nullish(),
				CartonWidth: numeric.nullish(),
				CartonLength: numeric.nullish(),
				CartonQuantity: numeric.nullish(),
				CartonInnerQuantity: numeric.nullish(),
				HSCode: z.string().nullish(),
				CountryOfOrigin: z.string().nullish(),
				CountryOfOriginCode: z.string().nullish(),
			}),
		)
		.nullish(),
});
const productsListAvailabilityOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	ProductAvailabilityList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Barcode: z.json().nullish(),
				Location: z.string().nullish(),
				Bin: z.json().nullish(),
				Batch: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				OnHand: numeric.nullish(),
				Allocated: numeric.nullish(),
				Available: numeric.nullish(),
				OnOrder: numeric.nullish(),
				StockOnHand: numeric.nullish(),
				InTransit: numeric.nullish(),
				NextDeliveryDate: z.string().nullish(),
			}),
		)
		.nullish(),
});
const productsListAttachmentsOutput = z.array(
	z.looseObject({
		ID: z.string().nullish(),
		ContentType: z.string().nullish(),
		IsDefault: z.string().nullish(),
		FileName: z.string().nullish(),
		DownloadUrl: z.string().nullish(),
	}),
);
const productsDeleteAttachmentOutput = z.array(
	z.looseObject({
		ID: z.string().nullish(),
		ContentType: z.string().nullish(),
		IsDefault: z.string().nullish(),
		FileName: z.string().nullish(),
		DownloadUrl: z.string().nullish(),
	}),
);
const productSuppliersListOutput = z.looseObject({
	ProductSuppliers: z
		.array(
			z.looseObject({
				ProductSupplierID: z.string().nullish(),
				SupplierID: z.string().nullish(),
				SupplierName: z.string().nullish(),
				ProductID: z.string().nullish(),
				ProductSKU: z.string().nullish(),
				Cost: numeric.nullish(),
				FixedCost: numeric.nullish(),
				SupplierInventoryCode: z.string().nullish(),
				SupplierProductName: z.string().nullish(),
				SupplierProductURL: z.string().nullish(),
				DropShip: z.boolean().nullish(),
				IncludeInPricing: z.boolean().nullish(),
				Currency: z.string().nullish(),
				PurchaseCost: numeric.nullish(),
				LastSupplied: z.string().nullish(),
				ProductSupplierOptions: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							LocationID: z.string().nullish(),
							LocationName: z.string().nullish(),
							ReorderQuantity: numeric.nullish(),
							Lead: numeric.nullish(),
							Safety: numeric.nullish(),
							MinimumToReorder: numeric.nullish(),
							SupplyIntervals: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										DeliveryMethod: z.string().nullish(),
										IntervalDays: numeric.nullish(),
										IntervalStartDate: z.string().nullish(),
										IsMonday: z.boolean().nullish(),
										IsTuesday: z.boolean().nullish(),
										IsWednesday: z.boolean().nullish(),
										IsThursday: z.boolean().nullish(),
										IsFriday: z.boolean().nullish(),
										IsSaturday: z.boolean().nullish(),
										IsSunday: z.boolean().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const productSuppliersCreateOutput = z.looseObject({
	Success: z.boolean().nullish(),
});
const productSuppliersUpdateOutput = z.looseObject({
	Success: z.boolean().nullish(),
});
const productSuppliersDeleteOutput = z.looseObject({
	Success: z.boolean().nullish(),
});
const productFamiliesListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	ProductFamilies: z
		.array(
			z.looseObject({
				Products: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Option1: z.string().nullish(),
							Option2: z.string().nullish(),
							Option3: z.string().nullish(),
						}),
					)
					.nullish(),
				ID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Category: z.string().nullish(),
				DefaultLocation: z.string().nullish(),
				Brand: z.json().nullish(),
				CostingMethod: z.string().nullish(),
				UOM: z.string().nullish(),
				MinimumBeforeReorder: numeric.nullish(),
				ReorderQuantity: numeric.nullish(),
				PriceTier1: numeric.nullish(),
				PriceTier2: numeric.nullish(),
				PriceTier3: numeric.nullish(),
				PriceTier4: numeric.nullish(),
				PriceTier5: numeric.nullish(),
				PriceTier6: numeric.nullish(),
				PriceTier7: numeric.nullish(),
				PriceTier8: numeric.nullish(),
				PriceTier9: numeric.nullish(),
				PriceTier10: numeric.nullish(),
				ShortDescription: z.json().nullish(),
				Description: z.json().nullish(),
				AttributeSet: z.json().nullish(),
				DiscountRule: z.json().nullish(),
				Tags: z.string().nullish(),
				COGSAccount: z.json().nullish(),
				RevenueAccount: z.json().nullish(),
				InventoryAccount: z.json().nullish(),
				PurchaseTaxRule: z.json().nullish(),
				SaleTaxRule: z.json().nullish(),
				DropShipMode: z.string().nullish(),
				Option1Name: z.string().nullish(),
				Option2Name: z.string().nullish(),
				Option3Name: z.string().nullish(),
				Option1Values: z.string().nullish(),
				Option2Values: z.string().nullish(),
				Option3Values: z.string().nullish(),
				LastModifiedOn: z.string().nullish(),
				Attachments: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							ContentType: z.string().nullish(),
							FileName: z.string().nullish(),
							DownloadUrl: z.string().nullish(),
						}),
					)
					.nullish(),
				HSCode: z.string().nullish(),
				CountryOfOrigin: z.string().nullish(),
				CountryOfOriginCode: z.string().nullish(),
			}),
		)
		.nullish(),
});
const productFamiliesCreateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	ProductFamilies: z
		.array(
			z.looseObject({
				Products: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Option1: z.string().nullish(),
							Option2: z.string().nullish(),
							Option3: z.string().nullish(),
						}),
					)
					.nullish(),
				ID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Category: z.string().nullish(),
				DefaultLocation: z.string().nullish(),
				Brand: z.json().nullish(),
				CostingMethod: z.string().nullish(),
				UOM: z.string().nullish(),
				MinimumBeforeReorder: numeric.nullish(),
				ReorderQuantity: numeric.nullish(),
				PriceTier1: numeric.nullish(),
				PriceTier2: numeric.nullish(),
				PriceTier3: numeric.nullish(),
				PriceTier4: numeric.nullish(),
				PriceTier5: numeric.nullish(),
				PriceTier6: numeric.nullish(),
				PriceTier7: numeric.nullish(),
				PriceTier8: numeric.nullish(),
				PriceTier9: numeric.nullish(),
				PriceTier10: numeric.nullish(),
				ShortDescription: z.string().nullish(),
				Description: z.string().nullish(),
				AttributeSet: z.json().nullish(),
				DiscountRule: z.json().nullish(),
				Tags: z.string().nullish(),
				COGSAccount: z.json().nullish(),
				RevenueAccount: z.json().nullish(),
				InventoryAccount: z.json().nullish(),
				PurchaseTaxRule: z.json().nullish(),
				SaleTaxRule: z.json().nullish(),
				DropShipMode: z.string().nullish(),
				Option1Name: z.string().nullish(),
				Option2Name: z.string().nullish(),
				Option3Name: z.string().nullish(),
				Option1Values: z.string().nullish(),
				Option2Values: z.string().nullish(),
				Option3Values: z.string().nullish(),
				LastModifiedOn: z.string().nullish(),
				Attachments: z.array(z.json()).nullish(),
				HSCode: z.string().nullish(),
				CountryOfOrigin: z.string().nullish(),
				CountryOfOriginCode: z.string().nullish(),
			}),
		)
		.nullish(),
});
const productFamiliesUpdateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	ProductFamilies: z
		.array(
			z.looseObject({
				Products: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Option1: z.string().nullish(),
							Option2: z.string().nullish(),
							Option3: z.string().nullish(),
						}),
					)
					.nullish(),
				ID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Category: z.string().nullish(),
				DefaultLocation: z.string().nullish(),
				Brand: z.json().nullish(),
				CostingMethod: z.string().nullish(),
				UOM: z.string().nullish(),
				MinimumBeforeReorder: numeric.nullish(),
				ReorderQuantity: numeric.nullish(),
				PriceTier1: numeric.nullish(),
				PriceTier2: numeric.nullish(),
				PriceTier3: numeric.nullish(),
				PriceTier4: numeric.nullish(),
				PriceTier5: numeric.nullish(),
				PriceTier6: numeric.nullish(),
				PriceTier7: numeric.nullish(),
				PriceTier8: numeric.nullish(),
				PriceTier9: numeric.nullish(),
				PriceTier10: numeric.nullish(),
				ShortDescription: z.string().nullish(),
				Description: z.string().nullish(),
				AttributeSet: z.json().nullish(),
				DiscountRule: z.json().nullish(),
				Tags: z.string().nullish(),
				COGSAccount: z.json().nullish(),
				RevenueAccount: z.json().nullish(),
				InventoryAccount: z.json().nullish(),
				PurchaseTaxRule: z.json().nullish(),
				SaleTaxRule: z.json().nullish(),
				DropShipMode: z.string().nullish(),
				Option1Name: z.string().nullish(),
				Option2Name: z.string().nullish(),
				Option3Name: z.string().nullish(),
				Option1Values: z.string().nullish(),
				Option2Values: z.string().nullish(),
				Option3Values: z.string().nullish(),
				LastModifiedOn: z.string().nullish(),
				Attachments: z.array(z.json()).nullish(),
				HSCode: z.string().nullish(),
				CountryOfOrigin: z.string().nullish(),
				CountryOfOriginCode: z.string().nullish(),
			}),
		)
		.nullish(),
});
const productFamiliesListAttachmentsOutput = z.array(
	z.looseObject({
		ID: z.string().nullish(),
		ContentType: z.string().nullish(),
		IsDefault: z.string().nullish(),
		FileName: z.string().nullish(),
		DownloadUrl: z.string().nullish(),
	}),
);
const productFamiliesDeleteAttachmentOutput = z.array(
	z.looseObject({
		ID: z.string().nullish(),
		ContentType: z.string().nullish(),
		IsDefault: z.string().nullish(),
		FileName: z.string().nullish(),
		DownloadUrl: z.string().nullish(),
	}),
);
const customPricesCreateOutput = z.looseObject({
	Errors: z.array(z.json()).nullish(),
});
const customPricesUpdateOutput = z.looseObject({
	Errors: z.array(z.json()).nullish(),
});
const customPricesDeleteOutput = z.looseObject({
	Success: z.boolean().nullish(),
});
const priceTiersListOutput = z.looseObject({
	PriceTiers: z
		.array(
			z.looseObject({ Code: numeric.nullish(), Name: z.string().nullish() }),
		)
		.nullish(),
});
const dealsListOutput = z.looseObject({
	Deals: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				DateFrom: z.string().nullish(),
				DateTo: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				AllowCoupons: z.boolean().nullish(),
				SingleCouponCodeUsage: z.boolean().nullish(),
				CustomersGroup: z.string().nullish(),
				CouponCodes: z.string().nullish(),
				DealCustomers: z.array(z.json()).nullish(),
				DealCustomerTags: z.array(z.json()).nullish(),
				DealDiscounts: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							DiscountName: z.string().nullish(),
							DiscountType: z.string().nullish(),
							DiscountID: z.string().nullish(),
							Sequence: numeric.nullish(),
							IsOrderLevel: z.boolean().nullish(),
							BuyType: z.string().nullish(),
							BuyValue: z.json().nullish(),
							BuyValueType: z.string().nullish(),
							BuyMore: z.boolean().nullish(),
							GetType: z.string().nullish(),
							GetValue: z.json().nullish(),
							GetValueType: z.string().nullish(),
							DealDiscountBrands: z.array(z.json()).nullish(),
							DealDiscountCategories: z.array(z.json()).nullish(),
							DealDiscountTags: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										TagName: z.string().nullish(),
									}),
								)
								.nullish(),
							DealDiscountProducts: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										IsFamily: z.boolean().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const dealsCreateOutput = z.looseObject({
	Deals: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				DateFrom: z.json().nullish(),
				DateTo: z.json().nullish(),
				IsActive: z.boolean().nullish(),
				AllowCoupons: z.boolean().nullish(),
				SingleCouponCodeUsage: z.boolean().nullish(),
				CustomersGroup: z.string().nullish(),
				CouponCodes: z.json().nullish(),
				DealCustomers: z.array(z.json()).nullish(),
				DealCustomerTags: z.array(z.json()).nullish(),
				DealDiscounts: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							DiscountName: z.string().nullish(),
							DiscountType: z.string().nullish(),
							DiscountID: z.string().nullish(),
							Sequence: numeric.nullish(),
							IsOrderLevel: z.boolean().nullish(),
							BuyType: z.string().nullish(),
							BuyValue: z.json().nullish(),
							BuyValueType: z.string().nullish(),
							BuyMore: z.boolean().nullish(),
							GetType: z.string().nullish(),
							GetValue: z.json().nullish(),
							GetValueType: z.string().nullish(),
							DealDiscountBrands: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										BrandID: z.string().nullish(),
										BrandName: z.string().nullish(),
									}),
								)
								.nullish(),
							DealDiscountCategories: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										CategoryID: z.string().nullish(),
										CategoryName: z.string().nullish(),
									}),
								)
								.nullish(),
							DealDiscountTags: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										TagName: z.string().nullish(),
									}),
								)
								.nullish(),
							DealDiscountProducts: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										IsFamily: z.boolean().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const dealsUpdateOutput = z.looseObject({
	Deals: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				DateFrom: z.json().nullish(),
				DateTo: z.json().nullish(),
				IsActive: z.boolean().nullish(),
				AllowCoupons: z.boolean().nullish(),
				SingleCouponCodeUsage: z.boolean().nullish(),
				CustomersGroup: z.string().nullish(),
				CouponCodes: z.string().nullish(),
				DealCustomers: z.array(z.json()).nullish(),
				DealCustomerTags: z.array(z.json()).nullish(),
				DealDiscounts: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							DiscountName: z.string().nullish(),
							DiscountType: z.string().nullish(),
							DiscountID: z.string().nullish(),
							Sequence: numeric.nullish(),
							IsOrderLevel: z.boolean().nullish(),
							BuyType: z.string().nullish(),
							BuyValue: z.json().nullish(),
							BuyValueType: z.string().nullish(),
							BuyMore: z.boolean().nullish(),
							GetType: z.string().nullish(),
							GetValue: z.json().nullish(),
							GetValueType: z.string().nullish(),
							DealDiscountBrands: z.array(z.json()).nullish(),
							DealDiscountCategories: z.array(z.json()).nullish(),
							DealDiscountTags: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										TagName: z.string().nullish(),
									}),
								)
								.nullish(),
							DealDiscountProducts: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										IsFamily: z.boolean().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const discountsListOutput = z.looseObject({
	DiscountRules: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				Type: z.string().nullish(),
				DiscountLines: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							MinValue: numeric.nullish(),
							MaxValue: numeric.nullish(),
							DiscountType: z.string().nullish(),
							Amount: numeric.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	Total: numeric.nullish(),
	Page: numeric.nullish(),
});
const discountsCreateOutput = z.looseObject({
	DiscountRules: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				Type: z.string().nullish(),
				DiscountLines: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							MinValue: numeric.nullish(),
							MaxValue: numeric.nullish(),
							DiscountType: z.string().nullish(),
							Amount: numeric.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const discountsUpdateOutput = z.looseObject({
	DiscountRules: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				Type: z.string().nullish(),
				DiscountLines: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							MinValue: numeric.nullish(),
							MaxValue: numeric.nullish(),
							DiscountType: z.string().nullish(),
							Amount: numeric.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const categoriesListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	CategoryList: z
		.array(
			z.looseObject({ ID: z.string().nullish(), Name: z.string().nullish() }),
		)
		.nullish(),
});
const categoriesCreateOutput = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
});
const categoriesUpdateOutput = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
});
const categoriesDeleteOutput = z.looseObject({
	Success: z.boolean().nullish(),
});
const brandsListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	BrandList: z
		.array(
			z.looseObject({ ID: z.string().nullish(), Name: z.string().nullish() }),
		)
		.nullish(),
});
const brandsCreateOutput = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
});
const brandsUpdateOutput = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
});
const brandsDeleteOutput = z.looseObject({ Success: z.boolean().nullish() });
const unitsListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	UnitList: z
		.array(
			z.looseObject({ ID: z.string().nullish(), Name: z.string().nullish() }),
		)
		.nullish(),
});
const unitsCreateOutput = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
});
const unitsUpdateOutput = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
});
const unitsDeleteOutput = z.looseObject({ Success: z.boolean().nullish() });
const attributeSetsListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	AttributeSetList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Attribute1Name: z.string().nullish(),
				Attribute1Type: z.string().nullish(),
				Attribute1Values: z.string().nullish(),
				Attribute2Name: z.string().nullish(),
				Attribute2Type: z.string().nullish(),
				Attribute2Values: z.string().nullish(),
				Attribute3Name: z.string().nullish(),
				Attribute3Type: z.string().nullish(),
				Attribute3Values: z.string().nullish(),
				Attribute4Name: z.string().nullish(),
				Attribute4Type: z.string().nullish(),
				Attribute4Values: z.string().nullish(),
				Attribute5Name: z.string().nullish(),
				Attribute5Type: z.string().nullish(),
				Attribute5Values: z.string().nullish(),
				Attribute6Name: z.string().nullish(),
				Attribute6Type: z.string().nullish(),
				Attribute6Values: z.string().nullish(),
				Attribute7Name: z.string().nullish(),
				Attribute7Type: z.string().nullish(),
				Attribute7Values: z.string().nullish(),
				Attribute8Name: z.string().nullish(),
				Attribute8Type: z.string().nullish(),
				Attribute8Values: z.string().nullish(),
				Attribute9Name: z.string().nullish(),
				Attribute9Type: z.string().nullish(),
				Attribute9Values: z.string().nullish(),
				Attribute10Name: z.string().nullish(),
				Attribute10Type: z.string().nullish(),
				Attribute10Values: z.string().nullish(),
				Attributes: z
					.array(
						z.looseObject({
							Name: z.string().nullish(),
							Type: z.string().nullish(),
							Values: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const attributeSetsCreateOutput = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
	Attribute1Name: z.string().nullish(),
	Attribute1Type: z.string().nullish(),
	Attribute1Values: z.string().nullish(),
	Attribute2Name: z.string().nullish(),
	Attribute2Type: z.string().nullish(),
	Attribute2Values: z.string().nullish(),
	Attribute3Name: z.string().nullish(),
	Attribute3Type: z.string().nullish(),
	Attribute3Values: z.string().nullish(),
	Attribute4Name: z.string().nullish(),
	Attribute4Type: z.string().nullish(),
	Attribute4Values: z.string().nullish(),
	Attribute5Name: z.string().nullish(),
	Attribute5Type: z.string().nullish(),
	Attribute5Values: z.string().nullish(),
	Attribute6Name: z.string().nullish(),
	Attribute6Type: z.string().nullish(),
	Attribute6Values: z.string().nullish(),
	Attribute7Name: z.string().nullish(),
	Attribute7Type: z.string().nullish(),
	Attribute7Values: z.string().nullish(),
	Attribute8Name: z.string().nullish(),
	Attribute8Type: z.string().nullish(),
	Attribute8Values: z.string().nullish(),
	Attribute9Name: z.string().nullish(),
	Attribute9Type: z.string().nullish(),
	Attribute9Values: z.string().nullish(),
	Attribute10Name: z.string().nullish(),
	Attribute10Type: z.string().nullish(),
	Attribute10Values: z.string().nullish(),
	Attributes: z
		.array(
			z.looseObject({
				Name: z.string().nullish(),
				Type: z.string().nullish(),
				Values: z.string().nullish(),
			}),
		)
		.nullish(),
});
const attributeSetsUpdateOutput = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
	Attribute1Name: z.string().nullish(),
	Attribute1Type: z.string().nullish(),
	Attribute1Values: z.string().nullish(),
	Attribute2Name: z.string().nullish(),
	Attribute2Type: z.string().nullish(),
	Attribute2Values: z.string().nullish(),
	Attribute3Name: z.string().nullish(),
	Attribute3Type: z.string().nullish(),
	Attribute3Values: z.string().nullish(),
	Attribute4Name: z.string().nullish(),
	Attribute4Type: z.string().nullish(),
	Attribute4Values: z.string().nullish(),
	Attribute5Name: z.string().nullish(),
	Attribute5Type: z.string().nullish(),
	Attribute5Values: z.string().nullish(),
	Attribute6Name: z.string().nullish(),
	Attribute6Type: z.string().nullish(),
	Attribute6Values: z.string().nullish(),
	Attribute7Name: z.string().nullish(),
	Attribute7Type: z.string().nullish(),
	Attribute7Values: z.string().nullish(),
	Attribute8Name: z.string().nullish(),
	Attribute8Type: z.string().nullish(),
	Attribute8Values: z.string().nullish(),
	Attribute9Name: z.string().nullish(),
	Attribute9Type: z.string().nullish(),
	Attribute9Values: z.string().nullish(),
	Attribute10Name: z.string().nullish(),
	Attribute10Type: z.string().nullish(),
	Attribute10Values: z.string().nullish(),
	Attributes: z
		.array(
			z.looseObject({
				Name: z.string().nullish(),
				Type: z.string().nullish(),
				Values: z.string().nullish(),
			}),
		)
		.nullish(),
});
const attributeSetsDeleteOutput = z.looseObject({
	Success: z.boolean().nullish(),
});
const locationsListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	LocationList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				IsDefault: z.boolean().nullish(),
				IsDeprecated: z.boolean().nullish(),
				Bins: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Name: z.string().nullish(),
							IsDeprecated: z.boolean().nullish(),
							IsStaging: z.boolean().nullish(),
						}),
					)
					.nullish(),
				FixedAssetsLocation: z.boolean().nullish(),
				ParentID: z.string().nullish(),
				ParentName: z.string().nullish(),
				ReferenceCount: numeric.nullish(),
				AddressLine1: z.string().nullish(),
				AddressLine2: z.string().nullish(),
				AddressCitySuburb: z.string().nullish(),
				AddressStateProvince: z.string().nullish(),
				AddressZipPostCode: z.string().nullish(),
				AddressCountry: z.string().nullish(),
				PickZones: z.string().nullish(),
				IsShopfloor: z.boolean().nullish(),
				IsCoMan: z.boolean().nullish(),
				IsStaging: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const locationsCreateOutput = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
	IsDefault: z.boolean().nullish(),
	AllowReorder: z.boolean().nullish(),
	Bins: z.array(z.json()).nullish(),
	PickZones: z.json().nullish(),
	IsDeprecated: z.boolean().nullish(),
	IsShopfloor: z.boolean().nullish(),
	IsCoMan: z.boolean().nullish(),
	IsStaging: z.boolean().nullish(),
});
const locationsUpdateOutput = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
	IsDefault: z.boolean().nullish(),
	AllowReorder: z.boolean().nullish(),
	Bins: z.array(z.json()).nullish(),
	PickZones: z.json().nullish(),
	IsDeprecated: z.boolean().nullish(),
	IsShopfloor: z.boolean().nullish(),
	IsCoMan: z.boolean().nullish(),
	IsStaging: z.boolean().nullish(),
});
const locationsDeleteOutput = z.looseObject({ Success: z.boolean().nullish() });
const carriersListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	CarrierList: z
		.array(
			z.looseObject({
				CarrierID: z.string().nullish(),
				Description: z.string().nullish(),
			}),
		)
		.nullish(),
});
const carriersCreateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	CarrierList: z
		.array(
			z.looseObject({
				CarrierID: z.string().nullish(),
				Description: z.string().nullish(),
			}),
		)
		.nullish(),
});
const carriersUpdateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	CarrierList: z
		.array(
			z.looseObject({
				CarrierID: z.string().nullish(),
				Description: z.string().nullish(),
			}),
		)
		.nullish(),
});
const carriersDeleteOutput = z.looseObject({ Success: z.boolean().nullish() });
const paymentTermsListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	PaymentTermList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Duration: numeric.nullish(),
				Method: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				IsDefault: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const paymentTermsCreateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	PaymentTermList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Duration: numeric.nullish(),
				Method: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				IsDefault: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const paymentTermsUpdateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	PaymentTermList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Duration: numeric.nullish(),
				Method: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				IsDefault: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const paymentTermsDeleteOutput = z.looseObject({
	Success: z.boolean().nullish(),
});
const taxesListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	TaxRuleList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Account: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				TaxInclusive: z.boolean().nullish(),
				TaxPercent: numeric.nullish(),
				IsTaxForSale: z.boolean().nullish(),
				IsTaxForPurchase: z.boolean().nullish(),
				Components: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Name: z.string().nullish(),
							Percent: z.string().nullish(),
							AccountCode: z.string().nullish(),
							ComponentOrder: z.string().nullish(),
							Compound: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const taxesCreateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	TaxRuleList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Account: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				TaxInclusive: z.boolean().nullish(),
				TaxPercent: numeric.nullish(),
				IsTaxForSale: z.boolean().nullish(),
				IsTaxForPurchase: z.boolean().nullish(),
				Components: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Name: z.string().nullish(),
							Percent: z.string().nullish(),
							AccountCode: z.string().nullish(),
							Compound: z.string().nullish(),
							ComponentOrder: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const taxesUpdateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	TaxRuleList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Account: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				TaxInclusive: z.boolean().nullish(),
				TaxPercent: numeric.nullish(),
				IsTaxForSale: z.boolean().nullish(),
				IsTaxForPurchase: z.boolean().nullish(),
				Components: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Name: z.string().nullish(),
							Percent: z.string().nullish(),
							AccountCode: z.string().nullish(),
							Compound: z.string().nullish(),
							ComponentOrder: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const accountsListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	AccountsList: z
		.array(
			z.looseObject({
				Code: z.string().nullish(),
				Status: z.string().nullish(),
				Name: z.string().nullish(),
				Type: z.string().nullish(),
				Description: z.string().nullish(),
				Class: z.string().nullish(),
				SystemAccount: z.string().nullish(),
				SystemAccountCode: z.string().nullish(),
				BankAccountNumber: z.json().nullish(),
				BankAccountId: z.json().nullish(),
				ForPayments: z.boolean().nullish(),
				DisplayName: z.string().nullish(),
				OldCode: z.json().nullish(),
			}),
		)
		.nullish(),
});
const accountsCreateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	AccountsList: z
		.array(
			z.looseObject({
				Code: z.string().nullish(),
				Status: z.string().nullish(),
				Name: z.string().nullish(),
				Type: z.string().nullish(),
				Description: z.string().nullish(),
				Class: z.string().nullish(),
				SystemAccount: z.string().nullish(),
				SystemAccountCode: z.string().nullish(),
				BankAccountNumber: z.json().nullish(),
				BankAccountId: z.json().nullish(),
				ForPayments: z.boolean().nullish(),
				DisplayName: z.string().nullish(),
				OldCode: z.json().nullish(),
			}),
		)
		.nullish(),
});
const accountsUpdateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	AccountsList: z
		.array(
			z.looseObject({
				Code: z.string().nullish(),
				Status: z.string().nullish(),
				Name: z.string().nullish(),
				Type: z.string().nullish(),
				Description: z.string().nullish(),
				Class: z.string().nullish(),
				SystemAccount: z.string().nullish(),
				SystemAccountCode: z.string().nullish(),
				BankAccountNumber: z.json().nullish(),
				BankAccountId: z.json().nullish(),
				ForPayments: z.boolean().nullish(),
				DisplayName: z.string().nullish(),
				OldCode: z.json().nullish(),
			}),
		)
		.nullish(),
});
const accountsDeleteOutput = z.looseObject({ Success: z.boolean().nullish() });
const bankAccountsListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	BankAccountsList: z
		.array(
			z.looseObject({
				AccountID: z.string().nullish(),
				Bank: z.string().nullish(),
				AccountName: z.string().nullish(),
				AccountNumber: z.string().nullish(),
				AccountCode: z.string().nullish(),
				Currency: z.string().nullish(),
				StatementBalance: numeric.nullish(),
				BalanceInDear: numeric.nullish(),
				InitialBalance: numeric.nullish(),
			}),
		)
		.nullish(),
});
const fixedAssetTypesListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	FixedAssetTypeList: z
		.array(
			z.looseObject({
				FixedAssetTypeID: z.string().nullish(),
				Name: z.string().nullish(),
				DepreciationMethod: z.string().nullish(),
				AveragingMethod: z.string().nullish(),
				Rate: numeric.nullish(),
				EffectiveLife: numeric.nullish(),
				AssetAccountCode: z.string().nullish(),
				AccumulatedDepreciationAccountCode: z.string().nullish(),
				DepreciationExpenseAccountCode: z.string().nullish(),
				AssetAccountName: z.string().nullish(),
				AccumulatedDepreciationAccountName: z.string().nullish(),
				DepreciationExpenseAccountName: z.string().nullish(),
			}),
		)
		.nullish(),
});
const fixedAssetTypesCreateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	FixedAssetTypeList: z
		.array(
			z.looseObject({
				FixedAssetTypeID: z.string().nullish(),
				Name: z.string().nullish(),
				DepreciationMethod: z.string().nullish(),
				AveragingMethod: z.string().nullish(),
				Rate: numeric.nullish(),
				EffectiveLife: z.json().nullish(),
				AssetAccountCode: z.string().nullish(),
				AccumulatedDepreciationAccountCode: z.string().nullish(),
				DepreciationExpenseAccountCode: z.string().nullish(),
				AssetAccountName: z.string().nullish(),
				AccumulatedDepreciationAccountName: z.string().nullish(),
				DepreciationExpenseAccountName: z.string().nullish(),
			}),
		)
		.nullish(),
});
const fixedAssetTypesUpdateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	FixedAssetTypeList: z
		.array(
			z.looseObject({
				FixedAssetTypeID: z.string().nullish(),
				Name: z.string().nullish(),
				DepreciationMethod: z.string().nullish(),
				AveragingMethod: z.string().nullish(),
				Rate: numeric.nullish(),
				EffectiveLife: z.json().nullish(),
				AssetAccountCode: z.string().nullish(),
				AccumulatedDepreciationAccountCode: z.string().nullish(),
				DepreciationExpenseAccountCode: z.string().nullish(),
				AssetAccountName: z.string().nullish(),
				AccumulatedDepreciationAccountName: z.string().nullish(),
				DepreciationExpenseAccountName: z.string().nullish(),
			}),
		)
		.nullish(),
});
const templatesListOutput = z.looseObject({
	Page: numeric.nullish(),
	Templates: z
		.array(
			z.looseObject({
				TemplateID: z.string().nullish(),
				Type: z.string().nullish(),
				Name: z.string().nullish(),
				EmailSubject: z.string().nullish(),
				CustomEmail: z.json().nullish(),
			}),
		)
		.nullish(),
});
const transactionsListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Transactions: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				DebitAccountCode: z.string().nullish(),
				CreditAccountCode: z.string().nullish(),
				Amount: numeric.nullish(),
				EffectiveDate: z.string().nullish(),
				Reference: z.string().nullish(),
				Transaction: z.string().nullish(),
				Type: z.string().nullish(),
			}),
		)
		.nullish(),
});
const shipZonesListOutput = z.looseObject({
	ShipZones: z
		.array(
			z.looseObject({
				ZoneID: z.string().nullish(),
				Name: z.string().nullish(),
				IsRestZone: z.boolean().nullish(),
				PricesInclTax: z.boolean().nullish(),
				Negative: z.boolean().nullish(),
				DefaultShippingCost: numeric.nullish(),
				ShortDesc: z.string().nullish(),
				TaxRuleID: z.string().nullish(),
				TaxRuleName: z.json().nullish(),
				AppliesTo: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Country2: z.string().nullish(),
							StateID: z.json().nullish(),
							StateName: z.json().nullish(),
							PostCodeFrom: z.string().nullish(),
							PostCodeTo: z.string().nullish(),
							PostCodesList: z.string().nullish(),
							ShippingRate: numeric.nullish(),
						}),
					)
					.nullish(),
				Conditions: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
	Total: numeric.nullish(),
	Page: numeric.nullish(),
});
const shipZonesCreateOutput = z.looseObject({
	ShipZones: z
		.array(
			z.looseObject({
				ZoneID: z.string().nullish(),
				Name: z.string().nullish(),
				IsRestZone: z.boolean().nullish(),
				PricesInclTax: z.boolean().nullish(),
				Negative: z.boolean().nullish(),
				DefaultShippingCost: numeric.nullish(),
				ShortDesc: z.json().nullish(),
				TaxRuleID: z.string().nullish(),
				TaxRuleName: z.json().nullish(),
				AppliesTo: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Country2: z.string().nullish(),
							StateID: z.json().nullish(),
							StateName: z.json().nullish(),
							PostCodeFrom: z.string().nullish(),
							PostCodeTo: z.string().nullish(),
							PostCodesList: z.string().nullish(),
							ShippingRate: numeric.nullish(),
						}),
					)
					.nullish(),
				Conditions: z
					.array(
						z.looseObject({
							ZoneConditionID: z.string().nullish(),
							MinValue: numeric.nullish(),
							MaxValue: numeric.nullish(),
							ShippingCost: numeric.nullish(),
							ConditionType: z.string().nullish(),
							ConditionDescription: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const shipZonesUpdateOutput = z.looseObject({
	ShipZones: z
		.array(
			z.looseObject({
				ZoneID: z.string().nullish(),
				Name: z.string().nullish(),
				IsRestZone: z.boolean().nullish(),
				PricesInclTax: z.boolean().nullish(),
				Negative: z.boolean().nullish(),
				DefaultShippingCost: numeric.nullish(),
				ShortDesc: z.string().nullish(),
				TaxRuleID: z.string().nullish(),
				TaxRuleName: z.json().nullish(),
				AppliesTo: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Country2: z.string().nullish(),
							StateID: z.json().nullish(),
							StateName: z.json().nullish(),
							PostCodeFrom: z.string().nullish(),
							PostCodeTo: z.string().nullish(),
							PostCodesList: z.string().nullish(),
							ShippingRate: numeric.nullish(),
						}),
					)
					.nullish(),
				Conditions: z
					.array(
						z.looseObject({
							ZoneConditionID: z.string().nullish(),
							MinValue: numeric.nullish(),
							MaxValue: numeric.nullish(),
							ShippingCost: numeric.nullish(),
							ConditionType: z.string().nullish(),
							ConditionDescription: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const shipZonesDeleteOutput = z.looseObject({ Success: z.boolean().nullish() });
const shipZonesIsEnabledOutput = z.looseObject({
	IsEnabled: z.boolean().nullish(),
});
const shipZonesSetEnabledOutput = z.looseObject({
	IsEnabled: z.boolean().nullish(),
});
const salesListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	SaleList: z
		.array(
			z.looseObject({
				SaleID: z.string().nullish(),
				OrderNumber: z.string().nullish(),
				Status: z.string().nullish(),
				OrderDate: z.string().nullish(),
				InvoiceDate: z.string().nullish(),
				Customer: z.string().nullish(),
				CustomerID: z.string().nullish(),
				InvoiceNumber: z.string().nullish(),
				CustomerReference: z.string().nullish(),
				InvoiceAmount: numeric.nullish(),
				PaidAmount: numeric.nullish(),
				SaleInvoicesTotalAmount: numeric.nullish(),
				InvoiceDueDate: z.string().nullish(),
				ShipBy: z.string().nullish(),
				BaseCurrency: z.string().nullish(),
				CustomerCurrency: z.string().nullish(),
				CreditNoteNumber: z.json().nullish(),
				Updated: z.string().nullish(),
				QuoteStatus: z.string().nullish(),
				OrderStatus: z.string().nullish(),
				CombinedPickingStatus: z.string().nullish(),
				CombinedPaymentStatus: z.string().nullish(),
				CombinedTrackingNumbers: z.string().nullish(),
				CombinedPackingStatus: z.string().nullish(),
				CombinedShippingStatus: z.string().nullish(),
				CombinedInvoiceStatus: z.string().nullish(),
				CombinedPaymentTotal: numeric.nullish(),
				CreditNoteStatus: z.string().nullish(),
				FulFilmentStatus: z.string().nullish(),
				Type: z.string().nullish(),
				SourceChannel: z.string().nullish(),
				ExternalID: z.json().nullish(),
				OrderLocationID: z.string().nullish(),
				PurchaseOrderReference: z.string().nullish(),
				ChannelOrderType: z.string().nullish(),
			}),
		)
		.nullish(),
});
const salesGetOutput = z.looseObject({
	ID: z.string().nullish(),
	Customer: z.string().nullish(),
	CustomerID: z.string().nullish(),
	Contact: z.string().nullish(),
	Phone: z.string().nullish(),
	Email: z.string().nullish(),
	DefaultAccount: z.string().nullish(),
	SkipQuote: z.boolean().nullish(),
	BillingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
		})
		.nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			Company: z.string().nullish(),
			Contact: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	ShippingNotes: z.string().nullish(),
	BaseCurrency: z.string().nullish(),
	CustomerCurrency: z.string().nullish(),
	TaxRule: z.string().nullish(),
	TaxCalculation: z.string().nullish(),
	Terms: z.string().nullish(),
	PriceTier: z.string().nullish(),
	ShipBy: z.string().nullish(),
	Location: z.string().nullish(),
	SaleOrderDate: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Note: z.string().nullish(),
	CustomerReference: z.string().nullish(),
	COGSAmount: numeric.nullish(),
	Status: z.string().nullish(),
	CombinedPickingStatus: z.string().nullish(),
	CombinedPackingStatus: z.string().nullish(),
	CombinedShippingStatus: z.string().nullish(),
	FulFilmentStatus: z.string().nullish(),
	CombinedInvoiceStatus: z.string().nullish(),
	CombinedPaymentStatus: z.string().nullish(),
	CombinedTrackingNumbers: z.string().nullish(),
	Carrier: z.string().nullish(),
	CurrencyRate: numeric.nullish(),
	SalesRepresentative: z.string().nullish(),
	ServiceOnly: z.boolean().nullish(),
	Type: z.string().nullish(),
	SourceChannel: z.string().nullish(),
	Quote: z
		.looseObject({
			Memo: z.string().nullish(),
			Status: z.string().nullish(),
			Prepayments: z.array(z.json()).nullish(),
			Lines: z
				.array(
					z.looseObject({
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						Name: z.string().nullish(),
						Quantity: numeric.nullish(),
						Price: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						AverageCost: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
						Total: numeric.nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.json().nullish(),
						ProductCustomField2: z.json().nullish(),
						ProductCustomField3: z.json().nullish(),
						ProductCustomField4: z.json().nullish(),
						ProductCustomField5: z.json().nullish(),
						ProductCustomField6: z.json().nullish(),
						ProductCustomField7: z.json().nullish(),
						ProductCustomField8: z.json().nullish(),
						ProductCustomField9: z.json().nullish(),
						ProductCustomField10: z.json().nullish(),
					}),
				)
				.nullish(),
			AdditionalCharges: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Price: numeric.nullish(),
						Quantity: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						Total: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
					}),
				)
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	Order: z
		.looseObject({
			SaleOrderNumber: z.string().nullish(),
			Memo: z.string().nullish(),
			Status: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						Name: z.string().nullish(),
						Quantity: numeric.nullish(),
						Price: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						AverageCost: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
						DropShip: z.boolean().nullish(),
						Backorder: z.boolean().nullish(),
						BackorderQuantity: numeric.nullish(),
						Total: numeric.nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.json().nullish(),
						ProductCustomField2: z.json().nullish(),
						ProductCustomField3: z.json().nullish(),
						ProductCustomField4: z.json().nullish(),
						ProductCustomField5: z.json().nullish(),
						ProductCustomField6: z.json().nullish(),
						ProductCustomField7: z.json().nullish(),
						ProductCustomField8: z.json().nullish(),
						ProductCustomField9: z.json().nullish(),
						ProductCustomField10: z.json().nullish(),
					}),
				)
				.nullish(),
			AdditionalCharges: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Price: numeric.nullish(),
						Quantity: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						Total: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
					}),
				)
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	Fulfilments: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				FulfillmentNumber: numeric.nullish(),
				LinkedInvoiceNumber: z.string().nullish(),
				FulFilmentStatus: z.string().nullish(),
				Pick: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
									ProductLength: numeric.nullish(),
									ProductWidth: numeric.nullish(),
									ProductHeight: numeric.nullish(),
									ProductWeight: numeric.nullish(),
									WeightUnits: z.string().nullish(),
									DimensionsUnits: z.string().nullish(),
									ProductCustomField1: z.json().nullish(),
									ProductCustomField2: z.json().nullish(),
									ProductCustomField3: z.json().nullish(),
									ProductCustomField4: z.json().nullish(),
									ProductCustomField5: z.json().nullish(),
									ProductCustomField6: z.json().nullish(),
									ProductCustomField7: z.json().nullish(),
									ProductCustomField8: z.json().nullish(),
									ProductCustomField9: z.json().nullish(),
									ProductCustomField10: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Pack: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Box: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
									ProductLength: numeric.nullish(),
									ProductWidth: numeric.nullish(),
									ProductHeight: numeric.nullish(),
									ProductWeight: numeric.nullish(),
									WeightUnits: z.string().nullish(),
									DimensionsUnits: z.string().nullish(),
									ProductCustomField1: z.json().nullish(),
									ProductCustomField2: z.json().nullish(),
									ProductCustomField3: z.json().nullish(),
									ProductCustomField4: z.json().nullish(),
									ProductCustomField5: z.json().nullish(),
									ProductCustomField6: z.json().nullish(),
									ProductCustomField7: z.json().nullish(),
									ProductCustomField8: z.json().nullish(),
									ProductCustomField9: z.json().nullish(),
									ProductCustomField10: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Ship: z
					.looseObject({
						Status: z.string().nullish(),
						RequireBy: z.json().nullish(),
						ShippingAddress: z
							.looseObject({
								DisplayAddressLine1: z.string().nullish(),
								DisplayAddressLine2: z.string().nullish(),
								Line1: z.string().nullish(),
								Line2: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								Postcode: z.string().nullish(),
								Country: z.string().nullish(),
								Company: z.string().nullish(),
								Contact: z.string().nullish(),
								ShipToOther: z.boolean().nullish(),
							})
							.nullish(),
						ShippingNotes: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ID: z.string().nullish(),
									ShipmentDate: z.string().nullish(),
									Carrier: z.string().nullish(),
									Boxes: z.string().nullish(),
									TrackingNumber: z.string().nullish(),
									TrackingURL: z.string().nullish(),
									IsShipped: z.boolean().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	Invoices: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				BillingAddressLine1: z.string().nullish(),
				BillingAddressLine2: z.string().nullish(),
				LinkedFulfillmentNumber: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							ProductLength: numeric.nullish(),
							ProductWidth: numeric.nullish(),
							ProductHeight: numeric.nullish(),
							ProductWeight: numeric.nullish(),
							WeightUnits: z.string().nullish(),
							DimensionsUnits: z.string().nullish(),
							ProductCustomField1: z.json().nullish(),
							ProductCustomField2: z.json().nullish(),
							ProductCustomField3: z.json().nullish(),
							ProductCustomField4: z.json().nullish(),
							ProductCustomField5: z.json().nullish(),
							ProductCustomField6: z.json().nullish(),
							ProductCustomField7: z.json().nullish(),
							ProductCustomField8: z.json().nullish(),
							ProductCustomField9: z.json().nullish(),
							ProductCustomField10: z.json().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				Payments: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				Paid: numeric.nullish(),
			}),
		)
		.nullish(),
	CreditNotes: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				CreditNoteDate: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteConversionRate: numeric.nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							ProductLength: numeric.nullish(),
							ProductWidth: numeric.nullish(),
							ProductHeight: numeric.nullish(),
							ProductWeight: numeric.nullish(),
							WeightUnits: z.string().nullish(),
							DimensionsUnits: z.string().nullish(),
							ProductCustomField1: z.json().nullish(),
							ProductCustomField2: z.json().nullish(),
							ProductCustomField3: z.json().nullish(),
							ProductCustomField4: z.json().nullish(),
							ProductCustomField5: z.json().nullish(),
							ProductCustomField6: z.json().nullish(),
							ProductCustomField7: z.json().nullish(),
							ProductCustomField8: z.json().nullish(),
							ProductCustomField9: z.json().nullish(),
							ProductCustomField10: z.json().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				Refunds: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							DatePaid: z.string().nullish(),
							Account: z.string().nullish(),
							CurrencyRate: numeric.nullish(),
							DateCreated: z.string().nullish(),
						}),
					)
					.nullish(),
				Restock: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Location: z.string().nullish(),
							LocationID: z.string().nullish(),
							Quantity: numeric.nullish(),
							BatchSN: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	ManualJournals: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	ExternalID: z.json().nullish(),
	AdditionalAttributes: z
		.looseObject({
			AdditionalAttribute1: z.string().nullish(),
			AdditionalAttribute2: z.string().nullish(),
			AdditionalAttribute3: z.string().nullish(),
			AdditionalAttribute4: z.string().nullish(),
			AdditionalAttribute5: z.string().nullish(),
			AdditionalAttribute6: z.string().nullish(),
			AdditionalAttribute7: z.string().nullish(),
			AdditionalAttribute8: z.string().nullish(),
			AdditionalAttribute9: z.string().nullish(),
			AdditionalAttribute10: z.string().nullish(),
		})
		.nullish(),
	Attachments: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				ContentType: z.string().nullish(),
				FileName: z.string().nullish(),
				DownloadUrl: z.string().nullish(),
			}),
		)
		.nullish(),
	InventoryMovements: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				ProductID: z.string().nullish(),
				Date: z.string().nullish(),
				COGS: numeric.nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.json().nullish(),
				ProductCustomField2: z.json().nullish(),
				ProductCustomField3: z.json().nullish(),
				ProductCustomField4: z.json().nullish(),
				ProductCustomField5: z.json().nullish(),
				ProductCustomField6: z.json().nullish(),
				ProductCustomField7: z.json().nullish(),
				ProductCustomField8: z.json().nullish(),
				ProductCustomField9: z.json().nullish(),
				ProductCustomField10: z.json().nullish(),
			}),
		)
		.nullish(),
	Transactions: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				TransactionID: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
				Description: z.string().nullish(),
				Amount: numeric.nullish(),
				EffectiveDate: z.string().nullish(),
			}),
		)
		.nullish(),
});
const salesCreateOutput = z.looseObject({
	ID: z.string().nullish(),
	Customer: z.string().nullish(),
	CustomerID: z.string().nullish(),
	Contact: z.string().nullish(),
	Phone: z.string().nullish(),
	Email: z.string().nullish(),
	DefaultAccount: z.string().nullish(),
	SkipQuote: z.boolean().nullish(),
	BillingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
		})
		.nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			Company: z.string().nullish(),
			Contact: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	ShippingNotes: z.string().nullish(),
	BaseCurrency: z.string().nullish(),
	CustomerCurrency: z.string().nullish(),
	TaxRule: z.string().nullish(),
	TaxCalculation: z.string().nullish(),
	Terms: z.string().nullish(),
	PriceTier: z.string().nullish(),
	ShipBy: z.string().nullish(),
	Location: z.string().nullish(),
	SaleOrderDate: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Note: z.string().nullish(),
	CustomerReference: z.string().nullish(),
	COGSAmount: numeric.nullish(),
	Status: z.string().nullish(),
	CombinedPickingStatus: z.string().nullish(),
	CombinedPackingStatus: z.string().nullish(),
	CombinedShippingStatus: z.string().nullish(),
	FulFilmentStatus: z.string().nullish(),
	CombinedInvoiceStatus: z.string().nullish(),
	CombinedPaymentStatus: z.string().nullish(),
	CombinedTrackingNumbers: z.string().nullish(),
	Carrier: z.string().nullish(),
	CurrencyRate: numeric.nullish(),
	SalesRepresentative: z.string().nullish(),
	ServiceOnly: z.boolean().nullish(),
	Type: z.string().nullish(),
	SourceChannel: z.string().nullish(),
	Quote: z
		.looseObject({
			Memo: z.string().nullish(),
			Status: z.string().nullish(),
			Prepayments: z.array(z.json()).nullish(),
			Lines: z
				.array(
					z.looseObject({
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						Name: z.string().nullish(),
						Quantity: numeric.nullish(),
						Price: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						AverageCost: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
						Total: numeric.nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.json().nullish(),
						ProductCustomField2: z.json().nullish(),
						ProductCustomField3: z.json().nullish(),
						ProductCustomField4: z.json().nullish(),
						ProductCustomField5: z.json().nullish(),
						ProductCustomField6: z.json().nullish(),
						ProductCustomField7: z.json().nullish(),
						ProductCustomField8: z.json().nullish(),
						ProductCustomField9: z.json().nullish(),
						ProductCustomField10: z.json().nullish(),
					}),
				)
				.nullish(),
			AdditionalCharges: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Price: numeric.nullish(),
						Quantity: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						Total: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
					}),
				)
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	Order: z
		.looseObject({
			SaleOrderNumber: z.string().nullish(),
			Memo: z.string().nullish(),
			Status: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						Name: z.string().nullish(),
						Quantity: numeric.nullish(),
						Price: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						AverageCost: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
						DropShip: z.boolean().nullish(),
						Backorder: z.boolean().nullish(),
						BackorderQuantity: numeric.nullish(),
						Total: numeric.nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.json().nullish(),
						ProductCustomField2: z.json().nullish(),
						ProductCustomField3: z.json().nullish(),
						ProductCustomField4: z.json().nullish(),
						ProductCustomField5: z.json().nullish(),
						ProductCustomField6: z.json().nullish(),
						ProductCustomField7: z.json().nullish(),
						ProductCustomField8: z.json().nullish(),
						ProductCustomField9: z.json().nullish(),
						ProductCustomField10: z.json().nullish(),
					}),
				)
				.nullish(),
			AdditionalCharges: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Price: numeric.nullish(),
						Quantity: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						Total: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
					}),
				)
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	Fulfilments: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				FulfillmentNumber: numeric.nullish(),
				LinkedInvoiceNumber: z.string().nullish(),
				FulFilmentStatus: z.string().nullish(),
				Pick: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
									ProductLength: numeric.nullish(),
									ProductWidth: numeric.nullish(),
									ProductHeight: numeric.nullish(),
									ProductWeight: numeric.nullish(),
									WeightUnits: z.string().nullish(),
									DimensionsUnits: z.string().nullish(),
									ProductCustomField1: z.json().nullish(),
									ProductCustomField2: z.json().nullish(),
									ProductCustomField3: z.json().nullish(),
									ProductCustomField4: z.json().nullish(),
									ProductCustomField5: z.json().nullish(),
									ProductCustomField6: z.json().nullish(),
									ProductCustomField7: z.json().nullish(),
									ProductCustomField8: z.json().nullish(),
									ProductCustomField9: z.json().nullish(),
									ProductCustomField10: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Pack: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Box: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
									ProductLength: numeric.nullish(),
									ProductWidth: numeric.nullish(),
									ProductHeight: numeric.nullish(),
									ProductWeight: numeric.nullish(),
									WeightUnits: z.string().nullish(),
									DimensionsUnits: z.string().nullish(),
									ProductCustomField1: z.json().nullish(),
									ProductCustomField2: z.json().nullish(),
									ProductCustomField3: z.json().nullish(),
									ProductCustomField4: z.json().nullish(),
									ProductCustomField5: z.json().nullish(),
									ProductCustomField6: z.json().nullish(),
									ProductCustomField7: z.json().nullish(),
									ProductCustomField8: z.json().nullish(),
									ProductCustomField9: z.json().nullish(),
									ProductCustomField10: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Ship: z
					.looseObject({
						Status: z.string().nullish(),
						RequireBy: z.json().nullish(),
						ShippingAddress: z
							.looseObject({
								DisplayAddressLine1: z.string().nullish(),
								DisplayAddressLine2: z.string().nullish(),
								Line1: z.string().nullish(),
								Line2: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								Postcode: z.string().nullish(),
								Country: z.string().nullish(),
								Company: z.string().nullish(),
								Contact: z.string().nullish(),
								ShipToOther: z.boolean().nullish(),
							})
							.nullish(),
						ShippingNotes: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ID: z.string().nullish(),
									ShipmentDate: z.string().nullish(),
									Carrier: z.string().nullish(),
									Boxes: z.string().nullish(),
									TrackingNumber: z.string().nullish(),
									TrackingURL: z.string().nullish(),
									IsShipped: z.boolean().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	Invoices: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				BillingAddressLine1: z.string().nullish(),
				BillingAddressLine2: z.string().nullish(),
				LinkedFulfillmentNumber: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							ProductLength: numeric.nullish(),
							ProductWidth: numeric.nullish(),
							ProductHeight: numeric.nullish(),
							ProductWeight: numeric.nullish(),
							WeightUnits: z.string().nullish(),
							DimensionsUnits: z.string().nullish(),
							ProductCustomField1: z.json().nullish(),
							ProductCustomField2: z.json().nullish(),
							ProductCustomField3: z.json().nullish(),
							ProductCustomField4: z.json().nullish(),
							ProductCustomField5: z.json().nullish(),
							ProductCustomField6: z.json().nullish(),
							ProductCustomField7: z.json().nullish(),
							ProductCustomField8: z.json().nullish(),
							ProductCustomField9: z.json().nullish(),
							ProductCustomField10: z.json().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				Payments: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				Paid: numeric.nullish(),
			}),
		)
		.nullish(),
	CreditNotes: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				CreditNoteDate: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteConversionRate: numeric.nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							ProductLength: numeric.nullish(),
							ProductWidth: numeric.nullish(),
							ProductHeight: numeric.nullish(),
							ProductWeight: numeric.nullish(),
							WeightUnits: z.string().nullish(),
							DimensionsUnits: z.string().nullish(),
							ProductCustomField1: z.json().nullish(),
							ProductCustomField2: z.json().nullish(),
							ProductCustomField3: z.json().nullish(),
							ProductCustomField4: z.json().nullish(),
							ProductCustomField5: z.json().nullish(),
							ProductCustomField6: z.json().nullish(),
							ProductCustomField7: z.json().nullish(),
							ProductCustomField8: z.json().nullish(),
							ProductCustomField9: z.json().nullish(),
							ProductCustomField10: z.json().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				Refunds: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							DatePaid: z.string().nullish(),
							Account: z.string().nullish(),
							CurrencyRate: numeric.nullish(),
							DateCreated: z.string().nullish(),
						}),
					)
					.nullish(),
				Restock: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Location: z.string().nullish(),
							LocationID: z.string().nullish(),
							Quantity: numeric.nullish(),
							BatchSN: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	ManualJournals: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	ExternalID: z.json().nullish(),
	AdditionalAttributes: z
		.looseObject({
			AdditionalAttribute1: z.string().nullish(),
			AdditionalAttribute2: z.string().nullish(),
			AdditionalAttribute3: z.string().nullish(),
			AdditionalAttribute4: z.string().nullish(),
			AdditionalAttribute5: z.string().nullish(),
			AdditionalAttribute6: z.string().nullish(),
			AdditionalAttribute7: z.string().nullish(),
			AdditionalAttribute8: z.string().nullish(),
			AdditionalAttribute9: z.string().nullish(),
			AdditionalAttribute10: z.string().nullish(),
		})
		.nullish(),
	Attachments: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				ContentType: z.string().nullish(),
				FileName: z.string().nullish(),
				DownloadUrl: z.string().nullish(),
			}),
		)
		.nullish(),
	InventoryMovements: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				ProductID: z.string().nullish(),
				Date: z.string().nullish(),
				COGS: numeric.nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.json().nullish(),
				ProductCustomField2: z.json().nullish(),
				ProductCustomField3: z.json().nullish(),
				ProductCustomField4: z.json().nullish(),
				ProductCustomField5: z.json().nullish(),
				ProductCustomField6: z.json().nullish(),
				ProductCustomField7: z.json().nullish(),
				ProductCustomField8: z.json().nullish(),
				ProductCustomField9: z.json().nullish(),
				ProductCustomField10: z.json().nullish(),
			}),
		)
		.nullish(),
});
const salesUpdateOutput = z.looseObject({
	ID: z.string().nullish(),
	Customer: z.string().nullish(),
	CustomerID: z.string().nullish(),
	Contact: z.string().nullish(),
	Phone: z.string().nullish(),
	Email: z.string().nullish(),
	DefaultAccount: z.string().nullish(),
	SkipQuote: z.boolean().nullish(),
	BillingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.json().nullish(),
		})
		.nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			Company: z.string().nullish(),
			Contact: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	ShippingNotes: z.string().nullish(),
	BaseCurrency: z.string().nullish(),
	CustomerCurrency: z.string().nullish(),
	TaxRule: z.string().nullish(),
	TaxCalculation: z.string().nullish(),
	Terms: z.string().nullish(),
	PriceTier: z.string().nullish(),
	ShipBy: z.string().nullish(),
	Location: z.string().nullish(),
	SaleOrderDate: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Note: z.string().nullish(),
	CustomerReference: z.string().nullish(),
	COGSAmount: numeric.nullish(),
	Status: z.string().nullish(),
	CombinedPickingStatus: z.string().nullish(),
	CombinedPackingStatus: z.string().nullish(),
	CombinedShippingStatus: z.string().nullish(),
	FulFilmentStatus: z.string().nullish(),
	CombinedInvoiceStatus: z.string().nullish(),
	CombinedPaymentStatus: z.string().nullish(),
	CombinedTrackingNumbers: z.string().nullish(),
	Carrier: z.string().nullish(),
	CurrencyRate: numeric.nullish(),
	SalesRepresentative: z.string().nullish(),
	ServiceOnly: z.boolean().nullish(),
	Type: z.string().nullish(),
	SourceChannel: z.string().nullish(),
	Quote: z
		.looseObject({
			Memo: z.string().nullish(),
			Status: z.string().nullish(),
			Prepayments: z.array(z.json()).nullish(),
			Lines: z
				.array(
					z.looseObject({
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						Name: z.string().nullish(),
						Quantity: numeric.nullish(),
						Price: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						AverageCost: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
						Total: numeric.nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.json().nullish(),
						ProductCustomField2: z.json().nullish(),
						ProductCustomField3: z.json().nullish(),
						ProductCustomField4: z.json().nullish(),
						ProductCustomField5: z.json().nullish(),
						ProductCustomField6: z.json().nullish(),
						ProductCustomField7: z.json().nullish(),
						ProductCustomField8: z.json().nullish(),
						ProductCustomField9: z.json().nullish(),
						ProductCustomField10: z.json().nullish(),
					}),
				)
				.nullish(),
			AdditionalCharges: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Price: numeric.nullish(),
						Quantity: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						Total: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
					}),
				)
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	Order: z
		.looseObject({
			SaleOrderNumber: z.string().nullish(),
			Memo: z.string().nullish(),
			Status: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						Name: z.string().nullish(),
						Quantity: numeric.nullish(),
						Price: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						AverageCost: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
						DropShip: z.boolean().nullish(),
						Backorder: z.boolean().nullish(),
						BackorderQuantity: numeric.nullish(),
						Total: numeric.nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.json().nullish(),
						ProductCustomField2: z.json().nullish(),
						ProductCustomField3: z.json().nullish(),
						ProductCustomField4: z.json().nullish(),
						ProductCustomField5: z.json().nullish(),
						ProductCustomField6: z.json().nullish(),
						ProductCustomField7: z.json().nullish(),
						ProductCustomField8: z.json().nullish(),
						ProductCustomField9: z.json().nullish(),
						ProductCustomField10: z.json().nullish(),
					}),
				)
				.nullish(),
			AdditionalCharges: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Price: numeric.nullish(),
						Quantity: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						Total: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
					}),
				)
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	Fulfilments: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				FulfillmentNumber: numeric.nullish(),
				LinkedInvoiceNumber: z.string().nullish(),
				FulFilmentStatus: z.string().nullish(),
				Pick: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
									ProductLength: numeric.nullish(),
									ProductWidth: numeric.nullish(),
									ProductHeight: numeric.nullish(),
									ProductWeight: numeric.nullish(),
									WeightUnits: z.string().nullish(),
									DimensionsUnits: z.string().nullish(),
									ProductCustomField1: z.json().nullish(),
									ProductCustomField2: z.json().nullish(),
									ProductCustomField3: z.json().nullish(),
									ProductCustomField4: z.json().nullish(),
									ProductCustomField5: z.json().nullish(),
									ProductCustomField6: z.json().nullish(),
									ProductCustomField7: z.json().nullish(),
									ProductCustomField8: z.json().nullish(),
									ProductCustomField9: z.json().nullish(),
									ProductCustomField10: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Pack: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Box: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
									ProductLength: numeric.nullish(),
									ProductWidth: numeric.nullish(),
									ProductHeight: numeric.nullish(),
									ProductWeight: numeric.nullish(),
									WeightUnits: z.string().nullish(),
									DimensionsUnits: z.string().nullish(),
									ProductCustomField1: z.json().nullish(),
									ProductCustomField2: z.json().nullish(),
									ProductCustomField3: z.json().nullish(),
									ProductCustomField4: z.json().nullish(),
									ProductCustomField5: z.json().nullish(),
									ProductCustomField6: z.json().nullish(),
									ProductCustomField7: z.json().nullish(),
									ProductCustomField8: z.json().nullish(),
									ProductCustomField9: z.json().nullish(),
									ProductCustomField10: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Ship: z
					.looseObject({
						Status: z.string().nullish(),
						RequireBy: z.json().nullish(),
						ShippingAddress: z
							.looseObject({
								DisplayAddressLine1: z.string().nullish(),
								DisplayAddressLine2: z.string().nullish(),
								Line1: z.string().nullish(),
								Line2: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								Postcode: z.string().nullish(),
								Country: z.string().nullish(),
								Company: z.string().nullish(),
								Contact: z.string().nullish(),
								ShipToOther: z.boolean().nullish(),
							})
							.nullish(),
						ShippingNotes: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ID: z.string().nullish(),
									ShipmentDate: z.string().nullish(),
									Carrier: z.string().nullish(),
									Boxes: z.string().nullish(),
									TrackingNumber: z.string().nullish(),
									TrackingURL: z.string().nullish(),
									IsShipped: z.boolean().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	Invoices: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				BillingAddressLine1: z.string().nullish(),
				BillingAddressLine2: z.string().nullish(),
				LinkedFulfillmentNumber: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							ProductLength: numeric.nullish(),
							ProductWidth: numeric.nullish(),
							ProductHeight: numeric.nullish(),
							ProductWeight: numeric.nullish(),
							WeightUnits: z.string().nullish(),
							DimensionsUnits: z.string().nullish(),
							ProductCustomField1: z.json().nullish(),
							ProductCustomField2: z.json().nullish(),
							ProductCustomField3: z.json().nullish(),
							ProductCustomField4: z.json().nullish(),
							ProductCustomField5: z.json().nullish(),
							ProductCustomField6: z.json().nullish(),
							ProductCustomField7: z.json().nullish(),
							ProductCustomField8: z.json().nullish(),
							ProductCustomField9: z.json().nullish(),
							ProductCustomField10: z.json().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				Payments: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				Paid: numeric.nullish(),
			}),
		)
		.nullish(),
	CreditNotes: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				CreditNoteDate: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteConversionRate: numeric.nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							ProductLength: numeric.nullish(),
							ProductWidth: numeric.nullish(),
							ProductHeight: numeric.nullish(),
							ProductWeight: numeric.nullish(),
							WeightUnits: z.string().nullish(),
							DimensionsUnits: z.string().nullish(),
							ProductCustomField1: z.json().nullish(),
							ProductCustomField2: z.json().nullish(),
							ProductCustomField3: z.json().nullish(),
							ProductCustomField4: z.json().nullish(),
							ProductCustomField5: z.json().nullish(),
							ProductCustomField6: z.json().nullish(),
							ProductCustomField7: z.json().nullish(),
							ProductCustomField8: z.json().nullish(),
							ProductCustomField9: z.json().nullish(),
							ProductCustomField10: z.json().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				Refunds: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							DatePaid: z.string().nullish(),
							Account: z.string().nullish(),
							CurrencyRate: numeric.nullish(),
							DateCreated: z.string().nullish(),
						}),
					)
					.nullish(),
				Restock: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Location: z.string().nullish(),
							LocationID: z.string().nullish(),
							Quantity: numeric.nullish(),
							BatchSN: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	ManualJournals: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	ExternalID: z.json().nullish(),
	AdditionalAttributes: z
		.looseObject({
			AdditionalAttribute1: z.string().nullish(),
			AdditionalAttribute2: z.string().nullish(),
			AdditionalAttribute3: z.string().nullish(),
			AdditionalAttribute4: z.string().nullish(),
			AdditionalAttribute5: z.string().nullish(),
			AdditionalAttribute6: z.string().nullish(),
			AdditionalAttribute7: z.string().nullish(),
			AdditionalAttribute8: z.string().nullish(),
			AdditionalAttribute9: z.string().nullish(),
			AdditionalAttribute10: z.string().nullish(),
		})
		.nullish(),
	Attachments: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				ContentType: z.string().nullish(),
				FileName: z.string().nullish(),
				DownloadUrl: z.string().nullish(),
			}),
		)
		.nullish(),
	InventoryMovements: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				ProductID: z.string().nullish(),
				Date: z.string().nullish(),
				COGS: numeric.nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.json().nullish(),
				ProductCustomField2: z.json().nullish(),
				ProductCustomField3: z.json().nullish(),
				ProductCustomField4: z.json().nullish(),
				ProductCustomField5: z.json().nullish(),
				ProductCustomField6: z.json().nullish(),
				ProductCustomField7: z.json().nullish(),
				ProductCustomField8: z.json().nullish(),
				ProductCustomField9: z.json().nullish(),
				ProductCustomField10: z.json().nullish(),
			}),
		)
		.nullish(),
});
const salesVoidOutput = z.looseObject({
	ID: z.string().nullish(),
	Customer: z.string().nullish(),
	CustomerID: z.string().nullish(),
	Contact: z.string().nullish(),
	Phone: z.string().nullish(),
	Email: z.string().nullish(),
	DefaultAccount: z.string().nullish(),
	SkipQuote: z.boolean().nullish(),
	BillingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
		})
		.nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			Company: z.string().nullish(),
			Contact: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	ShippingNotes: z.string().nullish(),
	BaseCurrency: z.string().nullish(),
	CustomerCurrency: z.string().nullish(),
	TaxRule: z.string().nullish(),
	TaxCalculation: z.string().nullish(),
	Terms: z.string().nullish(),
	PriceTier: z.string().nullish(),
	ShipBy: z.string().nullish(),
	Location: z.string().nullish(),
	SaleOrderDate: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Note: z.string().nullish(),
	CustomerReference: z.string().nullish(),
	COGSAmount: numeric.nullish(),
	Status: z.string().nullish(),
	CurrencyRate: numeric.nullish(),
	SalesRepresentative: z.string().nullish(),
	ServiceOnly: z.boolean().nullish(),
	Type: z.string().nullish(),
	SourceChannel: z.string().nullish(),
	Quote: z
		.looseObject({
			Memo: z.string().nullish(),
			Status: z.string().nullish(),
			Prepayments: z.array(z.json()).nullish(),
			Lines: z
				.array(
					z.looseObject({
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						Name: z.string().nullish(),
						Quantity: numeric.nullish(),
						Price: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						AverageCost: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
						Total: numeric.nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.json().nullish(),
						ProductCustomField2: z.json().nullish(),
						ProductCustomField3: z.json().nullish(),
						ProductCustomField4: z.json().nullish(),
						ProductCustomField5: z.json().nullish(),
						ProductCustomField6: z.json().nullish(),
						ProductCustomField7: z.json().nullish(),
						ProductCustomField8: z.json().nullish(),
						ProductCustomField9: z.json().nullish(),
						ProductCustomField10: z.json().nullish(),
					}),
				)
				.nullish(),
			AdditionalCharges: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Price: numeric.nullish(),
						Quantity: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						Total: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
					}),
				)
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	Order: z
		.looseObject({
			SaleOrderNumber: z.string().nullish(),
			Memo: z.string().nullish(),
			Status: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						Name: z.string().nullish(),
						Quantity: numeric.nullish(),
						Price: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						AverageCost: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
						DropShip: z.boolean().nullish(),
						Backorder: z.boolean().nullish(),
						BackorderQuantity: numeric.nullish(),
						Total: numeric.nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.json().nullish(),
						ProductCustomField2: z.json().nullish(),
						ProductCustomField3: z.json().nullish(),
						ProductCustomField4: z.json().nullish(),
						ProductCustomField5: z.json().nullish(),
						ProductCustomField6: z.json().nullish(),
						ProductCustomField7: z.json().nullish(),
						ProductCustomField8: z.json().nullish(),
						ProductCustomField9: z.json().nullish(),
						ProductCustomField10: z.json().nullish(),
					}),
				)
				.nullish(),
			AdditionalCharges: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Price: numeric.nullish(),
						Quantity: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						Total: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
					}),
				)
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	Fulfilments: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				FulfillmentNumber: numeric.nullish(),
				LinkedInvoiceNumber: z.string().nullish(),
				FulFilmentStatus: z.string().nullish(),
				Pick: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
									ProductLength: numeric.nullish(),
									ProductWidth: numeric.nullish(),
									ProductHeight: numeric.nullish(),
									ProductWeight: numeric.nullish(),
									WeightUnits: z.string().nullish(),
									DimensionsUnits: z.string().nullish(),
									ProductCustomField1: z.json().nullish(),
									ProductCustomField2: z.json().nullish(),
									ProductCustomField3: z.json().nullish(),
									ProductCustomField4: z.json().nullish(),
									ProductCustomField5: z.json().nullish(),
									ProductCustomField6: z.json().nullish(),
									ProductCustomField7: z.json().nullish(),
									ProductCustomField8: z.json().nullish(),
									ProductCustomField9: z.json().nullish(),
									ProductCustomField10: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Pack: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Box: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
									ProductLength: numeric.nullish(),
									ProductWidth: numeric.nullish(),
									ProductHeight: numeric.nullish(),
									ProductWeight: numeric.nullish(),
									WeightUnits: z.string().nullish(),
									DimensionsUnits: z.string().nullish(),
									ProductCustomField1: z.json().nullish(),
									ProductCustomField2: z.json().nullish(),
									ProductCustomField3: z.json().nullish(),
									ProductCustomField4: z.json().nullish(),
									ProductCustomField5: z.json().nullish(),
									ProductCustomField6: z.json().nullish(),
									ProductCustomField7: z.json().nullish(),
									ProductCustomField8: z.json().nullish(),
									ProductCustomField9: z.json().nullish(),
									ProductCustomField10: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Ship: z
					.looseObject({
						Status: z.string().nullish(),
						RequireBy: z.json().nullish(),
						ShippingAddress: z
							.looseObject({
								DisplayAddressLine1: z.string().nullish(),
								DisplayAddressLine2: z.string().nullish(),
								Line1: z.string().nullish(),
								Line2: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								Postcode: z.string().nullish(),
								Country: z.string().nullish(),
								Company: z.string().nullish(),
								Contact: z.string().nullish(),
								ShipToOther: z.boolean().nullish(),
							})
							.nullish(),
						ShippingNotes: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ID: z.string().nullish(),
									ShipmentDate: z.string().nullish(),
									Carrier: z.string().nullish(),
									Boxes: z.string().nullish(),
									TrackingNumber: z.string().nullish(),
									TrackingURL: z.string().nullish(),
									IsShipped: z.boolean().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	Invoices: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				BillingAddressLine1: z.string().nullish(),
				BillingAddressLine2: z.string().nullish(),
				LinkedFulfillmentNumber: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							ProductLength: numeric.nullish(),
							ProductWidth: numeric.nullish(),
							ProductHeight: numeric.nullish(),
							ProductWeight: numeric.nullish(),
							WeightUnits: z.string().nullish(),
							DimensionsUnits: z.string().nullish(),
							ProductCustomField1: z.json().nullish(),
							ProductCustomField2: z.json().nullish(),
							ProductCustomField3: z.json().nullish(),
							ProductCustomField4: z.json().nullish(),
							ProductCustomField5: z.json().nullish(),
							ProductCustomField6: z.json().nullish(),
							ProductCustomField7: z.json().nullish(),
							ProductCustomField8: z.json().nullish(),
							ProductCustomField9: z.json().nullish(),
							ProductCustomField10: z.json().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				Payments: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				Paid: numeric.nullish(),
			}),
		)
		.nullish(),
	CreditNotes: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				CreditNoteDate: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteConversionRate: numeric.nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							ProductLength: numeric.nullish(),
							ProductWidth: numeric.nullish(),
							ProductHeight: numeric.nullish(),
							ProductWeight: numeric.nullish(),
							WeightUnits: z.string().nullish(),
							DimensionsUnits: z.string().nullish(),
							ProductCustomField1: z.json().nullish(),
							ProductCustomField2: z.json().nullish(),
							ProductCustomField3: z.json().nullish(),
							ProductCustomField4: z.json().nullish(),
							ProductCustomField5: z.json().nullish(),
							ProductCustomField6: z.json().nullish(),
							ProductCustomField7: z.json().nullish(),
							ProductCustomField8: z.json().nullish(),
							ProductCustomField9: z.json().nullish(),
							ProductCustomField10: z.json().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				Refunds: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							DatePaid: z.string().nullish(),
							Account: z.string().nullish(),
							CurrencyRate: numeric.nullish(),
							DateCreated: z.string().nullish(),
						}),
					)
					.nullish(),
				Restock: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Location: z.string().nullish(),
							LocationID: z.string().nullish(),
							Quantity: numeric.nullish(),
							BatchSN: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	ManualJournals: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	ExternalID: z.json().nullish(),
	AdditionalAttributes: z
		.looseObject({
			AdditionalAttribute1: z.string().nullish(),
			AdditionalAttribute2: z.string().nullish(),
			AdditionalAttribute3: z.string().nullish(),
			AdditionalAttribute4: z.string().nullish(),
			AdditionalAttribute5: z.string().nullish(),
			AdditionalAttribute6: z.string().nullish(),
			AdditionalAttribute7: z.string().nullish(),
			AdditionalAttribute8: z.string().nullish(),
			AdditionalAttribute9: z.string().nullish(),
			AdditionalAttribute10: z.string().nullish(),
		})
		.nullish(),
	Attachments: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				ContentType: z.string().nullish(),
				FileName: z.string().nullish(),
				DownloadUrl: z.string().nullish(),
			}),
		)
		.nullish(),
	InventoryMovements: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				ProductID: z.string().nullish(),
				Date: z.string().nullish(),
				COGS: numeric.nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.json().nullish(),
				ProductCustomField2: z.json().nullish(),
				ProductCustomField3: z.json().nullish(),
				ProductCustomField4: z.json().nullish(),
				ProductCustomField5: z.json().nullish(),
				ProductCustomField6: z.json().nullish(),
				ProductCustomField7: z.json().nullish(),
				ProductCustomField8: z.json().nullish(),
				ProductCustomField9: z.json().nullish(),
				ProductCustomField10: z.json().nullish(),
			}),
		)
		.nullish(),
});
const salesUndoOutput = z.looseObject({
	ID: z.string().nullish(),
	Customer: z.string().nullish(),
	CustomerID: z.string().nullish(),
	Contact: z.string().nullish(),
	Phone: z.string().nullish(),
	Email: z.string().nullish(),
	DefaultAccount: z.string().nullish(),
	SkipQuote: z.boolean().nullish(),
	BillingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
		})
		.nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			Company: z.string().nullish(),
			Contact: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	ShippingNotes: z.string().nullish(),
	BaseCurrency: z.string().nullish(),
	CustomerCurrency: z.string().nullish(),
	TaxRule: z.string().nullish(),
	TaxCalculation: z.string().nullish(),
	Terms: z.string().nullish(),
	PriceTier: z.string().nullish(),
	ShipBy: z.string().nullish(),
	Location: z.string().nullish(),
	SaleOrderDate: z.string().nullish(),
	LastModifiedOn: z.string().nullish(),
	Note: z.string().nullish(),
	CustomerReference: z.string().nullish(),
	COGSAmount: numeric.nullish(),
	Status: z.string().nullish(),
	CurrencyRate: numeric.nullish(),
	SalesRepresentative: z.string().nullish(),
	ServiceOnly: z.boolean().nullish(),
	Type: z.string().nullish(),
	SourceChannel: z.string().nullish(),
	Quote: z
		.looseObject({
			Memo: z.string().nullish(),
			Status: z.string().nullish(),
			Prepayments: z.array(z.json()).nullish(),
			Lines: z
				.array(
					z.looseObject({
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						Name: z.string().nullish(),
						Quantity: numeric.nullish(),
						Price: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						AverageCost: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
						Total: numeric.nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.json().nullish(),
						ProductCustomField2: z.json().nullish(),
						ProductCustomField3: z.json().nullish(),
						ProductCustomField4: z.json().nullish(),
						ProductCustomField5: z.json().nullish(),
						ProductCustomField6: z.json().nullish(),
						ProductCustomField7: z.json().nullish(),
						ProductCustomField8: z.json().nullish(),
						ProductCustomField9: z.json().nullish(),
						ProductCustomField10: z.json().nullish(),
					}),
				)
				.nullish(),
			AdditionalCharges: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Price: numeric.nullish(),
						Quantity: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						Total: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
					}),
				)
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	Order: z
		.looseObject({
			SaleOrderNumber: z.string().nullish(),
			Memo: z.string().nullish(),
			Status: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						Name: z.string().nullish(),
						Quantity: numeric.nullish(),
						Price: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						AverageCost: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
						DropShip: z.boolean().nullish(),
						Backorder: z.boolean().nullish(),
						BackorderQuantity: numeric.nullish(),
						Total: numeric.nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.json().nullish(),
						ProductCustomField2: z.json().nullish(),
						ProductCustomField3: z.json().nullish(),
						ProductCustomField4: z.json().nullish(),
						ProductCustomField5: z.json().nullish(),
						ProductCustomField6: z.json().nullish(),
						ProductCustomField7: z.json().nullish(),
						ProductCustomField8: z.json().nullish(),
						ProductCustomField9: z.json().nullish(),
						ProductCustomField10: z.json().nullish(),
					}),
				)
				.nullish(),
			AdditionalCharges: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Price: numeric.nullish(),
						Quantity: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						Total: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Comment: z.string().nullish(),
					}),
				)
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	Fulfilments: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				FulfillmentNumber: numeric.nullish(),
				LinkedInvoiceNumber: z.string().nullish(),
				FulFilmentStatus: z.string().nullish(),
				Pick: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
									ProductLength: numeric.nullish(),
									ProductWidth: numeric.nullish(),
									ProductHeight: numeric.nullish(),
									ProductWeight: numeric.nullish(),
									WeightUnits: z.string().nullish(),
									DimensionsUnits: z.string().nullish(),
									ProductCustomField1: z.json().nullish(),
									ProductCustomField2: z.json().nullish(),
									ProductCustomField3: z.json().nullish(),
									ProductCustomField4: z.json().nullish(),
									ProductCustomField5: z.json().nullish(),
									ProductCustomField6: z.json().nullish(),
									ProductCustomField7: z.json().nullish(),
									ProductCustomField8: z.json().nullish(),
									ProductCustomField9: z.json().nullish(),
									ProductCustomField10: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Pack: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Box: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
									ProductLength: numeric.nullish(),
									ProductWidth: numeric.nullish(),
									ProductHeight: numeric.nullish(),
									ProductWeight: numeric.nullish(),
									WeightUnits: z.string().nullish(),
									DimensionsUnits: z.string().nullish(),
									ProductCustomField1: z.json().nullish(),
									ProductCustomField2: z.json().nullish(),
									ProductCustomField3: z.json().nullish(),
									ProductCustomField4: z.json().nullish(),
									ProductCustomField5: z.json().nullish(),
									ProductCustomField6: z.json().nullish(),
									ProductCustomField7: z.json().nullish(),
									ProductCustomField8: z.json().nullish(),
									ProductCustomField9: z.json().nullish(),
									ProductCustomField10: z.json().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Ship: z
					.looseObject({
						Status: z.string().nullish(),
						RequireBy: z.json().nullish(),
						ShippingAddress: z
							.looseObject({
								DisplayAddressLine1: z.string().nullish(),
								DisplayAddressLine2: z.string().nullish(),
								Line1: z.string().nullish(),
								Line2: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								Postcode: z.string().nullish(),
								Country: z.string().nullish(),
								Company: z.string().nullish(),
								Contact: z.string().nullish(),
								ShipToOther: z.boolean().nullish(),
							})
							.nullish(),
						ShippingNotes: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ID: z.string().nullish(),
									ShipmentDate: z.string().nullish(),
									Carrier: z.string().nullish(),
									Boxes: z.string().nullish(),
									TrackingNumber: z.string().nullish(),
									TrackingURL: z.string().nullish(),
									IsShipped: z.boolean().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	Invoices: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				BillingAddressLine1: z.string().nullish(),
				BillingAddressLine2: z.string().nullish(),
				LinkedFulfillmentNumber: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							ProductLength: numeric.nullish(),
							ProductWidth: numeric.nullish(),
							ProductHeight: numeric.nullish(),
							ProductWeight: numeric.nullish(),
							WeightUnits: z.string().nullish(),
							DimensionsUnits: z.string().nullish(),
							ProductCustomField1: z.json().nullish(),
							ProductCustomField2: z.json().nullish(),
							ProductCustomField3: z.json().nullish(),
							ProductCustomField4: z.json().nullish(),
							ProductCustomField5: z.json().nullish(),
							ProductCustomField6: z.json().nullish(),
							ProductCustomField7: z.json().nullish(),
							ProductCustomField8: z.json().nullish(),
							ProductCustomField9: z.json().nullish(),
							ProductCustomField10: z.json().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				Payments: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				Paid: numeric.nullish(),
			}),
		)
		.nullish(),
	CreditNotes: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				CreditNoteDate: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteConversionRate: numeric.nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							ProductLength: numeric.nullish(),
							ProductWidth: numeric.nullish(),
							ProductHeight: numeric.nullish(),
							ProductWeight: numeric.nullish(),
							WeightUnits: z.string().nullish(),
							DimensionsUnits: z.string().nullish(),
							ProductCustomField1: z.json().nullish(),
							ProductCustomField2: z.json().nullish(),
							ProductCustomField3: z.json().nullish(),
							ProductCustomField4: z.json().nullish(),
							ProductCustomField5: z.json().nullish(),
							ProductCustomField6: z.json().nullish(),
							ProductCustomField7: z.json().nullish(),
							ProductCustomField8: z.json().nullish(),
							ProductCustomField9: z.json().nullish(),
							ProductCustomField10: z.json().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				Refunds: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							DatePaid: z.string().nullish(),
							Account: z.string().nullish(),
							CurrencyRate: numeric.nullish(),
							DateCreated: z.string().nullish(),
						}),
					)
					.nullish(),
				Restock: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Location: z.string().nullish(),
							LocationID: z.string().nullish(),
							Quantity: numeric.nullish(),
							BatchSN: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	ManualJournals: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	ExternalID: z.json().nullish(),
	AdditionalAttributes: z
		.looseObject({
			AdditionalAttribute1: z.string().nullish(),
			AdditionalAttribute2: z.string().nullish(),
			AdditionalAttribute3: z.string().nullish(),
			AdditionalAttribute4: z.string().nullish(),
			AdditionalAttribute5: z.string().nullish(),
			AdditionalAttribute6: z.string().nullish(),
			AdditionalAttribute7: z.string().nullish(),
			AdditionalAttribute8: z.string().nullish(),
			AdditionalAttribute9: z.string().nullish(),
			AdditionalAttribute10: z.string().nullish(),
		})
		.nullish(),
	Attachments: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				ContentType: z.string().nullish(),
				FileName: z.string().nullish(),
				DownloadUrl: z.string().nullish(),
			}),
		)
		.nullish(),
	InventoryMovements: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				ProductID: z.string().nullish(),
				Date: z.string().nullish(),
				COGS: numeric.nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.json().nullish(),
				ProductCustomField2: z.json().nullish(),
				ProductCustomField3: z.json().nullish(),
				ProductCustomField4: z.json().nullish(),
				ProductCustomField5: z.json().nullish(),
				ProductCustomField6: z.json().nullish(),
				ProductCustomField7: z.json().nullish(),
				ProductCustomField8: z.json().nullish(),
				ProductCustomField9: z.json().nullish(),
				ProductCustomField10: z.json().nullish(),
			}),
		)
		.nullish(),
});
const salesGetQuoteOutput = z.looseObject({
	SaleID: z.string().nullish(),
	CombineAdditionalCharges: z.boolean().nullish(),
	Memo: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				AverageCost: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Comment: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	AdditionalCharges: z
		.array(
			z.looseObject({
				Description: z.string().nullish(),
				Price: numeric.nullish(),
				Quantity: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Comment: z.string().nullish(),
			}),
		)
		.nullish(),
	TotalBeforeTax: numeric.nullish(),
	Tax: numeric.nullish(),
	Total: numeric.nullish(),
});
const salesSaveQuoteDraftOutput = z.looseObject({
	SaleID: z.string().nullish(),
	CombineAdditionalCharges: z.boolean().nullish(),
	Memo: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				AverageCost: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Comment: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	AdditionalCharges: z
		.array(
			z.looseObject({
				Description: z.string().nullish(),
				Price: numeric.nullish(),
				Quantity: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Comment: z.string().nullish(),
			}),
		)
		.nullish(),
	TotalBeforeTax: numeric.nullish(),
	Tax: numeric.nullish(),
	Total: numeric.nullish(),
});
const salesSaveQuoteOutput = z.looseObject({
	SaleID: z.string().nullish(),
	CombineAdditionalCharges: z.boolean().nullish(),
	Memo: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				AverageCost: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Comment: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	AdditionalCharges: z
		.array(
			z.looseObject({
				Description: z.string().nullish(),
				Price: numeric.nullish(),
				Quantity: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Comment: z.string().nullish(),
			}),
		)
		.nullish(),
	TotalBeforeTax: numeric.nullish(),
	Tax: numeric.nullish(),
	Total: numeric.nullish(),
});
const salesGetOrderOutput = z.looseObject({
	SaleID: z.string().nullish(),
	SaleOrderNumber: z.string().nullish(),
	Memo: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				AverageCost: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Comment: z.string().nullish(),
				DropShip: z.boolean().nullish(),
				BackorderQuantity: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	AdditionalCharges: z
		.array(
			z.looseObject({
				Description: z.string().nullish(),
				Price: numeric.nullish(),
				Quantity: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Comment: z.string().nullish(),
			}),
		)
		.nullish(),
	TotalBeforeTax: numeric.nullish(),
	Tax: numeric.nullish(),
	Total: numeric.nullish(),
	PurchaseOrderReference: z.string().nullish(),
	ChannelOrderType: z.string().nullish(),
});
const salesSaveOrderDraftOutput = z.looseObject({
	SaleID: z.string().nullish(),
	SaleOrderNumber: z.string().nullish(),
	Memo: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				AverageCost: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Comment: z.string().nullish(),
				DropShip: z.boolean().nullish(),
				BackorderQuantity: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	AdditionalCharges: z
		.array(
			z.looseObject({
				Description: z.string().nullish(),
				Price: numeric.nullish(),
				Quantity: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Comment: z.string().nullish(),
			}),
		)
		.nullish(),
	TotalBeforeTax: numeric.nullish(),
	Tax: numeric.nullish(),
	Total: numeric.nullish(),
});
const salesSaveOrderOutput = z.looseObject({
	SaleID: z.string().nullish(),
	SaleOrderNumber: z.string().nullish(),
	Memo: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				AverageCost: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Comment: z.string().nullish(),
				DropShip: z.boolean().nullish(),
				BackorderQuantity: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	AdditionalCharges: z
		.array(
			z.looseObject({
				Description: z.string().nullish(),
				Price: numeric.nullish(),
				Quantity: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Comment: z.string().nullish(),
			}),
		)
		.nullish(),
	TotalBeforeTax: numeric.nullish(),
	Tax: numeric.nullish(),
	Total: numeric.nullish(),
});
const salesGetInvoicesOutput = z.looseObject({
	SaleID: z.string().nullish(),
	Invoices: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				InvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				BillingAddressLine1: z.string().nullish(),
				BillingAddressLine2: z.string().nullish(),
				LinkedFulfillmentNumber: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const salesSaveInvoiceDraftOutput = z.looseObject({
	SaleID: z.string().nullish(),
	Invoices: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				InvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				BillingAddressLine1: z.string().nullish(),
				BillingAddressLine2: z.string().nullish(),
				LinkedFulfillmentNumber: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const salesSaveInvoiceOutput = z.looseObject({
	SaleID: z.string().nullish(),
	Invoices: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				InvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				BillingAddressLine1: z.string().nullish(),
				BillingAddressLine2: z.string().nullish(),
				LinkedFulfillmentNumber: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const salesGetCreditNotesOutput = z.looseObject({
	SaleID: z.string().nullish(),
	CreditNotes: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				CreditNoteDate: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteConversionRate: numeric.nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				Restock: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Location: z.string().nullish(),
							LocationID: z.string().nullish(),
							Quantity: numeric.nullish(),
							BatchSN: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
							RestockLocation: z.string().nullish(),
							RestockLocationID: z.string().nullish(),
						}),
					)
					.nullish(),
				CreditNoteBalance: numeric.nullish(),
				Payments: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							SaleOrderNumber: z.string().nullish(),
							InvoiceNumber: z.json().nullish(),
							CreditNoteNumber: z.string().nullish(),
							Type: z.string().nullish(),
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							DatePaid: z.string().nullish(),
							Account: z.string().nullish(),
							CurrencyRate: numeric.nullish(),
							DateCreated: z.string().nullish(),
							CreditID: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const salesSaveCreditNoteDraftOutput = z.looseObject({
	SaleID: z.string().nullish(),
	CreditNotes: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				CreditNoteDate: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteConversionRate: numeric.nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				Restock: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Location: z.string().nullish(),
							LocationID: z.string().nullish(),
							Quantity: numeric.nullish(),
							BatchSN: z.json().nullish(),
							ExpiryDate: z.string().nullish(),
							RestockLocation: z.string().nullish(),
							RestockLocationID: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const salesSaveCreditNoteOutput = z.looseObject({
	SaleID: z.string().nullish(),
	CreditNotes: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				CreditNoteDate: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteConversionRate: numeric.nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				Restock: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Location: z.string().nullish(),
							LocationID: z.string().nullish(),
							Quantity: numeric.nullish(),
							BatchSN: z.json().nullish(),
							ExpiryDate: z.string().nullish(),
							RestockLocation: z.string().nullish(),
							RestockLocationID: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const salesUpdateInvoiceOutput = z.looseObject({
	SaleID: z.string().nullish(),
	Invoices: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				InvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				BillingAddressLine1: z.string().nullish(),
				BillingAddressLine2: z.string().nullish(),
				LinkedFulfillmentNumber: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							AverageCost: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const saleInvoicesVoidOutput = z.looseObject({
	SaleID: z.string().nullish(),
	Invoices: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				InvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				BillingAddressLine1: z.string().nullish(),
				BillingAddressLine2: z.string().nullish(),
				LinkedFulfillmentNumber: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const saleInvoicesUndoOutput = z.looseObject({
	SaleID: z.string().nullish(),
	Invoices: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				InvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				BillingAddressLine1: z.string().nullish(),
				BillingAddressLine2: z.string().nullish(),
				LinkedFulfillmentNumber: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const saleCreditNotesVoidOutput = z.looseObject({
	SaleID: z.string().nullish(),
	CreditNotes: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				CreditNoteDate: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteConversionRate: numeric.nullish(),
				Lines: z.array(z.json()).nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				Restock: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const saleCreditNotesUndoOutput = z.looseObject({
	SaleID: z.string().nullish(),
	CreditNotes: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				Memo: z.string().nullish(),
				Status: z.string().nullish(),
				CreditNoteDate: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteConversionRate: numeric.nullish(),
				Lines: z.array(z.json()).nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				Restock: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const saleCreditNotesListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	SaleList: z
		.array(
			z.looseObject({
				SaleID: z.string().nullish(),
				OrderNumber: z.string().nullish(),
				Status: z.string().nullish(),
				OrderDate: z.string().nullish(),
				InvoiceDate: z.string().nullish(),
				Customer: z.string().nullish(),
				CustomerID: z.string().nullish(),
				InvoiceNumber: z.string().nullish(),
				CustomerReference: z.string().nullish(),
				InvoiceAmount: numeric.nullish(),
				PaidAmount: numeric.nullish(),
				InvoiceDueDate: z.string().nullish(),
				ShipBy: z.json().nullish(),
				BaseCurrency: z.string().nullish(),
				CustomerCurrency: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				Updated: z.string().nullish(),
				QuoteStatus: z.string().nullish(),
				OrderStatus: z.string().nullish(),
				CombinedPickingStatus: z.string().nullish(),
				CombinedPaymentStatus: z.string().nullish(),
				CombinedTrackingNumbers: z.string().nullish(),
				CombinedPackingStatus: z.string().nullish(),
				CombinedShippingStatus: z.string().nullish(),
				CombinedInvoiceStatus: z.string().nullish(),
				CreditNoteStatus: z.string().nullish(),
				FulFilmentStatus: z.string().nullish(),
				Type: z.string().nullish(),
				SourceChannel: z.string().nullish(),
				ExternalID: z.string().nullish(),
				OrderLocationID: z.string().nullish(),
				RestockStatus: z.string().nullish(),
				PurchaseOrderReference: z.string().nullish(),
				ChannelOrderType: z.string().nullish(),
			}),
		)
		.nullish(),
});
const fulfilmentsListOutput = z.looseObject({
	SaleID: z.string().nullish(),
	Fulfilments: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				FulfillmentNumber: numeric.nullish(),
				LinkedInvoiceNumber: z.string().nullish(),
				FulFilmentStatus: z.string().nullish(),
				Pick: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Pack: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Box: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Ship: z
					.looseObject({
						Status: z.string().nullish(),
						RequireBy: z.json().nullish(),
						ShippingAddress: z
							.looseObject({
								DisplayAddressLine1: z.string().nullish(),
								DisplayAddressLine2: z.string().nullish(),
								Line1: z.string().nullish(),
								Line2: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								Postcode: z.string().nullish(),
								Country: z.string().nullish(),
								Company: z.string().nullish(),
								Contact: z.string().nullish(),
								ShipToOther: z.boolean().nullish(),
							})
							.nullish(),
						ShippingNotes: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ID: z.string().nullish(),
									ShipmentDate: z.string().nullish(),
									Carrier: z.string().nullish(),
									Boxes: z.string().nullish(),
									TrackingNumber: z.string().nullish(),
									TrackingURL: z.string().nullish(),
									IsShipped: z.boolean().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const fulfilmentsCreateOutput = z.looseObject({
	SaleID: z.string().nullish(),
	Fulfilments: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				FulfillmentNumber: numeric.nullish(),
				LinkedInvoiceNumber: z.string().nullish(),
				FulFilmentStatus: z.string().nullish(),
				Pick: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Pack: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Box: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Ship: z
					.looseObject({
						Status: z.string().nullish(),
						RequireBy: z.json().nullish(),
						ShippingAddress: z
							.looseObject({
								DisplayAddressLine1: z.string().nullish(),
								DisplayAddressLine2: z.string().nullish(),
								Line1: z.string().nullish(),
								Line2: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								Postcode: z.string().nullish(),
								Country: z.string().nullish(),
								Company: z.string().nullish(),
								Contact: z.string().nullish(),
								ShipToOther: z.boolean().nullish(),
							})
							.nullish(),
						ShippingNotes: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ID: z.string().nullish(),
									ShipmentDate: z.string().nullish(),
									Carrier: z.string().nullish(),
									Boxes: z.string().nullish(),
									TrackingNumber: z.string().nullish(),
									TrackingURL: z.string().nullish(),
									IsShipped: z.boolean().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const fulfilmentsVoidOutput = z.looseObject({
	SaleID: z.string().nullish(),
	Fulfilments: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				FulfillmentNumber: numeric.nullish(),
				LinkedInvoiceNumber: z.string().nullish(),
				FulFilmentStatus: z.string().nullish(),
				Pick: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Pack: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Box: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Ship: z
					.looseObject({
						Status: z.string().nullish(),
						RequireBy: z.json().nullish(),
						ShippingAddress: z
							.looseObject({
								DisplayAddressLine1: z.string().nullish(),
								DisplayAddressLine2: z.string().nullish(),
								Line1: z.string().nullish(),
								Line2: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								Postcode: z.string().nullish(),
								Country: z.string().nullish(),
								Company: z.string().nullish(),
								Contact: z.string().nullish(),
								ShipToOther: z.boolean().nullish(),
							})
							.nullish(),
						ShippingNotes: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ID: z.string().nullish(),
									ShipmentDate: z.string().nullish(),
									Carrier: z.string().nullish(),
									Boxes: z.string().nullish(),
									TrackingNumber: z.string().nullish(),
									TrackingURL: z.string().nullish(),
									IsShipped: z.boolean().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const fulfilmentsUndoOutput = z.looseObject({
	SaleID: z.string().nullish(),
	Fulfilments: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				FulfillmentNumber: numeric.nullish(),
				LinkedInvoiceNumber: z.string().nullish(),
				FulFilmentStatus: z.string().nullish(),
				Pick: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Pack: z
					.looseObject({
						Status: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ProductID: z.string().nullish(),
									SKU: z.string().nullish(),
									Name: z.string().nullish(),
									Location: z.string().nullish(),
									LocationID: z.string().nullish(),
									Box: z.string().nullish(),
									Quantity: numeric.nullish(),
									BatchSN: z.string().nullish(),
									ExpiryDate: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				Ship: z
					.looseObject({
						Status: z.string().nullish(),
						RequireBy: z.json().nullish(),
						ShippingAddress: z
							.looseObject({
								DisplayAddressLine1: z.string().nullish(),
								DisplayAddressLine2: z.string().nullish(),
								Line1: z.string().nullish(),
								Line2: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								Postcode: z.string().nullish(),
								Country: z.string().nullish(),
								Company: z.string().nullish(),
								Contact: z.string().nullish(),
								ShipToOther: z.boolean().nullish(),
							})
							.nullish(),
						ShippingNotes: z.string().nullish(),
						Lines: z
							.array(
								z.looseObject({
									ID: z.string().nullish(),
									ShipmentDate: z.string().nullish(),
									Carrier: z.string().nullish(),
									Boxes: z.string().nullish(),
									TrackingNumber: z.string().nullish(),
									TrackingURL: z.string().nullish(),
									IsShipped: z.boolean().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const fulfilmentsGetPickOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Location: z.string().nullish(),
				LocationID: z.string().nullish(),
				Quantity: numeric.nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				NonInventory: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const fulfilmentsSavePickDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Location: z.string().nullish(),
				LocationID: z.string().nullish(),
				Quantity: numeric.nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				NonInventory: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const fulfilmentsSavePickOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Location: z.string().nullish(),
				LocationID: z.string().nullish(),
				Quantity: numeric.nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				NonInventory: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const fulfilmentsUpdatePickOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Location: z.string().nullish(),
				LocationID: z.string().nullish(),
				Quantity: numeric.nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				NonInventory: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const fulfilmentsGetPackOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Location: z.string().nullish(),
				LocationID: z.string().nullish(),
				Box: z.string().nullish(),
				Quantity: numeric.nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				NonInventory: z.boolean().nullish(),
				WarrantyRegistrationNumber: z.json().nullish(),
			}),
		)
		.nullish(),
});
const fulfilmentsSavePackDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Location: z.string().nullish(),
				LocationID: z.string().nullish(),
				Box: z.string().nullish(),
				Quantity: numeric.nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				NonInventory: z.boolean().nullish(),
				WarrantyRegistrationNumber: z.json().nullish(),
			}),
		)
		.nullish(),
});
const fulfilmentsSavePackOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Location: z.string().nullish(),
				LocationID: z.string().nullish(),
				Box: z.string().nullish(),
				Quantity: numeric.nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				NonInventory: z.boolean().nullish(),
				WarrantyRegistrationNumber: z.json().nullish(),
			}),
		)
		.nullish(),
});
const fulfilmentsUpdatePackOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Location: z.string().nullish(),
				LocationID: z.string().nullish(),
				Box: z.string().nullish(),
				Quantity: numeric.nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				NonInventory: z.boolean().nullish(),
				WarrantyRegistrationNumber: z.json().nullish(),
			}),
		)
		.nullish(),
});
const fulfilmentsGetShipmentOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	RequireBy: z.json().nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			Company: z.string().nullish(),
			Contact: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	ShippingNotes: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				ShipmentDate: z.string().nullish(),
				Carrier: z.string().nullish(),
				Boxes: z.string().nullish(),
				TrackingNumber: z.string().nullish(),
				TrackingURL: z.string().nullish(),
				IsShipped: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const fulfilmentsSaveShipmentDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	RequireBy: z.json().nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			Company: z.string().nullish(),
			Contact: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	ShippingNotes: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				ShipmentDate: z.string().nullish(),
				Carrier: z.string().nullish(),
				Boxes: z.string().nullish(),
				TrackingNumber: z.string().nullish(),
				TrackingURL: z.string().nullish(),
				IsShipped: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const fulfilmentsSaveShipmentOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	RequireBy: z.json().nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			Company: z.string().nullish(),
			Contact: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	ShippingNotes: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				ShipmentDate: z.string().nullish(),
				Carrier: z.string().nullish(),
				Boxes: z.string().nullish(),
				TrackingNumber: z.string().nullish(),
				TrackingURL: z.string().nullish(),
				IsShipped: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const fulfilmentsUpdateShipmentOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	RequireBy: z.json().nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			Company: z.string().nullish(),
			Contact: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	ShippingNotes: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				ShipmentDate: z.string().nullish(),
				Carrier: z.string().nullish(),
				Boxes: z.string().nullish(),
				TrackingNumber: z.string().nullish(),
				TrackingURL: z.string().nullish(),
				IsShipped: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const salePaymentsListOutput = z.array(
	z.looseObject({
		SaleID: z.string().nullish(),
		TaskID: z.string().nullish(),
		ID: z.string().nullish(),
		SaleOrderNumber: z.string().nullish(),
		InvoiceNumber: z.string().nullish(),
		CreditNoteNumber: z.string().nullish(),
		Type: z.string().nullish(),
		Reference: z.string().nullish(),
		Amount: numeric.nullish(),
		DatePaid: z.string().nullish(),
		Account: z.string().nullish(),
		CurrencyRate: numeric.nullish(),
		DateCreated: z.string().nullish(),
		CreditID: z.json().nullish(),
		PurchaseOrderReference: z.string().nullish(),
		ChannelOrderType: z.string().nullish(),
	}),
);
const salePaymentsCreateOutput = z.looseObject({
	SaleID: z.string().nullish(),
	TaskID: z.string().nullish(),
	ID: z.string().nullish(),
	SaleOrderNumber: z.string().nullish(),
	InvoiceNumber: z.string().nullish(),
	CreditNoteNumber: z.json().nullish(),
	Type: z.string().nullish(),
	Reference: z.string().nullish(),
	Amount: numeric.nullish(),
	DatePaid: z.string().nullish(),
	Account: z.string().nullish(),
	CurrencyRate: numeric.nullish(),
	DateCreated: z.string().nullish(),
	CreditID: z.json().nullish(),
});
const salePaymentsUpdateOutput = z.looseObject({
	SaleID: z.string().nullish(),
	TaskID: z.string().nullish(),
	ID: z.string().nullish(),
	SaleOrderNumber: z.string().nullish(),
	InvoiceNumber: z.string().nullish(),
	CreditNoteNumber: z.json().nullish(),
	Type: z.string().nullish(),
	Reference: z.string().nullish(),
	Amount: numeric.nullish(),
	DatePaid: z.string().nullish(),
	Account: z.string().nullish(),
	CurrencyRate: numeric.nullish(),
	DateCreated: z.string().nullish(),
	CreditID: z.json().nullish(),
});
const salePaymentsDeleteOutput = z.looseObject({
	Success: z.boolean().nullish(),
});
const saleJournalsGetOutput = z.looseObject({
	SaleID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				Reference: z.string().nullish(),
				Amount: numeric.nullish(),
				Date: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
			}),
		)
		.nullish(),
});
const saleJournalsSaveDraftOutput = z.looseObject({
	SaleID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				Reference: z.string().nullish(),
				Amount: numeric.nullish(),
				Date: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
			}),
		)
		.nullish(),
});
const saleJournalsSaveOutput = z.looseObject({
	SaleID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				Reference: z.string().nullish(),
				Amount: numeric.nullish(),
				Date: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
			}),
		)
		.nullish(),
});
const salesListAttachmentsOutput = z.looseObject({
	SaleID: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				ContentType: z.string().nullish(),
				FileName: z.string().nullish(),
				DownloadUrl: z.string().nullish(),
			}),
		)
		.nullish(),
});
const salesDeleteAttachmentOutput = z.looseObject({
	SaleID: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				ContentType: z.string().nullish(),
				FileName: z.string().nullish(),
				DownloadUrl: z.string().nullish(),
			}),
		)
		.nullish(),
});
const purchasesListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	PurchaseList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				BlindReceipt: z.boolean().nullish(),
				OrderNumber: z.string().nullish(),
				Status: z.string().nullish(),
				OrderDate: z.string().nullish(),
				InvoiceDate: z.string().nullish(),
				Supplier: z.string().nullish(),
				SupplierID: z.string().nullish(),
				InvoiceNumber: z.string().nullish(),
				InvoiceAmount: numeric.nullish(),
				PaidAmount: numeric.nullish(),
				InvoiceDueDate: z.string().nullish(),
				RequiredBy: z.json().nullish(),
				BaseCurrency: z.string().nullish(),
				SupplierCurrency: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				OrderStatus: z.string().nullish(),
				StockReceivedStatus: z.string().nullish(),
				UnstockStatus: z.string().nullish(),
				InvoiceStatus: z.string().nullish(),
				CreditNoteStatus: z.string().nullish(),
				LastUpdatedDate: z.string().nullish(),
				Type: z.string().nullish(),
				CombinedInvoiceStatus: z.string().nullish(),
				CombinedPaymentStatus: z.string().nullish(),
				CombinedReceivingStatus: z.string().nullish(),
				IsServiceOnly: z.boolean().nullish(),
				DropShipTaskID: z.string().nullish(),
			}),
		)
		.nullish(),
});
const purchaseCreditNotesListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	PurchaseList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				BlindReceipt: z.boolean().nullish(),
				OrderNumber: z.string().nullish(),
				Status: z.string().nullish(),
				OrderDate: z.string().nullish(),
				InvoiceDate: z.string().nullish(),
				Supplier: z.string().nullish(),
				SupplierID: z.string().nullish(),
				InvoiceNumber: z.string().nullish(),
				InvoiceAmount: numeric.nullish(),
				PaidAmount: numeric.nullish(),
				InvoiceDueDate: z.string().nullish(),
				RequiredBy: z.json().nullish(),
				BaseCurrency: z.string().nullish(),
				SupplierCurrency: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				OrderStatus: z.string().nullish(),
				StockReceivedStatus: z.string().nullish(),
				UnstockStatus: z.string().nullish(),
				InvoiceStatus: z.string().nullish(),
				CreditNoteStatus: z.string().nullish(),
				LastUpdatedDate: z.string().nullish(),
				Type: z.string().nullish(),
				CombinedInvoiceStatus: z.string().nullish(),
				CombinedPaymentStatus: z.string().nullish(),
				CombinedReceivingStatus: z.string().nullish(),
				IsServiceOnly: z.boolean().nullish(),
				DropShipTaskID: z.json().nullish(),
			}),
		)
		.nullish(),
});
const purchasesGetOutput = z.looseObject({
	ID: z.string().nullish(),
	SupplierID: z.string().nullish(),
	Supplier: z.string().nullish(),
	Contact: z.string().nullish(),
	Phone: z.string().nullish(),
	InventoryAccount: z.string().nullish(),
	BlindReceipt: z.boolean().nullish(),
	Approach: z.string().nullish(),
	BillingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.json().nullish(),
			Line2: z.json().nullish(),
			City: z.json().nullish(),
			State: z.json().nullish(),
			Postcode: z.json().nullish(),
			Country: z.json().nullish(),
		})
		.nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.json().nullish(),
			Line2: z.json().nullish(),
			City: z.json().nullish(),
			State: z.json().nullish(),
			Postcode: z.json().nullish(),
			Country: z.json().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	BaseCurrency: z.string().nullish(),
	SupplierCurrency: z.string().nullish(),
	TaxRule: z.string().nullish(),
	TaxCalculation: z.string().nullish(),
	Terms: z.string().nullish(),
	RequiredBy: z.json().nullish(),
	Location: z.string().nullish(),
	Note: z.string().nullish(),
	OrderNumber: z.string().nullish(),
	OrderDate: z.string().nullish(),
	Status: z.string().nullish(),
	RelatedDropShipSaleTask: z.json().nullish(),
	CurrencyRate: numeric.nullish(),
	LastUpdatedDate: z.string().nullish(),
	Order: z
		.looseObject({
			Memo: z.string().nullish(),
			Status: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						Name: z.string().nullish(),
						Quantity: numeric.nullish(),
						Price: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						TaxRule: z.string().nullish(),
						SupplierSKU: z.string().nullish(),
						Comment: z.string().nullish(),
						Total: numeric.nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.json().nullish(),
						ProductCustomField2: z.json().nullish(),
						ProductCustomField3: z.json().nullish(),
						ProductCustomField4: z.json().nullish(),
						ProductCustomField5: z.json().nullish(),
						ProductCustomField6: z.json().nullish(),
						ProductCustomField7: z.json().nullish(),
						ProductCustomField8: z.json().nullish(),
						ProductCustomField9: z.json().nullish(),
						ProductCustomField10: z.json().nullish(),
					}),
				)
				.nullish(),
			AdditionalCharges: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Reference: z.string().nullish(),
						Price: numeric.nullish(),
						Quantity: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						Total: numeric.nullish(),
						TaxRule: z.string().nullish(),
					}),
				)
				.nullish(),
			Prepayments: z
				.array(
					z.looseObject({
						ID: z.string().nullish(),
						Reference: z.string().nullish(),
						Amount: numeric.nullish(),
						DatePaid: z.string().nullish(),
						Account: z.string().nullish(),
						CurrencyRate: numeric.nullish(),
						DateCreated: z.string().nullish(),
					}),
				)
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	StockReceived: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						Date: z.string().nullish(),
						Quantity: numeric.nullish(),
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						Name: z.string().nullish(),
						Location: z.string().nullish(),
						LocationID: z.string().nullish(),
						Received: z.boolean().nullish(),
						BatchSN: z.string().nullish(),
						SupplierSKU: z.string().nullish(),
						ExpiryDate: z.string().nullish(),
						CardID: z.string().nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.json().nullish(),
						ProductCustomField2: z.json().nullish(),
						ProductCustomField3: z.json().nullish(),
						ProductCustomField4: z.json().nullish(),
						ProductCustomField5: z.json().nullish(),
						ProductCustomField6: z.json().nullish(),
						ProductCustomField7: z.json().nullish(),
						ProductCustomField8: z.json().nullish(),
						ProductCustomField9: z.json().nullish(),
						ProductCustomField10: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	Invoice: z
		.looseObject({
			InvoiceDate: z.string().nullish(),
			InvoiceDueDate: z.string().nullish(),
			InvocieNumber: z.string().nullish(),
			Status: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						Name: z.string().nullish(),
						Quantity: numeric.nullish(),
						Price: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Account: z.string().nullish(),
						Comment: z.string().nullish(),
						Total: numeric.nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.json().nullish(),
						ProductCustomField2: z.json().nullish(),
						ProductCustomField3: z.json().nullish(),
						ProductCustomField4: z.json().nullish(),
						ProductCustomField5: z.json().nullish(),
						ProductCustomField6: z.json().nullish(),
						ProductCustomField7: z.json().nullish(),
						ProductCustomField8: z.json().nullish(),
						ProductCustomField9: z.json().nullish(),
						ProductCustomField10: z.json().nullish(),
					}),
				)
				.nullish(),
			AdditionalCharges: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Reference: z.string().nullish(),
						Quantity: numeric.nullish(),
						Price: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Account: z.string().nullish(),
						Total: numeric.nullish(),
					}),
				)
				.nullish(),
			Payments: z
				.array(
					z.looseObject({
						ID: z.string().nullish(),
						Reference: z.string().nullish(),
						Amount: numeric.nullish(),
						DatePaid: z.string().nullish(),
						Account: z.string().nullish(),
						CurrencyRate: numeric.nullish(),
						DateCreated: z.string().nullish(),
					}),
				)
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
			Paid: numeric.nullish(),
		})
		.nullish(),
	CreditNote: z
		.looseObject({
			CreditNoteNumber: z.string().nullish(),
			CreditNoteDate: z.string().nullish(),
			Status: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						Name: z.string().nullish(),
						Quantity: numeric.nullish(),
						Price: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Account: z.string().nullish(),
						Comment: z.string().nullish(),
						Total: numeric.nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.json().nullish(),
						ProductCustomField2: z.json().nullish(),
						ProductCustomField3: z.json().nullish(),
						ProductCustomField4: z.json().nullish(),
						ProductCustomField5: z.json().nullish(),
						ProductCustomField6: z.json().nullish(),
						ProductCustomField7: z.json().nullish(),
						ProductCustomField8: z.json().nullish(),
						ProductCustomField9: z.json().nullish(),
						ProductCustomField10: z.json().nullish(),
					}),
				)
				.nullish(),
			AdditionalCharges: z
				.array(
					z.looseObject({
						Description: z.string().nullish(),
						Reference: z.string().nullish(),
						Quantity: numeric.nullish(),
						Price: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						TaxRule: z.string().nullish(),
						Account: z.string().nullish(),
						Total: numeric.nullish(),
					}),
				)
				.nullish(),
			Refunds: z
				.array(
					z.looseObject({
						ID: z.string().nullish(),
						Reference: z.string().nullish(),
						Amount: numeric.nullish(),
						DatePaid: z.string().nullish(),
						Account: z.string().nullish(),
						CurrencyRate: numeric.nullish(),
						DateCreated: z.string().nullish(),
					}),
				)
				.nullish(),
			Unstock: z
				.looseObject({
					Status: z.string().nullish(),
					Lines: z
						.array(
							z.looseObject({
								CardID: z.string().nullish(),
								Date: z.string().nullish(),
								Quantity: numeric.nullish(),
								ProductID: z.string().nullish(),
								SKU: z.string().nullish(),
								Name: z.string().nullish(),
								Location: z.string().nullish(),
								BatchSN: z.string().nullish(),
								ExpiryDate: z.string().nullish(),
								ProductLength: numeric.nullish(),
								ProductWidth: numeric.nullish(),
								ProductHeight: numeric.nullish(),
								ProductWeight: numeric.nullish(),
								WeightUnits: z.string().nullish(),
								DimensionsUnits: z.string().nullish(),
								ProductCustomField1: z.json().nullish(),
								ProductCustomField2: z.json().nullish(),
								ProductCustomField3: z.json().nullish(),
								ProductCustomField4: z.json().nullish(),
								ProductCustomField5: z.json().nullish(),
								ProductCustomField6: z.json().nullish(),
								ProductCustomField7: z.json().nullish(),
								ProductCustomField8: z.json().nullish(),
								ProductCustomField9: z.json().nullish(),
								ProductCustomField10: z.json().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	ManualJournals: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						Reference: z.string().nullish(),
						Amount: numeric.nullish(),
						Date: z.string().nullish(),
						Debit: z.string().nullish(),
						Credit: z.string().nullish(),
						IsSystem: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	AdditionalAttributes: z
		.looseObject({
			AdditionalAttribute1: z.string().nullish(),
			AdditionalAttribute2: z.string().nullish(),
			AdditionalAttribute3: z.string().nullish(),
			AdditionalAttribute4: z.string().nullish(),
			AdditionalAttribute5: z.string().nullish(),
			AdditionalAttribute6: z.string().nullish(),
			AdditionalAttribute7: z.string().nullish(),
			AdditionalAttribute8: z.string().nullish(),
			AdditionalAttribute9: z.string().nullish(),
			AdditionalAttribute10: z.string().nullish(),
		})
		.nullish(),
	Attachments: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				ContentType: z.string().nullish(),
				FileName: z.string().nullish(),
				DownloadUrl: z.string().nullish(),
			}),
		)
		.nullish(),
	InventoryMovements: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				ProductID: z.string().nullish(),
				Date: z.string().nullish(),
				COGS: numeric.nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.json().nullish(),
				ProductCustomField2: z.json().nullish(),
				ProductCustomField3: z.json().nullish(),
				ProductCustomField4: z.json().nullish(),
				ProductCustomField5: z.json().nullish(),
				ProductCustomField6: z.json().nullish(),
				ProductCustomField7: z.json().nullish(),
				ProductCustomField8: z.json().nullish(),
				ProductCustomField9: z.json().nullish(),
				ProductCustomField10: z.json().nullish(),
			}),
		)
		.nullish(),
});
const purchasesCreateOutput = z.looseObject({
	ID: z.string().nullish(),
	SupplierID: z.string().nullish(),
	Supplier: z.string().nullish(),
	Contact: z.string().nullish(),
	Phone: z.json().nullish(),
	InventoryAccount: z.string().nullish(),
	BlindReceipt: z.boolean().nullish(),
	Approach: z.string().nullish(),
	BillingAddress: z
		.looseObject({
			DisplayAddressLine1: z.json().nullish(),
			DisplayAddressLine2: z.json().nullish(),
			Line1: z.json().nullish(),
			Line2: z.json().nullish(),
			City: z.json().nullish(),
			State: z.json().nullish(),
			Postcode: z.json().nullish(),
			Country: z.json().nullish(),
		})
		.nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	BaseCurrency: z.string().nullish(),
	SupplierCurrency: z.string().nullish(),
	TaxRule: z.string().nullish(),
	TaxCalculation: z.string().nullish(),
	Terms: z.string().nullish(),
	RequiredBy: z.json().nullish(),
	Location: z.string().nullish(),
	Note: z.json().nullish(),
	OrderNumber: z.string().nullish(),
	OrderDate: z.string().nullish(),
	Status: z.string().nullish(),
	RelatedDropShipSaleTask: z.json().nullish(),
	CurrencyRate: numeric.nullish(),
	LastUpdatedDate: z.string().nullish(),
	Order: z
		.looseObject({
			Memo: z.json().nullish(),
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Prepayments: z.array(z.json()).nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	StockReceived: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	Invoice: z
		.looseObject({
			InvoiceDate: z.string().nullish(),
			InvoiceDueDate: z.json().nullish(),
			InvocieNumber: z.json().nullish(),
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Payments: z.array(z.json()).nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
			Paid: numeric.nullish(),
		})
		.nullish(),
	CreditNote: z
		.looseObject({
			CreditNoteNumber: z.string().nullish(),
			CreditNoteDate: z.json().nullish(),
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Refunds: z.array(z.json()).nullish(),
			Unstock: z
				.looseObject({
					Status: z.string().nullish(),
					Lines: z.array(z.json()).nullish(),
				})
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	ManualJournals: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	AdditionalAttributes: z
		.looseObject({
			AdditionalAttribute1: z.string().nullish(),
			AdditionalAttribute2: z.string().nullish(),
			AdditionalAttribute3: z.string().nullish(),
			AdditionalAttribute4: z.string().nullish(),
			AdditionalAttribute5: z.string().nullish(),
			AdditionalAttribute6: z.string().nullish(),
			AdditionalAttribute7: z.string().nullish(),
			AdditionalAttribute8: z.string().nullish(),
			AdditionalAttribute9: z.string().nullish(),
			AdditionalAttribute10: z.string().nullish(),
		})
		.nullish(),
	Attachments: z.array(z.json()).nullish(),
	InventoryMovements: z.array(z.json()).nullish(),
});
const purchasesUpdateOutput = z.looseObject({
	ID: z.string().nullish(),
	SupplierID: z.string().nullish(),
	Supplier: z.string().nullish(),
	Contact: z.string().nullish(),
	Phone: z.json().nullish(),
	InventoryAccount: z.string().nullish(),
	BlindReceipt: z.boolean().nullish(),
	Approach: z.string().nullish(),
	BillingAddress: z
		.looseObject({
			DisplayAddressLine1: z.json().nullish(),
			DisplayAddressLine2: z.json().nullish(),
			Line1: z.json().nullish(),
			Line2: z.json().nullish(),
			City: z.json().nullish(),
			State: z.json().nullish(),
			Postcode: z.json().nullish(),
			Country: z.json().nullish(),
		})
		.nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	BaseCurrency: z.string().nullish(),
	SupplierCurrency: z.string().nullish(),
	TaxRule: z.string().nullish(),
	TaxCalculation: z.string().nullish(),
	Terms: z.string().nullish(),
	RequiredBy: z.json().nullish(),
	Location: z.string().nullish(),
	Note: z.json().nullish(),
	OrderNumber: z.string().nullish(),
	OrderDate: z.string().nullish(),
	Status: z.string().nullish(),
	RelatedDropShipSaleTask: z.json().nullish(),
	CurrencyRate: numeric.nullish(),
	LastUpdatedDate: z.string().nullish(),
	Order: z
		.looseObject({
			Memo: z.json().nullish(),
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Prepayments: z.array(z.json()).nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	StockReceived: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	Invoice: z
		.looseObject({
			InvoiceDate: z.string().nullish(),
			InvoiceDueDate: z.json().nullish(),
			InvocieNumber: z.json().nullish(),
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Payments: z.array(z.json()).nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
			Paid: numeric.nullish(),
		})
		.nullish(),
	CreditNote: z
		.looseObject({
			CreditNoteNumber: z.string().nullish(),
			CreditNoteDate: z.json().nullish(),
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Refunds: z.array(z.json()).nullish(),
			Unstock: z
				.looseObject({
					Status: z.string().nullish(),
					Lines: z.array(z.json()).nullish(),
				})
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	ManualJournals: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	AdditionalAttributes: z
		.looseObject({
			AdditionalAttribute1: z.string().nullish(),
			AdditionalAttribute2: z.string().nullish(),
			AdditionalAttribute3: z.string().nullish(),
			AdditionalAttribute4: z.string().nullish(),
			AdditionalAttribute5: z.string().nullish(),
			AdditionalAttribute6: z.string().nullish(),
			AdditionalAttribute7: z.string().nullish(),
			AdditionalAttribute8: z.string().nullish(),
			AdditionalAttribute9: z.string().nullish(),
			AdditionalAttribute10: z.string().nullish(),
		})
		.nullish(),
	Attachments: z.array(z.json()).nullish(),
	InventoryMovements: z.array(z.json()).nullish(),
});
const purchasesVoidOutput = z.looseObject({
	ID: z.string().nullish(),
	SupplierID: z.string().nullish(),
	Supplier: z.string().nullish(),
	Contact: z.string().nullish(),
	Phone: z.json().nullish(),
	InventoryAccount: z.string().nullish(),
	BlindReceipt: z.boolean().nullish(),
	Approach: z.string().nullish(),
	BillingAddress: z
		.looseObject({
			DisplayAddressLine1: z.json().nullish(),
			DisplayAddressLine2: z.json().nullish(),
			Line1: z.json().nullish(),
			Line2: z.json().nullish(),
			City: z.json().nullish(),
			State: z.json().nullish(),
			Postcode: z.json().nullish(),
			Country: z.json().nullish(),
		})
		.nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	BaseCurrency: z.string().nullish(),
	SupplierCurrency: z.string().nullish(),
	TaxRule: z.string().nullish(),
	TaxCalculation: z.string().nullish(),
	Terms: z.string().nullish(),
	RequiredBy: z.json().nullish(),
	Location: z.string().nullish(),
	Note: z.json().nullish(),
	OrderNumber: z.string().nullish(),
	OrderDate: z.string().nullish(),
	Status: z.string().nullish(),
	RelatedDropShipSaleTask: z.json().nullish(),
	CurrencyRate: numeric.nullish(),
	LastUpdatedDate: z.string().nullish(),
	Order: z
		.looseObject({
			Memo: z.json().nullish(),
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Prepayments: z.array(z.json()).nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	StockReceived: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	Invoice: z
		.looseObject({
			InvoiceDate: z.string().nullish(),
			InvoiceDueDate: z.json().nullish(),
			InvocieNumber: z.json().nullish(),
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Payments: z.array(z.json()).nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
			Paid: numeric.nullish(),
		})
		.nullish(),
	CreditNote: z
		.looseObject({
			CreditNoteNumber: z.string().nullish(),
			CreditNoteDate: z.json().nullish(),
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Refunds: z.array(z.json()).nullish(),
			Unstock: z
				.looseObject({
					Status: z.string().nullish(),
					Lines: z.array(z.json()).nullish(),
				})
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	ManualJournals: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	AdditionalAttributes: z
		.looseObject({
			AdditionalAttribute1: z.string().nullish(),
			AdditionalAttribute2: z.string().nullish(),
			AdditionalAttribute3: z.string().nullish(),
			AdditionalAttribute4: z.string().nullish(),
			AdditionalAttribute5: z.string().nullish(),
			AdditionalAttribute6: z.string().nullish(),
			AdditionalAttribute7: z.string().nullish(),
			AdditionalAttribute8: z.string().nullish(),
			AdditionalAttribute9: z.string().nullish(),
			AdditionalAttribute10: z.string().nullish(),
		})
		.nullish(),
	Attachments: z.array(z.json()).nullish(),
	InventoryMovements: z.array(z.json()).nullish(),
});
const purchasesUndoOutput = z.looseObject({
	ID: z.string().nullish(),
	SupplierID: z.string().nullish(),
	Supplier: z.string().nullish(),
	Contact: z.string().nullish(),
	Phone: z.json().nullish(),
	InventoryAccount: z.string().nullish(),
	BlindReceipt: z.boolean().nullish(),
	Approach: z.string().nullish(),
	BillingAddress: z
		.looseObject({
			DisplayAddressLine1: z.json().nullish(),
			DisplayAddressLine2: z.json().nullish(),
			Line1: z.json().nullish(),
			Line2: z.json().nullish(),
			City: z.json().nullish(),
			State: z.json().nullish(),
			Postcode: z.json().nullish(),
			Country: z.json().nullish(),
		})
		.nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	BaseCurrency: z.string().nullish(),
	SupplierCurrency: z.string().nullish(),
	TaxRule: z.string().nullish(),
	TaxCalculation: z.string().nullish(),
	Terms: z.string().nullish(),
	RequiredBy: z.json().nullish(),
	Location: z.string().nullish(),
	Note: z.json().nullish(),
	OrderNumber: z.string().nullish(),
	OrderDate: z.string().nullish(),
	Status: z.string().nullish(),
	RelatedDropShipSaleTask: z.json().nullish(),
	CurrencyRate: numeric.nullish(),
	LastUpdatedDate: z.string().nullish(),
	Order: z
		.looseObject({
			Memo: z.json().nullish(),
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Prepayments: z.array(z.json()).nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	StockReceived: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	Invoice: z
		.looseObject({
			InvoiceDate: z.string().nullish(),
			InvoiceDueDate: z.json().nullish(),
			InvocieNumber: z.json().nullish(),
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Payments: z.array(z.json()).nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
			Paid: numeric.nullish(),
		})
		.nullish(),
	CreditNote: z
		.looseObject({
			CreditNoteNumber: z.string().nullish(),
			CreditNoteDate: z.json().nullish(),
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Refunds: z.array(z.json()).nullish(),
			Unstock: z
				.looseObject({
					Status: z.string().nullish(),
					Lines: z.array(z.json()).nullish(),
				})
				.nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	ManualJournals: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	AdditionalAttributes: z
		.looseObject({
			AdditionalAttribute1: z.string().nullish(),
			AdditionalAttribute2: z.string().nullish(),
			AdditionalAttribute3: z.string().nullish(),
			AdditionalAttribute4: z.string().nullish(),
			AdditionalAttribute5: z.string().nullish(),
			AdditionalAttribute6: z.string().nullish(),
			AdditionalAttribute7: z.string().nullish(),
			AdditionalAttribute8: z.string().nullish(),
			AdditionalAttribute9: z.string().nullish(),
			AdditionalAttribute10: z.string().nullish(),
		})
		.nullish(),
	Attachments: z.array(z.json()).nullish(),
	InventoryMovements: z.array(z.json()).nullish(),
});
const purchasesGetOrderOutput = z.looseObject({
	TaskID: z.string().nullish(),
	CombineAdditionalCharges: z.boolean().nullish(),
	Memo: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRule: z.string().nullish(),
				SupplierSKU: z.string().nullish(),
				Comment: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	AdditionalCharges: z
		.array(
			z.looseObject({
				Description: z.string().nullish(),
				Reference: z.string().nullish(),
				Price: numeric.nullish(),
				Quantity: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				TaxRule: z.string().nullish(),
			}),
		)
		.nullish(),
	TotalBeforeTax: numeric.nullish(),
	Tax: numeric.nullish(),
	Total: numeric.nullish(),
});
const purchasesSaveOrderDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	CombineAdditionalCharges: z.boolean().nullish(),
	Memo: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRule: z.string().nullish(),
				SupplierSKU: z.string().nullish(),
				Comment: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	AdditionalCharges: z
		.array(
			z.looseObject({
				Description: z.string().nullish(),
				Reference: z.string().nullish(),
				Price: numeric.nullish(),
				Quantity: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				TaxRule: z.string().nullish(),
			}),
		)
		.nullish(),
	TotalBeforeTax: numeric.nullish(),
	Tax: numeric.nullish(),
	Total: numeric.nullish(),
});
const purchasesSaveOrderOutput = z.looseObject({
	TaskID: z.string().nullish(),
	CombineAdditionalCharges: z.boolean().nullish(),
	Memo: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRule: z.string().nullish(),
				SupplierSKU: z.string().nullish(),
				Comment: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	AdditionalCharges: z
		.array(
			z.looseObject({
				Description: z.string().nullish(),
				Reference: z.string().nullish(),
				Price: numeric.nullish(),
				Quantity: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				TaxRule: z.string().nullish(),
			}),
		)
		.nullish(),
	TotalBeforeTax: numeric.nullish(),
	Tax: numeric.nullish(),
	Total: numeric.nullish(),
});
const purchasesGetReceiptsOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				Date: z.string().nullish(),
				Quantity: numeric.nullish(),
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Location: z.string().nullish(),
				LocationID: z.string().nullish(),
				Received: z.boolean().nullish(),
				BatchSN: z.string().nullish(),
				SupplierSKU: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				CardID: z.string().nullish(),
			}),
		)
		.nullish(),
});
const purchasesSaveReceiptDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				Date: z.string().nullish(),
				Quantity: numeric.nullish(),
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Location: z.string().nullish(),
				LocationID: z.string().nullish(),
				Received: z.boolean().nullish(),
				BatchSN: z.string().nullish(),
				SupplierSKU: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				CardID: z.string().nullish(),
			}),
		)
		.nullish(),
});
const purchasesSaveReceiptOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				Date: z.string().nullish(),
				Quantity: numeric.nullish(),
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Location: z.string().nullish(),
				LocationID: z.string().nullish(),
				Received: z.boolean().nullish(),
				BatchSN: z.string().nullish(),
				SupplierSKU: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				CardID: z.string().nullish(),
			}),
		)
		.nullish(),
});
const purchasesGetInvoicesOutput = z.looseObject({
	TaskID: z.string().nullish(),
	CombineAdditionalCharges: z.boolean().nullish(),
	InvoiceDate: z.string().nullish(),
	InvoiceDueDate: z.string().nullish(),
	InvoiceNumber: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Account: z.string().nullish(),
				Comment: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	AdditionalCharges: z
		.array(
			z.looseObject({
				Description: z.string().nullish(),
				Reference: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Account: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	TotalBeforeTax: numeric.nullish(),
	Tax: numeric.nullish(),
	Total: numeric.nullish(),
	InvoiceTotalAmount: numeric.nullish(),
	InvoiceTotalTaxAmount: numeric.nullish(),
});
const purchasesSaveInvoiceDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	CombineAdditionalCharges: z.boolean().nullish(),
	InvoiceDate: z.string().nullish(),
	InvoiceDueDate: z.string().nullish(),
	InvoiceNumber: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Account: z.string().nullish(),
				Comment: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	AdditionalCharges: z
		.array(
			z.looseObject({
				Description: z.string().nullish(),
				Reference: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Account: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	TotalBeforeTax: numeric.nullish(),
	Tax: numeric.nullish(),
	Total: numeric.nullish(),
	InvoiceTotalAmount: numeric.nullish(),
	InvoiceTotalTaxAmount: numeric.nullish(),
});
const purchasesSaveInvoiceOutput = z.looseObject({
	TaskID: z.string().nullish(),
	CombineAdditionalCharges: z.boolean().nullish(),
	InvoiceDate: z.string().nullish(),
	InvoiceDueDate: z.string().nullish(),
	InvoiceNumber: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Account: z.string().nullish(),
				Comment: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	AdditionalCharges: z
		.array(
			z.looseObject({
				Description: z.string().nullish(),
				Reference: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Account: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	TotalBeforeTax: numeric.nullish(),
	Tax: numeric.nullish(),
	Total: numeric.nullish(),
	InvoiceTotalAmount: numeric.nullish(),
	InvoiceTotalTaxAmount: numeric.nullish(),
});
const purchasesGetCreditNotesOutput = z.looseObject({
	TaskID: z.string().nullish(),
	CombineAdditionalCharges: z.boolean().nullish(),
	CreditNoteNumber: z.string().nullish(),
	CreditNoteDate: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Account: z.string().nullish(),
				Comment: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	AdditionalCharges: z
		.array(
			z.looseObject({
				Description: z.string().nullish(),
				Reference: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Account: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	Unstock: z
		.array(
			z.looseObject({
				CardID: z.string().nullish(),
				Date: z.string().nullish(),
				Quantity: numeric.nullish(),
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Location: z.string().nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
			}),
		)
		.nullish(),
	TotalBeforeTax: numeric.nullish(),
	Tax: numeric.nullish(),
	Total: numeric.nullish(),
});
const purchasesSaveCreditNoteDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	CombineAdditionalCharges: z.boolean().nullish(),
	CreditNoteNumber: z.string().nullish(),
	CreditNoteDate: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Account: z.string().nullish(),
				Comment: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	AdditionalCharges: z
		.array(
			z.looseObject({
				Description: z.string().nullish(),
				Reference: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Account: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	Unstock: z
		.array(
			z.looseObject({
				CardID: z.string().nullish(),
				Date: z.string().nullish(),
				Quantity: numeric.nullish(),
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Location: z.string().nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
			}),
		)
		.nullish(),
	TotalBeforeTax: numeric.nullish(),
	Tax: numeric.nullish(),
	Total: numeric.nullish(),
});
const purchasesSaveCreditNoteOutput = z.looseObject({
	TaskID: z.string().nullish(),
	CombineAdditionalCharges: z.boolean().nullish(),
	CreditNoteNumber: z.string().nullish(),
	CreditNoteDate: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Account: z.string().nullish(),
				Comment: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	AdditionalCharges: z
		.array(
			z.looseObject({
				Description: z.string().nullish(),
				Reference: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRule: z.string().nullish(),
				Account: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	Unstock: z
		.array(
			z.looseObject({
				CardID: z.string().nullish(),
				Date: z.string().nullish(),
				Quantity: numeric.nullish(),
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				Name: z.string().nullish(),
				Location: z.string().nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
			}),
		)
		.nullish(),
	TotalBeforeTax: numeric.nullish(),
	Tax: numeric.nullish(),
	Total: numeric.nullish(),
});
const purchasePaymentsListOutput = z.array(
	z.looseObject({
		TaskID: z.string().nullish(),
		ID: z.string().nullish(),
		Type: z.string().nullish(),
		Reference: z.string().nullish(),
		Amount: numeric.nullish(),
		DatePaid: z.string().nullish(),
		Account: z.string().nullish(),
		CurrencyRate: numeric.nullish(),
		DateCreated: z.string().nullish(),
		DepositID: z.json().nullish(),
	}),
);
const purchasePaymentsCreateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	ID: z.string().nullish(),
	Type: z.string().nullish(),
	Reference: z.string().nullish(),
	Amount: numeric.nullish(),
	DatePaid: z.string().nullish(),
	Account: z.string().nullish(),
	CurrencyRate: numeric.nullish(),
	DateCreated: z.string().nullish(),
	DepositID: z.json().nullish(),
});
const purchasePaymentsUpdateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	ID: z.string().nullish(),
	Type: z.string().nullish(),
	Reference: z.string().nullish(),
	Amount: numeric.nullish(),
	DatePaid: z.string().nullish(),
	Account: z.string().nullish(),
	CurrencyRate: numeric.nullish(),
	DateCreated: z.string().nullish(),
});
const purchasePaymentsDeleteOutput = z.looseObject({
	Success: z.boolean().nullish(),
});
const purchaseJournalsGetOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				Reference: z.string().nullish(),
				Amount: numeric.nullish(),
				Date: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
				IsSystem: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const purchaseJournalsSaveDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				Reference: z.string().nullish(),
				Amount: numeric.nullish(),
				Date: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
				IsSystem: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const purchaseJournalsSaveOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				Reference: z.string().nullish(),
				Amount: numeric.nullish(),
				Date: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
				IsSystem: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const purchasesListAttachmentsOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				ContentType: z.string().nullish(),
				FileName: z.string().nullish(),
				DownloadUrl: z.string().nullish(),
			}),
		)
		.nullish(),
});
const purchasesDeleteAttachmentOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				ContentType: z.string().nullish(),
				FileName: z.string().nullish(),
				DownloadUrl: z.string().nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchasesGetOutput = z.looseObject({
	ID: z.string().nullish(),
	SupplierID: z.string().nullish(),
	Supplier: z.string().nullish(),
	Contact: z.string().nullish(),
	Phone: z.string().nullish(),
	InventoryAccount: z.string().nullish(),
	BlindReceipt: z.boolean().nullish(),
	Approach: z.string().nullish(),
	BillingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
		})
		.nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	BaseCurrency: z.string().nullish(),
	SupplierCurrency: z.string().nullish(),
	TaxRule: z.string().nullish(),
	TaxCalculation: z.string().nullish(),
	Terms: z.string().nullish(),
	RequiredBy: z.json().nullish(),
	Location: z.string().nullish(),
	Note: z.string().nullish(),
	OrderNumber: z.string().nullish(),
	Type: z.string().nullish(),
	CombinedInvoiceStatus: z.string().nullish(),
	CombinedReceivingStatus: z.string().nullish(),
	CombinedPaymentStatus: z.string().nullish(),
	IsServiceOnly: z.boolean().nullish(),
	OrderDate: z.string().nullish(),
	Status: z.string().nullish(),
	RelatedDropShipSaleTask: z.json().nullish(),
	CurrencyRate: numeric.nullish(),
	LastUpdatedDate: z.string().nullish(),
	Order: z
		.looseObject({
			Memo: z.string().nullish(),
			Status: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						Name: z.string().nullish(),
						Quantity: numeric.nullish(),
						Price: numeric.nullish(),
						Discount: numeric.nullish(),
						Tax: numeric.nullish(),
						TaxRule: z.string().nullish(),
						SupplierSKU: z.string().nullish(),
						Comment: z.string().nullish(),
						Total: numeric.nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.string().nullish(),
						ProductCustomField2: z.string().nullish(),
						ProductCustomField3: z.string().nullish(),
						ProductCustomField4: z.string().nullish(),
						ProductCustomField5: z.string().nullish(),
						ProductCustomField6: z.string().nullish(),
						ProductCustomField7: z.string().nullish(),
						ProductCustomField8: z.string().nullish(),
						ProductCustomField9: z.string().nullish(),
						ProductCustomField10: z.string().nullish(),
					}),
				)
				.nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Prepayments: z.array(z.json()).nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	StockReceived: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Date: z.string().nullish(),
							Quantity: numeric.nullish(),
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Location: z.json().nullish(),
							LocationID: z.json().nullish(),
							Received: z.boolean().nullish(),
							BatchSN: z.string().nullish(),
							SupplierSKU: z.string().nullish(),
							ExpiryDate: z.json().nullish(),
							CardID: z.string().nullish(),
							ProductLength: numeric.nullish(),
							ProductWidth: numeric.nullish(),
							ProductHeight: numeric.nullish(),
							ProductWeight: numeric.nullish(),
							WeightUnits: z.string().nullish(),
							DimensionsUnits: z.string().nullish(),
							ProductCustomField1: z.string().nullish(),
							ProductCustomField2: z.string().nullish(),
							ProductCustomField3: z.string().nullish(),
							ProductCustomField4: z.string().nullish(),
							ProductCustomField5: z.string().nullish(),
							ProductCustomField6: z.string().nullish(),
							ProductCustomField7: z.string().nullish(),
							ProductCustomField8: z.string().nullish(),
							ProductCustomField9: z.string().nullish(),
							ProductCustomField10: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	PutAway: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Date: z.string().nullish(),
							Quantity: numeric.nullish(),
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Location: z.string().nullish(),
							LocationID: z.string().nullish(),
							Received: z.boolean().nullish(),
							BatchSN: z.json().nullish(),
							SupplierSKU: z.string().nullish(),
							ExpiryDate: z.json().nullish(),
							CardID: z.string().nullish(),
							ProductLength: numeric.nullish(),
							ProductWidth: numeric.nullish(),
							ProductHeight: numeric.nullish(),
							ProductWeight: numeric.nullish(),
							WeightUnits: z.string().nullish(),
							DimensionsUnits: z.string().nullish(),
							ProductCustomField1: z.string().nullish(),
							ProductCustomField2: z.string().nullish(),
							ProductCustomField3: z.string().nullish(),
							ProductCustomField4: z.string().nullish(),
							ProductCustomField5: z.string().nullish(),
							ProductCustomField6: z.string().nullish(),
							ProductCustomField7: z.string().nullish(),
							ProductCustomField8: z.string().nullish(),
							ProductCustomField9: z.string().nullish(),
							ProductCustomField10: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	Invoice: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				InvoiceNumber: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							Total: numeric.nullish(),
							ProductLength: numeric.nullish(),
							ProductWidth: numeric.nullish(),
							ProductHeight: numeric.nullish(),
							ProductWeight: numeric.nullish(),
							WeightUnits: z.string().nullish(),
							DimensionsUnits: z.string().nullish(),
							ProductCustomField1: z.string().nullish(),
							ProductCustomField2: z.string().nullish(),
							ProductCustomField3: z.string().nullish(),
							ProductCustomField4: z.string().nullish(),
							ProductCustomField5: z.string().nullish(),
							ProductCustomField6: z.string().nullish(),
							ProductCustomField7: z.string().nullish(),
							ProductCustomField8: z.string().nullish(),
							ProductCustomField9: z.string().nullish(),
							ProductCustomField10: z.string().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				Payments: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							DatePaid: z.string().nullish(),
							Account: z.string().nullish(),
							CurrencyRate: numeric.nullish(),
							DateCreated: z.string().nullish(),
						}),
					)
					.nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				Paid: numeric.nullish(),
			}),
		)
		.nullish(),
	CreditNote: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteDate: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							Total: numeric.nullish(),
							ProductLength: numeric.nullish(),
							ProductWidth: numeric.nullish(),
							ProductHeight: numeric.nullish(),
							ProductWeight: numeric.nullish(),
							WeightUnits: z.string().nullish(),
							DimensionsUnits: z.string().nullish(),
							ProductCustomField1: z.string().nullish(),
							ProductCustomField2: z.string().nullish(),
							ProductCustomField3: z.string().nullish(),
							ProductCustomField4: z.string().nullish(),
							ProductCustomField5: z.string().nullish(),
							ProductCustomField6: z.string().nullish(),
							ProductCustomField7: z.string().nullish(),
							ProductCustomField8: z.string().nullish(),
							ProductCustomField9: z.string().nullish(),
							ProductCustomField10: z.string().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				Refunds: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							DatePaid: z.string().nullish(),
							Account: z.string().nullish(),
							CurrencyRate: numeric.nullish(),
							DateCreated: z.string().nullish(),
						}),
					)
					.nullish(),
				Unstock: z
					.array(
						z.looseObject({
							CardID: z.string().nullish(),
							Date: z.string().nullish(),
							Quantity: numeric.nullish(),
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Location: z.string().nullish(),
							BatchSN: z.json().nullish(),
							ExpiryDate: z.json().nullish(),
							ProductLength: numeric.nullish(),
							ProductWidth: numeric.nullish(),
							ProductHeight: numeric.nullish(),
							ProductWeight: numeric.nullish(),
							WeightUnits: z.string().nullish(),
							DimensionsUnits: z.string().nullish(),
							ProductCustomField1: z.string().nullish(),
							ProductCustomField2: z.string().nullish(),
							ProductCustomField3: z.string().nullish(),
							ProductCustomField4: z.string().nullish(),
							ProductCustomField5: z.string().nullish(),
							ProductCustomField6: z.string().nullish(),
							ProductCustomField7: z.string().nullish(),
							ProductCustomField8: z.string().nullish(),
							ProductCustomField9: z.string().nullish(),
							ProductCustomField10: z.string().nullish(),
						}),
					)
					.nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	ManualJournals: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							Date: z.string().nullish(),
							Debit: z.string().nullish(),
							Credit: z.string().nullish(),
							IsSystem: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	AdditionalAttributes: z
		.looseObject({
			AdditionalAttribute1: z.string().nullish(),
			AdditionalAttribute2: z.string().nullish(),
			AdditionalAttribute3: z.string().nullish(),
			AdditionalAttribute4: z.string().nullish(),
			AdditionalAttribute5: z.string().nullish(),
			AdditionalAttribute6: z.string().nullish(),
			AdditionalAttribute7: z.string().nullish(),
			AdditionalAttribute8: z.string().nullish(),
			AdditionalAttribute9: z.string().nullish(),
			AdditionalAttribute10: z.string().nullish(),
		})
		.nullish(),
	Attachments: z.array(z.json()).nullish(),
	InventoryMovements: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				ProductID: z.string().nullish(),
				Date: z.string().nullish(),
				COGS: numeric.nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.string().nullish(),
				ProductCustomField2: z.string().nullish(),
				ProductCustomField3: z.string().nullish(),
				ProductCustomField4: z.string().nullish(),
				ProductCustomField5: z.string().nullish(),
				ProductCustomField6: z.string().nullish(),
				ProductCustomField7: z.string().nullish(),
				ProductCustomField8: z.string().nullish(),
				ProductCustomField9: z.string().nullish(),
				ProductCustomField10: z.string().nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchasesCreateOutput = z.looseObject({
	ID: z.string().nullish(),
	SupplierID: z.string().nullish(),
	Supplier: z.string().nullish(),
	Contact: z.string().nullish(),
	Phone: z.json().nullish(),
	InventoryAccount: z.string().nullish(),
	BlindReceipt: z.boolean().nullish(),
	Approach: z.string().nullish(),
	BillingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.json().nullish(),
			Line2: z.json().nullish(),
			City: z.json().nullish(),
			State: z.json().nullish(),
			Postcode: z.json().nullish(),
			Country: z.json().nullish(),
		})
		.nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	BaseCurrency: z.string().nullish(),
	SupplierCurrency: z.string().nullish(),
	TaxRule: z.string().nullish(),
	TaxCalculation: z.string().nullish(),
	Terms: z.string().nullish(),
	RequiredBy: z.json().nullish(),
	Location: z.string().nullish(),
	Note: z.string().nullish(),
	OrderNumber: z.string().nullish(),
	Type: z.string().nullish(),
	CombinedInvoiceStatus: z.string().nullish(),
	CombinedReceivingStatus: z.string().nullish(),
	CombinedPaymentStatus: z.string().nullish(),
	IsServiceOnly: z.boolean().nullish(),
	OrderDate: z.string().nullish(),
	Status: z.string().nullish(),
	RelatedDropShipSaleTask: z.json().nullish(),
	CurrencyRate: numeric.nullish(),
	LastUpdatedDate: z.string().nullish(),
	Order: z
		.looseObject({
			Memo: z.string().nullish(),
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Prepayments: z.array(z.json()).nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	StockReceived: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
	PutAway: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
	Invoice: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				InvoiceDate: z.json().nullish(),
				InvoiceDueDate: z.json().nullish(),
				InvoiceNumber: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				Payments: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				Paid: numeric.nullish(),
			}),
		)
		.nullish(),
	CreditNote: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteDate: z.json().nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				Refunds: z.array(z.json()).nullish(),
				Unstock: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	ManualJournals: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
	AdditionalAttributes: z
		.looseObject({
			AdditionalAttribute1: z.string().nullish(),
			AdditionalAttribute2: z.string().nullish(),
			AdditionalAttribute3: z.string().nullish(),
			AdditionalAttribute4: z.string().nullish(),
			AdditionalAttribute5: z.string().nullish(),
			AdditionalAttribute6: z.string().nullish(),
			AdditionalAttribute7: z.string().nullish(),
			AdditionalAttribute8: z.string().nullish(),
			AdditionalAttribute9: z.string().nullish(),
			AdditionalAttribute10: z.string().nullish(),
		})
		.nullish(),
	Attachments: z.array(z.json()).nullish(),
	InventoryMovements: z.array(z.json()).nullish(),
});
const advancedPurchasesUpdateOutput = z.looseObject({
	ID: z.string().nullish(),
	SupplierID: z.string().nullish(),
	Supplier: z.string().nullish(),
	Contact: z.string().nullish(),
	Phone: z.string().nullish(),
	InventoryAccount: z.string().nullish(),
	BlindReceipt: z.boolean().nullish(),
	Approach: z.string().nullish(),
	BillingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.json().nullish(),
			Line2: z.json().nullish(),
			City: z.json().nullish(),
			State: z.json().nullish(),
			Postcode: z.json().nullish(),
			Country: z.json().nullish(),
		})
		.nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	BaseCurrency: z.string().nullish(),
	SupplierCurrency: z.string().nullish(),
	TaxRule: z.string().nullish(),
	TaxCalculation: z.string().nullish(),
	Terms: z.string().nullish(),
	RequiredBy: z.json().nullish(),
	Location: z.string().nullish(),
	Note: z.string().nullish(),
	OrderNumber: z.string().nullish(),
	Type: z.string().nullish(),
	CombinedInvoiceStatus: z.string().nullish(),
	CombinedReceivingStatus: z.string().nullish(),
	CombinedPaymentStatus: z.string().nullish(),
	IsServiceOnly: z.boolean().nullish(),
	OrderDate: z.string().nullish(),
	Status: z.string().nullish(),
	RelatedDropShipSaleTask: z.json().nullish(),
	CurrencyRate: numeric.nullish(),
	LastUpdatedDate: z.string().nullish(),
	Order: z
		.looseObject({
			Memo: z.string().nullish(),
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Prepayments: z.array(z.json()).nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	StockReceived: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
	PutAway: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
	Invoice: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				InvoiceDate: z.json().nullish(),
				InvoiceDueDate: z.json().nullish(),
				InvoiceNumber: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				Payments: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				Paid: numeric.nullish(),
			}),
		)
		.nullish(),
	CreditNote: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteDate: z.json().nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				Refunds: z.array(z.json()).nullish(),
				Unstock: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	ManualJournals: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
	AdditionalAttributes: z
		.looseObject({
			AdditionalAttribute1: z.string().nullish(),
			AdditionalAttribute2: z.string().nullish(),
			AdditionalAttribute3: z.string().nullish(),
			AdditionalAttribute4: z.string().nullish(),
			AdditionalAttribute5: z.string().nullish(),
			AdditionalAttribute6: z.string().nullish(),
			AdditionalAttribute7: z.string().nullish(),
			AdditionalAttribute8: z.string().nullish(),
			AdditionalAttribute9: z.string().nullish(),
			AdditionalAttribute10: z.string().nullish(),
		})
		.nullish(),
	Attachments: z.array(z.json()).nullish(),
	InventoryMovements: z.array(z.json()).nullish(),
});
const advancedPurchasesVoidOutput = z.looseObject({
	ID: z.string().nullish(),
	SupplierID: z.string().nullish(),
	Supplier: z.string().nullish(),
	Contact: z.string().nullish(),
	Phone: z.string().nullish(),
	InventoryAccount: z.string().nullish(),
	BlindReceipt: z.boolean().nullish(),
	Approach: z.string().nullish(),
	BillingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.json().nullish(),
			Line2: z.json().nullish(),
			City: z.json().nullish(),
			State: z.json().nullish(),
			Postcode: z.json().nullish(),
			Country: z.json().nullish(),
		})
		.nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	BaseCurrency: z.string().nullish(),
	SupplierCurrency: z.string().nullish(),
	TaxRule: z.string().nullish(),
	TaxCalculation: z.string().nullish(),
	Terms: z.string().nullish(),
	RequiredBy: z.json().nullish(),
	Location: z.string().nullish(),
	Note: z.string().nullish(),
	OrderNumber: z.string().nullish(),
	Type: z.string().nullish(),
	CombinedInvoiceStatus: z.string().nullish(),
	CombinedReceivingStatus: z.string().nullish(),
	CombinedPaymentStatus: z.string().nullish(),
	IsServiceOnly: z.boolean().nullish(),
	OrderDate: z.string().nullish(),
	Status: z.string().nullish(),
	RelatedDropShipSaleTask: z.json().nullish(),
	CurrencyRate: numeric.nullish(),
	LastUpdatedDate: z.string().nullish(),
	Order: z
		.looseObject({
			Memo: z.string().nullish(),
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Prepayments: z.array(z.json()).nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	StockReceived: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
	PutAway: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
	Invoice: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				InvoiceDate: z.json().nullish(),
				InvoiceDueDate: z.json().nullish(),
				InvoiceNumber: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				Payments: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				Paid: numeric.nullish(),
			}),
		)
		.nullish(),
	CreditNote: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteDate: z.json().nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				Refunds: z.array(z.json()).nullish(),
				Unstock: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	ManualJournals: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
	AdditionalAttributes: z
		.looseObject({
			AdditionalAttribute1: z.string().nullish(),
			AdditionalAttribute2: z.string().nullish(),
			AdditionalAttribute3: z.string().nullish(),
			AdditionalAttribute4: z.string().nullish(),
			AdditionalAttribute5: z.string().nullish(),
			AdditionalAttribute6: z.string().nullish(),
			AdditionalAttribute7: z.string().nullish(),
			AdditionalAttribute8: z.string().nullish(),
			AdditionalAttribute9: z.string().nullish(),
			AdditionalAttribute10: z.string().nullish(),
		})
		.nullish(),
	Attachments: z.array(z.json()).nullish(),
	InventoryMovements: z.array(z.json()).nullish(),
});
const advancedPurchasesUndoOutput = z.looseObject({
	ID: z.string().nullish(),
	SupplierID: z.string().nullish(),
	Supplier: z.string().nullish(),
	Contact: z.string().nullish(),
	Phone: z.string().nullish(),
	InventoryAccount: z.string().nullish(),
	BlindReceipt: z.boolean().nullish(),
	Approach: z.string().nullish(),
	BillingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.json().nullish(),
			Line2: z.json().nullish(),
			City: z.json().nullish(),
			State: z.json().nullish(),
			Postcode: z.json().nullish(),
			Country: z.json().nullish(),
		})
		.nullish(),
	ShippingAddress: z
		.looseObject({
			DisplayAddressLine1: z.string().nullish(),
			DisplayAddressLine2: z.string().nullish(),
			Line1: z.string().nullish(),
			Line2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			Postcode: z.string().nullish(),
			Country: z.string().nullish(),
			ShipToOther: z.boolean().nullish(),
		})
		.nullish(),
	BaseCurrency: z.string().nullish(),
	SupplierCurrency: z.string().nullish(),
	TaxRule: z.string().nullish(),
	TaxCalculation: z.string().nullish(),
	Terms: z.string().nullish(),
	RequiredBy: z.json().nullish(),
	Location: z.string().nullish(),
	Note: z.string().nullish(),
	OrderNumber: z.string().nullish(),
	Type: z.string().nullish(),
	CombinedInvoiceStatus: z.string().nullish(),
	CombinedReceivingStatus: z.string().nullish(),
	CombinedPaymentStatus: z.string().nullish(),
	IsServiceOnly: z.boolean().nullish(),
	OrderDate: z.string().nullish(),
	Status: z.string().nullish(),
	RelatedDropShipSaleTask: z.json().nullish(),
	CurrencyRate: numeric.nullish(),
	LastUpdatedDate: z.string().nullish(),
	Order: z
		.looseObject({
			Memo: z.string().nullish(),
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
			AdditionalCharges: z.array(z.json()).nullish(),
			Prepayments: z.array(z.json()).nullish(),
			TotalBeforeTax: numeric.nullish(),
			Tax: numeric.nullish(),
			Total: numeric.nullish(),
		})
		.nullish(),
	StockReceived: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
	PutAway: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
	Invoice: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				InvoiceDate: z.json().nullish(),
				InvoiceDueDate: z.json().nullish(),
				InvoiceNumber: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				Payments: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				Paid: numeric.nullish(),
			}),
		)
		.nullish(),
	CreditNote: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteDate: z.json().nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				Refunds: z.array(z.json()).nullish(),
				Unstock: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	ManualJournals: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InvoicingAndReceivingNumber: numeric.nullish(),
				Status: z.string().nullish(),
				Lines: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
	AdditionalAttributes: z
		.looseObject({
			AdditionalAttribute1: z.string().nullish(),
			AdditionalAttribute2: z.string().nullish(),
			AdditionalAttribute3: z.string().nullish(),
			AdditionalAttribute4: z.string().nullish(),
			AdditionalAttribute5: z.string().nullish(),
			AdditionalAttribute6: z.string().nullish(),
			AdditionalAttribute7: z.string().nullish(),
			AdditionalAttribute8: z.string().nullish(),
			AdditionalAttribute9: z.string().nullish(),
			AdditionalAttribute10: z.string().nullish(),
		})
		.nullish(),
	Attachments: z.array(z.json()).nullish(),
	InventoryMovements: z.array(z.json()).nullish(),
});
const advancedPurchasesGetReceiptsOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	StockReceiving: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Date: z.string().nullish(),
							Quantity: numeric.nullish(),
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							LocationID: z.json().nullish(),
							Location: z.json().nullish(),
							Received: z.boolean().nullish(),
							BatchSN: z.string().nullish(),
							SupplierSKU: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchasesSaveReceiptDraftOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	StockReceiving: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Date: z.string().nullish(),
							Quantity: numeric.nullish(),
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							LocationID: z.json().nullish(),
							Location: z.json().nullish(),
							Received: z.boolean().nullish(),
							BatchSN: z.string().nullish(),
							SupplierSKU: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchasesSaveReceiptOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	StockReceiving: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Date: z.string().nullish(),
							Quantity: numeric.nullish(),
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							LocationID: z.json().nullish(),
							Location: z.json().nullish(),
							Received: z.boolean().nullish(),
							BatchSN: z.string().nullish(),
							SupplierSKU: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchasesGetInvoicesOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	Invoices: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				InvoiceNumber: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							Total: numeric.nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				InvoiceTotalAmount: numeric.nullish(),
				InvoiceTotalTaxAmount: numeric.nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchasesSaveInvoiceDraftOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	Invoices: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				InvoiceNumber: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							Total: numeric.nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				InvoiceTotalAmount: numeric.nullish(),
				InvoiceTotalTaxAmount: numeric.nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchasesSaveInvoiceOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	Invoices: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				InvoiceNumber: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							Total: numeric.nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				InvoiceTotalAmount: numeric.nullish(),
				InvoiceTotalTaxAmount: numeric.nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchasesGetCreditNotesOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	CreditNotes: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				CreditNoteDate: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							Total: numeric.nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Reference: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Total: numeric.nullish(),
						}),
					)
					.nullish(),
				Unstock: z
					.array(
						z.looseObject({
							CardID: z.string().nullish(),
							Date: z.string().nullish(),
							Quantity: numeric.nullish(),
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Location: z.string().nullish(),
							BatchSN: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchasesSaveCreditNoteDraftOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	CreditNotes: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				CreditNoteDate: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							Total: numeric.nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Reference: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Total: numeric.nullish(),
						}),
					)
					.nullish(),
				Unstock: z
					.array(
						z.looseObject({
							CardID: z.string().nullish(),
							Date: z.string().nullish(),
							Quantity: numeric.nullish(),
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Location: z.string().nullish(),
							BatchSN: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchasesSaveCreditNoteOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	CreditNotes: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				CreditNoteDate: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							Total: numeric.nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							Description: z.string().nullish(),
							Reference: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Total: numeric.nullish(),
						}),
					)
					.nullish(),
				Unstock: z
					.array(
						z.looseObject({
							CardID: z.string().nullish(),
							Date: z.string().nullish(),
							Quantity: numeric.nullish(),
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Location: z.string().nullish(),
							BatchSN: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchasesUpdateReceiptOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	StockReceiving: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Date: z.string().nullish(),
							Quantity: numeric.nullish(),
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							LocationID: z.json().nullish(),
							Location: z.json().nullish(),
							Received: z.boolean().nullish(),
							BatchSN: z.string().nullish(),
							SupplierSKU: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const purchaseReceiptsVoidOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	StockReceiving: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Date: z.string().nullish(),
							Quantity: numeric.nullish(),
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							LocationID: z.json().nullish(),
							Location: z.json().nullish(),
							Received: z.boolean().nullish(),
							BatchSN: z.string().nullish(),
							SupplierSKU: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const purchaseReceiptsUndoOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	StockReceiving: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Date: z.string().nullish(),
							Quantity: numeric.nullish(),
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							LocationID: z.json().nullish(),
							Location: z.json().nullish(),
							Received: z.boolean().nullish(),
							BatchSN: z.string().nullish(),
							SupplierSKU: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const purchaseInvoicesVoidOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	Invoices: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				InvoiceNumber: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							Total: numeric.nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				InvoiceTotalAmount: numeric.nullish(),
				InvoiceTotalTaxAmount: numeric.nullish(),
			}),
		)
		.nullish(),
});
const purchaseInvoicesUndoOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	Invoices: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				InvoiceDate: z.string().nullish(),
				InvoiceDueDate: z.string().nullish(),
				InvoiceNumber: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							Total: numeric.nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
				InvoiceTotalAmount: numeric.nullish(),
				InvoiceTotalTaxAmount: numeric.nullish(),
			}),
		)
		.nullish(),
});
const purchaseCreditNotesDeleteOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	CreditNotes: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				CombineAdditionalCharges: z.boolean().nullish(),
				CreditNoteNumber: z.string().nullish(),
				CreditNoteInvoiceNumber: z.string().nullish(),
				CreditNoteDate: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							TaxRule: z.string().nullish(),
							Account: z.string().nullish(),
							Comment: z.string().nullish(),
							Total: numeric.nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z.array(z.json()).nullish(),
				Unstock: z
					.array(
						z.looseObject({
							CardID: z.string().nullish(),
							Date: z.string().nullish(),
							Quantity: numeric.nullish(),
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							Location: z.string().nullish(),
							BatchSN: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
				TotalBeforeTax: numeric.nullish(),
				Tax: numeric.nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchasesGetPutAwayOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	PutAway: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Date: z.string().nullish(),
							Quantity: numeric.nullish(),
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							LocationID: z.string().nullish(),
							Location: z.string().nullish(),
							Received: z.boolean().nullish(),
							BatchSN: z.string().nullish(),
							SupplierSKU: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchasesSavePutAwayDraftOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	PutAway: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Date: z.string().nullish(),
							Quantity: numeric.nullish(),
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							LocationID: z.string().nullish(),
							Location: z.string().nullish(),
							Received: z.boolean().nullish(),
							BatchSN: z.string().nullish(),
							SupplierSKU: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchasesSavePutAwayOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	PutAway: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Date: z.string().nullish(),
							Quantity: numeric.nullish(),
							ProductID: z.string().nullish(),
							SKU: z.string().nullish(),
							Name: z.string().nullish(),
							LocationID: z.string().nullish(),
							Location: z.string().nullish(),
							Received: z.boolean().nullish(),
							BatchSN: z.string().nullish(),
							SupplierSKU: z.string().nullish(),
							ExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchasePaymentsListOutput = z.array(
	z.looseObject({
		PurchaseID: z.string().nullish(),
		TaskID: z.string().nullish(),
		ID: z.string().nullish(),
		Type: z.string().nullish(),
		Reference: z.string().nullish(),
		Amount: numeric.nullish(),
		DatePaid: z.string().nullish(),
		Account: z.string().nullish(),
		CurrencyRate: numeric.nullish(),
		DateCreated: z.string().nullish(),
		DepositID: z.json().nullish(),
	}),
);
const advancedPurchasePaymentsCreateOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	TaskID: z.string().nullish(),
	ID: z.string().nullish(),
	Type: z.string().nullish(),
	Reference: z.string().nullish(),
	Amount: numeric.nullish(),
	DatePaid: z.string().nullish(),
	Account: z.string().nullish(),
	CurrencyRate: numeric.nullish(),
	DateCreated: z.string().nullish(),
	DepositID: z.json().nullish(),
});
const advancedPurchasePaymentsUpdateOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	TaskID: z.string().nullish(),
	ID: z.string().nullish(),
	Type: z.string().nullish(),
	Reference: z.string().nullish(),
	Amount: numeric.nullish(),
	DatePaid: z.string().nullish(),
	Account: z.string().nullish(),
	CurrencyRate: numeric.nullish(),
	DateCreated: z.string().nullish(),
});
const advancedPurchasePaymentsDeleteOutput = z.looseObject({
	Success: z.boolean().nullish(),
});
const advancedPurchaseJournalsGetOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	ManualJournals: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							Date: z.string().nullish(),
							Debit: z.string().nullish(),
							Credit: z.string().nullish(),
							IsSystem: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchaseJournalsSaveDraftOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	ManualJournals: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							Date: z.string().nullish(),
							Debit: z.string().nullish(),
							Credit: z.string().nullish(),
							IsSystem: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchaseJournalsSaveOutput = z.looseObject({
	PurchaseID: z.string().nullish(),
	ManualJournals: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							Date: z.string().nullish(),
							Debit: z.string().nullish(),
							Credit: z.string().nullish(),
							IsSystem: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const advancedPurchaseJournalsDeleteOutput = z.json();
const stockAdjustmentsListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	StockAdjustmentList: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				EffectiveDate: z.string().nullish(),
				StocktakeNumber: z.string().nullish(),
				Status: z.string().nullish(),
				Account: z.string().nullish(),
				Reference: z.string().nullish(),
				Comment: z.string().nullish(),
			}),
		)
		.nullish(),
});
const stockAdjustmentsGetOutput = z.looseObject({
	TaskID: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	StocktakeNumber: z.string().nullish(),
	Status: z.string().nullish(),
	Account: z.string().nullish(),
	Reference: z.string().nullish(),
	Comment: z.string().nullish(),
	ExistingStockLines: z.array(z.json()).nullish(),
	NewStockLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				Quantity: numeric.nullish(),
				UnitCost: numeric.nullish(),
				LocationID: z.string().nullish(),
				Location: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				ReceivedDate: z.string().nullish(),
				Comments: z.string().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.json().nullish(),
				ProductCustomField2: z.json().nullish(),
				ProductCustomField3: z.json().nullish(),
				ProductCustomField4: z.json().nullish(),
				ProductCustomField5: z.json().nullish(),
				ProductCustomField6: z.json().nullish(),
				ProductCustomField7: z.json().nullish(),
				ProductCustomField8: z.json().nullish(),
				ProductCustomField9: z.json().nullish(),
				ProductCustomField10: z.json().nullish(),
			}),
		)
		.nullish(),
	Transactions: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
				Amount: numeric.nullish(),
				EffectiveDate: z.string().nullish(),
			}),
		)
		.nullish(),
});
const stockAdjustmentsCreateDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	StocktakeNumber: z.string().nullish(),
	Status: z.string().nullish(),
	Account: z.string().nullish(),
	Reference: z.string().nullish(),
	Comment: z.string().nullish(),
	ExistingStockLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				QuantityOnHand: numeric.nullish(),
				Available: numeric.nullish(),
				Adjustment: numeric.nullish(),
				LocationID: z.string().nullish(),
				Location: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Comments: z.string().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				ProductCustomField1: z.json().nullish(),
				ProductCustomField2: z.json().nullish(),
				ProductCustomField3: z.json().nullish(),
				ProductCustomField4: z.json().nullish(),
				ProductCustomField5: z.json().nullish(),
				ProductCustomField6: z.json().nullish(),
				ProductCustomField7: z.json().nullish(),
				ProductCustomField8: z.json().nullish(),
				ProductCustomField9: z.json().nullish(),
				ProductCustomField10: z.json().nullish(),
			}),
		)
		.nullish(),
	NewStockLines: z.array(z.json()).nullish(),
	Transactions: z.array(z.json()).nullish(),
});
const stockAdjustmentsCreateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	StocktakeNumber: z.string().nullish(),
	Status: z.string().nullish(),
	Account: z.string().nullish(),
	Reference: z.string().nullish(),
	Comment: z.string().nullish(),
	ExistingStockLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				QuantityOnHand: numeric.nullish(),
				Available: numeric.nullish(),
				Adjustment: numeric.nullish(),
				LocationID: z.string().nullish(),
				Location: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Comments: z.string().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				ProductCustomField1: z.json().nullish(),
				ProductCustomField2: z.json().nullish(),
				ProductCustomField3: z.json().nullish(),
				ProductCustomField4: z.json().nullish(),
				ProductCustomField5: z.json().nullish(),
				ProductCustomField6: z.json().nullish(),
				ProductCustomField7: z.json().nullish(),
				ProductCustomField8: z.json().nullish(),
				ProductCustomField9: z.json().nullish(),
				ProductCustomField10: z.json().nullish(),
			}),
		)
		.nullish(),
	NewStockLines: z.array(z.json()).nullish(),
	Transactions: z.array(z.json()).nullish(),
});
const stockAdjustmentsUpdateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	StocktakeNumber: z.string().nullish(),
	Status: z.string().nullish(),
	Account: z.string().nullish(),
	Reference: z.string().nullish(),
	Comment: z.string().nullish(),
	ExistingStockLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				QuantityOnHand: numeric.nullish(),
				Available: numeric.nullish(),
				Adjustment: numeric.nullish(),
				LocationID: z.string().nullish(),
				Location: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Comments: z.string().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.json().nullish(),
				ProductCustomField2: z.json().nullish(),
				ProductCustomField3: z.json().nullish(),
				ProductCustomField4: z.json().nullish(),
				ProductCustomField5: z.json().nullish(),
				ProductCustomField6: z.json().nullish(),
				ProductCustomField7: z.json().nullish(),
				ProductCustomField8: z.json().nullish(),
				ProductCustomField9: z.json().nullish(),
				ProductCustomField10: z.json().nullish(),
			}),
		)
		.nullish(),
	NewStockLines: z.array(z.json()).nullish(),
	Transactions: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
				Amount: numeric.nullish(),
				EffectiveDate: z.string().nullish(),
			}),
		)
		.nullish(),
});
const stockAdjustmentsVoidOutput = z.looseObject({
	TaskID: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	StocktakeNumber: z.string().nullish(),
	Status: z.string().nullish(),
	Account: z.string().nullish(),
	Reference: z.string().nullish(),
	Comment: z.string().nullish(),
	ExistingStockLines: z.array(z.json()).nullish(),
	NewStockLines: z.array(z.json()).nullish(),
	Transactions: z.array(z.json()).nullish(),
});
const stockAdjustmentsUndoOutput = z.looseObject({
	TaskID: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	StocktakeNumber: z.string().nullish(),
	Status: z.string().nullish(),
	Account: z.string().nullish(),
	Reference: z.string().nullish(),
	Comment: z.string().nullish(),
	ExistingStockLines: z.array(z.json()).nullish(),
	NewStockLines: z.array(z.json()).nullish(),
	Transactions: z.array(z.json()).nullish(),
});
const stockTakesListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	StockAdjustmentList: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				EffectiveDate: z.string().nullish(),
				StocktakeNumber: z.string().nullish(),
				Status: z.string().nullish(),
				Account: z.string().nullish(),
				LocationID: z.string().nullish(),
				Location: z.string().nullish(),
				Tags: z.string().nullish(),
				PickZones: z.string().nullish(),
				StockLocators: z.string().nullish(),
				Categories: z.string().nullish(),
				Brands: z.string().nullish(),
				Bins: z.string().nullish(),
				Reference: z.string().nullish(),
				CreatedDate: z.string().nullish(),
				LastUpdatedDate: z.string().nullish(),
				LastUpdatedBy: z.string().nullish(),
			}),
		)
		.nullish(),
});
const stockTakesGetOutput = z.looseObject({
	TaskID: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	StocktakeNumber: z.string().nullish(),
	Status: z.string().nullish(),
	Account: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	Tags: z.array(z.string()).nullish(),
	PickZones: z.array(z.json()).nullish(),
	StockLocators: z.array(z.json()).nullish(),
	Categories: z
		.array(
			z.looseObject({ ID: z.string().nullish(), Name: z.string().nullish() }),
		)
		.nullish(),
	Brands: z.array(z.json()).nullish(),
	Bins: z.array(z.json()).nullish(),
	Reference: z.string().nullish(),
	NonZeroStockOnHandProducts: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				QuantityOnHand: numeric.nullish(),
				Available: numeric.nullish(),
				Adjustment: numeric.nullish(),
				LocationID: z.string().nullish(),
				Location: z.string().nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				Comments: z.json().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.json().nullish(),
				ProductCustomField2: z.json().nullish(),
				ProductCustomField3: z.json().nullish(),
				ProductCustomField4: z.json().nullish(),
				ProductCustomField5: z.json().nullish(),
				ProductCustomField6: z.json().nullish(),
				ProductCustomField7: z.json().nullish(),
				ProductCustomField8: z.json().nullish(),
				ProductCustomField9: z.json().nullish(),
				ProductCustomField10: z.json().nullish(),
				Image: z
					.looseObject({
						ID: z.string().nullish(),
						ContentType: z.string().nullish(),
						FileName: z.string().nullish(),
						DownloadUrl: z.string().nullish(),
					})
					.nullish(),
				Barcode: z.string().nullish(),
				StockLocator: z.string().nullish(),
				Unit: z.string().nullish(),
			}),
		)
		.nullish(),
	ZeroStockOnHandProducts: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				Quantity: numeric.nullish(),
				UnitCost: numeric.nullish(),
				LocationID: z.string().nullish(),
				Location: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				ReceivedDate: z.string().nullish(),
				Comments: z.string().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.json().nullish(),
				ProductCustomField2: z.json().nullish(),
				ProductCustomField3: z.json().nullish(),
				ProductCustomField4: z.json().nullish(),
				ProductCustomField5: z.json().nullish(),
				ProductCustomField6: z.json().nullish(),
				ProductCustomField7: z.json().nullish(),
				ProductCustomField8: z.json().nullish(),
				ProductCustomField9: z.json().nullish(),
				ProductCustomField10: z.json().nullish(),
				Image: z
					.looseObject({
						ID: z.string().nullish(),
						ContentType: z.string().nullish(),
						FileName: z.string().nullish(),
						DownloadUrl: z.string().nullish(),
					})
					.nullish(),
				Barcode: z.string().nullish(),
				StockLocator: z.string().nullish(),
				Unit: z.string().nullish(),
			}),
		)
		.nullish(),
	Transactions: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
				Amount: numeric.nullish(),
				EffectiveDate: z.string().nullish(),
			}),
		)
		.nullish(),
});
const stockTakesCreateDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	StocktakeNumber: z.string().nullish(),
	Status: z.string().nullish(),
	Account: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	Tags: z.array(z.string()).nullish(),
	PickZones: z.array(z.json()).nullish(),
	StockLocators: z.array(z.json()).nullish(),
	Categories: z
		.array(
			z.looseObject({ ID: z.string().nullish(), Name: z.string().nullish() }),
		)
		.nullish(),
	Brands: z.array(z.json()).nullish(),
	Bins: z.array(z.json()).nullish(),
	Reference: z.json().nullish(),
	NonZeroStockOnHandProducts: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				QuantityOnHand: numeric.nullish(),
				Available: numeric.nullish(),
				Adjustment: numeric.nullish(),
				LocationID: z.string().nullish(),
				Location: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Comments: z.json().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.string().nullish(),
				ProductCustomField2: z.string().nullish(),
				ProductCustomField3: z.string().nullish(),
				ProductCustomField4: z.string().nullish(),
				ProductCustomField5: z.string().nullish(),
				ProductCustomField6: z.string().nullish(),
				ProductCustomField7: z.string().nullish(),
				ProductCustomField8: z.string().nullish(),
				ProductCustomField9: z.string().nullish(),
				ProductCustomField10: z.string().nullish(),
				Image: z
					.looseObject({
						ID: z.string().nullish(),
						ContentType: z.string().nullish(),
						FileName: z.string().nullish(),
						DownloadUrl: z.string().nullish(),
					})
					.nullish(),
				Barcode: z.string().nullish(),
				StockLocator: z.string().nullish(),
				Unit: z.string().nullish(),
				CostingMethod: z.string().nullish(),
			}),
		)
		.nullish(),
	ZeroStockOnHandProducts: z.array(z.json()).nullish(),
	Transactions: z.array(z.json()).nullish(),
});
const stockTakesCreateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	StocktakeNumber: z.string().nullish(),
	Status: z.string().nullish(),
	Account: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	Tags: z.array(z.string()).nullish(),
	PickZones: z.array(z.json()).nullish(),
	StockLocators: z.array(z.json()).nullish(),
	Categories: z
		.array(
			z.looseObject({ ID: z.string().nullish(), Name: z.string().nullish() }),
		)
		.nullish(),
	Brands: z.array(z.json()).nullish(),
	Bins: z.array(z.json()).nullish(),
	Reference: z.json().nullish(),
	NonZeroStockOnHandProducts: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				QuantityOnHand: numeric.nullish(),
				Available: numeric.nullish(),
				Adjustment: numeric.nullish(),
				LocationID: z.string().nullish(),
				Location: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Comments: z.json().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.string().nullish(),
				ProductCustomField2: z.string().nullish(),
				ProductCustomField3: z.string().nullish(),
				ProductCustomField4: z.string().nullish(),
				ProductCustomField5: z.string().nullish(),
				ProductCustomField6: z.string().nullish(),
				ProductCustomField7: z.string().nullish(),
				ProductCustomField8: z.string().nullish(),
				ProductCustomField9: z.string().nullish(),
				ProductCustomField10: z.string().nullish(),
				Image: z
					.looseObject({
						ID: z.string().nullish(),
						ContentType: z.string().nullish(),
						FileName: z.string().nullish(),
						DownloadUrl: z.string().nullish(),
					})
					.nullish(),
				Barcode: z.string().nullish(),
				StockLocator: z.string().nullish(),
				Unit: z.string().nullish(),
				CostingMethod: z.string().nullish(),
			}),
		)
		.nullish(),
	ZeroStockOnHandProducts: z.array(z.json()).nullish(),
	Transactions: z.array(z.json()).nullish(),
});
const stockTakesUpdateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	StocktakeNumber: z.string().nullish(),
	Status: z.string().nullish(),
	Account: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	Tags: z.array(z.string()).nullish(),
	PickZones: z.array(z.json()).nullish(),
	StockLocators: z.array(z.json()).nullish(),
	Categories: z
		.array(
			z.looseObject({ ID: z.string().nullish(), Name: z.string().nullish() }),
		)
		.nullish(),
	Brands: z.array(z.json()).nullish(),
	Bins: z.array(z.json()).nullish(),
	Reference: z.json().nullish(),
	NonZeroStockOnHandProducts: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				QuantityOnHand: numeric.nullish(),
				Available: numeric.nullish(),
				Adjustment: numeric.nullish(),
				LocationID: z.string().nullish(),
				Location: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Comments: z.json().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.string().nullish(),
				ProductCustomField2: z.string().nullish(),
				ProductCustomField3: z.string().nullish(),
				ProductCustomField4: z.string().nullish(),
				ProductCustomField5: z.string().nullish(),
				ProductCustomField6: z.string().nullish(),
				ProductCustomField7: z.string().nullish(),
				ProductCustomField8: z.string().nullish(),
				ProductCustomField9: z.string().nullish(),
				ProductCustomField10: z.string().nullish(),
				Image: z
					.looseObject({
						ID: z.string().nullish(),
						ContentType: z.string().nullish(),
						FileName: z.string().nullish(),
						DownloadUrl: z.string().nullish(),
					})
					.nullish(),
				Barcode: z.string().nullish(),
				StockLocator: z.string().nullish(),
				Unit: z.string().nullish(),
				CostingMethod: z.string().nullish(),
			}),
		)
		.nullish(),
	ZeroStockOnHandProducts: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				Quantity: numeric.nullish(),
				UnitCost: numeric.nullish(),
				LocationID: z.string().nullish(),
				Location: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Comments: z.string().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.string().nullish(),
				ProductCustomField2: z.string().nullish(),
				ProductCustomField3: z.string().nullish(),
				ProductCustomField4: z.string().nullish(),
				ProductCustomField5: z.string().nullish(),
				ProductCustomField6: z.string().nullish(),
				ProductCustomField7: z.string().nullish(),
				ProductCustomField8: z.string().nullish(),
				ProductCustomField9: z.string().nullish(),
				ProductCustomField10: z.string().nullish(),
				Image: z
					.looseObject({
						ID: z.string().nullish(),
						ContentType: z.string().nullish(),
						FileName: z.string().nullish(),
						DownloadUrl: z.string().nullish(),
					})
					.nullish(),
				Barcode: z.string().nullish(),
				StockLocator: z.string().nullish(),
				Unit: z.string().nullish(),
				CostingMethod: z.string().nullish(),
			}),
		)
		.nullish(),
	Transactions: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
				Amount: numeric.nullish(),
				EffectiveDate: z.string().nullish(),
			}),
		)
		.nullish(),
});
const stockTakesVoidOutput = z.looseObject({
	TaskID: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	StocktakeNumber: z.string().nullish(),
	Status: z.string().nullish(),
	Account: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	Tags: z.array(z.string()).nullish(),
	PickZones: z.array(z.json()).nullish(),
	StockLocators: z.array(z.json()).nullish(),
	Categories: z
		.array(
			z.looseObject({ ID: z.string().nullish(), Name: z.string().nullish() }),
		)
		.nullish(),
	Brands: z.array(z.json()).nullish(),
	Bins: z.array(z.json()).nullish(),
	Reference: z.string().nullish(),
	NonZeroStockOnHandProducts: z.array(z.json()).nullish(),
	ZeroStockOnHandProducts: z.array(z.json()).nullish(),
	Transactions: z.array(z.json()).nullish(),
});
const stockTakesUndoOutput = z.looseObject({
	TaskID: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	StocktakeNumber: z.string().nullish(),
	Status: z.string().nullish(),
	Account: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	Tags: z.array(z.string()).nullish(),
	PickZones: z.array(z.json()).nullish(),
	StockLocators: z.array(z.json()).nullish(),
	Categories: z
		.array(
			z.looseObject({ ID: z.string().nullish(), Name: z.string().nullish() }),
		)
		.nullish(),
	Brands: z.array(z.json()).nullish(),
	Bins: z.array(z.json()).nullish(),
	Reference: z.string().nullish(),
	NonZeroStockOnHandProducts: z.array(z.json()).nullish(),
	ZeroStockOnHandProducts: z.array(z.json()).nullish(),
	Transactions: z.array(z.json()).nullish(),
});
const stockTransfersListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	StockTransferList: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				From: z.string().nullish(),
				FromLocation: z.string().nullish(),
				To: z.string().nullish(),
				ToLocation: z.string().nullish(),
				Status: z.string().nullish(),
				Number: z.string().nullish(),
				CompletionDate: z.string().nullish(),
				DepartureDate: z.string().nullish(),
				InTransitAccount: z.string().nullish(),
				CostDistributionType: z.string().nullish(),
				Reference: z.string().nullish(),
				LastModifiedOn: z.string().nullish(),
			}),
		)
		.nullish(),
});
const stockTransfersGetOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	From: z.string().nullish(),
	FromLocation: z.string().nullish(),
	To: z.string().nullish(),
	ToLocation: z.string().nullish(),
	Number: z.string().nullish(),
	CostDistributionType: z.string().nullish(),
	InTransitAccount: z.string().nullish(),
	DepartureDate: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	RequiredByDate: z.string().nullish(),
	Reference: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				QuantityOnHand: numeric.nullish(),
				QuantityAvailable: numeric.nullish(),
				TransferQuantity: numeric.nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				Comments: z.string().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.json().nullish(),
				ProductCustomField2: z.json().nullish(),
				ProductCustomField3: z.json().nullish(),
				ProductCustomField4: z.json().nullish(),
				ProductCustomField5: z.json().nullish(),
				ProductCustomField6: z.json().nullish(),
				ProductCustomField7: z.json().nullish(),
				ProductCustomField8: z.json().nullish(),
				ProductCustomField9: z.json().nullish(),
				ProductCustomField10: z.json().nullish(),
			}),
		)
		.nullish(),
	ManualJournals: z.array(z.json()).nullish(),
	SkipOrder: z.boolean().nullish(),
	Order: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						ProductName: z.string().nullish(),
						QuantityOnHand: numeric.nullish(),
						QuantityAvailable: numeric.nullish(),
						TransferQuantity: numeric.nullish(),
						Comments: z.string().nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.string().nullish(),
						ProductCustomField2: z.string().nullish(),
						ProductCustomField3: z.string().nullish(),
						ProductCustomField4: z.string().nullish(),
						ProductCustomField5: z.string().nullish(),
						ProductCustomField6: z.string().nullish(),
						ProductCustomField7: z.string().nullish(),
						ProductCustomField8: z.string().nullish(),
						ProductCustomField9: z.string().nullish(),
						ProductCustomField10: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	LastModifiedOn: z.string().nullish(),
});
const stockTransfersCreateDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	From: z.string().nullish(),
	FromLocation: z.string().nullish(),
	To: z.string().nullish(),
	ToLocation: z.string().nullish(),
	Number: z.string().nullish(),
	CostDistributionType: z.string().nullish(),
	InTransitAccount: z.string().nullish(),
	DepartureDate: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	RequiredByDate: z.string().nullish(),
	Reference: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				QuantityOnHand: numeric.nullish(),
				QuantityAvailable: numeric.nullish(),
				TransferQuantity: numeric.nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				Comments: z.string().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.json().nullish(),
				ProductCustomField2: z.json().nullish(),
				ProductCustomField3: z.json().nullish(),
				ProductCustomField4: z.json().nullish(),
				ProductCustomField5: z.json().nullish(),
				ProductCustomField6: z.json().nullish(),
				ProductCustomField7: z.json().nullish(),
				ProductCustomField8: z.json().nullish(),
				ProductCustomField9: z.json().nullish(),
				ProductCustomField10: z.json().nullish(),
			}),
		)
		.nullish(),
	ManualJournals: z.array(z.json()).nullish(),
	SkipOrder: z.boolean().nullish(),
	Order: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	LastModifiedOn: z.string().nullish(),
});
const stockTransfersCreateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	From: z.string().nullish(),
	FromLocation: z.string().nullish(),
	To: z.string().nullish(),
	ToLocation: z.string().nullish(),
	Number: z.string().nullish(),
	CostDistributionType: z.string().nullish(),
	InTransitAccount: z.string().nullish(),
	DepartureDate: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	RequiredByDate: z.string().nullish(),
	Reference: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				QuantityOnHand: numeric.nullish(),
				QuantityAvailable: numeric.nullish(),
				TransferQuantity: numeric.nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				Comments: z.string().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.json().nullish(),
				ProductCustomField2: z.json().nullish(),
				ProductCustomField3: z.json().nullish(),
				ProductCustomField4: z.json().nullish(),
				ProductCustomField5: z.json().nullish(),
				ProductCustomField6: z.json().nullish(),
				ProductCustomField7: z.json().nullish(),
				ProductCustomField8: z.json().nullish(),
				ProductCustomField9: z.json().nullish(),
				ProductCustomField10: z.json().nullish(),
			}),
		)
		.nullish(),
	ManualJournals: z.array(z.json()).nullish(),
	SkipOrder: z.boolean().nullish(),
	Order: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	LastModifiedOn: z.string().nullish(),
});
const stockTransfersUpdateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	From: z.string().nullish(),
	FromLocation: z.string().nullish(),
	To: z.string().nullish(),
	ToLocation: z.string().nullish(),
	Number: z.string().nullish(),
	CostDistributionType: z.string().nullish(),
	InTransitAccount: z.string().nullish(),
	DepartureDate: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	RequiredByDate: z.string().nullish(),
	Reference: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				QuantityOnHand: numeric.nullish(),
				QuantityAvailable: numeric.nullish(),
				TransferQuantity: numeric.nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				Comments: z.string().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.json().nullish(),
				ProductCustomField2: z.json().nullish(),
				ProductCustomField3: z.json().nullish(),
				ProductCustomField4: z.json().nullish(),
				ProductCustomField5: z.json().nullish(),
				ProductCustomField6: z.json().nullish(),
				ProductCustomField7: z.json().nullish(),
				ProductCustomField8: z.json().nullish(),
				ProductCustomField9: z.json().nullish(),
				ProductCustomField10: z.json().nullish(),
			}),
		)
		.nullish(),
	ManualJournals: z.array(z.json()).nullish(),
	SkipOrder: z.boolean().nullish(),
	Order: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z
				.array(
					z.looseObject({
						ProductID: z.string().nullish(),
						SKU: z.string().nullish(),
						ProductName: z.string().nullish(),
						QuantityOnHand: numeric.nullish(),
						QuantityAvailable: numeric.nullish(),
						TransferQuantity: numeric.nullish(),
						Comments: z.string().nullish(),
						ProductLength: numeric.nullish(),
						ProductWidth: numeric.nullish(),
						ProductHeight: numeric.nullish(),
						ProductWeight: numeric.nullish(),
						WeightUnits: z.string().nullish(),
						DimensionsUnits: z.string().nullish(),
						ProductCustomField1: z.string().nullish(),
						ProductCustomField2: z.string().nullish(),
						ProductCustomField3: z.string().nullish(),
						ProductCustomField4: z.string().nullish(),
						ProductCustomField5: z.string().nullish(),
						ProductCustomField6: z.string().nullish(),
						ProductCustomField7: z.string().nullish(),
						ProductCustomField8: z.string().nullish(),
						ProductCustomField9: z.string().nullish(),
						ProductCustomField10: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	LastModifiedOn: z.string().nullish(),
});
const stockTransfersVoidOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	From: z.string().nullish(),
	FromLocation: z.string().nullish(),
	To: z.string().nullish(),
	ToLocation: z.string().nullish(),
	Number: z.string().nullish(),
	CostDistributionType: z.string().nullish(),
	InTransitAccount: z.string().nullish(),
	DepartureDate: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	RequiredByDate: z.string().nullish(),
	Reference: z.string().nullish(),
	Lines: z.array(z.json()).nullish(),
	ManualJournals: z.array(z.json()).nullish(),
	SkipOrder: z.boolean().nullish(),
	Order: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	LastModifiedOn: z.string().nullish(),
});
const stockTransfersUndoOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	From: z.string().nullish(),
	FromLocation: z.string().nullish(),
	To: z.string().nullish(),
	ToLocation: z.string().nullish(),
	Number: z.string().nullish(),
	CostDistributionType: z.string().nullish(),
	InTransitAccount: z.string().nullish(),
	DepartureDate: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	RequiredByDate: z.string().nullish(),
	Reference: z.string().nullish(),
	Lines: z.array(z.json()).nullish(),
	ManualJournals: z.array(z.json()).nullish(),
	SkipOrder: z.boolean().nullish(),
	Order: z
		.looseObject({
			Status: z.string().nullish(),
			Lines: z.array(z.json()).nullish(),
		})
		.nullish(),
	LastModifiedOn: z.string().nullish(),
});
const stockTransfersGetOrderOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				QuantityOnHand: numeric.nullish(),
				QuantityAvailable: numeric.nullish(),
				TransferQuantity: numeric.nullish(),
				Comments: z.string().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.string().nullish(),
				ProductCustomField2: z.string().nullish(),
				ProductCustomField3: z.string().nullish(),
				ProductCustomField4: z.string().nullish(),
				ProductCustomField5: z.string().nullish(),
				ProductCustomField6: z.string().nullish(),
				ProductCustomField7: z.string().nullish(),
				ProductCustomField8: z.string().nullish(),
				ProductCustomField9: z.string().nullish(),
				ProductCustomField10: z.string().nullish(),
			}),
		)
		.nullish(),
	LastModifiedOn: z.string().nullish(),
});
const stockTransfersSaveOrderDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				QuantityOnHand: numeric.nullish(),
				QuantityAvailable: numeric.nullish(),
				TransferQuantity: numeric.nullish(),
				Comments: z.string().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.string().nullish(),
				ProductCustomField2: z.string().nullish(),
				ProductCustomField3: z.string().nullish(),
				ProductCustomField4: z.string().nullish(),
				ProductCustomField5: z.string().nullish(),
				ProductCustomField6: z.string().nullish(),
				ProductCustomField7: z.string().nullish(),
				ProductCustomField8: z.string().nullish(),
				ProductCustomField9: z.string().nullish(),
				ProductCustomField10: z.string().nullish(),
			}),
		)
		.nullish(),
	LastModifiedOn: z.string().nullish(),
});
const stockTransfersSaveOrderOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				SKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				QuantityOnHand: numeric.nullish(),
				QuantityAvailable: numeric.nullish(),
				TransferQuantity: numeric.nullish(),
				Comments: z.string().nullish(),
				ProductLength: numeric.nullish(),
				ProductWidth: numeric.nullish(),
				ProductHeight: numeric.nullish(),
				ProductWeight: numeric.nullish(),
				WeightUnits: z.string().nullish(),
				DimensionsUnits: z.string().nullish(),
				ProductCustomField1: z.string().nullish(),
				ProductCustomField2: z.string().nullish(),
				ProductCustomField3: z.string().nullish(),
				ProductCustomField4: z.string().nullish(),
				ProductCustomField5: z.string().nullish(),
				ProductCustomField6: z.string().nullish(),
				ProductCustomField7: z.string().nullish(),
				ProductCustomField8: z.string().nullish(),
				ProductCustomField9: z.string().nullish(),
				ProductCustomField10: z.string().nullish(),
			}),
		)
		.nullish(),
	LastModifiedOn: z.string().nullish(),
});
const writeOffsListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	InventoryWriteOffs: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				InventoryWriteOffNumber: z.string().nullish(),
				Status: z.string().nullish(),
				LocationID: z.string().nullish(),
				Location: z.string().nullish(),
				Date: z.string().nullish(),
				Notes: z.string().nullish(),
			}),
		)
		.nullish(),
});
const writeOffsGetOutput = z.looseObject({
	TaskID: z.string().nullish(),
	InventoryWriteOffNumber: z.string().nullish(),
	Status: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	Account: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	Notes: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				BinID: z.string().nullish(),
				Bin: z.string().nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				ExpenseAccount: z.string().nullish(),
				Quantity: numeric.nullish(),
				Cost: numeric.nullish(),
				TotalCost: numeric.nullish(),
			}),
		)
		.nullish(),
	Transactions: z.array(z.json()).nullish(),
	Errors: z.array(z.json()).nullish(),
});
const writeOffsCreateDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	InventoryWriteOffNumber: z.string().nullish(),
	Status: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	Account: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	Notes: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				BinID: z.string().nullish(),
				Bin: z.string().nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				ExpenseAccount: z.string().nullish(),
				Quantity: numeric.nullish(),
				Cost: numeric.nullish(),
				TotalCost: numeric.nullish(),
			}),
		)
		.nullish(),
	Transactions: z.array(z.json()).nullish(),
	Errors: z.array(z.json()).nullish(),
});
const writeOffsCreateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	InventoryWriteOffNumber: z.string().nullish(),
	Status: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	Account: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	Notes: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				BinID: z.string().nullish(),
				Bin: z.string().nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				ExpenseAccount: z.string().nullish(),
				Quantity: numeric.nullish(),
				Cost: numeric.nullish(),
				TotalCost: numeric.nullish(),
			}),
		)
		.nullish(),
	Transactions: z.array(z.json()).nullish(),
	Errors: z.array(z.json()).nullish(),
});
const writeOffsUpdateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	InventoryWriteOffNumber: z.string().nullish(),
	Status: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	Account: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	Notes: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				BinID: z.string().nullish(),
				Bin: z.string().nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				ExpenseAccount: z.string().nullish(),
				Quantity: numeric.nullish(),
				Cost: numeric.nullish(),
				TotalCost: numeric.nullish(),
			}),
		)
		.nullish(),
	Transactions: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				EffectiveDate: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
				Amount: numeric.nullish(),
			}),
		)
		.nullish(),
	Errors: z.array(z.json()).nullish(),
});
const writeOffsVoidOutput = z.looseObject({
	TaskID: z.string().nullish(),
	InventoryWriteOffNumber: z.string().nullish(),
	Status: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	Account: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	Notes: z.string().nullish(),
	Lines: z.array(z.json()).nullish(),
	Transactions: z.array(z.json()).nullish(),
	Errors: z.array(z.json()).nullish(),
});
const writeOffsUndoOutput = z.looseObject({
	TaskID: z.string().nullish(),
	InventoryWriteOffNumber: z.string().nullish(),
	Status: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	Account: z.string().nullish(),
	EffectiveDate: z.string().nullish(),
	Notes: z.string().nullish(),
	Lines: z.array(z.json()).nullish(),
	Transactions: z.array(z.json()).nullish(),
	Errors: z.array(z.json()).nullish(),
});
const assembliesListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	FinishedGoods: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				AssemblyNumber: z.string().nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				ProductName: z.string().nullish(),
				Quantity: numeric.nullish(),
				LocationID: z.string().nullish(),
				Location: z.string().nullish(),
				Date: z.string().nullish(),
				Status: z.string().nullish(),
				UnitCost: numeric.nullish(),
				Notes: z.string().nullish(),
				CustomField1: z.string().nullish(),
				CustomField2: z.string().nullish(),
				CustomField3: z.string().nullish(),
				CustomField4: z.string().nullish(),
				CustomField5: z.string().nullish(),
				CustomField6: z.string().nullish(),
				CustomField7: z.string().nullish(),
				CustomField8: z.string().nullish(),
				CustomField9: z.string().nullish(),
				CustomField10: z.string().nullish(),
			}),
		)
		.nullish(),
});
const assembliesGetOutput = z.looseObject({
	TaskID: z.string().nullish(),
	AssemblyNumber: z.string().nullish(),
	Status: z.string().nullish(),
	ProductID: z.string().nullish(),
	ProductCode: z.string().nullish(),
	ProductName: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	BinID: z.string().nullish(),
	Bin: z.string().nullish(),
	WIPAccount: z.string().nullish(),
	WIPDate: z.string().nullish(),
	Account: z.string().nullish(),
	Quantity: numeric.nullish(),
	AssemblyInstructionURL: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	BatchSN: z.string().nullish(),
	ExpiryDate: z.string().nullish(),
	Notes: z.string().nullish(),
	CustomField1: z.string().nullish(),
	CustomField2: z.string().nullish(),
	CustomField3: z.string().nullish(),
	CustomField4: z.string().nullish(),
	CustomField5: z.string().nullish(),
	CustomField6: z.string().nullish(),
	CustomField7: z.string().nullish(),
	CustomField8: z.string().nullish(),
	CustomField9: z.string().nullish(),
	CustomField10: z.string().nullish(),
	OrderLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				ExpenseAccount: z.string().nullish(),
				Quantity: numeric.nullish(),
				Unit: z.string().nullish(),
				WastagePercent: numeric.nullish(),
				WastageQuantity: numeric.nullish(),
				TotalQuantity: numeric.nullish(),
				TotalCost: numeric.nullish(),
			}),
		)
		.nullish(),
	PickLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				BinID: z.json().nullish(),
				Bin: z.json().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Quantity: numeric.nullish(),
				Unit: z.string().nullish(),
				Cost: numeric.nullish(),
			}),
		)
		.nullish(),
	Transactions: z.array(z.json()).nullish(),
	Errors: z.array(z.json()).nullish(),
});
const assembliesCreateDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	AssemblyNumber: z.string().nullish(),
	Status: z.string().nullish(),
	ProductID: z.string().nullish(),
	ProductCode: z.string().nullish(),
	ProductName: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	BinID: z.json().nullish(),
	Bin: z.json().nullish(),
	WIPAccount: z.string().nullish(),
	WIPDate: z.string().nullish(),
	Account: z.string().nullish(),
	Quantity: numeric.nullish(),
	AssemblyInstructionURL: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	BatchSN: z.string().nullish(),
	ExpiryDate: z.string().nullish(),
	Notes: z.json().nullish(),
	CustomField1: z.string().nullish(),
	CustomField2: z.string().nullish(),
	CustomField3: z.string().nullish(),
	CustomField4: z.string().nullish(),
	CustomField5: z.string().nullish(),
	CustomField6: z.string().nullish(),
	CustomField7: z.string().nullish(),
	CustomField8: z.string().nullish(),
	CustomField9: z.string().nullish(),
	CustomField10: z.string().nullish(),
	OrderLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				ExpenseAccount: z.json().nullish(),
				Quantity: numeric.nullish(),
				Unit: z.string().nullish(),
				WastagePercent: numeric.nullish(),
				WastageQuantity: numeric.nullish(),
				TotalQuantity: numeric.nullish(),
				TotalCost: numeric.nullish(),
			}),
		)
		.nullish(),
	PickLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				BinID: z.string().nullish(),
				Bin: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Quantity: numeric.nullish(),
				Unit: z.string().nullish(),
				Cost: numeric.nullish(),
			}),
		)
		.nullish(),
	Transactions: z.array(z.json()).nullish(),
	Errors: z.array(z.json()).nullish(),
});
const assembliesCreateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	AssemblyNumber: z.string().nullish(),
	Status: z.string().nullish(),
	ProductID: z.string().nullish(),
	ProductCode: z.string().nullish(),
	ProductName: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	BinID: z.json().nullish(),
	Bin: z.json().nullish(),
	WIPAccount: z.string().nullish(),
	WIPDate: z.string().nullish(),
	Account: z.string().nullish(),
	Quantity: numeric.nullish(),
	AssemblyInstructionURL: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	BatchSN: z.string().nullish(),
	ExpiryDate: z.string().nullish(),
	Notes: z.json().nullish(),
	CustomField1: z.string().nullish(),
	CustomField2: z.string().nullish(),
	CustomField3: z.string().nullish(),
	CustomField4: z.string().nullish(),
	CustomField5: z.string().nullish(),
	CustomField6: z.string().nullish(),
	CustomField7: z.string().nullish(),
	CustomField8: z.string().nullish(),
	CustomField9: z.string().nullish(),
	CustomField10: z.string().nullish(),
	OrderLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				ExpenseAccount: z.json().nullish(),
				Quantity: numeric.nullish(),
				Unit: z.string().nullish(),
				WastagePercent: numeric.nullish(),
				WastageQuantity: numeric.nullish(),
				TotalQuantity: numeric.nullish(),
				TotalCost: numeric.nullish(),
			}),
		)
		.nullish(),
	PickLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				BinID: z.string().nullish(),
				Bin: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Quantity: numeric.nullish(),
				Unit: z.string().nullish(),
				Cost: numeric.nullish(),
			}),
		)
		.nullish(),
	Transactions: z.array(z.json()).nullish(),
	Errors: z.array(z.json()).nullish(),
});
const assembliesUpdateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	AssemblyNumber: z.string().nullish(),
	Status: z.string().nullish(),
	ProductID: z.string().nullish(),
	ProductCode: z.string().nullish(),
	ProductName: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	BinID: z.json().nullish(),
	Bin: z.json().nullish(),
	WIPAccount: z.string().nullish(),
	WIPDate: z.string().nullish(),
	Account: z.string().nullish(),
	Quantity: numeric.nullish(),
	AssemblyInstructionURL: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	BatchSN: z.string().nullish(),
	ExpiryDate: z.string().nullish(),
	Notes: z.json().nullish(),
	CustomField1: z.string().nullish(),
	CustomField2: z.string().nullish(),
	CustomField3: z.string().nullish(),
	CustomField4: z.string().nullish(),
	CustomField5: z.string().nullish(),
	CustomField6: z.string().nullish(),
	CustomField7: z.string().nullish(),
	CustomField8: z.string().nullish(),
	CustomField9: z.string().nullish(),
	CustomField10: z.string().nullish(),
	OrderLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				ExpenseAccount: z.json().nullish(),
				Quantity: numeric.nullish(),
				Unit: z.string().nullish(),
				WastagePercent: numeric.nullish(),
				WastageQuantity: numeric.nullish(),
				TotalQuantity: numeric.nullish(),
				TotalCost: numeric.nullish(),
			}),
		)
		.nullish(),
	PickLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				BinID: z.string().nullish(),
				Bin: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Quantity: numeric.nullish(),
				Unit: z.string().nullish(),
				Cost: numeric.nullish(),
			}),
		)
		.nullish(),
	Transactions: z.array(z.json()).nullish(),
	Errors: z.array(z.json()).nullish(),
});
const assembliesVoidOutput = z.looseObject({
	TaskID: z.string().nullish(),
	AssemblyNumber: z.string().nullish(),
	Status: z.string().nullish(),
	ProductID: z.string().nullish(),
	ProductCode: z.string().nullish(),
	ProductName: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	BinID: z.json().nullish(),
	Bin: z.json().nullish(),
	WIPAccount: z.string().nullish(),
	WIPDate: z.string().nullish(),
	Account: z.string().nullish(),
	Quantity: numeric.nullish(),
	AssemblyInstructionURL: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	BatchSN: z.string().nullish(),
	ExpiryDate: z.string().nullish(),
	Notes: z.json().nullish(),
	CustomField1: z.string().nullish(),
	CustomField2: z.string().nullish(),
	CustomField3: z.string().nullish(),
	CustomField4: z.string().nullish(),
	CustomField5: z.string().nullish(),
	CustomField6: z.string().nullish(),
	CustomField7: z.string().nullish(),
	CustomField8: z.string().nullish(),
	CustomField9: z.string().nullish(),
	CustomField10: z.string().nullish(),
	OrderLines: z.array(z.json()).nullish(),
	PickLines: z.array(z.json()).nullish(),
	Transactions: z.array(z.json()).nullish(),
	Errors: z.array(z.json()).nullish(),
});
const assembliesUndoOutput = z.looseObject({
	TaskID: z.string().nullish(),
	AssemblyNumber: z.string().nullish(),
	Status: z.string().nullish(),
	ProductID: z.string().nullish(),
	ProductCode: z.string().nullish(),
	ProductName: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	BinID: z.json().nullish(),
	Bin: z.json().nullish(),
	WIPAccount: z.string().nullish(),
	WIPDate: z.string().nullish(),
	Account: z.string().nullish(),
	Quantity: numeric.nullish(),
	AssemblyInstructionURL: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	BatchSN: z.string().nullish(),
	ExpiryDate: z.string().nullish(),
	Notes: z.json().nullish(),
	CustomField1: z.string().nullish(),
	CustomField2: z.string().nullish(),
	CustomField3: z.string().nullish(),
	CustomField4: z.string().nullish(),
	CustomField5: z.string().nullish(),
	CustomField6: z.string().nullish(),
	CustomField7: z.string().nullish(),
	CustomField8: z.string().nullish(),
	CustomField9: z.string().nullish(),
	CustomField10: z.string().nullish(),
	OrderLines: z.array(z.json()).nullish(),
	PickLines: z.array(z.json()).nullish(),
	Transactions: z.array(z.json()).nullish(),
	Errors: z.array(z.json()).nullish(),
});
const assembliesGetOrderOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	OrderLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				ExpenseAccount: z.string().nullish(),
				Quantity: numeric.nullish(),
				Unit: z.string().nullish(),
				WastagePercent: numeric.nullish(),
				WastageQuantity: numeric.nullish(),
				TotalQuantity: numeric.nullish(),
				TotalCost: numeric.nullish(),
			}),
		)
		.nullish(),
});
const assembliesSaveOrderDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	OrderLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				ExpenseAccount: z.string().nullish(),
				Quantity: numeric.nullish(),
				Unit: z.string().nullish(),
				WastagePercent: numeric.nullish(),
				WastageQuantity: numeric.nullish(),
				TotalQuantity: numeric.nullish(),
				TotalCost: numeric.nullish(),
			}),
		)
		.nullish(),
});
const assembliesSaveOrderOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	OrderLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				ExpenseAccount: z.string().nullish(),
				Quantity: numeric.nullish(),
				Unit: z.string().nullish(),
				WastagePercent: numeric.nullish(),
				WastageQuantity: numeric.nullish(),
				TotalQuantity: numeric.nullish(),
				TotalCost: numeric.nullish(),
			}),
		)
		.nullish(),
});
const assembliesGetPickOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	WIPAccount: z.string().nullish(),
	WIPDate: z.string().nullish(),
	Account: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	PickLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				BinID: z.json().nullish(),
				Bin: z.json().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Quantity: numeric.nullish(),
				Unit: z.string().nullish(),
				Cost: numeric.nullish(),
			}),
		)
		.nullish(),
});
const assembliesSavePickOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	WIPAccount: z.string().nullish(),
	WIPDate: z.string().nullish(),
	Account: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	PickLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				BinID: z.json().nullish(),
				Bin: z.json().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Quantity: numeric.nullish(),
				Unit: z.string().nullish(),
				Cost: numeric.nullish(),
			}),
		)
		.nullish(),
});
const disassembliesListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Disassemblies: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				DisassemblyNumber: z.string().nullish(),
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				ProductName: z.string().nullish(),
				Quantity: numeric.nullish(),
				LocationID: z.string().nullish(),
				Location: z.string().nullish(),
				Date: z.string().nullish(),
				Status: z.string().nullish(),
			}),
		)
		.nullish(),
});
const disassembliesGetOutput = z.looseObject({
	TaskID: z.string().nullish(),
	DisassemblyNumber: z.string().nullish(),
	Status: z.string().nullish(),
	ProductID: z.string().nullish(),
	ProductCode: z.string().nullish(),
	ProductName: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	WIPAccount: z.string().nullish(),
	Quantity: numeric.nullish(),
	AssemblyInstructionURL: z.string().nullish(),
	PickLines: z
		.array(
			z.looseObject({
				BinID: z.json().nullish(),
				Bin: z.json().nullish(),
				Date: z.string().nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				Available: numeric.nullish(),
				UnitCost: numeric.nullish(),
				Quantity: numeric.nullish(),
				TotalCost: numeric.nullish(),
			}),
		)
		.nullish(),
	OrderLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				BinID: z.json().nullish(),
				Bin: z.json().nullish(),
				Unit: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Account: z.string().nullish(),
				Quantity: numeric.nullish(),
				Cost: numeric.nullish(),
			}),
		)
		.nullish(),
	OrderServiceLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				Name: z.string().nullish(),
				Account: z.string().nullish(),
				Comments: z.string().nullish(),
				Amount: numeric.nullish(),
			}),
		)
		.nullish(),
	Transactions: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				EffectiveDate: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
				Amount: numeric.nullish(),
			}),
		)
		.nullish(),
	Errors: z.array(z.json()).nullish(),
});
const disassembliesCreateDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	DisassemblyNumber: z.string().nullish(),
	Status: z.string().nullish(),
	ProductID: z.string().nullish(),
	ProductCode: z.string().nullish(),
	ProductName: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	WIPAccount: z.string().nullish(),
	Quantity: numeric.nullish(),
	AssemblyInstructionURL: z.string().nullish(),
	PickLines: z
		.array(
			z.looseObject({
				BinID: z.json().nullish(),
				Bin: z.json().nullish(),
				Date: z.string().nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				Available: numeric.nullish(),
				UnitCost: numeric.nullish(),
				Quantity: numeric.nullish(),
				TotalCost: numeric.nullish(),
			}),
		)
		.nullish(),
	OrderLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				BinID: z.json().nullish(),
				Bin: z.json().nullish(),
				Unit: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Account: z.string().nullish(),
				Quantity: numeric.nullish(),
				Cost: numeric.nullish(),
			}),
		)
		.nullish(),
	OrderServiceLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				Name: z.string().nullish(),
				Account: z.string().nullish(),
				Comments: z.string().nullish(),
				Amount: numeric.nullish(),
			}),
		)
		.nullish(),
	Transactions: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				EffectiveDate: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
				Amount: numeric.nullish(),
			}),
		)
		.nullish(),
	Errors: z.array(z.json()).nullish(),
});
const disassembliesCreateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	DisassemblyNumber: z.string().nullish(),
	Status: z.string().nullish(),
	ProductID: z.string().nullish(),
	ProductCode: z.string().nullish(),
	ProductName: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	WIPAccount: z.string().nullish(),
	Quantity: numeric.nullish(),
	AssemblyInstructionURL: z.string().nullish(),
	PickLines: z
		.array(
			z.looseObject({
				BinID: z.json().nullish(),
				Bin: z.json().nullish(),
				Date: z.string().nullish(),
				BatchSN: z.string().nullish(),
				ExpiryDate: z.string().nullish(),
				Available: numeric.nullish(),
				UnitCost: numeric.nullish(),
				Quantity: numeric.nullish(),
				TotalCost: numeric.nullish(),
			}),
		)
		.nullish(),
	OrderLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				BinID: z.json().nullish(),
				Bin: z.json().nullish(),
				Unit: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Account: z.string().nullish(),
				Quantity: numeric.nullish(),
				Cost: numeric.nullish(),
			}),
		)
		.nullish(),
	OrderServiceLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				Name: z.string().nullish(),
				Account: z.string().nullish(),
				Comments: z.string().nullish(),
				Amount: numeric.nullish(),
			}),
		)
		.nullish(),
	Transactions: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				EffectiveDate: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
				Amount: numeric.nullish(),
			}),
		)
		.nullish(),
	Errors: z.array(z.json()).nullish(),
});
const disassembliesVoidOutput = z.looseObject({
	TaskID: z.string().nullish(),
	DisassemblyNumber: z.string().nullish(),
	Status: z.string().nullish(),
	ProductID: z.string().nullish(),
	ProductCode: z.string().nullish(),
	ProductName: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	WIPAccount: z.string().nullish(),
	Quantity: numeric.nullish(),
	AssemblyInstructionURL: z.string().nullish(),
	PickLines: z.array(z.json()).nullish(),
	OrderLines: z.array(z.json()).nullish(),
	OrderServiceLines: z.array(z.json()).nullish(),
	Transactions: z.array(z.json()).nullish(),
	Errors: z.array(z.json()).nullish(),
});
const disassembliesUndoOutput = z.looseObject({
	TaskID: z.string().nullish(),
	DisassemblyNumber: z.string().nullish(),
	Status: z.string().nullish(),
	ProductID: z.string().nullish(),
	ProductCode: z.string().nullish(),
	ProductName: z.string().nullish(),
	LocationID: z.string().nullish(),
	Location: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	WIPAccount: z.string().nullish(),
	Quantity: numeric.nullish(),
	AssemblyInstructionURL: z.string().nullish(),
	PickLines: z.array(z.json()).nullish(),
	OrderLines: z.array(z.json()).nullish(),
	OrderServiceLines: z.array(z.json()).nullish(),
	Transactions: z.array(z.json()).nullish(),
	Errors: z.array(z.json()).nullish(),
});
const disassembliesGetOrderOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	OrderLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				BinID: z.json().nullish(),
				Bin: z.json().nullish(),
				Unit: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Account: z.string().nullish(),
				Quantity: numeric.nullish(),
				Cost: numeric.nullish(),
			}),
		)
		.nullish(),
	OrderServiceLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				Name: z.string().nullish(),
				Account: z.string().nullish(),
				Comments: z.string().nullish(),
				Amount: numeric.nullish(),
			}),
		)
		.nullish(),
});
const disassembliesSaveOrderOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	OrderLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				ProductCode: z.string().nullish(),
				Name: z.string().nullish(),
				BinID: z.json().nullish(),
				Bin: z.json().nullish(),
				Unit: z.string().nullish(),
				BatchSN: z.json().nullish(),
				ExpiryDate: z.json().nullish(),
				Account: z.string().nullish(),
				Quantity: numeric.nullish(),
				Cost: numeric.nullish(),
			}),
		)
		.nullish(),
	OrderServiceLines: z
		.array(
			z.looseObject({
				ProductID: z.string().nullish(),
				Name: z.string().nullish(),
				Account: z.string().nullish(),
				Comments: z.string().nullish(),
				Amount: numeric.nullish(),
			}),
		)
		.nullish(),
});
const journalsListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Journals: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				JournalNumber: z.string().nullish(),
				Currency: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				EffectiveDate: z.string().nullish(),
				Narration: z.string().nullish(),
				Notes: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Debit: z.string().nullish(),
							Credit: z.string().nullish(),
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							BaseAmount: numeric.nullish(),
						}),
					)
					.nullish(),
				Attachments: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							ContentType: z.string().nullish(),
							FileName: z.string().nullish(),
							DownloadUrl: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const journalsCreateDraftOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Journals: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				JournalNumber: z.string().nullish(),
				Currency: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				EffectiveDate: z.string().nullish(),
				Narration: z.json().nullish(),
				Notes: z.json().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Debit: z.string().nullish(),
							Credit: z.string().nullish(),
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							BaseAmount: numeric.nullish(),
						}),
					)
					.nullish(),
				Attachments: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const journalsCreateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Journals: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				JournalNumber: z.string().nullish(),
				Currency: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				EffectiveDate: z.string().nullish(),
				Narration: z.json().nullish(),
				Notes: z.json().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Debit: z.string().nullish(),
							Credit: z.string().nullish(),
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							BaseAmount: numeric.nullish(),
						}),
					)
					.nullish(),
				Attachments: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const journalsUpdateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Journals: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				JournalNumber: z.string().nullish(),
				Currency: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				EffectiveDate: z.string().nullish(),
				Narration: z.json().nullish(),
				Notes: z.json().nullish(),
				Lines: z
					.array(
						z.looseObject({
							Debit: z.string().nullish(),
							Credit: z.string().nullish(),
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							BaseAmount: numeric.nullish(),
						}),
					)
					.nullish(),
				Attachments: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const journalsVoidOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Journals: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				JournalNumber: z.string().nullish(),
				Currency: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				EffectiveDate: z.string().nullish(),
				Narration: z.json().nullish(),
				Notes: z.json().nullish(),
				Lines: z.array(z.json()).nullish(),
				Attachments: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const journalsUndoOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Journals: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Status: z.string().nullish(),
				JournalNumber: z.string().nullish(),
				Currency: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				EffectiveDate: z.string().nullish(),
				Narration: z.json().nullish(),
				Notes: z.json().nullish(),
				Lines: z.array(z.json()).nullish(),
				Attachments: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const moneyTasksListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	MoneyTasks: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				Date: z.string().nullish(),
				TaskType: z.string().nullish(),
				Status: z.string().nullish(),
				SupplierCustomerName: z.string().nullish(),
				SupplierID: z.string().nullish(),
				CustomerID: z.json().nullish(),
				Reference: z.string().nullish(),
				TotalAmount: numeric.nullish(),
			}),
		)
		.nullish(),
});
const moneyTasksGetOutput = z.looseObject({
	TaskID: z.string().nullish(),
	TaskType: z.string().nullish(),
	Status: z.string().nullish(),
	BankAccount: z.string().nullish(),
	CurrencyConversionRate: numeric.nullish(),
	SupplierCustomer: z.string().nullish(),
	SupplierID: z.string().nullish(),
	CustomerID: z.json().nullish(),
	Reference: z.string().nullish(),
	Date: z.string().nullish(),
	TaxInclusive: z.boolean().nullish(),
	Note: z.string().nullish(),
	Lines: z
		.array(
			z.looseObject({
				Name: z.string().nullish(),
				Comment: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRuleName: z.string().nullish(),
				AccountCode: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	Transactions: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				EffectiveDate: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
				Amount: numeric.nullish(),
			}),
		)
		.nullish(),
	Attachments: z.array(z.json()).nullish(),
});
const moneyTasksCreateDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	TaskType: z.string().nullish(),
	Status: z.string().nullish(),
	BankAccount: z.string().nullish(),
	CurrencyConversionRate: numeric.nullish(),
	SupplierCustomer: z.string().nullish(),
	SupplierID: z.json().nullish(),
	CustomerID: z.json().nullish(),
	Reference: z.string().nullish(),
	Date: z.string().nullish(),
	TaxInclusive: z.boolean().nullish(),
	Note: z.json().nullish(),
	Lines: z
		.array(
			z.looseObject({
				Name: z.string().nullish(),
				Comment: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRuleName: z.string().nullish(),
				AccountCode: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	Transactions: z.array(z.json()).nullish(),
	Attachments: z.array(z.json()).nullish(),
});
const moneyTasksCreateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	TaskType: z.string().nullish(),
	Status: z.string().nullish(),
	BankAccount: z.string().nullish(),
	CurrencyConversionRate: numeric.nullish(),
	SupplierCustomer: z.string().nullish(),
	SupplierID: z.json().nullish(),
	CustomerID: z.json().nullish(),
	Reference: z.string().nullish(),
	Date: z.string().nullish(),
	TaxInclusive: z.boolean().nullish(),
	Note: z.json().nullish(),
	Lines: z
		.array(
			z.looseObject({
				Name: z.string().nullish(),
				Comment: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRuleName: z.string().nullish(),
				AccountCode: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	Transactions: z.array(z.json()).nullish(),
	Attachments: z.array(z.json()).nullish(),
});
const moneyTasksUpdateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	TaskType: z.string().nullish(),
	Status: z.string().nullish(),
	BankAccount: z.string().nullish(),
	CurrencyConversionRate: numeric.nullish(),
	SupplierCustomer: z.string().nullish(),
	SupplierID: z.json().nullish(),
	CustomerID: z.json().nullish(),
	Reference: z.string().nullish(),
	Date: z.string().nullish(),
	TaxInclusive: z.boolean().nullish(),
	Note: z.json().nullish(),
	Lines: z
		.array(
			z.looseObject({
				Name: z.string().nullish(),
				Comment: z.string().nullish(),
				Quantity: numeric.nullish(),
				Price: numeric.nullish(),
				Discount: numeric.nullish(),
				Tax: numeric.nullish(),
				TaxRuleName: z.string().nullish(),
				AccountCode: z.string().nullish(),
				Total: numeric.nullish(),
			}),
		)
		.nullish(),
	Transactions: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				EffectiveDate: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
				Amount: numeric.nullish(),
			}),
		)
		.nullish(),
	Attachments: z.array(z.json()).nullish(),
});
const moneyTasksVoidOutput = z.looseObject({
	TaskID: z.string().nullish(),
	TaskType: z.string().nullish(),
	Status: z.string().nullish(),
	BankAccount: z.string().nullish(),
	CurrencyConversionRate: numeric.nullish(),
	SupplierCustomer: z.string().nullish(),
	SupplierID: z.json().nullish(),
	CustomerID: z.json().nullish(),
	Reference: z.string().nullish(),
	Date: z.string().nullish(),
	TaxInclusive: z.boolean().nullish(),
	Note: z.json().nullish(),
	Lines: z.array(z.json()).nullish(),
	Transactions: z.array(z.json()).nullish(),
	Attachments: z.array(z.json()).nullish(),
});
const moneyTasksUndoOutput = z.looseObject({
	TaskID: z.string().nullish(),
	TaskType: z.string().nullish(),
	Status: z.string().nullish(),
	BankAccount: z.string().nullish(),
	CurrencyConversionRate: numeric.nullish(),
	SupplierCustomer: z.string().nullish(),
	SupplierID: z.json().nullish(),
	CustomerID: z.json().nullish(),
	Reference: z.string().nullish(),
	Date: z.string().nullish(),
	TaxInclusive: z.boolean().nullish(),
	Note: z.json().nullish(),
	Lines: z.array(z.json()).nullish(),
	Transactions: z.array(z.json()).nullish(),
	Attachments: z.array(z.json()).nullish(),
});
const bankTransfersGetOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	FromAccount: z.string().nullish(),
	ToAccount: z.string().nullish(),
	FromAmount: numeric.nullish(),
	ToAmount: numeric.nullish(),
	CurrencyConversionRate: numeric.nullish(),
	Reference: z.string().nullish(),
	Date: z.string().nullish(),
	Note: z.string().nullish(),
	Transactions: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				EffectiveDate: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
				Amount: numeric.nullish(),
			}),
		)
		.nullish(),
	Attachments: z.array(z.json()).nullish(),
});
const bankTransfersCreateDraftOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	FromAccount: z.string().nullish(),
	ToAccount: z.string().nullish(),
	FromAmount: numeric.nullish(),
	ToAmount: numeric.nullish(),
	CurrencyConversionRate: numeric.nullish(),
	Reference: z.string().nullish(),
	Date: z.string().nullish(),
	Note: z.string().nullish(),
	Transactions: z.array(z.json()).nullish(),
	Attachments: z.array(z.json()).nullish(),
});
const bankTransfersCreateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	FromAccount: z.string().nullish(),
	ToAccount: z.string().nullish(),
	FromAmount: numeric.nullish(),
	ToAmount: numeric.nullish(),
	CurrencyConversionRate: numeric.nullish(),
	Reference: z.string().nullish(),
	Date: z.string().nullish(),
	Note: z.string().nullish(),
	Transactions: z.array(z.json()).nullish(),
	Attachments: z.array(z.json()).nullish(),
});
const bankTransfersUpdateOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	FromAccount: z.string().nullish(),
	ToAccount: z.string().nullish(),
	FromAmount: numeric.nullish(),
	ToAmount: numeric.nullish(),
	CurrencyConversionRate: numeric.nullish(),
	Reference: z.string().nullish(),
	Date: z.string().nullish(),
	Note: z.string().nullish(),
	Transactions: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				EffectiveDate: z.string().nullish(),
				Debit: z.string().nullish(),
				Credit: z.string().nullish(),
				Amount: numeric.nullish(),
			}),
		)
		.nullish(),
	Attachments: z.array(z.json()).nullish(),
});
const bankTransfersVoidOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	FromAccount: z.string().nullish(),
	ToAccount: z.string().nullish(),
	FromAmount: numeric.nullish(),
	ToAmount: numeric.nullish(),
	CurrencyConversionRate: numeric.nullish(),
	Reference: z.string().nullish(),
	Date: z.string().nullish(),
	Note: z.string().nullish(),
	Transactions: z.array(z.json()).nullish(),
	Attachments: z.array(z.json()).nullish(),
});
const bankTransfersUndoOutput = z.looseObject({
	TaskID: z.string().nullish(),
	Status: z.string().nullish(),
	FromAccount: z.string().nullish(),
	ToAccount: z.string().nullish(),
	FromAmount: numeric.nullish(),
	ToAmount: numeric.nullish(),
	CurrencyConversionRate: numeric.nullish(),
	Reference: z.string().nullish(),
	Date: z.string().nullish(),
	Note: z.string().nullish(),
	Transactions: z.array(z.json()).nullish(),
	Attachments: z.array(z.json()).nullish(),
});
const factoryCalendarsGetOutput = z.looseObject({
	Year: numeric.nullish(),
	WeekStart: z.string().nullish(),
	FactoryCalendarDays: z
		.array(
			z.looseObject({
				DayOfWeek: z.string().nullish(),
				IsWeekend: z.boolean().nullish(),
				StartTime: numeric.nullish(),
				EndTime: numeric.nullish(),
				BreakStartTime: z.json().nullish(),
				BreakEndTime: z.json().nullish(),
				Capacity: numeric.nullish(),
			}),
		)
		.nullish(),
	FactoryCalendarSpecialDays: z
		.array(
			z.looseObject({
				Date: z.string().nullish(),
				IsHoliday: z.boolean().nullish(),
				IsWeekend: z.boolean().nullish(),
				StartTime: numeric.nullish(),
				EndTime: numeric.nullish(),
				BreakStartTime: z.json().nullish(),
				BreakEndTime: z.json().nullish(),
				Comment: z.string().nullish(),
				Capacity: numeric.nullish(),
			}),
		)
		.nullish(),
});
const factoryCalendarsCreateOutput = z.looseObject({
	Year: numeric.nullish(),
	WeekStart: z.string().nullish(),
	FactoryCalendarDays: z
		.array(
			z.looseObject({
				DayOfWeek: z.string().nullish(),
				IsWeekend: z.boolean().nullish(),
				StartTime: numeric.nullish(),
				EndTime: numeric.nullish(),
				BreakStartTime: z.json().nullish(),
				BreakEndTime: z.json().nullish(),
				Capacity: numeric.nullish(),
			}),
		)
		.nullish(),
	FactoryCalendarSpecialDays: z
		.array(
			z.looseObject({
				Date: z.string().nullish(),
				IsHoliday: z.boolean().nullish(),
				IsWeekend: z.boolean().nullish(),
				StartTime: numeric.nullish(),
				EndTime: numeric.nullish(),
				BreakStartTime: z.json().nullish(),
				BreakEndTime: z.json().nullish(),
				Comment: z.string().nullish(),
				Capacity: numeric.nullish(),
			}),
		)
		.nullish(),
});
const factoryCalendarsUpdateOutput = z.looseObject({
	Year: numeric.nullish(),
	WeekStart: z.string().nullish(),
	FactoryCalendarDays: z
		.array(
			z.looseObject({
				DayOfWeek: z.string().nullish(),
				IsWeekend: z.boolean().nullish(),
				StartTime: numeric.nullish(),
				EndTime: numeric.nullish(),
				BreakStartTime: z.json().nullish(),
				BreakEndTime: z.json().nullish(),
				Capacity: numeric.nullish(),
			}),
		)
		.nullish(),
	FactoryCalendarSpecialDays: z
		.array(
			z.looseObject({
				Date: z.string().nullish(),
				IsHoliday: z.boolean().nullish(),
				IsWeekend: z.boolean().nullish(),
				StartTime: numeric.nullish(),
				EndTime: numeric.nullish(),
				BreakStartTime: z.json().nullish(),
				BreakEndTime: z.json().nullish(),
				Comment: z.string().nullish(),
				Capacity: numeric.nullish(),
			}),
		)
		.nullish(),
});
const productionBomsGetOutput = z.looseObject({
	ProductID: z.string().nullish(),
	ProductionBOMs: z
		.array(
			z.looseObject({
				BOMID: z.string().nullish(),
				OutputQuantity: numeric.nullish(),
				BufferPercent: numeric.nullish(),
				InstructionUrl: z.string().nullish(),
				IgnoreCumulativeLeadTime: z.boolean().nullish(),
				ComponentProductionLeadTime: numeric.nullish(),
				Version: numeric.nullish(),
				Name: z.string().nullish(),
				IsDefault: z.boolean().nullish(),
				CreatedDate: z.string().nullish(),
				DeliveryToID: z.json().nullish(),
				DeliveryToName: z.json().nullish(),
				IssueMethod: numeric.nullish(),
				IsTracing: z.boolean().nullish(),
				IssueMethodComponent: numeric.nullish(),
				IssueMethodParameter: numeric.nullish(),
				MinQuantity: numeric.nullish(),
				MaxQuantity: numeric.nullish(),
				DeviationPercent: numeric.nullish(),
				RunSize: numeric.nullish(),
				Operations: z
					.array(
						z.looseObject({
							OperationID: z.string().nullish(),
							Order: numeric.nullish(),
							Name: z.string().nullish(),
							CycleTime: numeric.nullish(),
							UnitsPerCycle: numeric.nullish(),
							WorkCenterID: z.string().nullish(),
							WorkCenterName: z.string().nullish(),
							WorkCenterCoManProcurementType: z.json().nullish(),
							OperationType: z.string().nullish(),
							IsDropShip: z.boolean().nullish(),
							IsBackflush: z.boolean().nullish(),
							Resources: z
								.array(
									z.looseObject({
										BOMResourceID: z.string().nullish(),
										ResourceID: z.string().nullish(),
										ResourceName: z.string().nullish(),
										ResourceCode: z.string().nullish(),
										Quantity: numeric.nullish(),
										Cost: numeric.nullish(),
										CycleTime: numeric.nullish(),
										Position: numeric.nullish(),
										CostCalculationType: z.string().nullish(),
									}),
								)
								.nullish(),
							Components: z
								.array(
									z.looseObject({
										BOMComponentID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										Quantity: numeric.nullish(),
										WastageQty: numeric.nullish(),
										WastagePercent: numeric.nullish(),
										Cost: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										Position: numeric.nullish(),
										SalePriceTier: numeric.nullish(),
										IsBackflush: z.boolean().nullish(),
									}),
								)
								.nullish(),
							Attachments: z.array(z.json()).nullish(),
							Notes: z
								.array(
									z.looseObject({
										NoteID: z.string().nullish(),
										Note: z.string().nullish(),
										Position: numeric.nullish(),
									}),
								)
								.nullish(),
							OperationLinks: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										RelatedOperationID: z.string().nullish(),
										RelatedOperationName: z.string().nullish(),
										RelationType: numeric.nullish(),
									}),
								)
								.nullish(),
							InputProducts: z.array(z.json()).nullish(),
							OutputProducts: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductFamilyID: z.json().nullish(),
										CostCalculationType: z.string().nullish(),
										PriceTier: numeric.nullish(),
										Ratio: numeric.nullish(),
										OutputQuantity: numeric.nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										AverageCost: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										Position: numeric.nullish(),
										WastageCost: numeric.nullish(),
										DeliveryTo: z.json().nullish(),
										DeliveryToName: z.json().nullish(),
									}),
								)
								.nullish(),
							FinishedProducts: z.array(z.json()).nullish(),
							VariationComponents: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const productionBomsCreateOutput = z.looseObject({
	ProductID: z.string().nullish(),
	ProductionBOMs: z
		.array(
			z.looseObject({
				BOMID: z.string().nullish(),
				OutputQuantity: numeric.nullish(),
				BufferPercent: numeric.nullish(),
				InstructionUrl: z.string().nullish(),
				IgnoreCumulativeLeadTime: z.boolean().nullish(),
				ComponentProductionLeadTime: numeric.nullish(),
				Version: numeric.nullish(),
				Name: z.string().nullish(),
				IsDefault: z.boolean().nullish(),
				CreatedDate: z.string().nullish(),
				DeliveryToID: z.json().nullish(),
				DeliveryToName: z.json().nullish(),
				IssueMethod: numeric.nullish(),
				IsTracing: z.boolean().nullish(),
				IssueMethodComponent: numeric.nullish(),
				IssueMethodParameter: numeric.nullish(),
				MinQuantity: numeric.nullish(),
				MaxQuantity: numeric.nullish(),
				DeviationPercent: numeric.nullish(),
				RunSize: numeric.nullish(),
				Operations: z
					.array(
						z.looseObject({
							OperationID: z.string().nullish(),
							Order: numeric.nullish(),
							Name: z.string().nullish(),
							CycleTime: numeric.nullish(),
							UnitsPerCycle: numeric.nullish(),
							WorkCenterID: z.string().nullish(),
							WorkCenterName: z.string().nullish(),
							WorkCenterCoManProcurementType: z.json().nullish(),
							OperationType: z.string().nullish(),
							IsDropShip: z.boolean().nullish(),
							IsBackflush: z.boolean().nullish(),
							Resources: z
								.array(
									z.looseObject({
										BOMResourceID: z.string().nullish(),
										ResourceID: z.string().nullish(),
										ResourceName: z.string().nullish(),
										ResourceCode: z.string().nullish(),
										Quantity: numeric.nullish(),
										Cost: numeric.nullish(),
										CycleTime: numeric.nullish(),
										Position: numeric.nullish(),
										CostCalculationType: z.string().nullish(),
									}),
								)
								.nullish(),
							Components: z
								.array(
									z.looseObject({
										BOMComponentID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										Quantity: numeric.nullish(),
										WastageQty: numeric.nullish(),
										WastagePercent: numeric.nullish(),
										Cost: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										Position: numeric.nullish(),
										SalePriceTier: z.json().nullish(),
										IsBackflush: z.boolean().nullish(),
									}),
								)
								.nullish(),
							Attachments: z
								.array(
									z.looseObject({
										AttachmentID: z.string().nullish(),
										FileName: z.string().nullish(),
										Date: z.string().nullish(),
										ContentType: z.string().nullish(),
										Position: numeric.nullish(),
										Content: z.json().nullish(),
									}),
								)
								.nullish(),
							Notes: z.array(z.json()).nullish(),
							OperationLinks: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										RelatedOperationID: z.string().nullish(),
										RelatedOperationName: z.string().nullish(),
										RelationType: numeric.nullish(),
									}),
								)
								.nullish(),
							InputProducts: z.array(z.json()).nullish(),
							OutputProducts: z.array(z.json()).nullish(),
							FinishedProducts: z.array(z.json()).nullish(),
							VariationComponents: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const productionBomsUpdateOutput = z.looseObject({
	ProductID: z.string().nullish(),
	ProductionBOMs: z
		.array(
			z.looseObject({
				BOMID: z.string().nullish(),
				OutputQuantity: numeric.nullish(),
				BufferPercent: numeric.nullish(),
				InstructionUrl: z.string().nullish(),
				IgnoreCumulativeLeadTime: z.boolean().nullish(),
				ComponentProductionLeadTime: numeric.nullish(),
				Version: numeric.nullish(),
				Name: z.string().nullish(),
				IsDefault: z.boolean().nullish(),
				CreatedDate: z.string().nullish(),
				DeliveryToID: z.json().nullish(),
				DeliveryToName: z.json().nullish(),
				IssueMethod: numeric.nullish(),
				IsTracing: z.boolean().nullish(),
				IssueMethodComponent: numeric.nullish(),
				IssueMethodParameter: numeric.nullish(),
				MinQuantity: numeric.nullish(),
				MaxQuantity: numeric.nullish(),
				DeviationPercent: numeric.nullish(),
				RunSize: numeric.nullish(),
				Operations: z
					.array(
						z.looseObject({
							OperationID: z.string().nullish(),
							Order: numeric.nullish(),
							Name: z.string().nullish(),
							CycleTime: numeric.nullish(),
							UnitsPerCycle: numeric.nullish(),
							WorkCenterID: z.string().nullish(),
							WorkCenterName: z.string().nullish(),
							WorkCenterCoManProcurementType: z.json().nullish(),
							OperationType: z.string().nullish(),
							IsDropShip: z.boolean().nullish(),
							IsBackflush: z.boolean().nullish(),
							Resources: z
								.array(
									z.looseObject({
										BOMResourceID: z.string().nullish(),
										ResourceID: z.string().nullish(),
										ResourceName: z.string().nullish(),
										ResourceCode: z.string().nullish(),
										Quantity: numeric.nullish(),
										Cost: numeric.nullish(),
										CycleTime: numeric.nullish(),
										Position: numeric.nullish(),
										CostCalculationType: z.string().nullish(),
									}),
								)
								.nullish(),
							Components: z
								.array(
									z.looseObject({
										BOMComponentID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										Quantity: numeric.nullish(),
										WastageQty: numeric.nullish(),
										WastagePercent: numeric.nullish(),
										Cost: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										Position: numeric.nullish(),
										SalePriceTier: z.json().nullish(),
										IsBackflush: z.boolean().nullish(),
									}),
								)
								.nullish(),
							Attachments: z.array(z.json()).nullish(),
							Notes: z.array(z.json()).nullish(),
							OperationLinks: z.array(z.json()).nullish(),
							InputProducts: z.array(z.json()).nullish(),
							OutputProducts: z.array(z.json()).nullish(),
							FinishedProducts: z.array(z.json()).nullish(),
							VariationComponents: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const productionBomsDeleteOutput = z.null();
const productionOrdersListOutput = z.looseObject({
	ProductionOrderListItems: z
		.array(
			z.looseObject({
				TaskID: z.string().nullish(),
				ProductionOrderID: z.string().nullish(),
				Type: z.string().nullish(),
				ProductID: z.string().nullish(),
				ProductSKU: z.string().nullish(),
				ProductName: z.string().nullish(),
				OrderNumber: z.string().nullish(),
				LocationID: z.string().nullish(),
				LocationName: z.string().nullish(),
				Status: z.string().nullish(),
				OrderStatus: z.string().nullish(),
				Quantity: numeric.nullish(),
				StartDate: z.string().nullish(),
				ReleaseDate: z.string().nullish(),
				RequiredByDate: z.string().nullish(),
				CompletionDate: z.json().nullish(),
				TotalCount: numeric.nullish(),
				CapacityCalculationType: z.string().nullish(),
				WIPAccountCode: z.string().nullish(),
				FinishedGoodsAccountCode: z.string().nullish(),
				Comments: z.string().nullish(),
				SourceTaskID: z.json().nullish(),
				SourceTaskNumber: z.string().nullish(),
				SourceTaskType: z.json().nullish(),
				IsSourceTaskVoided: z.boolean().nullish(),
				CustomField1: z.string().nullish(),
				CustomField2: z.string().nullish(),
				CustomField3: z.string().nullish(),
				CustomField4: z.string().nullish(),
				CustomField5: z.string().nullish(),
				CustomField6: z.string().nullish(),
				CustomField7: z.string().nullish(),
				CustomField8: z.string().nullish(),
				CustomField9: z.string().nullish(),
				CustomField10: z.string().nullish(),
				SourceTasks: z
					.array(
						z.looseObject({
							SourceTaskID: z.string().nullish(),
							SourceTaskNumber: z.string().nullish(),
							SourceTaskType: numeric.nullish(),
							IsSourceTaskVoided: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const productionOrdersGetOutput = z.looseObject({
	ProductionOrders: z
		.array(
			z.looseObject({
				ProductionOrderID: z.string().nullish(),
				ProductID: z.string().nullish(),
				ProductName: z.string().nullish(),
				ProductSKU: z.string().nullish(),
				OrderNumber: z.string().nullish(),
				LocationID: z.string().nullish(),
				LocationName: z.string().nullish(),
				CostingMethod: z.string().nullish(),
				WarehouseID: z.string().nullish(),
				WarehouseName: z.string().nullish(),
				Unit: z.string().nullish(),
				OrderStatus: z.string().nullish(),
				Status: z.string().nullish(),
				SourceName: numeric.nullish(),
				SourceTaskID: z.json().nullish(),
				SourceTaskNumber: z.string().nullish(),
				WIPAccountCode: z.string().nullish(),
				FinishedGoodsAccountCode: z.string().nullish(),
				Quantity: numeric.nullish(),
				BOMQuantity: numeric.nullish(),
				CapacityCalculationType: z.string().nullish(),
				StartDate: z.string().nullish(),
				ReleaseDate: z.string().nullish(),
				RequiredByDate: z.string().nullish(),
				CompletionDate: z.json().nullish(),
				IsIgnoreLeadTime: z.boolean().nullish(),
				RetailID: z.json().nullish(),
				Comments: z.string().nullish(),
				StartUpdate: z.boolean().nullish(),
				PlannedBy: z.string().nullish(),
				ReleasedBy: z.string().nullish(),
				OrderCycleTime: numeric.nullish(),
				BOMVersion: numeric.nullish(),
				BOMName: z.string().nullish(),
				Tags: z.string().nullish(),
				CustomField1: z.string().nullish(),
				CustomField2: z.string().nullish(),
				CustomField3: z.string().nullish(),
				CustomField4: z.string().nullish(),
				CustomField5: z.string().nullish(),
				CustomField6: z.string().nullish(),
				CustomField7: z.string().nullish(),
				CustomField8: z.string().nullish(),
				CustomField9: z.string().nullish(),
				CustomField10: z.string().nullish(),
				IssueMethodComponent: numeric.nullish(),
				IssueMethodParameter: numeric.nullish(),
				RunSize: numeric.nullish(),
				Operations: z
					.array(
						z.looseObject({
							OperationID: z.string().nullish(),
							Order: numeric.nullish(),
							Name: z.string().nullish(),
							CycleTime: numeric.nullish(),
							UnitsPerCycle: numeric.nullish(),
							TotalCycleTime: numeric.nullish(),
							TotalUnitsPerCycle: numeric.nullish(),
							OperationType: z.string().nullish(),
							WorkCenterID: z.string().nullish(),
							WorkCenterName: z.string().nullish(),
							WorkCenterCode: z.string().nullish(),
							WorkCenterCoManProcurementType: z.json().nullish(),
							ComponentLocationID: z.json().nullish(),
							IsDropShip: z.boolean().nullish(),
							IsBackflush: z.boolean().nullish(),
							Attachments: z
								.array(
									z.looseObject({
										AttachmentID: z.string().nullish(),
										FileName: z.string().nullish(),
										Date: z.string().nullish(),
										ContentType: z.string().nullish(),
										Position: numeric.nullish(),
										Content: z.json().nullish(),
									}),
								)
								.nullish(),
							Components: z
								.array(
									z.looseObject({
										OrderComponentID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										Available: numeric.nullish(),
										Quantity: numeric.nullish(),
										TotalQuantity: numeric.nullish(),
										WastageQty: numeric.nullish(),
										WastagePercent: numeric.nullish(),
										Cost: numeric.nullish(),
										TotalCost: numeric.nullish(),
										ProductCost: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										ProductType: z.string().nullish(),
										Position: numeric.nullish(),
										SalePriceTier: numeric.nullish(),
										IsAlternative: z.boolean().nullish(),
										IsBackflush: z.boolean().nullish(),
									}),
								)
								.nullish(),
							Notes: z.array(z.json()).nullish(),
							Resources: z
								.array(
									z.looseObject({
										OrderResourceID: z.string().nullish(),
										ResourceID: z.string().nullish(),
										ResourceCode: z.string().nullish(),
										ResourceName: z.string().nullish(),
										Quantity: numeric.nullish(),
										Cost: numeric.nullish(),
										TotalCost: numeric.nullish(),
										ResourceCost: numeric.nullish(),
										CycleTime: numeric.nullish(),
										Position: numeric.nullish(),
										CostCalculationType: z.string().nullish(),
									}),
								)
								.nullish(),
							OperationLinks: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										RelatedOperationID: z.json().nullish(),
										RelationType: numeric.nullish(),
									}),
								)
								.nullish(),
							InputProducts: z.array(z.json()).nullish(),
							OutputProducts: z.array(z.json()).nullish(),
							FinishedProducts: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				Deliveries: z.array(z.json()).nullish(),
				SourceTasks: z
					.array(
						z.looseObject({
							SourceTaskID: z.string().nullish(),
							SourceTaskNumber: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const productionOrdersCreateOutput = z.looseObject({
	ProductionOrders: z
		.array(
			z.looseObject({
				ProductionOrderID: z.string().nullish(),
				ProductID: z.string().nullish(),
				ProductName: z.string().nullish(),
				ProductSKU: z.string().nullish(),
				OrderNumber: z.string().nullish(),
				LocationID: z.string().nullish(),
				LocationName: z.string().nullish(),
				CostingMethod: z.string().nullish(),
				WarehouseID: z.json().nullish(),
				WarehouseName: z.json().nullish(),
				Unit: z.string().nullish(),
				OrderStatus: z.string().nullish(),
				Status: z.string().nullish(),
				SourceName: numeric.nullish(),
				SourceTaskID: z.json().nullish(),
				SourceTaskNumber: z.json().nullish(),
				WIPAccountCode: z.string().nullish(),
				FinishedGoodsAccountCode: z.string().nullish(),
				Quantity: numeric.nullish(),
				BOMQuantity: numeric.nullish(),
				CapacityCalculationType: z.string().nullish(),
				StartDate: z.string().nullish(),
				ReleaseDate: z.string().nullish(),
				RequiredByDate: z.string().nullish(),
				CompletionDate: z.json().nullish(),
				IsIgnoreLeadTime: z.boolean().nullish(),
				RetailID: z.json().nullish(),
				Comments: z.json().nullish(),
				StartUpdate: z.boolean().nullish(),
				PlannedBy: z.json().nullish(),
				ReleasedBy: z.json().nullish(),
				OrderCycleTime: z.json().nullish(),
				BOMVersion: numeric.nullish(),
				BOMName: z.json().nullish(),
				Tags: z.json().nullish(),
				CustomField1: z.string().nullish(),
				CustomField2: z.string().nullish(),
				CustomField3: z.string().nullish(),
				CustomField4: z.string().nullish(),
				CustomField5: z.string().nullish(),
				CustomField6: z.string().nullish(),
				CustomField7: z.string().nullish(),
				CustomField8: z.string().nullish(),
				CustomField9: z.string().nullish(),
				CustomField10: z.string().nullish(),
				IssueMethodComponent: numeric.nullish(),
				IssueMethodParameter: numeric.nullish(),
				RunSize: numeric.nullish(),
				Operations: z
					.array(
						z.looseObject({
							OperationID: z.string().nullish(),
							Order: numeric.nullish(),
							Name: z.string().nullish(),
							CycleTime: numeric.nullish(),
							UnitsPerCycle: numeric.nullish(),
							TotalCycleTime: numeric.nullish(),
							TotalUnitsPerCycle: numeric.nullish(),
							OperationType: z.string().nullish(),
							WorkCenterID: z.string().nullish(),
							WorkCenterName: z.string().nullish(),
							WorkCenterCode: z.string().nullish(),
							WorkCenterCoManProcurementType: z.json().nullish(),
							ComponentLocationID: z.json().nullish(),
							IsDropShip: z.boolean().nullish(),
							Attachments: z.array(z.json()).nullish(),
							IsBackflush: z.boolean().nullish(),
							Components: z
								.array(
									z.looseObject({
										OrderComponentID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										Available: numeric.nullish(),
										Quantity: numeric.nullish(),
										TotalQuantity: numeric.nullish(),
										WastageQty: numeric.nullish(),
										WastagePercent: numeric.nullish(),
										Cost: numeric.nullish(),
										TotalCost: numeric.nullish(),
										ProductCost: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										ProductType: z.string().nullish(),
										Position: numeric.nullish(),
										SalePriceTier: numeric.nullish(),
										IsAlternative: z.boolean().nullish(),
										IsBackflush: z.boolean().nullish(),
									}),
								)
								.nullish(),
							Notes: z
								.array(
									z.looseObject({
										NoteID: z.string().nullish(),
										Note: z.string().nullish(),
										Position: numeric.nullish(),
									}),
								)
								.nullish(),
							Resources: z
								.array(
									z.looseObject({
										OrderResourceID: z.string().nullish(),
										ResourceID: z.string().nullish(),
										ResourceCode: z.string().nullish(),
										ResourceName: z.string().nullish(),
										Quantity: numeric.nullish(),
										Cost: numeric.nullish(),
										TotalCost: numeric.nullish(),
										ResourceCost: numeric.nullish(),
										CycleTime: numeric.nullish(),
										Position: numeric.nullish(),
										CostCalculationType: z.string().nullish(),
									}),
								)
								.nullish(),
							OperationLinks: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										RelatedOperationID: z.string().nullish(),
										RelationType: numeric.nullish(),
									}),
								)
								.nullish(),
							InputProducts: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										CostCalculationType: z.string().nullish(),
										PriceTier: numeric.nullish(),
										Ratio: numeric.nullish(),
										OutputQuantity: numeric.nullish(),
										TotalOutputQuantity: numeric.nullish(),
										Cost: numeric.nullish(),
										TotalCost: numeric.nullish(),
										AverageCost: numeric.nullish(),
										FixedCost: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										Position: numeric.nullish(),
										WastageCost: numeric.nullish(),
									}),
								)
								.nullish(),
							OutputProducts: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										CostCalculationType: z.string().nullish(),
										PriceTier: numeric.nullish(),
										Ratio: numeric.nullish(),
										OutputQuantity: numeric.nullish(),
										TotalOutputQuantity: numeric.nullish(),
										Cost: numeric.nullish(),
										TotalCost: numeric.nullish(),
										AverageCost: numeric.nullish(),
										FixedCost: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										Position: numeric.nullish(),
										WastageCost: numeric.nullish(),
									}),
								)
								.nullish(),
							FinishedProducts: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										CostCalculationType: z.string().nullish(),
										PriceTier: numeric.nullish(),
										Ratio: numeric.nullish(),
										OutputQuantity: numeric.nullish(),
										TotalOutputQuantity: numeric.nullish(),
										Cost: numeric.nullish(),
										TotalCost: numeric.nullish(),
										AverageCost: numeric.nullish(),
										FixedCost: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										Position: numeric.nullish(),
										WastageCost: numeric.nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				Deliveries: z.array(z.json()).nullish(),
				SourceTasks: z
					.array(
						z.looseObject({
							SourceTaskID: z.string().nullish(),
							SourceTaskNumber: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const productionOrdersUpdateOutput = z.looseObject({
	ProductionOrders: z
		.array(
			z.looseObject({
				ProductionOrderID: z.string().nullish(),
				ProductID: z.string().nullish(),
				ProductName: z.string().nullish(),
				ProductSKU: z.string().nullish(),
				OrderNumber: z.string().nullish(),
				LocationID: z.string().nullish(),
				LocationName: z.string().nullish(),
				CostingMethod: z.string().nullish(),
				WarehouseID: z.json().nullish(),
				WarehouseName: z.json().nullish(),
				Unit: z.string().nullish(),
				OrderStatus: z.string().nullish(),
				Status: z.string().nullish(),
				SourceName: numeric.nullish(),
				SourceTaskID: z.json().nullish(),
				SourceTaskNumber: z.json().nullish(),
				WIPAccountCode: z.string().nullish(),
				FinishedGoodsAccountCode: z.string().nullish(),
				Quantity: numeric.nullish(),
				BOMQuantity: numeric.nullish(),
				CapacityCalculationType: z.string().nullish(),
				StartDate: z.string().nullish(),
				ReleaseDate: z.string().nullish(),
				RequiredByDate: z.string().nullish(),
				CompletionDate: z.json().nullish(),
				IsIgnoreLeadTime: z.boolean().nullish(),
				RetailID: z.json().nullish(),
				Comments: z.json().nullish(),
				StartUpdate: z.boolean().nullish(),
				PlannedBy: z.json().nullish(),
				ReleasedBy: z.json().nullish(),
				OrderCycleTime: z.json().nullish(),
				BOMVersion: numeric.nullish(),
				BOMName: z.json().nullish(),
				Tags: z.json().nullish(),
				CustomField1: z.string().nullish(),
				CustomField2: z.string().nullish(),
				CustomField3: z.string().nullish(),
				CustomField4: z.string().nullish(),
				CustomField5: z.string().nullish(),
				CustomField6: z.string().nullish(),
				CustomField7: z.string().nullish(),
				CustomField8: z.string().nullish(),
				CustomField9: z.string().nullish(),
				CustomField10: z.string().nullish(),
				IssueMethodComponent: numeric.nullish(),
				IssueMethodParameter: numeric.nullish(),
				RunSize: numeric.nullish(),
				Operations: z
					.array(
						z.looseObject({
							OperationID: z.string().nullish(),
							Order: numeric.nullish(),
							Name: z.string().nullish(),
							CycleTime: numeric.nullish(),
							UnitsPerCycle: numeric.nullish(),
							TotalCycleTime: numeric.nullish(),
							TotalUnitsPerCycle: numeric.nullish(),
							OperationType: z.string().nullish(),
							WorkCenterID: z.string().nullish(),
							WorkCenterName: z.string().nullish(),
							WorkCenterCode: z.string().nullish(),
							WorkCenterCoManProcurementType: z.json().nullish(),
							ComponentLocationID: z.json().nullish(),
							IsDropShip: z.boolean().nullish(),
							Attachments: z.array(z.json()).nullish(),
							IsBackflush: z.boolean().nullish(),
							Components: z
								.array(
									z.looseObject({
										OrderComponentID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										Available: numeric.nullish(),
										Quantity: numeric.nullish(),
										TotalQuantity: numeric.nullish(),
										WastageQty: numeric.nullish(),
										WastagePercent: numeric.nullish(),
										Cost: numeric.nullish(),
										TotalCost: numeric.nullish(),
										ProductCost: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										ProductType: z.string().nullish(),
										Position: numeric.nullish(),
										SalePriceTier: numeric.nullish(),
										IsAlternative: z.boolean().nullish(),
										IsBackflush: z.boolean().nullish(),
									}),
								)
								.nullish(),
							Notes: z
								.array(
									z.looseObject({
										NoteID: z.string().nullish(),
										Note: z.string().nullish(),
										Position: numeric.nullish(),
									}),
								)
								.nullish(),
							Resources: z
								.array(
									z.looseObject({
										OrderResourceID: z.string().nullish(),
										ResourceID: z.string().nullish(),
										ResourceCode: z.string().nullish(),
										ResourceName: z.string().nullish(),
										Quantity: numeric.nullish(),
										Cost: numeric.nullish(),
										TotalCost: numeric.nullish(),
										ResourceCost: numeric.nullish(),
										CycleTime: numeric.nullish(),
										Position: numeric.nullish(),
										CostCalculationType: z.string().nullish(),
									}),
								)
								.nullish(),
							OperationLinks: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										RelatedOperationID: z.json().nullish(),
										RelationType: numeric.nullish(),
									}),
								)
								.nullish(),
							InputProducts: z.array(z.json()).nullish(),
							OutputProducts: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										CostCalculationType: z.string().nullish(),
										PriceTier: numeric.nullish(),
										Ratio: numeric.nullish(),
										OutputQuantity: numeric.nullish(),
										TotalOutputQuantity: numeric.nullish(),
										Cost: numeric.nullish(),
										TotalCost: numeric.nullish(),
										AverageCost: numeric.nullish(),
										FixedCost: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										Position: numeric.nullish(),
										WastageCost: numeric.nullish(),
									}),
								)
								.nullish(),
							FinishedProducts: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				Deliveries: z.array(z.json()).nullish(),
				SourceTasks: z
					.array(
						z.looseObject({
							SourceTaskID: z.string().nullish(),
							SourceTaskNumber: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const productionOrdersAuthoriseOutput = z.looseObject({
	ProductionOrders: z
		.array(
			z.looseObject({
				ProductionOrderID: z.string().nullish(),
				ProductID: z.string().nullish(),
				ProductName: z.string().nullish(),
				ProductSKU: z.string().nullish(),
				OrderNumber: z.string().nullish(),
				LocationID: z.string().nullish(),
				LocationName: z.string().nullish(),
				CostingMethod: z.string().nullish(),
				WarehouseID: z.json().nullish(),
				WarehouseName: z.json().nullish(),
				Unit: z.string().nullish(),
				OrderStatus: z.string().nullish(),
				Status: z.string().nullish(),
				SourceName: numeric.nullish(),
				SourceTaskID: z.json().nullish(),
				SourceTaskNumber: z.json().nullish(),
				WIPAccountCode: z.string().nullish(),
				FinishedGoodsAccountCode: z.string().nullish(),
				Quantity: numeric.nullish(),
				BOMQuantity: numeric.nullish(),
				CapacityCalculationType: z.string().nullish(),
				StartDate: z.string().nullish(),
				ReleaseDate: z.string().nullish(),
				RequiredByDate: z.string().nullish(),
				CompletionDate: z.json().nullish(),
				IsIgnoreLeadTime: z.boolean().nullish(),
				RetailID: z.json().nullish(),
				Comments: z.json().nullish(),
				StartUpdate: z.boolean().nullish(),
				PlannedBy: z.string().nullish(),
				ReleasedBy: z.json().nullish(),
				OrderCycleTime: z.json().nullish(),
				BOMVersion: numeric.nullish(),
				BOMName: z.json().nullish(),
				Tags: z.json().nullish(),
				CustomField1: z.string().nullish(),
				CustomField2: z.string().nullish(),
				CustomField3: z.string().nullish(),
				CustomField4: z.string().nullish(),
				CustomField5: z.string().nullish(),
				CustomField6: z.string().nullish(),
				CustomField7: z.string().nullish(),
				CustomField8: z.string().nullish(),
				CustomField9: z.string().nullish(),
				CustomField10: z.string().nullish(),
				IssueMethodComponent: numeric.nullish(),
				IssueMethodParameter: numeric.nullish(),
				RunSize: numeric.nullish(),
				Operations: z
					.array(
						z.looseObject({
							OperationID: z.string().nullish(),
							Order: numeric.nullish(),
							Name: z.string().nullish(),
							CycleTime: numeric.nullish(),
							UnitsPerCycle: numeric.nullish(),
							TotalCycleTime: numeric.nullish(),
							TotalUnitsPerCycle: numeric.nullish(),
							OperationType: z.string().nullish(),
							WorkCenterID: z.string().nullish(),
							WorkCenterName: z.string().nullish(),
							WorkCenterCode: z.string().nullish(),
							WorkCenterCoManProcurementType: z.json().nullish(),
							ComponentLocationID: z.json().nullish(),
							IsDropShip: z.boolean().nullish(),
							Attachments: z.array(z.json()).nullish(),
							IsBackflush: z.boolean().nullish(),
							Components: z
								.array(
									z.looseObject({
										OrderComponentID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										Available: numeric.nullish(),
										Quantity: numeric.nullish(),
										TotalQuantity: numeric.nullish(),
										WastageQty: numeric.nullish(),
										WastagePercent: numeric.nullish(),
										Cost: numeric.nullish(),
										TotalCost: numeric.nullish(),
										ProductCost: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										ProductType: z.string().nullish(),
										Position: numeric.nullish(),
										SalePriceTier: numeric.nullish(),
										IsAlternative: z.boolean().nullish(),
										IsBackflush: z.boolean().nullish(),
									}),
								)
								.nullish(),
							Notes: z
								.array(
									z.looseObject({
										NoteID: z.string().nullish(),
										Note: z.string().nullish(),
										Position: numeric.nullish(),
									}),
								)
								.nullish(),
							Resources: z
								.array(
									z.looseObject({
										OrderResourceID: z.string().nullish(),
										ResourceID: z.string().nullish(),
										ResourceCode: z.string().nullish(),
										ResourceName: z.string().nullish(),
										Quantity: numeric.nullish(),
										Cost: numeric.nullish(),
										TotalCost: numeric.nullish(),
										ResourceCost: numeric.nullish(),
										CycleTime: numeric.nullish(),
										Position: numeric.nullish(),
										CostCalculationType: z.string().nullish(),
									}),
								)
								.nullish(),
							OperationLinks: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										RelatedOperationID: z.json().nullish(),
										RelationType: numeric.nullish(),
									}),
								)
								.nullish(),
							InputProducts: z.array(z.json()).nullish(),
							OutputProducts: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										CostCalculationType: z.string().nullish(),
										PriceTier: numeric.nullish(),
										Ratio: numeric.nullish(),
										OutputQuantity: numeric.nullish(),
										TotalOutputQuantity: numeric.nullish(),
										Cost: numeric.nullish(),
										TotalCost: numeric.nullish(),
										AverageCost: numeric.nullish(),
										FixedCost: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										Position: numeric.nullish(),
										WastageCost: numeric.nullish(),
									}),
								)
								.nullish(),
							FinishedProducts: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				Deliveries: z.array(z.json()).nullish(),
				SourceTasks: z
					.array(
						z.looseObject({
							SourceTaskID: z.string().nullish(),
							SourceTaskNumber: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const productionOrdersReleaseOutput = z.looseObject({
	Warning: z.string().nullish(),
	ProductionOrders: z
		.array(
			z.looseObject({
				ProductionOrderID: z.string().nullish(),
				ProductID: z.string().nullish(),
				ProductName: z.string().nullish(),
				ProductSKU: z.string().nullish(),
				OrderNumber: z.string().nullish(),
				LocationID: z.string().nullish(),
				LocationName: z.string().nullish(),
				CostingMethod: z.string().nullish(),
				WarehouseID: z.json().nullish(),
				WarehouseName: z.json().nullish(),
				Unit: z.string().nullish(),
				OrderStatus: z.string().nullish(),
				Status: z.string().nullish(),
				SourceName: numeric.nullish(),
				SourceTaskID: z.json().nullish(),
				SourceTaskNumber: z.json().nullish(),
				WIPAccountCode: z.string().nullish(),
				FinishedGoodsAccountCode: z.string().nullish(),
				Quantity: numeric.nullish(),
				BOMQuantity: numeric.nullish(),
				CapacityCalculationType: z.string().nullish(),
				StartDate: z.string().nullish(),
				ReleaseDate: z.string().nullish(),
				RequiredByDate: z.string().nullish(),
				CompletionDate: z.json().nullish(),
				IsIgnoreLeadTime: z.boolean().nullish(),
				RetailID: z.json().nullish(),
				Comments: z.json().nullish(),
				StartUpdate: z.boolean().nullish(),
				PlannedBy: z.string().nullish(),
				ReleasedBy: z.string().nullish(),
				OrderCycleTime: numeric.nullish(),
				BOMVersion: numeric.nullish(),
				BOMName: z.json().nullish(),
				Tags: z.json().nullish(),
				CustomField1: z.string().nullish(),
				CustomField2: z.string().nullish(),
				CustomField3: z.string().nullish(),
				CustomField4: z.string().nullish(),
				CustomField5: z.string().nullish(),
				CustomField6: z.string().nullish(),
				CustomField7: z.string().nullish(),
				CustomField8: z.string().nullish(),
				CustomField9: z.string().nullish(),
				CustomField10: z.string().nullish(),
				IssueMethodComponent: numeric.nullish(),
				IssueMethodParameter: numeric.nullish(),
				RunSize: numeric.nullish(),
				Operations: z
					.array(
						z.looseObject({
							OperationID: z.string().nullish(),
							Order: numeric.nullish(),
							Name: z.string().nullish(),
							CycleTime: numeric.nullish(),
							UnitsPerCycle: numeric.nullish(),
							TotalCycleTime: numeric.nullish(),
							TotalUnitsPerCycle: numeric.nullish(),
							OperationType: z.string().nullish(),
							WorkCenterID: z.string().nullish(),
							WorkCenterName: z.string().nullish(),
							WorkCenterCode: z.string().nullish(),
							WorkCenterCoManProcurementType: z.json().nullish(),
							ComponentLocationID: z.json().nullish(),
							IsDropShip: z.boolean().nullish(),
							Attachments: z.array(z.json()).nullish(),
							IsBackflush: z.boolean().nullish(),
							Components: z
								.array(
									z.looseObject({
										OrderComponentID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										Available: numeric.nullish(),
										Quantity: numeric.nullish(),
										TotalQuantity: numeric.nullish(),
										WastageQty: numeric.nullish(),
										WastagePercent: numeric.nullish(),
										Cost: numeric.nullish(),
										TotalCost: numeric.nullish(),
										ProductCost: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										ProductType: z.string().nullish(),
										Position: numeric.nullish(),
										SalePriceTier: numeric.nullish(),
										IsAlternative: z.boolean().nullish(),
										IsBackflush: z.boolean().nullish(),
									}),
								)
								.nullish(),
							Notes: z
								.array(
									z.looseObject({
										NoteID: z.string().nullish(),
										Note: z.string().nullish(),
										Position: numeric.nullish(),
									}),
								)
								.nullish(),
							Resources: z
								.array(
									z.looseObject({
										OrderResourceID: z.string().nullish(),
										ResourceID: z.string().nullish(),
										ResourceCode: z.string().nullish(),
										ResourceName: z.string().nullish(),
										Quantity: numeric.nullish(),
										Cost: numeric.nullish(),
										TotalCost: numeric.nullish(),
										ResourceCost: numeric.nullish(),
										CycleTime: numeric.nullish(),
										Position: numeric.nullish(),
										CostCalculationType: z.string().nullish(),
									}),
								)
								.nullish(),
							OperationLinks: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										RelatedOperationID: z.json().nullish(),
										RelationType: numeric.nullish(),
									}),
								)
								.nullish(),
							InputProducts: z.array(z.json()).nullish(),
							OutputProducts: z
								.array(
									z.looseObject({
										ID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductSKU: z.string().nullish(),
										CostCalculationType: z.string().nullish(),
										PriceTier: numeric.nullish(),
										Ratio: numeric.nullish(),
										OutputQuantity: numeric.nullish(),
										TotalOutputQuantity: numeric.nullish(),
										Cost: numeric.nullish(),
										TotalCost: numeric.nullish(),
										AverageCost: numeric.nullish(),
										FixedCost: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										Position: numeric.nullish(),
										WastageCost: numeric.nullish(),
									}),
								)
								.nullish(),
							FinishedProducts: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
				Deliveries: z.array(z.json()).nullish(),
				SourceTasks: z
					.array(
						z.looseObject({
							SourceTaskID: z.string().nullish(),
							SourceTaskNumber: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const productionOrdersUndoOutput = z.looseObject({
	Message: z.string().nullish(),
	ProductionOrderID: z.string().nullish(),
});
const productionOrdersVoidOutput = z.looseObject({
	Message: z.string().nullish(),
	ProductionOrderID: z.string().nullish(),
});
const productionOrdersGetReferenceDataOutput = z.looseObject({
	ProductionOrderTags: z.array(z.string()).nullish(),
	ChartOfAccounts: z
		.array(
			z.looseObject({
				Code: z.string().nullish(),
				Status: z.string().nullish(),
				Name: z.string().nullish(),
				Type: z.string().nullish(),
				Description: z.string().nullish(),
				Class: z.string().nullish(),
				SystemAccount: z.json().nullish(),
				SystemAccountCode: z.json().nullish(),
				BankAccountNumber: z.json().nullish(),
				BankAccountId: z.json().nullish(),
				ForPayments: z.boolean().nullish(),
				DisplayName: z.string().nullish(),
			}),
		)
		.nullish(),
	ShopFloorLocations: z
		.array(
			z.looseObject({
				LocationID: z.string().nullish(),
				Description: z.string().nullish(),
				IsDefault: z.boolean().nullish(),
				UseForFixedAssetsOnly: z.boolean().nullish(),
				IsShopFloor: z.boolean().nullish(),
				IsCoMan: z.boolean().nullish(),
			}),
		)
		.nullish(),
	LogisticsPaths: z
		.array(
			z.looseObject({
				PathID: z.string().nullish(),
				WarehouseLocationID: z.string().nullish(),
				WarehouseLocation: z.string().nullish(),
				ShopFloorLocationID: z.string().nullish(),
				ShopFloorLocation: z.string().nullish(),
				RetailLocationID: z.string().nullish(),
				RetailLocation: z.string().nullish(),
			}),
		)
		.nullish(),
	WorkCenters: z
		.array(
			z.looseObject({
				WorkCenterID: z.string().nullish(),
				Code: z.string().nullish(),
				Name: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				IsCoMan: z.boolean().nullish(),
				Locations: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							LocationID: z.string().nullish(),
							Type: z.string().nullish(),
							LocationName: z.string().nullish(),
						}),
					)
					.nullish(),
				CoManProcurementType: z.string().nullish(),
			}),
		)
		.nullish(),
	PriceTiers: z.array(z.json()).nullish(),
	InventoryControlAccount: z.string().nullish(),
	WipAccount: z.string().nullish(),
	SuspendReasons: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Reason: z.string().nullish(),
				WorkCenterIDs: z.string().nullish(),
			}),
		)
		.nullish(),
});
const productionOrdersListAttachmentsOutput = z.looseObject({
	ProductionOrderID: z.string().nullish(),
	OrderAttachments: z
		.array(
			z.looseObject({
				AttachmentID: z.string().nullish(),
				FileName: z.string().nullish(),
				Date: z.string().nullish(),
				ContentType: z.string().nullish(),
				IsProcessed: z.boolean().nullish(),
				UserName: z.string().nullish(),
				Content: z.json().nullish(),
				ExternalDownloadLink: z.json().nullish(),
				ExternalViewLink: z.json().nullish(),
			}),
		)
		.nullish(),
	OrderOperationAttachments: z.array(z.json()).nullish(),
	OrderOperationResourceAttachments: z.array(z.json()).nullish(),
});
const productionOrdersMarkAttachmentOutput = z.looseObject({
	AttachmentID: z.string().nullish(),
	FileName: z.string().nullish(),
	Date: z.string().nullish(),
	ContentType: z.string().nullish(),
	IsProcessed: z.boolean().nullish(),
	UserName: z.string().nullish(),
	Content: z.json().nullish(),
	ExternalDownloadLink: z.json().nullish(),
	ExternalViewLink: z.json().nullish(),
});
const productionOrdersDeleteAttachmentOutput = z.json();
const productionRunsListOutput = z.looseObject({
	ProductionOrderID: z.string().nullish(),
	OrderNumber: z.string().nullish(),
	Runs: z
		.array(
			z.looseObject({
				RunID: z.string().nullish(),
				Number: numeric.nullish(),
				Status: z.string().nullish(),
				Quantity: numeric.nullish(),
				WIPAccount: z.string().nullish(),
				StartDate: z.json().nullish(),
				EndDate: z.json().nullish(),
				DueDate: z.json().nullish(),
				ReceivedDate: z.json().nullish(),
				ScheduleStart: z.json().nullish(),
				ScheduleDue: z.json().nullish(),
				IssueMethodParameter: numeric.nullish(),
				Operations: z
					.array(
						z.looseObject({
							OperationID: z.string().nullish(),
							Status: z.string().nullish(),
							Order: numeric.nullish(),
							Name: z.string().nullish(),
							PlannedTime: numeric.nullish(),
							ActualTime: z.json().nullish(),
							UnitsPerCycle: numeric.nullish(),
							WorkCenterID: z.string().nullish(),
							WorkCenterName: z.string().nullish(),
							OperationType: z.string().nullish(),
							WorkCenterCode: z.string().nullish(),
							StartDate: z.json().nullish(),
							EndDate: z.json().nullish(),
							DueDate: z.json().nullish(),
							IsDropShip: z.boolean().nullish(),
							IsBackflush: z.boolean().nullish(),
							Components: z
								.array(
									z.looseObject({
										RunComponentID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductCode: z.string().nullish(),
										Quantity: numeric.nullish(),
										ExpectedQuantity: numeric.nullish(),
										WastageQty: numeric.nullish(),
										WastagePercent: numeric.nullish(),
										BatchSN: z.json().nullish(),
										ExpiryDate: z.json().nullish(),
										UnitCost: numeric.nullish(),
										LocationID: z.string().nullish(),
										LocationName: z.string().nullish(),
										ProductCost: numeric.nullish(),
										Available: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										ReservedQuantity: z.json().nullish(),
										IsReserved: z.boolean().nullish(),
										IsBackflush: z.boolean().nullish(),
									}),
								)
								.nullish(),
							Resources: z
								.array(
									z.looseObject({
										ResourceID: z.string().nullish(),
										ResourceName: z.string().nullish(),
										ResourceCode: z.string().nullish(),
										UnitCost: numeric.nullish(),
										Quantity: numeric.nullish(),
										Cost: numeric.nullish(),
										CycleTime: numeric.nullish(),
										Available: numeric.nullish(),
									}),
								)
								.nullish(),
							ResourceCosts: z.array(z.json()).nullish(),
							FinishedProducts: z.array(z.json()).nullish(),
							OutputProducts: z.array(z.json()).nullish(),
							InputProducts: z.array(z.json()).nullish(),
							CoManTasks: z.array(z.json()).nullish(),
							CoManTaskLines: z.array(z.json()).nullish(),
							Attachments: z.array(z.json()).nullish(),
							Notes: z.array(z.json()).nullish(),
							SuspendReason: z.json().nullish(),
							CoManStatus: z.json().nullish(),
							ManualStartDate: z.json().nullish(),
							ManualEndDate: z.json().nullish(),
						}),
					)
					.nullish(),
				Output: z.array(z.json()).nullish(),
				PendingOutput: z.array(z.json()).nullish(),
				ManualJournals: z.array(z.json()).nullish(),
				Traceability: z
					.array(
						z.looseObject({
							TraceabilityID: z.string().nullish(),
							ProducedProductID: z.string().nullish(),
							ProducedProductBatchSN: z.string().nullish(),
							ProducedProductExpiryDate: z.json().nullish(),
							UsedProductID: z.string().nullish(),
							UsedProductBatchSN: z.string().nullish(),
							UsedProductExpiryDate: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const productionRunsCreateOutput = z.looseObject({
	Warnings: z.array(z.json()).nullish(),
	ProductionOrderID: z.string().nullish(),
	OrderNumber: z.string().nullish(),
	Runs: z
		.array(
			z.looseObject({
				RunID: z.string().nullish(),
				Number: numeric.nullish(),
				Status: z.string().nullish(),
				Quantity: numeric.nullish(),
				WIPAccount: z.string().nullish(),
				StartDate: z.json().nullish(),
				EndDate: z.json().nullish(),
				DueDate: z.json().nullish(),
				ReceivedDate: z.json().nullish(),
				IssueMethodParameter: numeric.nullish(),
				Operations: z
					.array(
						z.looseObject({
							OperationID: z.string().nullish(),
							Status: z.string().nullish(),
							Order: numeric.nullish(),
							Name: z.string().nullish(),
							PlannedTime: numeric.nullish(),
							ActualTime: z.json().nullish(),
							UnitsPerCycle: numeric.nullish(),
							WorkCenterID: z.string().nullish(),
							WorkCenterName: z.string().nullish(),
							OperationType: z.string().nullish(),
							WorkCenterCode: z.string().nullish(),
							StartDate: z.json().nullish(),
							EndDate: z.json().nullish(),
							DueDate: z.json().nullish(),
							IsDropShip: z.boolean().nullish(),
							IsBackflush: z.boolean().nullish(),
							Components: z
								.array(
									z.looseObject({
										RunComponentID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductCode: z.string().nullish(),
										Quantity: numeric.nullish(),
										ExpectedQuantity: numeric.nullish(),
										WastageQty: numeric.nullish(),
										WastagePercent: numeric.nullish(),
										BatchSN: z.json().nullish(),
										ExpiryDate: z.json().nullish(),
										UnitCost: numeric.nullish(),
										LocationID: z.string().nullish(),
										LocationName: z.string().nullish(),
										ProductCost: numeric.nullish(),
										Available: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										ReservedQuantity: z.json().nullish(),
										IsReserved: z.boolean().nullish(),
										IsBackflush: z.boolean().nullish(),
									}),
								)
								.nullish(),
							Resources: z
								.array(
									z.looseObject({
										ResourceID: z.string().nullish(),
										ResourceName: z.string().nullish(),
										ResourceCode: z.string().nullish(),
										UnitCost: numeric.nullish(),
										Quantity: numeric.nullish(),
										Cost: numeric.nullish(),
										CycleTime: numeric.nullish(),
										Available: numeric.nullish(),
									}),
								)
								.nullish(),
							ResourceCosts: z.array(z.json()).nullish(),
							FinishedProducts: z.array(z.json()).nullish(),
							OutputProducts: z.array(z.json()).nullish(),
							InputProducts: z.array(z.json()).nullish(),
							CoManTasks: z.array(z.json()).nullish(),
							CoManTaskLines: z.array(z.json()).nullish(),
							Attachments: z.array(z.json()).nullish(),
							Notes: z.array(z.json()).nullish(),
							SuspendReason: z.json().nullish(),
							CoManStatus: z.json().nullish(),
							ManualStartDate: z.json().nullish(),
							ManualEndDate: z.json().nullish(),
						}),
					)
					.nullish(),
				Output: z.array(z.json()).nullish(),
				PendingOutput: z.array(z.json()).nullish(),
				ManualJournals: z.array(z.json()).nullish(),
				Traceability: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const productionRunsUpdateOutput = z.looseObject({
	RunID: z.string().nullish(),
	Number: numeric.nullish(),
	Status: z.string().nullish(),
	Quantity: numeric.nullish(),
	WIPAccount: z.string().nullish(),
	StartDate: z.string().nullish(),
	EndDate: z.json().nullish(),
	DueDate: z.json().nullish(),
	ReceivedDate: z.string().nullish(),
	IssueMethodParameter: numeric.nullish(),
	Operations: z
		.array(
			z.looseObject({
				OperationID: z.string().nullish(),
				Status: z.string().nullish(),
				Order: numeric.nullish(),
				Name: z.string().nullish(),
				PlannedTime: numeric.nullish(),
				ActualTime: numeric.nullish(),
				UnitsPerCycle: numeric.nullish(),
				WorkCenterID: z.string().nullish(),
				WorkCenterName: z.string().nullish(),
				OperationType: z.string().nullish(),
				WorkCenterCode: z.string().nullish(),
				StartDate: z.string().nullish(),
				EndDate: z.json().nullish(),
				DueDate: z.json().nullish(),
				IsDropShip: z.boolean().nullish(),
				IsBackflush: z.boolean().nullish(),
				Components: z
					.array(
						z.looseObject({
							RunComponentID: z.string().nullish(),
							ProductID: z.string().nullish(),
							ProductName: z.string().nullish(),
							ProductCode: z.string().nullish(),
							Quantity: numeric.nullish(),
							ExpectedQuantity: numeric.nullish(),
							WastageQty: numeric.nullish(),
							WastagePercent: numeric.nullish(),
							BatchSN: z.string().nullish(),
							ExpiryDate: z.json().nullish(),
							UnitCost: numeric.nullish(),
							LocationID: z.string().nullish(),
							LocationName: z.string().nullish(),
							ProductCost: numeric.nullish(),
							Available: numeric.nullish(),
							CostingMethod: z.json().nullish(),
							Unit: z.string().nullish(),
							ReservedQuantity: numeric.nullish(),
							IsReserved: z.boolean().nullish(),
							IsBackflush: z.boolean().nullish(),
						}),
					)
					.nullish(),
				Resources: z
					.array(
						z.looseObject({
							RunResourceID: z.string().nullish(),
							ResourceID: z.string().nullish(),
							ResourceName: z.string().nullish(),
							ResourceCode: z.string().nullish(),
							UnitCost: numeric.nullish(),
							Quantity: numeric.nullish(),
							Cost: numeric.nullish(),
							CycleTime: numeric.nullish(),
							Available: numeric.nullish(),
						}),
					)
					.nullish(),
				Attachments: z
					.array(
						z.looseObject({
							AttachmentID: z.string().nullish(),
							FileName: z.string().nullish(),
							Date: z.string().nullish(),
							ContentType: z.string().nullish(),
							Content: z.string().nullish(),
							Position: numeric.nullish(),
						}),
					)
					.nullish(),
				Notes: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const productionRunsCompleteOutput = z.looseObject({
	Warnings: z.array(z.json()).nullish(),
	ProductionOrderID: z.string().nullish(),
	OrderNumber: z.string().nullish(),
	Runs: z
		.array(
			z.looseObject({
				RunID: z.string().nullish(),
				Number: numeric.nullish(),
				Status: z.string().nullish(),
				Quantity: numeric.nullish(),
				WIPAccount: z.string().nullish(),
				StartDate: z.string().nullish(),
				EndDate: z.string().nullish(),
				DueDate: z.json().nullish(),
				ReceivedDate: z.string().nullish(),
				ScheduleStart: z.string().nullish(),
				ScheduleDue: z.string().nullish(),
				IssueMethodParameter: numeric.nullish(),
				Operations: z
					.array(
						z.looseObject({
							OperationID: z.string().nullish(),
							Status: z.string().nullish(),
							Order: numeric.nullish(),
							Name: z.string().nullish(),
							PlannedTime: numeric.nullish(),
							ActualTime: numeric.nullish(),
							UnitsPerCycle: numeric.nullish(),
							WorkCenterID: z.string().nullish(),
							WorkCenterName: z.string().nullish(),
							OperationType: z.string().nullish(),
							WorkCenterCode: z.string().nullish(),
							StartDate: z.string().nullish(),
							EndDate: z.string().nullish(),
							DueDate: z.json().nullish(),
							IsDropShip: z.boolean().nullish(),
							Components: z
								.array(
									z.looseObject({
										RunComponentID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductCode: z.string().nullish(),
										Quantity: numeric.nullish(),
										ExpectedQuantity: numeric.nullish(),
										WastageQty: numeric.nullish(),
										WastagePercent: numeric.nullish(),
										BatchSN: z.string().nullish(),
										ExpiryDate: z.json().nullish(),
										UnitCost: numeric.nullish(),
										LocationID: z.string().nullish(),
										LocationName: z.string().nullish(),
										ProductCost: numeric.nullish(),
										Available: numeric.nullish(),
										CostingMethod: z.string().nullish(),
										Unit: z.string().nullish(),
										ReservedQuantity: numeric.nullish(),
										IsReserved: z.boolean().nullish(),
										IsBackflush: z.boolean().nullish(),
									}),
								)
								.nullish(),
							Resources: z.array(z.json()).nullish(),
							ResourceCosts: z.array(z.json()).nullish(),
							FinishedProducts: z.array(z.json()).nullish(),
							OutputProducts: z.array(z.json()).nullish(),
							InputProducts: z.array(z.json()).nullish(),
							CoManTasks: z.array(z.json()).nullish(),
							CoManTaskLines: z.array(z.json()).nullish(),
							Attachments: z.array(z.json()).nullish(),
							Notes: z.array(z.json()).nullish(),
							SuspendReason: z.json().nullish(),
							CoManStatus: z.json().nullish(),
							IsBackflush: z.boolean().nullish(),
							ManualStartDate: z.json().nullish(),
							ManualEndDate: z.json().nullish(),
						}),
					)
					.nullish(),
				Output: z
					.array(
						z.looseObject({
							ProductName: z.string().nullish(),
							Unit: z.string().nullish(),
							UnitCost: numeric.nullish(),
							CostingMethod: z.string().nullish(),
							Quantity: numeric.nullish(),
							WastageQuantity: numeric.nullish(),
							Received: z.boolean().nullish(),
							ReceivedDate: z.string().nullish(),
							LocationID: z.string().nullish(),
							LocationName: z.string().nullish(),
							ProductID: z.string().nullish(),
							ProductCode: z.string().nullish(),
							BatchSN: z.string().nullish(),
							ExpiryDate: z.json().nullish(),
						}),
					)
					.nullish(),
				PendingOutput: z.array(z.json()).nullish(),
				ManualJournals: z.array(z.json()).nullish(),
				Traceability: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const productionRunsUndoOutput = z.looseObject({
	ProductionOrderID: z.string().nullish(),
	ProductionRunID: z.string().nullish(),
	ApplyToRelatedTasks: z.boolean().nullish(),
	ErrorMessage: z.string().nullish(),
});
const productionRunsVoidOutput = z.looseObject({
	ProductionOrderID: z.string().nullish(),
	ProductionRunID: z.string().nullish(),
	ApplyToRelatedTasks: z.boolean().nullish(),
	ErrorMessage: z.string().nullish(),
});
const productionRunsSaveJournalsOutput = z.looseObject({
	Warnings: z.array(z.json()).nullish(),
	ProductionOrderID: z.string().nullish(),
	OrderNumber: z.string().nullish(),
	Runs: z
		.array(
			z.looseObject({
				RunID: z.string().nullish(),
				Number: numeric.nullish(),
				Status: z.string().nullish(),
				Quantity: numeric.nullish(),
				WIPAccount: z.string().nullish(),
				StartDate: z.string().nullish(),
				EndDate: z.string().nullish(),
				DueDate: z.json().nullish(),
				ReceivedDate: z.string().nullish(),
				Operations: z
					.array(
						z.looseObject({
							OperationID: z.string().nullish(),
							Status: z.string().nullish(),
							Order: numeric.nullish(),
							Name: z.string().nullish(),
							PlannedTime: numeric.nullish(),
							ActualTime: numeric.nullish(),
							UnitsPerCycle: numeric.nullish(),
							WorkCenterID: z.string().nullish(),
							WorkCenterName: z.string().nullish(),
							OperationType: z.string().nullish(),
							WorkCenterCode: z.string().nullish(),
							StartDate: z.string().nullish(),
							EndDate: z.string().nullish(),
							DueDate: z.json().nullish(),
							IsDropShip: z.boolean().nullish(),
							Components: z
								.array(
									z.looseObject({
										RunComponentID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductCode: z.string().nullish(),
										Quantity: numeric.nullish(),
										ExpectedQuantity: numeric.nullish(),
										WastageQty: numeric.nullish(),
										WastagePercent: numeric.nullish(),
										BatchSN: z.json().nullish(),
										ExpiryDate: z.json().nullish(),
										UnitCost: numeric.nullish(),
										LocationID: z.string().nullish(),
										LocationName: z.string().nullish(),
										ProductCost: numeric.nullish(),
										Available: numeric.nullish(),
										CostingMethod: z.json().nullish(),
										Unit: z.string().nullish(),
										ReservedQuantity: numeric.nullish(),
										IsReserved: z.boolean().nullish(),
									}),
								)
								.nullish(),
							Resources: z.array(z.json()).nullish(),
							ResourceCosts: z.array(z.json()).nullish(),
							FinishedProducts: z.array(z.json()).nullish(),
							OutputProducts: z.array(z.json()).nullish(),
							InputProducts: z.array(z.json()).nullish(),
							CoManTasks: z.array(z.json()).nullish(),
							CoManTaskLines: z.array(z.json()).nullish(),
							Attachments: z.array(z.json()).nullish(),
							Notes: z.array(z.json()).nullish(),
							SuspendReason: z.json().nullish(),
							CoManStatus: z.json().nullish(),
							ManualStartDate: z.json().nullish(),
							ManualEndDate: z.json().nullish(),
						}),
					)
					.nullish(),
				Output: z
					.array(
						z.looseObject({
							ProductName: z.string().nullish(),
							Unit: z.string().nullish(),
							UnitCost: numeric.nullish(),
							CostingMethod: z.string().nullish(),
							Quantity: numeric.nullish(),
							WastageQuantity: numeric.nullish(),
							Received: z.boolean().nullish(),
							ReceivedDate: z.string().nullish(),
							LocationID: z.string().nullish(),
							LocationName: z.string().nullish(),
							ProductID: z.string().nullish(),
							ProductCode: z.string().nullish(),
							BatchSN: z.string().nullish(),
							ExpiryDate: z.json().nullish(),
						}),
					)
					.nullish(),
				PendingOutput: z.array(z.json()).nullish(),
				ManualJournals: z
					.array(
						z.looseObject({
							Reference: z.string().nullish(),
							Amount: numeric.nullish(),
							Date: z.string().nullish(),
							Debit: z.string().nullish(),
							Credit: z.string().nullish(),
							OperationID: z.string().nullish(),
							OperationName: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const productionRunsStartOperationOutput = z.looseObject({
	Warnings: z.array(z.json()).nullish(),
	ProductionOrderID: z.string().nullish(),
	OrderNumber: z.string().nullish(),
	Runs: z
		.array(
			z.looseObject({
				RunID: z.string().nullish(),
				Number: numeric.nullish(),
				Status: z.string().nullish(),
				Quantity: numeric.nullish(),
				WIPAccount: z.string().nullish(),
				StartDate: z.string().nullish(),
				EndDate: z.json().nullish(),
				DueDate: z.json().nullish(),
				ReceivedDate: z.string().nullish(),
				IssueMethodParameter: numeric.nullish(),
				Operations: z
					.array(
						z.looseObject({
							OperationID: z.string().nullish(),
							Status: z.string().nullish(),
							Order: numeric.nullish(),
							Name: z.string().nullish(),
							PlannedTime: numeric.nullish(),
							ActualTime: z.json().nullish(),
							UnitsPerCycle: numeric.nullish(),
							WorkCenterID: z.string().nullish(),
							WorkCenterName: z.string().nullish(),
							OperationType: z.string().nullish(),
							WorkCenterCode: z.string().nullish(),
							StartDate: z.string().nullish(),
							EndDate: z.json().nullish(),
							DueDate: z.json().nullish(),
							IsDropShip: z.boolean().nullish(),
							IsBackflush: z.boolean().nullish(),
							Components: z
								.array(
									z.looseObject({
										RunComponentID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductCode: z.string().nullish(),
										Quantity: numeric.nullish(),
										ExpectedQuantity: numeric.nullish(),
										WastageQty: numeric.nullish(),
										WastagePercent: numeric.nullish(),
										BatchSN: z.string().nullish(),
										ExpiryDate: z.json().nullish(),
										UnitCost: numeric.nullish(),
										LocationID: z.string().nullish(),
										LocationName: z.string().nullish(),
										ProductCost: numeric.nullish(),
										Available: numeric.nullish(),
										CostingMethod: z.json().nullish(),
										Unit: z.string().nullish(),
										ReservedQuantity: numeric.nullish(),
										IsReserved: z.boolean().nullish(),
										IsBackflush: z.boolean().nullish(),
									}),
								)
								.nullish(),
							Resources: z
								.array(
									z.looseObject({
										ResourceID: z.string().nullish(),
										ResourceName: z.string().nullish(),
										ResourceCode: z.string().nullish(),
										UnitCost: numeric.nullish(),
										Quantity: numeric.nullish(),
										Cost: numeric.nullish(),
										CycleTime: numeric.nullish(),
										Available: numeric.nullish(),
									}),
								)
								.nullish(),
							ResourceCosts: z
								.array(
									z.looseObject({
										RunCostID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										AccountName: z.string().nullish(),
										ExpenseAccount: z.string().nullish(),
										Comments: z.json().nullish(),
										Cost: numeric.nullish(),
									}),
								)
								.nullish(),
							FinishedProducts: z.array(z.json()).nullish(),
							OutputProducts: z.array(z.json()).nullish(),
							InputProducts: z.array(z.json()).nullish(),
							CoManTasks: z.array(z.json()).nullish(),
							CoManTaskLines: z.array(z.json()).nullish(),
							Attachments: z
								.array(
									z.looseObject({
										AttachmentID: z.string().nullish(),
										FileName: z.string().nullish(),
										Date: z.string().nullish(),
										ContentType: z.string().nullish(),
										Content: z.string().nullish(),
										Position: numeric.nullish(),
									}),
								)
								.nullish(),
							Notes: z.array(z.json()).nullish(),
							SuspendReason: z.json().nullish(),
							CoManStatus: z.json().nullish(),
							ManualStartDate: z.string().nullish(),
							ManualEndDate: z.json().nullish(),
						}),
					)
					.nullish(),
				Output: z.array(z.json()).nullish(),
				PendingOutput: z.array(z.json()).nullish(),
				ManualJournals: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const productionRunsSuspendOperationOutput = z.looseObject({
	Warnings: z.array(z.json()).nullish(),
	ProductionOrderID: z.string().nullish(),
	OrderNumber: z.string().nullish(),
	Runs: z
		.array(
			z.looseObject({
				RunID: z.string().nullish(),
				Number: numeric.nullish(),
				Status: z.string().nullish(),
				Quantity: numeric.nullish(),
				WIPAccount: z.string().nullish(),
				StartDate: z.string().nullish(),
				EndDate: z.json().nullish(),
				DueDate: z.json().nullish(),
				ReceivedDate: z.string().nullish(),
				IssueMethodParameter: numeric.nullish(),
				Operations: z
					.array(
						z.looseObject({
							OperationID: z.string().nullish(),
							Status: z.string().nullish(),
							Order: numeric.nullish(),
							Name: z.string().nullish(),
							PlannedTime: numeric.nullish(),
							ActualTime: z.json().nullish(),
							UnitsPerCycle: numeric.nullish(),
							WorkCenterID: z.string().nullish(),
							WorkCenterName: z.string().nullish(),
							OperationType: z.string().nullish(),
							WorkCenterCode: z.string().nullish(),
							StartDate: z.string().nullish(),
							EndDate: z.json().nullish(),
							DueDate: z.json().nullish(),
							IsDropShip: z.boolean().nullish(),
							IsBackflush: z.boolean().nullish(),
							Components: z
								.array(
									z.looseObject({
										RunComponentID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductCode: z.string().nullish(),
										Quantity: numeric.nullish(),
										ExpectedQuantity: numeric.nullish(),
										WastageQty: numeric.nullish(),
										WastagePercent: numeric.nullish(),
										BatchSN: z.string().nullish(),
										ExpiryDate: z.json().nullish(),
										UnitCost: numeric.nullish(),
										LocationID: z.string().nullish(),
										LocationName: z.string().nullish(),
										ProductCost: numeric.nullish(),
										Available: numeric.nullish(),
										CostingMethod: z.json().nullish(),
										Unit: z.string().nullish(),
										ReservedQuantity: numeric.nullish(),
										IsReserved: z.boolean().nullish(),
										IsBackflush: z.boolean().nullish(),
									}),
								)
								.nullish(),
							Resources: z
								.array(
									z.looseObject({
										ResourceID: z.string().nullish(),
										ResourceName: z.string().nullish(),
										ResourceCode: z.string().nullish(),
										UnitCost: numeric.nullish(),
										Quantity: numeric.nullish(),
										Cost: numeric.nullish(),
										CycleTime: numeric.nullish(),
										Available: numeric.nullish(),
									}),
								)
								.nullish(),
							ResourceCosts: z
								.array(
									z.looseObject({
										RunCostID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										AccountName: z.string().nullish(),
										ExpenseAccount: z.string().nullish(),
										Comments: z.json().nullish(),
										Cost: numeric.nullish(),
									}),
								)
								.nullish(),
							FinishedProducts: z.array(z.json()).nullish(),
							OutputProducts: z.array(z.json()).nullish(),
							InputProducts: z.array(z.json()).nullish(),
							CoManTasks: z.array(z.json()).nullish(),
							CoManTaskLines: z.array(z.json()).nullish(),
							Attachments: z
								.array(
									z.looseObject({
										AttachmentID: z.string().nullish(),
										FileName: z.string().nullish(),
										Date: z.string().nullish(),
										ContentType: z.string().nullish(),
										Content: z.string().nullish(),
										Position: numeric.nullish(),
									}),
								)
								.nullish(),
							Notes: z.array(z.json()).nullish(),
							SuspendReason: z.json().nullish(),
							CoManStatus: z.json().nullish(),
							ManualStartDate: z.json().nullish(),
							ManualEndDate: z.json().nullish(),
						}),
					)
					.nullish(),
				Output: z.array(z.json()).nullish(),
				PendingOutput: z.array(z.json()).nullish(),
				ManualJournals: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const productionRunsResumeOperationOutput = z.looseObject({
	Warnings: z.array(z.json()).nullish(),
	ProductionOrderID: z.string().nullish(),
	OrderNumber: z.string().nullish(),
	Runs: z
		.array(
			z.looseObject({
				RunID: z.string().nullish(),
				Number: numeric.nullish(),
				Status: z.string().nullish(),
				Quantity: numeric.nullish(),
				WIPAccount: z.string().nullish(),
				StartDate: z.string().nullish(),
				EndDate: z.json().nullish(),
				DueDate: z.json().nullish(),
				ReceivedDate: z.string().nullish(),
				IssueMethodParameter: numeric.nullish(),
				Operations: z
					.array(
						z.looseObject({
							OperationID: z.string().nullish(),
							Status: z.string().nullish(),
							Order: numeric.nullish(),
							Name: z.string().nullish(),
							PlannedTime: numeric.nullish(),
							ActualTime: z.json().nullish(),
							UnitsPerCycle: numeric.nullish(),
							WorkCenterID: z.string().nullish(),
							WorkCenterName: z.string().nullish(),
							OperationType: z.string().nullish(),
							WorkCenterCode: z.string().nullish(),
							StartDate: z.string().nullish(),
							EndDate: z.json().nullish(),
							DueDate: z.json().nullish(),
							IsDropShip: z.boolean().nullish(),
							IsBackflush: z.boolean().nullish(),
							Components: z
								.array(
									z.looseObject({
										RunComponentID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductCode: z.string().nullish(),
										Quantity: numeric.nullish(),
										ExpectedQuantity: numeric.nullish(),
										WastageQty: numeric.nullish(),
										WastagePercent: numeric.nullish(),
										BatchSN: z.string().nullish(),
										ExpiryDate: z.json().nullish(),
										UnitCost: numeric.nullish(),
										LocationID: z.string().nullish(),
										LocationName: z.string().nullish(),
										ProductCost: numeric.nullish(),
										Available: numeric.nullish(),
										CostingMethod: z.json().nullish(),
										Unit: z.string().nullish(),
										ReservedQuantity: numeric.nullish(),
										IsReserved: z.boolean().nullish(),
										IsBackflush: z.boolean().nullish(),
									}),
								)
								.nullish(),
							Resources: z
								.array(
									z.looseObject({
										ResourceID: z.string().nullish(),
										ResourceName: z.string().nullish(),
										ResourceCode: z.string().nullish(),
										UnitCost: numeric.nullish(),
										Quantity: numeric.nullish(),
										Cost: numeric.nullish(),
										CycleTime: numeric.nullish(),
										Available: numeric.nullish(),
									}),
								)
								.nullish(),
							ResourceCosts: z
								.array(
									z.looseObject({
										RunCostID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										AccountName: z.string().nullish(),
										ExpenseAccount: z.string().nullish(),
										Comments: z.json().nullish(),
										Cost: numeric.nullish(),
									}),
								)
								.nullish(),
							FinishedProducts: z.array(z.json()).nullish(),
							OutputProducts: z.array(z.json()).nullish(),
							InputProducts: z.array(z.json()).nullish(),
							CoManTasks: z.array(z.json()).nullish(),
							CoManTaskLines: z.array(z.json()).nullish(),
							Attachments: z
								.array(
									z.looseObject({
										AttachmentID: z.string().nullish(),
										FileName: z.string().nullish(),
										Date: z.string().nullish(),
										ContentType: z.string().nullish(),
										Content: z.string().nullish(),
										Position: numeric.nullish(),
									}),
								)
								.nullish(),
							Notes: z.array(z.json()).nullish(),
							SuspendReason: z.json().nullish(),
							CoManStatus: z.json().nullish(),
							ManualStartDate: z.json().nullish(),
							ManualEndDate: z.json().nullish(),
						}),
					)
					.nullish(),
				Output: z.array(z.json()).nullish(),
				PendingOutput: z.array(z.json()).nullish(),
				ManualJournals: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const productionRunsCompleteOperationOutput = z.looseObject({
	Warnings: z.array(z.json()).nullish(),
	ProductionOrderID: z.string().nullish(),
	OrderNumber: z.string().nullish(),
	Runs: z
		.array(
			z.looseObject({
				RunID: z.string().nullish(),
				Number: numeric.nullish(),
				Status: z.string().nullish(),
				Quantity: numeric.nullish(),
				WIPAccount: z.string().nullish(),
				StartDate: z.string().nullish(),
				EndDate: z.string().nullish(),
				DueDate: z.json().nullish(),
				ReceivedDate: z.string().nullish(),
				IssueMethodParameter: numeric.nullish(),
				Operations: z
					.array(
						z.looseObject({
							OperationID: z.string().nullish(),
							Status: z.string().nullish(),
							Order: numeric.nullish(),
							Name: z.string().nullish(),
							PlannedTime: numeric.nullish(),
							ActualTime: numeric.nullish(),
							UnitsPerCycle: numeric.nullish(),
							WorkCenterID: z.string().nullish(),
							WorkCenterName: z.string().nullish(),
							OperationType: z.string().nullish(),
							WorkCenterCode: z.string().nullish(),
							StartDate: z.string().nullish(),
							EndDate: z.string().nullish(),
							DueDate: z.json().nullish(),
							IsDropShip: z.boolean().nullish(),
							IsBackflush: z.boolean().nullish(),
							Components: z
								.array(
									z.looseObject({
										RunComponentID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										ProductCode: z.string().nullish(),
										Quantity: numeric.nullish(),
										ExpectedQuantity: numeric.nullish(),
										WastageQty: numeric.nullish(),
										WastagePercent: numeric.nullish(),
										BatchSN: z.string().nullish(),
										ExpiryDate: z.json().nullish(),
										UnitCost: numeric.nullish(),
										LocationID: z.string().nullish(),
										LocationName: z.string().nullish(),
										ProductCost: numeric.nullish(),
										Available: numeric.nullish(),
										CostingMethod: z.json().nullish(),
										Unit: z.string().nullish(),
										ReservedQuantity: numeric.nullish(),
										IsReserved: z.boolean().nullish(),
										IsBackflush: z.boolean().nullish(),
									}),
								)
								.nullish(),
							Resources: z
								.array(
									z.looseObject({
										ResourceID: z.string().nullish(),
										ResourceName: z.string().nullish(),
										ResourceCode: z.string().nullish(),
										UnitCost: numeric.nullish(),
										Quantity: numeric.nullish(),
										Cost: numeric.nullish(),
										CycleTime: numeric.nullish(),
										Available: numeric.nullish(),
									}),
								)
								.nullish(),
							ResourceCosts: z
								.array(
									z.looseObject({
										RunCostID: z.string().nullish(),
										ProductID: z.string().nullish(),
										ProductName: z.string().nullish(),
										AccountName: z.string().nullish(),
										ExpenseAccount: z.string().nullish(),
										Comments: z.json().nullish(),
										Cost: numeric.nullish(),
									}),
								)
								.nullish(),
							FinishedProducts: z.array(z.json()).nullish(),
							OutputProducts: z.array(z.json()).nullish(),
							InputProducts: z.array(z.json()).nullish(),
							CoManTasks: z.array(z.json()).nullish(),
							CoManTaskLines: z.array(z.json()).nullish(),
							Attachments: z
								.array(
									z.looseObject({
										AttachmentID: z.string().nullish(),
										FileName: z.string().nullish(),
										Date: z.string().nullish(),
										ContentType: z.string().nullish(),
										Content: z.string().nullish(),
										Position: numeric.nullish(),
									}),
								)
								.nullish(),
							Notes: z.array(z.json()).nullish(),
							SuspendReason: z.json().nullish(),
							CoManStatus: z.json().nullish(),
							ManualStartDate: z.string().nullish(),
							ManualEndDate: z.string().nullish(),
						}),
					)
					.nullish(),
				Output: z.array(z.json()).nullish(),
				PendingOutput: z.array(z.json()).nullish(),
				ManualJournals: z.array(z.json()).nullish(),
			}),
		)
		.nullish(),
});
const productionResourcesListOutput = z.looseObject({
	Resources: z
		.array(
			z.looseObject({
				ResourceID: z.string().nullish(),
				IsInfinite: z.boolean().nullish(),
				IsAllowAllCapacityUsage: z.boolean().nullish(),
				IsAvailableOnHolidays: z.boolean().nullish(),
				IsAvailableOnWeekends: z.boolean().nullish(),
				IsActive: z.boolean().nullish(),
				Code: z.string().nullish(),
				Name: z.string().nullish(),
				Tags: z.string().nullish(),
				ResourceType: z.string().nullish(),
				CycleDuration: numeric.nullish(),
			}),
		)
		.nullish(),
});
const productionResourcesGetOutput = z.looseObject({
	ResourceID: z.string().nullish(),
	IsInfinite: z.boolean().nullish(),
	IsAllowAllCapacityUsage: z.boolean().nullish(),
	IsAvailableOnHolidays: z.boolean().nullish(),
	IsAvailableOnWeekends: z.boolean().nullish(),
	IsActive: z.boolean().nullish(),
	Code: z.string().nullish(),
	Name: z.string().nullish(),
	Tags: z.string().nullish(),
	ResourceType: z.string().nullish(),
	CycleDuration: numeric.nullish(),
	ResourceCapacities: z
		.array(
			z.looseObject({
				LocationID: z.string().nullish(),
				LocationName: z.string().nullish(),
				ResourceQuantity: numeric.nullish(),
				NonOperationalFrom: z.json().nullish(),
				NonOperationalTo: z.json().nullish(),
				CustomWorkingDays: z
					.array(
						z.looseObject({
							DayOfWeek: z.string().nullish(),
							StartTime: numeric.nullish(),
							EndTime: numeric.nullish(),
							BreakStartTime: numeric.nullish(),
							BreakEndTime: numeric.nullish(),
							Capacity: numeric.nullish(),
						}),
					)
					.nullish(),
				ResourceUnits: z
					.array(
						z.looseObject({
							Name: z.string().nullish(),
							NonOperationalFrom: z.json().nullish(),
							NonOperationalTo: z.json().nullish(),
							OperationalFrom: z.json().nullish(),
							OperationalTo: z.json().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	ResourceCosts: z
		.array(
			z.looseObject({
				ResourceCostID: z.string().nullish(),
				ProductID: z.string().nullish(),
				ProductName: z.string().nullish(),
				AccountCode: z.string().nullish(),
				Cost: numeric.nullish(),
				PriceTier: numeric.nullish(),
			}),
		)
		.nullish(),
	ResourceRemarks: z
		.array(
			z.looseObject({
				RemarkID: z.string().nullish(),
				Remark: z.string().nullish(),
				CreatedDate: z.string().nullish(),
			}),
		)
		.nullish(),
	ResourceAttachments: z
		.array(
			z.looseObject({
				AttachmentID: z.string().nullish(),
				FileName: z.string().nullish(),
				Date: z.string().nullish(),
				ContentType: z.string().nullish(),
				Content: z.string().nullish(),
			}),
		)
		.nullish(),
});
const productionResourcesCreateOutput = z.looseObject({
	Resources: z
		.array(
			z.looseObject({
				ResourceID: z.string().nullish(),
				IsInfinite: z.boolean().nullish(),
				IsAllowAllCapacityUsage: z.boolean().nullish(),
				IsAvailableOnHolidays: z.boolean().nullish(),
				IsAvailableOnWeekends: z.boolean().nullish(),
				IsActive: z.boolean().nullish(),
				Code: z.string().nullish(),
				Name: z.string().nullish(),
				Tags: z.string().nullish(),
				ResourceType: z.string().nullish(),
				CycleDuration: numeric.nullish(),
				ResourceCapacities: z
					.array(
						z.looseObject({
							LocationID: z.string().nullish(),
							LocationName: z.string().nullish(),
							ResourceQuantity: numeric.nullish(),
							NonOperationalFrom: z.json().nullish(),
							NonOperationalTo: z.json().nullish(),
							CustomWorkingDays: z
								.array(
									z.looseObject({
										DayOfWeek: z.string().nullish(),
										StartTime: numeric.nullish(),
										EndTime: numeric.nullish(),
										BreakStartTime: numeric.nullish(),
										BreakEndTime: numeric.nullish(),
										Capacity: numeric.nullish(),
									}),
								)
								.nullish(),
							ResourceUnits: z
								.array(
									z.looseObject({
										Name: z.string().nullish(),
										NonOperationalFrom: z.json().nullish(),
										NonOperationalTo: z.json().nullish(),
										OperationalFrom: z.json().nullish(),
										OperationalTo: z.json().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				ResourceCosts: z
					.array(
						z.looseObject({
							ResourceCostID: z.string().nullish(),
							ProductID: z.string().nullish(),
							ProductName: z.string().nullish(),
							AccountCode: z.string().nullish(),
							Cost: numeric.nullish(),
							PriceTier: numeric.nullish(),
						}),
					)
					.nullish(),
				ResourceRemarks: z
					.array(
						z.looseObject({
							RemarkID: z.string().nullish(),
							Remark: z.string().nullish(),
							CreatedDate: z.string().nullish(),
						}),
					)
					.nullish(),
				ResourceAttachments: z
					.array(
						z.looseObject({
							AttachmentID: z.string().nullish(),
							FileName: z.string().nullish(),
							Date: z.string().nullish(),
							ContentType: z.string().nullish(),
							Content: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const productionResourcesUpdateOutput = z.looseObject({
	IsInfinite: z.boolean().nullish(),
	IsAllowAllCapacityUsage: z.boolean().nullish(),
	IsAvailableOnHolidays: z.boolean().nullish(),
	IsAvailableOnWeekends: z.boolean().nullish(),
	IsActive: z.boolean().nullish(),
	Code: z.string().nullish(),
	Name: z.string().nullish(),
	Tags: z.string().nullish(),
	ResourceType: z.string().nullish(),
	CycleDuration: numeric.nullish(),
	ResourceCapacities: z.array(z.json()).nullish(),
	ResourceCosts: z.array(z.json()).nullish(),
	ResourceRemarks: z.array(z.json()).nullish(),
	ResourceAttachments: z.array(z.json()).nullish(),
});
const productionResourcesDeleteOutput = z.looseObject({
	IsInfinite: z.boolean().nullish(),
	IsAllowAllCapacityUsage: z.boolean().nullish(),
	IsAvailableOnHolidays: z.boolean().nullish(),
	IsAvailableOnWeekends: z.boolean().nullish(),
	IsActive: z.boolean().nullish(),
	Code: z.string().nullish(),
	Name: z.string().nullish(),
	Tags: z.string().nullish(),
	ResourceType: z.string().nullish(),
	CycleDuration: numeric.nullish(),
	ResourceCapacities: z.array(z.json()).nullish(),
	ResourceCosts: z.array(z.json()).nullish(),
	ResourceRemarks: z.array(z.json()).nullish(),
	ResourceAttachments: z.array(z.json()).nullish(),
});
const workCentersListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Workcenters: z.array(outWorkCenter).nullish(),
});
const workCentersCreateOutput = z.looseObject({
	Workcenters: z
		.array(
			z.looseObject({
				WorkCenterID: z.string().nullish(),
				Code: z.string().nullish(),
				Name: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				IsCoMan: z.boolean().nullish(),
				IsCoManPurchase: z.boolean().nullish(),
				SupplierID: z.string().nullish(),
				SupplierName: z.string().nullish(),
				WorkCenterLocations: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							WorkCenterID: z.string().nullish(),
							LocationID: z.string().nullish(),
							LocationName: z.string().nullish(),
							ParentLocationID: z.json().nullish(),
							ParentLocationName: z.json().nullish(),
							Type: z.string().nullish(),
						}),
					)
					.nullish(),
				WorkCenterSuppliers: z.array(z.json()).nullish(),
				CoManProcurementType: z.string().nullish(),
			}),
		)
		.nullish(),
});
const workCentersUpdateOutput = z.looseObject({
	WarningMessage: z.string().nullish(),
	Workcenters: z
		.array(
			z.looseObject({
				WorkCenterID: z.string().nullish(),
				Code: z.string().nullish(),
				Name: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				IsCoMan: z.boolean().nullish(),
				IsCoManPurchase: z.boolean().nullish(),
				SupplierID: z.string().nullish(),
				SupplierName: z.string().nullish(),
				WorkCenterLocations: z.array(z.json()).nullish(),
				CoManProcurementType: z.json().nullish(),
			}),
		)
		.nullish(),
});
const workCentersDeleteOutput = z.json();
const suspendReasonsListOutput = z.looseObject({
	SuspendReasons: z
		.array(
			z.looseObject({
				SuspendReasonID: z.string().nullish(),
				Reason: z.string().nullish(),
				Workcenters: z.array(z.string()).nullish(),
			}),
		)
		.nullish(),
});
const suspendReasonsDeleteOutput = z.json();
const leadsListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	LeadList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Currency: z.string().nullish(),
				LeadStatus: z.string().nullish(),
				CloseChance: numeric.nullish(),
				PaymentTerm: z.string().nullish(),
				TaxRule: z.string().nullish(),
				SalesRepresentative: z.string().nullish(),
				Comments: z.string().nullish(),
				PriceTier: z.string().nullish(),
				CloseDate: z.string().nullish(),
				Amount: numeric.nullish(),
				Addresses: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Type: z.string().nullish(),
							Line1: z.string().nullish(),
							Line2: z.string().nullish(),
							City: z.string().nullish(),
							State: z.string().nullish(),
							Postcode: z.string().nullish(),
							Country: z.string().nullish(),
							DefaultForType: z.boolean().nullish(),
						}),
					)
					.nullish(),
				Contacts: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Name: z.string().nullish(),
							JobTitle: z.string().nullish(),
							Phone: z.string().nullish(),
							MobilePhone: z.string().nullish(),
							Fax: z.string().nullish(),
							Email: z.string().nullish(),
							Website: z.string().nullish(),
							Default: z.boolean().nullish(),
							Comment: z.string().nullish(),
							IncludeInEmail: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const leadsCreateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	LeadList: z
		.array(
			z.looseObject({
				Name: z.string().nullish(),
				Currency: z.string().nullish(),
				LeadStatus: z.string().nullish(),
				CloseChance: numeric.nullish(),
				PaymentTerm: z.string().nullish(),
				TaxRule: z.string().nullish(),
				SalesRepresentative: z.string().nullish(),
				Comments: z.string().nullish(),
				PriceTier: z.string().nullish(),
				CloseDate: z.string().nullish(),
				Amount: numeric.nullish(),
				Addresses: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Type: z.string().nullish(),
							Line1: z.string().nullish(),
							Line2: z.string().nullish(),
							City: z.string().nullish(),
							State: z.string().nullish(),
							Postcode: z.string().nullish(),
							Country: z.string().nullish(),
							DefaultForType: z.boolean().nullish(),
						}),
					)
					.nullish(),
				Contacts: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Name: z.string().nullish(),
							JobTitle: z.string().nullish(),
							Phone: z.string().nullish(),
							MobilePhone: z.string().nullish(),
							Fax: z.string().nullish(),
							Email: z.string().nullish(),
							Website: z.string().nullish(),
							Default: z.boolean().nullish(),
							Comment: z.string().nullish(),
							IncludeInEmail: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const leadsUpdateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	LeadList: z
		.array(
			z.looseObject({
				Name: z.string().nullish(),
				Currency: z.string().nullish(),
				LeadStatus: z.string().nullish(),
				CloseChance: numeric.nullish(),
				PaymentTerm: z.string().nullish(),
				TaxRule: z.string().nullish(),
				SalesRepresentative: z.string().nullish(),
				Comments: z.string().nullish(),
				PriceTier: z.string().nullish(),
				CloseDate: z.string().nullish(),
				Amount: numeric.nullish(),
				Addresses: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Type: z.string().nullish(),
							Line1: z.string().nullish(),
							Line2: z.string().nullish(),
							City: z.string().nullish(),
							State: z.string().nullish(),
							Postcode: z.string().nullish(),
							Country: z.string().nullish(),
							DefaultForType: z.boolean().nullish(),
						}),
					)
					.nullish(),
				Contacts: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Name: z.string().nullish(),
							JobTitle: z.string().nullish(),
							Phone: z.string().nullish(),
							MobilePhone: z.string().nullish(),
							Fax: z.string().nullish(),
							Email: z.string().nullish(),
							Website: z.string().nullish(),
							Default: z.boolean().nullish(),
							Comment: z.string().nullish(),
							IncludeInEmail: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const opportunitiesListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	opportunityList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				CustomerID: z.string().nullish(),
				LeadID: z.string().nullish(),
				CustomerName: z.string().nullish(),
				Contact: z.string().nullish(),
				Phone: z.string().nullish(),
				DefaultAccount: z.string().nullish(),
				BillingAddressLine1: z.string().nullish(),
				BillingAddressLine2: z.string().nullish(),
				Currency: z.string().nullish(),
				TaxPercent: numeric.nullish(),
				TaxInclusive: z.boolean().nullish(),
				TaxRule: z.string().nullish(),
				TermDays: numeric.nullish(),
				Terms: z.string().nullish(),
				PriceTier: z.string().nullish(),
				ShippingAddressLine1: z.string().nullish(),
				ShippingAddressLine2: z.string().nullish(),
				OpportunityLocation: z.string().nullish(),
				OpportunityNumber: z.string().nullish(),
				OpportunityDate: z.string().nullish(),
				OpportunityComment: z.string().nullish(),
				OpportunityMemo: z.string().nullish(),
				OpportunityStatus: z.string().nullish(),
				TaxTotal: numeric.nullish(),
				Total: numeric.nullish(),
				CustomerReference: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				CustomerCurrency: z.string().nullish(),
				TermMethod: numeric.nullish(),
				SalesRepresentative: z.string().nullish(),
				TermDueNextMonth: numeric.nullish(),
				ShipToOther: z.boolean().nullish(),
				ShipToCompany: z.string().nullish(),
				ShipToContact: z.string().nullish(),
				ShipToCountry: z.string().nullish(),
				ShipToPostCode: z.string().nullish(),
				ShipToState: z.string().nullish(),
				ShipToCity: z.string().nullish(),
				ShipToAddress1: z.string().nullish(),
				ShipToAddress2: z.string().nullish(),
				CustomField1: z.string().nullish(),
				CustomField2: z.string().nullish(),
				CustomField3: z.string().nullish(),
				CustomField4: z.string().nullish(),
				CustomField5: z.string().nullish(),
				CustomField6: z.string().nullish(),
				CustomField7: z.string().nullish(),
				CustomField8: z.string().nullish(),
				CustomField9: z.string().nullish(),
				CustomField10: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							ProductID: z.string().nullish(),
							ProductName: z.string().nullish(),
							ProductSku: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							TaxPercent: numeric.nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Amount: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							TaxPercent: numeric.nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const opportunitiesCreateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	opportunityList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				CustomerID: z.string().nullish(),
				LeadID: z.json().nullish(),
				CustomerName: z.string().nullish(),
				Contact: z.string().nullish(),
				Phone: z.string().nullish(),
				DefaultAccount: z.string().nullish(),
				BillingAddressLine1: z.string().nullish(),
				BillingAddressLine2: z.string().nullish(),
				Currency: z.string().nullish(),
				TaxPercent: numeric.nullish(),
				TaxInclusive: z.boolean().nullish(),
				TaxRule: z.string().nullish(),
				TermDays: numeric.nullish(),
				Terms: z.string().nullish(),
				PriceTier: z.string().nullish(),
				ShippingAddressLine1: z.string().nullish(),
				ShippingAddressLine2: z.string().nullish(),
				OpportunityLocation: z.string().nullish(),
				OpportunityNumber: z.string().nullish(),
				OpportunityDate: z.string().nullish(),
				OpportunityComment: z.string().nullish(),
				OpportunityMemo: z.string().nullish(),
				OpportunityStatus: z.string().nullish(),
				TaxTotal: numeric.nullish(),
				Total: numeric.nullish(),
				CustomerReference: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				CustomerCurrency: z.string().nullish(),
				TermMethod: numeric.nullish(),
				SalesRepresentative: z.string().nullish(),
				TermDueNextMonth: numeric.nullish(),
				ShipToOther: z.boolean().nullish(),
				ShipToCompany: z.string().nullish(),
				ShipToContact: z.string().nullish(),
				ShipToCountry: z.string().nullish(),
				ShipToPostCode: z.string().nullish(),
				ShipToState: z.string().nullish(),
				ShipToCity: z.string().nullish(),
				ShipToAddress1: z.string().nullish(),
				ShipToAddress2: z.string().nullish(),
				CustomField1: z.string().nullish(),
				CustomField2: z.string().nullish(),
				CustomField3: z.string().nullish(),
				CustomField4: z.string().nullish(),
				CustomField5: z.string().nullish(),
				CustomField6: z.string().nullish(),
				CustomField7: z.string().nullish(),
				CustomField8: z.string().nullish(),
				CustomField9: z.string().nullish(),
				CustomField10: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							ProductID: z.string().nullish(),
							ProductName: z.string().nullish(),
							ProductSku: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							TaxPercent: numeric.nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Amount: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							TaxPercent: numeric.nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const opportunitiesUpdateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	opportunityList: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				CustomerID: z.string().nullish(),
				LeadID: z.json().nullish(),
				CustomerName: z.string().nullish(),
				Contact: z.string().nullish(),
				Phone: z.string().nullish(),
				DefaultAccount: z.string().nullish(),
				BillingAddressLine1: z.string().nullish(),
				BillingAddressLine2: z.string().nullish(),
				Currency: z.string().nullish(),
				TaxPercent: numeric.nullish(),
				TaxInclusive: z.boolean().nullish(),
				TaxRule: z.string().nullish(),
				TermDays: numeric.nullish(),
				Terms: z.string().nullish(),
				PriceTier: z.string().nullish(),
				ShippingAddressLine1: z.string().nullish(),
				ShippingAddressLine2: z.string().nullish(),
				OpportunityLocation: z.string().nullish(),
				OpportunityNumber: z.string().nullish(),
				OpportunityDate: z.string().nullish(),
				OpportunityComment: z.string().nullish(),
				OpportunityMemo: z.string().nullish(),
				OpportunityStatus: z.string().nullish(),
				TaxTotal: numeric.nullish(),
				Total: numeric.nullish(),
				CustomerReference: z.string().nullish(),
				CurrencyConversionRate: numeric.nullish(),
				CustomerCurrency: z.string().nullish(),
				TermMethod: numeric.nullish(),
				SalesRepresentative: z.string().nullish(),
				TermDueNextMonth: numeric.nullish(),
				ShipToOther: z.boolean().nullish(),
				ShipToCompany: z.string().nullish(),
				ShipToContact: z.string().nullish(),
				ShipToCountry: z.string().nullish(),
				ShipToPostCode: z.string().nullish(),
				ShipToState: z.string().nullish(),
				ShipToCity: z.string().nullish(),
				ShipToAddress1: z.string().nullish(),
				ShipToAddress2: z.string().nullish(),
				CustomField1: z.string().nullish(),
				CustomField2: z.string().nullish(),
				CustomField3: z.string().nullish(),
				CustomField4: z.string().nullish(),
				CustomField5: z.string().nullish(),
				CustomField6: z.string().nullish(),
				CustomField7: z.string().nullish(),
				CustomField8: z.string().nullish(),
				CustomField9: z.string().nullish(),
				CustomField10: z.string().nullish(),
				Lines: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							ProductID: z.string().nullish(),
							ProductName: z.string().nullish(),
							ProductSku: z.string().nullish(),
							Quantity: numeric.nullish(),
							Price: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							TaxPercent: numeric.nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
				AdditionalCharges: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Description: z.string().nullish(),
							Quantity: numeric.nullish(),
							Amount: numeric.nullish(),
							Discount: numeric.nullish(),
							Tax: numeric.nullish(),
							Total: numeric.nullish(),
							TaxRule: z.string().nullish(),
							TaxPercent: numeric.nullish(),
							Comment: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const crmTasksListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Tasks: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Description: z.string().nullish(),
				StartDate: z.string().nullish(),
				EndDate: z.string().nullish(),
				IsAllDay: z.boolean().nullish(),
				CompletedDate: z.json().nullish(),
				Category: z.string().nullish(),
				WorkflowName: z.json().nullish(),
				AssignedTo: z.string().nullish(),
				EntityType: z.string().nullish(),
				EntityID: z.string().nullish(),
				IsImportant: z.boolean().nullish(),
				TaskStatus: z.string().nullish(),
				AssignedBy: z.string().nullish(),
				VoidDate: z.json().nullish(),
			}),
		)
		.nullish(),
});
const crmTasksCreateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Tasks: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Description: z.json().nullish(),
				StartDate: z.string().nullish(),
				EndDate: z.string().nullish(),
				IsAllDay: z.boolean().nullish(),
				CompletedDate: z.json().nullish(),
				Category: z.string().nullish(),
				WorkflowName: z.json().nullish(),
				AssignedTo: z.string().nullish(),
				EntityType: z.string().nullish(),
				EntityID: z.string().nullish(),
				IsImportant: z.boolean().nullish(),
				TaskStatus: z.string().nullish(),
				AssignedBy: z.string().nullish(),
				VoidDate: z.json().nullish(),
			}),
		)
		.nullish(),
});
const crmTasksUpdateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Tasks: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Description: z.json().nullish(),
				StartDate: z.string().nullish(),
				EndDate: z.string().nullish(),
				IsAllDay: z.boolean().nullish(),
				CompletedDate: z.json().nullish(),
				Category: z.string().nullish(),
				WorkflowName: z.json().nullish(),
				AssignedTo: z.string().nullish(),
				EntityType: z.string().nullish(),
				EntityID: z.string().nullish(),
				IsImportant: z.boolean().nullish(),
				TaskStatus: z.string().nullish(),
				AssignedBy: z.string().nullish(),
				VoidDate: z.json().nullish(),
			}),
		)
		.nullish(),
});
const crmTaskCategoriesListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Categories: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Color: z.string().nullish(),
				BackgroundColor: z.string().nullish(),
			}),
		)
		.nullish(),
});
const crmTaskCategoriesCreateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Categories: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Color: z.string().nullish(),
				BackgroundColor: z.string().nullish(),
			}),
		)
		.nullish(),
});
const crmTaskCategoriesUpdateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Categories: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				Color: z.string().nullish(),
				BackgroundColor: z.string().nullish(),
			}),
		)
		.nullish(),
});
const crmWorkflowsListOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Workflows: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				EntityType: z.string().nullish(),
				DueDaysType: z.string().nullish(),
				Steps: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Name: z.string().nullish(),
							Category: z.string().nullish(),
							Days: numeric.nullish(),
							StartTime: z.string().nullish(),
							EndTime: z.string().nullish(),
							UserName: z.string().nullish(),
							SkipHoliday: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const crmWorkflowsCreateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Workflows: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				EntityType: z.string().nullish(),
				DueDaysType: z.string().nullish(),
				Steps: z
					.array(
						z.looseObject({
							ID: z.string().nullish(),
							Name: z.string().nullish(),
							Category: z.string().nullish(),
							Days: numeric.nullish(),
							StartTime: z.string().nullish(),
							EndTime: z.string().nullish(),
							UserName: z.string().nullish(),
							SkipHoliday: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const crmWorkflowsUpdateOutput = z.looseObject({
	Total: numeric.nullish(),
	Page: numeric.nullish(),
	Workflows: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Name: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				EntityType: z.string().nullish(),
				DueDaysType: z.string().nullish(),
				Steps: z
					.array(
						z.looseObject({
							Name: z.string().nullish(),
							Category: z.string().nullish(),
							Days: numeric.nullish(),
							StartTime: z.string().nullish(),
							EndTime: z.string().nullish(),
							UserName: z.string().nullish(),
							SkipHoliday: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const opportunitiesVoidOutput = z.json();
const opportunitiesUndoOutput = z.json();
const crmTaskCategoriesDeleteOutput = z.json();
const crmWorkflowsStartOutput = z.json();
const webhooksListOutput = z.looseObject({
	Webhooks: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Type: z.string().nullish(),
				Name: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				ExternalURL: z.string().nullish(),
				ExternalAuthorizationType: z.string().nullish(),
				ExternalUserName: z.string().nullish(),
				ExternalPassword: z.string().nullish(),
				ExternalBearerToken: z.string().nullish(),
				ExternalHeaders: z
					.array(
						z.looseObject({
							Key: z.string().nullish(),
							Value: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const webhooksCreateOutput = z.looseObject({
	Webhooks: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Type: z.string().nullish(),
				Name: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				ExternalURL: z.string().nullish(),
				ExternalAuthorizationType: z.string().nullish(),
				ExternalUserName: z.string().nullish(),
				ExternalPassword: z.string().nullish(),
				ExternalBearerToken: z.json().nullish(),
				ExternalHeaders: z
					.array(
						z.looseObject({
							Key: z.string().nullish(),
							Value: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const webhooksUpdateOutput = z.looseObject({
	Webhooks: z
		.array(
			z.looseObject({
				ID: z.string().nullish(),
				Type: z.string().nullish(),
				Name: z.string().nullish(),
				IsActive: z.boolean().nullish(),
				ExternalURL: z.string().nullish(),
				ExternalAuthorizationType: z.string().nullish(),
				ExternalUserName: z.string().nullish(),
				ExternalPassword: z.string().nullish(),
				ExternalBearerToken: z.json().nullish(),
				ExternalHeaders: z
					.array(
						z.looseObject({
							Key: z.string().nullish(),
							Value: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
});
const webhooksDeleteOutput = z.looseObject({
	Webhooks: z.array(z.json()).nullish(),
});
export const cin7EndpointOutputSchemas: {
	'account.get': typeof accountGetOutput;
	'companyAddresses.list': typeof companyAddressesListOutput;
	'companyAddresses.create': typeof companyAddressesCreateOutput;
	'companyAddresses.update': typeof companyAddressesUpdateOutput;
	'companyAddresses.delete': typeof companyAddressesDeleteOutput;
	'companyContacts.list': typeof companyContactsListOutput;
	'companyContacts.create': typeof companyContactsCreateOutput;
	'companyContacts.update': typeof companyContactsUpdateOutput;
	'companyContacts.delete': typeof companyContactsDeleteOutput;
	'customers.list': typeof customersListOutput;
	'customers.create': typeof customersCreateOutput;
	'customers.update': typeof customersUpdateOutput;
	'customers.listCredits': typeof customersListCreditsOutput;
	'customers.listTemplates': typeof customersListTemplatesOutput;
	'customers.setTemplate': typeof customersSetTemplateOutput;
	'customers.deleteTemplate': typeof customersDeleteTemplateOutput;
	'suppliers.list': typeof suppliersListOutput;
	'suppliers.create': typeof suppliersCreateOutput;
	'suppliers.update': typeof suppliersUpdateOutput;
	'suppliers.listDeposits': typeof suppliersListDepositsOutput;
	'products.list': typeof productsListOutput;
	'products.create': typeof productsCreateOutput;
	'products.update': typeof productsUpdateOutput;
	'products.listAvailability': typeof productsListAvailabilityOutput;
	'products.listAttachments': typeof productsListAttachmentsOutput;
	'products.deleteAttachment': typeof productsDeleteAttachmentOutput;
	'productSuppliers.list': typeof productSuppliersListOutput;
	'productSuppliers.create': typeof productSuppliersCreateOutput;
	'productSuppliers.update': typeof productSuppliersUpdateOutput;
	'productSuppliers.delete': typeof productSuppliersDeleteOutput;
	'productFamilies.list': typeof productFamiliesListOutput;
	'productFamilies.create': typeof productFamiliesCreateOutput;
	'productFamilies.update': typeof productFamiliesUpdateOutput;
	'productFamilies.listAttachments': typeof productFamiliesListAttachmentsOutput;
	'productFamilies.deleteAttachment': typeof productFamiliesDeleteAttachmentOutput;
	'customPrices.create': typeof customPricesCreateOutput;
	'customPrices.update': typeof customPricesUpdateOutput;
	'customPrices.delete': typeof customPricesDeleteOutput;
	'priceTiers.list': typeof priceTiersListOutput;
	'deals.list': typeof dealsListOutput;
	'deals.create': typeof dealsCreateOutput;
	'deals.update': typeof dealsUpdateOutput;
	'discounts.list': typeof discountsListOutput;
	'discounts.create': typeof discountsCreateOutput;
	'discounts.update': typeof discountsUpdateOutput;
	'categories.list': typeof categoriesListOutput;
	'categories.create': typeof categoriesCreateOutput;
	'categories.update': typeof categoriesUpdateOutput;
	'categories.delete': typeof categoriesDeleteOutput;
	'brands.list': typeof brandsListOutput;
	'brands.create': typeof brandsCreateOutput;
	'brands.update': typeof brandsUpdateOutput;
	'brands.delete': typeof brandsDeleteOutput;
	'units.list': typeof unitsListOutput;
	'units.create': typeof unitsCreateOutput;
	'units.update': typeof unitsUpdateOutput;
	'units.delete': typeof unitsDeleteOutput;
	'attributeSets.list': typeof attributeSetsListOutput;
	'attributeSets.create': typeof attributeSetsCreateOutput;
	'attributeSets.update': typeof attributeSetsUpdateOutput;
	'attributeSets.delete': typeof attributeSetsDeleteOutput;
	'locations.list': typeof locationsListOutput;
	'locations.create': typeof locationsCreateOutput;
	'locations.update': typeof locationsUpdateOutput;
	'locations.delete': typeof locationsDeleteOutput;
	'carriers.list': typeof carriersListOutput;
	'carriers.create': typeof carriersCreateOutput;
	'carriers.update': typeof carriersUpdateOutput;
	'carriers.delete': typeof carriersDeleteOutput;
	'paymentTerms.list': typeof paymentTermsListOutput;
	'paymentTerms.create': typeof paymentTermsCreateOutput;
	'paymentTerms.update': typeof paymentTermsUpdateOutput;
	'paymentTerms.delete': typeof paymentTermsDeleteOutput;
	'taxes.list': typeof taxesListOutput;
	'taxes.create': typeof taxesCreateOutput;
	'taxes.update': typeof taxesUpdateOutput;
	'accounts.list': typeof accountsListOutput;
	'accounts.create': typeof accountsCreateOutput;
	'accounts.update': typeof accountsUpdateOutput;
	'accounts.delete': typeof accountsDeleteOutput;
	'bankAccounts.list': typeof bankAccountsListOutput;
	'fixedAssetTypes.list': typeof fixedAssetTypesListOutput;
	'fixedAssetTypes.create': typeof fixedAssetTypesCreateOutput;
	'fixedAssetTypes.update': typeof fixedAssetTypesUpdateOutput;
	'templates.list': typeof templatesListOutput;
	'transactions.list': typeof transactionsListOutput;
	'shipZones.list': typeof shipZonesListOutput;
	'shipZones.create': typeof shipZonesCreateOutput;
	'shipZones.update': typeof shipZonesUpdateOutput;
	'shipZones.delete': typeof shipZonesDeleteOutput;
	'shipZones.isEnabled': typeof shipZonesIsEnabledOutput;
	'shipZones.setEnabled': typeof shipZonesSetEnabledOutput;
	'sales.list': typeof salesListOutput;
	'sales.get': typeof salesGetOutput;
	'sales.create': typeof salesCreateOutput;
	'sales.update': typeof salesUpdateOutput;
	'sales.void': typeof salesVoidOutput;
	'sales.undo': typeof salesUndoOutput;
	'sales.getQuote': typeof salesGetQuoteOutput;
	'sales.saveQuoteDraft': typeof salesSaveQuoteDraftOutput;
	'sales.saveQuote': typeof salesSaveQuoteOutput;
	'sales.getOrder': typeof salesGetOrderOutput;
	'sales.saveOrderDraft': typeof salesSaveOrderDraftOutput;
	'sales.saveOrder': typeof salesSaveOrderOutput;
	'sales.getInvoices': typeof salesGetInvoicesOutput;
	'sales.saveInvoiceDraft': typeof salesSaveInvoiceDraftOutput;
	'sales.saveInvoice': typeof salesSaveInvoiceOutput;
	'sales.getCreditNotes': typeof salesGetCreditNotesOutput;
	'sales.saveCreditNoteDraft': typeof salesSaveCreditNoteDraftOutput;
	'sales.saveCreditNote': typeof salesSaveCreditNoteOutput;
	'sales.updateInvoice': typeof salesUpdateInvoiceOutput;
	'saleInvoices.void': typeof saleInvoicesVoidOutput;
	'saleInvoices.undo': typeof saleInvoicesUndoOutput;
	'saleCreditNotes.void': typeof saleCreditNotesVoidOutput;
	'saleCreditNotes.undo': typeof saleCreditNotesUndoOutput;
	'saleCreditNotes.list': typeof saleCreditNotesListOutput;
	'fulfilments.list': typeof fulfilmentsListOutput;
	'fulfilments.create': typeof fulfilmentsCreateOutput;
	'fulfilments.void': typeof fulfilmentsVoidOutput;
	'fulfilments.undo': typeof fulfilmentsUndoOutput;
	'fulfilments.getPick': typeof fulfilmentsGetPickOutput;
	'fulfilments.savePickDraft': typeof fulfilmentsSavePickDraftOutput;
	'fulfilments.savePick': typeof fulfilmentsSavePickOutput;
	'fulfilments.updatePick': typeof fulfilmentsUpdatePickOutput;
	'fulfilments.getPack': typeof fulfilmentsGetPackOutput;
	'fulfilments.savePackDraft': typeof fulfilmentsSavePackDraftOutput;
	'fulfilments.savePack': typeof fulfilmentsSavePackOutput;
	'fulfilments.updatePack': typeof fulfilmentsUpdatePackOutput;
	'fulfilments.getShipment': typeof fulfilmentsGetShipmentOutput;
	'fulfilments.saveShipmentDraft': typeof fulfilmentsSaveShipmentDraftOutput;
	'fulfilments.saveShipment': typeof fulfilmentsSaveShipmentOutput;
	'fulfilments.updateShipment': typeof fulfilmentsUpdateShipmentOutput;
	'salePayments.list': typeof salePaymentsListOutput;
	'salePayments.create': typeof salePaymentsCreateOutput;
	'salePayments.update': typeof salePaymentsUpdateOutput;
	'salePayments.delete': typeof salePaymentsDeleteOutput;
	'saleJournals.get': typeof saleJournalsGetOutput;
	'saleJournals.saveDraft': typeof saleJournalsSaveDraftOutput;
	'saleJournals.save': typeof saleJournalsSaveOutput;
	'sales.listAttachments': typeof salesListAttachmentsOutput;
	'sales.deleteAttachment': typeof salesDeleteAttachmentOutput;
	'purchases.list': typeof purchasesListOutput;
	'purchaseCreditNotes.list': typeof purchaseCreditNotesListOutput;
	'purchases.get': typeof purchasesGetOutput;
	'purchases.create': typeof purchasesCreateOutput;
	'purchases.update': typeof purchasesUpdateOutput;
	'purchases.void': typeof purchasesVoidOutput;
	'purchases.undo': typeof purchasesUndoOutput;
	'purchases.getOrder': typeof purchasesGetOrderOutput;
	'purchases.saveOrderDraft': typeof purchasesSaveOrderDraftOutput;
	'purchases.saveOrder': typeof purchasesSaveOrderOutput;
	'purchases.getReceipts': typeof purchasesGetReceiptsOutput;
	'purchases.saveReceiptDraft': typeof purchasesSaveReceiptDraftOutput;
	'purchases.saveReceipt': typeof purchasesSaveReceiptOutput;
	'purchases.getInvoices': typeof purchasesGetInvoicesOutput;
	'purchases.saveInvoiceDraft': typeof purchasesSaveInvoiceDraftOutput;
	'purchases.saveInvoice': typeof purchasesSaveInvoiceOutput;
	'purchases.getCreditNotes': typeof purchasesGetCreditNotesOutput;
	'purchases.saveCreditNoteDraft': typeof purchasesSaveCreditNoteDraftOutput;
	'purchases.saveCreditNote': typeof purchasesSaveCreditNoteOutput;
	'purchasePayments.list': typeof purchasePaymentsListOutput;
	'purchasePayments.create': typeof purchasePaymentsCreateOutput;
	'purchasePayments.update': typeof purchasePaymentsUpdateOutput;
	'purchasePayments.delete': typeof purchasePaymentsDeleteOutput;
	'purchaseJournals.get': typeof purchaseJournalsGetOutput;
	'purchaseJournals.saveDraft': typeof purchaseJournalsSaveDraftOutput;
	'purchaseJournals.save': typeof purchaseJournalsSaveOutput;
	'purchases.listAttachments': typeof purchasesListAttachmentsOutput;
	'purchases.deleteAttachment': typeof purchasesDeleteAttachmentOutput;
	'advancedPurchases.get': typeof advancedPurchasesGetOutput;
	'advancedPurchases.create': typeof advancedPurchasesCreateOutput;
	'advancedPurchases.update': typeof advancedPurchasesUpdateOutput;
	'advancedPurchases.void': typeof advancedPurchasesVoidOutput;
	'advancedPurchases.undo': typeof advancedPurchasesUndoOutput;
	'advancedPurchases.getReceipts': typeof advancedPurchasesGetReceiptsOutput;
	'advancedPurchases.saveReceiptDraft': typeof advancedPurchasesSaveReceiptDraftOutput;
	'advancedPurchases.saveReceipt': typeof advancedPurchasesSaveReceiptOutput;
	'advancedPurchases.getInvoices': typeof advancedPurchasesGetInvoicesOutput;
	'advancedPurchases.saveInvoiceDraft': typeof advancedPurchasesSaveInvoiceDraftOutput;
	'advancedPurchases.saveInvoice': typeof advancedPurchasesSaveInvoiceOutput;
	'advancedPurchases.getCreditNotes': typeof advancedPurchasesGetCreditNotesOutput;
	'advancedPurchases.saveCreditNoteDraft': typeof advancedPurchasesSaveCreditNoteDraftOutput;
	'advancedPurchases.saveCreditNote': typeof advancedPurchasesSaveCreditNoteOutput;
	'advancedPurchases.updateReceipt': typeof advancedPurchasesUpdateReceiptOutput;
	'purchaseReceipts.void': typeof purchaseReceiptsVoidOutput;
	'purchaseReceipts.undo': typeof purchaseReceiptsUndoOutput;
	'purchaseInvoices.void': typeof purchaseInvoicesVoidOutput;
	'purchaseInvoices.undo': typeof purchaseInvoicesUndoOutput;
	'purchaseCreditNotes.delete': typeof purchaseCreditNotesDeleteOutput;
	'advancedPurchases.getPutAway': typeof advancedPurchasesGetPutAwayOutput;
	'advancedPurchases.savePutAwayDraft': typeof advancedPurchasesSavePutAwayDraftOutput;
	'advancedPurchases.savePutAway': typeof advancedPurchasesSavePutAwayOutput;
	'advancedPurchasePayments.list': typeof advancedPurchasePaymentsListOutput;
	'advancedPurchasePayments.create': typeof advancedPurchasePaymentsCreateOutput;
	'advancedPurchasePayments.update': typeof advancedPurchasePaymentsUpdateOutput;
	'advancedPurchasePayments.delete': typeof advancedPurchasePaymentsDeleteOutput;
	'advancedPurchaseJournals.get': typeof advancedPurchaseJournalsGetOutput;
	'advancedPurchaseJournals.saveDraft': typeof advancedPurchaseJournalsSaveDraftOutput;
	'advancedPurchaseJournals.save': typeof advancedPurchaseJournalsSaveOutput;
	'advancedPurchaseJournals.delete': typeof advancedPurchaseJournalsDeleteOutput;
	'stockAdjustments.list': typeof stockAdjustmentsListOutput;
	'stockAdjustments.get': typeof stockAdjustmentsGetOutput;
	'stockAdjustments.createDraft': typeof stockAdjustmentsCreateDraftOutput;
	'stockAdjustments.create': typeof stockAdjustmentsCreateOutput;
	'stockAdjustments.update': typeof stockAdjustmentsUpdateOutput;
	'stockAdjustments.void': typeof stockAdjustmentsVoidOutput;
	'stockAdjustments.undo': typeof stockAdjustmentsUndoOutput;
	'stockTakes.list': typeof stockTakesListOutput;
	'stockTakes.get': typeof stockTakesGetOutput;
	'stockTakes.createDraft': typeof stockTakesCreateDraftOutput;
	'stockTakes.create': typeof stockTakesCreateOutput;
	'stockTakes.update': typeof stockTakesUpdateOutput;
	'stockTakes.void': typeof stockTakesVoidOutput;
	'stockTakes.undo': typeof stockTakesUndoOutput;
	'stockTransfers.list': typeof stockTransfersListOutput;
	'stockTransfers.get': typeof stockTransfersGetOutput;
	'stockTransfers.createDraft': typeof stockTransfersCreateDraftOutput;
	'stockTransfers.create': typeof stockTransfersCreateOutput;
	'stockTransfers.update': typeof stockTransfersUpdateOutput;
	'stockTransfers.void': typeof stockTransfersVoidOutput;
	'stockTransfers.undo': typeof stockTransfersUndoOutput;
	'stockTransfers.getOrder': typeof stockTransfersGetOrderOutput;
	'stockTransfers.saveOrderDraft': typeof stockTransfersSaveOrderDraftOutput;
	'stockTransfers.saveOrder': typeof stockTransfersSaveOrderOutput;
	'writeOffs.list': typeof writeOffsListOutput;
	'writeOffs.get': typeof writeOffsGetOutput;
	'writeOffs.createDraft': typeof writeOffsCreateDraftOutput;
	'writeOffs.create': typeof writeOffsCreateOutput;
	'writeOffs.update': typeof writeOffsUpdateOutput;
	'writeOffs.void': typeof writeOffsVoidOutput;
	'writeOffs.undo': typeof writeOffsUndoOutput;
	'assemblies.list': typeof assembliesListOutput;
	'assemblies.get': typeof assembliesGetOutput;
	'assemblies.createDraft': typeof assembliesCreateDraftOutput;
	'assemblies.create': typeof assembliesCreateOutput;
	'assemblies.update': typeof assembliesUpdateOutput;
	'assemblies.void': typeof assembliesVoidOutput;
	'assemblies.undo': typeof assembliesUndoOutput;
	'assemblies.getOrder': typeof assembliesGetOrderOutput;
	'assemblies.saveOrderDraft': typeof assembliesSaveOrderDraftOutput;
	'assemblies.saveOrder': typeof assembliesSaveOrderOutput;
	'assemblies.getPick': typeof assembliesGetPickOutput;
	'assemblies.savePick': typeof assembliesSavePickOutput;
	'disassemblies.list': typeof disassembliesListOutput;
	'disassemblies.get': typeof disassembliesGetOutput;
	'disassemblies.createDraft': typeof disassembliesCreateDraftOutput;
	'disassemblies.create': typeof disassembliesCreateOutput;
	'disassemblies.void': typeof disassembliesVoidOutput;
	'disassemblies.undo': typeof disassembliesUndoOutput;
	'disassemblies.getOrder': typeof disassembliesGetOrderOutput;
	'disassemblies.saveOrder': typeof disassembliesSaveOrderOutput;
	'journals.list': typeof journalsListOutput;
	'journals.createDraft': typeof journalsCreateDraftOutput;
	'journals.create': typeof journalsCreateOutput;
	'journals.update': typeof journalsUpdateOutput;
	'journals.void': typeof journalsVoidOutput;
	'journals.undo': typeof journalsUndoOutput;
	'moneyTasks.list': typeof moneyTasksListOutput;
	'moneyTasks.get': typeof moneyTasksGetOutput;
	'moneyTasks.createDraft': typeof moneyTasksCreateDraftOutput;
	'moneyTasks.create': typeof moneyTasksCreateOutput;
	'moneyTasks.update': typeof moneyTasksUpdateOutput;
	'moneyTasks.void': typeof moneyTasksVoidOutput;
	'moneyTasks.undo': typeof moneyTasksUndoOutput;
	'bankTransfers.get': typeof bankTransfersGetOutput;
	'bankTransfers.createDraft': typeof bankTransfersCreateDraftOutput;
	'bankTransfers.create': typeof bankTransfersCreateOutput;
	'bankTransfers.update': typeof bankTransfersUpdateOutput;
	'bankTransfers.void': typeof bankTransfersVoidOutput;
	'bankTransfers.undo': typeof bankTransfersUndoOutput;
	'factoryCalendars.get': typeof factoryCalendarsGetOutput;
	'factoryCalendars.create': typeof factoryCalendarsCreateOutput;
	'factoryCalendars.update': typeof factoryCalendarsUpdateOutput;
	'productionBoms.get': typeof productionBomsGetOutput;
	'productionBoms.create': typeof productionBomsCreateOutput;
	'productionBoms.update': typeof productionBomsUpdateOutput;
	'productionBoms.delete': typeof productionBomsDeleteOutput;
	'productionOrders.list': typeof productionOrdersListOutput;
	'productionOrders.get': typeof productionOrdersGetOutput;
	'productionOrders.create': typeof productionOrdersCreateOutput;
	'productionOrders.update': typeof productionOrdersUpdateOutput;
	'productionOrders.authorise': typeof productionOrdersAuthoriseOutput;
	'productionOrders.release': typeof productionOrdersReleaseOutput;
	'productionOrders.undo': typeof productionOrdersUndoOutput;
	'productionOrders.void': typeof productionOrdersVoidOutput;
	'productionOrders.getReferenceData': typeof productionOrdersGetReferenceDataOutput;
	'productionOrders.listAttachments': typeof productionOrdersListAttachmentsOutput;
	'productionOrders.markAttachment': typeof productionOrdersMarkAttachmentOutput;
	'productionOrders.deleteAttachment': typeof productionOrdersDeleteAttachmentOutput;
	'productionRuns.list': typeof productionRunsListOutput;
	'productionRuns.create': typeof productionRunsCreateOutput;
	'productionRuns.update': typeof productionRunsUpdateOutput;
	'productionRuns.complete': typeof productionRunsCompleteOutput;
	'productionRuns.undo': typeof productionRunsUndoOutput;
	'productionRuns.void': typeof productionRunsVoidOutput;
	'productionRuns.saveJournals': typeof productionRunsSaveJournalsOutput;
	'productionRuns.startOperation': typeof productionRunsStartOperationOutput;
	'productionRuns.suspendOperation': typeof productionRunsSuspendOperationOutput;
	'productionRuns.resumeOperation': typeof productionRunsResumeOperationOutput;
	'productionRuns.completeOperation': typeof productionRunsCompleteOperationOutput;
	'productionResources.list': typeof productionResourcesListOutput;
	'productionResources.get': typeof productionResourcesGetOutput;
	'productionResources.create': typeof productionResourcesCreateOutput;
	'productionResources.update': typeof productionResourcesUpdateOutput;
	'productionResources.delete': typeof productionResourcesDeleteOutput;
	'workCenters.list': typeof workCentersListOutput;
	'workCenters.create': typeof workCentersCreateOutput;
	'workCenters.update': typeof workCentersUpdateOutput;
	'workCenters.delete': typeof workCentersDeleteOutput;
	'suspendReasons.list': typeof suspendReasonsListOutput;
	'suspendReasons.delete': typeof suspendReasonsDeleteOutput;
	'leads.list': typeof leadsListOutput;
	'leads.create': typeof leadsCreateOutput;
	'leads.update': typeof leadsUpdateOutput;
	'opportunities.list': typeof opportunitiesListOutput;
	'opportunities.create': typeof opportunitiesCreateOutput;
	'opportunities.update': typeof opportunitiesUpdateOutput;
	'crmTasks.list': typeof crmTasksListOutput;
	'crmTasks.create': typeof crmTasksCreateOutput;
	'crmTasks.update': typeof crmTasksUpdateOutput;
	'crmTaskCategories.list': typeof crmTaskCategoriesListOutput;
	'crmTaskCategories.create': typeof crmTaskCategoriesCreateOutput;
	'crmTaskCategories.update': typeof crmTaskCategoriesUpdateOutput;
	'crmWorkflows.list': typeof crmWorkflowsListOutput;
	'crmWorkflows.create': typeof crmWorkflowsCreateOutput;
	'crmWorkflows.update': typeof crmWorkflowsUpdateOutput;
	'opportunities.void': typeof opportunitiesVoidOutput;
	'opportunities.undo': typeof opportunitiesUndoOutput;
	'crmTaskCategories.delete': typeof crmTaskCategoriesDeleteOutput;
	'crmWorkflows.start': typeof crmWorkflowsStartOutput;
	'webhooks.list': typeof webhooksListOutput;
	'webhooks.create': typeof webhooksCreateOutput;
	'webhooks.update': typeof webhooksUpdateOutput;
	'webhooks.delete': typeof webhooksDeleteOutput;
} = {
	'account.get': accountGetOutput,
	'companyAddresses.list': companyAddressesListOutput,
	'companyAddresses.create': companyAddressesCreateOutput,
	'companyAddresses.update': companyAddressesUpdateOutput,
	'companyAddresses.delete': companyAddressesDeleteOutput,
	'companyContacts.list': companyContactsListOutput,
	'companyContacts.create': companyContactsCreateOutput,
	'companyContacts.update': companyContactsUpdateOutput,
	'companyContacts.delete': companyContactsDeleteOutput,
	'customers.list': customersListOutput,
	'customers.create': customersCreateOutput,
	'customers.update': customersUpdateOutput,
	'customers.listCredits': customersListCreditsOutput,
	'customers.listTemplates': customersListTemplatesOutput,
	'customers.setTemplate': customersSetTemplateOutput,
	'customers.deleteTemplate': customersDeleteTemplateOutput,
	'suppliers.list': suppliersListOutput,
	'suppliers.create': suppliersCreateOutput,
	'suppliers.update': suppliersUpdateOutput,
	'suppliers.listDeposits': suppliersListDepositsOutput,
	'products.list': productsListOutput,
	'products.create': productsCreateOutput,
	'products.update': productsUpdateOutput,
	'products.listAvailability': productsListAvailabilityOutput,
	'products.listAttachments': productsListAttachmentsOutput,
	'products.deleteAttachment': productsDeleteAttachmentOutput,
	'productSuppliers.list': productSuppliersListOutput,
	'productSuppliers.create': productSuppliersCreateOutput,
	'productSuppliers.update': productSuppliersUpdateOutput,
	'productSuppliers.delete': productSuppliersDeleteOutput,
	'productFamilies.list': productFamiliesListOutput,
	'productFamilies.create': productFamiliesCreateOutput,
	'productFamilies.update': productFamiliesUpdateOutput,
	'productFamilies.listAttachments': productFamiliesListAttachmentsOutput,
	'productFamilies.deleteAttachment': productFamiliesDeleteAttachmentOutput,
	'customPrices.create': customPricesCreateOutput,
	'customPrices.update': customPricesUpdateOutput,
	'customPrices.delete': customPricesDeleteOutput,
	'priceTiers.list': priceTiersListOutput,
	'deals.list': dealsListOutput,
	'deals.create': dealsCreateOutput,
	'deals.update': dealsUpdateOutput,
	'discounts.list': discountsListOutput,
	'discounts.create': discountsCreateOutput,
	'discounts.update': discountsUpdateOutput,
	'categories.list': categoriesListOutput,
	'categories.create': categoriesCreateOutput,
	'categories.update': categoriesUpdateOutput,
	'categories.delete': categoriesDeleteOutput,
	'brands.list': brandsListOutput,
	'brands.create': brandsCreateOutput,
	'brands.update': brandsUpdateOutput,
	'brands.delete': brandsDeleteOutput,
	'units.list': unitsListOutput,
	'units.create': unitsCreateOutput,
	'units.update': unitsUpdateOutput,
	'units.delete': unitsDeleteOutput,
	'attributeSets.list': attributeSetsListOutput,
	'attributeSets.create': attributeSetsCreateOutput,
	'attributeSets.update': attributeSetsUpdateOutput,
	'attributeSets.delete': attributeSetsDeleteOutput,
	'locations.list': locationsListOutput,
	'locations.create': locationsCreateOutput,
	'locations.update': locationsUpdateOutput,
	'locations.delete': locationsDeleteOutput,
	'carriers.list': carriersListOutput,
	'carriers.create': carriersCreateOutput,
	'carriers.update': carriersUpdateOutput,
	'carriers.delete': carriersDeleteOutput,
	'paymentTerms.list': paymentTermsListOutput,
	'paymentTerms.create': paymentTermsCreateOutput,
	'paymentTerms.update': paymentTermsUpdateOutput,
	'paymentTerms.delete': paymentTermsDeleteOutput,
	'taxes.list': taxesListOutput,
	'taxes.create': taxesCreateOutput,
	'taxes.update': taxesUpdateOutput,
	'accounts.list': accountsListOutput,
	'accounts.create': accountsCreateOutput,
	'accounts.update': accountsUpdateOutput,
	'accounts.delete': accountsDeleteOutput,
	'bankAccounts.list': bankAccountsListOutput,
	'fixedAssetTypes.list': fixedAssetTypesListOutput,
	'fixedAssetTypes.create': fixedAssetTypesCreateOutput,
	'fixedAssetTypes.update': fixedAssetTypesUpdateOutput,
	'templates.list': templatesListOutput,
	'transactions.list': transactionsListOutput,
	'shipZones.list': shipZonesListOutput,
	'shipZones.create': shipZonesCreateOutput,
	'shipZones.update': shipZonesUpdateOutput,
	'shipZones.delete': shipZonesDeleteOutput,
	'shipZones.isEnabled': shipZonesIsEnabledOutput,
	'shipZones.setEnabled': shipZonesSetEnabledOutput,
	'sales.list': salesListOutput,
	'sales.get': salesGetOutput,
	'sales.create': salesCreateOutput,
	'sales.update': salesUpdateOutput,
	'sales.void': salesVoidOutput,
	'sales.undo': salesUndoOutput,
	'sales.getQuote': salesGetQuoteOutput,
	'sales.saveQuoteDraft': salesSaveQuoteDraftOutput,
	'sales.saveQuote': salesSaveQuoteOutput,
	'sales.getOrder': salesGetOrderOutput,
	'sales.saveOrderDraft': salesSaveOrderDraftOutput,
	'sales.saveOrder': salesSaveOrderOutput,
	'sales.getInvoices': salesGetInvoicesOutput,
	'sales.saveInvoiceDraft': salesSaveInvoiceDraftOutput,
	'sales.saveInvoice': salesSaveInvoiceOutput,
	'sales.getCreditNotes': salesGetCreditNotesOutput,
	'sales.saveCreditNoteDraft': salesSaveCreditNoteDraftOutput,
	'sales.saveCreditNote': salesSaveCreditNoteOutput,
	'sales.updateInvoice': salesUpdateInvoiceOutput,
	'saleInvoices.void': saleInvoicesVoidOutput,
	'saleInvoices.undo': saleInvoicesUndoOutput,
	'saleCreditNotes.void': saleCreditNotesVoidOutput,
	'saleCreditNotes.undo': saleCreditNotesUndoOutput,
	'saleCreditNotes.list': saleCreditNotesListOutput,
	'fulfilments.list': fulfilmentsListOutput,
	'fulfilments.create': fulfilmentsCreateOutput,
	'fulfilments.void': fulfilmentsVoidOutput,
	'fulfilments.undo': fulfilmentsUndoOutput,
	'fulfilments.getPick': fulfilmentsGetPickOutput,
	'fulfilments.savePickDraft': fulfilmentsSavePickDraftOutput,
	'fulfilments.savePick': fulfilmentsSavePickOutput,
	'fulfilments.updatePick': fulfilmentsUpdatePickOutput,
	'fulfilments.getPack': fulfilmentsGetPackOutput,
	'fulfilments.savePackDraft': fulfilmentsSavePackDraftOutput,
	'fulfilments.savePack': fulfilmentsSavePackOutput,
	'fulfilments.updatePack': fulfilmentsUpdatePackOutput,
	'fulfilments.getShipment': fulfilmentsGetShipmentOutput,
	'fulfilments.saveShipmentDraft': fulfilmentsSaveShipmentDraftOutput,
	'fulfilments.saveShipment': fulfilmentsSaveShipmentOutput,
	'fulfilments.updateShipment': fulfilmentsUpdateShipmentOutput,
	'salePayments.list': salePaymentsListOutput,
	'salePayments.create': salePaymentsCreateOutput,
	'salePayments.update': salePaymentsUpdateOutput,
	'salePayments.delete': salePaymentsDeleteOutput,
	'saleJournals.get': saleJournalsGetOutput,
	'saleJournals.saveDraft': saleJournalsSaveDraftOutput,
	'saleJournals.save': saleJournalsSaveOutput,
	'sales.listAttachments': salesListAttachmentsOutput,
	'sales.deleteAttachment': salesDeleteAttachmentOutput,
	'purchases.list': purchasesListOutput,
	'purchaseCreditNotes.list': purchaseCreditNotesListOutput,
	'purchases.get': purchasesGetOutput,
	'purchases.create': purchasesCreateOutput,
	'purchases.update': purchasesUpdateOutput,
	'purchases.void': purchasesVoidOutput,
	'purchases.undo': purchasesUndoOutput,
	'purchases.getOrder': purchasesGetOrderOutput,
	'purchases.saveOrderDraft': purchasesSaveOrderDraftOutput,
	'purchases.saveOrder': purchasesSaveOrderOutput,
	'purchases.getReceipts': purchasesGetReceiptsOutput,
	'purchases.saveReceiptDraft': purchasesSaveReceiptDraftOutput,
	'purchases.saveReceipt': purchasesSaveReceiptOutput,
	'purchases.getInvoices': purchasesGetInvoicesOutput,
	'purchases.saveInvoiceDraft': purchasesSaveInvoiceDraftOutput,
	'purchases.saveInvoice': purchasesSaveInvoiceOutput,
	'purchases.getCreditNotes': purchasesGetCreditNotesOutput,
	'purchases.saveCreditNoteDraft': purchasesSaveCreditNoteDraftOutput,
	'purchases.saveCreditNote': purchasesSaveCreditNoteOutput,
	'purchasePayments.list': purchasePaymentsListOutput,
	'purchasePayments.create': purchasePaymentsCreateOutput,
	'purchasePayments.update': purchasePaymentsUpdateOutput,
	'purchasePayments.delete': purchasePaymentsDeleteOutput,
	'purchaseJournals.get': purchaseJournalsGetOutput,
	'purchaseJournals.saveDraft': purchaseJournalsSaveDraftOutput,
	'purchaseJournals.save': purchaseJournalsSaveOutput,
	'purchases.listAttachments': purchasesListAttachmentsOutput,
	'purchases.deleteAttachment': purchasesDeleteAttachmentOutput,
	'advancedPurchases.get': advancedPurchasesGetOutput,
	'advancedPurchases.create': advancedPurchasesCreateOutput,
	'advancedPurchases.update': advancedPurchasesUpdateOutput,
	'advancedPurchases.void': advancedPurchasesVoidOutput,
	'advancedPurchases.undo': advancedPurchasesUndoOutput,
	'advancedPurchases.getReceipts': advancedPurchasesGetReceiptsOutput,
	'advancedPurchases.saveReceiptDraft': advancedPurchasesSaveReceiptDraftOutput,
	'advancedPurchases.saveReceipt': advancedPurchasesSaveReceiptOutput,
	'advancedPurchases.getInvoices': advancedPurchasesGetInvoicesOutput,
	'advancedPurchases.saveInvoiceDraft': advancedPurchasesSaveInvoiceDraftOutput,
	'advancedPurchases.saveInvoice': advancedPurchasesSaveInvoiceOutput,
	'advancedPurchases.getCreditNotes': advancedPurchasesGetCreditNotesOutput,
	'advancedPurchases.saveCreditNoteDraft':
		advancedPurchasesSaveCreditNoteDraftOutput,
	'advancedPurchases.saveCreditNote': advancedPurchasesSaveCreditNoteOutput,
	'advancedPurchases.updateReceipt': advancedPurchasesUpdateReceiptOutput,
	'purchaseReceipts.void': purchaseReceiptsVoidOutput,
	'purchaseReceipts.undo': purchaseReceiptsUndoOutput,
	'purchaseInvoices.void': purchaseInvoicesVoidOutput,
	'purchaseInvoices.undo': purchaseInvoicesUndoOutput,
	'purchaseCreditNotes.delete': purchaseCreditNotesDeleteOutput,
	'advancedPurchases.getPutAway': advancedPurchasesGetPutAwayOutput,
	'advancedPurchases.savePutAwayDraft': advancedPurchasesSavePutAwayDraftOutput,
	'advancedPurchases.savePutAway': advancedPurchasesSavePutAwayOutput,
	'advancedPurchasePayments.list': advancedPurchasePaymentsListOutput,
	'advancedPurchasePayments.create': advancedPurchasePaymentsCreateOutput,
	'advancedPurchasePayments.update': advancedPurchasePaymentsUpdateOutput,
	'advancedPurchasePayments.delete': advancedPurchasePaymentsDeleteOutput,
	'advancedPurchaseJournals.get': advancedPurchaseJournalsGetOutput,
	'advancedPurchaseJournals.saveDraft': advancedPurchaseJournalsSaveDraftOutput,
	'advancedPurchaseJournals.save': advancedPurchaseJournalsSaveOutput,
	'advancedPurchaseJournals.delete': advancedPurchaseJournalsDeleteOutput,
	'stockAdjustments.list': stockAdjustmentsListOutput,
	'stockAdjustments.get': stockAdjustmentsGetOutput,
	'stockAdjustments.createDraft': stockAdjustmentsCreateDraftOutput,
	'stockAdjustments.create': stockAdjustmentsCreateOutput,
	'stockAdjustments.update': stockAdjustmentsUpdateOutput,
	'stockAdjustments.void': stockAdjustmentsVoidOutput,
	'stockAdjustments.undo': stockAdjustmentsUndoOutput,
	'stockTakes.list': stockTakesListOutput,
	'stockTakes.get': stockTakesGetOutput,
	'stockTakes.createDraft': stockTakesCreateDraftOutput,
	'stockTakes.create': stockTakesCreateOutput,
	'stockTakes.update': stockTakesUpdateOutput,
	'stockTakes.void': stockTakesVoidOutput,
	'stockTakes.undo': stockTakesUndoOutput,
	'stockTransfers.list': stockTransfersListOutput,
	'stockTransfers.get': stockTransfersGetOutput,
	'stockTransfers.createDraft': stockTransfersCreateDraftOutput,
	'stockTransfers.create': stockTransfersCreateOutput,
	'stockTransfers.update': stockTransfersUpdateOutput,
	'stockTransfers.void': stockTransfersVoidOutput,
	'stockTransfers.undo': stockTransfersUndoOutput,
	'stockTransfers.getOrder': stockTransfersGetOrderOutput,
	'stockTransfers.saveOrderDraft': stockTransfersSaveOrderDraftOutput,
	'stockTransfers.saveOrder': stockTransfersSaveOrderOutput,
	'writeOffs.list': writeOffsListOutput,
	'writeOffs.get': writeOffsGetOutput,
	'writeOffs.createDraft': writeOffsCreateDraftOutput,
	'writeOffs.create': writeOffsCreateOutput,
	'writeOffs.update': writeOffsUpdateOutput,
	'writeOffs.void': writeOffsVoidOutput,
	'writeOffs.undo': writeOffsUndoOutput,
	'assemblies.list': assembliesListOutput,
	'assemblies.get': assembliesGetOutput,
	'assemblies.createDraft': assembliesCreateDraftOutput,
	'assemblies.create': assembliesCreateOutput,
	'assemblies.update': assembliesUpdateOutput,
	'assemblies.void': assembliesVoidOutput,
	'assemblies.undo': assembliesUndoOutput,
	'assemblies.getOrder': assembliesGetOrderOutput,
	'assemblies.saveOrderDraft': assembliesSaveOrderDraftOutput,
	'assemblies.saveOrder': assembliesSaveOrderOutput,
	'assemblies.getPick': assembliesGetPickOutput,
	'assemblies.savePick': assembliesSavePickOutput,
	'disassemblies.list': disassembliesListOutput,
	'disassemblies.get': disassembliesGetOutput,
	'disassemblies.createDraft': disassembliesCreateDraftOutput,
	'disassemblies.create': disassembliesCreateOutput,
	'disassemblies.void': disassembliesVoidOutput,
	'disassemblies.undo': disassembliesUndoOutput,
	'disassemblies.getOrder': disassembliesGetOrderOutput,
	'disassemblies.saveOrder': disassembliesSaveOrderOutput,
	'journals.list': journalsListOutput,
	'journals.createDraft': journalsCreateDraftOutput,
	'journals.create': journalsCreateOutput,
	'journals.update': journalsUpdateOutput,
	'journals.void': journalsVoidOutput,
	'journals.undo': journalsUndoOutput,
	'moneyTasks.list': moneyTasksListOutput,
	'moneyTasks.get': moneyTasksGetOutput,
	'moneyTasks.createDraft': moneyTasksCreateDraftOutput,
	'moneyTasks.create': moneyTasksCreateOutput,
	'moneyTasks.update': moneyTasksUpdateOutput,
	'moneyTasks.void': moneyTasksVoidOutput,
	'moneyTasks.undo': moneyTasksUndoOutput,
	'bankTransfers.get': bankTransfersGetOutput,
	'bankTransfers.createDraft': bankTransfersCreateDraftOutput,
	'bankTransfers.create': bankTransfersCreateOutput,
	'bankTransfers.update': bankTransfersUpdateOutput,
	'bankTransfers.void': bankTransfersVoidOutput,
	'bankTransfers.undo': bankTransfersUndoOutput,
	'factoryCalendars.get': factoryCalendarsGetOutput,
	'factoryCalendars.create': factoryCalendarsCreateOutput,
	'factoryCalendars.update': factoryCalendarsUpdateOutput,
	'productionBoms.get': productionBomsGetOutput,
	'productionBoms.create': productionBomsCreateOutput,
	'productionBoms.update': productionBomsUpdateOutput,
	'productionBoms.delete': productionBomsDeleteOutput,
	'productionOrders.list': productionOrdersListOutput,
	'productionOrders.get': productionOrdersGetOutput,
	'productionOrders.create': productionOrdersCreateOutput,
	'productionOrders.update': productionOrdersUpdateOutput,
	'productionOrders.authorise': productionOrdersAuthoriseOutput,
	'productionOrders.release': productionOrdersReleaseOutput,
	'productionOrders.undo': productionOrdersUndoOutput,
	'productionOrders.void': productionOrdersVoidOutput,
	'productionOrders.getReferenceData': productionOrdersGetReferenceDataOutput,
	'productionOrders.listAttachments': productionOrdersListAttachmentsOutput,
	'productionOrders.markAttachment': productionOrdersMarkAttachmentOutput,
	'productionOrders.deleteAttachment': productionOrdersDeleteAttachmentOutput,
	'productionRuns.list': productionRunsListOutput,
	'productionRuns.create': productionRunsCreateOutput,
	'productionRuns.update': productionRunsUpdateOutput,
	'productionRuns.complete': productionRunsCompleteOutput,
	'productionRuns.undo': productionRunsUndoOutput,
	'productionRuns.void': productionRunsVoidOutput,
	'productionRuns.saveJournals': productionRunsSaveJournalsOutput,
	'productionRuns.startOperation': productionRunsStartOperationOutput,
	'productionRuns.suspendOperation': productionRunsSuspendOperationOutput,
	'productionRuns.resumeOperation': productionRunsResumeOperationOutput,
	'productionRuns.completeOperation': productionRunsCompleteOperationOutput,
	'productionResources.list': productionResourcesListOutput,
	'productionResources.get': productionResourcesGetOutput,
	'productionResources.create': productionResourcesCreateOutput,
	'productionResources.update': productionResourcesUpdateOutput,
	'productionResources.delete': productionResourcesDeleteOutput,
	'workCenters.list': workCentersListOutput,
	'workCenters.create': workCentersCreateOutput,
	'workCenters.update': workCentersUpdateOutput,
	'workCenters.delete': workCentersDeleteOutput,
	'suspendReasons.list': suspendReasonsListOutput,
	'suspendReasons.delete': suspendReasonsDeleteOutput,
	'leads.list': leadsListOutput,
	'leads.create': leadsCreateOutput,
	'leads.update': leadsUpdateOutput,
	'opportunities.list': opportunitiesListOutput,
	'opportunities.create': opportunitiesCreateOutput,
	'opportunities.update': opportunitiesUpdateOutput,
	'crmTasks.list': crmTasksListOutput,
	'crmTasks.create': crmTasksCreateOutput,
	'crmTasks.update': crmTasksUpdateOutput,
	'crmTaskCategories.list': crmTaskCategoriesListOutput,
	'crmTaskCategories.create': crmTaskCategoriesCreateOutput,
	'crmTaskCategories.update': crmTaskCategoriesUpdateOutput,
	'crmWorkflows.list': crmWorkflowsListOutput,
	'crmWorkflows.create': crmWorkflowsCreateOutput,
	'crmWorkflows.update': crmWorkflowsUpdateOutput,
	'opportunities.void': opportunitiesVoidOutput,
	'opportunities.undo': opportunitiesUndoOutput,
	'crmTaskCategories.delete': crmTaskCategoriesDeleteOutput,
	'crmWorkflows.start': crmWorkflowsStartOutput,
	'webhooks.list': webhooksListOutput,
	'webhooks.create': webhooksCreateOutput,
	'webhooks.update': webhooksUpdateOutput,
	'webhooks.delete': webhooksDeleteOutput,
};
