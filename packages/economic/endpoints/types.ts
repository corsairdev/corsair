import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** An accounting year. One over two calendar years is written 2025/2026. */
const YEAR = z.string().regex(/^\d{4}\w{0,3}(\/\d{4}\w{0,3})?$/);
const DAY = z.iso.date();
// Documents of the older API are open records below: a read adds links and totals,
// and e-conomic takes a document back as it was read, with the changes in it.
const HIDDEN = '[set]';
const REAL = 'Give the real value, not [set]';

const accountDimensionInput = z.strictObject({
	dimensionNumber: z
		.number()
		.int()
		.min(1)
		.max(3)
		.describe(
			'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
		),
	dimensionKey: z
		.number()
		.int()
		.min(1)
		.max(2147483647)
		.describe(
			'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
		),
	isDistribution: z
		.boolean()
		.optional()
		.describe(
			'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
		),
	accountNumber: z
		.number()
		.int()
		.describe('The number of the account associated with the dimension.'),
});
const accountDimension2Input = z.strictObject({
	dimensionNumber: z
		.number()
		.int()
		.min(1)
		.max(3)
		.describe(
			'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
		),
	dimensionKey: z
		.number()
		.int()
		.min(1)
		.max(2147483647)
		.describe(
			'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
		),
	isDistribution: z
		.boolean()
		.optional()
		.describe(
			'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
		),
	objectVersion: z
		.string()
		.describe(
			'The version from the read. If somebody changed the record since, e-conomic refuses the update',
		),
	accountNumber: z
		.number()
		.int()
		.describe('The number of the account associated with the dimension.'),
});
const bookedEntryDimensionInput = z.strictObject({
	dimensionNumber: z
		.number()
		.int()
		.min(1)
		.max(3)
		.describe(
			'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
		),
	dimensionKey: z
		.number()
		.int()
		.min(1)
		.max(2147483647)
		.describe(
			'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
		),
	isDistribution: z
		.boolean()
		.optional()
		.describe(
			'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
		),
	entryNumber: z
		.number()
		.int()
		.describe('The number of the booked entry associated with the dimension.'),
});
const bookedEntryDimension2Input = z.strictObject({
	dimensionNumber: z
		.number()
		.int()
		.min(1)
		.max(3)
		.describe(
			'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
		),
	dimensionKey: z
		.number()
		.int()
		.min(1)
		.max(2147483647)
		.describe(
			'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
		),
	isDistribution: z
		.boolean()
		.optional()
		.describe(
			'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
		),
	objectVersion: z
		.string()
		.describe(
			'The version from the read. If somebody changed the record since, e-conomic refuses the update',
		),
	entryNumber: z
		.number()
		.int()
		.describe('The number of the booked entry associated with the dimension.'),
});
const budgetDimensionInput = z.strictObject({
	dimensionNumber: z
		.number()
		.int()
		.min(1)
		.max(3)
		.describe(
			'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
		),
	dimensionKey: z
		.number()
		.int()
		.min(1)
		.max(2147483647)
		.describe(
			'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
		),
	isDistribution: z
		.boolean()
		.optional()
		.describe(
			'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
		),
	budgetFigureNumber: z
		.number()
		.int()
		.describe('The number of the budget figure associated with the dimension.'),
});
const budgetDimension2Input = z.strictObject({
	dimensionNumber: z
		.number()
		.int()
		.min(1)
		.max(3)
		.describe(
			'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
		),
	dimensionKey: z
		.number()
		.int()
		.min(1)
		.max(2147483647)
		.describe(
			'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
		),
	isDistribution: z
		.boolean()
		.optional()
		.describe(
			'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
		),
	objectVersion: z
		.string()
		.describe(
			'The version from the read. If somebody changed the record since, e-conomic refuses the update',
		),
	budgetFigureNumber: z
		.number()
		.int()
		.describe('The number of the budget figure associated with the dimension.'),
});
const draftEntryDimensionInput = z.strictObject({
	dimensionNumber: z
		.number()
		.int()
		.min(1)
		.max(3)
		.describe(
			'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
		),
	dimensionKey: z
		.number()
		.int()
		.min(1)
		.max(2147483647)
		.describe(
			'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
		),
	isDistribution: z
		.boolean()
		.optional()
		.describe(
			'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
		),
	journalNumber: z
		.number()
		.int()
		.describe(
			'The number of the journal on which the entry associated with the dimension was registered.',
		),
	entryNumber: z
		.number()
		.int()
		.describe('The number of the draft entry associated with the dimension.'),
});
const draftEntryDimension2Input = z.strictObject({
	dimensionNumber: z
		.number()
		.int()
		.min(1)
		.max(3)
		.describe(
			'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
		),
	dimensionKey: z
		.number()
		.int()
		.min(1)
		.max(2147483647)
		.describe(
			'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
		),
	isDistribution: z
		.boolean()
		.optional()
		.describe(
			'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
		),
	objectVersion: z
		.string()
		.describe(
			'The version from the read. If somebody changed the record since, e-conomic refuses the update',
		),
	journalNumber: z
		.number()
		.int()
		.describe(
			'The number of the journal on which the entry associated with the dimension was registered.',
		),
	entryNumber: z
		.number()
		.int()
		.describe('The number of the draft entry associated with the dimension.'),
});
const salesLineDimensionInput = z.strictObject({
	dimensionNumber: z
		.number()
		.int()
		.min(1)
		.max(3)
		.describe(
			'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
		),
	dimensionKey: z
		.number()
		.int()
		.min(1)
		.max(2147483647)
		.describe(
			'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
		),
	isDistribution: z
		.boolean()
		.optional()
		.describe(
			'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
		),
	documentNumber: z
		.number()
		.int()
		.describe(
			'The number of the sales document (invoice, order or quote) associated with the dimension.',
		),
	lineNumber: z
		.number()
		.int()
		.describe(
			'The number of the line on the sales document (invoice, order or quote) associated with the dimension.',
		),
});
const salesLineDimension2Input = z.strictObject({
	dimensionNumber: z
		.number()
		.int()
		.min(1)
		.max(3)
		.describe(
			'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
		),
	dimensionKey: z
		.number()
		.int()
		.min(1)
		.max(2147483647)
		.describe(
			'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
		),
	isDistribution: z
		.boolean()
		.optional()
		.describe(
			'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
		),
	objectVersion: z
		.string()
		.describe(
			'The version from the read. If somebody changed the record since, e-conomic refuses the update',
		),
	documentNumber: z
		.number()
		.int()
		.describe(
			'The number of the sales document (invoice, order or quote) associated with the dimension.',
		),
	lineNumber: z
		.number()
		.int()
		.describe(
			'The number of the line on the sales document (invoice, order or quote) associated with the dimension.',
		),
});
const draftEntry2Input = z.strictObject({
	entryNumber: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The unique number of the entry. It is assigned by the system when the entry is created and must be supplied when updating an entry.',
		),
	entryTypeNumber: z
		.number()
		.int()
		.describe(
			'The entry type. It has 5 types: - 2: Customer Payment - 3: Supplier Invoice - 4: Supplier Payment - 5: Finance Voucher - 10: Manual Customer Invoice',
		),
	voucherNumber: z
		.number()
		.int()
		.min(0)
		.max(999999999)
		.nullable()
		.optional()
		.describe(
			'The voucher number of the entry. Must be within the max/min value defined on the journal and always below or equal to 999999999. On create, omit to have the server generate a unique voucher number for the journal.',
		),
	journalNumber: z
		.number()
		.int()
		.describe('The number of the journal that this entry belongs to.'),
	date: z.iso
		.datetime({ offset: true, local: true })
		.describe('The date of the entry.'),
	accountNumber: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The account number of the entry.'),
	vatCode: z
		.string()
		.nullable()
		.optional()
		.describe('The VAT code of the entry.'),
	amount: z.number().describe('The amount of the entry'),
	currency: z.string().min(1).describe('The currency of the entry'),
	exchangeRate: z
		.number()
		.nullable()
		.optional()
		.describe('The exchange rate of the entry'),
	contraAccountNumber: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The contra account number of the entry'),
	contraVatCode: z
		.string()
		.nullable()
		.optional()
		.describe('The contra VAT code of the entry'),
	text: z
		.string()
		.nullable()
		.optional()
		.describe('Text description of the entry'),
	projectNumber: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The project number of the entry'),
	costTypeNumber: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The cost type number of the entry'),
	customerNumber: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The customer number of the entry'),
	customerInvoiceNumber: z
		.string()
		.nullable()
		.optional()
		.describe('The customer invoice number of the entry'),
	supplierNumber: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The supplier number'),
	supplierInvoiceNumber: z
		.string()
		.nullable()
		.optional()
		.describe('The supplier invoice number'),
	supplierPaymentType: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'description: "The supplier payment type. It has 8 types: - -1: None - 1: Plus71 - 2: Plus73 - 5: Plus04 - 7: BankTransfer - 10: Iban - 17: Plus75',
		),
	supplierPaymentBank: z
		.string()
		.nullable()
		.optional()
		.describe('The supplier payment bank details'),
	supplierPaymentMessage: z
		.string()
		.nullable()
		.optional()
		.describe('The supplier payment message'),
	dueDate: z.iso
		.datetime({ offset: true, local: true })
		.nullable()
		.optional()
		.describe('The due date of the entry'),
});
const draftEntry3Input = z.strictObject({
	entryNumber: z
		.number()
		.int()
		.describe(
			'The unique number of the entry. It is assigned by the system when the entry is created and must be supplied when updating an entry.',
		),
	entryTypeNumber: z
		.number()
		.int()
		.describe(
			'The entry type. It has 5 types: - 2: Customer Payment - 3: Supplier Invoice - 4: Supplier Payment - 5: Finance Voucher - 10: Manual Customer Invoice',
		),
	voucherNumber: z
		.number()
		.int()
		.min(0)
		.max(999999999)
		.nullable()
		.optional()
		.describe(
			'The voucher number of the entry. Must be within the max/min value defined on the journal and always below or equal to 999999999. On create, omit to have the server generate a unique voucher number for the journal.',
		),
	journalNumber: z
		.number()
		.int()
		.describe('The number of the journal that this entry belongs to.'),
	date: z.iso
		.datetime({ offset: true, local: true })
		.describe('The date of the entry.'),
	accountNumber: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The account number of the entry.'),
	vatCode: z
		.string()
		.nullable()
		.optional()
		.describe('The VAT code of the entry.'),
	amount: z.number().describe('The amount of the entry'),
	currency: z.string().min(1).describe('The currency of the entry'),
	exchangeRate: z
		.number()
		.nullable()
		.optional()
		.describe('The exchange rate of the entry'),
	contraAccountNumber: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The contra account number of the entry'),
	contraVatCode: z
		.string()
		.nullable()
		.optional()
		.describe('The contra VAT code of the entry'),
	text: z
		.string()
		.nullable()
		.optional()
		.describe('Text description of the entry'),
	projectNumber: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The project number of the entry'),
	costTypeNumber: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The cost type number of the entry'),
	customerNumber: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The customer number of the entry'),
	customerInvoiceNumber: z
		.string()
		.nullable()
		.optional()
		.describe('The customer invoice number of the entry'),
	supplierNumber: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe('The supplier number'),
	supplierInvoiceNumber: z
		.string()
		.nullable()
		.optional()
		.describe('The supplier invoice number'),
	supplierPaymentType: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'description: "The supplier payment type. It has 8 types: - -1: None - 1: Plus71 - 2: Plus73 - 5: Plus04 - 7: BankTransfer - 10: Iban - 17: Plus75',
		),
	supplierPaymentBank: z
		.string()
		.nullable()
		.optional()
		.describe('The supplier payment bank details'),
	supplierPaymentMessage: z
		.string()
		.nullable()
		.optional()
		.describe('The supplier payment message'),
	dueDate: z.iso
		.datetime({ offset: true, local: true })
		.nullable()
		.optional()
		.describe('The due date of the entry'),
	objectVersion: z
		.string()
		.describe(
			'The version from the read. If somebody changed the record since, e-conomic refuses the update',
		),
});
const draftInvoiceLine2Input = z.strictObject({
	productNumber: z
		.string()
		.max(25)
		.nullable()
		.optional()
		.describe(
			'The unique number of the product that will appear on the draft invoice line.',
		),
	description: z
		.string()
		.max(2500)
		.nullable()
		.optional()
		.describe(
			'A descriptive text associated with the draft invoice line. It can include the actual product name or any relevant note related to the specific line. The description is required when a product number is provided. In this case it should consist of the product name as you want it to be displayed on the invoice line.',
		),
	quantity: z
		.number()
		.nullable()
		.optional()
		.describe(
			'The quantity of the product or service on the draft invoice line. Quantity and product number must be provided together: the property is required if the product number is set, and cannot be set without one.',
		),
	unitNumber: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The unique identifier of the unit of measure applied to the draft invoice line.',
		),
	unitNetPrice: z
		.number()
		.nullable()
		.optional()
		.describe(
			'The price of 1 unit of the product or service on the draft invoice line, expressed in the currency of the draft invoice. Can only be set when a product number is provided.',
		),
	unitCostPrice: z
		.number()
		.nullable()
		.optional()
		.describe(
			'The cost price of 1 unit of the goods or services on the draft invoice line, expressed in the currency specified on the draft invoice. Can only be set when a product number is provided. On bulk creation, an omitted or zero value is populated from the cost price of the product; on single creation and update the value is used as-is.',
		),
	discountPercentage: z
		.number()
		.nullable()
		.optional()
		.describe(
			'The discount applied to the draft invoice line, expressed as a percentage.',
		),
	recommendedPrice: z
		.number()
		.nullable()
		.optional()
		.describe(
			'The recommended cost price for 1 unit of the product or service on the draft invoice line, expressed in the currency specified on the draft invoice. For lines with a product number the value is recalculated on update (quantity multiplied by the recommended price of the product), overwriting any supplied value; for lines without a product it is set to 0.',
		),
	departmentNumber: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The number of a department which can be set on the draft invoice line. It requires the Dimension module to be installed. agreement.get lists the modules.',
		),
	quantity2: z
		.number()
		.nullable()
		.optional()
		.describe(
			'The secondary quantity of the product on the draft invoice line. It requires the Dimension module to be installed. agreement.get lists the modules.',
		),
	unit2Number: z
		.number()
		.int()
		.nullable()
		.optional()
		.describe(
			'The unique identifier of the second unit. It requires the Dimension module to be installed. agreement.get lists the modules.',
		),
	accrue: z
		.boolean()
		.optional()
		.describe(
			'Accrual is used to allocate costs and/or revenues over several periods. If true, the invoice is to be booked on the accruals account. It requires the Accruals module to be installed. agreement.get lists the modules.',
		),
	accrueStartDate: z.iso
		.datetime({ offset: true, local: true })
		.nullable()
		.optional()
		.describe(
			'The start date for the accrual. Required when accrue is true, and must be before the accrual end date. It requires the Accruals module to be installed. agreement.get lists the modules.',
		),
	accrueEndDate: z.iso
		.datetime({ offset: true, local: true })
		.nullable()
		.optional()
		.describe(
			'The end date for the accrual. Required when accrue is true. It requires the Accruals module to be installed. agreement.get lists the modules.',
		),
});
const layout2Input = z.looseObject({
	layoutNumber: z.number().int().describe('The layout number.'),
});
const journal2Input = z.looseObject({
	journalNumber: z
		.number()
		.min(1)
		.describe('Journal number that must be at least 1.'),
});
const contraVatAccountInput = z.looseObject({
	vatCode: z
		.string()
		.max(5)
		.describe('The unique identifier of the contra vat account.'),
});
const costType2Input = z.looseObject({
	costTypeNumber: z
		.number()
		.int()
		.describe('The unique identifier of the cost type.'),
});
const currency2Input = z.looseObject({
	code: z
		.string()
		.describe('The ISO 4217 3-letter currency code of the entry.'),
});
const departmentalDistribution4Input = z.looseObject({
	departmentalDistributionNumber: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('A unique identifier of the departmental distribution.'),
	distributionType: z.string().optional().describe('Type of the distribution'),
});
const employee2Input = z.looseObject({
	employeeNumber: z
		.number()
		.int()
		.min(1)
		.describe('A unique numerical identifier with a maximum of 9 digits.'),
});
const voucher2Input = z.looseObject({
	voucherNumber: z
		.number()
		.min(1)
		.max(999999999)
		.describe('Journal voucher number must be between 1-999999999.'),
});
const project2Input = z.looseObject({
	projectNumber: z
		.number()
		.int()
		.min(1)
		.describe('A unique identifier of the project.'),
});
const unit1Input = z.looseObject({
	unitNumber: z
		.number()
		.int()
		.min(0)
		.describe('The unique identifier of the unit.'),
});
const unit2Input = z.looseObject({
	unitNumber: z
		.number()
		.int()
		.min(0)
		.describe('The unique identifier of the unit.'),
});
const contraAccountInput = z.looseObject({
	accountNumber: z.number().int().min(1).describe('The account number.'),
});
const customer2Input = z.looseObject({
	customerNumber: z
		.number()
		.int()
		.min(1)
		.max(999999999)
		.describe(
			'The customer number is a positive unique numerical identifier with a maximum of 9 digits.',
		),
});
const contraAccount2Input = z.looseObject({
	accountNumber: z.number().int().min(1).describe('The account number.'),
});
const supplierInput = z.looseObject({
	supplierNumber: z
		.number()
		.int()
		.min(1)
		.max(999999999)
		.describe(
			'The supplier number is a positive unique numerical identifier with a maximum of 9 digits.',
		),
});
const project3Input = z.looseObject({
	projectNumber: z
		.number()
		.int()
		.min(1)
		.describe('A unique identifier of the project.'),
});
const customer3Input = z.looseObject({
	customerNumber: z
		.number()
		.int()
		.min(1)
		.max(999999999)
		.describe(
			"The customer id number. The customer id number can be either positive or negative, but it can't be zero.",
		),
});
const attentionInput = z.looseObject({
	customerContactNumber: z
		.number()
		.int()
		.describe('Unique identifier of the customer employee.'),
});
const vatZoneInput = z.looseObject({
	vatZoneNumber: z
		.number()
		.int()
		.describe('Unique identifier of the vat zone.'),
});
const delivery2Input = z.looseObject({
	address: z
		.string()
		.max(255)
		.optional()
		.describe(
			'Street address where the goods must be delivered to the customer.',
		),
	zip: z
		.string()
		.max(30)
		.optional()
		.describe('The zip code of the place of delivery.'),
	city: z
		.string()
		.max(50)
		.optional()
		.describe('The city of the place of delivery'),
	country: z
		.string()
		.max(50)
		.optional()
		.describe('The country of the place of delivery'),
	deliveryTerms: z
		.string()
		.max(100)
		.optional()
		.describe('Details about the terms of delivery.'),
	deliveryDate: DAY.optional().describe('The date of delivery.'),
});
const notesInput = z.looseObject({
	heading: z
		.string()
		.max(250)
		.optional()
		.describe('The order heading. Usually displayed at the top of the order.'),
	textLine1: z
		.string()
		.max(1000)
		.optional()
		.describe(
			'The first line of supplementary text on the order. This is usually displayed right under the heading in a smaller font.',
		),
	textLine2: z
		.string()
		.max(1000)
		.optional()
		.describe(
			'The second line of supplementary text in the notes on the order. This is usually displayed as a footer on the order.',
		),
});
const vendorReferenceInput = z.looseObject({
	employeeNumber: z
		.number()
		.int()
		.min(1)
		.describe('Unique identifier of the employee.'),
});
const product2Input = z.looseObject({
	productNumber: z
		.string()
		.max(25)
		.describe(
			'The unique product number. This can be a stock keeping unit identifier (SKU).',
		),
});
const paymentTerms4Input = z.looseObject({
	paymentTermsNumber: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('A unique identifier of the payment term.'),
	daysOfCredit: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'The number of days of credit on the order. This field is only valid if terms of payment is not of type duedate.',
		),
	name: z
		.string()
		.max(50)
		.optional()
		.describe('The name of the payment terms.'),
	paymentTermsType: z
		.enum([
			'net',
			'invoiceMonth',
			'paidInCash',
			'prepaid',
			'dueDate',
			'factoring',
			'invoiceWeekStartingSunday',
			'invoiceWeekStartingMonday',
			'creditcard',
		])
		.optional()
		.describe('The type of payment term.'),
});
const recipient3Input = z.looseObject({
	name: z
		.string()
		.max(250)
		.optional()
		.describe('The name of the actual recipient.'),
	address: z
		.string()
		.max(250)
		.optional()
		.describe('The street address of the actual recipient.'),
	zip: z
		.string()
		.max(50)
		.optional()
		.describe('The zip code of the actual recipient.'),
	city: z
		.string()
		.max(250)
		.optional()
		.describe('The city of the actual recipient.'),
	country: z
		.string()
		.max(50)
		.optional()
		.describe('The country of the actual recipient.'),
	ean: z
		.string()
		.max(13)
		.optional()
		.describe("The 'European Article Number' of the actual recipient."),
	publicEntryNumber: z
		.string()
		.max(40)
		.optional()
		.describe('The public entry number of the actual recipient.'),
	attention: attentionInput
		.optional()
		.describe('The person to whom this order is addressed.'),
	vatZone: vatZoneInput.optional().describe('Recipient vat zone.'),
	nemHandelType: z
		.enum(['ean', 'corporateIdentificationNumber', 'pNumber', 'peppol'])
		.optional()
		.describe('Chosen NemHandel type used for e-invoicing.'),
});
const deliveryLocation2Input = z.looseObject({
	deliveryLocationNumber: z
		.number()
		.int()
		.describe('A unique identifier for the delivery location.'),
});
const customer4Input = z.looseObject({
	customerNumber: z
		.number()
		.int()
		.min(1)
		.max(999999999)
		.describe(
			"The customer id number. The customer id number can be either positive or negative, but it can't be zero.",
		),
});
const customerContact3Input = z.looseObject({
	customerContactNumber: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Unique identifier of the customer contact.'),
	customer: customer4Input
		.optional()
		.describe('The customer this contact belongs to.'),
});
const salesPersonInput = z.looseObject({
	employeeNumber: z
		.number()
		.int()
		.min(1)
		.describe('Unique identifier of the employee.'),
});
const references3Input = z.looseObject({
	customerContact: customerContact3Input
		.optional()
		.describe(
			'The customer contact is a reference to the employee at the customer to contact regarding the order.',
		),
	salesPerson: salesPersonInput
		.optional()
		.describe(
			'The sales person is a reference to the employee who sold the goods on the order. This is also the person who is credited with this sale in reports.',
		),
	vendorReference: vendorReferenceInput
		.optional()
		.describe('A reference to any second employee involved in the sale.'),
	other: z
		.string()
		.max(250)
		.optional()
		.describe(
			'A text field that can be used to save any custom reference on the order.',
		),
});
const accrual2Input = z.looseObject({
	startDate: DAY.optional().describe(
		'The start date for the accrual. Format: YYYY-MM-DD.',
	),
	endDate: DAY.optional().describe(
		'The end date for the accrual. Format: YYYY-MM-DD.',
	),
});
const unitInput = z.looseObject({
	unitNumber: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('The unique identifier of the unit.'),
	name: z
		.string()
		.max(100)
		.describe("The name of the unit (e.g. 'kg' for weight or 'l' for volume)."),
});
const draftOrderLine2Input = z.looseObject({
	lineNumber: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('The line number is a unique number within the order.'),
	sortKey: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'A sort key used to sort the lines in ascending order within the order.',
		),
	description: z
		.string()
		.max(2500)
		.optional()
		.describe('A description of the product or service sold.'),
	accrual: accrual2Input
		.optional()
		.describe(
			'Accrual is used to allocate costs and/or revenues over several periods.',
		),
	unit: unitInput
		.optional()
		.describe('The unit of measure applied to the order line.'),
	product: product2Input
		.optional()
		.describe('The product or service offered on the order line.'),
	quantity: z
		.number()
		.optional()
		.describe('The number of units of goods on the order line.'),
	unitNetPrice: z
		.number()
		.optional()
		.describe(
			'The price of 1 unit of the goods or services on the order line in the order currency.',
		),
	discountPercentage: z
		.number()
		.optional()
		.describe('A line discount expressed as a percentage.'),
	unitCostPrice: z
		.number()
		.optional()
		.describe(
			'The cost price of 1 unit of the goods or services in the order currency.',
		),
	marginInBaseCurrency: z
		.number()
		.optional()
		.describe(
			'The difference between the net price and the cost price on the order line in base currency.',
		),
	marginPercentage: z
		.number()
		.optional()
		.describe('The margin on the order line expressed as a percentage.'),
	departmentalDistribution: departmentalDistribution4Input
		.optional()
		.describe(
			'A departmental distribution defines which departments this entry is distributed between. This requires the departments module to be enabled.',
		),
});
const project4Input = z.looseObject({
	projectNumber: z
		.number()
		.int()
		.min(1)
		.describe('A unique identifier of the project.'),
});
const customer5Input = z.looseObject({
	customerNumber: z
		.number()
		.int()
		.min(1)
		.max(999999999)
		.describe(
			"The customer id number. The customer id number can be either positive or negative, but it can't be zero.",
		),
});
const attention2Input = z.looseObject({
	customerContactNumber: z
		.number()
		.int()
		.describe('Unique identifier of the customer employee.'),
});
const delivery3Input = z.looseObject({
	address: z
		.string()
		.max(255)
		.optional()
		.describe(
			'Street address where the goods must be delivered to the customer.',
		),
	zip: z
		.string()
		.max(30)
		.optional()
		.describe('The zip code of the place of delivery.'),
	city: z
		.string()
		.max(50)
		.optional()
		.describe('The city of the place of delivery'),
	country: z
		.string()
		.max(50)
		.optional()
		.describe('The country of the place of delivery'),
	deliveryTerms: z
		.string()
		.max(100)
		.optional()
		.describe('Details about the terms of delivery.'),
	deliveryDate: DAY.optional().describe('The date of delivery.'),
});
const notes2Input = z.looseObject({
	heading: z
		.string()
		.max(250)
		.optional()
		.describe('The quote heading. Usually displayed at the top of the quote.'),
	textLine1: z
		.string()
		.max(1000)
		.optional()
		.describe(
			'The first line of supplementary text on the quote. This is usually displayed right under the heading in a smaller font.',
		),
	textLine2: z
		.string()
		.max(1000)
		.optional()
		.describe(
			'The second line of supplementary text in the notes on the quote. This is usually displayed as a footer on the quote.',
		),
});
const product3Input = z.looseObject({
	productNumber: z
		.string()
		.max(25)
		.describe(
			'The unique product number. This can be a stock keeping unit identifier (SKU).',
		),
});
const paymentTerms6Input = z.looseObject({
	paymentTermsNumber: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('A unique identifier of the payment term.'),
	daysOfCredit: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'The number of days of credit on the quote. This field is only valid if terms of payment is not of type duedate.',
		),
	name: z
		.string()
		.max(50)
		.optional()
		.describe('The name of the payment terms.'),
	paymentTermsType: z
		.enum([
			'net',
			'invoiceMonth',
			'paidInCash',
			'prepaid',
			'dueDate',
			'factoring',
			'invoiceWeekStartingSunday',
			'invoiceWeekStartingMonday',
			'creditcard',
		])
		.optional()
		.describe('The type of payment term.'),
});
const recipient4Input = z.looseObject({
	name: z
		.string()
		.max(250)
		.optional()
		.describe('The name of the actual recipient.'),
	address: z
		.string()
		.max(250)
		.optional()
		.describe('The street address of the actual recipient.'),
	zip: z
		.string()
		.max(50)
		.optional()
		.describe('The zip code of the actual recipient.'),
	city: z
		.string()
		.max(250)
		.optional()
		.describe('The city of the actual recipient.'),
	country: z
		.string()
		.max(50)
		.optional()
		.describe('The country of the actual recipient.'),
	ean: z
		.string()
		.max(13)
		.optional()
		.describe("The 'European Article Number' of the actual recipient."),
	publicEntryNumber: z
		.string()
		.max(40)
		.optional()
		.describe('The public entry number of the actual recipient.'),
	attention: attention2Input
		.optional()
		.describe('The person to whom this quote is addressed.'),
	vatZone: vatZoneInput.optional().describe('Recipient vat zone.'),
	nemHandelType: z
		.enum(['ean', 'corporateIdentificationNumber', 'pNumber', 'peppol'])
		.optional()
		.describe('Chosen NemHandel type used for e-invoicing.'),
});
const deliveryLocation3Input = z.looseObject({
	deliveryLocationNumber: z
		.number()
		.int()
		.describe('A unique identifier for the delivery location.'),
});
const customerContact4Input = z.looseObject({
	customerContactNumber: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Unique identifier of the customer contact.'),
	customer: customer4Input
		.optional()
		.describe('The customer this contact belongs to.'),
});
const salesPerson2Input = z.looseObject({
	employeeNumber: z
		.number()
		.int()
		.min(1)
		.describe('Unique identifier of the employee.'),
});
const references4Input = z.looseObject({
	customerContact: customerContact4Input
		.optional()
		.describe(
			'The customer contact is a reference to the employee at the customer to contact regarding the quote.',
		),
	salesPerson: salesPerson2Input
		.optional()
		.describe(
			'The sales person is a reference to the employee who sold the goods on the quote. This is also the person who is credited with this sale in reports.',
		),
	vendorReference: vendorReferenceInput
		.optional()
		.describe('A reference to any second employee involved in the sale.'),
	other: z
		.string()
		.max(250)
		.optional()
		.describe(
			'A text field that can be used to save any custom reference on the quote.',
		),
});
const unit3Input = z.looseObject({
	unitNumber: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('The unique identifier of the unit.'),
	name: z
		.string()
		.max(100)
		.describe("The name of the unit (e.g. 'kg' for weight or 'l' for volume)."),
});
const draftQuoteLineInput = z.looseObject({
	lineNumber: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('The line number is a unique number within the quote.'),
	sortKey: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'A sort key used to sort the lines in ascending quote within the quote.',
		),
	description: z
		.string()
		.max(2500)
		.optional()
		.describe('A description of the product or service sold.'),
	accrual: accrual2Input
		.optional()
		.describe(
			'Accrual is used to allocate costs and/or revenues over several periods.',
		),
	unit: unit3Input
		.optional()
		.describe('The unit of measure applied to the quote line.'),
	product: product3Input
		.optional()
		.describe('The product or service offered on the quote line.'),
	quantity: z
		.number()
		.optional()
		.describe('The number of units of goods on the quote line.'),
	unitNetPrice: z
		.number()
		.optional()
		.describe(
			'The price of 1 unit of the goods or services on the quote line in the quote currency.',
		),
	discountPercentage: z
		.number()
		.optional()
		.describe('A line discount expressed as a percentage.'),
	unitCostPrice: z
		.number()
		.optional()
		.describe(
			'The cost price of 1 unit of the goods or services in the quote currency.',
		),
	marginInBaseCurrency: z
		.number()
		.optional()
		.describe(
			'The difference between the net price and the cost price on the quote line in base currency.',
		),
	marginPercentage: z
		.number()
		.optional()
		.describe('The margin on the quote line expressed as a percentage.'),
	departmentalDistribution: departmentalDistribution4Input
		.optional()
		.describe(
			'A departmental distribution defines which departments this entry is distributed between. This requires the departments module to be enabled.',
		),
});
const contraAccountForPrepaidAmountInput = z.looseObject({
	accountNumber: z
		.number()
		.int()
		.describe('The account number of the contra account.'),
});
const contraAccountForRemainderAmountInput = z.looseObject({
	accountNumber: z
		.number()
		.int()
		.describe('The account number of the contra account.'),
});
const creditCardCompanyInput = z.looseObject({
	customerNumber: z
		.number()
		.int()
		.min(1)
		.max(999999999)
		.describe('The credit card company customer number.'),
});
const costAccountInput = z.looseObject({
	accountNumber: z
		.number()
		.int()
		.describe('Unique number identifying the cost account.'),
});
const layout3Input = z.looseObject({
	layoutNumber: z
		.number()
		.int()
		.describe('The unique identifier of the layout.'),
});
const paymentType2Input = z.looseObject({
	paymentTypeNumber: z
		.number()
		.int()
		.describe('Unique number identifying the payment type.'),
});
const remittanceAdvice2Input = z.looseObject({
	creditorId: z
		.string()
		.max(50)
		.optional()
		.describe('Supplier payment details.'),
	paymentType: paymentType2Input
		.optional()
		.describe('The default payment type for the supplier.'),
});
const salesPerson3Input = z.looseObject({
	employeeNumber: z
		.number()
		.int()
		.min(1)
		.describe('Unique identifier of the employee.'),
});
const vatZone2Input = z.looseObject({
	vatZoneNumber: z
		.number()
		.int()
		.describe('Unique identifier of the vat zone.'),
});
const accountingPeriodReply = z.looseObject({
	periodNumber: count.nullish(),
	year: text.nullish(),
	dateFrom: text.nullish(),
	dateTo: text.nullish(),
	isClosed: flag.nullish(),
	isBarred: flag.nullish(),
	objectVersion: text.nullish(),
});
const accountReply = z.looseObject({
	number: count.nullish(),
	name: text.nullish(),
	isBarred: flag.nullish(),
	type: count.nullish(),
	vatAccountNumber: count.nullish(),
	contraAccountNumber: count.nullish(),
	totalFromAccountNumber: count.nullish(),
	openingAccountNumber: count.nullish(),
	realisationAccountNumber: count.nullish(),
	totalIntervals: text.nullish(),
	isBlockedForDirectEntries: flag.nullish(),
	isCredit: flag.nullish(),
	currency: text.nullish(),
	assetGroupNumber: count.nullish(),
	displayNumber: text.nullish(),
	isDepartmentMandatory: flag.nullish(),
	isUnitMandatory: flag.nullish(),
	keyFigureCodeNumber: count.nullish(),
	vatCode: text.nullish(),
	lastUpdated: text.nullish(),
	note: text.nullish(),
	objectVersion: text.nullish(),
});
const keyFigureCodeReply = z.looseObject({
	number: count.nullish(),
	name: text.nullish(),
	sumFrom1: count.nullish(),
	sum1Text: text.nullish(),
	sumFrom2: count.nullish(),
	sum2Text: text.nullish(),
	isBalance: flag.nullish(),
});
const totalIntervalReply = z.looseObject({
	accountNumber: count.nullish(),
	fromAccountNumber: count.nullish(),
	toAccountNumber: count.nullish(),
	objectVersion: text.nullish(),
});
const budgetFigureReply = z.looseObject({
	number: count.nullish(),
	accountNumber: count.nullish(),
	fromDate: text.nullish(),
	toDate: text.nullish(),
	amountDefaultCurrency: count.nullish(),
	text: text.nullish(),
	objectVersion: text.nullish(),
});
const customerContactReply = z.looseObject({
	number: count.nullish(),
	customerNumber: count.nullish(),
	userInterfaceNumber: count.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	notes: text.nullish(),
	eInvoiceId: text.nullish(),
	lastUpdated: text.nullish(),
	receiveQuotes: flag.nullish(),
	receiveOrders: flag.nullish(),
	receiveInvoices: flag.nullish(),
	receiveEInvoices: flag.nullish(),
	receiveStatementOfAccounts: flag.nullish(),
	receiveReminders: flag.nullish(),
	objectVersion: text.nullish(),
	isDeleted: flag.nullish(),
	active: flag.nullish(),
});
const customerReply = z.looseObject({
	customerNumber: count.nullish(),
	customerGroupNumber: count.nullish(),
	zone: count.nullish(),
	currency: text.nullish(),
	access: flag.nullish(),
	name: text.nullish(),
	address1: text.nullish(),
	address2: text.nullish(),
	postCode: text.nullish(),
	city: text.nullish(),
	country: text.nullish(),
	contactPerson: text.nullish(),
	phone: text.nullish(),
	email: text.nullish(),
	paymentDays: count.nullish(),
	bankAccount: text.nullish(),
	cvrNo: text.nullish(),
	ourRef: count.nullish(),
	layoutGroup: count.nullish(),
	paymentTermId: count.nullish(),
	homepage: text.nullish(),
	defaultTheirRef: count.nullish(),
	defaultAttention: count.nullish(),
	layoutGroupPrint: count.nullish(),
	language: count.nullish(),
	discountGroupNumber: count.nullish(),
	priceGroupNumber: count.nullish(),
	defaultDeliveryLocation: count.nullish(),
	eanLocationNumber: text.nullish(),
	voucherNumber: text.nullish(),
	county: text.nullish(),
	vatNo: text.nullish(),
	creditMaximum: count.nullish(),
	recipientPeppol: text.nullish(),
	defaultDiscountPct: count.nullish(),
	bankGiroNumber: text.nullish(),
	iban: text.nullish(),
	swift: text.nullish(),
	directDebitMandateDate: text.nullish(),
	pnr: text.nullish(),
	nemHandelReceiverType: count.nullish(),
	mobilePhone: text.nullish(),
	emailAttachmentLanguage: count.nullish(),
	defaultDisableEInvoicing: flag.nullish(),
	defaultInvoiceRecipient: text.nullish(),
	defaultInvoiceTemplate: count.nullish(),
	defaultOrderRecipient: text.nullish(),
	defaultOrderTemplate: count.nullish(),
	defaultQuoteRecipient: text.nullish(),
	defaultQuoteTemplate: count.nullish(),
	defaultReminderRecipient: text.nullish(),
	defaultReminderTemplate: count.nullish(),
	defaultStatementOfAccountRecipient: text.nullish(),
	defaultStatementOfAccountTemplate: count.nullish(),
	objectVersion: text.nullish(),
});
const deliveryLocationReply = z.looseObject({
	number: count.nullish(),
	customerNumber: count.nullish(),
	userInterfaceNumber: count.nullish(),
	address: text.nullish(),
	city: text.nullish(),
	country: text.nullish(),
	postalCode: text.nullish(),
	termsOfDelivery: text.nullish(),
	eInvoiceId: text.nullish(),
	isBarred: flag.nullish(),
	lastUpdated: text.nullish(),
	objectVersion: text.nullish(),
});
const distributionReply = z.looseObject({
	dimensionNumber: count.nullish(),
	key: count.nullish(),
	name: text.nullish(),
	active: flag.nullish(),
	distributions: z
		.array(
			z.looseObject({
				key: count.nullish(),
				percent: count.nullish(),
				objectVersion: text.nullish(),
			}),
		)
		.nullish(),
	objectVersion: text.nullish(),
});
const dimensionReply = z.looseObject({
	number: count.nullish(),
	name: text.nullish(),
	active: flag.nullish(),
	objectVersion: text.nullish(),
});
const dimensionValueReply = z.looseObject({
	dimensionNumber: count.nullish(),
	key: count.nullish(),
	name: text.nullish(),
	active: flag.nullish(),
	objectVersion: text.nullish(),
});
const attachedDocumentReply = z.looseObject({
	number: count.nullish(),
	note: text.nullish(),
	pageCount: count.nullish(),
	voucherNumber: count.nullish(),
	accountingYear: text.nullish(),
});
const draftEntryReply = z.looseObject({
	entryNumber: count.nullish(),
	entryTypeNumber: count.nullish(),
	voucherNumber: count.nullish(),
	journalNumber: count.nullish(),
	date: text.nullish(),
	accountNumber: count.nullish(),
	vatCode: text.nullish(),
	amount: count.nullish(),
	currency: text.nullish(),
	exchangeRate: count.nullish(),
	contraAccountNumber: count.nullish(),
	contraVatCode: text.nullish(),
	text: text.nullish(),
	projectNumber: count.nullish(),
	costTypeNumber: count.nullish(),
	customerNumber: count.nullish(),
	customerInvoiceNumber: text.nullish(),
	supplierNumber: count.nullish(),
	supplierInvoiceNumber: text.nullish(),
	supplierPaymentType: count.nullish(),
	supplierPaymentBank: text.nullish(),
	supplierPaymentMessage: text.nullish(),
	dueDate: text.nullish(),
	objectVersion: text.nullish(),
});
const accrualReply = z.looseObject({
	entryNumber: count.nullish(),
	journalNumber: count.nullish(),
	accountNumber: count.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	months: count.nullish(),
	objectVersion: text.nullish(),
});
const journalReply = z.looseObject({
	number: count.nullish(),
	balancingBehavior: flag.nullish(),
	autoApprove: flag.nullish(),
	isStandingJournal: flag.nullish(),
	requireAdminApproval: flag.nullish(),
	lockVatCodes: flag.nullish(),
	nextVoucherNumber: count.nullish(),
	minimumVoucherNumber: count.nullish(),
	maximumVoucherNumber: count.nullish(),
	customerContraAccount: count.nullish(),
	supplierContraAccount: count.nullish(),
	customerPaymentText: text.nullish(),
	supplierPaymentText: text.nullish(),
	name: text.nullish(),
	priority: count.nullish(),
	allowPartialBooking: flag.nullish(),
	requireBalancePerVoucherId: flag.nullish(),
	repeatText: flag.nullish(),
	paymentMessageText: text.nullish(),
	defaultDepartment: count.nullish(),
	allowedEntryType: count.nullish(),
	objectVersion: text.nullish(),
});
const priceGroupReply = z.looseObject({
	number: count.nullish(),
	name: text.nullish(),
	objectVersion: text.nullish(),
});
const productGroupReply = z.looseObject({
	id: count.nullish(),
	name: text.nullish(),
	domesticAccountId: count.nullish(),
	objectVersion: text.nullish(),
});
const productReply = z.looseObject({
	productNumber: text.nullish(),
	productGroupId: count.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	barCode: text.nullish(),
	salesPrice: count.nullish(),
	costPrice: count.nullish(),
	recommendedPrice: count.nullish(),
	unitId: count.nullish(),
	unit2Id: count.nullish(),
	isAccessible: flag.nullish(),
	lastUpdated: text.nullish(),
	objectVersion: text.nullish(),
});
const productPriceReply = z.looseObject({
	productNumber: text.nullish(),
	currency: text.nullish(),
	salesPrice: count.nullish(),
	objectVersion: text.nullish(),
});
const specialPriceReply = z.looseObject({
	number: count.nullish(),
	productNumber: text.nullish(),
	salesPriceBaseCurrency: count.nullish(),
	discountPercentage: count.nullish(),
	objectVersion: text.nullish(),
});
const specialPriceCurrencyReply = z.looseObject({
	currency: text.nullish(),
	salesPrice: count.nullish(),
	objectVersion: text.nullish(),
});
const productGroupZoneReply = z.looseObject({
	id: count.nullish(),
	accountId: count.nullish(),
	objectVersion: text.nullish(),
});
const activityReply = z.looseObject({
	number: count.nullish(),
	groupNumber: count.nullish(),
	name: text.nullish(),
	isBarred: flag.nullish(),
	inLieuCode: count.nullish(),
	hideInSearch: flag.nullish(),
	cutoffDate: text.nullish(),
	salesPriceBefore: count.nullish(),
	salesPriceAfter: count.nullish(),
	costPriceMarkupPercentage: count.nullish(),
	objectVersion: text.nullish(),
});
const activityGroupReply = z.looseObject({
	number: count.nullish(),
	name: text.nullish(),
	type: count.nullish(),
	includeCostPriceInFinance: flag.nullish(),
	costAccountClosed: count.nullish(),
	costAccountOngoing: count.nullish(),
	costAccountOngoingType: count.nullish(),
	costContraAccountOngoing: count.nullish(),
	includeSalesPriceInFinance: flag.nullish(),
	salesAccountClosed: count.nullish(),
	salesAccountOngoing: count.nullish(),
	salesAccountOngoingType: count.nullish(),
	salesContraAccountOngoing: count.nullish(),
	objectVersion: text.nullish(),
});
const costTypeGroupReply = z.looseObject({
	number: count.nullish(),
	name: text.nullish(),
	type: count.nullish(),
	markup: count.nullish(),
	accountOnGoing: count.nullish(),
	accountClosed: count.nullish(),
	objectVersion: text.nullish(),
});
const costTypeReply = z.looseObject({
	number: count.nullish(),
	name: text.nullish(),
	costGroupNumber: count.nullish(),
	vatCode: text.nullish(),
	isBarred: flag.nullish(),
	lastUpdated: text.nullish(),
	objectVersion: text.nullish(),
});
const employeeReply = z.looseObject({
	number: count.nullish(),
	groupNumber: count.nullish(),
	name: text.nullish(),
	isBarred: flag.nullish(),
	phone: text.nullish(),
	email: text.nullish(),
	objectVersion: text.nullish(),
});
const mileagePriceReply = z.looseObject({
	number: count.nullish(),
	costPrice: count.nullish(),
	costRate: count.nullish(),
	salesPrice: count.nullish(),
	salesRate: count.nullish(),
});
const mileageReply = z.looseObject({
	number: count.nullish(),
	projectNumber: count.nullish(),
	employeeNumber: count.nullish(),
	date: text.nullish(),
	distance: count.nullish(),
	from: text.nullish(),
	to: text.nullish(),
	isApproved: flag.nullish(),
	objectVersion: text.nullish(),
});
const projectActivityReply = z.looseObject({
	number: count.nullish(),
	projectNumber: count.nullish(),
	activityNumber: count.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	responsibleEmployeeNumber: count.nullish(),
	completed: flag.nullish(),
	objectVersion: text.nullish(),
	lastUpdated: text.nullish(),
});
const projectEmployeeReply = z.looseObject({
	number: count.nullish(),
	groupNumber: count.nullish(),
	name: text.nullish(),
	isUser: flag.nullish(),
	userId: text.nullish(),
	canApprove: flag.nullish(),
	employeeType: count.nullish(),
	canInvoice: flag.nullish(),
	isBarred: flag.nullish(),
	address: text.nullish(),
	city: text.nullish(),
	zipCode: text.nullish(),
	cutOffDate: text.nullish(),
	salesPriceBefore: count.nullish(),
	salesPriceAfter: count.nullish(),
	costPriceBefore: count.nullish(),
	costPriceAfter: count.nullish(),
	objectVersion: text.nullish(),
});
const projectReply = z.looseObject({
	number: count.nullish(),
	name: text.nullish(),
	projectGroupNumber: count.nullish(),
	customerNumber: count.nullish(),
	isClosed: flag.nullish(),
	mileage: count.nullish(),
	isBarred: flag.nullish(),
	isMainProject: flag.nullish(),
	isMileageInvoiced: flag.nullish(),
	lastUpdated: text.nullish(),
	responsibleEmployeeNumber: count.nullish(),
	mainProjectNumber: count.nullish(),
	otherResponsibleEmployeeNumber: count.nullish(),
	status: count.nullish(),
	description: text.nullish(),
	deliveryDate: text.nullish(),
	departmentNumber: count.nullish(),
	closedDate: text.nullish(),
	fixedPrice: count.nullish(),
	costPrice: count.nullish(),
	salesPrice: count.nullish(),
	invoicedTotal: count.nullish(),
	contactPersonId: count.nullish(),
	deliveryLocationNumber: count.nullish(),
	otherReference: text.nullish(),
	objectVersion: text.nullish(),
});
const projectStatuseReply = z.looseObject({
	number: count.nullish(),
	name: text.nullish(),
	type: count.nullish(),
	priority: count.nullish(),
	objectVersion: text.nullish(),
});
const timeEntryReply = z.looseObject({
	number: count.nullish(),
	projectNumber: count.nullish(),
	activityNumber: count.nullish(),
	employeeNumber: count.nullish(),
	date: text.nullish(),
	text: text.nullish(),
	numberOfHours: count.nullish(),
	isApproved: flag.nullish(),
	isReconciled: flag.nullish(),
	lastUpdated: text.nullish(),
	objectVersion: text.nullish(),
});
const bookedInvoiceLineReply = z.looseObject({
	documentId: count.nullish(),
	number: count.nullish(),
	userInterfaceNumber: count.nullish(),
	productNumber: text.nullish(),
	description: text.nullish(),
	quantity: count.nullish(),
	unitNumber: count.nullish(),
	unitNetPrice: count.nullish(),
	unitCostPrice: count.nullish(),
	discountPercentage: count.nullish(),
	recommendedPrice: count.nullish(),
	departmentNumber: count.nullish(),
	quantity2: count.nullish(),
	unit2Number: count.nullish(),
	bookedAccount: count.nullish(),
	projectCloseAccount: count.nullish(),
	accrue: flag.nullish(),
	accrueStartDate: text.nullish(),
	accrueEndDate: text.nullish(),
	vatRate: count.nullish(),
	vatAmount: count.nullish(),
	totalNetAmount: count.nullish(),
});
const draftInvoiceLineReply = z.looseObject({
	documentId: count.nullish(),
	draftInvoiceNumber: count.nullish(),
	number: count.nullish(),
	userInterfaceNumber: count.nullish(),
	productNumber: text.nullish(),
	description: text.nullish(),
	quantity: count.nullish(),
	unitNumber: count.nullish(),
	unitNetPrice: count.nullish(),
	unitCostPrice: count.nullish(),
	discountPercentage: count.nullish(),
	recommendedPrice: count.nullish(),
	departmentNumber: count.nullish(),
	quantity2: count.nullish(),
	unit2Number: count.nullish(),
	accrue: flag.nullish(),
	accrueStartDate: text.nullish(),
	accrueEndDate: text.nullish(),
	marginInBaseCurrency: count.nullish(),
	marginPercentage: count.nullish(),
	totalNetAmount: count.nullish(),
	objectVersion: text.nullish(),
});
const draftInvoiceReply = z.looseObject({
	number: count.nullish(),
	draftInvoiceNumber: count.nullish(),
	customerNumber: count.nullish(),
	customerName: text.nullish(),
	date: text.nullish(),
	currencyCode: text.nullish(),
	lastUpdated: text.nullish(),
	layoutNumber: count.nullish(),
	termOfPaymentNumber: count.nullish(),
	dueDate: text.nullish(),
	vatZoneNumber: count.nullish(),
	isVatIncluded: flag.nullish(),
	amountInBaseCurrency: count.nullish(),
	amount: count.nullish(),
	vatAmount: count.nullish(),
	roundingAmount: count.nullish(),
	projectNumber: count.nullish(),
	customerAddress: text.nullish(),
	customerPostalCode: text.nullish(),
	customerCity: text.nullish(),
	customerCountry: text.nullish(),
	otherReference: text.nullish(),
	heading: text.nullish(),
	textLine1: text.nullish(),
	textLine2: text.nullish(),
	ourReferenceNumber: count.nullish(),
	deliveryLocationNumber: count.nullish(),
	deliveryAddress: text.nullish(),
	deliveryPostalCode: text.nullish(),
	deliveryCity: text.nullish(),
	deliveryCountry: text.nullish(),
	deliveryTerms: text.nullish(),
	deliveryDate: text.nullish(),
	attentionNumber: count.nullish(),
	yourReferenceNumber: count.nullish(),
	ourReference2Number: count.nullish(),
	debtorEan: text.nullish(),
	publicEntryNumber: text.nullish(),
	totalCostPriceInBaseCurrency: count.nullish(),
	exchangeRate: count.nullish(),
	cvr: text.nullish(),
	pNr: text.nullish(),
	nemHandelReceiverType: count.nullish(),
	debitorMobilePhone: text.nullish(),
	externalId: text.nullish(),
	objectVersion: text.nullish(),
});
const orderLineReply = z.looseObject({
	documentId: count.nullish(),
	orderNumber: count.nullish(),
	number: count.nullish(),
	userInterfaceNumber: count.nullish(),
	productNumber: text.nullish(),
	description: text.nullish(),
	quantity: count.nullish(),
	unitNumber: count.nullish(),
	unitNetPrice: count.nullish(),
	unitCostPrice: count.nullish(),
	discountPercentage: count.nullish(),
	recommendedPrice: count.nullish(),
	departmentNumber: count.nullish(),
	quantity2: count.nullish(),
	unit2Number: count.nullish(),
	marginInBaseCurrency: count.nullish(),
	marginPercentage: count.nullish(),
	totalNetAmount: count.nullish(),
	objectVersion: text.nullish(),
});
const quoteLineReply = z.looseObject({
	documentId: count.nullish(),
	quoteNumber: count.nullish(),
	number: count.nullish(),
	userInterfaceNumber: count.nullish(),
	productNumber: text.nullish(),
	description: text.nullish(),
	quantity: count.nullish(),
	unitNumber: count.nullish(),
	unitNetPrice: count.nullish(),
	unitCostPrice: count.nullish(),
	discountPercentage: count.nullish(),
	recommendedPrice: count.nullish(),
	departmentNumber: count.nullish(),
	quantity2: count.nullish(),
	unit2Number: count.nullish(),
	marginInBaseCurrency: count.nullish(),
	marginPercentage: count.nullish(),
	totalNetAmount: count.nullish(),
	objectVersion: text.nullish(),
});
const subscriberReply = z.looseObject({
	number: count.nullish(),
	subscriptionNumber: count.nullish(),
	customerNumber: count.nullish(),
	yourRef: count.nullish(),
	otherRef: text.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	specialPrice: count.nullish(),
	discountPercentage: count.nullish(),
	discountExpiryDate: text.nullish(),
	quantityFactor: count.nullish(),
	priceFactor: count.nullish(),
	registrationDate: text.nullish(),
	expiryDate: text.nullish(),
	projectNumber: count.nullish(),
	departmentNumber: count.nullish(),
	bookedInvoiceId: count.nullish(),
	draftDocumentId: count.nullish(),
	extraTextForInvoice: text.nullish(),
	comments: text.nullish(),
	lastUpdated: text.nullish(),
	objectVersion: text.nullish(),
});
const subscriptionLineReply = z.looseObject({
	number: count.nullish(),
	subscriptionNumber: count.nullish(),
	productNumber: text.nullish(),
	description: text.nullish(),
	quantity: count.nullish(),
	specialPrice: count.nullish(),
	departmentNumber: count.nullish(),
	objectVersion: text.nullish(),
});
const subscriptionReply = z.looseObject({
	number: count.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	interval: count.nullish(),
	isCalendarBased: flag.nullish(),
	collection: count.nullish(),
	includeName: flag.nullish(),
	includePeriod: flag.nullish(),
	allowMoreThanOnePerCustomer: flag.nullish(),
	accrue: flag.nullish(),
	isBarred: flag.nullish(),
	lastUpdated: text.nullish(),
	objectVersion: text.nullish(),
});
const supplierContactReply = z.looseObject({
	number: count.nullish(),
	supplierNumber: count.nullish(),
	userInterfaceNumber: count.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	notes: text.nullish(),
	lastUpdated: text.nullish(),
	objectVersion: text.nullish(),
	isDeleted: flag.nullish(),
	active: flag.nullish(),
});
const supplierGroupReply = z.looseObject({
	number: count.nullish(),
	name: text.nullish(),
	accountNumber: count.nullish(),
	objectVersion: text.nullish(),
});
const webhookReply = z.looseObject({
	eventType: text.nullish(),
	name: text.nullish(),
	url: text.nullish(),
	contentType: text.nullish(),
	postData: text.nullish(),
	customHeaders: z
		.array(z.looseObject({ key: text.nullish(), value: text.nullish() }))
		.nullish(),
	isDisabled: flag.nullish(),
	lastDisabledDate: text.nullish(),
	lastUpdated: text.nullish(),
	objectVersion: text.nullish(),
});
const paymentDetailsReply = z.looseObject({
	paymentType: z
		.looseObject({ paymentTypeNumber: count.nullish(), self: text.nullish() })
		.nullish(),
});
const accountingYearReply = z.looseObject({
	totalInBaseCurrency: count.nullish(),
	account: z
		.looseObject({ accountNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	fromDate: text.nullish(),
	toDate: text.nullish(),
	self: text.nullish(),
});
const accountingPeriod2Reply = z.looseObject({
	account: z
		.looseObject({ accountNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	amount: count.nullish(),
	supplierInvoiceNumber: text.nullish(),
	amountInBaseCurrency: count.nullish(),
	currency: text.nullish(),
	date: text.nullish(),
	dueDate: text.nullish(),
	departmentalDistribution: z
		.looseObject({
			departmentalDistributionNumber: count.nullish(),
			self: text.nullish(),
		})
		.nullish(),
	project: z
		.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	costType: z
		.looseObject({ costTypeNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	entryNumber: count.nullish(),
	text: text.nullish(),
	entryType: text.nullish(),
	vatAccount: z
		.looseObject({ vatCode: text.nullish(), self: text.nullish() })
		.nullish(),
	customer: z
		.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	supplier: z
		.looseObject({ supplierNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	unit1: z
		.looseObject({ unitNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	unit2: z
		.looseObject({ unitNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	quantity1: count.nullish(),
	quantity2: count.nullish(),
	voucherNumber: count.nullish(),
	bookedInvoice: z
		.looseObject({ bookedInvoiceNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	invoiceNumber: text.nullish(),
	remainder: count.nullish(),
	remainderInBaseCurrency: count.nullish(),
	paymentDetails: paymentDetailsReply.nullish(),
	self: text.nullish(),
});
const appRoleReply = z.looseObject({
	roleNumber: count.nullish(),
	name: text.nullish(),
	requiredModules: z
		.array(
			z.looseObject({ moduleNumber: count.nullish(), self: text.nullish() }),
		)
		.nullish(),
});
const currencyReply = z.looseObject({
	name: text.nullish(),
	code: text.nullish(),
	isoNumber: text.nullish(),
	self: text.nullish(),
});
const account2Reply = z.looseObject({
	accountNumber: count.nullish(),
	accountType: text.nullish(),
	balance: count.nullish(),
	blockDirectEntries: flag.nullish(),
	debitCredit: text.nullish(),
	name: text.nullish(),
	accountingYears: text.nullish(),
	self: text.nullish(),
});
const layoutReply = z.looseObject({
	layoutNumber: count.nullish(),
	name: text.nullish(),
	deleted: flag.nullish(),
	self: text.nullish(),
});
const customerGroupReply = z.looseObject({
	customerGroupNumber: count.nullish(),
	name: text.nullish(),
	account: account2Reply.nullish(),
	customers: text.nullish(),
	layout: layoutReply.nullish(),
	self: text.nullish(),
});
const deliveryReply = z.looseObject({
	address: text.nullish(),
	zip: text.nullish(),
	city: text.nullish(),
	country: text.nullish(),
	deliveryTerms: text.nullish(),
	deliveryDate: text.nullish(),
});
const paymentTermsReply = z.looseObject({
	paymentTermsNumber: count.nullish(),
	daysOfCredit: count.nullish(),
	name: text.nullish(),
	paymentTermsType: text.nullish(),
	self: text.nullish(),
});
const recipientReply = z.looseObject({
	name: text.nullish(),
	address: text.nullish(),
	zip: text.nullish(),
	city: text.nullish(),
	country: text.nullish(),
	ean: text.nullish(),
	publicEntryNumber: text.nullish(),
	attention: z
		.looseObject({
			customerContactNumber: count.nullish(),
			self: text.nullish(),
		})
		.nullish(),
	vatZone: z
		.looseObject({ vatZoneNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	cvr: text.nullish(),
});
const customerContact2Reply = z.looseObject({
	customerContactNumber: count.nullish(),
	customer: z
		.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	self: text.nullish(),
});
const referencesReply = z.looseObject({
	customerContact: customerContact2Reply.nullish(),
	salesPerson: z
		.looseObject({ employeeNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	vendorReference: z
		.looseObject({ employeeNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	other: text.nullish(),
});
const distribution2Reply = z.looseObject({
	percentage: count.nullish(),
	department: z
		.looseObject({ departmentNumber: count.nullish(), self: text.nullish() })
		.nullish(),
});
const departmentalDistributionReply = z.looseObject({
	departmentalDistributionNumber: count.nullish(),
	name: text.nullish(),
	distributionType: text.nullish(),
	barred: flag.nullish(),
	distributions: z.array(distribution2Reply).nullish(),
	self: text.nullish(),
});
const references2Reply = z.looseObject({
	customerContact: z
		.looseObject({
			customerContactNumber: count.nullish(),
			self: text.nullish(),
		})
		.nullish(),
	salesPerson: z
		.looseObject({ employeeNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	vendorReference: z
		.looseObject({ employeeNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	other: text.nullish(),
});
const draftInvoiceLine3Reply = z.looseObject({
	lineNumber: count.nullish(),
	sortKey: count.nullish(),
	description: text.nullish(),
	deliveryDate: text.nullish(),
	quantity: count.nullish(),
	unitNetPrice: count.nullish(),
	discountPercentage: count.nullish(),
	unitCostPrice: count.nullish(),
	vatRate: count.nullish(),
	vatAmount: count.nullish(),
	totalNetAmount: count.nullish(),
	unit: z
		.looseObject({
			unitNumber: count.nullish(),
			name: text.nullish(),
			self: text.nullish(),
		})
		.nullish(),
	product: z
		.looseObject({ productNumber: text.nullish(), self: text.nullish() })
		.nullish(),
	departmentalDistribution: z
		.looseObject({
			departmentalDistributionNumber: count.nullish(),
			self: text.nullish(),
		})
		.nullish(),
});
const draftInvoice2Reply = z.looseObject({
	bookedInvoiceNumber: count.nullish(),
	date: text.nullish(),
	currency: text.nullish(),
	exchangeRate: count.nullish(),
	netAmount: count.nullish(),
	netAmountInBaseCurrency: count.nullish(),
	grossAmount: count.nullish(),
	grossAmountInBaseCurrency: count.nullish(),
	vatAmount: count.nullish(),
	roundingAmount: count.nullish(),
	remainder: count.nullish(),
	remainderInBaseCurrency: count.nullish(),
	dueDate: text.nullish(),
	paymentTerms: paymentTermsReply.nullish(),
	customer: z
		.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	recipient: recipientReply.nullish(),
	deliveryLocation: z
		.looseObject({
			deliveryLocationNumber: count.nullish(),
			self: text.nullish(),
		})
		.nullish(),
	delivery: deliveryReply.nullish(),
	notes: z
		.looseObject({
			heading: text.nullish(),
			textLine1: text.nullish(),
			textLine2: text.nullish(),
		})
		.nullish(),
	references: references2Reply.nullish(),
	pdf: z.looseObject({ download: text.nullish() }).nullish(),
	layout: z
		.looseObject({ layoutNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	project: z
		.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	lines: z.array(draftInvoiceLine3Reply).nullish(),
	sent: text.nullish(),
	self: text.nullish(),
});
const draftsReply = z.looseObject({
	netAmountInBaseCurrency: count.nullish(),
	invoiceCount: count.nullish(),
	description: text.nullish(),
	self: text.nullish(),
});
const invoiceTotalReply = z.looseObject({
	netAmountInBaseCurrency: count.nullish(),
	invoiceCount: count.nullish(),
	customers: text.nullish(),
	periods: text.nullish(),
	accountingYear: z
		.looseObject({ year: text.nullish(), self: text.nullish() })
		.nullish(),
	self: text.nullish(),
});
const invoiceTotal2Reply = z.looseObject({
	netAmountInBaseCurrency: count.nullish(),
	invoiceCount: count.nullish(),
	customers: text.nullish(),
	acccountingYears: text.nullish(),
	period: z
		.looseObject({ periodNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	self: text.nullish(),
});
const invoiceTotal3Reply = z.looseObject({
	netAmountInBaseCurrency: count.nullish(),
	invoiceCount: count.nullish(),
	maxDate: text.nullish(),
	minDate: text.nullish(),
	grossRemainderInBaseCurrency: count.nullish(),
	customers: text.nullish(),
	accountingYears: text.nullish(),
	periods: text.nullish(),
	employees: text.nullish(),
	self: text.nullish(),
});
const paymentTerms2Reply = z.looseObject({
	paymentTermsNumber: count.nullish(),
	daysOfCredit: count.nullish(),
	name: text.nullish(),
	paymentTermsType: text.nullish(),
	self: text.nullish(),
});
const bookedInvoiceReply = z.looseObject({
	bookedInvoiceNumber: count.nullish(),
	date: text.nullish(),
	currency: text.nullish(),
	netAmount: count.nullish(),
	netAmountInBaseCurrency: count.nullish(),
	grossAmount: count.nullish(),
	vatAmount: count.nullish(),
	roundingAmount: count.nullish(),
	remainder: count.nullish(),
	remainderInBaseCurrency: count.nullish(),
	dueDate: text.nullish(),
	paymentTerms: paymentTerms2Reply.nullish(),
	customer: z
		.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	recipient: recipientReply.nullish(),
	deliveryLocation: z
		.looseObject({
			deliveryLocationNumber: count.nullish(),
			self: text.nullish(),
		})
		.nullish(),
	delivery: deliveryReply.nullish(),
	notes: z
		.looseObject({
			heading: text.nullish(),
			textLine1: text.nullish(),
			textLine2: text.nullish(),
		})
		.nullish(),
	references: referencesReply.nullish(),
	pdf: z.looseObject({ download: text.nullish() }).nullish(),
	layout: z
		.looseObject({ layoutNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	project: z
		.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	sent: text.nullish(),
	self: text.nullish(),
});
const bookedInvoice3Reply = z.looseObject({
	id: count.nullish(),
	invoice: z
		.looseObject({ bookedInvoiceNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	status: text.nullish(),
	sendBy: text.nullish(),
	creationDate: text.nullish(),
	createdBy: text.nullish(),
	recipient: z
		.looseObject({
			name: text.nullish(),
			mobilePhone: text.nullish(),
			ean: text.nullish(),
		})
		.nullish(),
	self: text.nullish(),
});
const departmentalDistribution3Reply = z.looseObject({
	departmentalDistributionNumber: count.nullish(),
	distributionType: text.nullish(),
	self: text.nullish(),
});
const financeVoucherReply = z.looseObject({
	text: text.nullish(),
	journal: z
		.looseObject({ journalNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	amount: count.nullish(),
	contraAccount: z
		.looseObject({ accountNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	contraVatAccount: z
		.looseObject({ vatCode: text.nullish(), self: text.nullish() })
		.nullish(),
	costType: z
		.looseObject({ costTypeNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	currency: z
		.looseObject({ code: text.nullish(), self: text.nullish() })
		.nullish(),
	date: text.nullish(),
	departmentalDistribution: departmentalDistribution3Reply.nullish(),
	employee: z
		.looseObject({ employeeNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	exchangeRate: count.nullish(),
	entryType: text.nullish(),
	voucher: z
		.looseObject({ voucherNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	contraVatAmount: count.nullish(),
	contraVatAmountInBaseCurrency: count.nullish(),
	amountBaseCurrency: count.nullish(),
	remainder: count.nullish(),
	remainderInDefaultCurrency: count.nullish(),
	account: z
		.looseObject({ accountNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	project: z
		.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	vatAccount: z
		.looseObject({ vatCode: text.nullish(), self: text.nullish() })
		.nullish(),
	vatAmount: count.nullish(),
	vatAmountBaseCurrency: count.nullish(),
	quantity1: count.nullish(),
	quantity2: count.nullish(),
	unit1: z
		.looseObject({ unitNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	unit2: z
		.looseObject({ unitNumber: count.nullish(), self: text.nullish() })
		.nullish(),
});
const customerPaymentReply = z.looseObject({
	text: text.nullish(),
	journal: z
		.looseObject({ journalNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	amount: count.nullish(),
	contraAccount: z
		.looseObject({ accountNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	contraVatAccount: z
		.looseObject({ vatCode: text.nullish(), self: text.nullish() })
		.nullish(),
	currency: z
		.looseObject({ code: text.nullish(), self: text.nullish() })
		.nullish(),
	date: text.nullish(),
	departmentalDistribution: departmentalDistribution3Reply.nullish(),
	employee: z
		.looseObject({ employeeNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	exchangeRate: count.nullish(),
	entryType: text.nullish(),
	voucher: z
		.looseObject({ voucherNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	contraVatAmount: count.nullish(),
	contraVatAmountInBaseCurrency: count.nullish(),
	amountBaseCurrency: count.nullish(),
	remainder: count.nullish(),
	remainderInDefaultCurrency: count.nullish(),
	customer: z
		.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	customerInvoice: count.nullish(),
});
const supplierInvoiceReply = z.looseObject({
	text: text.nullish(),
	journal: z
		.looseObject({ journalNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	amount: count.nullish(),
	contraAccount: z
		.looseObject({ accountNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	contraVatAccount: z
		.looseObject({ vatCode: text.nullish(), self: text.nullish() })
		.nullish(),
	costType: z
		.looseObject({ costTypeNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	currency: z
		.looseObject({ code: text.nullish(), self: text.nullish() })
		.nullish(),
	date: text.nullish(),
	departmentalDistribution: departmentalDistribution3Reply.nullish(),
	employee: z
		.looseObject({ employeeNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	exchangeRate: count.nullish(),
	entryType: text.nullish(),
	voucher: z
		.looseObject({ voucherNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	contraVatAmount: count.nullish(),
	contraVatAmountInBaseCurrency: count.nullish(),
	amountBaseCurrency: count.nullish(),
	remainder: count.nullish(),
	remainderInDefaultCurrency: count.nullish(),
	supplier: z
		.looseObject({ supplierNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	supplierInvoiceNumber: text.nullish(),
	paymentDetails: paymentDetailsReply.nullish(),
	dueDate: text.nullish(),
	project: z
		.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	quantity1: count.nullish(),
	quantity2: count.nullish(),
	unit1: z
		.looseObject({ unitNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	unit2: z
		.looseObject({ unitNumber: count.nullish(), self: text.nullish() })
		.nullish(),
});
const supplierPaymentReply = z.looseObject({
	text: text.nullish(),
	journal: z
		.looseObject({ journalNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	amount: count.nullish(),
	contraAccount: z
		.looseObject({ accountNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	contraVatAccount: z
		.looseObject({ vatCode: text.nullish(), self: text.nullish() })
		.nullish(),
	currency: z
		.looseObject({ code: text.nullish(), self: text.nullish() })
		.nullish(),
	date: text.nullish(),
	departmentalDistribution: departmentalDistribution3Reply.nullish(),
	employee: z
		.looseObject({ employeeNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	exchangeRate: count.nullish(),
	entryType: text.nullish(),
	voucher: z
		.looseObject({ voucherNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	contraVatAmount: count.nullish(),
	contraVatAmountInBaseCurrency: count.nullish(),
	amountBaseCurrency: count.nullish(),
	remainder: count.nullish(),
	remainderInDefaultCurrency: count.nullish(),
	supplier: z
		.looseObject({ supplierNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	supplierInvoiceNumber: text.nullish(),
});
const manualCustomerInvoiceReply = z.looseObject({
	text: text.nullish(),
	journal: z
		.looseObject({ journalNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	amount: count.nullish(),
	contraAccount: z
		.looseObject({ accountNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	contraVatAccount: z
		.looseObject({ vatCode: text.nullish(), self: text.nullish() })
		.nullish(),
	currency: z
		.looseObject({ code: text.nullish(), self: text.nullish() })
		.nullish(),
	date: text.nullish(),
	departmentalDistribution: departmentalDistribution3Reply.nullish(),
	employee: z
		.looseObject({ employeeNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	exchangeRate: count.nullish(),
	entryType: text.nullish(),
	voucher: z
		.looseObject({ voucherNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	contraVatAmount: count.nullish(),
	contraVatAmountInBaseCurrency: count.nullish(),
	amountBaseCurrency: count.nullish(),
	remainder: count.nullish(),
	remainderInDefaultCurrency: count.nullish(),
	customer: z
		.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	customerInvoice: count.nullish(),
	dueDate: text.nullish(),
});
const entriesReply = z.looseObject({
	financeVouchers: z.array(financeVoucherReply).nullish(),
	customerPayments: z.array(customerPaymentReply).nullish(),
	supplierInvoices: z.array(supplierInvoiceReply).nullish(),
	supplierPayments: z.array(supplierPaymentReply).nullish(),
	manualCustomerInvoices: z.array(manualCustomerInvoiceReply).nullish(),
});
const voucherReply = z.looseObject({
	accountingYear: z
		.looseObject({ year: text.nullish(), self: text.nullish() })
		.nullish(),
	journal: z
		.looseObject({ journalNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	entries: entriesReply.nullish(),
	attachment: text.nullish(),
	voucherNumber: count.nullish(),
	self: text.nullish(),
});
const paymentTerms3Reply = z.looseObject({
	paymentTermsNumber: count.nullish(),
	daysOfCredit: count.nullish(),
	name: text.nullish(),
	paymentTermsType: text.nullish(),
	self: text.nullish(),
});
const draftOrderReply = z.looseObject({
	orderNumber: count.nullish(),
	date: text.nullish(),
	currency: text.nullish(),
	exchangeRate: count.nullish(),
	netAmount: count.nullish(),
	netAmountInBaseCurrency: count.nullish(),
	grossAmount: count.nullish(),
	grossAmountInBaseCurrency: count.nullish(),
	marginInBaseCurrency: count.nullish(),
	marginPercentage: count.nullish(),
	vatAmount: count.nullish(),
	roundingAmount: count.nullish(),
	costPriceInBaseCurrency: count.nullish(),
	dueDate: text.nullish(),
	paymentTerms: paymentTerms3Reply.nullish(),
	customer: z
		.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	recipient: recipientReply.nullish(),
	deliveryLocation: z
		.looseObject({
			deliveryLocationNumber: count.nullish(),
			self: text.nullish(),
		})
		.nullish(),
	delivery: deliveryReply.nullish(),
	notes: z
		.looseObject({
			heading: text.nullish(),
			textLine1: text.nullish(),
			textLine2: text.nullish(),
		})
		.nullish(),
	references: referencesReply.nullish(),
	project: z
		.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	lastUpdated: text.nullish(),
	pdf: z.looseObject({ download: text.nullish() }).nullish(),
	soap: z
		.looseObject({
			orderHandle: z.looseObject({ id: count.nullish() }).nullish(),
		})
		.nullish(),
	templates: z
		.looseObject({ upgradeInstructions: text.nullish(), self: text.nullish() })
		.nullish(),
	self: text.nullish(),
});
const recipient2Reply = z.looseObject({
	name: text.nullish(),
	address: text.nullish(),
	zip: text.nullish(),
	city: text.nullish(),
	country: text.nullish(),
	ean: text.nullish(),
	publicEntryNumber: text.nullish(),
	attention: z
		.looseObject({
			customerContactNumber: count.nullish(),
			self: text.nullish(),
		})
		.nullish(),
	vatZone: z
		.looseObject({ vatZoneNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	cvr: text.nullish(),
	nemHandelType: text.nullish(),
});
const departmentalDistribution5Reply = z.looseObject({
	departmentalDistributionNumber: count.nullish(),
	distributionType: text.nullish(),
	self: text.nullish(),
});
const draftOrderLineReply = z.looseObject({
	lineNumber: count.nullish(),
	sortKey: count.nullish(),
	description: text.nullish(),
	accrual: z
		.looseObject({ startDate: text.nullish(), endDate: text.nullish() })
		.nullish(),
	unit: z
		.looseObject({
			unitNumber: count.nullish(),
			name: text.nullish(),
			self: text.nullish(),
		})
		.nullish(),
	product: z
		.looseObject({ productNumber: text.nullish(), self: text.nullish() })
		.nullish(),
	quantity: count.nullish(),
	unitNetPrice: count.nullish(),
	discountPercentage: count.nullish(),
	unitCostPrice: count.nullish(),
	totalNetAmount: count.nullish(),
	marginInBaseCurrency: count.nullish(),
	marginPercentage: count.nullish(),
	departmentalDistribution: departmentalDistribution5Reply.nullish(),
});
const draftOrder3Reply = z.looseObject({
	orderNumber: count.nullish(),
	date: text.nullish(),
	currency: text.nullish(),
	exchangeRate: count.nullish(),
	netAmount: count.nullish(),
	netAmountInBaseCurrency: count.nullish(),
	grossAmount: count.nullish(),
	grossAmountInBaseCurrency: count.nullish(),
	marginInBaseCurrency: count.nullish(),
	marginPercentage: count.nullish(),
	vatAmount: count.nullish(),
	roundingAmount: count.nullish(),
	costPriceInBaseCurrency: count.nullish(),
	dueDate: text.nullish(),
	attachment: text.nullish(),
	layout: z
		.looseObject({ layoutNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	paymentTerms: paymentTermsReply.nullish(),
	customer: z
		.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	recipient: recipient2Reply.nullish(),
	deliveryLocation: z
		.looseObject({
			deliveryLocationNumber: count.nullish(),
			self: text.nullish(),
		})
		.nullish(),
	delivery: deliveryReply.nullish(),
	notes: z
		.looseObject({
			heading: text.nullish(),
			textLine1: text.nullish(),
			textLine2: text.nullish(),
		})
		.nullish(),
	references: referencesReply.nullish(),
	project: z
		.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	lastUpdated: text.nullish(),
	pdf: z.looseObject({ download: text.nullish() }).nullish(),
	soap: z
		.looseObject({
			orderHandle: z.looseObject({ id: count.nullish() }).nullish(),
		})
		.nullish(),
	templates: z
		.looseObject({ upgradeInstructions: text.nullish(), self: text.nullish() })
		.nullish(),
	lines: z.array(draftOrderLineReply).nullish(),
	self: text.nullish(),
});
const sentOrderLineReply = z.looseObject({
	lineNumber: count.nullish(),
	sortKey: count.nullish(),
	description: text.nullish(),
	accrual: z
		.looseObject({ startDate: text.nullish(), endDate: text.nullish() })
		.nullish(),
	unit: z
		.looseObject({
			unitNumber: count.nullish(),
			name: text.nullish(),
			self: text.nullish(),
		})
		.nullish(),
	product: z
		.looseObject({ productNumber: text.nullish(), self: text.nullish() })
		.nullish(),
	quantity: count.nullish(),
	unitNetPrice: count.nullish(),
	discountPercentage: count.nullish(),
	unitCostPrice: count.nullish(),
	marginInBaseCurrency: count.nullish(),
	marginPercentage: count.nullish(),
	departmentalDistribution: departmentalDistribution5Reply.nullish(),
});
const sentOrderReply = z.looseObject({
	orderNumber: count.nullish(),
	date: text.nullish(),
	currency: text.nullish(),
	exchangeRate: count.nullish(),
	netAmount: count.nullish(),
	netAmountInBaseCurrency: count.nullish(),
	grossAmount: count.nullish(),
	grossAmountInBaseCurrency: count.nullish(),
	marginInBaseCurrency: count.nullish(),
	marginPercentage: count.nullish(),
	vatAmount: count.nullish(),
	roundingAmount: count.nullish(),
	costPriceInBaseCurrency: count.nullish(),
	dueDate: text.nullish(),
	paymentTerms: paymentTermsReply.nullish(),
	customer: z
		.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	recipient: recipientReply.nullish(),
	deliveryLocation: z
		.looseObject({
			deliveryLocationNumber: count.nullish(),
			self: text.nullish(),
		})
		.nullish(),
	delivery: deliveryReply.nullish(),
	notes: z
		.looseObject({
			heading: text.nullish(),
			textLine1: text.nullish(),
			textLine2: text.nullish(),
		})
		.nullish(),
	references: referencesReply.nullish(),
	project: z
		.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	lastUpdated: text.nullish(),
	pdf: z.looseObject({ download: text.nullish() }).nullish(),
	soap: z
		.looseObject({
			orderHandle: z.looseObject({ id: count.nullish() }).nullish(),
		})
		.nullish(),
	templates: z
		.looseObject({ upgradeInstructions: text.nullish(), self: text.nullish() })
		.nullish(),
	lines: z.array(sentOrderLineReply).nullish(),
	self: text.nullish(),
});
const paymentTerms5Reply = z.looseObject({
	paymentTermsNumber: count.nullish(),
	daysOfCredit: count.nullish(),
	name: text.nullish(),
	paymentTermsType: text.nullish(),
	self: text.nullish(),
});
const draftQuoteReply = z.looseObject({
	quoteNumber: count.nullish(),
	date: text.nullish(),
	currency: text.nullish(),
	exchangeRate: count.nullish(),
	netAmount: count.nullish(),
	netAmountInBaseCurrency: count.nullish(),
	grossAmount: count.nullish(),
	grossAmountInBaseCurrency: count.nullish(),
	marginInBaseCurrency: count.nullish(),
	marginPercentage: count.nullish(),
	vatAmount: count.nullish(),
	roundingAmount: count.nullish(),
	costPriceInBaseCurrency: count.nullish(),
	dueDate: text.nullish(),
	paymentTerms: paymentTerms5Reply.nullish(),
	customer: z
		.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	recipient: recipientReply.nullish(),
	deliveryLocation: z
		.looseObject({
			deliveryLocationNumber: count.nullish(),
			self: text.nullish(),
		})
		.nullish(),
	delivery: deliveryReply.nullish(),
	notes: z
		.looseObject({
			heading: text.nullish(),
			textLine1: text.nullish(),
			textLine2: text.nullish(),
		})
		.nullish(),
	references: referencesReply.nullish(),
	project: z
		.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	lastUpdated: text.nullish(),
	pdf: z.looseObject({ download: text.nullish() }).nullish(),
	soap: z
		.looseObject({
			quoteHandle: z.looseObject({ id: count.nullish() }).nullish(),
		})
		.nullish(),
	templates: z
		.looseObject({ upgradeInstructions: text.nullish(), self: text.nullish() })
		.nullish(),
	self: text.nullish(),
});
const draftQuote3Reply = z.looseObject({
	quoteNumber: count.nullish(),
	date: text.nullish(),
	currency: text.nullish(),
	exchangeRate: count.nullish(),
	netAmount: count.nullish(),
	netAmountInBaseCurrency: count.nullish(),
	grossAmount: count.nullish(),
	grossAmountInBaseCurrency: count.nullish(),
	marginInBaseCurrency: count.nullish(),
	marginPercentage: count.nullish(),
	vatAmount: count.nullish(),
	roundingAmount: count.nullish(),
	costPriceInBaseCurrency: count.nullish(),
	dueDate: text.nullish(),
	attachment: text.nullish(),
	layout: z
		.looseObject({ layoutNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	paymentTerms: paymentTermsReply.nullish(),
	customer: z
		.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	recipient: recipient2Reply.nullish(),
	deliveryLocation: z
		.looseObject({
			deliveryLocationNumber: count.nullish(),
			self: text.nullish(),
		})
		.nullish(),
	delivery: deliveryReply.nullish(),
	notes: z
		.looseObject({
			heading: text.nullish(),
			textLine1: text.nullish(),
			textLine2: text.nullish(),
		})
		.nullish(),
	references: referencesReply.nullish(),
	project: z
		.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	lastUpdated: text.nullish(),
	pdf: z.looseObject({ download: text.nullish() }).nullish(),
	soap: z
		.looseObject({
			quoteHandle: z.looseObject({ id: count.nullish() }).nullish(),
		})
		.nullish(),
	templates: z
		.looseObject({ upgradeInstructions: text.nullish(), self: text.nullish() })
		.nullish(),
	lines: z.array(draftOrderLineReply).nullish(),
	self: text.nullish(),
});
const sentQuoteReply = z.looseObject({
	quoteNumber: count.nullish(),
	date: text.nullish(),
	currency: text.nullish(),
	exchangeRate: count.nullish(),
	netAmount: count.nullish(),
	netAmountInBaseCurrency: count.nullish(),
	grossAmount: count.nullish(),
	grossAmountInBaseCurrency: count.nullish(),
	marginInBaseCurrency: count.nullish(),
	marginPercentage: count.nullish(),
	vatAmount: count.nullish(),
	roundingAmount: count.nullish(),
	costPriceInBaseCurrency: count.nullish(),
	dueDate: text.nullish(),
	paymentTerms: paymentTermsReply.nullish(),
	customer: z
		.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	recipient: recipientReply.nullish(),
	deliveryLocation: z
		.looseObject({
			deliveryLocationNumber: count.nullish(),
			self: text.nullish(),
		})
		.nullish(),
	delivery: deliveryReply.nullish(),
	notes: z
		.looseObject({
			heading: text.nullish(),
			textLine1: text.nullish(),
			textLine2: text.nullish(),
		})
		.nullish(),
	references: referencesReply.nullish(),
	project: z
		.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	lastUpdated: text.nullish(),
	pdf: z.looseObject({ download: text.nullish() }).nullish(),
	soap: z
		.looseObject({
			quoteHandle: z.looseObject({ id: count.nullish() }).nullish(),
		})
		.nullish(),
	templates: z
		.looseObject({ upgradeInstructions: text.nullish(), self: text.nullish() })
		.nullish(),
	lines: z.array(sentOrderLineReply).nullish(),
	self: text.nullish(),
});
const paymentTermReply = z.looseObject({
	paymentTermsNumber: count.nullish(),
	daysOfCredit: count.nullish(),
	description: text.nullish(),
	name: text.nullish(),
	paymentTermsType: text.nullish(),
	contraAccountForPrepaidAmount: z
		.looseObject({ accountNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	contraAccountForRemainderAmount: z
		.looseObject({ accountNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	percentageForPrepaidAmount: count.nullish(),
	percentageForRemainderAmount: count.nullish(),
	creditCardCompany: z
		.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	self: text.nullish(),
});
const paymentTypeReply = z.looseObject({
	paymentTypeNumber: count.nullish(),
	name: text.nullish(),
	self: text.nullish(),
});
const remittanceAdviceReply = z.looseObject({
	creditorId: text.nullish(),
	paymentType: z
		.looseObject({ paymentTypeNumber: count.nullish(), self: text.nullish() })
		.nullish(),
});
const supplier2Reply = z.looseObject({
	address: text.nullish(),
	attention: z
		.looseObject({ number: count.nullish(), self: text.nullish() })
		.nullish(),
	bankAccount: text.nullish(),
	barred: flag.nullish(),
	city: text.nullish(),
	contacts: text.nullish(),
	corporateIdentificationNumber: text.nullish(),
	costAccount: z
		.looseObject({ accountNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	country: text.nullish(),
	currency: text.nullish(),
	defaultInvoiceText: text.nullish(),
	layout: z
		.looseObject({ layoutNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	email: text.nullish(),
	name: text.nullish(),
	paymentTerms: z
		.looseObject({ paymentTermsNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	phone: text.nullish(),
	remittanceAdvice: remittanceAdviceReply.nullish(),
	salesPerson: z
		.looseObject({ employeeNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	supplierContact: z
		.looseObject({ number: count.nullish(), self: text.nullish() })
		.nullish(),
	supplierGroup: z
		.looseObject({ supplierGroupNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	supplierNumber: count.nullish(),
	vatZone: z
		.looseObject({ vatZoneNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	zip: text.nullish(),
	self: text.nullish(),
});
const unit4Reply = z.looseObject({
	unitNumber: count.nullish(),
	name: text.nullish(),
	products: text.nullish(),
	self: text.nullish(),
});
const vatTypeReply = z.looseObject({
	vatTypeNumber: count.nullish(),
	name: text.nullish(),
	self: text.nullish(),
});
const vatAccountReply = z.looseObject({
	account: z
		.looseObject({ accountNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	contraAccount: z
		.looseObject({ accountNumber: count.nullish(), self: text.nullish() })
		.nullish(),
	vatType: vatTypeReply.nullish(),
	barred: flag.nullish(),
	name: text.nullish(),
	ratePercentage: count.nullish(),
	vatCode: text.nullish(),
	self: text.nullish(),
});
const vatZone3Reply = z.looseObject({
	vatZoneNumber: count.nullish(),
	name: text.nullish(),
	enabledForCustomer: flag.nullish(),
	enabledForSupplier: flag.nullish(),
	self: text.nullish(),
});

export const economicEndpointInputSchemas = {
	'accountingPeriods.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as periodNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: periodNumber, year, dateFrom, dateTo',
			),
	}),
	'accountingPeriods.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as periodNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: periodNumber, year, dateFrom, dateTo',
			),
	}),
	'accountingPeriods.get': z.strictObject({
		number: segment.describe('Number of the accounting period, from the list'),
	}),
	'accountingYears.get': z.strictObject({
		year: YEAR.describe('The accounting year, such as 2026 or 2025/2026'),
	}),
	'accountingYears.delete': z.strictObject({
		year: YEAR.describe('The accounting year, such as 2026 or 2025/2026'),
	}),
	'accountingYears.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as year$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: year, dateFrom, dateTo, isClosed',
			),
	}),
	'accountingYears.create': z.strictObject({
		dateFrom: z.iso
			.datetime({ offset: true, local: true })
			.describe('The first date in the accounting year'),
		dateTo: z.iso
			.datetime({ offset: true, local: true })
			.describe('The last in the accounting year'),
		isClosed: z
			.boolean()
			.describe('Whether the accounting year is closed or not'),
	}),
	'accounts.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, isBarred, isBlockedForDirectEntries, isCredit, currency, displayNumber, isUnitMandatory, vatCode, lastUpdated',
			),
	}),
	'accounts.create': z.strictObject({
		number: z.number().int().describe('The account number'),
		name: z
			.string()
			.max(125)
			.nullable()
			.optional()
			.describe('The account name'),
		isBarred: z
			.boolean()
			.describe('Whether the account has been barred or not'),
		type: z
			.number()
			.int()
			.min(1)
			.max(7)
			.describe(
				'The entry type. It has 7 types: 1: Profit and Loss 2: Status 3: TotalFrom 4: Heading 5: Heading Start 6: Sum Interval 7: Sum Alpha',
			),
		vatAccountNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Account number for VAT account'),
		contraAccountNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Account number for contra account'),
		totalFromAccountNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Account number for first account to sum from'),
		openingAccountNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Account number for opening account'),
		realisationAccountNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Account number for realisation account'),
		isBlockedForDirectEntries: z
			.boolean()
			.describe('Whether the account is blocked for direct entries'),
		isCredit: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Default debit/credit direction. null = no default, false = debit, true = credit',
			),
		currency: z
			.string()
			.max(3)
			.nullable()
			.optional()
			.describe('The currency associated with the account'),
		assetGroupNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The asset group number associated with the account'),
		displayNumber: z
			.string()
			.max(20)
			.nullable()
			.optional()
			.describe('The number to be used in UIs'),
		isDepartmentMandatory: z
			.boolean()
			.describe('Whether a department must be defined for account'),
		isUnitMandatory: z
			.boolean()
			.describe('Whether a unit must be defined for account'),
		keyFigureCodeNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The key figure code number associated with the account'),
		vatCode: z
			.string()
			.max(5)
			.nullable()
			.optional()
			.describe('The VAT code associated with the account'),
		note: z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe('Additional note for the account'),
	}),
	'accounts.update': z.strictObject({
		number: z.number().int().describe('The account number'),
		name: z
			.string()
			.max(125)
			.nullable()
			.optional()
			.describe('The account name'),
		isBarred: z
			.boolean()
			.describe('Whether the account has been barred or not'),
		type: z
			.number()
			.int()
			.min(1)
			.max(7)
			.describe(
				'The entry type. It has 7 types: 1: Profit and Loss 2: Status 3: TotalFrom 4: Heading 5: Heading Start 6: Sum Interval 7: Sum Alpha',
			),
		vatAccountNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Account number for VAT account'),
		contraAccountNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Account number for contra account'),
		totalFromAccountNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Account number for first account to sum from'),
		openingAccountNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Account number for opening account'),
		realisationAccountNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Account number for realisation account'),
		totalIntervals: z
			.string()
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		isBlockedForDirectEntries: z
			.boolean()
			.describe('Whether the account is blocked for direct entries'),
		isCredit: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Default debit/credit direction. null = no default, false = debit, true = credit',
			),
		currency: z
			.string()
			.max(3)
			.nullable()
			.optional()
			.describe('The currency associated with the account'),
		assetGroupNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The asset group number associated with the account'),
		displayNumber: z
			.string()
			.max(20)
			.nullable()
			.optional()
			.describe('The number to be used in UIs'),
		isDepartmentMandatory: z
			.boolean()
			.describe('Whether a department must be defined for account'),
		isUnitMandatory: z
			.boolean()
			.describe('Whether a unit must be defined for account'),
		keyFigureCodeNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The key figure code number associated with the account'),
		vatCode: z
			.string()
			.max(5)
			.nullable()
			.optional()
			.describe('The VAT code associated with the account'),
		lastUpdated: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		note: z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe('Additional note for the account'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'accounts.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, isBarred, isBlockedForDirectEntries, isCredit, currency, displayNumber, isUnitMandatory, vatCode, lastUpdated',
			),
	}),
	'accounts.get': z.strictObject({
		number: segment.describe('Number of the account, from the list'),
	}),
	'accounts.delete': z.strictObject({
		number: segment.describe('Number of the account, from the list'),
	}),
	'keyFigureCodes.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, sumFrom1, sumFrom2',
			),
	}),
	'keyFigureCodes.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, sumFrom1, sumFrom2',
			),
	}),
	'keyFigureCodes.get': z.strictObject({
		number: segment.describe('Number of the key figure code, from the list'),
	}),
	'totalIntervals.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as accountNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: accountNumber, fromAccountNumber, toAccountNumber',
			),
	}),
	'totalIntervals.create': z.strictObject({
		accountNumber: z.number().int().describe('The account number'),
		fromAccountNumber: z
			.number()
			.int()
			.describe('The first account number to be included in the interval'),
		toAccountNumber: z
			.number()
			.int()
			.describe('The last account number in to be included in the interval'),
	}),
	'totalIntervals.update': z.strictObject({
		accountNumber: z.number().int().describe('The account number'),
		fromAccountNumber: z
			.number()
			.int()
			.describe('The first account number to be included in the interval'),
		toAccountNumber: z
			.number()
			.int()
			.describe('The last account number in to be included in the interval'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'totalIntervals.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as accountNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: accountNumber, fromAccountNumber, toAccountNumber',
			),
	}),
	'totalIntervals.listOfAccount': z.strictObject({
		number: segment.describe('Number of the total account'),
	}),
	'totalIntervals.get': z.strictObject({
		accountNumber: segment.describe('Account number'),
		fromAccountNumber: segment.describe('From account number'),
	}),
	'totalIntervals.delete': z.strictObject({
		accountNumber: segment.describe('Account number'),
		fromAccountNumber: segment.describe('From account number'),
	}),
	'bookedEntries.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
	}),
	'bookedEntries.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
	}),
	'bookedEntries.match': z.strictObject({
		entryIds: z
			.array(z.number().int())
			.min(1)
			.describe('List of entry IDs to be matched.'),
	}),
	'bookedEntries.listMatchedPairs': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as fromEntry$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: fromEntry, fromEntryDate, toEntry, toEntryDate, effectiveMatchDate, creationDate, matchedAmount, matchedAmountInBaseCurrency',
			),
	}),
	'budgetFigures.get': z.strictObject({
		number: segment.describe('Number of the budget figure, from the list'),
	}),
	'budgetFigures.delete': z.strictObject({
		number: segment.describe('Number of the budget figure, from the list'),
	}),
	'budgetFigures.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, accountNumber, fromDate, toDate, amountDefaultCurrency',
			),
	}),
	'budgetFigures.create': z.strictObject({
		number: z
			.number()
			.int()
			.optional()
			.describe('The unique number for the budget figure'),
		accountNumber: z
			.number()
			.int()
			.describe('The account number for the budget figure'),
		fromDate: z.iso
			.datetime({ offset: true, local: true })
			.describe('The start date for the budget figure'),
		toDate: z.iso
			.datetime({ offset: true, local: true })
			.describe('The end date for the budget figure'),
		amountDefaultCurrency: z
			.number()
			.describe('The budget amount set in default currency of the agreement'),
		text: z
			.string()
			.nullable()
			.optional()
			.describe('The text for the budget figure'),
	}),
	'budgetFigures.update': z.strictObject({
		number: z
			.number()
			.int()
			.describe('The unique number for the budget figure'),
		accountNumber: z
			.number()
			.int()
			.describe('The account number for the budget figure'),
		fromDate: z.iso
			.datetime({ offset: true, local: true })
			.describe('The start date for the budget figure'),
		toDate: z.iso
			.datetime({ offset: true, local: true })
			.describe('The end date for the budget figure'),
		amountDefaultCurrency: z
			.number()
			.describe('The budget amount set in default currency of the agreement'),
		text: z
			.string()
			.nullable()
			.optional()
			.describe('The text for the budget figure'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'budgetFigures.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, accountNumber, fromDate, toDate, amountDefaultCurrency',
			),
	}),
	'customerContacts.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, customerNumber, userInterfaceNumber, name, email, eInvoiceId, lastUpdated, isDeleted, active',
			),
	}),
	'customerContacts.create': z.strictObject({
		customerNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe(
				'The unique number of the customer that the contact is linked to.',
			),
		name: z.string().max(255).describe('The name of the customer contact.'),
		email: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'The customer contact e-mail address. This is where copies of sales documents are sent.',
			),
		phone: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The customer contact phone number.'),
		notes: z
			.string()
			.max(2000)
			.nullable()
			.optional()
			.describe('Any extra information related to the customer contact.'),
		eInvoiceId: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe(
				'The contact Id as you want it to appear on electronic invoices.',
			),
		receiveQuotes: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if the contact person is to receive email notifications on quotes.',
			),
		receiveOrders: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if the contact person is to receive email notifications on orders.',
			),
		receiveInvoices: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if the contact person is to receive email notifications on invoices.',
			),
		receiveEInvoices: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if the contact person is to receive email notifications on e-invoices.',
			),
		receiveStatementOfAccounts: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if the contact person is to receive email notifications on statements of accounts.',
			),
		receiveReminders: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if the contact person is to receive email notifications on reminders.',
			),
	}),
	'customerContacts.update': z.strictObject({
		number: z
			.number()
			.int()
			.describe('The unique number of the customer contact.'),
		customerNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe(
				'The unique number of the customer that the contact is linked to.',
			),
		userInterfaceNumber: z
			.number()
			.int()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		name: z.string().max(255).describe('The name of the customer contact.'),
		email: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'The customer contact e-mail address. This is where copies of sales documents are sent.',
			),
		phone: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The customer contact phone number.'),
		notes: z
			.string()
			.max(2000)
			.nullable()
			.optional()
			.describe('Any extra information related to the customer contact.'),
		eInvoiceId: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe(
				'The contact Id as you want it to appear on electronic invoices.',
			),
		lastUpdated: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		receiveQuotes: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if the contact person is to receive email notifications on quotes.',
			),
		receiveOrders: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if the contact person is to receive email notifications on orders.',
			),
		receiveInvoices: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if the contact person is to receive email notifications on invoices.',
			),
		receiveEInvoices: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if the contact person is to receive email notifications on e-invoices.',
			),
		receiveStatementOfAccounts: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if the contact person is to receive email notifications on statements of accounts.',
			),
		receiveReminders: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if the contact person is to receive email notifications on reminders.',
			),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
		isDeleted: z
			.boolean()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		active: z
			.boolean()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
	}),
	'customerContacts.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, customerNumber, userInterfaceNumber, name, email, eInvoiceId, lastUpdated, isDeleted, active',
			),
	}),
	'customerContacts.get': z.strictObject({
		number: segment.describe(
			'Number of the contact of a customer, from the list',
		),
	}),
	'customerContacts.delete': z.strictObject({
		number: segment.describe(
			'Number of the contact of a customer, from the list',
		),
	}),
	'customers.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as customerNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: customerNumber',
			),
	}),
	'customers.create': z.strictObject({
		customerNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.optional()
			.describe('The unique number of the customer.'),
		customerGroupNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe('The customer group number.'),
		zone: z.number().int().describe('The zone customer belongs to.'),
		currency: z.string().max(3).describe('The currency code for the customer.'),
		access: z
			.boolean()
			.optional()
			.describe('Flag indicating if the customer has access (not barred).'),
		name: z.string().max(255).describe('The name of the customer.'),
		address1: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The customer address.'),
		address2: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The secondary address of the customer.'),
		postCode: z
			.string()
			.max(30)
			.nullable()
			.optional()
			.describe('The postal code of the customer.'),
		city: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The city of the customer.'),
		country: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The country of the customer.'),
		contactPerson: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The contact person of the customer.'),
		phone: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The telephone number of the customer.'),
		email: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The email address of the customer.'),
		paymentDays: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The payment days for the customer.'),
		bankAccount: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The bank account of the customer.'),
		cvrNo: z
			.string()
			.max(40)
			.nullable()
			.optional()
			.describe('The corporate identification number (CVR) of the customer.'),
		ourRef: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The our reference number for the customer.'),
		layoutGroup: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The layout group number.'),
		paymentTermId: z.number().int().describe('The payment term ID.'),
		homepage: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The website/homepage of the customer.'),
		defaultTheirRef: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The default their reference number.'),
		defaultAttention: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The default attention contact number.'),
		layoutGroupPrint: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The layout group for printing.'),
		language: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The language ID for the customer.'),
		discountGroupNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The discount group number.'),
		priceGroupNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The price group number.'),
		defaultDeliveryLocation: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The default delivery location ID.'),
		eanLocationNumber: z
			.string()
			.max(13)
			.nullable()
			.optional()
			.describe('The EAN location number of the customer.'),
		voucherNumber: z
			.string()
			.max(30)
			.nullable()
			.optional()
			.describe('The public entry number (voucher number) of the customer.'),
		county: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The county of the customer.'),
		vatNo: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The VAT registration number of the customer.'),
		creditMaximum: z
			.number()
			.nullable()
			.optional()
			.describe('The credit limit for the customer.'),
		recipientPeppol: z
			.string()
			.max(30)
			.nullable()
			.optional()
			.describe('The Peppol recipient ID.'),
		defaultDiscountPct: z
			.number()
			.nullable()
			.optional()
			.describe('The default discount percentage.'),
		bankGiroNumber: z
			.string()
			.max(20)
			.nullable()
			.optional()
			.describe('The bank giro number.'),
		iban: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The IBAN of the customer.'),
		swift: z
			.string()
			.max(20)
			.nullable()
			.optional()
			.describe('The SWIFT code of the customer.'),
		directDebitMandateDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('The direct debit mandate date.'),
		pnr: z
			.string()
			.max(40)
			.nullable()
			.optional()
			.describe('The production unit number (P-number) of the customer.'),
		nemHandelReceiverType: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The NemHandel receiver type.'),
		mobilePhone: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The mobile phone number of the customer.'),
		emailAttachmentLanguage: z
			.number()
			.int()
			.optional()
			.describe('The email attachment language ID.'),
		defaultDisableEInvoicing: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if electronic invoicing is disabled by default for the customer.',
			),
		defaultInvoiceRecipient: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The default invoice recipient email.'),
		defaultInvoiceTemplate: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The default invoice template ID.'),
		defaultOrderRecipient: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The default order recipient email.'),
		defaultOrderTemplate: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The default order template ID.'),
		defaultQuoteRecipient: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The default quote recipient email.'),
		defaultQuoteTemplate: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The default quote template ID.'),
		defaultReminderRecipient: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The default reminder recipient email.'),
		defaultReminderTemplate: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The default reminder template ID.'),
		defaultStatementOfAccountRecipient: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The default statement of account recipient email.'),
		defaultStatementOfAccountTemplate: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The default statement of account template ID.'),
	}),
	'customers.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as customerNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: customerNumber',
			),
	}),
	'customers.get': z.strictObject({
		number: segment.describe('Number of the customer, from the list'),
	}),
	'customers.update': z.strictObject({
		number: segment.describe('Number of the customer, from the list'),
		customerNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.optional()
			.describe('The unique number of the customer.'),
		customerGroupNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe('The customer group number.'),
		zone: z.number().int().describe('The zone customer belongs to.'),
		currency: z.string().max(3).describe('The currency code for the customer.'),
		access: z
			.boolean()
			.optional()
			.describe('Flag indicating if the customer has access (not barred).'),
		name: z.string().max(255).describe('The name of the customer.'),
		address1: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The customer address.'),
		address2: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The secondary address of the customer.'),
		postCode: z
			.string()
			.max(30)
			.nullable()
			.optional()
			.describe('The postal code of the customer.'),
		city: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The city of the customer.'),
		country: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The country of the customer.'),
		contactPerson: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The contact person of the customer.'),
		phone: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The telephone number of the customer.'),
		email: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The email address of the customer.'),
		paymentDays: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The payment days for the customer.'),
		bankAccount: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The bank account of the customer.'),
		cvrNo: z
			.string()
			.max(40)
			.nullable()
			.optional()
			.describe('The corporate identification number (CVR) of the customer.'),
		ourRef: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The our reference number for the customer.'),
		layoutGroup: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The layout group number.'),
		paymentTermId: z.number().int().describe('The payment term ID.'),
		homepage: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The website/homepage of the customer.'),
		defaultTheirRef: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The default their reference number.'),
		defaultAttention: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The default attention contact number.'),
		layoutGroupPrint: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The layout group for printing.'),
		language: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The language ID for the customer.'),
		discountGroupNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The discount group number.'),
		priceGroupNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The price group number.'),
		defaultDeliveryLocation: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The default delivery location ID.'),
		eanLocationNumber: z
			.string()
			.max(13)
			.nullable()
			.optional()
			.describe('The EAN location number of the customer.'),
		voucherNumber: z
			.string()
			.max(30)
			.nullable()
			.optional()
			.describe('The public entry number (voucher number) of the customer.'),
		county: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The county of the customer.'),
		vatNo: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The VAT registration number of the customer.'),
		creditMaximum: z
			.number()
			.nullable()
			.optional()
			.describe('The credit limit for the customer.'),
		recipientPeppol: z
			.string()
			.max(30)
			.nullable()
			.optional()
			.describe('The Peppol recipient ID.'),
		defaultDiscountPct: z
			.number()
			.nullable()
			.optional()
			.describe('The default discount percentage.'),
		bankGiroNumber: z
			.string()
			.max(20)
			.nullable()
			.optional()
			.describe('The bank giro number.'),
		iban: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The IBAN of the customer.'),
		swift: z
			.string()
			.max(20)
			.nullable()
			.optional()
			.describe('The SWIFT code of the customer.'),
		directDebitMandateDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('The direct debit mandate date.'),
		pnr: z
			.string()
			.max(40)
			.nullable()
			.optional()
			.describe('The production unit number (P-number) of the customer.'),
		nemHandelReceiverType: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The NemHandel receiver type.'),
		mobilePhone: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The mobile phone number of the customer.'),
		emailAttachmentLanguage: z
			.number()
			.int()
			.optional()
			.describe('The email attachment language ID.'),
		defaultDisableEInvoicing: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if electronic invoicing is disabled by default for the customer.',
			),
		defaultInvoiceRecipient: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The default invoice recipient email.'),
		defaultInvoiceTemplate: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The default invoice template ID.'),
		defaultOrderRecipient: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The default order recipient email.'),
		defaultOrderTemplate: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The default order template ID.'),
		defaultQuoteRecipient: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The default quote recipient email.'),
		defaultQuoteTemplate: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The default quote template ID.'),
		defaultReminderRecipient: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The default reminder recipient email.'),
		defaultReminderTemplate: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The default reminder template ID.'),
		defaultStatementOfAccountRecipient: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The default statement of account recipient email.'),
		defaultStatementOfAccountTemplate: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The default statement of account template ID.'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'customers.delete': z.strictObject({
		number: segment.describe('Number of the customer, from the list'),
	}),
	'deliveryLocations.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as lastUpdated$gt:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, customerNumber, userInterfaceNumber, city, country, eInvoiceId, isBarred, lastUpdated',
			),
	}),
	'deliveryLocations.create': z.strictObject({
		customerNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe(
				'The unique number of the customer that the delivery location belongs to.',
			),
		address: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'The address of the delivery location, including street and number.',
			),
		city: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The city of the delivery location.'),
		country: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The country of the delivery location.'),
		postalCode: z
			.string()
			.max(15)
			.nullable()
			.optional()
			.describe('The postal code of the delivery location.'),
		termsOfDelivery: z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe(
				"Special delivery terms that apply to the delivery location. For example 'ex factory' or 'to the kerb'",
			),
		eInvoiceId: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe(
				'The delivery location Id used on electronic invoices. It can be, for example, a store number provided by the customer, i.e. AppleStore 6.',
			),
		isBarred: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if the delivery location is barred from usage. The default value is false.',
			),
	}),
	'deliveryLocations.update': z.strictObject({
		number: z
			.number()
			.int()
			.describe('The unique number of the delivery location.'),
		customerNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe(
				'The unique number of the customer that the delivery location belongs to.',
			),
		userInterfaceNumber: z
			.number()
			.int()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		address: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'The address of the delivery location, including street and number.',
			),
		city: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The city of the delivery location.'),
		country: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The country of the delivery location.'),
		postalCode: z
			.string()
			.max(15)
			.nullable()
			.optional()
			.describe('The postal code of the delivery location.'),
		termsOfDelivery: z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe(
				"Special delivery terms that apply to the delivery location. For example 'ex factory' or 'to the kerb'",
			),
		eInvoiceId: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe(
				'The delivery location Id used on electronic invoices. It can be, for example, a store number provided by the customer, i.e. AppleStore 6.',
			),
		isBarred: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if the delivery location is barred from usage. The default value is false.',
			),
		lastUpdated: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'deliveryLocations.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as lastUpdated$gt:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, customerNumber, userInterfaceNumber, city, country, eInvoiceId, isBarred, lastUpdated',
			),
	}),
	'deliveryLocations.get': z.strictObject({
		number: segment.describe(
			'Number of the delivery location of a customer, from the list',
		),
	}),
	'deliveryLocations.delete': z.strictObject({
		number: segment.describe(
			'Number of the delivery location of a customer, from the list',
		),
	}),
	'customers.getDefaults': z.strictObject({}),
	'accountDimensions.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as dimensionNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: dimensionNumber, dimensionKey, accountNumber',
			),
	}),
	'accountDimensions.create': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
			),
		dimensionKey: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
			),
		isDistribution: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
			),
		accountNumber: z
			.number()
			.int()
			.describe('The number of the account associated with the dimension.'),
	}),
	'accountDimensions.update': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
			),
		dimensionKey: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
			),
		isDistribution: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
			),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
		accountNumber: z
			.number()
			.int()
			.describe('The number of the account associated with the dimension.'),
	}),
	'accountDimensions.delete': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
			),
		dimensionKey: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
			),
		accountNumber: z
			.number()
			.int()
			.describe('The number of the account associated with the dimension.'),
	}),
	'accountDimensions.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as dimensionNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: dimensionNumber, dimensionKey, accountNumber',
			),
	}),
	'accountDimensions.createMany': z.strictObject({
		items: z
			.array(accountDimensionInput)
			.min(1)
			.max(500)
			.describe('List of account numbers'),
	}),
	'accountDimensions.updateMany': z.strictObject({
		items: z
			.array(accountDimension2Input)
			.min(1)
			.max(500)
			.describe('List of account numbers'),
	}),
	'bookedEntryDimensions.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as dimensionNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: dimensionNumber, dimensionKey, entryNumber',
			),
	}),
	'bookedEntryDimensions.create': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
			),
		dimensionKey: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
			),
		isDistribution: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
			),
		entryNumber: z
			.number()
			.int()
			.describe(
				'The number of the booked entry associated with the dimension.',
			),
	}),
	'bookedEntryDimensions.update': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
			),
		dimensionKey: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
			),
		isDistribution: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
			),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
		entryNumber: z
			.number()
			.int()
			.describe(
				'The number of the booked entry associated with the dimension.',
			),
	}),
	'bookedEntryDimensions.delete': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
			),
		dimensionKey: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
			),
		entryNumber: z
			.number()
			.int()
			.describe(
				'The number of the booked entry associated with the dimension.',
			),
	}),
	'bookedEntryDimensions.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as dimensionNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: dimensionNumber, dimensionKey, entryNumber',
			),
	}),
	'bookedEntryDimensions.listChanges': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as entryNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: entryNumber, dimension, dimensionKeyFrom, dimensionKeyTo, timestamp',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows on a page, 20 if left out and 100 at most'),
		skipPages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'bookedEntryDimensions.createMany': z.strictObject({
		items: z
			.array(bookedEntryDimensionInput)
			.min(1)
			.max(500)
			.describe('List of booked entries'),
	}),
	'bookedEntryDimensions.updateMany': z.strictObject({
		items: z
			.array(bookedEntryDimension2Input)
			.min(1)
			.max(500)
			.describe('List of booked entries'),
	}),
	'bookedLineDimensions.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as dimensionNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: dimensionNumber, dimensionKey, invoiceNumber, lineNumber',
			),
	}),
	'bookedLineDimensions.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as dimensionNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: dimensionNumber, dimensionKey, invoiceNumber, lineNumber',
			),
	}),
	'budgetDimensions.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as dimensionNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: dimensionNumber, dimensionKey, budgetFigureNumber',
			),
	}),
	'budgetDimensions.create': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
			),
		dimensionKey: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
			),
		isDistribution: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
			),
		budgetFigureNumber: z
			.number()
			.int()
			.describe(
				'The number of the budget figure associated with the dimension.',
			),
	}),
	'budgetDimensions.update': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
			),
		dimensionKey: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
			),
		isDistribution: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
			),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
		budgetFigureNumber: z
			.number()
			.int()
			.describe(
				'The number of the budget figure associated with the dimension.',
			),
	}),
	'budgetDimensions.delete': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
			),
		dimensionKey: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
			),
		budgetFigureNumber: z
			.number()
			.int()
			.describe(
				'The number of the budget figure associated with the dimension.',
			),
	}),
	'budgetDimensions.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as dimensionNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: dimensionNumber, dimensionKey, budgetFigureNumber',
			),
	}),
	'budgetDimensions.createMany': z.strictObject({
		items: z
			.array(budgetDimensionInput)
			.min(1)
			.max(500)
			.describe('List of budget figures'),
	}),
	'budgetDimensions.updateMany': z.strictObject({
		items: z
			.array(budgetDimension2Input)
			.min(1)
			.max(500)
			.describe('List of budget figures'),
	}),
	'distributions.get': z.strictObject({
		dimensionNumber: segment.describe('Dimension number'),
		key: segment.describe('Key'),
	}),
	'distributions.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: dimensionNumber, key, name, active',
			),
	}),
	'distributions.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: dimensionNumber, key, name, active',
			),
	}),
	'dimensions.get': z.strictObject({
		number: segment.describe('Number of the dimension, from the list'),
	}),
	'dimensions.delete': z.strictObject({
		number: segment.describe('Number of the dimension, from the list'),
	}),
	'dimensions.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, active',
			),
	}),
	'dimensions.create': z.strictObject({
		number: z
			.number()
			.int()
			.min(1)
			.max(3)
			.optional()
			.describe(
				'The unique number of the dimension. By default, only one dimension per agreement is allowed. Agreements with complete subscription plan can have up to 3.',
			),
		name: z
			.string()
			.max(255)
			.describe(
				'The name of the dimension. It should suggest the category you want your items to be associated with, e.g. Region, Supplier, ProductType, Project etc.',
			),
		active: z
			.boolean()
			.describe('Flag indicating whether the dimension is active or disabled.'),
	}),
	'dimensions.update': z.strictObject({
		number: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension. By default, only one dimension per agreement is allowed. Agreements with complete subscription plan can have up to 3.',
			),
		name: z
			.string()
			.max(255)
			.describe(
				'The name of the dimension. It should suggest the category you want your items to be associated with, e.g. Region, Supplier, ProductType, Project etc.',
			),
		active: z
			.boolean()
			.describe('Flag indicating whether the dimension is active or disabled.'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'dimensions.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, active',
			),
	}),
	'dimensionValues.get': z.strictObject({
		dimensionNumber: segment.describe('Dimension number'),
		key: segment.describe('Key'),
	}),
	'dimensionValues.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: dimensionNumber, key, name, active',
			),
	}),
	'dimensionValues.create': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension that the dimension value belongs to.',
			),
		key: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe(
				"The unique number of the dimension value. Since distributions and values are both dimension keys, there can't be a value with the same key as a distribution.",
			),
		name: z
			.string()
			.max(255)
			.describe(
				'The name of the dimension value. It should reflect the possible values corresponding to a certain dimension. For example if you have a dimension called Product, a value name could be the name of a product you are selling or if you have a dimension called Location, a value name could be a city where you have a store.',
			),
		active: z
			.boolean()
			.optional()
			.describe(
				'The flag that indicates dimension value is activated or disabled.',
			),
	}),
	'dimensionValues.update': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension that the dimension value belongs to.',
			),
		key: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe(
				"The unique number of the dimension value. Since distributions and values are both dimension keys, there can't be a value with the same key as a distribution.",
			),
		name: z
			.string()
			.max(255)
			.describe(
				'The name of the dimension value. It should reflect the possible values corresponding to a certain dimension. For example if you have a dimension called Product, a value name could be the name of a product you are selling or if you have a dimension called Location, a value name could be a city where you have a store.',
			),
		active: z
			.boolean()
			.optional()
			.describe(
				'The flag that indicates dimension value is activated or disabled.',
			),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'dimensionValues.delete': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension that the dimension value belongs to.',
			),
		key: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe(
				"The unique number of the dimension value. Since distributions and values are both dimension keys, there can't be a value with the same key as a distribution.",
			),
	}),
	'dimensionValues.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: dimensionNumber, key, name, active',
			),
	}),
	'draftEntryDimensions.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as journalNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: dimensionNumber, dimensionKey, journalNumber, entryNumber',
			),
	}),
	'draftEntryDimensions.create': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
			),
		dimensionKey: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
			),
		isDistribution: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
			),
		journalNumber: z
			.number()
			.int()
			.describe(
				'The number of the journal on which the entry associated with the dimension was registered.',
			),
		entryNumber: z
			.number()
			.int()
			.describe('The number of the draft entry associated with the dimension.'),
	}),
	'draftEntryDimensions.update': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
			),
		dimensionKey: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
			),
		isDistribution: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
			),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
		journalNumber: z
			.number()
			.int()
			.describe(
				'The number of the journal on which the entry associated with the dimension was registered.',
			),
		entryNumber: z
			.number()
			.int()
			.describe('The number of the draft entry associated with the dimension.'),
	}),
	'draftEntryDimensions.delete': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
			),
		dimensionKey: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
			),
		journalNumber: z
			.number()
			.int()
			.describe(
				'The number of the journal on which the entry associated with the dimension was registered.',
			),
		entryNumber: z
			.number()
			.int()
			.describe('The number of the draft entry associated with the dimension.'),
	}),
	'draftEntryDimensions.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as journalNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: dimensionNumber, dimensionKey, journalNumber, entryNumber',
			),
	}),
	'draftEntryDimensions.createMany': z.strictObject({
		items: z
			.array(draftEntryDimensionInput)
			.min(1)
			.max(500)
			.describe('List of draft entries'),
	}),
	'draftEntryDimensions.updateMany': z.strictObject({
		items: z
			.array(draftEntryDimension2Input)
			.min(1)
			.max(500)
			.describe('List of draft entries'),
	}),
	'salesLineDimensions.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as dimensionNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: dimensionNumber, dimensionKey, documentNumber, lineNumber',
			),
	}),
	'salesLineDimensions.create': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
			),
		dimensionKey: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
			),
		isDistribution: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
			),
		documentNumber: z
			.number()
			.int()
			.describe(
				'The number of the sales document (invoice, order or quote) associated with the dimension.',
			),
		lineNumber: z
			.number()
			.int()
			.describe(
				'The number of the line on the sales document (invoice, order or quote) associated with the dimension.',
			),
	}),
	'salesLineDimensions.update': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
			),
		dimensionKey: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
			),
		isDistribution: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating whether the selected entity is a dimension value or a dimension distribution.',
			),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
		documentNumber: z
			.number()
			.int()
			.describe(
				'The number of the sales document (invoice, order or quote) associated with the dimension.',
			),
		lineNumber: z
			.number()
			.int()
			.describe(
				'The number of the line on the sales document (invoice, order or quote) associated with the dimension.',
			),
	}),
	'salesLineDimensions.delete': z.strictObject({
		dimensionNumber: z
			.number()
			.int()
			.min(1)
			.max(3)
			.describe(
				'The unique number of the dimension associated with the sales document, journal entry or budget figure.',
			),
		dimensionKey: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'The unique number of the value or distribution corresponding to the dimension that the sales document, journal entry or budget figure is linked to.',
			),
		documentNumber: z
			.number()
			.int()
			.describe(
				'The number of the sales document (invoice, order or quote) associated with the dimension.',
			),
		lineNumber: z
			.number()
			.int()
			.describe(
				'The number of the line on the sales document (invoice, order or quote) associated with the dimension.',
			),
	}),
	'salesLineDimensions.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as dimensionNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: dimensionNumber, dimensionKey, documentNumber, lineNumber',
			),
	}),
	'salesLineDimensions.createMany': z.strictObject({
		items: z
			.array(salesLineDimensionInput)
			.min(1)
			.max(500)
			.describe('List of sales document lines'),
	}),
	'salesLineDimensions.updateMany': z.strictObject({
		items: z
			.array(salesLineDimension2Input)
			.min(1)
			.max(500)
			.describe('List of sales document lines'),
	}),
	'attachedDocuments.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, voucherNumber, accountingYear',
			),
	}),
	'attachedDocuments.upload': z.strictObject({
		number: z
			.number()
			.int()
			.optional()
			.describe('The unique number of the attached document'),
		note: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe('The note of the attached document'),
		pageCount: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The number of pages of the attached document'),
		voucherNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe('The number of the voucher that the document is attached to'),
		accountingYear: z
			.string()
			.max(11)
			.describe(
				'The accounting year of the voucher that the document is attached to',
			),
		file: FileInputSchema,
		onConflict: z
			.number()
			.int()
			.optional()
			.describe(
				'Action when the voucher already has a document attached. 0 = Merge (default), 1 = Fail.',
			),
	}),
	'attachedDocuments.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, voucherNumber, accountingYear',
			),
	}),
	'attachedDocuments.get': z.strictObject({
		number: segment.describe(
			'Number of the document attached to a voucher, from the list',
		),
	}),
	'attachedDocuments.delete': z.strictObject({
		number: segment.describe(
			'Number of the document attached to a voucher, from the list',
		),
	}),
	'attachedDocuments.download': z.strictObject({
		number: segment.describe('Number of the document'),
	}),
	'attachedDocuments.deleteMany': z.strictObject({
		documentNumbers: z
			.array(z.number().int())
			.min(1)
			.max(500)
			.describe('List of document numbers for bulk delete'),
	}),
	'draftEntries.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: entryNumber, entryTypeNumber, voucherNumber, journalNumber, date, accountNumber, currency, contraAccountNumber, projectNumber, customerNumber, supplierNumber',
			),
	}),
	'draftEntries.create': z.strictObject({
		entryNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The unique number of the entry. It is assigned by the system when the entry is created and must be supplied when updating an entry.',
			),
		entryTypeNumber: z
			.number()
			.int()
			.describe(
				'The entry type. It has 5 types: - 2: Customer Payment - 3: Supplier Invoice - 4: Supplier Payment - 5: Finance Voucher - 10: Manual Customer Invoice',
			),
		voucherNumber: z
			.number()
			.int()
			.min(0)
			.max(999999999)
			.nullable()
			.optional()
			.describe(
				'The voucher number of the entry. Must be within the max/min value defined on the journal and always below or equal to 999999999. On create, omit to have the server generate a unique voucher number for the journal.',
			),
		journalNumber: z
			.number()
			.int()
			.describe('The number of the journal that this entry belongs to.'),
		date: z.iso
			.datetime({ offset: true, local: true })
			.describe('The date of the entry.'),
		accountNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The account number of the entry.'),
		vatCode: z
			.string()
			.nullable()
			.optional()
			.describe('The VAT code of the entry.'),
		amount: z.number().describe('The amount of the entry'),
		currency: z.string().min(1).describe('The currency of the entry'),
		exchangeRate: z
			.number()
			.nullable()
			.optional()
			.describe('The exchange rate of the entry'),
		contraAccountNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The contra account number of the entry'),
		contraVatCode: z
			.string()
			.nullable()
			.optional()
			.describe('The contra VAT code of the entry'),
		text: z
			.string()
			.nullable()
			.optional()
			.describe('Text description of the entry'),
		projectNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The project number of the entry'),
		costTypeNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The cost type number of the entry'),
		customerNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The customer number of the entry'),
		customerInvoiceNumber: z
			.string()
			.nullable()
			.optional()
			.describe('The customer invoice number of the entry'),
		supplierNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The supplier number'),
		supplierInvoiceNumber: z
			.string()
			.nullable()
			.optional()
			.describe('The supplier invoice number'),
		supplierPaymentType: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'description: "The supplier payment type. It has 8 types: - -1: None - 1: Plus71 - 2: Plus73 - 5: Plus04 - 7: BankTransfer - 10: Iban - 17: Plus75',
			),
		supplierPaymentBank: z
			.string()
			.nullable()
			.optional()
			.describe('The supplier payment bank details'),
		supplierPaymentMessage: z
			.string()
			.nullable()
			.optional()
			.describe('The supplier payment message'),
		dueDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('The due date of the entry'),
	}),
	'draftEntries.update': z.strictObject({
		entryNumber: z
			.number()
			.int()
			.describe(
				'The unique number of the entry. It is assigned by the system when the entry is created and must be supplied when updating an entry.',
			),
		entryTypeNumber: z
			.number()
			.int()
			.describe(
				'The entry type. It has 5 types: - 2: Customer Payment - 3: Supplier Invoice - 4: Supplier Payment - 5: Finance Voucher - 10: Manual Customer Invoice',
			),
		voucherNumber: z
			.number()
			.int()
			.min(0)
			.max(999999999)
			.nullable()
			.optional()
			.describe(
				'The voucher number of the entry. Must be within the max/min value defined on the journal and always below or equal to 999999999. On create, omit to have the server generate a unique voucher number for the journal.',
			),
		journalNumber: z
			.number()
			.int()
			.describe('The number of the journal that this entry belongs to.'),
		date: z.iso
			.datetime({ offset: true, local: true })
			.describe('The date of the entry.'),
		accountNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The account number of the entry.'),
		vatCode: z
			.string()
			.nullable()
			.optional()
			.describe('The VAT code of the entry.'),
		amount: z.number().describe('The amount of the entry'),
		currency: z.string().min(1).describe('The currency of the entry'),
		exchangeRate: z
			.number()
			.nullable()
			.optional()
			.describe('The exchange rate of the entry'),
		contraAccountNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The contra account number of the entry'),
		contraVatCode: z
			.string()
			.nullable()
			.optional()
			.describe('The contra VAT code of the entry'),
		text: z
			.string()
			.nullable()
			.optional()
			.describe('Text description of the entry'),
		projectNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The project number of the entry'),
		costTypeNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The cost type number of the entry'),
		customerNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The customer number of the entry'),
		customerInvoiceNumber: z
			.string()
			.nullable()
			.optional()
			.describe('The customer invoice number of the entry'),
		supplierNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('The supplier number'),
		supplierInvoiceNumber: z
			.string()
			.nullable()
			.optional()
			.describe('The supplier invoice number'),
		supplierPaymentType: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'description: "The supplier payment type. It has 8 types: - -1: None - 1: Plus71 - 2: Plus73 - 5: Plus04 - 7: BankTransfer - 10: Iban - 17: Plus75',
			),
		supplierPaymentBank: z
			.string()
			.nullable()
			.optional()
			.describe('The supplier payment bank details'),
		supplierPaymentMessage: z
			.string()
			.nullable()
			.optional()
			.describe('The supplier payment message'),
		dueDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('The due date of the entry'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'draftEntries.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: entryNumber, entryTypeNumber, voucherNumber, journalNumber, date, accountNumber, currency, contraAccountNumber, projectNumber, customerNumber, supplierNumber',
			),
	}),
	'draftEntries.get': z.strictObject({
		entryNumber: segment.describe('Entry number'),
	}),
	'draftEntries.delete': z.strictObject({
		entryNumber: segment.describe('Entry number'),
	}),
	'draftEntries.createMany': z.strictObject({
		entries: z
			.array(draftEntry2Input)
			.min(1)
			.max(500)
			.describe('List of entries'),
	}),
	'draftEntries.updateMany': z.strictObject({
		entries: z
			.array(draftEntry3Input)
			.min(1)
			.max(500)
			.describe('List of entries'),
	}),
	'draftEntries.deleteAllInJournal': z.strictObject({
		journalNumber: segment.describe('Journal number'),
	}),
	'accruals.get': z.strictObject({
		journalNumber: segment.describe('Journal number'),
		entryNumber: segment.describe('Entry number'),
	}),
	'accruals.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as journalNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: entryNumber, journalNumber, accountNumber',
			),
	}),
	'accruals.create': z.strictObject({
		entryNumber: z
			.number()
			.int()
			.describe('The unique entry number that relates to this accrual.'),
		journalNumber: z
			.number()
			.int()
			.describe('The journal number where the related entry belongs'),
		accountNumber: z
			.number()
			.int()
			.describe('The account number associated with the accrual'),
		startDate: z.iso
			.datetime({ offset: true, local: true })
			.describe('The start date for the accrual'),
		endDate: z.iso
			.datetime({ offset: true, local: true })
			.describe('The end date for the accrual'),
	}),
	'accruals.update': z.strictObject({
		entryNumber: z
			.number()
			.int()
			.describe('The unique entry number that relates to this accrual.'),
		journalNumber: z
			.number()
			.int()
			.describe('The journal number where the related entry belongs'),
		accountNumber: z
			.number()
			.int()
			.describe('The account number associated with the accrual'),
		startDate: z.iso
			.datetime({ offset: true, local: true })
			.describe('The start date for the accrual'),
		endDate: z.iso
			.datetime({ offset: true, local: true })
			.describe('The end date for the accrual'),
		months: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'accruals.delete': z.strictObject({
		entryNumber: z
			.number()
			.int()
			.describe('The unique entry number that relates to this accrual.'),
		journalNumber: z
			.number()
			.int()
			.describe('The journal number where the related entry belongs'),
		accountNumber: z
			.number()
			.int()
			.describe('The account number associated with the accrual'),
		startDate: z.iso
			.datetime({ offset: true, local: true })
			.describe('The start date for the accrual'),
		endDate: z.iso
			.datetime({ offset: true, local: true })
			.describe('The end date for the accrual'),
	}),
	'accruals.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as journalNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: entryNumber, journalNumber, accountNumber',
			),
	}),
	'journals.book': z.strictObject({
		journalNumber: segment.describe('Journal number'),
	}),
	'journals.bookDates': z.strictObject({
		journalNumber: segment.describe('Journal number'),
		fromDate: z.iso
			.datetime({ offset: true, local: true })
			.describe('Start date of the booking interval'),
		toDate: z.iso
			.datetime({ offset: true, local: true })
			.describe('End date of the booking interval'),
	}),
	'journals.bookEntries': z.strictObject({
		journalNumber: segment.describe('Journal number'),
		entryNumbers: z
			.array(z.number().int())
			.min(1)
			.describe('The numbers of the journal entries to be booked.'),
	}),
	'journals.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, balancingBehavior, isStandingJournal',
			),
	}),
	'journals.create': z.strictObject({
		balancingBehavior: z
			.boolean()
			.describe(
				'If set to true the balance is summed by month. If set to false the balance is summed by date.',
			),
		autoApprove: z
			.boolean()
			.describe('Auto approve entries created by an admin'),
		isStandingJournal: z
			.boolean()
			.describe(
				'Controls if the entries in the journal will stay after booking',
			),
		requireAdminApproval: z
			.boolean()
			.describe('Controls if the entries requires approval from an admin'),
		lockVatCodes: z
			.boolean()
			.describe('Controls if VAT codes are locked (only affects e-conomic UI)'),
		nextVoucherNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Defined the next voucher number used by journal entries'),
		minimumVoucherNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Defines the miminum voucher number used by journal entries'),
		maximumVoucherNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Defines the maximum voucher number used by journal entries'),
		customerContraAccount: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'Defines a contra account automatically set when creating customer entries',
			),
		supplierContraAccount: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'Defines a contra account automatically set when creating supplier entries',
			),
		customerPaymentText: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Defines a payment text automatically set when creating customer entries',
			),
		supplierPaymentText: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Defines a payment text automatically set when creating supplier entries',
			),
		name: z.string().min(1).max(50).describe('The name of the journal'),
		priority: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Defines the UI order of all journals in e-conomic'),
		allowPartialBooking: z
			.boolean()
			.describe(
				'When booking multiple entries with both approved and unapproved entries this controls whether to allow booking of the approved entries or none at all',
			),
		requireBalancePerVoucherId: z
			.boolean()
			.describe(
				'When booking multiple entries with both balanced and unbalanced entries this controls whether to allow booking of the balanced entries or none at all',
			),
		repeatText: z
			.boolean()
			.describe(
				'Controls whether to repeat text when creating multi legged entries',
			),
		paymentMessageText: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Defines a text that is automatically applied to the message on payments',
			),
		defaultDepartment: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Defines a default department for entries'),
		allowedEntryType: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'Restricts entries within the journal to a specific entry type. It has 6 options: - 0: All types - 2: Customer Payment - 3: Supplier Invoice - 4: Supplier Payment - 5: Finance Voucher - 10: Manual Customer Invoice',
			),
	}),
	'journals.update': z.strictObject({
		number: z.number().int().describe('The unique number of the journal.'),
		balancingBehavior: z
			.boolean()
			.describe(
				'If set to true the balance is summed by month. If set to false the balance is summed by date.',
			),
		autoApprove: z
			.boolean()
			.describe('Auto approve entries created by an admin'),
		isStandingJournal: z
			.boolean()
			.describe(
				'Controls if the entries in the journal will stay after booking',
			),
		requireAdminApproval: z
			.boolean()
			.describe('Controls if the entries requires approval from an admin'),
		lockVatCodes: z
			.boolean()
			.describe('Controls if VAT codes are locked (only affects e-conomic UI)'),
		nextVoucherNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Defined the next voucher number used by journal entries'),
		minimumVoucherNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Defines the miminum voucher number used by journal entries'),
		maximumVoucherNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Defines the maximum voucher number used by journal entries'),
		customerContraAccount: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'Defines a contra account automatically set when creating customer entries',
			),
		supplierContraAccount: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'Defines a contra account automatically set when creating supplier entries',
			),
		customerPaymentText: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Defines a payment text automatically set when creating customer entries',
			),
		supplierPaymentText: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Defines a payment text automatically set when creating supplier entries',
			),
		name: z.string().min(1).max(50).describe('The name of the journal'),
		priority: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Defines the UI order of all journals in e-conomic'),
		allowPartialBooking: z
			.boolean()
			.describe(
				'When booking multiple entries with both approved and unapproved entries this controls whether to allow booking of the approved entries or none at all',
			),
		requireBalancePerVoucherId: z
			.boolean()
			.describe(
				'When booking multiple entries with both balanced and unbalanced entries this controls whether to allow booking of the balanced entries or none at all',
			),
		repeatText: z
			.boolean()
			.describe(
				'Controls whether to repeat text when creating multi legged entries',
			),
		paymentMessageText: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Defines a text that is automatically applied to the message on payments',
			),
		defaultDepartment: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Defines a default department for entries'),
		allowedEntryType: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'Restricts entries within the journal to a specific entry type. It has 6 options: - 0: All types - 2: Customer Payment - 3: Supplier Invoice - 4: Supplier Payment - 5: Finance Voucher - 10: Manual Customer Invoice',
			),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'journals.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, balancingBehavior, isStandingJournal',
			),
	}),
	'journals.get': z.strictObject({
		number: segment.describe('Number of the journal, from the list'),
	}),
	'journals.delete': z.strictObject({
		number: segment.describe('Number of the journal, from the list'),
	}),
	'productGroups.getAccrual': z.strictObject({
		productGroupNumber: segment.describe(
			'The number identifying the product group for the accrual settings',
		),
	}),
	'productGroups.updateAccrual': z.strictObject({
		productGroupNumber: segment.describe(
			'The number identifying the product group for the accrual settings',
		),
		accrualAccountId: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe('The id of the account for accruals'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'priceGroups.get': z.strictObject({
		number: segment.describe('Number of the price group, from the list'),
	}),
	'priceGroups.delete': z.strictObject({
		number: segment.describe('Number of the price group, from the list'),
	}),
	'priceGroups.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name',
			),
	}),
	'priceGroups.create': z.strictObject({
		number: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe('The unique number of the price group'),
		name: z.string().max(50).describe('The name of the price group'),
	}),
	'priceGroups.update': z.strictObject({
		number: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe('The unique number of the price group'),
		name: z.string().max(50).describe('The name of the price group'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'priceGroups.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name',
			),
	}),
	'productGroups.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: id, name',
			),
	}),
	'productGroups.get': z.strictObject({
		number: segment.describe(
			'The number corresponding to the id of the product group',
		),
	}),
	'productGroups.delete': z.strictObject({
		number: segment.describe(
			'The number corresponding to the id of the product group',
		),
	}),
	'productGroups.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: id, name',
			),
	}),
	'productGroups.create': z.strictObject({
		id: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe('The id of the product group'),
		name: z.string().max(50).describe('The name of the product group'),
		domesticAccountId: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe('The id of the account for domestic sales'),
	}),
	'productGroups.update': z.strictObject({
		id: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe('The id of the product group'),
		name: z.string().max(50).describe('The name of the product group'),
		domesticAccountId: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe('The id of the account for domestic sales'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'products.get': z.strictObject({
		productNumber: segment.describe('Product number'),
	}),
	'products.update': z.strictObject({
		productNumber: segment.describe('Product number'),
		productGroupId: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe('Identifier for the group the product belongs to.'),
		name: z
			.string()
			.min(1)
			.max(300)
			.describe('Name of the product. Must be non-empty.'),
		description: z
			.string()
			.max(500)
			.nullable()
			.optional()
			.describe('Description of the product.'),
		barCode: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('Bar code of the product.'),
		salesPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Default sales price of the product in the base currency of the agreement.',
			),
		costPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Default cost price of the product in the base currency of the agreement.',
			),
		recommendedPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Default recommended price of the product in the base currency of the agreement.',
			),
		unitId: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe('Default 1st unit of the product.'),
		unit2Id: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe('Default 2nd unit of the product.'),
		isAccessible: z
			.boolean()
			.describe('Whether or not the product is available for use or barred.'),
		lastUpdated: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'products.delete': z.strictObject({
		productNumber: segment.describe('Product number'),
	}),
	'products.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: productNumber, productGroupId, name, isAccessible, lastUpdated',
			),
	}),
	'products.create': z.strictObject({
		productNumber: z
			.string()
			.min(1)
			.max(25)
			.describe('Identifier for the product, must be unique.'),
		productGroupId: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe('Identifier for the group the product belongs to.'),
		name: z
			.string()
			.min(1)
			.max(300)
			.describe('Name of the product. Must be non-empty.'),
		description: z
			.string()
			.max(500)
			.nullable()
			.optional()
			.describe('Description of the product.'),
		barCode: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('Bar code of the product.'),
		salesPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Default sales price of the product in the base currency of the agreement.',
			),
		costPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Default cost price of the product in the base currency of the agreement.',
			),
		recommendedPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Default recommended price of the product in the base currency of the agreement.',
			),
		unitId: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe('Default 1st unit of the product.'),
		unit2Id: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe('Default 2nd unit of the product.'),
		isAccessible: z
			.boolean()
			.describe('Whether or not the product is available for use or barred.'),
	}),
	'products.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: productNumber, productGroupId, name, isAccessible, lastUpdated',
			),
	}),
	'productPrices.get': z.strictObject({
		productNumber: segment.describe('Product number'),
		currency: segment.describe('Currency'),
	}),
	'productPrices.delete': z.strictObject({
		productNumber: segment.describe('Product number'),
		currency: segment.describe('Currency'),
	}),
	'productPrices.create': z.strictObject({
		productNumber: segment.describe('Product number'),
		currency: z.string().max(3),
		salesPrice: z.number(),
	}),
	'productPrices.update': z.strictObject({
		productNumber: segment.describe('Product number'),
		currency: z.string().max(3),
		salesPrice: z.number(),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'productPrices.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as productNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: productNumber, currency',
			),
	}),
	'productPrices.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as productNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: productNumber, currency',
			),
	}),
	'specialPrices.get': z.strictObject({
		number: segment.describe(
			'Number of the special price in a price group, from the list',
		),
		priceGroupNumber: segment.describe(
			'The number of the price group for the product special price(s)',
		),
	}),
	'specialPrices.delete': z.strictObject({
		number: segment.describe(
			'Number of the special price in a price group, from the list',
		),
		priceGroupNumber: segment.describe(
			'The number of the price group for the product special price(s)',
		),
	}),
	'specialPrices.list': z.strictObject({
		priceGroupNumber: segment.describe(
			'The number of the price group for the product special price(s)',
		),
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, productNumber',
			),
	}),
	'specialPrices.create': z.strictObject({
		priceGroupNumber: segment.describe(
			'The number of the price group for the product special price(s)',
		),
		number: z
			.number()
			.int()
			.optional()
			.describe(
				'The unique number of the product special price, required for PUT requests. Ignored for POST requests.',
			),
		productNumber: z
			.string()
			.min(1)
			.describe(
				'Ignored in PUT requests, the project number with which resource was created cannot be updated.',
			),
		salesPriceBaseCurrency: z
			.number()
			.nullable()
			.optional()
			.describe(
				'SalesPriceBaseCurrency and DiscountPercentage are mutually exclusive, meaning only one can have a value.',
			),
		discountPercentage: z
			.number()
			.min(0)
			.max(100)
			.nullable()
			.optional()
			.describe(
				'Setting DiscountPercentage will delete all currency specific prices related to this entity. Setting to 50 will result in 50% discount of the original product price.',
			),
	}),
	'specialPrices.update': z.strictObject({
		priceGroupNumber: segment.describe(
			'The number of the price group for the product special price(s)',
		),
		number: z
			.number()
			.int()
			.describe(
				'The unique number of the product special price, required for PUT requests. Ignored for POST requests.',
			),
		productNumber: z
			.string()
			.min(1)
			.describe(
				'Ignored in PUT requests, the project number with which resource was created cannot be updated.',
			),
		salesPriceBaseCurrency: z
			.number()
			.nullable()
			.optional()
			.describe(
				'SalesPriceBaseCurrency and DiscountPercentage are mutually exclusive, meaning only one can have a value.',
			),
		discountPercentage: z
			.number()
			.min(0)
			.max(100)
			.nullable()
			.optional()
			.describe(
				'Setting DiscountPercentage will delete all currency specific prices related to this entity. Setting to 50 will result in 50% discount of the original product price.',
			),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'specialPrices.count': z.strictObject({
		priceGroupNumber: segment.describe(
			'The number of the price group for the product special price(s)',
		),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, productNumber',
			),
	}),
	'specialPriceCurrencies.get': z.strictObject({
		currency: segment.describe('Currency'),
		productSpecialPriceNumber: segment.describe(
			'The number of the product special price for the product special price(s) in other currency',
		),
	}),
	'specialPriceCurrencies.delete': z.strictObject({
		currency: segment.describe('Currency'),
		productSpecialPriceNumber: segment.describe(
			'The number of the product special price for the product special price(s) in other currency',
		),
	}),
	'specialPriceCurrencies.list': z.strictObject({
		productSpecialPriceNumber: segment.describe(
			'The number of the product special price for the product special price(s) in other currency',
		),
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as currency$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: currency',
			),
	}),
	'specialPriceCurrencies.create': z.strictObject({
		productSpecialPriceNumber: segment.describe(
			'The number of the product special price for the product special price(s) in other currency',
		),
		currency: z.string().max(3),
		salesPrice: z.number(),
	}),
	'specialPriceCurrencies.update': z.strictObject({
		productSpecialPriceNumber: segment.describe(
			'The number of the product special price for the product special price(s) in other currency',
		),
		currency: z.string().max(3),
		salesPrice: z.number(),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'specialPriceCurrencies.count': z.strictObject({
		productSpecialPriceNumber: segment.describe(
			'The number of the product special price for the product special price(s) in other currency',
		),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as currency$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: currency',
			),
	}),
	'productGroups.getProject': z.strictObject({
		productGroupNumber: segment.describe(
			'The number identifying the product group for the project settings',
		),
	}),
	'productGroups.updateProject': z.strictObject({
		productGroupNumber: segment.describe(
			'The number identifying the product group for the project settings',
		),
		isInProject: z
			.boolean()
			.describe('Whether to include the product group in the project'),
		projectAccountId: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe('The id of the account for the project'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'productGroupZones.count': z.strictObject({
		productGroupNumber: segment.describe(
			'The number identifying the product group for the zones',
		),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as id$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: id, accountId',
			),
	}),
	'productGroupZones.get': z.strictObject({
		number: segment.describe('The number corresponding to the id of the zone'),
		productGroupNumber: segment.describe(
			'The number identifying the product group for the zones',
		),
	}),
	'productGroupZones.delete': z.strictObject({
		number: segment.describe('The number corresponding to the id of the zone'),
		productGroupNumber: segment.describe(
			'The number identifying the product group for the zones',
		),
	}),
	'productGroupZones.list': z.strictObject({
		productGroupNumber: segment.describe(
			'The number identifying the product group for the zones',
		),
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as id$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: id, accountId',
			),
	}),
	'productGroupZones.create': z.strictObject({
		productGroupNumber: segment.describe(
			'The number identifying the product group for the zones',
		),
		id: z.number().int().min(1).max(2147483647).describe('The id of the zone'),
		accountId: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe('The id of the account for the zone'),
	}),
	'productGroupZones.update': z.strictObject({
		productGroupNumber: segment.describe(
			'The number identifying the product group for the zones',
		),
		id: z.number().int().min(1).max(2147483647).describe('The id of the zone'),
		accountId: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe('The id of the account for the zone'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'activities.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, groupNumber, name, isBarred',
			),
	}),
	'activities.create': z.strictObject({
		number: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe('The unique number of the activity.'),
		groupNumber: z
			.number()
			.int()
			.describe(
				'The number of the activity group that the activity belongs to.',
			),
		name: z.string().max(100).describe('The name of the activity.'),
		isBarred: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if time entries can be registered on the activity or not. It should be set to false if you want to be able to access the activity.',
			),
		inLieuCode: z
			.number()
			.int()
			.optional()
			.describe(
				'If time in lieu is used, this defines which code the activity should utilize when registered upon.',
			),
		hideInSearch: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if an activity should be hidden from employees when they create a time entry in the e-conomic UI.',
			),
		cutoffDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe(
				'The date when the salesPriceBefore stops having effect and gets replaced with salesPriceAfter.',
			),
		salesPriceBefore: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The price for a given activity to be applied until the CutOffDate. The activity sales price determines the sales price of a time entry - the time that an employee spends working on a project.',
			),
		salesPriceAfter: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The price for a given activity to be applied after the CutOffDate. The activity sales price determines the sales price of a time entry - the time that an employee spends working on a project.',
			),
		costPriceMarkupPercentage: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Property used to adjust the cost price of the time registered on the activity. The cost price of the time entry is calculated as follows: CostPrice = (employee costPrice + activity costPriceMarkupPercentage) x time entry numberOfHours.',
			),
	}),
	'activities.update': z.strictObject({
		number: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe('The unique number of the activity.'),
		groupNumber: z
			.number()
			.int()
			.describe(
				'The number of the activity group that the activity belongs to.',
			),
		name: z.string().max(100).describe('The name of the activity.'),
		isBarred: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if time entries can be registered on the activity or not. It should be set to false if you want to be able to access the activity.',
			),
		inLieuCode: z
			.number()
			.int()
			.optional()
			.describe(
				'If time in lieu is used, this defines which code the activity should utilize when registered upon.',
			),
		hideInSearch: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if an activity should be hidden from employees when they create a time entry in the e-conomic UI.',
			),
		cutoffDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe(
				'The date when the salesPriceBefore stops having effect and gets replaced with salesPriceAfter.',
			),
		salesPriceBefore: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The price for a given activity to be applied until the CutOffDate. The activity sales price determines the sales price of a time entry - the time that an employee spends working on a project.',
			),
		salesPriceAfter: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The price for a given activity to be applied after the CutOffDate. The activity sales price determines the sales price of a time entry - the time that an employee spends working on a project.',
			),
		costPriceMarkupPercentage: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Property used to adjust the cost price of the time registered on the activity. The cost price of the time entry is calculated as follows: CostPrice = (employee costPrice + activity costPriceMarkupPercentage) x time entry numberOfHours.',
			),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'activities.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, groupNumber, name, isBarred',
			),
	}),
	'activities.get': z.strictObject({
		number: segment.describe('Number of the activity, from the list'),
	}),
	'activities.listAllowed': z.strictObject({
		employeeNumber: z
			.number()
			.int()
			.min(1)
			.max(999999)
			.describe('The employee number.'),
		projectNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe('The project number.'),
	}),
	'activityGroups.get': z.strictObject({
		number: segment.describe('Number of the activity group, from the list'),
	}),
	'activityGroups.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, type, includeCostPriceInFinance, costAccountClosed, costAccountOngoing, costContraAccountOngoing, includeSalesPriceInFinance, salesAccountClosed, salesAccountOngoing, salesContraAccountOngoing',
			),
	}),
	'activityGroups.create': z.strictObject({
		number: z
			.number()
			.int()
			.optional()
			.describe('The unique number of the activity group.'),
		name: z.string().max(100).describe('The name of the activity group.'),
		type: z
			.number()
			.int()
			.describe(
				'The activity group type determines whether a customer can be invoiced for the time entries registered on an activty or not. Only activities that are part of a productive, invoiceable group support billable time entries. Activity group types are: - 1: Productive, invoiceable - 2: Productive, non-invoiceable - 3: Unproductive - holidays, illness or administrative activities.',
			),
		includeCostPriceInFinance: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if activity costs are to be included in accounting or not.',
			),
		costAccountClosed: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The account number to register costs for closed activities. If includeCostPriceInFinance is set to true, this property is required. Otherwise, it cannot be provided. Only accessible accounts (not barred) with accountType==\\"status\\" or \\"profitAndLoss\\" are allowed.',
			),
		costAccountOngoing: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The account number to register costs for ongoing activities. If includeCostPriceInFinance is set to true, this property is required. Otherwise, it cannot be provided. Only accessible accounts (not barred) with accountType==\\"status\\" or \\"profitAndLoss\\" are allowed.',
			),
		costAccountOngoingType: z
			.number()
			.int()
			.optional()
			.describe(
				'The type of account to be used for booking the revenue from ongoing activities: - 0: Debit - 1: Credit If includeCostPriceInFinance is set to true, this property is required. Otherwise, it cannot be provided.',
			),
		costContraAccountOngoing: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The contra account number to register costs for ongoing activities. If includeCostPriceInFinance is set to true, this property is required. Otherwise, it cannot be provided. Only accessible accounts (not barred) with accountType==\\"status\\" or \\"profitAndLoss\\" are allowed.',
			),
		includeSalesPriceInFinance: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if the activity revenue is to be included in accounting or not.',
			),
		salesAccountClosed: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The account number to register revenue for closed activities. If includeSalesPriceInFinance is set to true, this property is required. Otherwise, it cannot be provided. Only accessible accounts (not barred) with accountType==\\"status\\" or \\"profitAndLoss\\" are allowed.',
			),
		salesAccountOngoing: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The account number to register revenue for ongoing activities. If includeSalesPriceInFinance is set to true, this property is required. Otherwise, it cannot be provided. Only accessible accounts (not barred) with accountType==\\"status\\" or \\"profitAndLoss\\" are allowed.',
			),
		salesAccountOngoingType: z
			.number()
			.int()
			.optional()
			.describe(
				'The type of account to be used for revenue from ongoing activities: - 0: Debit - 1: Credit If includeSalesPriceInFinance is set to true, this property is required. Otherwise, it cannot be provided.',
			),
		salesContraAccountOngoing: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The contra account number to register revenue for ongoing activities. If includeSalesPriceInFinance is set to true, this property is required. Otherwise, it cannot be provided. Only accessible accounts (not barred) with accountType==\\"status\\" or \\"profitAndLoss\\" are allowed.',
			),
	}),
	'activityGroups.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, type, includeCostPriceInFinance, costAccountClosed, costAccountOngoing, costContraAccountOngoing, includeSalesPriceInFinance, salesAccountClosed, salesAccountOngoing, salesContraAccountOngoing',
			),
	}),
	'costTypeGroups.get': z.strictObject({
		number: segment.describe('Number of the cost type group, from the list'),
	}),
	'costTypeGroups.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name',
			),
	}),
	'costTypeGroups.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name',
			),
	}),
	'costTypes.get': z.strictObject({
		number: segment.describe('Number of the cost type, from the list'),
	}),
	'costTypes.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, isBarred, lastUpdated',
			),
	}),
	'costTypes.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, isBarred, lastUpdated',
			),
	}),
	'employeeGroups.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name',
			),
	}),
	'employeeGroups.create': z.strictObject({
		number: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe('The unique number of the employee group.'),
		name: z.string().max(100).describe('The name of the employee group.'),
	}),
	'employeeGroups.update': z.strictObject({
		number: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe('The unique number of the employee group.'),
		name: z.string().max(100).describe('The name of the employee group.'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'employeeGroups.get': z.strictObject({
		number: segment.describe('Number of the employee group, from the list'),
	}),
	'employeeGroups.delete': z.strictObject({
		number: segment.describe('Number of the employee group, from the list'),
	}),
	'employeeGroups.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name',
			),
	}),
	'employees.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, groupNumber, name, isBarred, phone, email',
			),
	}),
	'employees.create': z.strictObject({
		number: z
			.number()
			.int()
			.min(0)
			.max(999999)
			.describe('The unique number of the employee.'),
		groupNumber: z
			.number()
			.int()
			.describe('The number of the employee group that the employee belongs.'),
		name: z.string().max(100).describe('The name of the employee.'),
		isBarred: z
			.boolean()
			.describe(
				'Flag indicating if the employee can be registered on or is barred.',
			),
		phone: z
			.string()
			.max(20)
			.nullable()
			.optional()
			.describe('The phone number of the employee.'),
		email: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The email address of the employee.'),
	}),
	'employees.update': z.strictObject({
		number: z
			.number()
			.int()
			.min(0)
			.max(999999)
			.describe('The unique number of the employee.'),
		groupNumber: z
			.number()
			.int()
			.describe('The number of the employee group that the employee belongs.'),
		name: z.string().max(100).describe('The name of the employee.'),
		isBarred: z
			.boolean()
			.describe(
				'Flag indicating if the employee can be registered on or is barred.',
			),
		phone: z
			.string()
			.max(20)
			.nullable()
			.optional()
			.describe('The phone number of the employee.'),
		email: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The email address of the employee.'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'employees.get': z.strictObject({
		number: segment.describe('Number of the employee, from the list'),
	}),
	'employees.delete': z.strictObject({
		number: segment.describe('Number of the employee, from the list'),
	}),
	'employees.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, groupNumber, name, isBarred, phone, email',
			),
	}),
	'mileagePrices.get': z.strictObject({
		number: segment.describe('Number of the mileage price, from the list'),
	}),
	'mileagePrices.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number',
			),
	}),
	'mileages.get': z.strictObject({
		number: segment.describe('Number of the mileage entry, from the list'),
	}),
	'mileages.delete': z.strictObject({
		number: segment.describe('Number of the mileage entry, from the list'),
	}),
	'mileages.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, projectNumber, employeeNumber, date, isApproved',
			),
	}),
	'mileages.create': z.strictObject({
		projectNumber: z
			.number()
			.int()
			.describe(
				'he number of the project that the mileage entry is to be registered on.',
			),
		employeeNumber: z
			.number()
			.int()
			.describe(
				'The number of the employee that the mileage entry is to be registered for.',
			),
		date: z.iso
			.datetime({ offset: true, local: true })
			.describe(
				'The date of the travel for which the mileage entry is created.',
			),
		distance: z
			.number()
			.describe(
				'The distance of the travel for which the mileage entry is created.',
			),
		from: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The starting place of the travel for which the mileage entry is created.',
			),
		to: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The destination of the travel for which the mileage entry is created.',
			),
	}),
	'mileages.update': z.strictObject({
		number: z
			.number()
			.int()
			.describe('The unique number of the project mileage entry'),
		projectNumber: z
			.number()
			.int()
			.describe(
				'he number of the project that the mileage entry is to be registered on.',
			),
		employeeNumber: z
			.number()
			.int()
			.describe(
				'The number of the employee that the mileage entry is to be registered for.',
			),
		date: z.iso
			.datetime({ offset: true, local: true })
			.describe(
				'The date of the travel for which the mileage entry is created.',
			),
		distance: z
			.number()
			.describe(
				'The distance of the travel for which the mileage entry is created.',
			),
		from: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The starting place of the travel for which the mileage entry is created.',
			),
		to: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The destination of the travel for which the mileage entry is created.',
			),
		isApproved: z
			.boolean()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'mileages.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, projectNumber, employeeNumber, date, isApproved',
			),
	}),
	'mileages.approve': z.strictObject({
		numbers: z
			.array(z.number().int())
			.min(1)
			.describe('The numbers of the mileage entries that are to be approved.'),
	}),
	'projectActivities.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as lastUpdated$gt:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, projectNumber, activityNumber, startDate, endDate, responsibleEmployeeNumber, completed, lastUpdated',
			),
	}),
	'projectActivities.create': z.strictObject({
		number: z
			.number()
			.int()
			.optional()
			.describe(
				'The system unique number of the project activity entry. This property is not visible in the UI.',
			),
		projectNumber: z
			.number()
			.int()
			.describe('The number of the project that the activity is linked to.'),
		activityNumber: z
			.number()
			.int()
			.describe('The number of the activity that is linked to the project.'),
		startDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe(
				'The date when time registration on the project activity starts being allowed.',
			),
		endDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe(
				'The date when time registration on the project activity stops being allowed.',
			),
		responsibleEmployeeNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the employee that is responsible for the project activity.',
			),
		completed: z
			.boolean()
			.optional()
			.describe(
				"Flag indicating if a project activity is still ongoing or if it's completed. Time registration on completed activities is not possible.",
			),
	}),
	'projectActivities.update': z.strictObject({
		number: z
			.number()
			.int()
			.describe(
				'The system unique number of the project activity entry. This property is not visible in the UI.',
			),
		projectNumber: z
			.number()
			.int()
			.describe('The number of the project that the activity is linked to.'),
		activityNumber: z
			.number()
			.int()
			.describe('The number of the activity that is linked to the project.'),
		startDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe(
				'The date when time registration on the project activity starts being allowed.',
			),
		endDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe(
				'The date when time registration on the project activity stops being allowed.',
			),
		responsibleEmployeeNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the employee that is responsible for the project activity.',
			),
		completed: z
			.boolean()
			.optional()
			.describe(
				"Flag indicating if a project activity is still ongoing or if it's completed. Time registration on completed activities is not possible.",
			),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
		lastUpdated: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
	}),
	'projectActivities.get': z.strictObject({
		number: segment.describe(
			'Number of the activity of a project, from the list',
		),
	}),
	'projectActivities.delete': z.strictObject({
		number: segment.describe(
			'Number of the activity of a project, from the list',
		),
	}),
	'projectActivities.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as lastUpdated$gt:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, projectNumber, activityNumber, startDate, endDate, responsibleEmployeeNumber, completed, lastUpdated',
			),
	}),
	'projectCustomers.get': z.strictObject({
		number: segment.describe(
			'Number of the customer with projects, from the list',
		),
	}),
	'projectCustomers.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name',
			),
	}),
	'projectCustomers.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name',
			),
	}),
	'projectEmployeeGroups.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name',
			),
	}),
	'projectEmployeeGroups.create': z.strictObject({
		number: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe('The unique number of the employee group.'),
		name: z.string().max(100).describe('The name of the employee group.'),
	}),
	'projectEmployeeGroups.update': z.strictObject({
		number: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe('The unique number of the employee group.'),
		name: z.string().max(100).describe('The name of the employee group.'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'projectEmployeeGroups.get': z.strictObject({
		number: segment.describe(
			'Number of the employee group for projects, from the list',
		),
	}),
	'projectEmployeeGroups.delete': z.strictObject({
		number: segment.describe(
			'Number of the employee group for projects, from the list',
		),
	}),
	'projectEmployeeGroups.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name',
			),
	}),
	'projectEmployees.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, groupNumber, name, isUser, userId, employeeType, canInvoice, isBarred, address, city, zipCode, cutOffDate, salesPriceBefore, salesPriceAfter, costPriceBefore, costPriceAfter',
			),
	}),
	'projectEmployees.create': z.strictObject({
		number: z
			.number()
			.int()
			.min(1)
			.max(999999)
			.describe('The unique number of the project employee.'),
		groupNumber: z
			.number()
			.int()
			.describe(
				'The number of the employee group that the employee belongs to.',
			),
		name: z.string().max(100).describe('The name of the employee.'),
		canApprove: z
			.boolean()
			.describe(
				'Flag indicating if the employee can approve entries on a project.',
			),
		canInvoice: z
			.boolean()
			.describe(
				'Flag indicating if the employee can take mileage or time entries to the invoice process.',
			),
		isBarred: z
			.boolean()
			.describe(
				'Flag indicating if the employee can be registered on or is barred.',
			),
		address: z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe('The address of the employee.'),
		city: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The city of residence of the employee.'),
		zipCode: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe("The employee's zip code."),
		cutOffDate: DAY.nullable()
			.optional()
			.describe(
				'The date when the costPriceBefore and salesPriceBefore stop having effect and get replaced with costPriceAfter and salesPriceAfter. It can be null if only salesPriceBefore should apply.',
			),
		salesPriceBefore: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The sales price that is to be applied until the CutOffDate. The employee sales price determines the sales price of a time entry, provided that there is no price set on the activity specified on the time entry.',
			),
		salesPriceAfter: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The sales price that is to be applied after the CutOffDate. The employee sales price determines the sales price of a time entry, provided that there is no price set on the activity specified on the time entry.',
			),
		costPriceBefore: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The cost price that is to be applied until the CutOffDate. The employee cost price determines the cost price of a time entry, which can be adjusted with the CostPriceMarkupPercentage set on the activity specified on the time entry.',
			),
		costPriceAfter: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The cost price that is to be applied after the CutOffDate. The employee cost price determines the cost price of a time entry, which can be adjusted with the CostPriceMarkupPercentage set on the activity specified on the time entry.',
			),
	}),
	'projectEmployees.update': z.strictObject({
		number: z
			.number()
			.int()
			.min(1)
			.max(999999)
			.describe('The unique number of the project employee.'),
		groupNumber: z
			.number()
			.int()
			.describe(
				'The number of the employee group that the employee belongs to.',
			),
		name: z.string().max(100).describe('The name of the employee.'),
		isUser: z
			.boolean()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		userId: z
			.string()
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		canApprove: z
			.boolean()
			.describe(
				'Flag indicating if the employee can approve entries on a project.',
			),
		employeeType: z
			.number()
			.int()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		canInvoice: z
			.boolean()
			.describe(
				'Flag indicating if the employee can take mileage or time entries to the invoice process.',
			),
		isBarred: z
			.boolean()
			.describe(
				'Flag indicating if the employee can be registered on or is barred.',
			),
		address: z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe('The address of the employee.'),
		city: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The city of residence of the employee.'),
		zipCode: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe("The employee's zip code."),
		cutOffDate: DAY.nullable()
			.optional()
			.describe(
				'The date when the costPriceBefore and salesPriceBefore stop having effect and get replaced with costPriceAfter and salesPriceAfter. It can be null if only salesPriceBefore should apply.',
			),
		salesPriceBefore: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The sales price that is to be applied until the CutOffDate. The employee sales price determines the sales price of a time entry, provided that there is no price set on the activity specified on the time entry.',
			),
		salesPriceAfter: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The sales price that is to be applied after the CutOffDate. The employee sales price determines the sales price of a time entry, provided that there is no price set on the activity specified on the time entry.',
			),
		costPriceBefore: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The cost price that is to be applied until the CutOffDate. The employee cost price determines the cost price of a time entry, which can be adjusted with the CostPriceMarkupPercentage set on the activity specified on the time entry.',
			),
		costPriceAfter: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The cost price that is to be applied after the CutOffDate. The employee cost price determines the cost price of a time entry, which can be adjusted with the CostPriceMarkupPercentage set on the activity specified on the time entry.',
			),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'projectEmployees.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, groupNumber, name, isUser, userId, employeeType, canInvoice, isBarred, address, city, zipCode, cutOffDate, salesPriceBefore, salesPriceAfter, costPriceBefore, costPriceAfter',
			),
	}),
	'projectEmployees.get': z.strictObject({
		number: segment.describe(
			'Number of the employee with project settings and rates, from the list',
		),
	}),
	'projectEmployees.delete': z.strictObject({
		number: segment.describe(
			'Number of the employee with project settings and rates, from the list',
		),
	}),
	'projectGroups.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, type, includeCostPriceInFinance, costAccountOngoing, costContraAccountOngoing, costAccountClosed, includeSalesPriceInFinance, salesAccountOngoing, salesContraAccountOngoing, salesAccountClosed',
			),
	}),
	'projectGroups.create': z.strictObject({
		number: z
			.number()
			.int()
			.optional()
			.describe('The unique number of the project group.'),
		name: z.string().max(100).describe('The name of the project group.'),
		type: z
			.number()
			.int()
			.describe(
				'The project group type determines whether a customer can be invoiced for the costs (time entries, mileage entries, expenses) registered on a project or not. Only projects that are part of an external, invoiceable group support billable costs. Project group types are: - 1: Internal - 2: External, invoiceable - 3: External non-invoiceable',
			),
		includeCostPriceInFinance: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if project costs are to be included in accounting or not.',
			),
		costAccountOngoingType: z
			.number()
			.int()
			.optional()
			.describe(
				'The type of account to be used for booking the revenue from ongoing projects: - 0: Debit - 1: Credit If includeCostPriceInFinance is set to true, this property is required. Otherwise, it cannot be provided.',
			),
		costAccountOngoing: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The account number to register costs for ongoing projects. If includeCostPriceInFinance is set to true, this property is required. Otherwise, it cannot be provided. Only accessible accounts (not barred) with accountType=="status" or "profitAndLoss" are allowed.',
			),
		costContraAccountOngoing: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The contra account number to register costs for ongoing projects. If includeCostPriceInFinance is set to true, this property is required. Otherwise, it cannot be provided. Only accessible accounts (not barred) with accountType=="status" or "profitAndLoss" are allowed.',
			),
		costAccountClosed: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The account number to register costs for closed projects. If includeCostPriceInFinance is set to true, this property is required. Otherwise, it cannot be provided. Only accessible accounts (not barred) with accountType=="status" or "profitAndLoss" are allowed.',
			),
		includeSalesPriceInFinance: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if the project revenue is to be included in accounting or not.',
			),
		salesAccountOngoingType: z
			.number()
			.int()
			.optional()
			.describe(
				'The type of account to be used for revenue from ongoing projects: - 0: Debit - 1: Credit If includeSalesPriceInFinance is set to true, this property is required. Otherwise, it cannot be provided.',
			),
		salesAccountOngoing: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The account number to register revenue for ongoing projects. If includeSalesPriceInFinance is set to true, this property is required. Otherwise, it cannot be provided. Only accessible accounts (not barred) with accountType=="status" or "profitAndLoss" are allowed.',
			),
		salesContraAccountOngoing: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The contra account number to register revenue for ongoing projects. If includeSalesPriceInFinance is set to true, this property is required. Otherwise, it cannot be provided. Only accessible accounts (not barred) with accountType=="status" or "profitAndLoss" are allowed.',
			),
		salesAccountClosed: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The account number to register revenue for closed projects. If includeSalesPriceInFinance is set to true, this property is required. Otherwise, it cannot be provided. Only accessible accounts (not barred) with accountType=="status" or "profitAndLoss" are allowed.',
			),
	}),
	'projectGroups.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, type, includeCostPriceInFinance, costAccountOngoing, costContraAccountOngoing, costAccountClosed, includeSalesPriceInFinance, salesAccountOngoing, salesContraAccountOngoing, salesAccountClosed',
			),
	}),
	'projectGroups.get': z.strictObject({
		number: segment.describe('Number of the project group, from the list'),
	}),
	'projects.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
	}),
	'projects.create': z.strictObject({
		number: z
			.number()
			.int()
			.min(0)
			.max(999999999)
			.optional()
			.describe(
				"The unique number of the project. If it's not provided in the POST requests, it is auto-generated.",
			),
		name: z.string().max(100).describe('The name of the project.'),
		projectGroupNumber: z
			.number()
			.int()
			.describe('The number of the project group that the project belongs to.'),
		customerNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.nullable()
			.optional()
			.describe(
				'The number of the customer that the project is assigned to. It is required if the project belongs to an external project group.',
			),
		mileage: z
			.number()
			.optional()
			.describe('The default amount of mileage for the project.'),
		isBarred: z
			.boolean()
			.optional()
			.describe(
				"Flag indicating if the project has been barred or not. Barred projects don't accept new entries.",
			),
		isMainProject: z
			.boolean()
			.optional()
			.describe(
				"Flag indicating if a project is a main project or a sub-project. Main projects are grouping of projects and can't have entries (time entries, mileage entries, expenses), only sub-projects can.",
			),
		isMileageInvoiced: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if mileage should be included on sales invoices.',
			),
		responsibleEmployeeNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the employee that is responsible for the project.',
			),
		mainProjectNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the main project that the sub-project is linked to. It can be null - sub-projects can be standalone projects, they are not necessarily linked to a main project.',
			),
		otherResponsibleEmployeeNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the second employee that is responsible for the project.',
			),
		status: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The status of a project. Project status is a separate manageable resource. It has 2 types: - 1: Quote sent - 2: Realised',
			),
		description: z
			.string()
			.max(2500)
			.nullable()
			.optional()
			.describe('Text describing the project.'),
		deliveryDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('The date when the project is to be delivered.'),
		departmentNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the department that the project is assigned to. It requires the Dimension module to be installed. agreement.get lists the modules.',
			),
		closedDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('The date when the project was closed and booked.'),
		fixedPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Fixed price agreed upon with a customer. It is not retrieved when invoicing, so it is only used for reporting.',
			),
		contactPersonId: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the customer contact that is to be used as a reference.',
			),
		deliveryLocationNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the customer delivery location to be used for the project.',
			),
		otherReference: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe(
				'A text field that can be used to save any custom reference on the project.',
			),
	}),
	'projects.update': z.strictObject({
		number: z
			.number()
			.int()
			.min(0)
			.max(999999999)
			.describe(
				"The unique number of the project. If it's not provided in the POST requests, it is auto-generated.",
			),
		name: z.string().max(100).describe('The name of the project.'),
		projectGroupNumber: z
			.number()
			.int()
			.describe('The number of the project group that the project belongs to.'),
		customerNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.nullable()
			.optional()
			.describe(
				'The number of the customer that the project is assigned to. It is required if the project belongs to an external project group.',
			),
		isClosed: z
			.boolean()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		mileage: z
			.number()
			.optional()
			.describe('The default amount of mileage for the project.'),
		isBarred: z
			.boolean()
			.optional()
			.describe(
				"Flag indicating if the project has been barred or not. Barred projects don't accept new entries.",
			),
		isMainProject: z
			.boolean()
			.optional()
			.describe(
				"Flag indicating if a project is a main project or a sub-project. Main projects are grouping of projects and can't have entries (time entries, mileage entries, expenses), only sub-projects can.",
			),
		isMileageInvoiced: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if mileage should be included on sales invoices.',
			),
		lastUpdated: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		responsibleEmployeeNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the employee that is responsible for the project.',
			),
		mainProjectNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the main project that the sub-project is linked to. It can be null - sub-projects can be standalone projects, they are not necessarily linked to a main project.',
			),
		otherResponsibleEmployeeNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the second employee that is responsible for the project.',
			),
		status: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The status of a project. Project status is a separate manageable resource. It has 2 types: - 1: Quote sent - 2: Realised',
			),
		description: z
			.string()
			.max(2500)
			.nullable()
			.optional()
			.describe('Text describing the project.'),
		deliveryDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('The date when the project is to be delivered.'),
		departmentNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the department that the project is assigned to. It requires the Dimension module to be installed. agreement.get lists the modules.',
			),
		closedDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('The date when the project was closed and booked.'),
		fixedPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Fixed price agreed upon with a customer. It is not retrieved when invoicing, so it is only used for reporting.',
			),
		costPrice: z
			.number()
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		salesPrice: z
			.number()
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		invoicedTotal: z
			.number()
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		contactPersonId: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the customer contact that is to be used as a reference.',
			),
		deliveryLocationNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the customer delivery location to be used for the project.',
			),
		otherReference: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe(
				'A text field that can be used to save any custom reference on the project.',
			),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'projects.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
	}),
	'projects.get': z.strictObject({
		number: segment.describe('Number of the project, from the list'),
	}),
	'projects.delete': z.strictObject({
		number: segment.describe('Number of the project, from the list'),
	}),
	'projects.listAllowed': z.strictObject({
		employeeNumber: z
			.number()
			.int()
			.min(1)
			.max(999999)
			.describe('The employee number.'),
	}),
	'projectStatuses.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, type, priority',
			),
	}),
	'projectStatuses.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, type, priority',
			),
	}),
	'projectStatuses.get': z.strictObject({
		number: segment.describe('Number of the project status, from the list'),
	}),
	'timeEntries.get': z.strictObject({
		number: segment.describe('Number of the time entry, from the list'),
	}),
	'timeEntries.delete': z.strictObject({
		number: segment.describe('Number of the time entry, from the list'),
	}),
	'timeEntries.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as lastUpdated$gt:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, projectNumber, activityNumber, employeeNumber, date, text, numberOfHours, isApproved, isReconciled, lastUpdated',
			),
	}),
	'timeEntries.create': z.strictObject({
		number: z
			.number()
			.int()
			.optional()
			.describe('The time entry unique identifier.'),
		projectNumber: z
			.number()
			.int()
			.describe(
				'The number of the project that the time entry is to be registered on.',
			),
		activityNumber: z
			.number()
			.int()
			.describe(
				'The number of the activity that the time entry is to be registered on.',
			),
		employeeNumber: z
			.number()
			.int()
			.describe(
				'The number of the employee that the time entry is to be registered for.',
			),
		date: z.iso
			.datetime({ offset: true, local: true })
			.describe('The date for which the time entry is registered.'),
		text: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Text description that can be used to add extra information related to the time entry.',
			),
		numberOfHours: z
			.number()
			.nullable()
			.optional()
			.describe('The number of hours reported in a time entry.'),
	}),
	'timeEntries.update': z.strictObject({
		number: z.number().int().describe('The time entry unique identifier.'),
		projectNumber: z
			.number()
			.int()
			.describe(
				'The number of the project that the time entry is to be registered on.',
			),
		activityNumber: z
			.number()
			.int()
			.describe(
				'The number of the activity that the time entry is to be registered on.',
			),
		employeeNumber: z
			.number()
			.int()
			.describe(
				'The number of the employee that the time entry is to be registered for.',
			),
		date: z.iso
			.datetime({ offset: true, local: true })
			.describe('The date for which the time entry is registered.'),
		text: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Text description that can be used to add extra information related to the time entry.',
			),
		numberOfHours: z
			.number()
			.nullable()
			.optional()
			.describe('The number of hours reported in a time entry.'),
		isApproved: z
			.boolean()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		isReconciled: z
			.boolean()
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		lastUpdated: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'timeEntries.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as lastUpdated$gt:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, projectNumber, activityNumber, employeeNumber, date, text, numberOfHours, isApproved, isReconciled, lastUpdated',
			),
	}),
	'timeEntries.approve': z.strictObject({
		numbers: z
			.array(z.number().int())
			.min(1)
			.describe('The numbers of the time entries to be approved.'),
		bookOn: z
			.number()
			.int()
			.optional()
			.describe(
				'Determines the date on which time entries should be booked during approval: - 0: EndOfMonthOrCurrentDay - end of registration month if the time entry was registered for a previous month and current day if the time entry was registered for the current month - 1: RegistrationDate - the registration day.',
			),
	}),
	'timeEntryPrices.get': z.strictObject({
		number: segment.describe(
			'Number of the price of a time entry, from the list',
		),
	}),
	'timeEntryPrices.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number',
			),
	}),
	'bookedInvoiceLines.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: documentId, number, userInterfaceNumber, productNumber, quantity, unitNetPrice, discountPercentage, departmentNumber, bookedAccount, projectCloseAccount, vatRate',
			),
	}),
	'bookedInvoiceLines.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: documentId, number, userInterfaceNumber, productNumber, quantity, unitNetPrice, discountPercentage, departmentNumber, bookedAccount, projectCloseAccount, vatRate',
			),
	}),
	'bookedInvoiceLines.get': z.strictObject({
		documentId: segment.describe('The documentId from bookedInvoiceLines.list'),
		number: segment.describe(
			'Number of the line of a booked invoice, from the list',
		),
	}),
	'bookedInvoiceLines.listOfInvoice': z.strictObject({
		documentId: segment.describe('The documentId from bookedInvoiceLines.list'),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: documentId, number, userInterfaceNumber, productNumber, quantity, unitNetPrice, discountPercentage, departmentNumber, bookedAccount, projectCloseAccount, vatRate',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending'),
	}),
	'draftInvoiceLines.get': z.strictObject({
		documentId: segment.describe(
			'The number from draftInvoices.list. Not the draftInvoiceNumber, which e-conomic shows',
		),
		number: segment.describe(
			'Number of the line of a draft invoice, from the list',
		),
	}),
	'draftInvoiceLines.delete': z.strictObject({
		documentId: segment.describe(
			'The number from draftInvoices.list. Not the draftInvoiceNumber, which e-conomic shows',
		),
		number: segment.describe(
			'Number of the line of a draft invoice, from the list',
		),
	}),
	'draftInvoiceLines.listOfInvoice': z.strictObject({
		documentId: segment.describe(
			'The number from draftInvoices.list. Not the draftInvoiceNumber, which e-conomic shows',
		),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: documentId, draftInvoiceNumber, number, userInterfaceNumber, productNumber, quantity, unitNetPrice, discountPercentage, departmentNumber, accrueStartDate, accrueEndDate',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending'),
	}),
	'draftInvoiceLines.create': z.strictObject({
		documentId: segment.describe(
			'The number from draftInvoices.list. Not the draftInvoiceNumber, which e-conomic shows',
		),
		productNumber: z
			.string()
			.max(25)
			.nullable()
			.optional()
			.describe(
				'The unique number of the product that will appear on the draft invoice line.',
			),
		description: z
			.string()
			.max(2500)
			.nullable()
			.optional()
			.describe(
				'A descriptive text associated with the draft invoice line. It can include the actual product name or any relevant note related to the specific line. The description is required when a product number is provided. In this case it should consist of the product name as you want it to be displayed on the invoice line.',
			),
		quantity: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The quantity of the product or service on the draft invoice line. Quantity and product number must be provided together: the property is required if the product number is set, and cannot be set without one.',
			),
		unitNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The unique identifier of the unit of measure applied to the draft invoice line.',
			),
		unitNetPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The price of 1 unit of the product or service on the draft invoice line, expressed in the currency of the draft invoice. Can only be set when a product number is provided.',
			),
		unitCostPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The cost price of 1 unit of the goods or services on the draft invoice line, expressed in the currency specified on the draft invoice. Can only be set when a product number is provided. On bulk creation, an omitted or zero value is populated from the cost price of the product; on single creation and update the value is used as-is.',
			),
		discountPercentage: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The discount applied to the draft invoice line, expressed as a percentage.',
			),
		recommendedPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The recommended cost price for 1 unit of the product or service on the draft invoice line, expressed in the currency specified on the draft invoice. For lines with a product number the value is recalculated on update (quantity multiplied by the recommended price of the product), overwriting any supplied value; for lines without a product it is set to 0.',
			),
		departmentNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of a department which can be set on the draft invoice line. It requires the Dimension module to be installed. agreement.get lists the modules.',
			),
		quantity2: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The secondary quantity of the product on the draft invoice line. It requires the Dimension module to be installed. agreement.get lists the modules.',
			),
		unit2Number: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The unique identifier of the second unit. It requires the Dimension module to be installed. agreement.get lists the modules.',
			),
		accrue: z
			.boolean()
			.optional()
			.describe(
				'Accrual is used to allocate costs and/or revenues over several periods. If true, the invoice is to be booked on the accruals account. It requires the Accruals module to be installed. agreement.get lists the modules.',
			),
		accrueStartDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe(
				'The start date for the accrual. Required when accrue is true, and must be before the accrual end date. It requires the Accruals module to be installed. agreement.get lists the modules.',
			),
		accrueEndDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe(
				'The end date for the accrual. Required when accrue is true. It requires the Accruals module to be installed. agreement.get lists the modules.',
			),
	}),
	'draftInvoiceLines.update': z.strictObject({
		documentId: segment.describe(
			'The number from draftInvoices.list. Not the draftInvoiceNumber, which e-conomic shows',
		),
		draftInvoiceNumber: z
			.number()
			.int()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		number: z
			.number()
			.int()
			.describe(
				'The unique number of the draft invoice line. Ignored for POST requests. For PUT requests it identifies the line to update and must match an existing line.',
			),
		userInterfaceNumber: z
			.number()
			.int()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		productNumber: z
			.string()
			.max(25)
			.nullable()
			.optional()
			.describe(
				'The unique number of the product that will appear on the draft invoice line.',
			),
		description: z
			.string()
			.max(2500)
			.nullable()
			.optional()
			.describe(
				'A descriptive text associated with the draft invoice line. It can include the actual product name or any relevant note related to the specific line. The description is required when a product number is provided. In this case it should consist of the product name as you want it to be displayed on the invoice line.',
			),
		quantity: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The quantity of the product or service on the draft invoice line. Quantity and product number must be provided together: the property is required if the product number is set, and cannot be set without one.',
			),
		unitNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The unique identifier of the unit of measure applied to the draft invoice line.',
			),
		unitNetPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The price of 1 unit of the product or service on the draft invoice line, expressed in the currency of the draft invoice. Can only be set when a product number is provided.',
			),
		unitCostPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The cost price of 1 unit of the goods or services on the draft invoice line, expressed in the currency specified on the draft invoice. Can only be set when a product number is provided. On bulk creation, an omitted or zero value is populated from the cost price of the product; on single creation and update the value is used as-is.',
			),
		discountPercentage: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The discount applied to the draft invoice line, expressed as a percentage.',
			),
		recommendedPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The recommended cost price for 1 unit of the product or service on the draft invoice line, expressed in the currency specified on the draft invoice. For lines with a product number the value is recalculated on update (quantity multiplied by the recommended price of the product), overwriting any supplied value; for lines without a product it is set to 0.',
			),
		departmentNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of a department which can be set on the draft invoice line. It requires the Dimension module to be installed. agreement.get lists the modules.',
			),
		quantity2: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The secondary quantity of the product on the draft invoice line. It requires the Dimension module to be installed. agreement.get lists the modules.',
			),
		unit2Number: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The unique identifier of the second unit. It requires the Dimension module to be installed. agreement.get lists the modules.',
			),
		accrue: z
			.boolean()
			.optional()
			.describe(
				'Accrual is used to allocate costs and/or revenues over several periods. If true, the invoice is to be booked on the accruals account. It requires the Accruals module to be installed. agreement.get lists the modules.',
			),
		accrueStartDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe(
				'The start date for the accrual. Required when accrue is true, and must be before the accrual end date. It requires the Accruals module to be installed. agreement.get lists the modules.',
			),
		accrueEndDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe(
				'The end date for the accrual. Required when accrue is true. It requires the Accruals module to be installed. agreement.get lists the modules.',
			),
		marginInBaseCurrency: z
			.number()
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		marginPercentage: z
			.number()
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		totalNetAmount: z
			.number()
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'draftInvoiceLines.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: documentId, draftInvoiceNumber, number, userInterfaceNumber, productNumber, quantity, unitNetPrice, discountPercentage, departmentNumber, accrueStartDate, accrueEndDate',
			),
	}),
	'draftInvoiceLines.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: documentId, draftInvoiceNumber, number, userInterfaceNumber, productNumber, quantity, unitNetPrice, discountPercentage, departmentNumber, accrueStartDate, accrueEndDate',
			),
	}),
	'draftInvoiceLines.createMany': z.strictObject({
		documentId: segment.describe(
			'The number from draftInvoices.list. Not the draftInvoiceNumber, which e-conomic shows',
		),
		lines: z
			.array(draftInvoiceLine2Input)
			.min(1)
			.max(100)
			.describe(
				'The draft invoice lines to create, at most 100 per request. The lines are created atomically: if any line fails validation, no lines are created. The response contains the assigned line numbers in the same order as the request.',
			),
	}),
	'draftInvoices.get': z.strictObject({
		number: segment.describe('Number of the draft invoice, from the list'),
	}),
	'draftInvoices.update': z.strictObject({
		number: segment.describe('Number of the draft invoice, from the list'),
		draftInvoiceNumber: z
			.number()
			.int()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		customerNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'Identifier for the customer the draft invoice belongs to. Must reference an existing customer that is not barred.',
			),
		customerName: z
			.string()
			.max(255)
			.describe(
				'The name of the customer as it will appear on the draft invoice.',
			),
		date: z.iso
			.datetime({ offset: true, local: true })
			.describe(
				'The date of the draft invoice. Used when calculating the due date and when looking up the exchange rate for the currency of the draft invoice.',
			),
		currencyCode: z
			.string()
			.max(3)
			.describe(
				'ISO 4217 currency code of the draft invoice, e.g. DKK or EUR.',
			),
		lastUpdated: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		layoutNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'Identifier for the layout group the draft invoice is using. Must reference a layout that exists on the agreement.',
			),
		termOfPaymentNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'Identifier for the payment term the draft invoice is using. The due date is calculated from the type of the payment term and the date of the draft invoice.',
			),
		dueDate: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		vatZoneNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'Identifier for the VAT zone the draft invoice is using. Must reference an existing VAT zone. Determines whether the amounts include VAT (isVatIncluded) when the draft invoice is created.',
			),
		isVatIncluded: z
			.boolean()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		amountInBaseCurrency: z
			.number()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		amount: z
			.number()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		vatAmount: z
			.number()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		roundingAmount: z
			.number()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		projectNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe(
				'The number of the project to which the Draft Invoice belongs. Access to Project Module required to use this property.',
			),
		customerAddress: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'The street address of the customer as it will appear on the draft invoice.',
			),
		customerPostalCode: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe(
				'The postal code of the customer as it will appear on the draft invoice.',
			),
		customerCity: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe(
				'The city of the customer as it will appear on the draft invoice.',
			),
		customerCountry: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe(
				'The country of the customer as it will appear on the draft invoice.',
			),
		otherReference: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe(
				"An additional reference text displayed on the draft invoice, e.g. the customer's purchase order number.",
			),
		heading: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe('An optional heading displayed on the draft invoice.'),
		textLine1: z
			.string()
			.max(1000)
			.nullable()
			.optional()
			.describe(
				'The first free-form text block displayed on the draft invoice.',
			),
		textLine2: z
			.string()
			.max(1000)
			.nullable()
			.optional()
			.describe(
				'The second free-form text block displayed on the draft invoice.',
			),
		ourReferenceNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe(
				"The employee number of the employee who is the reference for the draft invoice ('our reference'). Must reference an existing employee that is not barred.",
			),
		deliveryLocationNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe(
				"The number of the customer's delivery location used on the draft invoice. Must reference an existing delivery location for the customer.",
			),
		deliveryAddress: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The street address of the place of delivery.'),
		deliveryPostalCode: z
			.string()
			.max(30)
			.nullable()
			.optional()
			.describe('The postal code of the place of delivery.'),
		deliveryCity: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The city of the place of delivery.'),
		deliveryCountry: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The country of the place of delivery.'),
		deliveryTerms: z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe(
				"The delivery terms displayed on the draft invoice, e.g. 'FOB'.",
			),
		deliveryDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('The date of delivery displayed on the draft invoice.'),
		attentionNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe(
				'The customer contact number of the person the draft invoice is addressed to (attention). Must reference an active contact for the customer.',
			),
		yourReferenceNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe(
				"The customer contact number of the customer's reference person ('your reference'). Must reference an active contact for the customer.",
			),
		ourReference2Number: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe(
				"The employee number of the secondary employee reference on the draft invoice ('our reference 2'). Must reference an existing employee that is not barred.",
			),
		debtorEan: z
			.string()
			.max(13)
			.nullable()
			.optional()
			.describe(
				'The EAN/GLN number used when sending the invoice electronically to the customer (NemHandel).',
			),
		publicEntryNumber: z
			.string()
			.max(30)
			.nullable()
			.optional()
			.describe(
				'The order or requisition reference required by some public-sector customers when the invoice is sent electronically.',
			),
		totalCostPriceInBaseCurrency: z
			.number()
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		exchangeRate: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The exchange rate between the currency of the draft invoice and the base currency of the agreement, scaled by 100 (100 = 1:1). When omitted at creation, the rate registered for the currency on the date of the draft invoice is used. Used when deriving the base currency amounts.',
			),
		cvr: z
			.string()
			.max(40)
			.nullable()
			.optional()
			.describe(
				'The CVR (company registration) number of the customer on the draft invoice. When omitted at creation, it is copied from the customer.',
			),
		pNr: z
			.string()
			.max(40)
			.nullable()
			.optional()
			.describe(
				'The P-number (production unit number) of the customer on the draft invoice. When omitted at creation, it is copied from the customer.',
			),
		nemHandelReceiverType: z
			.number()
			.int()
			.min(0)
			.max(4)
			.nullable()
			.optional()
			.describe(
				'How the customer receives electronic invoices (NemHandel): 0 = EAN number, 1 = CVR number, 2 = P-number, 3 = MobilePay, 4 = Peppol.',
			),
		debitorMobilePhone: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The mobile phone number of the customer.'),
		externalId: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe(
				'An optional free-text identifier of your own choosing, e.g. an id from an external system. It is stored as-is, is not required to be unique, and is preserved on the booked invoice when the draft is booked.',
			),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'draftInvoices.delete': z.strictObject({
		number: segment.describe('Number of the draft invoice, from the list'),
	}),
	'draftInvoices.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as lastUpdated$gt:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
	}),
	'draftInvoices.create': z.strictObject({
		customerNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'Identifier for the customer the draft invoice belongs to. Must reference an existing customer that is not barred.',
			),
		customerName: z
			.string()
			.max(255)
			.describe(
				'The name of the customer as it will appear on the draft invoice.',
			),
		date: z.iso
			.datetime({ offset: true, local: true })
			.describe(
				'The date of the draft invoice. Used when calculating the due date and when looking up the exchange rate for the currency of the draft invoice.',
			),
		currencyCode: z
			.string()
			.max(3)
			.describe(
				'ISO 4217 currency code of the draft invoice, e.g. DKK or EUR.',
			),
		layoutNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'Identifier for the layout group the draft invoice is using. Must reference a layout that exists on the agreement.',
			),
		termOfPaymentNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'Identifier for the payment term the draft invoice is using. The due date is calculated from the type of the payment term and the date of the draft invoice.',
			),
		vatZoneNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.describe(
				'Identifier for the VAT zone the draft invoice is using. Must reference an existing VAT zone. Determines whether the amounts include VAT (isVatIncluded) when the draft invoice is created.',
			),
		projectNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe(
				'The number of the project to which the Draft Invoice belongs. Access to Project Module required to use this property.',
			),
		customerAddress: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'The street address of the customer as it will appear on the draft invoice.',
			),
		customerPostalCode: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe(
				'The postal code of the customer as it will appear on the draft invoice.',
			),
		customerCity: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe(
				'The city of the customer as it will appear on the draft invoice.',
			),
		customerCountry: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe(
				'The country of the customer as it will appear on the draft invoice.',
			),
		otherReference: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe(
				"An additional reference text displayed on the draft invoice, e.g. the customer's purchase order number.",
			),
		heading: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe('An optional heading displayed on the draft invoice.'),
		textLine1: z
			.string()
			.max(1000)
			.nullable()
			.optional()
			.describe(
				'The first free-form text block displayed on the draft invoice.',
			),
		textLine2: z
			.string()
			.max(1000)
			.nullable()
			.optional()
			.describe(
				'The second free-form text block displayed on the draft invoice.',
			),
		ourReferenceNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe(
				"The employee number of the employee who is the reference for the draft invoice ('our reference'). Must reference an existing employee that is not barred.",
			),
		deliveryLocationNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe(
				"The number of the customer's delivery location used on the draft invoice. Must reference an existing delivery location for the customer.",
			),
		deliveryAddress: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The street address of the place of delivery.'),
		deliveryPostalCode: z
			.string()
			.max(30)
			.nullable()
			.optional()
			.describe('The postal code of the place of delivery.'),
		deliveryCity: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The city of the place of delivery.'),
		deliveryCountry: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The country of the place of delivery.'),
		deliveryTerms: z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe(
				"The delivery terms displayed on the draft invoice, e.g. 'FOB'.",
			),
		deliveryDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('The date of delivery displayed on the draft invoice.'),
		attentionNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe(
				'The customer contact number of the person the draft invoice is addressed to (attention). Must reference an active contact for the customer.',
			),
		yourReferenceNumber: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe(
				"The customer contact number of the customer's reference person ('your reference'). Must reference an active contact for the customer.",
			),
		ourReference2Number: z
			.number()
			.int()
			.min(1)
			.max(2147483647)
			.nullable()
			.optional()
			.describe(
				"The employee number of the secondary employee reference on the draft invoice ('our reference 2'). Must reference an existing employee that is not barred.",
			),
		debtorEan: z
			.string()
			.max(13)
			.nullable()
			.optional()
			.describe(
				'The EAN/GLN number used when sending the invoice electronically to the customer (NemHandel).',
			),
		publicEntryNumber: z
			.string()
			.max(30)
			.nullable()
			.optional()
			.describe(
				'The order or requisition reference required by some public-sector customers when the invoice is sent electronically.',
			),
		exchangeRate: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The exchange rate between the currency of the draft invoice and the base currency of the agreement, scaled by 100 (100 = 1:1). When omitted at creation, the rate registered for the currency on the date of the draft invoice is used. Used when deriving the base currency amounts.',
			),
		cvr: z
			.string()
			.max(40)
			.nullable()
			.optional()
			.describe(
				'The CVR (company registration) number of the customer on the draft invoice. When omitted at creation, it is copied from the customer.',
			),
		pNr: z
			.string()
			.max(40)
			.nullable()
			.optional()
			.describe(
				'The P-number (production unit number) of the customer on the draft invoice. When omitted at creation, it is copied from the customer.',
			),
		nemHandelReceiverType: z
			.number()
			.int()
			.min(0)
			.max(4)
			.nullable()
			.optional()
			.describe(
				'How the customer receives electronic invoices (NemHandel): 0 = EAN number, 1 = CVR number, 2 = P-number, 3 = MobilePay, 4 = Peppol.',
			),
		debitorMobilePhone: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The mobile phone number of the customer.'),
		externalId: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe(
				'An optional free-text identifier of your own choosing, e.g. an id from an external system. It is stored as-is, is not required to be unique, and is preserved on the booked invoice when the draft is booked.',
			),
	}),
	'draftInvoices.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as lastUpdated$gt:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
	}),
	'draftInvoices.setSensitiveData': z.strictObject({
		draftInvoiceNumber: segment.describe('Draft invoice number'),
		sensitivityLevel: z
			.number()
			.int()
			.min(0)
			.max(2)
			.nullable()
			.optional()
			.describe(
				'Sensitivity level for electronic invoicing: 0 = None, 1 = Common information, 2 = Sensitive information. Write-only; never returned by the API. The request replaces the stored values: omitting this property clears the stored sensitivity level.',
			),
		serviceRecipientCpr: z
			.string()
			.min(10)
			.max(11)
			.nullable()
			.optional()
			.describe(
				'CPR number of the service recipient (NemHandel). Allowed formats: 1234567890 or 123456-1234. Write-only; never returned by the API. Encrypted at rest. The request replaces the stored values: omitting this property erases the stored CPR number.',
			),
	}),
	'orderLines.list': z.strictObject({
		documentStatus: z
			.enum(['drafts', 'sent', 'archived'])
			.describe('Status of the documents'),
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: documentId, orderNumber, number, userInterfaceNumber, productNumber, discountPercentage, departmentNumber',
			),
	}),
	'orderLines.count': z.strictObject({
		documentStatus: z
			.enum(['drafts', 'sent', 'archived'])
			.describe('Status of the documents'),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: documentId, orderNumber, number, userInterfaceNumber, productNumber, discountPercentage, departmentNumber',
			),
	}),
	'orderLines.get': z.strictObject({
		documentId: segment.describe(
			'The documentId from orderLines.list. Not the number of the order',
		),
		number: segment.describe('Number of the line of an order, from the list'),
		documentStatus: z
			.enum(['drafts', 'sent', 'archived'])
			.describe('Status of the documents'),
	}),
	'orderLines.listOfOrder': z.strictObject({
		documentId: segment.describe(
			'The documentId from orderLines.list. Not the number of the order',
		),
		documentStatus: z
			.enum(['drafts', 'sent', 'archived'])
			.describe('Status of the documents'),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: documentId, orderNumber, number, userInterfaceNumber, productNumber, discountPercentage, departmentNumber',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending'),
	}),
	'quoteLines.list': z.strictObject({
		documentStatus: z
			.enum(['drafts', 'sent', 'archived'])
			.describe('Status of the documents'),
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: documentId, quoteNumber, number, userInterfaceNumber, productNumber, discountPercentage, departmentNumber',
			),
	}),
	'quoteLines.count': z.strictObject({
		documentStatus: z
			.enum(['drafts', 'sent', 'archived'])
			.describe('Status of the documents'),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: documentId, quoteNumber, number, userInterfaceNumber, productNumber, discountPercentage, departmentNumber',
			),
	}),
	'quoteLines.get': z.strictObject({
		documentId: segment.describe(
			'The documentId from quoteLines.list. Not the number of the quote',
		),
		number: segment.describe('Number of the line of a quote, from the list'),
		documentStatus: z
			.enum(['drafts', 'sent', 'archived'])
			.describe('Status of the documents'),
	}),
	'quoteLines.listOfQuote': z.strictObject({
		documentId: segment.describe(
			'The documentId from quoteLines.list. Not the number of the quote',
		),
		documentStatus: z
			.enum(['drafts', 'sent', 'archived'])
			.describe('Status of the documents'),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: documentId, quoteNumber, number, userInterfaceNumber, productNumber, discountPercentage, departmentNumber',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending'),
	}),
	'subscribers.get': z.strictObject({
		number: segment.describe('Number of the subscriber, from the list'),
	}),
	'subscribers.delete': z.strictObject({
		number: segment.describe('Number of the subscriber, from the list'),
	}),
	'subscribers.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as lastUpdated$gt:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, subscriptionNumber, customerNumber, startDate, endDate, discountPercentage, quantityFactor, priceFactor, expiryDate, projectNumber, departmentNumber, bookedInvoiceId, draftDocumentId, extraTextForInvoice, lastUpdated',
			),
	}),
	'subscribers.create': z.strictObject({
		number: z
			.number()
			.int()
			.optional()
			.describe('The unique number of the subscriber'),
		subscriptionNumber: z
			.number()
			.int()
			.describe('The subscription that the subscriber is linked to.'),
		customerNumber: z
			.number()
			.int()
			.describe(
				'The customer who is to receive the invoices/orders generated through the subscription.',
			),
		yourRef: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the customer contact that is referenced as a contact person for the subscriber',
			),
		otherRef: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe(
				'A text field that can be used to save any custom reference on the invoice/order.',
			),
		startDate: DAY.describe(
			'The first day of the period for which the customer will be invoiced. For example if a subscriber has a Youtube subscription starting with 21.04.2023, 21.04.2023 needs to be set as start date.',
		),
		endDate: DAY.describe(
			'The last day of the period that will appear on the invoice.',
		),
		specialPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The custom price to be applied to all the products that the subscriber is invoiced for through the subscription. It overwrites any special price set on the product.',
			),
		discountPercentage: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The discount to be applied to all the products that the subscriber is invoiced for through the subscription. It can be combined with special price - if both are set, the final price will be the special price minus discount.',
			),
		discountExpiryDate: DAY.nullable()
			.optional()
			.describe('The last day when the discount is to be applied.'),
		quantityFactor: z
			.number()
			.nullable()
			.optional()
			.describe(
				'It helps adjust the quantity set on the linked products. For example if the quantity set on the linked product is 2 and the customer wants 6, the quantity factor needs to be 3.',
			),
		priceFactor: z
			.number()
			.nullable()
			.optional()
			.describe(
				'It helps adjust the price set on the products by a certain percentage. The default value is 1 (no adjustment needed), but if you want to increase the final price by 10%, price factor = 1.10.',
			),
		registrationDate: DAY.nullable()
			.optional()
			.describe('The date when the subscriber was registered.'),
		expiryDate: DAY.nullable()
			.optional()
			.describe(
				"The last day for which the subscriber can be invoiced. Not to be mistaken for end date: end date is the last day of the interval on one invoice, but the subscriber can receive a new invoice for the next interval. After the expiry date however, the subscriber can't receive any new invoices. End date can never be after the expiry date.",
			),
		projectNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the project for which invoices/orders are generated. It can only be set on subscribers for subscription without accruals. Please make sure to specify a project linked to the same customer as the subscriber. It requires the Projects module to be installed. agreement.get lists the modules.',
			),
		departmentNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the department for which invoices are generated. It requires the Dimension module to be installed. agreement.get lists the modules.',
			),
		extraTextForInvoice: z
			.string()
			.max(1000)
			.nullable()
			.optional()
			.describe(
				'Extra information that can be added as a top line on invoices/orders - just above the subscription name if the addName is true.',
			),
		comments: z
			.string()
			.max(500)
			.nullable()
			.optional()
			.describe(
				'Extra information about the subscription/customer that will not be shown on invoices/orders.',
			),
	}),
	'subscribers.update': z.strictObject({
		number: z.number().int().describe('The unique number of the subscriber'),
		subscriptionNumber: z
			.number()
			.int()
			.describe('The subscription that the subscriber is linked to.'),
		customerNumber: z
			.number()
			.int()
			.describe(
				'The customer who is to receive the invoices/orders generated through the subscription.',
			),
		yourRef: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the customer contact that is referenced as a contact person for the subscriber',
			),
		otherRef: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe(
				'A text field that can be used to save any custom reference on the invoice/order.',
			),
		startDate: DAY.describe(
			'The first day of the period for which the customer will be invoiced. For example if a subscriber has a Youtube subscription starting with 21.04.2023, 21.04.2023 needs to be set as start date.',
		),
		endDate: DAY.describe(
			'The last day of the period that will appear on the invoice.',
		),
		specialPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The custom price to be applied to all the products that the subscriber is invoiced for through the subscription. It overwrites any special price set on the product.',
			),
		discountPercentage: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The discount to be applied to all the products that the subscriber is invoiced for through the subscription. It can be combined with special price - if both are set, the final price will be the special price minus discount.',
			),
		discountExpiryDate: DAY.nullable()
			.optional()
			.describe('The last day when the discount is to be applied.'),
		quantityFactor: z
			.number()
			.nullable()
			.optional()
			.describe(
				'It helps adjust the quantity set on the linked products. For example if the quantity set on the linked product is 2 and the customer wants 6, the quantity factor needs to be 3.',
			),
		priceFactor: z
			.number()
			.nullable()
			.optional()
			.describe(
				'It helps adjust the price set on the products by a certain percentage. The default value is 1 (no adjustment needed), but if you want to increase the final price by 10%, price factor = 1.10.',
			),
		registrationDate: DAY.nullable()
			.optional()
			.describe('The date when the subscriber was registered.'),
		expiryDate: DAY.nullable()
			.optional()
			.describe(
				"The last day for which the subscriber can be invoiced. Not to be mistaken for end date: end date is the last day of the interval on one invoice, but the subscriber can receive a new invoice for the next interval. After the expiry date however, the subscriber can't receive any new invoices. End date can never be after the expiry date.",
			),
		projectNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the project for which invoices/orders are generated. It can only be set on subscribers for subscription without accruals. Please make sure to specify a project linked to the same customer as the subscriber. It requires the Projects module to be installed. agreement.get lists the modules.',
			),
		departmentNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the department for which invoices are generated. It requires the Dimension module to be installed. agreement.get lists the modules.',
			),
		bookedInvoiceId: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		draftDocumentId: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		extraTextForInvoice: z
			.string()
			.max(1000)
			.nullable()
			.optional()
			.describe(
				'Extra information that can be added as a top line on invoices/orders - just above the subscription name if the addName is true.',
			),
		comments: z
			.string()
			.max(500)
			.nullable()
			.optional()
			.describe(
				'Extra information about the subscription/customer that will not be shown on invoices/orders.',
			),
		lastUpdated: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'subscribers.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as lastUpdated$gt:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, subscriptionNumber, customerNumber, startDate, endDate, discountPercentage, quantityFactor, priceFactor, expiryDate, projectNumber, departmentNumber, bookedInvoiceId, draftDocumentId, extraTextForInvoice, lastUpdated',
			),
	}),
	'subscriptionLines.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, subscriptionNumber, productNumber, description, departmentNumber',
			),
	}),
	'subscriptionLines.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, subscriptionNumber, productNumber, description, departmentNumber',
			),
	}),
	'subscriptionLines.get': z.strictObject({
		subscriptionNumber: segment.describe('Subscription number'),
		number: segment.describe(
			'Number of the line of a subscription, from the list',
		),
	}),
	'subscriptionLines.delete': z.strictObject({
		subscriptionNumber: segment.describe('Subscription number'),
		number: segment.describe(
			'Number of the line of a subscription, from the list',
		),
	}),
	'subscriptionLines.listOfSubscription': z.strictObject({
		subscriptionNumber: segment.describe('Subscription number'),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, subscriptionNumber, productNumber, description, departmentNumber',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending'),
	}),
	'subscriptionLines.create': z.strictObject({
		subscriptionNumber: segment.describe('Subscription number'),
		number: z
			.number()
			.int()
			.optional()
			.describe('The unique number of the subscription line'),
		productNumber: z
			.string()
			.max(25)
			.nullable()
			.optional()
			.describe(
				'The unique number of the product that will appear on the invoice/order line.',
			),
		description: z
			.string()
			.max(2500)
			.nullable()
			.optional()
			.describe(
				'A descriptive text associated with the invoice/order line. It can include the actual product name or any relevant note related to the specific line. The line description is required when the product number is provided. In this case it should consist of the product name as you want it to be displayed on the subscription line.',
			),
		quantity: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The quantity of the product or service specified on the subscription line. The property is required if the product number is set.',
			),
		specialPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Custom price to be applied to the product on the invoices/orders created through subscription.',
			),
		departmentNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the department to be set on the invoices/orders generated through subscription. It requires the Dimension module to be installed. agreement.get lists the modules.',
			),
	}),
	'subscriptionLines.update': z.strictObject({
		subscriptionNumber: segment.describe('Subscription number'),
		number: z
			.number()
			.int()
			.describe('The unique number of the subscription line'),
		productNumber: z
			.string()
			.max(25)
			.nullable()
			.optional()
			.describe(
				'The unique number of the product that will appear on the invoice/order line.',
			),
		description: z
			.string()
			.max(2500)
			.nullable()
			.optional()
			.describe(
				'A descriptive text associated with the invoice/order line. It can include the actual product name or any relevant note related to the specific line. The line description is required when the product number is provided. In this case it should consist of the product name as you want it to be displayed on the subscription line.',
			),
		quantity: z
			.number()
			.nullable()
			.optional()
			.describe(
				'The quantity of the product or service specified on the subscription line. The property is required if the product number is set.',
			),
		specialPrice: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Custom price to be applied to the product on the invoices/orders created through subscription.',
			),
		departmentNumber: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				'The number of the department to be set on the invoices/orders generated through subscription. It requires the Dimension module to be installed. agreement.get lists the modules.',
			),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'subscriptions.get': z.strictObject({
		number: segment.describe('Number of the subscription, from the list'),
	}),
	'subscriptions.delete': z.strictObject({
		number: segment.describe('Number of the subscription, from the list'),
	}),
	'subscriptions.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, isBarred, lastUpdated',
			),
	}),
	'subscriptions.create': z.strictObject({
		number: z
			.number()
			.int()
			.optional()
			.describe('The unique number of the subscription.'),
		name: z
			.string()
			.max(50)
			.describe('The subscription name, e.g. Family plan, 1 year.'),
		description: z
			.string()
			.max(500)
			.nullable()
			.optional()
			.describe(
				'Short text describing the subscription. It is not shown on the invoice/order created through the subscription.',
			),
		interval: z
			.number()
			.int()
			.describe(
				'The period for which the customer is charged through one invoice. For example If the interval is 2 months and start date on subscriber is 01.04.2023, the end date will be 31.05.2023.',
			),
		isCalendarBased: z
			.boolean()
			.optional()
			.describe(
				'If set to true, the end date will be based on the year calendar, instead of the addition of an exact interval to the start date. e.g. For a 2- year subscription with calendar basis, if start date on subscriber is 21.04.2023, the end date will be 31.12.2024, the last day of the second year.',
			),
		collection: z
			.number()
			.int()
			.describe(
				'Determines whether the amount should be collected for an entire period or just for a part of it. - 0: full - 1: proportional If collection is full, customers are charged for an entire period, even if the subscription was created in the middle of a subscription period.',
			),
		includeName: z
			.boolean()
			.optional()
			.describe(
				'If true, an empty line with just the subscription name will be added to the invoice/order',
			),
		includePeriod: z
			.boolean()
			.optional()
			.describe(
				'If true, an empty line with just the subscription period will be added to the invoice/order. If both IncludeName and IncludePeriod are true, a single line containing the subscription name and the subscription period will be added.',
			),
		allowMoreThanOnePerCustomer: z
			.boolean()
			.optional()
			.describe(
				'If true, several subscribers with the same customer number can be created.',
			),
		accrue: z
			.boolean()
			.optional()
			.describe(
				'Accrual is used to allocate costs and/or revenues over several periods. If true, the invoice/order created through the subscription is to be booked on the accruals account. It requires the Accruals module to be installed. agreement.get lists the modules.',
			),
		isBarred: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if a subscription is barred or not. Barred subscriptions are excluded from batch runs',
			),
	}),
	'subscriptions.update': z.strictObject({
		number: z.number().int().describe('The unique number of the subscription.'),
		name: z
			.string()
			.max(50)
			.describe('The subscription name, e.g. Family plan, 1 year.'),
		description: z
			.string()
			.max(500)
			.nullable()
			.optional()
			.describe(
				'Short text describing the subscription. It is not shown on the invoice/order created through the subscription.',
			),
		interval: z
			.number()
			.int()
			.describe(
				'The period for which the customer is charged through one invoice. For example If the interval is 2 months and start date on subscriber is 01.04.2023, the end date will be 31.05.2023.',
			),
		isCalendarBased: z
			.boolean()
			.optional()
			.describe(
				'If set to true, the end date will be based on the year calendar, instead of the addition of an exact interval to the start date. e.g. For a 2- year subscription with calendar basis, if start date on subscriber is 21.04.2023, the end date will be 31.12.2024, the last day of the second year.',
			),
		collection: z
			.number()
			.int()
			.describe(
				'Determines whether the amount should be collected for an entire period or just for a part of it. - 0: full - 1: proportional If collection is full, customers are charged for an entire period, even if the subscription was created in the middle of a subscription period.',
			),
		includeName: z
			.boolean()
			.optional()
			.describe(
				'If true, an empty line with just the subscription name will be added to the invoice/order',
			),
		includePeriod: z
			.boolean()
			.optional()
			.describe(
				'If true, an empty line with just the subscription period will be added to the invoice/order. If both IncludeName and IncludePeriod are true, a single line containing the subscription name and the subscription period will be added.',
			),
		allowMoreThanOnePerCustomer: z
			.boolean()
			.optional()
			.describe(
				'If true, several subscribers with the same customer number can be created.',
			),
		accrue: z
			.boolean()
			.optional()
			.describe(
				'Accrual is used to allocate costs and/or revenues over several periods. If true, the invoice/order created through the subscription is to be booked on the accruals account. It requires the Accruals module to be installed. agreement.get lists the modules.',
			),
		isBarred: z
			.boolean()
			.optional()
			.describe(
				'Flag indicating if a subscription is barred or not. Barred subscriptions are excluded from batch runs',
			),
		lastUpdated: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'subscriptions.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as number$gt:10. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, isBarred, lastUpdated',
			),
	}),
	'supplierContacts.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, supplierNumber, userInterfaceNumber, name, email, lastUpdated, isDeleted, active',
			),
	}),
	'supplierContacts.create': z.strictObject({
		supplierNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe(
				'The unique number of the supplier that the contact is linked to.',
			),
		name: z.string().max(255).describe('The name of the supplier contact.'),
		email: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The supplier contact e-mail address.'),
		phone: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The supplier contact phone number.'),
		notes: z
			.string()
			.max(2000)
			.nullable()
			.optional()
			.describe('Any extra information related to the supplier contact.'),
	}),
	'supplierContacts.update': z.strictObject({
		number: z
			.number()
			.int()
			.describe('The unique number of the supplier contact.'),
		supplierNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe(
				'The unique number of the supplier that the contact is linked to.',
			),
		userInterfaceNumber: z
			.number()
			.int()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		name: z.string().max(255).describe('The name of the supplier contact.'),
		email: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe('The supplier contact e-mail address.'),
		phone: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('The supplier contact phone number.'),
		notes: z
			.string()
			.max(2000)
			.nullable()
			.optional()
			.describe('Any extra information related to the supplier contact.'),
		lastUpdated: z.iso
			.datetime({ offset: true, local: true })
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
		isDeleted: z
			.boolean()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		active: z
			.boolean()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
	}),
	'supplierContacts.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, supplierNumber, userInterfaceNumber, name, email, lastUpdated, isDeleted, active',
			),
	}),
	'supplierContacts.get': z.strictObject({
		number: segment.describe(
			'Number of the contact of a supplier, from the list',
		),
	}),
	'supplierContacts.delete': z.strictObject({
		number: segment.describe(
			'Number of the contact of a supplier, from the list',
		),
	}),
	'supplierGroups.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, accountNumber',
			),
	}),
	'supplierGroups.create': z.strictObject({
		number: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe('The unique number of the supplier group.'),
		name: z.string().max(50).describe('The name of the supplier group.'),
		accountNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe(
				'The unique number of the account that the group is linked to.',
			),
	}),
	'supplierGroups.update': z.strictObject({
		number: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe('The unique number of the supplier group.'),
		name: z.string().max(50).describe('The name of the supplier group.'),
		accountNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.describe(
				'The unique number of the account that the group is linked to.',
			),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'supplierGroups.count': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: number, name, accountNumber',
			),
	}),
	'supplierGroups.get': z.strictObject({
		number: segment.describe('Number of the supplier group, from the list'),
	}),
	'supplierGroups.delete': z.strictObject({
		number: segment.describe('Number of the supplier group, from the list'),
	}),
	'webhooks.listEventTypes': z.strictObject({}),
	'webhooks.get': z.strictObject({
		eventType: segment.describe(
			'Name of the event, from webhooks.listEventTypes',
		),
	}),
	'webhooks.delete': z.strictObject({
		eventType: segment.describe(
			'Name of the event, from webhooks.listEventTypes',
		),
	}),
	'webhooks.list': z.strictObject({
		cursor: z
			.string()
			.max(50)
			.optional()
			.describe(
				'The cursor of the page before, for the next one. No cursor in the answer means it was the last page',
			),
		filter: z
			.string()
			.refine(
				(value) => !/url\s*\$/i.test(value),
				'The address of a webhook is hidden, so it cannot be a filter',
			)
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: eventType, name, url, isDisabled, lastDisabledDate, lastUpdated',
			),
	}),
	'webhooks.create': z.strictObject({
		eventType: z
			.string()
			.min(1)
			.describe(
				'The unique event type name triggering the webhook (INVOICE_BOOKED, CUSTOMER_UPDATED, etc). Note: only one webhook per event type per agreement is allowed.',
			),
		name: z
			.string()
			.max(100)
			.describe(
				'The webhook name. This field is intended for e-conomic UI display only and has no functional impact on webhook execution.',
			),
		url: z
			.url({ protocol: /^https?$/ })
			.max(1000)
			.refine((value) => !value.includes(HIDDEN), REAL)
			.describe('The webhook URL to be called when the event is triggered.'),
		contentType: z
			.string()
			.max(50)
			.describe('The Content-Type header of the request sent to the Url.'),
		postData: z
			.string()
			.max(4000)
			.nullable()
			.optional()
			.describe('The payload of the request sent to the Url.'),
		customHeaders: z
			.array(
				z.strictObject({
					key: z.string().min(1),
					value: z
						.string()
						.min(1)
						.refine((value) => !value.includes(HIDDEN), REAL),
				}),
			)
			.max(5)
			.optional()
			.describe(
				'A maximum of 5 custom headers to be sent to the Url. List of key-value pairs, e.g. [{"key": "X-Custom-Header", "value": "value"}].',
			),
		isDisabled: z
			.boolean()
			.optional()
			.describe('Indicates if the webhook is disabled.'),
	}),
	'webhooks.update': z.strictObject({
		eventType: z
			.string()
			.min(1)
			.describe(
				'The unique event type name triggering the webhook (INVOICE_BOOKED, CUSTOMER_UPDATED, etc). Note: only one webhook per event type per agreement is allowed.',
			),
		name: z
			.string()
			.max(100)
			.describe(
				'The webhook name. This field is intended for e-conomic UI display only and has no functional impact on webhook execution.',
			),
		url: z
			.url({ protocol: /^https?$/ })
			.max(1000)
			.refine((value) => !value.includes(HIDDEN), REAL)
			.describe('The webhook URL to be called when the event is triggered.'),
		contentType: z
			.string()
			.max(50)
			.describe('The Content-Type header of the request sent to the Url.'),
		postData: z
			.string()
			.max(4000)
			.nullable()
			.optional()
			.describe('The payload of the request sent to the Url.'),
		customHeaders: z
			.array(
				z.strictObject({
					key: z.string().min(1),
					value: z
						.string()
						.min(1)
						.refine((value) => !value.includes(HIDDEN), REAL),
				}),
			)
			.max(5)
			.describe(
				'At most 5 headers that e-conomic sends to the URL. Give all of them with their values, or an empty list for none',
			),
		isDisabled: z
			.boolean()
			.optional()
			.describe('Indicates if the webhook is disabled.'),
		lastDisabledDate: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		lastUpdated: z.iso
			.datetime({ offset: true, local: true })
			.nullable()
			.optional()
			.describe('Set by e-conomic. It can be sent back as it was read'),
		objectVersion: z
			.string()
			.describe(
				'The version from the read. If somebody changed the record since, e-conomic refuses the update',
			),
	}),
	'webhooks.count': z.strictObject({
		filter: z
			.string()
			.refine(
				(value) => !/url\s*\$/i.test(value),
				'The address of a webhook is hidden, so it cannot be a filter',
			)
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: eventType, name, url, isDisabled, lastDisabledDate, lastUpdated',
			),
	}),
	'accountingYears.listEntries': z.strictObject({
		accountingYear: YEAR.describe(
			'The accounting year. such as 2026 or 2025/2026',
		),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: amount, supplierInvoiceNumber, amountInBaseCurrency, currency, date, dueDate, costType.costTypeNumber, entryNumber, text, entryType, customer.customerNumber, supplier.supplierNumber, unit1.unitNumber, unit2.unitNumber, quantity1, quantity2, voucherNumber, remainder, remainderInBaseCurrency',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'accountingYears.listTotals': z.strictObject({
		accountingYear: YEAR.describe(
			'The accounting year. such as 2026 or 2025/2026',
		),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'accountingPeriods.listEntries': z.strictObject({
		accountingYear: YEAR.describe(
			'The accounting year. such as 2026 or 2025/2026',
		),
		accountingYearPeriod: segment.describe(
			'Number of the period, from accountingPeriods.list',
		),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: amount, supplierInvoiceNumber, amountInBaseCurrency, currency, date, dueDate, costType.costTypeNumber, entryNumber, text, entryType, customer.customerNumber, supplier.supplierNumber, unit1.unitNumber, unit2.unitNumber, quantity1, quantity2, voucherNumber, remainder, remainderInBaseCurrency',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'accountingPeriods.listTotals': z.strictObject({
		accountingYear: YEAR.describe(
			'The accounting year. such as 2026 or 2025/2026',
		),
		accountingYearPeriod: segment.describe(
			'Number of the period, from accountingPeriods.list',
		),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'accounts.listEntries': z.strictObject({
		accountNumber: segment.describe('Number of the account'),
		accountingYear: YEAR.describe(
			'The accounting year. such as 2026 or 2025/2026',
		),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'accounts.getTotals': z.strictObject({
		accountNumber: segment.describe('Number of the account'),
		accountingYear: YEAR.describe(
			'The accounting year. such as 2026 or 2025/2026',
		),
	}),
	'accounts.listPeriodEntries': z.strictObject({
		accountNumber: segment.describe('Number of the account'),
		accountingYear: YEAR.describe(
			'The accounting year. such as 2026 or 2025/2026',
		),
		accountingYearPeriod: segment.describe(
			'Number of the period, from accountingPeriods.list',
		),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'accounts.getPeriodTotals': z.strictObject({
		accountNumber: segment.describe('Number of the account'),
		accountingYear: YEAR.describe(
			'The accounting year. such as 2026 or 2025/2026',
		),
		accountingYearPeriod: segment.describe(
			'Number of the period, from accountingPeriods.list',
		),
	}),
	'appRoles.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as roleNumber$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: roleNumber',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'appRoles.get': z.strictObject({
		roleNumber: segment.describe('Number of the role'),
	}),
	'currencies.list': z.strictObject({
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'currencies.get': z.strictObject({
		code: segment.describe('Currency code, such as DKK'),
	}),
	'customerGroups.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: customerGroupNumber, name, account.accountNumber, account.accountType, account.balance, account.blockDirectEntries, account.debitCredit, account.name',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'customerGroups.create': z.strictObject({
		customerGroupNumber: z
			.number()
			.int()
			.min(1)
			.describe('The customer group number.'),
		name: z
			.string()
			.max(50)
			.optional()
			.describe('The name of the customer group.'),
		account: z
			.looseObject({
				accountNumber: z.number().int().min(1).describe('The account number.'),
			})
			.optional()
			.describe('The account used by the accruals.'),
		layout: layout2Input
			.optional()
			.describe('The default layout used by the customer group.'),
	}),
	'customerGroups.get': z.strictObject({
		customerGroupNumber: segment.describe('Number of the customer group'),
	}),
	'customerGroups.update': z.strictObject({
		customerGroupNumber: segment.describe('Number of the customer group'),
		body: z
			.looseObject({
				name: z
					.string()
					.max(50)
					.optional()
					.describe('The name of the customer group.'),
				account: z
					.looseObject({
						accountNumber: z.number().int().describe('The account number.'),
					})
					.optional()
					.describe('The account used by the accruals.'),
				layout: layout2Input
					.optional()
					.describe('The default layout used by the customer group.'),
			})
			.describe('The whole customer group, as it was read, with your changes'),
	}),
	'customerGroups.delete': z.strictObject({
		customerGroupNumber: segment.describe('Number of the customer group'),
	}),
	'customerGroups.listCustomers': z.strictObject({
		customerGroupNumber: segment.describe('Number of the customer group'),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: address, balance, corporateIdentificationNumber, city, country, creditLimit, currency, customerNumber, ean, email, name, zip, publicEntryNumber, telephoneAndFaxNumber, mobilePhone, vatNumber, website',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'customers.getInvoiceTemplate': z.strictObject({
		customerNumber: segment.describe('Number of the customer'),
	}),
	'customers.listLineTemplates': z.strictObject({
		customerNumber: segment.describe('Number of the customer'),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as description$eq:1. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: description, product.productNumber',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: product.productNumber',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'customers.getLineTemplate': z.strictObject({
		customerNumber: segment.describe('Number of the customer'),
		productNumber: z
			.union([z.string().min(1), z.number()])
			.describe('Number of the product'),
		quantity: z
			.number()
			.optional()
			.describe('Quantity, for the right discount level'),
	}),
	'customers.listDraftInvoices': z.strictObject({
		customerNumber: segment.describe('Number of the customer'),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'customers.listBookedInvoices': z.strictObject({
		customerNumber: segment.describe('Number of the customer'),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'departmentalDistributions.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: departmentalDistributionNumber, name',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'departmentalDistributions.listDepartments': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: departmentalDistributionNumber, name',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'departmentalDistributions.getDepartment': z.strictObject({
		departmentalDistributionNumber: segment.describe(
			'Number of the department or distribution',
		),
	}),
	'departmentalDistributions.listDistributions': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: departmentalDistributionNumber, name',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'departmentalDistributions.getDistribution': z.strictObject({
		departmentalDistributionNumber: segment.describe(
			'Number of the department or distribution',
		),
	}),
	'departments.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: departmentNumber, name, barred',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: departmentNumber, name',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'departments.get': z.strictObject({
		departmentNumber: segment.describe('Number of the department'),
	}),
	'employees.listCustomers': z.strictObject({
		employeeId: segment.describe('Number of the employee'),
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: address, balance, city, corporateIdentificationNumber, country, creditLimit, currency, customerNumber, ean, email, lastUpdated, name, publicEntryNumber, telephoneAndFaxNumber, mobilePhone, vatNumber, website, zip',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'draftInvoices.downloadPdf': z.strictObject({
		draftInvoiceNumber: segment.describe(
			'The draftInvoiceNumber of the invoice, from draftInvoices.list. Not its number',
		),
	}),
	'draftInvoices.book': z.strictObject({
		draftInvoice: z
			.strictObject({
				draftInvoiceNumber: z
					.number()
					.int()
					.min(1)
					.max(999999999)
					.describe(
						'A reference number for the draft invoice document to be booked.',
					),
			})
			.describe('The draft invoice to book'),
		sendBy: z
			.enum(['none', 'EAN', 'Email'])
			.describe(
				'none only books it. EAN and Email also send it to the customer',
			),
	}),
	'draftInvoices.bookWithNumber': z.strictObject({
		bookWithNumber: segment.describe(
			'The invoice number to book with. It must be free',
		),
		draftInvoice: z
			.strictObject({
				draftInvoiceNumber: z
					.number()
					.int()
					.min(1)
					.describe(
						'A reference number for the draft invoice document to be booked.',
					),
			})
			.describe('The draft invoice to book'),
	}),
	'bookedInvoices.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'bookedInvoices.get': z.strictObject({
		bookedInvoiceNumber: segment.describe('Number of the booked invoice'),
	}),
	'bookedInvoices.downloadPdf': z.strictObject({
		bookedInvoiceNumber: segment.describe('Number of the booked invoice'),
	}),
	'draftInvoices.getBookingTemplate': z.strictObject({
		draftInvoiceNumber: segment.describe(
			'The draftInvoiceNumber of the invoice, from draftInvoices.list. Not its number',
		),
	}),
	'invoiceTotals.get': z.strictObject({}),
	'invoiceTotals.getDrafts': z.strictObject({}),
	'invoiceTotals.getDraftsOfCustomer': z.strictObject({
		customerNumber: segment.describe('Number of the customer'),
	}),
	'invoiceTotals.getDraftsOfCustomerInYear': z.strictObject({
		customerNumber: segment.describe('Number of the customer'),
		accountingYear: YEAR.describe(
			'The accounting year. such as 2026 or 2025/2026',
		),
	}),
	'invoiceTotals.getDraftsOfCustomerInPeriod': z.strictObject({
		customerNumber: segment.describe('Number of the customer'),
		accountingPeriod: segment.describe(
			'Number of the period, from accountingPeriods.list',
		),
	}),
	'invoiceTotals.getDraftsOfEmployee': z.strictObject({
		employeeNumber: segment.describe('Number of the employee'),
	}),
	'invoiceTotals.getDraftsOfEmployeeInYear': z.strictObject({
		employeeNumber: segment.describe('Number of the employee'),
		accountingYear: YEAR.describe(
			'The accounting year. such as 2026 or 2025/2026',
		),
	}),
	'invoiceTotals.getDraftsOfEmployeeInPeriod': z.strictObject({
		employeeNumber: segment.describe('Number of the employee'),
		accountingPeriod: segment.describe(
			'Number of the period, from accountingPeriods.list',
		),
	}),
	'invoiceTotals.getBooked': z.strictObject({}),
	'invoiceTotals.getPaid': z.strictObject({}),
	'invoiceTotals.getUnpaid': z.strictObject({}),
	'invoiceTotals.getOverdue': z.strictObject({}),
	'invoiceTotals.getNotOverdue': z.strictObject({}),
	'invoiceTotals.listDraftsByCustomer': z.strictObject({
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'invoiceTotals.listDraftsByEmployee': z.strictObject({
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'bookedInvoices.listPaid': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'bookedInvoices.listUnpaid': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'bookedInvoices.listOverdue': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'bookedInvoices.listNotDue': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'bookedInvoices.listSent': z.strictObject({
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'bookedInvoices.getSent': z.strictObject({
		id: segment.describe('ID, from the list'),
	}),
	'draftInvoices.downloadAttachment': z.strictObject({
		draftInvoiceNumber: segment.describe(
			'The draftInvoiceNumber of the invoice, from draftInvoices.list. Not its number',
		),
	}),
	'draftInvoices.uploadAttachment': z.strictObject({
		draftInvoiceNumber: segment.describe(
			'The draftInvoiceNumber of the invoice, from draftInvoices.list. Not its number',
		),
		file: FileInputSchema.describe('The PDF'),
	}),
	'draftInvoices.deleteAttachment': z.strictObject({
		draftInvoiceNumber: segment.describe(
			'The draftInvoiceNumber of the invoice, from draftInvoices.list. Not its number',
		),
	}),
	'draftOrders.downloadAttachment': z.strictObject({
		orderNumber: segment.describe('Number of the order'),
	}),
	'draftOrders.uploadAttachment': z.strictObject({
		orderNumber: segment.describe('Number of the order'),
		file: FileInputSchema.describe('The PDF'),
	}),
	'draftOrders.deleteAttachment': z.strictObject({
		orderNumber: segment.describe('Number of the order'),
	}),
	'draftQuotes.downloadAttachment': z.strictObject({
		quoteNumber: segment.describe('Number of the quote'),
	}),
	'draftQuotes.uploadAttachment': z.strictObject({
		quoteNumber: segment.describe('Number of the quote'),
		file: FileInputSchema.describe('The PDF'),
	}),
	'draftQuotes.deleteAttachment': z.strictObject({
		quoteNumber: segment.describe('Number of the quote'),
	}),
	'vouchers.list': z.strictObject({
		journalNumber: segment.describe('Number of the journal'),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'vouchers.create': z.strictObject({
		journalNumber: segment.describe('Number of the journal'),
		body: z
			.looseObject({
				voucherNumber: z
					.number()
					.min(1)
					.max(999999999)
					.optional()
					.describe(
						'Journal voucher number must be between 1-999999999. Together with the accountingYear it is a unique identifier for the voucher.',
					),
				accountingYear: z
					.looseObject({
						year: z
							.string()
							.optional()
							.describe('A unique identifier of the accounting year.'),
					})
					.describe(
						'The accounting year the voucher belongs to. Together with the voucherNumber it is a unique identifier for the voucher.',
					),
				journal: journal2Input
					.optional()
					.describe('The journal the voucher belongs to.'),
				entries: z
					.looseObject({
						financeVouchers: z
							.array(
								z.looseObject({
									text: z.string().max(250).optional(),
									journal: journal2Input.optional(),
									amount: z.number(),
									contraAccount: z
										.looseObject({ accountNumber: z.number().int().min(1) })
										.optional(),
									contraVatAccount: contraVatAccountInput.optional(),
									costType: costType2Input.optional(),
									currency: currency2Input.optional(),
									date: DAY,
									departmentalDistribution:
										departmentalDistribution4Input.optional(),
									employee: employee2Input.optional(),
									exchangeRate: z.number().optional(),
									entryType: z.enum(['financeVoucher']).optional(),
									voucher: voucher2Input.optional(),
									contraVatAmount: z.number().optional(),
									contraVatAmountInBaseCurrency: z.number().optional(),
									amountBaseCurrency: z.number().optional(),
									account: z
										.looseObject({ accountNumber: z.number().int().min(1) })
										.optional(),
									project: project2Input.optional(),
									vatAccount: z
										.looseObject({ vatCode: z.string().max(5) })
										.optional(),
									vatAmount: z.number().optional(),
									vatAmountBaseCurrency: z.number().optional(),
									quantity1: z.number().optional(),
									quantity2: z.number().optional(),
									unit1: unit1Input.optional(),
									unit2: unit2Input.optional(),
								}),
							)
							.optional()
							.describe('An array containing finance vouchers.'),
						customerPayments: z
							.array(
								z.looseObject({
									text: z.string().max(250).optional(),
									journal: journal2Input.optional(),
									amount: z.number(),
									contraAccount: contraAccountInput.optional(),
									contraVatAccount: contraVatAccountInput.optional(),
									currency: currency2Input.optional(),
									date: DAY,
									departmentalDistribution:
										departmentalDistribution4Input.optional(),
									employee: employee2Input.optional(),
									exchangeRate: z.number().optional(),
									entryType: z.enum(['customerPayment']).optional(),
									voucher: voucher2Input.optional(),
									contraVatAmount: z.number().optional(),
									contraVatAmountInBaseCurrency: z.number().optional(),
									amountBaseCurrency: z.number().optional(),
									customer: customer2Input.optional(),
									customerInvoice: z.number().int().min(1).optional(),
								}),
							)
							.optional()
							.describe('An array containing customer payments.'),
						supplierInvoices: z
							.array(
								z.looseObject({
									text: z.string().max(250).optional(),
									journal: journal2Input.optional(),
									amount: z.number(),
									contraAccount: contraAccount2Input.optional(),
									contraVatAccount: contraVatAccountInput.optional(),
									costType: costType2Input.optional(),
									currency: currency2Input.optional(),
									date: DAY,
									departmentalDistribution:
										departmentalDistribution4Input.optional(),
									employee: employee2Input.optional(),
									exchangeRate: z.number().optional(),
									entryType: z.enum(['supplierInvoice']).optional(),
									voucher: voucher2Input.optional(),
									contraVatAmount: z.number().optional(),
									contraVatAmountInBaseCurrency: z.number().optional(),
									amountBaseCurrency: z.number().optional(),
									supplier: supplierInput.optional(),
									supplierInvoiceNumber: z.string().max(30).optional(),
									paymentDetails: z
										.looseObject({
											paymentType: z
												.looseObject({
													paymentTypeNumber: z.number().int().min(1),
												})
												.optional(),
										})
										.optional(),
									dueDate: DAY.optional(),
									project: project2Input.optional(),
									quantity1: z.number().optional(),
									quantity2: z.number().optional(),
									unit1: unit1Input.optional(),
									unit2: unit2Input.optional(),
								}),
							)
							.optional()
							.describe('An array containing finance vouchers.'),
						supplierPayments: z
							.array(
								z.looseObject({
									text: z.string().max(250).optional(),
									journal: journal2Input.optional(),
									amount: z.number(),
									contraAccount: contraAccount2Input.optional(),
									contraVatAccount: contraVatAccountInput.optional(),
									currency: currency2Input.optional(),
									date: DAY,
									departmentalDistribution:
										departmentalDistribution4Input.optional(),
									employee: employee2Input.optional(),
									exchangeRate: z.number().optional(),
									entryType: z.enum(['supplierPayment']).optional(),
									voucher: voucher2Input.optional(),
									contraVatAmount: z.number().optional(),
									contraVatAmountInBaseCurrency: z.number().optional(),
									amountBaseCurrency: z.number().optional(),
									supplier: supplierInput.optional(),
									supplierInvoiceNumber: z.string().max(30).optional(),
								}),
							)
							.optional()
							.describe('An array containing finance vouchers.'),
						manualCustomerInvoices: z
							.array(
								z.looseObject({
									text: z.string().max(250).optional(),
									journal: journal2Input.optional(),
									amount: z.number(),
									contraAccount: contraAccountInput.optional(),
									contraVatAccount: contraVatAccountInput.optional(),
									currency: currency2Input.optional(),
									date: DAY,
									departmentalDistribution:
										departmentalDistribution4Input.optional(),
									employee: employee2Input.optional(),
									exchangeRate: z.number().optional(),
									entryType: z.enum(['manualCustomerInvoice']).optional(),
									voucher: voucher2Input.optional(),
									contraVatAmount: z.number().optional(),
									contraVatAmountInBaseCurrency: z.number().optional(),
									amountBaseCurrency: z.number().optional(),
									customer: customer2Input.optional(),
									customerInvoice: z
										.number()
										.int()
										.min(1)
										.max(999999999)
										.optional(),
									dueDate: DAY.optional(),
								}),
							)
							.optional()
							.describe('An array containing finance vouchers.'),
					})
					.optional()
					.describe('Entries, separated by type, for the journal.'),
			})
			.describe('The whole voucher'),
	}),
	'vouchers.get': z.strictObject({
		journalNumber: segment.describe('Number of the journal'),
		accountingYear: YEAR.describe(
			'The accounting year. such as 2026 or 2025/2026',
		),
		voucherNumber: segment.describe('Number of the voucher'),
	}),
	'vouchers.getAttachment': z.strictObject({
		journalNumber: segment.describe('Number of the journal'),
		accountingYear: YEAR.describe(
			'The accounting year. such as 2026 or 2025/2026',
		),
		voucherNumber: segment.describe('Number of the voucher'),
	}),
	'vouchers.downloadAttachment': z.strictObject({
		journalNumber: segment.describe('Number of the journal'),
		accountingYear: YEAR.describe(
			'The accounting year. such as 2026 or 2025/2026',
		),
		voucherNumber: segment.describe('Number of the voucher'),
	}),
	'vouchers.uploadAttachment': z.strictObject({
		journalNumber: segment.describe('Number of the journal'),
		accountingYear: YEAR.describe(
			'The accounting year. such as 2026 or 2025/2026',
		),
		voucherNumber: segment.describe('Number of the voucher'),
		file: FileInputSchema.describe(
			'The document, such as a PDF or PNG, up to 9 MB',
		),
	}),
	'vouchers.addAttachmentPages': z.strictObject({
		journalNumber: segment.describe('Number of the journal'),
		accountingYear: YEAR.describe(
			'The accounting year. such as 2026 or 2025/2026',
		),
		voucherNumber: segment.describe('Number of the voucher'),
		file: FileInputSchema.describe(
			'The document, such as a PDF or PNG, up to 9 MB',
		),
	}),
	'vouchers.deleteAttachment': z.strictObject({
		journalNumber: segment.describe('Number of the journal'),
		accountingYear: YEAR.describe(
			'The accounting year. such as 2026 or 2025/2026',
		),
		voucherNumber: segment.describe('Number of the voucher'),
	}),
	'layouts.list': z.strictObject({
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'layouts.get': z.strictObject({
		layoutNumber: segment.describe('Number of the layout'),
	}),
	'draftOrders.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'draftOrders.create': z.strictObject({
		body: z
			.looseObject({
				date: DAY.describe(
					'Order issue date. Format according to ISO-8601 (YYYY-MM-DD).',
				),
				currency: z
					.string()
					.describe('The ISO 4217 3-letter currency code of the order.'),
				exchangeRate: z
					.number()
					.max(999999999999)
					.optional()
					.describe(
						'The desired exchange rate between the order currency and the base currency of the agreement. The exchange rate expresses how much it will cost in base currency to buy 100 units of the order currency. If no exchange rate is supplied, the system will get the current daily rate, unless the order currency is the same as the base currency, in which case it will be set to 100.',
					),
				dueDate: DAY.optional().describe(
					"The date the order is due for payment. This property is only used if the terms of payment is of type 'duedate', in which case it is a mandatory property. Format according to ISO-8601 (YYYY-MM-DD).",
				),
				layout: z
					.looseObject({
						layoutNumber: z
							.number()
							.int()
							.min(1)
							.describe('A unique identifier of the layout.'),
					})
					.describe('The layout used by the order.'),
				project: project3Input
					.optional()
					.describe('The project the order is connected to.'),
				paymentTerms: z
					.looseObject({
						paymentTermsNumber: z
							.number()
							.int()
							.min(1)
							.describe('A unique identifier of the payment term.'),
					})
					.describe('The terms of payment for the order.'),
				customer: customer3Input.describe('The customer of the order.'),
				recipient: z
					.looseObject({
						name: z
							.string()
							.max(250)
							.describe('The name of the actual recipient.'),
						address: z
							.string()
							.max(250)
							.optional()
							.describe('The street address of the actual recipient.'),
						zip: z
							.string()
							.max(50)
							.optional()
							.describe('The zip code of the actual recipient.'),
						city: z
							.string()
							.max(250)
							.optional()
							.describe('The city of the actual recipient.'),
						country: z
							.string()
							.max(50)
							.optional()
							.describe('The country of the actual recipient.'),
						ean: z
							.string()
							.max(13)
							.optional()
							.describe(
								"The 'European Article Number' of the actual recipient.",
							),
						publicEntryNumber: z
							.string()
							.max(40)
							.optional()
							.describe('The public entry number of the actual recipient.'),
						attention: attentionInput
							.optional()
							.describe('The person to whom this order is addressed.'),
						vatZone: vatZoneInput.describe('Recipient vat zone.'),
						mobilePhone: z
							.string()
							.optional()
							.describe(
								'The phone number the order was sent to (if applicable).',
							),
						nemHandelType: z
							.enum([
								'ean',
								'corporateIdentificationNumber',
								'pNumber',
								'peppol',
							])
							.optional()
							.describe('Chosen NemHandel type used for e-invoicing.'),
					})
					.describe(
						'The actual recipient of the order. This may be the same info found on the customer (and will probably be so in most cases) but it may also be a different recipient. For instance, the customer placing the order may be ACME Headquarters, but the recipient of the order may be ACME IT.',
					),
				deliveryLocation: z
					.looseObject({
						deliveryLocationNumber: z
							.number()
							.int()
							.min(1)
							.describe('A unique identifier for the delivery location.'),
					})
					.optional()
					.describe(
						'A reference to the place of delivery for the goods on the order',
					),
				delivery: delivery2Input
					.optional()
					.describe(
						'The actual place of delivery for the goods on the order. This is usually the same place as the one referenced in the deliveryLocation property, but may be edited as required.',
					),
				notes: notesInput.optional().describe('Notes on the order.'),
				references: z
					.looseObject({
						customerContact: z
							.looseObject({ customerContactNumber: z.number().int().min(1) })
							.optional()
							.describe(
								'The customer contact is a reference to the employee at the customer to contact regarding the order.',
							),
						salesPerson: z
							.looseObject({ employeeNumber: z.number().int().min(1) })
							.optional()
							.describe(
								'The primary sales person is a reference to the employee who sold the goods on the order.',
							),
						vendorReference: vendorReferenceInput
							.optional()
							.describe(
								'A reference to any second employee involved in the sale.',
							),
						other: z
							.string()
							.max(250)
							.optional()
							.describe(
								'A text field that can be used to save any custom reference on the order.',
							),
					})
					.optional()
					.describe('Customer and company references related to this order.'),
				lines: z
					.array(
						z.looseObject({
							lineNumber: z.number().int().min(1).optional(),
							sortKey: z.number().int().min(1).optional(),
							description: z.string().max(2500).optional(),
							accrual: z
								.looseObject({
									startDate: DAY.optional(),
									endDate: DAY.optional(),
								})
								.optional(),
							unit: z
								.looseObject({ unitNumber: z.number().int().min(1) })
								.optional(),
							product: product2Input.optional(),
							quantity: z.number().optional(),
							unitNetPrice: z.number().optional(),
							discountPercentage: z.number().optional(),
							unitCostPrice: z.number().optional(),
							marginInBaseCurrency: z.number().optional(),
							marginPercentage: z.number().optional(),
							departmentalDistribution:
								departmentalDistribution4Input.optional(),
						}),
					)
					.optional()
					.describe('An array containing the specific order lines.'),
			})
			.describe('The whole order'),
	}),
	'draftOrders.get': z.strictObject({
		orderNumber: segment.describe('Number of the order'),
	}),
	'draftOrders.update': z.strictObject({
		orderNumber: segment.describe('Number of the order'),
		body: z
			.looseObject({
				orderNumber: z
					.number()
					.int()
					.min(1)
					.max(999999999)
					.optional()
					.describe('A reference number for the order document.'),
				date: DAY.optional().describe(
					'Order issue date. Format according to ISO-8601 (YYYY-MM-DD).',
				),
				currency: z
					.string()
					.optional()
					.describe('The ISO 4217 currency code of the order.'),
				exchangeRate: z
					.number()
					.optional()
					.describe(
						'The exchange rate between the order currency and the base currency of the agreement. The exchange rate expresses how much it will cost in base currency to buy 100 units of the order currency.',
					),
				netAmount: z
					.number()
					.optional()
					.describe(
						'The total order amount in the order currency before all taxes and discounts have been applied.',
					),
				netAmountInBaseCurrency: z
					.number()
					.optional()
					.describe(
						'The total order amount in the base currency of the agreement before all taxes and discounts have been applied.',
					),
				grossAmount: z
					.number()
					.optional()
					.describe(
						'The total order amount in the order currency after all taxes and discounts have been applied.',
					),
				grossAmountInBaseCurrency: z
					.number()
					.optional()
					.describe(
						'The total order amount in the base currency of the agreement after all taxes and discounts have been applied.',
					),
				marginInBaseCurrency: z
					.number()
					.optional()
					.describe(
						'The difference between the cost price of the items on the order and the sales net order amount in base currency.',
					),
				marginPercentage: z
					.number()
					.optional()
					.describe(
						'The margin expressed as a percentage. If the net order amount is less than the cost price this number will be negative.',
					),
				vatAmount: z
					.number()
					.optional()
					.describe(
						'The total amount of VAT on the order in the order currency. This will have the same sign as net amount',
					),
				roundingAmount: z
					.number()
					.optional()
					.describe(
						'The total rounding error, if any, on the order in base currency.',
					),
				costPriceInBaseCurrency: z
					.number()
					.optional()
					.describe(
						'The total cost of the items on the order in the base currency of the agreement.',
					),
				dueDate: DAY.optional().describe(
					"The date the order, is due for payment. Format according to ISO-8601 (YYYY-MM-DD). This is only used if the terms of payment is of type 'duedate'.",
				),
				paymentTerms: paymentTerms4Input
					.optional()
					.describe('The terms of payment for the order.'),
				customer: customer3Input
					.optional()
					.describe('The customer of the order.'),
				recipient: recipient3Input.describe(
					'The actual recipient of the order. This may be the same info found on the customer (and will probably be so in most cases) but it may also be a different recipient. For instance, the customer placing the order may be ACME Headquarters, but the recipient of the order may be ACME IT.',
				),
				deliveryLocation: deliveryLocation2Input
					.optional()
					.describe(
						'A reference to the place of delivery for the goods on the order',
					),
				delivery: delivery2Input
					.optional()
					.describe(
						'The actual place of delivery for the goods on the order. This is usually the same place as the one referenced in the deliveryLocation property, but may be edited as required.',
					),
				notes: notesInput.optional().describe('Notes on the order.'),
				references: references3Input
					.optional()
					.describe('Customer and company references related to this order.'),
				project: project3Input
					.optional()
					.describe('The project the order is connected to.'),
				lines: z
					.array(draftOrderLine2Input)
					.optional()
					.describe('An array containing the specific order lines.'),
			})
			.describe('The whole order, as it was read, with your changes'),
	}),
	'draftOrders.delete': z.strictObject({
		orderNumber: segment.describe('Number of the order'),
	}),
	'draftOrders.getInvoiceTemplate': z.strictObject({
		orderNumber: segment.describe('Number of the order'),
	}),
	'sentOrders.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'sentOrders.create': z.strictObject({
		body: z
			.looseObject({
				orderNumber: z
					.number()
					.int()
					.min(1)
					.max(999999999)
					.optional()
					.describe('A reference number for the order document.'),
				date: DAY.optional().describe(
					'Order issue date. Format according to ISO-8601 (YYYY-MM-DD).',
				),
				currency: z
					.string()
					.optional()
					.describe('The ISO 4217 currency code of the order.'),
				exchangeRate: z
					.number()
					.optional()
					.describe(
						'The exchange rate between the order currency and the base currency of the agreement. The exchange rate expresses how much it will cost in base currency to buy 100 units of the order currency.',
					),
				netAmount: z
					.number()
					.optional()
					.describe(
						'The total order amount in the order currency before all taxes and discounts have been applied.',
					),
				netAmountInBaseCurrency: z
					.number()
					.optional()
					.describe(
						'The total order amount in the base currency of the agreement before all taxes and discounts have been applied.',
					),
				grossAmount: z
					.number()
					.optional()
					.describe(
						'The total order amount in the order currency after all taxes and discounts have been applied.',
					),
				grossAmountInBaseCurrency: z
					.number()
					.optional()
					.describe(
						'The total order amount in the base currency of the agreement after all taxes and discounts have been applied.',
					),
				marginInBaseCurrency: z
					.number()
					.optional()
					.describe(
						'The difference between the cost price of the items on the order and the sales net order amount in base currency.',
					),
				marginPercentage: z
					.number()
					.optional()
					.describe(
						'The margin expressed as a percentage. If the net order amount is less than the cost price this number will be negative.',
					),
				vatAmount: z
					.number()
					.optional()
					.describe(
						'The total amount of VAT on the order in the order currency. This will have the same sign as net amount',
					),
				roundingAmount: z
					.number()
					.optional()
					.describe(
						'The total rounding error, if any, on the order in base currency.',
					),
				costPriceInBaseCurrency: z
					.number()
					.optional()
					.describe(
						'The total cost of the items on the order in the base currency of the agreement.',
					),
				dueDate: DAY.optional().describe(
					"The date the order, is due for payment. Format according to ISO-8601 (YYYY-MM-DD). This is only used if the terms of payment is of type 'duedate'.",
				),
				paymentTerms: paymentTerms4Input
					.optional()
					.describe('The terms of payment for the order.'),
				customer: customer3Input
					.optional()
					.describe('The customer of the order.'),
				recipient: recipient3Input.describe(
					'The actual recipient of the order. This may be the same info found on the customer (and will probably be so in most cases) but it may also be a different recipient. For instance, the customer placing the order may be ACME Headquarters, but the recipient of the order may be ACME IT.',
				),
				deliveryLocation: deliveryLocation2Input
					.optional()
					.describe(
						'A reference to the place of delivery for the goods on the order',
					),
				delivery: delivery2Input
					.optional()
					.describe(
						'The actual place of delivery for the goods on the order. This is usually the same place as the one referenced in the deliveryLocation property, but may be edited as required.',
					),
				notes: notesInput.optional().describe('Notes on the order.'),
				references: references3Input
					.optional()
					.describe('Customer and company references related to this order.'),
				project: project3Input
					.optional()
					.describe('The project the order is connected to.'),
				lines: z
					.array(draftOrderLine2Input)
					.optional()
					.describe('An array containing the specific order lines.'),
			})
			.describe('The whole order'),
	}),
	'sentOrders.get': z.strictObject({
		orderNumber: segment.describe('Number of the order'),
	}),
	'sentOrders.delete': z.strictObject({
		orderNumber: segment.describe('Number of the order'),
	}),
	'archivedOrders.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'archivedOrders.get': z.strictObject({
		orderNumber: segment.describe('Number of the order'),
	}),
	'draftQuotes.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'draftQuotes.create': z.strictObject({
		body: z
			.looseObject({
				date: DAY.describe(
					'quote issue date. Format according to ISO-8601 (YYYY-MM-DD).',
				),
				currency: z
					.string()
					.describe('The ISO 4217 3-letter currency code of the quote.'),
				exchangeRate: z
					.number()
					.max(999999999999)
					.optional()
					.describe(
						'The desired exchange rate between the quote currency and the base currency of the agreement. The exchange rate expresses how much it will cost in base currency to buy 100 units of the quote currency. If no exchange rate is supplied, the system will get the current daily rate, unless the quote currency is the same as the base currency, in which case it will be set to 100.',
					),
				dueDate: DAY.optional().describe(
					"The date the quote is due for payment. This property is only used if the terms of payment is of type 'duedate', in which case it is a mandatory property. Format according to ISO-8601 (YYYY-MM-DD).",
				),
				layout: z
					.looseObject({
						layoutNumber: z
							.number()
							.int()
							.min(1)
							.describe('A unique identifier of the layout.'),
					})
					.describe('The layout used by the quote.'),
				project: project4Input
					.optional()
					.describe('The project the quote is connected to.'),
				paymentTerms: z
					.looseObject({
						paymentTermsNumber: z
							.number()
							.int()
							.min(1)
							.describe('A unique identifier of the payment term.'),
					})
					.describe('The terms of payment for the quote.'),
				customer: customer5Input.describe('The customer of the quote.'),
				recipient: z
					.looseObject({
						name: z
							.string()
							.max(250)
							.describe('The name of the actual recipient.'),
						address: z
							.string()
							.max(250)
							.optional()
							.describe('The street address of the actual recipient.'),
						zip: z
							.string()
							.max(50)
							.optional()
							.describe('The zip code of the actual recipient.'),
						city: z
							.string()
							.max(250)
							.optional()
							.describe('The city of the actual recipient.'),
						country: z
							.string()
							.max(50)
							.optional()
							.describe('The country of the actual recipient.'),
						ean: z
							.string()
							.max(13)
							.optional()
							.describe(
								"The 'European Article Number' of the actual recipient.",
							),
						publicEntryNumber: z
							.string()
							.max(40)
							.optional()
							.describe('The public entry number of the actual recipient.'),
						attention: attention2Input
							.optional()
							.describe('The person to whom this quote is addressed.'),
						vatZone: vatZoneInput.describe('Recipient vat zone.'),
						mobilePhone: z
							.string()
							.optional()
							.describe(
								'The phone number the quote was sent to (if applicable).',
							),
						nemHandelType: z
							.enum([
								'ean',
								'corporateIdentificationNumber',
								'pNumber',
								'peppol',
							])
							.optional()
							.describe('Chosen NemHandel type used for e-invoicing.'),
					})
					.describe(
						'The actual recipient of the quote. This may be the same info found on the customer (and will probably be so in most cases) but it may also be a different recipient. For instance, the customer placing the quote may be ACME Headquarters, but the recipient of the quote may be ACME IT.',
					),
				deliveryLocation: z
					.looseObject({
						deliveryLocationNumber: z
							.number()
							.int()
							.min(1)
							.describe('A unique identifier for the delivery location.'),
					})
					.optional()
					.describe(
						'A reference to the place of delivery for the goods on the quote',
					),
				delivery: delivery3Input
					.optional()
					.describe(
						'The actual place of delivery for the goods on the quote. This is usually the same place as the one referenced in the deliveryLocation property, but may be edited as required.',
					),
				notes: notes2Input.optional().describe('Notes on the quote.'),
				references: z
					.looseObject({
						customerContact: z
							.looseObject({ customerContactNumber: z.number().int().min(1) })
							.optional()
							.describe(
								'The customer contact is a reference to the employee at the customer to contact regarding the quote.',
							),
						salesPerson: z
							.looseObject({ employeeNumber: z.number().int().min(1) })
							.optional()
							.describe(
								'The primary sales person is a reference to the employee who sold the goods on the quote.',
							),
						vendorReference: vendorReferenceInput
							.optional()
							.describe(
								'A reference to any second employee involved in the sale.',
							),
						other: z
							.string()
							.max(250)
							.optional()
							.describe(
								'A text field that can be used to save any custom reference on the quote.',
							),
					})
					.optional()
					.describe('Customer and company references related to this quote.'),
				lines: z
					.array(
						z.looseObject({
							lineNumber: z.number().int().min(1).optional(),
							sortKey: z.number().int().min(1).optional(),
							description: z.string().max(2500).optional(),
							accrual: z
								.looseObject({
									startDate: DAY.optional(),
									endDate: DAY.optional(),
								})
								.optional(),
							unit: z
								.looseObject({ unitNumber: z.number().int().min(1) })
								.optional(),
							product: product3Input.optional(),
							quantity: z.number().optional(),
							unitNetPrice: z.number().optional(),
							discountPercentage: z.number().optional(),
							unitCostPrice: z.number().optional(),
							marginInBaseCurrency: z.number().optional(),
							marginPercentage: z.number().optional(),
							departmentalDistribution:
								departmentalDistribution4Input.optional(),
						}),
					)
					.optional()
					.describe('An array containing the specific quote lines.'),
			})
			.describe('The whole quote'),
	}),
	'draftQuotes.get': z.strictObject({
		quoteNumber: segment.describe('Number of the quote'),
	}),
	'draftQuotes.update': z.strictObject({
		quoteNumber: segment.describe('Number of the quote'),
		body: z
			.looseObject({
				quoteNumber: z
					.number()
					.int()
					.min(1)
					.max(999999999)
					.optional()
					.describe('A reference number for the quote document.'),
				date: DAY.optional().describe(
					'quote issue date. Format according to ISO-8601 (YYYY-MM-DD).',
				),
				currency: z
					.string()
					.optional()
					.describe('The ISO 4217 currency code of the quote.'),
				exchangeRate: z
					.number()
					.optional()
					.describe(
						'The exchange rate between the quote currency and the base currency of the agreement. The exchange rate expresses how much it will cost in base currency to buy 100 units of the quote currency.',
					),
				netAmount: z
					.number()
					.optional()
					.describe(
						'The total quote amount in the quote currency before all taxes and discounts have been applied.',
					),
				netAmountInBaseCurrency: z
					.number()
					.optional()
					.describe(
						'The total quote amount in the base currency of the agreement before all taxes and discounts have been applied.',
					),
				grossAmount: z
					.number()
					.optional()
					.describe(
						'The total quote amount in the quote currency after all taxes and discounts have been applied.',
					),
				grossAmountInBaseCurrency: z
					.number()
					.optional()
					.describe(
						'The total quote amount in the base currency of the agreement after all taxes and discounts have been applied.',
					),
				marginInBaseCurrency: z
					.number()
					.optional()
					.describe(
						'The difference between the cost price of the items on the quote and the sales net quote amount in base currency.',
					),
				marginPercentage: z
					.number()
					.optional()
					.describe(
						'The margin expressed as a percentage. If the net quote amount is less than the cost price this number will be negative.',
					),
				vatAmount: z
					.number()
					.optional()
					.describe(
						'The total amount of VAT on the quote in the quote currency. This will have the same sign as net amount',
					),
				roundingAmount: z
					.number()
					.optional()
					.describe(
						'The total rounding error, if any, on the quote in base currency.',
					),
				costPriceInBaseCurrency: z
					.number()
					.optional()
					.describe(
						'The total cost of the items on the quote in the base currency of the agreement.',
					),
				dueDate: DAY.optional().describe(
					"The date the quote, is due for payment. Format according to ISO-8601 (YYYY-MM-DD). This is only used if the terms of payment is of type 'duedate'.",
				),
				paymentTerms: paymentTerms6Input
					.optional()
					.describe('The terms of payment for the quote.'),
				customer: customer5Input
					.optional()
					.describe('The customer of the quote.'),
				recipient: recipient4Input.describe(
					'The actual recipient of the quote. This may be the same info found on the customer (and will probably be so in most cases) but it may also be a different recipient. For instance, the customer placing the quote may be ACME Headquarters, but the recipient of the quote may be ACME IT.',
				),
				deliveryLocation: deliveryLocation3Input
					.optional()
					.describe(
						'A reference to the place of delivery for the goods on the quote',
					),
				delivery: delivery3Input
					.optional()
					.describe(
						'The actual place of delivery for the goods on the quote. This is usually the same place as the one referenced in the deliveryLocation property, but may be edited as required.',
					),
				notes: notes2Input.optional().describe('Notes on the quote.'),
				references: references4Input
					.optional()
					.describe('Customer and company references related to this quote.'),
				project: project4Input
					.optional()
					.describe('The project the quote is connected to.'),
				lines: z
					.array(draftQuoteLineInput)
					.optional()
					.describe('An array containing the specific quote lines.'),
			})
			.describe('The whole quote, as it was read, with your changes'),
	}),
	'draftQuotes.delete': z.strictObject({
		quoteNumber: segment.describe('Number of the quote'),
	}),
	'draftQuotes.getInvoiceTemplate': z.strictObject({
		quoteNumber: segment.describe('Number of the quote'),
	}),
	'draftQuotes.getOrderTemplate': z.strictObject({
		quoteNumber: segment.describe('Number of the quote'),
	}),
	'sentQuotes.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe('Field to sort by, with - in front for descending.'),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'sentQuotes.create': z.strictObject({
		body: z
			.looseObject({
				quoteNumber: z
					.number()
					.int()
					.min(1)
					.max(999999999)
					.optional()
					.describe('A reference number for the quote document.'),
				date: DAY.optional().describe(
					'quote issue date. Format according to ISO-8601 (YYYY-MM-DD).',
				),
				currency: z
					.string()
					.optional()
					.describe('The ISO 4217 currency code of the quote.'),
				exchangeRate: z
					.number()
					.optional()
					.describe(
						'The exchange rate between the quote currency and the base currency of the agreement. The exchange rate expresses how much it will cost in base currency to buy 100 units of the quote currency.',
					),
				netAmount: z
					.number()
					.optional()
					.describe(
						'The total quote amount in the quote currency before all taxes and discounts have been applied.',
					),
				netAmountInBaseCurrency: z
					.number()
					.optional()
					.describe(
						'The total quote amount in the base currency of the agreement before all taxes and discounts have been applied.',
					),
				grossAmount: z
					.number()
					.optional()
					.describe(
						'The total quote amount in the quote currency after all taxes and discounts have been applied.',
					),
				grossAmountInBaseCurrency: z
					.number()
					.optional()
					.describe(
						'The total quote amount in the base currency of the agreement after all taxes and discounts have been applied.',
					),
				marginInBaseCurrency: z
					.number()
					.optional()
					.describe(
						'The difference between the cost price of the items on the quote and the sales net quote amount in base currency.',
					),
				marginPercentage: z
					.number()
					.optional()
					.describe(
						'The margin expressed as a percentage. If the net quote amount is less than the cost price this number will be negative.',
					),
				vatAmount: z
					.number()
					.optional()
					.describe(
						'The total amount of VAT on the quote in the quote currency. This will have the same sign as net amount',
					),
				roundingAmount: z
					.number()
					.optional()
					.describe(
						'The total rounding error, if any, on the quote in base currency.',
					),
				costPriceInBaseCurrency: z
					.number()
					.optional()
					.describe(
						'The total cost of the items on the quote in the base currency of the agreement.',
					),
				dueDate: DAY.optional().describe(
					"The date the quote, is due for payment. Format according to ISO-8601 (YYYY-MM-DD). This is only used if the terms of payment is of type 'duedate'.",
				),
				paymentTerms: paymentTerms6Input
					.optional()
					.describe('The terms of payment for the quote.'),
				customer: customer5Input
					.optional()
					.describe('The customer of the quote.'),
				recipient: recipient4Input.describe(
					'The actual recipient of the quote. This may be the same info found on the customer (and will probably be so in most cases) but it may also be a different recipient. For instance, the customer placing the quote may be ACME Headquarters, but the recipient of the quote may be ACME IT.',
				),
				deliveryLocation: deliveryLocation3Input
					.optional()
					.describe(
						'A reference to the place of delivery for the goods on the quote',
					),
				delivery: delivery3Input
					.optional()
					.describe(
						'The actual place of delivery for the goods on the quote. This is usually the same place as the one referenced in the deliveryLocation property, but may be edited as required.',
					),
				notes: notes2Input.optional().describe('Notes on the quote.'),
				references: references4Input
					.optional()
					.describe('Customer and company references related to this quote.'),
				project: project4Input
					.optional()
					.describe('The project the quote is connected to.'),
				lines: z
					.array(draftQuoteLineInput)
					.optional()
					.describe('An array containing the specific quote lines.'),
			})
			.describe('The whole quote'),
	}),
	'sentQuotes.get': z.strictObject({
		quoteNumber: segment.describe('Number of the quote'),
	}),
	'sentQuotes.delete': z.strictObject({
		quoteNumber: segment.describe('Number of the quote'),
	}),
	'archivedQuotes.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as date$gte:2026-11-01. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like.',
			),
		sort: z
			.string()
			.optional()
			.describe(
				'Field to sort by, with - in front for descending. Fields: as for filter',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'archivedQuotes.get': z.strictObject({
		quoteNumber: segment.describe('Number of the quote'),
	}),
	'paymentTerms.list': z.strictObject({
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'paymentTerms.create': z.strictObject({
		daysOfCredit: z
			.number()
			.int()
			.optional()
			.describe('The number of days before payment must be made.'),
		description: z
			.string()
			.max(1000)
			.optional()
			.describe('A description of the payment term.'),
		name: z.string().max(50).describe('The name of the payment term.'),
		paymentTermsType: z
			.enum([
				'net',
				'invoiceMonth',
				'paidInCash',
				'prepaid',
				'dueDate',
				'factoring',
				'invoiceWeekStartingSunday',
				'invoiceWeekStartingMonday',
				'creditcard',
			])
			.describe('The type of payment term.'),
		contraAccountForPrepaidAmount: contraAccountForPrepaidAmountInput
			.optional()
			.describe('The contra account for prepaid amount of the payment term.'),
		contraAccountForRemainderAmount: contraAccountForRemainderAmountInput
			.optional()
			.describe('The contra account for remainder amount of the payment term.'),
		percentageForPrepaidAmount: z
			.number()
			.optional()
			.describe('The % to be pre paid.'),
		percentageForRemainderAmount: z
			.number()
			.optional()
			.describe('The % to be post paid.'),
		creditCardCompany: creditCardCompanyInput
			.optional()
			.describe('The credit card company of the payment term.'),
	}),
	'paymentTerms.get': z.strictObject({
		paymentTermsNumber: segment.describe('Number of the payment terms'),
	}),
	'paymentTerms.update': z.strictObject({
		paymentTermsNumber: segment.describe('Number of the payment terms'),
		body: z
			.looseObject({
				daysOfCredit: z
					.number()
					.int()
					.optional()
					.describe('The number of days before payment must be made.'),
				description: z
					.string()
					.max(1000)
					.optional()
					.describe('A description of the payment term.'),
				name: z.string().max(50).describe('The name of the payment term.'),
				paymentTermsType: z
					.enum([
						'net',
						'invoiceMonth',
						'paidInCash',
						'prepaid',
						'dueDate',
						'factoring',
						'invoiceWeekStartingSunday',
						'invoiceWeekStartingMonday',
						'creditcard',
					])
					.describe('The type of payment term.'),
				contraAccountForPrepaidAmount: contraAccountForPrepaidAmountInput
					.optional()
					.describe(
						'The contra account for prepaid amount of the payment term.',
					),
				contraAccountForRemainderAmount: contraAccountForRemainderAmountInput
					.optional()
					.describe(
						'The contra account for remainder amount of the payment term.',
					),
				percentageForPrepaidAmount: z
					.number()
					.optional()
					.describe('The % to be pre paid.'),
				percentageForRemainderAmount: z
					.number()
					.optional()
					.describe('The % to be pre paid.'),
				creditCardCompany: creditCardCompanyInput
					.optional()
					.describe('The credit card company of the payment term.'),
			})
			.describe('The whole payment term, as it was read, with your changes'),
	}),
	'paymentTerms.delete': z.strictObject({
		paymentTermsNumber: segment.describe('Number of the payment terms'),
	}),
	'paymentTypes.list': z.strictObject({
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'paymentTypes.get': z.strictObject({
		paymentTypeNumber: segment.describe('Number of the payment type'),
	}),
	'agreement.get': z.strictObject({}),
	'agreement.updateUser': z.strictObject({
		body: z
			.looseObject({
				loginId: z.string().describe('The unique identifier of the user.'),
				email: z.string().describe('The email of the user.'),
				name: z.string().describe('The name of the user.'),
				agreementNumber: z
					.number()
					.int()
					.describe(
						'The unique identifier of the account of the currently logged user.',
					),
				language: z
					.looseObject({
						languageNumber: z
							.number()
							.int()
							.describe('The unique identifier of the language.'),
						name: z.string().describe('The name of the language.'),
						culture: z.string().describe('The IETF language tag.'),
					})
					.describe("The currently logged in user's language."),
			})
			.describe('The whole user, as it was read, with your changes'),
	}),
	'agreement.updateCompany': z.strictObject({
		body: z
			.looseObject({
				addressLine1: z.string().describe("The company's address."),
				addressLine2: z.string().optional().describe("The company's address."),
				zip: z.string().describe("The company's postcode."),
				city: z.string().describe("The company's city."),
				name: z.string().describe("The company's name."),
				country: z.string().optional().describe("The company's country."),
				phoneNumber: z.string().describe("The company's phone number."),
				attention: z.string().describe("The company's primary contact person."),
				website: z.string().optional().describe("The company's web site url."),
				email: z.string().describe("The company's email."),
				companyIdentificationNumber: z
					.string()
					.optional()
					.describe(
						"The company's identification number. For example CVR in Denmark.",
					),
				vatNumber: z
					.string()
					.optional()
					.describe(
						"The company's value added tax identification number. This field is only available to agreements in Sweden. Not to be mistaken for the danish CVR number, which is defined on the 'companyIdentificationNumber' property.",
					),
			})
			.describe('The whole company, as it was read, with your changes'),
	}),
	'agreement.updateBank': z.strictObject({
		body: z
			.looseObject({
				bankName: z.string().optional().describe('The name of the bank.'),
				bankSortCode: z
					.string()
					.optional()
					.describe('The registration number of the bank account.'),
				bankAccountNumber: z
					.string()
					.optional()
					.describe("The account number in the company's bank."),
				pbsCustomerGroupNumber: z
					.string()
					.describe(
						'Number used when registering an invoice to betalingsservice. Only used in Denmark.',
					),
				pbsFiSupplierNumber: z
					.string()
					.optional()
					.describe(
						'Number used when registering an invoice to betalingsservice. Only used in Denmark.',
					),
				bankGiroNumber: z
					.string()
					.optional()
					.describe(
						"The company's bankgiro number. Only used in Sweden and Norway.",
					),
				swiftCode: z
					.string()
					.max(20)
					.optional()
					.describe("The company's SWIFT code."),
				ibanNumber: z
					.string()
					.max(50)
					.optional()
					.describe("The company's IBAN number."),
				pbsNumber: z
					.string()
					.max(8)
					.optional()
					.describe("The company's PBS number."),
				eanLocationNumber: z
					.string()
					.min(13)
					.max(13)
					.optional()
					.describe("The company's EAN number."),
				giro: z
					.string()
					.max(20)
					.optional()
					.describe("The company's Giro number. Only used in Denmark."),
				plusGiroNumber: z
					.string()
					.optional()
					.describe("The company's Giro plus number."),
				bankgirotCustomerNumber: z
					.string()
					.optional()
					.describe("The company's bank Giro number. Only used in Sweden."),
			})
			.describe('The whole bankInformation, as it was read, with your changes'),
	}),
	'suppliers.list': z.strictObject({
		filter: z
			.string()
			.optional()
			.describe(
				'Only rows that match, such as name$like:Joe. Operators: $eq $ne $gt $gte $lt $lte $like $in $nin, joined with $and: or $or:. Not every field takes $like. Fields: address, bankAccount, barred, city, corporateIdentificationNumber, country, currency, defaultInvoiceText, email, name, supplierGroup.supplierGroupNumber, supplierNumber, zip',
			),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'suppliers.create': z.strictObject({
		address: z
			.string()
			.max(255)
			.optional()
			.describe('Address for the supplier including street and number.'),
		attention: z
			.looseObject({
				supplierContactNumber: z
					.number()
					.int()
					.describe('Unique number identifying the supplier contact.'),
			})
			.optional()
			.describe('Optional contact person at the supplier.'),
		bankAccount: z
			.string()
			.max(50)
			.optional()
			.describe("The supplier's bank account."),
		barred: z
			.boolean()
			.optional()
			.describe('Boolean indication of whether the supplier is barred.'),
		city: z.string().max(50).optional().describe("The supplier's city."),
		corporateIdentificationNumber: z
			.string()
			.max(40)
			.optional()
			.describe('Company Identification Number. For example CVR in Denmark.'),
		costAccount: costAccountInput
			.optional()
			.describe('Cost account for the supplier.'),
		country: z.string().max(50).optional().describe("The supplier's country."),
		currency: z
			.string()
			.min(3)
			.max(3)
			.describe('Default currency used when purchasing from the supplier.'),
		defaultInvoiceText: z
			.string()
			.max(100)
			.optional()
			.describe('The default invoice text for the supplier.'),
		email: z
			.string()
			.max(100)
			.optional()
			.describe(
				"The supplier's e-mail address. Note: you can specify multiple email addresses in this field, separated by a space.",
			),
		layout: layout3Input
			.optional()
			.describe(
				'Layout to be applied for invoices and other documents for this supplier.',
			),
		name: z.string().min(1).max(255).describe('The supplier name.'),
		paymentTerms: z
			.looseObject({
				paymentTermsNumber: z
					.number()
					.int()
					.min(1)
					.describe('A unique identifier of the payment term.'),
			})
			.describe('The default payment terms for the supplier.'),
		phone: z
			.string()
			.max(20)
			.optional()
			.describe("The supplier's phone number."),
		remittanceAdvice: remittanceAdvice2Input
			.optional()
			.describe('Remittance advice for the supplier.'),
		salesPerson: salesPerson3Input
			.optional()
			.describe(
				'Reference to the employee responsible for contact with this supplier.',
			),
		supplierContact: z
			.looseObject({
				supplierContactNumber: z
					.number()
					.int()
					.describe('Unique number identifying the supplier contact.'),
			})
			.optional()
			.describe('Reference to main contact employee at supplier.'),
		supplierGroup: z
			.looseObject({
				supplierGroupNumber: z
					.number()
					.int()
					.min(1)
					.describe('Unique number identifying the supplier group.'),
			})
			.describe('The supplier group of the supplier.'),
		supplierNumber: z
			.number()
			.int()
			.min(1)
			.max(999999999)
			.optional()
			.describe(
				'The supplier number is a positive unique numerical identifier with a maximum of 9 digits.',
			),
		vatZone: vatZone2Input.describe(
			'Indicates whether the supplier is located domestically, in Europe or elsewhere abroad',
		),
		zip: z.string().max(10).optional().describe('The suppliers zipcode.'),
	}),
	'suppliers.get': z.strictObject({
		supplierNumber: segment.describe('Number of the supplier'),
	}),
	'suppliers.update': z.strictObject({
		supplierNumber: segment.describe('Number of the supplier'),
		body: z
			.looseObject({
				address: z
					.string()
					.max(255)
					.optional()
					.describe('Address for the supplier including street and number.'),
				attention: z
					.looseObject({
						supplierContactNumber: z
							.number()
							.int()
							.optional()
							.describe('Unique number identifying the supplier contact.'),
					})
					.optional()
					.describe('Optional contact person at the supplier.'),
				bankAccount: z
					.string()
					.max(50)
					.optional()
					.describe("The supplier's bank account."),
				barred: z
					.boolean()
					.optional()
					.describe('Boolean indication of whether the supplier is barred.'),
				city: z.string().max(50).optional().describe("The supplier's city."),
				corporateIdentificationNumber: z
					.string()
					.max(40)
					.optional()
					.describe(
						'Company Identification Number. For example CVR in Denmark.',
					),
				costAccount: costAccountInput
					.optional()
					.describe('Cost account for the supplier.'),
				country: z
					.string()
					.max(50)
					.optional()
					.describe("The supplier's country."),
				currency: z
					.string()
					.min(3)
					.max(3)
					.describe('Default currency used when purchasing from the supplier.'),
				defaultInvoiceText: z
					.string()
					.max(100)
					.optional()
					.describe('The default invoice text for the supplier.'),
				email: z
					.string()
					.max(100)
					.optional()
					.describe(
						"The supplier's e-mail address. Note: you can specify multiple email addresses in this field, separated by a space.",
					),
				layout: layout3Input
					.optional()
					.describe(
						'Layout to be applied for invoices and other documents for this supplier.',
					),
				name: z.string().min(1).max(255).describe('The supplier name.'),
				paymentTerms: z
					.looseObject({
						paymentTermsNumber: z
							.number()
							.int()
							.min(1)
							.describe('A unique identifier of the payment term.'),
					})
					.describe('The default payment terms for the supplier.'),
				phone: z
					.string()
					.max(20)
					.optional()
					.describe("The supplier's phone number."),
				remittanceAdvice: remittanceAdvice2Input
					.optional()
					.describe('Remittance advice for the supplier.'),
				salesPerson: salesPerson3Input
					.optional()
					.describe(
						'Reference to the employee responsible for contact with this supplier.',
					),
				supplierContact: z
					.looseObject({
						supplierContactNumber: z
							.number()
							.int()
							.optional()
							.describe('Unique number identifying the supplier contact.'),
					})
					.optional()
					.describe('Reference to main contact employee at supplier.'),
				supplierGroup: z
					.looseObject({
						supplierGroupNumber: z
							.number()
							.int()
							.describe('Unique number identifying the supplier group.'),
					})
					.describe('The supplier group of the supplier.'),
				supplierNumber: z
					.number()
					.int()
					.min(1)
					.max(999999999)
					.describe(
						'The supplier number is a positive unique numerical identifier with a maximum of 9 digits.',
					),
				vatZone: vatZone2Input.describe(
					'Indicates whether the supplier is located domestically, in Europe or elsewhere abroad',
				),
				zip: z.string().max(10).optional().describe('The suppliers zipcode.'),
			})
			.describe('The whole supplier, as it was read, with your changes'),
	}),
	'suppliers.delete': z.strictObject({
		supplierNumber: segment.describe('Number of the supplier'),
	}),
	'units.list': z.strictObject({
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'units.create': z.strictObject({
		name: z.string().max(100).describe('The name of the unit.'),
	}),
	'units.get': z.strictObject({
		unitNumber: segment.describe('Number of the unit'),
	}),
	'units.update': z.strictObject({
		unitNumber: segment.describe('Number of the unit'),
		body: z
			.looseObject({
				name: z.string().max(100).describe('The new name of the unit.'),
			})
			.describe('The whole unit, as it was read, with your changes'),
	}),
	'units.delete': z.strictObject({
		unitNumber: segment.describe('Number of the unit'),
	}),
	'units.listProducts': z.strictObject({
		unitNumber: segment.describe('Number of the unit'),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'vatAccounts.list': z.strictObject({
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'vatAccounts.get': z.strictObject({
		id: segment.describe('ID, from the list'),
	}),
	'vatTypes.list': z.strictObject({
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'vatTypes.get': z.strictObject({
		vatTypeId: segment.describe('Number of the vat type'),
	}),
	'vatTypes.listReportSetups': z.strictObject({
		vatTypeId: segment.describe('Number of the vat type'),
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'vatTypes.getReportSetup': z.strictObject({
		vatTypeId: segment.describe('Number of the vat type'),
		vatReportSetupId: segment.describe('Number of the vat report setup'),
	}),
	'vatZones.list': z.strictObject({
		pagesize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Rows on a page, 20 if left out'),
		skippages: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Pages to skip, 0 for the first'),
	}),
	'vatZones.get': z.strictObject({
		vatZoneNumber: segment.describe('Number of the vat zone'),
	}),
};

export const economicEndpointOutputSchemas = {
	'accountingPeriods.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(accountingPeriodReply),
	}),
	'accountingPeriods.count': count,
	'accountingPeriods.get': accountingPeriodReply,
	'accountingYears.get': z.looseObject({
		year: text.nullish(),
		dateFrom: text.nullish(),
		dateTo: text.nullish(),
		isClosed: flag.nullish(),
		objectVersion: text.nullish(),
	}),
	'accountingYears.delete': z.null(),
	'accountingYears.count': count,
	'accountingYears.create': z.looseObject({ year: text }),
	'accounts.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(accountReply),
	}),
	'accounts.create': z.looseObject({ number: count }),
	'accounts.update': z.null(),
	'accounts.count': count,
	'accounts.get': accountReply,
	'accounts.delete': z.null(),
	'keyFigureCodes.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(keyFigureCodeReply),
	}),
	'keyFigureCodes.count': count,
	'keyFigureCodes.get': keyFigureCodeReply,
	'totalIntervals.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(totalIntervalReply),
	}),
	'totalIntervals.create': z.looseObject({ accountNumber: count }),
	'totalIntervals.update': z.null(),
	'totalIntervals.count': count,
	'totalIntervals.listOfAccount': z.array(totalIntervalReply),
	'totalIntervals.get': totalIntervalReply,
	'totalIntervals.delete': z.null(),
	'bookedEntries.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(
			z.looseObject({
				entryNumber: count.nullish(),
				accountNumber: count.nullish(),
				projectNumber: count.nullish(),
				amount: count.nullish(),
				amountInBaseCurrency: count.nullish(),
				currencyCode: text.nullish(),
				date: text.nullish(),
				dueDate: text.nullish(),
				text: text.nullish(),
				type: count.nullish(),
				vatAccountNumber: text.nullish(),
				voucherNumber: count.nullish(),
				customerNumber: count.nullish(),
				customerInvoiceNumber: count.nullish(),
				supplierNumber: count.nullish(),
				supplierInvoiceNumber: text.nullish(),
				remainder: count.nullish(),
				supplierPayment: z
					.looseObject({
						paymentType: count.nullish(),
						bank: text.nullish(),
						message: text.nullish(),
					})
					.nullish(),
				costTypeNumber: count.nullish(),
				objectVersion: text.nullish(),
			}),
		),
	}),
	'bookedEntries.count': count,
	'bookedEntries.match': z.null(),
	'bookedEntries.listMatchedPairs': z.looseObject({
		cursor: text.nullish(),
		items: z.array(
			z.looseObject({
				fromEntry: count.nullish(),
				fromEntryDate: text.nullish(),
				fromEntryAmount: count.nullish(),
				fromEntryAmountDKK: count.nullish(),
				toEntry: count.nullish(),
				toEntryDate: text.nullish(),
				toEntryAmount: count.nullish(),
				toEntryAmountDKK: count.nullish(),
				effectiveMatchDate: text.nullish(),
				creationDate: text.nullish(),
				matchedAmount: count.nullish(),
				matchedAmountInBaseCurrency: count.nullish(),
			}),
		),
	}),
	'budgetFigures.get': budgetFigureReply,
	'budgetFigures.delete': z.null(),
	'budgetFigures.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(budgetFigureReply),
	}),
	'budgetFigures.create': z.looseObject({ number: count }),
	'budgetFigures.update': z.null(),
	'budgetFigures.count': count,
	'customerContacts.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(customerContactReply),
	}),
	'customerContacts.create': z.looseObject({ number: count }),
	'customerContacts.update': z.null(),
	'customerContacts.count': count,
	'customerContacts.get': customerContactReply,
	'customerContacts.delete': z.null(),
	'customers.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(customerReply),
	}),
	'customers.create': z.looseObject({ customerNumber: count }),
	'customers.count': count,
	'customers.get': customerReply,
	'customers.update': z.null(),
	'customers.delete': z.null(),
	'deliveryLocations.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(deliveryLocationReply),
	}),
	'deliveryLocations.create': z.looseObject({ number: count }),
	'deliveryLocations.update': z.null(),
	'deliveryLocations.count': count,
	'deliveryLocations.get': deliveryLocationReply,
	'deliveryLocations.delete': z.null(),
	'customers.getDefaults': z.looseObject({
		defaultCustomerGroupNumber: count.nullish(),
		defaultLayoutNumber: count.nullish(),
		objectVersion: text.nullish(),
	}),
	'accountDimensions.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(
			z.looseObject({
				dimensionNumber: count.nullish(),
				dimensionKey: count.nullish(),
				isDistribution: flag.nullish(),
				objectVersion: text.nullish(),
				accountNumber: count.nullish(),
			}),
		),
	}),
	'accountDimensions.create': z.looseObject({ dimensionNumber: count }),
	'accountDimensions.update': z.null(),
	'accountDimensions.delete': z.null(),
	'accountDimensions.count': count,
	'accountDimensions.createMany': z.looseObject({
		dimensionNumbers: z.array(count),
	}),
	'accountDimensions.updateMany': z.null(),
	'bookedEntryDimensions.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(
			z.looseObject({
				dimensionNumber: count.nullish(),
				dimensionKey: count.nullish(),
				isDistribution: flag.nullish(),
				objectVersion: text.nullish(),
				entryNumber: count.nullish(),
			}),
		),
	}),
	'bookedEntryDimensions.create': z.looseObject({ dimensionNumber: count }),
	'bookedEntryDimensions.update': z.null(),
	'bookedEntryDimensions.delete': z.null(),
	'bookedEntryDimensions.count': count,
	'bookedEntryDimensions.listChanges': z.array(
		z.looseObject({
			entryNumber: count.nullish(),
			dimension: count.nullish(),
			dimensionKeyFrom: count.nullish(),
			dimensionKeyTo: count.nullish(),
			timestamp: text.nullish(),
		}),
	),
	'bookedEntryDimensions.createMany': z.looseObject({
		dimensionNumbers: z.array(count),
	}),
	'bookedEntryDimensions.updateMany': z.null(),
	'bookedLineDimensions.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(
			z.looseObject({
				dimensionNumber: count.nullish(),
				dimensionKey: count.nullish(),
				isDistribution: flag.nullish(),
				objectVersion: text.nullish(),
				invoiceNumber: count.nullish(),
				lineNumber: count.nullish(),
			}),
		),
	}),
	'bookedLineDimensions.count': count,
	'budgetDimensions.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(
			z.looseObject({
				dimensionNumber: count.nullish(),
				dimensionKey: count.nullish(),
				isDistribution: flag.nullish(),
				objectVersion: text.nullish(),
				budgetFigureNumber: count.nullish(),
			}),
		),
	}),
	'budgetDimensions.create': z.looseObject({ dimensionNumber: count }),
	'budgetDimensions.update': z.null(),
	'budgetDimensions.delete': z.null(),
	'budgetDimensions.count': count,
	'budgetDimensions.createMany': z.looseObject({
		dimensionNumbers: z.array(count),
	}),
	'budgetDimensions.updateMany': z.null(),
	'distributions.get': distributionReply,
	'distributions.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(distributionReply),
	}),
	'distributions.count': count,
	'dimensions.get': dimensionReply,
	'dimensions.delete': z.null(),
	'dimensions.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(dimensionReply),
	}),
	'dimensions.create': z.looseObject({ number: count }),
	'dimensions.update': z.null(),
	'dimensions.count': count,
	'dimensionValues.get': dimensionValueReply,
	'dimensionValues.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(dimensionValueReply),
	}),
	'dimensionValues.create': z.looseObject({ key: count }),
	'dimensionValues.update': z.null(),
	'dimensionValues.delete': z.null(),
	'dimensionValues.count': count,
	'draftEntryDimensions.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(
			z.looseObject({
				dimensionNumber: count.nullish(),
				dimensionKey: count.nullish(),
				isDistribution: flag.nullish(),
				objectVersion: text.nullish(),
				journalNumber: count.nullish(),
				entryNumber: count.nullish(),
			}),
		),
	}),
	'draftEntryDimensions.create': z.looseObject({ dimensionNumber: count }),
	'draftEntryDimensions.update': z.null(),
	'draftEntryDimensions.delete': z.null(),
	'draftEntryDimensions.count': count,
	'draftEntryDimensions.createMany': z.looseObject({
		dimensionNumbers: z.array(count),
	}),
	'draftEntryDimensions.updateMany': z.null(),
	'salesLineDimensions.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(
			z.looseObject({
				dimensionNumber: count.nullish(),
				dimensionKey: count.nullish(),
				isDistribution: flag.nullish(),
				objectVersion: text.nullish(),
				documentNumber: count.nullish(),
				lineNumber: count.nullish(),
			}),
		),
	}),
	'salesLineDimensions.create': z.looseObject({ dimensionNumber: count }),
	'salesLineDimensions.update': z.null(),
	'salesLineDimensions.delete': z.null(),
	'salesLineDimensions.count': count,
	'salesLineDimensions.createMany': z.looseObject({
		dimensionNumbers: z.array(count),
	}),
	'salesLineDimensions.updateMany': z.null(),
	'attachedDocuments.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(attachedDocumentReply),
	}),
	'attachedDocuments.upload': z.looseObject({ number: count }),
	'attachedDocuments.count': count,
	'attachedDocuments.get': attachedDocumentReply,
	'attachedDocuments.delete': z.null(),
	'attachedDocuments.download': FileOutputSchema,
	'attachedDocuments.deleteMany': z.null(),
	'draftEntries.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(draftEntryReply),
	}),
	'draftEntries.create': z.looseObject({ entryNumber: count }),
	'draftEntries.update': z.null(),
	'draftEntries.count': count,
	'draftEntries.get': draftEntryReply,
	'draftEntries.delete': z.null(),
	'draftEntries.createMany': z.looseObject({ entryNumbers: z.array(count) }),
	'draftEntries.updateMany': z.null(),
	'draftEntries.deleteAllInJournal': z.null(),
	'accruals.get': accrualReply,
	'accruals.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(accrualReply),
	}),
	'accruals.create': z.looseObject({ entryNumber: count }),
	'accruals.update': z.null(),
	'accruals.delete': z.null(),
	'accruals.count': count,
	'journals.book': z.null(),
	'journals.bookDates': z.null(),
	'journals.bookEntries': z.null(),
	'journals.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(journalReply),
	}),
	'journals.create': z.looseObject({ number: count }),
	'journals.update': z.null(),
	'journals.count': count,
	'journals.get': journalReply,
	'journals.delete': z.null(),
	'productGroups.getAccrual': z.looseObject({
		accrualAccountId: count.nullish(),
		objectVersion: text.nullish(),
	}),
	'productGroups.updateAccrual': z.null(),
	'priceGroups.get': priceGroupReply,
	'priceGroups.delete': z.null(),
	'priceGroups.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(priceGroupReply),
	}),
	'priceGroups.create': z.looseObject({ number: count }),
	'priceGroups.update': z.null(),
	'priceGroups.count': count,
	'productGroups.count': count,
	'productGroups.get': z.looseObject({
		id: count,
		name: text.nullish(),
		domesticAccountId: count.nullish(),
		objectVersion: text.nullish(),
	}),
	'productGroups.delete': z.null(),
	'productGroups.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(productGroupReply),
	}),
	'productGroups.create': z.looseObject({ id: count }),
	'productGroups.update': z.null(),
	'products.get': productReply,
	'products.update': z.null(),
	'products.delete': z.null(),
	'products.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(productReply),
	}),
	'products.create': z.looseObject({ productNumber: text }),
	'products.count': count,
	'productPrices.get': productPriceReply,
	'productPrices.delete': z.null(),
	'productPrices.create': z.looseObject({ currency: text }),
	'productPrices.update': z.null(),
	'productPrices.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(productPriceReply),
	}),
	'productPrices.count': count,
	'specialPrices.get': specialPriceReply,
	'specialPrices.delete': z.null(),
	'specialPrices.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(specialPriceReply),
	}),
	'specialPrices.create': z.looseObject({ number: count }),
	'specialPrices.update': z.null(),
	'specialPrices.count': count,
	'specialPriceCurrencies.get': specialPriceCurrencyReply,
	'specialPriceCurrencies.delete': z.null(),
	'specialPriceCurrencies.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(specialPriceCurrencyReply),
	}),
	'specialPriceCurrencies.create': z.looseObject({ currency: text }),
	'specialPriceCurrencies.update': z.null(),
	'specialPriceCurrencies.count': count,
	'productGroups.getProject': z.looseObject({
		isInProject: flag.nullish(),
		projectAccountId: count.nullish(),
		objectVersion: text.nullish(),
	}),
	'productGroups.updateProject': z.null(),
	'productGroupZones.count': count,
	'productGroupZones.get': z.looseObject({
		id: count,
		accountId: count.nullish(),
		objectVersion: text.nullish(),
	}),
	'productGroupZones.delete': z.null(),
	'productGroupZones.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(productGroupZoneReply),
	}),
	'productGroupZones.create': z.looseObject({ id: count }),
	'productGroupZones.update': z.null(),
	'activities.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(activityReply),
	}),
	'activities.create': z.looseObject({ number: count }),
	'activities.update': z.null(),
	'activities.count': count,
	'activities.get': activityReply,
	'activities.listAllowed': z.array(activityReply),
	'activityGroups.get': activityGroupReply,
	'activityGroups.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(activityGroupReply),
	}),
	'activityGroups.create': z.looseObject({ number: count }),
	'activityGroups.count': count,
	'costTypeGroups.get': costTypeGroupReply,
	'costTypeGroups.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(costTypeGroupReply),
	}),
	'costTypeGroups.count': count,
	'costTypes.get': costTypeReply,
	'costTypes.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(costTypeReply),
	}),
	'costTypes.count': count,
	'employeeGroups.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(priceGroupReply),
	}),
	'employeeGroups.create': z.looseObject({ number: count }),
	'employeeGroups.update': z.null(),
	'employeeGroups.get': priceGroupReply,
	'employeeGroups.delete': z.null(),
	'employeeGroups.count': count,
	'employees.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(employeeReply),
	}),
	'employees.create': z.looseObject({ number: count }),
	'employees.update': z.null(),
	'employees.get': employeeReply,
	'employees.delete': z.null(),
	'employees.count': count,
	'mileagePrices.get': mileagePriceReply,
	'mileagePrices.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(mileagePriceReply),
	}),
	'mileages.get': mileageReply,
	'mileages.delete': z.null(),
	'mileages.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(mileageReply),
	}),
	'mileages.create': z.looseObject({ number: count }),
	'mileages.update': z.null(),
	'mileages.count': count,
	'mileages.approve': z.null(),
	'projectActivities.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(projectActivityReply),
	}),
	'projectActivities.create': z.looseObject({ number: count }),
	'projectActivities.update': z.null(),
	'projectActivities.get': projectActivityReply,
	'projectActivities.delete': z.null(),
	'projectActivities.count': count,
	'projectCustomers.get': priceGroupReply,
	'projectCustomers.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(priceGroupReply),
	}),
	'projectCustomers.count': count,
	'projectEmployeeGroups.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(priceGroupReply),
	}),
	'projectEmployeeGroups.create': z.looseObject({ number: count }),
	'projectEmployeeGroups.update': z.null(),
	'projectEmployeeGroups.get': priceGroupReply,
	'projectEmployeeGroups.delete': z.null(),
	'projectEmployeeGroups.count': count,
	'projectEmployees.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(projectEmployeeReply),
	}),
	'projectEmployees.create': z.looseObject({ number: count }),
	'projectEmployees.update': z.null(),
	'projectEmployees.count': count,
	'projectEmployees.get': projectEmployeeReply,
	'projectEmployees.delete': z.null(),
	'projectGroups.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(activityGroupReply),
	}),
	'projectGroups.create': z.looseObject({ number: count }),
	'projectGroups.count': count,
	'projectGroups.get': activityGroupReply,
	'projects.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(projectReply),
	}),
	'projects.create': z.looseObject({ number: count }),
	'projects.update': z.null(),
	'projects.count': count,
	'projects.get': projectReply,
	'projects.delete': z.null(),
	'projects.listAllowed': z.array(projectReply),
	'projectStatuses.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(projectStatuseReply),
	}),
	'projectStatuses.count': count,
	'projectStatuses.get': projectStatuseReply,
	'timeEntries.get': timeEntryReply,
	'timeEntries.delete': z.null(),
	'timeEntries.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(timeEntryReply),
	}),
	'timeEntries.create': z.looseObject({ number: count }),
	'timeEntries.update': z.null(),
	'timeEntries.count': count,
	'timeEntries.approve': z.null(),
	'timeEntryPrices.get': z.looseObject({
		number: count.nullish(),
		costPrice: count.nullish(),
		salesPrice: count.nullish(),
	}),
	'timeEntryPrices.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(
			z.looseObject({
				number: count.nullish(),
				costPrice: count.nullish(),
				salesPrice: count.nullish(),
			}),
		),
	}),
	'bookedInvoiceLines.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(bookedInvoiceLineReply),
	}),
	'bookedInvoiceLines.count': count,
	'bookedInvoiceLines.get': bookedInvoiceLineReply,
	'bookedInvoiceLines.listOfInvoice': z.array(bookedInvoiceLineReply),
	'draftInvoiceLines.get': draftInvoiceLineReply,
	'draftInvoiceLines.delete': z.null(),
	'draftInvoiceLines.listOfInvoice': z.array(draftInvoiceLineReply),
	'draftInvoiceLines.create': z.looseObject({ number: count }),
	'draftInvoiceLines.update': z.null(),
	'draftInvoiceLines.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(draftInvoiceLineReply),
	}),
	'draftInvoiceLines.count': count,
	'draftInvoiceLines.createMany': z.looseObject({ numbers: z.array(count) }),
	'draftInvoices.get': draftInvoiceReply,
	'draftInvoices.update': z.null(),
	'draftInvoices.delete': z.null(),
	'draftInvoices.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(draftInvoiceReply),
	}),
	'draftInvoices.create': z.looseObject({ number: count }),
	'draftInvoices.count': count,
	'draftInvoices.setSensitiveData': z.null(),
	'orderLines.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(orderLineReply),
	}),
	'orderLines.count': count,
	'orderLines.get': orderLineReply,
	'orderLines.listOfOrder': z.array(orderLineReply),
	'quoteLines.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(quoteLineReply),
	}),
	'quoteLines.count': count,
	'quoteLines.get': quoteLineReply,
	'quoteLines.listOfQuote': z.array(quoteLineReply),
	'subscribers.get': subscriberReply,
	'subscribers.delete': z.null(),
	'subscribers.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(subscriberReply),
	}),
	'subscribers.create': z.looseObject({ number: count }),
	'subscribers.update': z.null(),
	'subscribers.count': count,
	'subscriptionLines.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(subscriptionLineReply),
	}),
	'subscriptionLines.count': count,
	'subscriptionLines.get': subscriptionLineReply,
	'subscriptionLines.delete': z.null(),
	'subscriptionLines.listOfSubscription': z.array(subscriptionLineReply),
	'subscriptionLines.create': z.looseObject({ number: count }),
	'subscriptionLines.update': z.null(),
	'subscriptions.get': subscriptionReply,
	'subscriptions.delete': z.null(),
	'subscriptions.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(subscriptionReply),
	}),
	'subscriptions.create': z.looseObject({ number: count }),
	'subscriptions.update': z.null(),
	'subscriptions.count': count,
	'supplierContacts.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(supplierContactReply),
	}),
	'supplierContacts.create': z.looseObject({ number: count }),
	'supplierContacts.update': z.null(),
	'supplierContacts.count': count,
	'supplierContacts.get': supplierContactReply,
	'supplierContacts.delete': z.null(),
	'supplierGroups.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(supplierGroupReply),
	}),
	'supplierGroups.create': z.looseObject({ number: count }),
	'supplierGroups.update': z.null(),
	'supplierGroups.count': count,
	'supplierGroups.get': supplierGroupReply,
	'supplierGroups.delete': z.null(),
	'webhooks.listEventTypes': z.array(
		z.looseObject({
			name: text.nullish(),
			description: text.nullish(),
			mergeFields: z
				.array(
					z.looseObject({
						fieldName: text.nullish(),
						description: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'webhooks.get': webhookReply,
	'webhooks.delete': z.null(),
	'webhooks.list': z.looseObject({
		cursor: text.nullish(),
		items: z.array(webhookReply),
	}),
	'webhooks.create': z.looseObject({ eventType: text }),
	'webhooks.update': z.null(),
	'webhooks.count': count,
	'accountingYears.listEntries': z.looseObject({
		collection: z.array(
			z.looseObject({
				account: z
					.looseObject({ accountNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				amount: count.nullish(),
				supplierInvoiceNumber: text.nullish(),
				amountInBaseCurrency: count.nullish(),
				currency: text.nullish(),
				date: text.nullish(),
				dueDate: text.nullish(),
				departmentalDistribution: z
					.looseObject({
						departmentalDistributionNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				project: z
					.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				costType: z
					.looseObject({
						costTypeNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				entryNumber: count.nullish(),
				text: text.nullish(),
				entryType: text.nullish(),
				vatAccount: z
					.looseObject({ vatCode: text.nullish(), self: text.nullish() })
					.nullish(),
				customer: z
					.looseObject({
						customerNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				supplier: z
					.looseObject({
						supplierNumber: count.nullish(),
						supplierGroup: z
							.looseObject({
								supplierGroupNumber: count.nullish(),
								self: text.nullish(),
							})
							.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				unit1: z
					.looseObject({ unitNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				unit2: z
					.looseObject({ unitNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				quantity1: count.nullish(),
				quantity2: count.nullish(),
				voucherNumber: count.nullish(),
				bookedInvoice: z
					.looseObject({
						bookedInvoiceNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				invoiceNumber: text.nullish(),
				remainder: count.nullish(),
				remainderInBaseCurrency: count.nullish(),
				paymentDetails: paymentDetailsReply.nullish(),
				self: text.nullish(),
			}),
		),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'accountingYears.listTotals': z.looseObject({
		collection: z.array(accountingYearReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'accountingPeriods.listEntries': z.looseObject({
		collection: z.array(accountingPeriod2Reply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'accountingPeriods.listTotals': z.looseObject({
		collection: z.array(accountingYearReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'accounts.listEntries': z.looseObject({
		collection: z.array(
			z.looseObject({
				account: z
					.looseObject({ accountNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				amount: count.nullish(),
				supplierInvoiceNumber: text.nullish(),
				amountInBaseCurrency: count.nullish(),
				currency: text.nullish(),
				date: text.nullish(),
				dueDate: text.nullish(),
				departmentalDistribution: z
					.looseObject({
						departmentalDistributionNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				project: z
					.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				costType: z
					.looseObject({
						costTypeNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				entryNumber: count.nullish(),
				text: text.nullish(),
				entryType: text.nullish(),
				vatAccount: z
					.looseObject({ vatCode: text.nullish(), self: text.nullish() })
					.nullish(),
				customer: z
					.looseObject({
						customerNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				supplier: z
					.looseObject({
						supplierNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				unit1: z
					.looseObject({ unitNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				unit2: z
					.looseObject({ unitNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				quantity1: count.nullish(),
				quantity2: count.nullish(),
				voucherNumber: count.nullish(),
				bookedInvoice: z
					.looseObject({
						bookedInvoiceNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				invoiceNumber: count.nullish(),
				remainder: count.nullish(),
				remainderInBaseCurrency: count.nullish(),
				paymentDetails: paymentDetailsReply.nullish(),
				self: text.nullish(),
			}),
		),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'accounts.getTotals': accountingYearReply,
	'accounts.listPeriodEntries': z.looseObject({
		collection: z.array(accountingPeriod2Reply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'accounts.getPeriodTotals': accountingYearReply,
	'appRoles.list': z.looseObject({
		collection: z.array(appRoleReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'appRoles.get': appRoleReply,
	'currencies.list': z.looseObject({
		collection: z.array(currencyReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'currencies.get': currencyReply,
	'customerGroups.list': z.looseObject({
		collection: z.array(customerGroupReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'customerGroups.create': customerGroupReply,
	'customerGroups.get': customerGroupReply,
	'customerGroups.update': customerGroupReply,
	'customerGroups.delete': z.null(),
	'customerGroups.listCustomers': z.looseObject({
		collection: z.array(
			z.looseObject({
				barred: flag.nullish(),
				address: text.nullish(),
				balance: count.nullish(),
				corporateIdentificationNumber: text.nullish(),
				pNumber: text.nullish(),
				city: text.nullish(),
				country: text.nullish(),
				creditLimit: count.nullish(),
				currency: text.nullish(),
				customerGroup: z
					.looseObject({
						customerGroupNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				customerNumber: count.nullish(),
				ean: text.nullish(),
				email: text.nullish(),
				vatZone: z
					.looseObject({ vatZoneNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				layout: z
					.looseObject({ layoutNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				name: text.nullish(),
				paymentTerms: z
					.looseObject({
						paymentTermsNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				zip: text.nullish(),
				publicEntryNumber: text.nullish(),
				telephoneAndFaxNumber: text.nullish(),
				mobilePhone: text.nullish(),
				vatNumber: text.nullish(),
				website: text.nullish(),
				attention: z
					.looseObject({
						customerContactNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				customerContact: z
					.looseObject({
						customerContactNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				salesPerson: z
					.looseObject({
						employeeNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				self: text.nullish(),
			}),
		),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'customers.getInvoiceTemplate': z.looseObject({
		date: text.nullish(),
		currency: text.nullish(),
		exchangeRate: count.nullish(),
		dueDate: text.nullish(),
		paymentTerms: z
			.looseObject({
				paymentTermsNumber: count.nullish(),
				self: text.nullish(),
			})
			.nullish(),
		customer: z
			.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
			.nullish(),
		recipient: z
			.looseObject({
				name: text.nullish(),
				address: text.nullish(),
				zip: text.nullish(),
				city: text.nullish(),
				country: text.nullish(),
				ean: text.nullish(),
				publicEntryNumber: text.nullish(),
				attention: z
					.looseObject({
						customerContactNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				vatZone: z
					.looseObject({ vatZoneNumber: count.nullish(), self: text.nullish() })
					.nullish(),
			})
			.nullish(),
		deliveryLocation: z
			.looseObject({
				deliveryLocationNumber: count.nullish(),
				self: text.nullish(),
			})
			.nullish(),
		delivery: deliveryReply.nullish(),
		references: z
			.looseObject({
				customerContact: z
					.looseObject({
						customerContactNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				salesPerson: z
					.looseObject({
						employeeNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'customers.listLineTemplates': z.looseObject({
		collection: z.array(
			z.looseObject({
				description: text.nullish(),
				product: z
					.looseObject({ productNumber: text.nullish(), self: text.nullish() })
					.nullish(),
				self: text.nullish(),
			}),
		),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'customers.getLineTemplate': z.looseObject({
		description: text.nullish(),
		unit: z
			.looseObject({ unitNumber: count.nullish(), self: text.nullish() })
			.nullish(),
		product: z
			.looseObject({ productNumber: text.nullish(), self: text.nullish() })
			.nullish(),
		quantity: count.nullish(),
		unitNetPrice: count.nullish(),
		discountPercentage: count.nullish(),
		unitCostPrice: count.nullish(),
		marginInBaseCurrency: count.nullish(),
		marginPercentage: count.nullish(),
		self: text.nullish(),
	}),
	'customers.listDraftInvoices': z.looseObject({
		collection: z.array(
			z.looseObject({
				draftInvoiceNumber: count.nullish(),
				date: text.nullish(),
				currency: text.nullish(),
				exchangeRate: count.nullish(),
				netAmount: count.nullish(),
				netAmountInBaseCurrency: count.nullish(),
				grossAmount: count.nullish(),
				grossAmountInBaseCurrency: count.nullish(),
				marginInBaseCurrency: count.nullish(),
				marginPercentage: count.nullish(),
				vatAmount: count.nullish(),
				roundingAmount: count.nullish(),
				costPriceInBaseCurrency: count.nullish(),
				dueDate: text.nullish(),
				paymentTerms: paymentTermsReply.nullish(),
				customer: z
					.looseObject({
						customerNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				recipient: recipientReply.nullish(),
				deliveryLocation: z
					.looseObject({
						deliveryLocationNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				delivery: deliveryReply.nullish(),
				notes: z
					.looseObject({
						heading: text.nullish(),
						textLine1: text.nullish(),
						textLine2: text.nullish(),
					})
					.nullish(),
				references: referencesReply.nullish(),
				pdf: z.looseObject({ download: text.nullish() }).nullish(),
				templates: z
					.looseObject({
						bookingInstructions: text.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				self: text.nullish(),
			}),
		),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'customers.listBookedInvoices': z.looseObject({
		collection: z.array(
			z.looseObject({
				bookedInvoiceNumber: count.nullish(),
				date: text.nullish(),
				currency: text.nullish(),
				netAmount: count.nullish(),
				netAmountInBaseCurrency: count.nullish(),
				grossAmount: count.nullish(),
				vatAmount: count.nullish(),
				roundingAmount: count.nullish(),
				remainder: count.nullish(),
				remainderInBaseCurrency: count.nullish(),
				dueDate: text.nullish(),
				paymentTerms: paymentTermsReply.nullish(),
				customer: z
					.looseObject({
						customerNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				recipient: recipientReply.nullish(),
				deliveryLocation: z
					.looseObject({
						deliveryLocationNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				delivery: deliveryReply.nullish(),
				notes: z
					.looseObject({
						heading: text.nullish(),
						textLine1: text.nullish(),
						textLine2: text.nullish(),
					})
					.nullish(),
				references: referencesReply.nullish(),
				pdf: z.looseObject({ download: text.nullish() }).nullish(),
				layout: z
					.looseObject({ layoutNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				project: z
					.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				self: text.nullish(),
			}),
		),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'departmentalDistributions.list': z.looseObject({
		collection: z.array(
			z.looseObject({
				departmentalDistributionNumber: count.nullish(),
				name: text.nullish(),
				distributionType: text.nullish(),
				distributions: z.array(distribution2Reply).nullish(),
				self: text.nullish(),
			}),
		),
		subCollections: map.nullish(),
		self: text.nullish(),
	}),
	'departmentalDistributions.listDepartments': z.looseObject({
		collection: z.array(departmentalDistributionReply),
		subCollections: map.nullish(),
		self: text.nullish(),
	}),
	'departmentalDistributions.getDepartment': departmentalDistributionReply,
	'departmentalDistributions.listDistributions': z.looseObject({
		collection: z.array(departmentalDistributionReply),
		subCollections: map.nullish(),
		self: text.nullish(),
	}),
	'departmentalDistributions.getDistribution': departmentalDistributionReply,
	'departments.list': z.looseObject({
		collection: z.array(
			z.looseObject({
				departmentNumber: count.nullish(),
				name: text.nullish(),
				barred: flag.nullish(),
				self: text.nullish(),
			}),
		),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'departments.get': z.looseObject({
		departmentNumber: count.nullish(),
		name: text.nullish(),
		barred: flag.nullish(),
		self: text.nullish(),
	}),
	'employees.listCustomers': z.looseObject({
		collection: z.array(
			z.looseObject({
				address: text.nullish(),
				balance: count.nullish(),
				barred: flag.nullish(),
				city: text.nullish(),
				corporateIdentificationNumber: text.nullish(),
				pNumber: text.nullish(),
				country: text.nullish(),
				creditLimit: count.nullish(),
				currency: text.nullish(),
				customerNumber: count.nullish(),
				ean: text.nullish(),
				email: text.nullish(),
				lastUpdated: text.nullish(),
				name: text.nullish(),
				publicEntryNumber: text.nullish(),
				telephoneAndFaxNumber: text.nullish(),
				mobilePhone: text.nullish(),
				vatNumber: text.nullish(),
				website: text.nullish(),
				zip: text.nullish(),
				contacts: text.nullish(),
				deliveryLocations: text.nullish(),
				attention: z
					.looseObject({
						customerContactNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				customerContact: z
					.looseObject({
						customerContactnumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				customerGroup: z
					.looseObject({
						customerGroupNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				layout: z
					.looseObject({ layoutNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				paymentTerms: z
					.looseObject({
						paymentTermsNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				salesPerson: z
					.looseObject({
						employeeNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				vatZone: z
					.looseObject({ vatZoneNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				templates: z
					.looseObject({
						invoice: text.nullish(),
						invoiceLine: text.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				totals: z
					.looseObject({
						drafts: text.nullish(),
						booked: text.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				invoices: z
					.looseObject({
						drafts: text.nullish(),
						booked: text.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				self: text.nullish(),
			}),
		),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'draftInvoices.downloadPdf': FileOutputSchema,
	'draftInvoices.book': draftInvoice2Reply,
	'draftInvoices.bookWithNumber': draftInvoice2Reply,
	'bookedInvoices.list': z.looseObject({
		collection: z.array(
			z.looseObject({
				bookedInvoiceNumber: count.nullish(),
				date: text.nullish(),
				currency: text.nullish(),
				exchangeRate: count.nullish(),
				netAmount: count.nullish(),
				netAmountInBaseCurrency: count.nullish(),
				grossAmount: count.nullish(),
				grossAmountInBaseCurrency: count.nullish(),
				vatAmount: count.nullish(),
				roundingAmount: count.nullish(),
				remainder: count.nullish(),
				remainderInBaseCurrency: count.nullish(),
				dueDate: text.nullish(),
				paymentTerms: paymentTermsReply.nullish(),
				customer: z
					.looseObject({
						customerNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				recipient: recipientReply.nullish(),
				deliveryLocation: z
					.looseObject({
						deliveryLocationNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				delivery: deliveryReply.nullish(),
				notes: z
					.looseObject({
						heading: text.nullish(),
						textLine1: text.nullish(),
						textLine2: text.nullish(),
					})
					.nullish(),
				references: referencesReply.nullish(),
				pdf: z.looseObject({ download: text.nullish() }).nullish(),
				layout: z
					.looseObject({ layoutNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				project: z
					.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				sent: text.nullish(),
				self: text.nullish(),
			}),
		),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'bookedInvoices.get': draftInvoice2Reply,
	'bookedInvoices.downloadPdf': FileOutputSchema,
	'draftInvoices.getBookingTemplate': z.looseObject({
		draftInvoice: z
			.looseObject({
				draftInvoiceNumber: count.nullish(),
				self: text.nullish(),
			})
			.nullish(),
		self: text.nullish(),
	}),
	'invoiceTotals.get': z.looseObject({
		drafts: draftsReply.nullish(),
		booked: z
			.looseObject({
				netAmountInBaseCurrency: count.nullish(),
				invoiceCount: count.nullish(),
				description: text.nullish(),
				paid: draftsReply.nullish(),
				unpaid: z
					.looseObject({
						netAmountInBaseCurrency: count.nullish(),
						grossRemainderInBaseCurrency: count.nullish(),
						invoiceCount: count.nullish(),
						description: text.nullish(),
						overdue: z
							.looseObject({
								netAmountInBaseCurrency: count.nullish(),
								grossRemainderInBaseCurrency: count.nullish(),
								invoiceCount: count.nullish(),
								description: text.nullish(),
								self: text.nullish(),
							})
							.nullish(),
						notOverdue: draftsReply.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				self: text.nullish(),
			})
			.nullish(),
		predefinedPeriodFilters: z
			.looseObject({
				lastFifteenDays: z
					.looseObject({ description: text.nullish(), self: text.nullish() })
					.nullish(),
				lastMonth: z
					.looseObject({ description: text.nullish(), self: text.nullish() })
					.nullish(),
				lastSevenDays: z
					.looseObject({ description: text.nullish(), self: text.nullish() })
					.nullish(),
				lastThirtyDays: z
					.looseObject({ description: text.nullish(), self: text.nullish() })
					.nullish(),
				lastWeek: z
					.looseObject({ description: text.nullish(), self: text.nullish() })
					.nullish(),
				lastYear: z
					.looseObject({ description: text.nullish(), self: text.nullish() })
					.nullish(),
				thisMonth: z
					.looseObject({ description: text.nullish(), self: text.nullish() })
					.nullish(),
				thisWeek: z
					.looseObject({ description: text.nullish(), self: text.nullish() })
					.nullish(),
				thisYear: z
					.looseObject({ description: text.nullish(), self: text.nullish() })
					.nullish(),
			})
			.nullish(),
		self: text.nullish(),
	}),
	'invoiceTotals.getDrafts': z.looseObject({
		netAmountInBaseCurrency: count.nullish(),
		invoiceCount: count.nullish(),
		maxDate: text.nullish(),
		minDate: text.nullish(),
		customers: text.nullish(),
		accountingYears: text.nullish(),
		periods: text.nullish(),
		employees: text.nullish(),
		self: text.nullish(),
	}),
	'invoiceTotals.getDraftsOfCustomer': z.looseObject({
		netAmountInBaseCurrency: count.nullish(),
		invoiceCount: count.nullish(),
		maxDate: text.nullish(),
		minDate: text.nullish(),
		customer: z
			.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
			.nullish(),
		accountingYears: text.nullish(),
		periods: text.nullish(),
		employees: text.nullish(),
		self: text.nullish(),
	}),
	'invoiceTotals.getDraftsOfCustomerInYear': invoiceTotalReply,
	'invoiceTotals.getDraftsOfCustomerInPeriod': invoiceTotal2Reply,
	'invoiceTotals.getDraftsOfEmployee': z.looseObject({
		netAmountInBaseCurrency: count.nullish(),
		invoiceCount: count.nullish(),
		maxDate: text.nullish(),
		minDate: text.nullish(),
		employee: z
			.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
			.nullish(),
		accountingYears: text.nullish(),
		periods: text.nullish(),
		customers: text.nullish(),
		self: text.nullish(),
	}),
	'invoiceTotals.getDraftsOfEmployeeInYear': invoiceTotalReply,
	'invoiceTotals.getDraftsOfEmployeeInPeriod': invoiceTotal2Reply,
	'invoiceTotals.getBooked': z.looseObject({
		netAmountInBaseCurrency: count.nullish(),
		invoiceCount: count.nullish(),
		maxDate: text.nullish(),
		minDate: text.nullish(),
		customers: text.nullish(),
		accountingYears: text.nullish(),
		periods: text.nullish(),
		employees: text.nullish(),
		paid: text.nullish(),
		unpaid: text.nullish(),
		self: text.nullish(),
	}),
	'invoiceTotals.getPaid': z.looseObject({
		netAmountInBaseCurrency: count.nullish(),
		invoiceCount: count.nullish(),
		maxDate: text.nullish(),
		minDate: text.nullish(),
		customers: text.nullish(),
		accountingYears: text.nullish(),
		periods: text.nullish(),
		employees: text.nullish(),
		self: text.nullish(),
	}),
	'invoiceTotals.getUnpaid': z.looseObject({
		netAmountInBaseCurrency: count.nullish(),
		invoiceCount: count.nullish(),
		maxDate: text.nullish(),
		minDate: text.nullish(),
		grossRemainderInBaseCurrency: count.nullish(),
		customers: text.nullish(),
		accountingYears: text.nullish(),
		periods: text.nullish(),
		employees: text.nullish(),
		overdue: text.nullish(),
		notOverdue: text.nullish(),
		self: text.nullish(),
	}),
	'invoiceTotals.getOverdue': invoiceTotal3Reply,
	'invoiceTotals.getNotOverdue': invoiceTotal3Reply,
	'invoiceTotals.listDraftsByCustomer': z.looseObject({
		netAmountInBaseCurrency: count.nullish(),
		invoiceCount: count.nullish(),
		maxDate: text.nullish(),
		minDate: text.nullish(),
		customers: z.array(
			z.looseObject({
				netAmountInBaseCurrency: count.nullish(),
				invoiceCount: count.nullish(),
				maxDate: text.nullish(),
				minDate: text.nullish(),
				self: text.nullish(),
				customer: z
					.looseObject({
						customerNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
			}),
		),
		self: text.nullish(),
	}),
	'invoiceTotals.listDraftsByEmployee': z.looseObject({
		netAmountInBaseCurrency: count.nullish(),
		invoiceCount: count.nullish(),
		maxDate: text.nullish(),
		minDate: text.nullish(),
		employees: z.array(
			z.looseObject({
				netAmountInBaseCurrency: count.nullish(),
				invoiceCount: count.nullish(),
				maxDate: text.nullish(),
				minDate: text.nullish(),
				self: text.nullish(),
				employee: z
					.looseObject({
						employeeNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
			}),
		),
		self: text.nullish(),
	}),
	'bookedInvoices.listPaid': z.looseObject({
		collection: z.array(bookedInvoiceReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'bookedInvoices.listUnpaid': z.looseObject({
		collection: z.array(bookedInvoiceReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'bookedInvoices.listOverdue': z.looseObject({
		collection: z.array(bookedInvoiceReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'bookedInvoices.listNotDue': z.looseObject({
		collection: z.array(bookedInvoiceReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'bookedInvoices.listSent': z.looseObject({
		collection: z.array(bookedInvoice3Reply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'bookedInvoices.getSent': z.looseObject({
		id: count,
		invoice: z
			.looseObject({
				bookedInvoiceNumber: count.nullish(),
				self: text.nullish(),
			})
			.nullish(),
		status: text.nullish(),
		sendBy: text.nullish(),
		creationDate: text.nullish(),
		createdBy: text.nullish(),
		recipient: z
			.looseObject({
				name: text.nullish(),
				mobilePhone: text.nullish(),
				ean: text.nullish(),
			})
			.nullish(),
		self: text.nullish(),
	}),
	'draftInvoices.downloadAttachment': FileOutputSchema,
	'draftInvoices.uploadAttachment': z.null(),
	'draftInvoices.deleteAttachment': z.null(),
	'draftOrders.downloadAttachment': FileOutputSchema,
	'draftOrders.uploadAttachment': z.null(),
	'draftOrders.deleteAttachment': z.null(),
	'draftQuotes.downloadAttachment': FileOutputSchema,
	'draftQuotes.uploadAttachment': z.null(),
	'draftQuotes.deleteAttachment': z.null(),
	'vouchers.list': z.looseObject({
		collection: z.array(
			z.looseObject({
				voucherNumber: count.nullish(),
				accountingYear: z
					.looseObject({ year: text.nullish(), self: text.nullish() })
					.nullish(),
				journal: z
					.looseObject({ journalNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				entries: entriesReply.nullish(),
			}),
		),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'vouchers.create': z.array(voucherReply),
	'vouchers.get': voucherReply,
	'vouchers.getAttachment': z.looseObject({
		createdAt: text.nullish(),
		description: text.nullish(),
		file: text.nullish(),
		pages: count.nullish(),
		self: text.nullish(),
	}),
	'vouchers.downloadAttachment': FileOutputSchema,
	'vouchers.uploadAttachment': z.null(),
	'vouchers.addAttachmentPages': z.null(),
	'vouchers.deleteAttachment': z.null(),
	'layouts.list': z.looseObject({
		collection: z.array(layoutReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'layouts.get': layoutReply,
	'draftOrders.list': z.looseObject({
		collection: z.array(draftOrderReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'draftOrders.create': draftOrder3Reply,
	'draftOrders.get': draftOrder3Reply,
	'draftOrders.update': draftOrder3Reply,
	'draftOrders.delete': z.null(),
	'draftOrders.getInvoiceTemplate': map,
	'sentOrders.list': z.looseObject({
		collection: z.array(draftOrderReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'sentOrders.create': sentOrderReply,
	'sentOrders.get': sentOrderReply,
	'sentOrders.delete': z.null(),
	'archivedOrders.list': z.looseObject({
		collection: z.array(
			z.looseObject({
				orderNumber: count.nullish(),
				date: text.nullish(),
				currency: text.nullish(),
				exchangeRate: count.nullish(),
				netAmount: count.nullish(),
				netAmountInBaseCurrency: count.nullish(),
				grossAmount: count.nullish(),
				grossAmountInBaseCurrency: count.nullish(),
				marginInBaseCurrency: count.nullish(),
				marginPercentage: count.nullish(),
				vatAmount: count.nullish(),
				roundingAmount: count.nullish(),
				costPriceInBaseCurrency: count.nullish(),
				dueDate: text.nullish(),
				paymentTerms: paymentTerms3Reply.nullish(),
				customer: z
					.looseObject({
						customerNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				recipient: recipientReply.nullish(),
				deliveryLocation: z
					.looseObject({
						deliveryLocationNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				delivery: deliveryReply.nullish(),
				notes: z
					.looseObject({
						heading: text.nullish(),
						textLine1: text.nullish(),
						textLine2: text.nullish(),
					})
					.nullish(),
				references: referencesReply.nullish(),
				project: z
					.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				pdf: z.looseObject({ download: text.nullish() }).nullish(),
				soap: z
					.looseObject({
						orderHandle: z.looseObject({ id: count.nullish() }).nullish(),
					})
					.nullish(),
				self: text.nullish(),
			}),
		),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'archivedOrders.get': z.looseObject({
		orderNumber: count.nullish(),
		date: text.nullish(),
		currency: text.nullish(),
		exchangeRate: count.nullish(),
		netAmount: count.nullish(),
		netAmountInBaseCurrency: count.nullish(),
		grossAmount: count.nullish(),
		grossAmountInBaseCurrency: count.nullish(),
		marginInBaseCurrency: count.nullish(),
		marginPercentage: count.nullish(),
		vatAmount: count.nullish(),
		roundingAmount: count.nullish(),
		costPriceInBaseCurrency: count.nullish(),
		dueDate: text.nullish(),
		paymentTerms: paymentTermsReply.nullish(),
		customer: z
			.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
			.nullish(),
		recipient: recipientReply.nullish(),
		deliveryLocation: z
			.looseObject({
				deliveryLocationNumber: count.nullish(),
				self: text.nullish(),
			})
			.nullish(),
		delivery: deliveryReply.nullish(),
		notes: z
			.looseObject({
				heading: text.nullish(),
				textLine1: text.nullish(),
				textLine2: text.nullish(),
			})
			.nullish(),
		references: referencesReply.nullish(),
		project: z
			.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
			.nullish(),
		pdf: z.looseObject({ download: text.nullish() }).nullish(),
		soap: z
			.looseObject({
				orderHandle: z.looseObject({ id: count.nullish() }).nullish(),
			})
			.nullish(),
		lines: z.array(sentOrderLineReply).nullish(),
		self: text.nullish(),
	}),
	'draftQuotes.list': z.looseObject({
		collection: z.array(draftQuoteReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'draftQuotes.create': draftQuote3Reply,
	'draftQuotes.get': draftQuote3Reply,
	'draftQuotes.update': draftQuote3Reply,
	'draftQuotes.delete': z.null(),
	'draftQuotes.getInvoiceTemplate': map,
	'draftQuotes.getOrderTemplate': map,
	'sentQuotes.list': z.looseObject({
		collection: z.array(draftQuoteReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'sentQuotes.create': sentQuoteReply,
	'sentQuotes.get': sentQuoteReply,
	'sentQuotes.delete': z.null(),
	'archivedQuotes.list': z.looseObject({
		collection: z.array(
			z.looseObject({
				quoteNumber: count.nullish(),
				date: text.nullish(),
				currency: text.nullish(),
				exchangeRate: count.nullish(),
				netAmount: count.nullish(),
				netAmountInBaseCurrency: count.nullish(),
				grossAmount: count.nullish(),
				grossAmountInBaseCurrency: count.nullish(),
				marginInBaseCurrency: count.nullish(),
				marginPercentage: count.nullish(),
				vatAmount: count.nullish(),
				roundingAmount: count.nullish(),
				costPriceInBaseCurrency: count.nullish(),
				dueDate: text.nullish(),
				paymentTerms: paymentTerms5Reply.nullish(),
				customer: z
					.looseObject({
						customerNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				recipient: recipientReply.nullish(),
				deliveryLocation: z
					.looseObject({
						deliveryLocationNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				delivery: deliveryReply.nullish(),
				notes: z
					.looseObject({
						heading: text.nullish(),
						textLine1: text.nullish(),
						textLine2: text.nullish(),
					})
					.nullish(),
				references: referencesReply.nullish(),
				project: z
					.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				pdf: z.looseObject({ download: text.nullish() }).nullish(),
				soap: z
					.looseObject({
						quoteHandle: z.looseObject({ id: count.nullish() }).nullish(),
					})
					.nullish(),
				self: text.nullish(),
			}),
		),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'archivedQuotes.get': z.looseObject({
		quoteNumber: count.nullish(),
		date: text.nullish(),
		currency: text.nullish(),
		exchangeRate: count.nullish(),
		netAmount: count.nullish(),
		netAmountInBaseCurrency: count.nullish(),
		grossAmount: count.nullish(),
		grossAmountInBaseCurrency: count.nullish(),
		marginInBaseCurrency: count.nullish(),
		marginPercentage: count.nullish(),
		vatAmount: count.nullish(),
		roundingAmount: count.nullish(),
		costPriceInBaseCurrency: count.nullish(),
		dueDate: text.nullish(),
		paymentTerms: paymentTermsReply.nullish(),
		customer: z
			.looseObject({ customerNumber: count.nullish(), self: text.nullish() })
			.nullish(),
		recipient: recipientReply.nullish(),
		deliveryLocation: z
			.looseObject({
				deliveryLocationNumber: count.nullish(),
				self: text.nullish(),
			})
			.nullish(),
		delivery: deliveryReply.nullish(),
		notes: z
			.looseObject({
				heading: text.nullish(),
				textLine1: text.nullish(),
				textLine2: text.nullish(),
			})
			.nullish(),
		references: referencesReply.nullish(),
		project: z
			.looseObject({ projectNumber: count.nullish(), self: text.nullish() })
			.nullish(),
		pdf: z.looseObject({ download: text.nullish() }).nullish(),
		soap: z
			.looseObject({
				quoteHandle: z.looseObject({ id: count.nullish() }).nullish(),
			})
			.nullish(),
		lines: z.array(sentOrderLineReply).nullish(),
		self: text.nullish(),
	}),
	'paymentTerms.list': z.looseObject({
		collection: z.array(paymentTermReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'paymentTerms.create': paymentTermReply,
	'paymentTerms.get': paymentTermReply,
	'paymentTerms.update': paymentTermReply,
	'paymentTerms.delete': z.null(),
	'paymentTypes.list': z.looseObject({
		collection: z.array(paymentTypeReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'paymentTypes.get': paymentTypeReply,
	'agreement.get': z.looseObject({
		agreementNumber: count.nullish(),
		agreementType: z
			.looseObject({
				agreementTypeNumber: count.nullish(),
				name: text.nullish(),
			})
			.nullish(),
		userName: text.nullish(),
		signupDate: text.nullish(),
		user: z
			.looseObject({
				loginId: text.nullish(),
				email: text.nullish(),
				name: text.nullish(),
				agreementNumber: count.nullish(),
				language: z
					.looseObject({
						languageNumber: count.nullish(),
						name: text.nullish(),
						culture: text.nullish(),
						self: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		company: z
			.looseObject({
				addressLine1: text.nullish(),
				addressLine2: text.nullish(),
				zip: text.nullish(),
				city: text.nullish(),
				name: text.nullish(),
				country: text.nullish(),
				phoneNumber: text.nullish(),
				attention: text.nullish(),
				website: text.nullish(),
				email: text.nullish(),
				companyIdentificationNumber: text.nullish(),
				vatNumber: text.nullish(),
			})
			.nullish(),
		bankInformation: z
			.looseObject({
				bankName: text.nullish(),
				bankSortCode: text.nullish(),
				bankAccountNumber: text.nullish(),
				pbsCustomerGroupNumber: text.nullish(),
				pbsFiSupplierNumber: text.nullish(),
				bankGiroNumber: text.nullish(),
			})
			.nullish(),
		application: z
			.looseObject({
				appNumber: count.nullish(),
				name: text.nullish(),
				appPublicToken: text.nullish(),
				created: text.nullish(),
				requiredRoles: z
					.array(
						z.looseObject({
							roleNumber: count.nullish(),
							name: text.nullish(),
							self: text.nullish(),
						}),
					)
					.nullish(),
				self: text.nullish(),
			})
			.nullish(),
		settings: z
			.looseObject({
				baseCurrency: text.nullish(),
				defaultPaymentTerm: text.nullish(),
				internationalLedger: text.nullish(),
			})
			.nullish(),
		companyAffiliation: text.nullish(),
		canSendElectronicInvoice: flag.nullish(),
		modules: z
			.array(
				z.looseObject({
					moduleNumber: count.nullish(),
					name: text.nullish(),
					self: text.nullish(),
				}),
			)
			.nullish(),
		self: text.nullish(),
	}),
	'agreement.updateUser': map,
	'agreement.updateCompany': map,
	'agreement.updateBank': map,
	'suppliers.list': z.looseObject({
		collection: z.array(
			z.looseObject({
				address: text.nullish(),
				attention: z
					.looseObject({
						supplierContactNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				bankAccount: text.nullish(),
				barred: flag.nullish(),
				city: text.nullish(),
				contacts: text.nullish(),
				corporateIdentificationNumber: text.nullish(),
				costAccount: z
					.looseObject({ accountNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				country: text.nullish(),
				currency: text.nullish(),
				defaultInvoiceText: text.nullish(),
				email: text.nullish(),
				layout: z
					.looseObject({ layoutNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				name: text.nullish(),
				paymentTerms: z
					.looseObject({
						paymentTermsNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				phone: text.nullish(),
				remittanceAdvice: remittanceAdviceReply.nullish(),
				salesPerson: z
					.looseObject({
						employeeNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				supplierContact: z
					.looseObject({
						supplierContactNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				supplierGroup: z
					.looseObject({
						supplierGroupNumber: count.nullish(),
						self: text.nullish(),
					})
					.nullish(),
				supplierNumber: count.nullish(),
				vatZone: z
					.looseObject({ vatZoneNumber: count.nullish(), self: text.nullish() })
					.nullish(),
				zip: text.nullish(),
				self: text.nullish(),
			}),
		),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'suppliers.create': supplier2Reply,
	'suppliers.get': supplier2Reply,
	'suppliers.update': supplier2Reply,
	'suppliers.delete': z.null(),
	'units.list': z.looseObject({
		collection: z.array(
			z.looseObject({
				unitNumber: count.nullish(),
				name: text.nullish(),
				self: text.nullish(),
			}),
		),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'units.create': unit4Reply,
	'units.get': unit4Reply,
	'units.update': unit4Reply,
	'units.delete': z.null(),
	'units.listProducts': map,
	'vatAccounts.list': z.looseObject({
		collection: z.array(vatAccountReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'vatAccounts.get': vatAccountReply,
	'vatTypes.list': z.looseObject({
		collection: z.array(vatTypeReply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'vatTypes.get': vatTypeReply,
	'vatTypes.listReportSetups': map,
	'vatTypes.getReportSetup': map,
	'vatZones.list': z.looseObject({
		collection: z.array(vatZone3Reply),
		metaData: map.nullish(),
		pagination: map.nullish(),
		self: text.nullish(),
	}),
	'vatZones.get': vatZone3Reply,
};
