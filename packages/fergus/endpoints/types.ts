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
// The API reference leaves these open: details that depend on the kind of record.
const open = z.json();

/** An exact moment with its time zone, such as 2027-06-01T12:00:00Z. */
const instant = z.iso.datetime({ offset: true });
const day = z.iso.date();

const FROM_BOOK = [
	'itemName',
	'itemPrice',
	'itemCost',
	'salesAccountId',
	'isLabour',
];
/** Fergus drops a price, cost or name beside a price book item, and the quote would carry another price than the one asked for. Sections can hold sections, at any depth. */
// The inner sections are open JSON, so every part is looked at before it is used.
function quoteFault(sections: unknown): string | undefined {
	for (const section of Array.isArray(sections) ? sections : []) {
		const { lineItems, sections: inner } = Object(section);
		for (const line of Array.isArray(lineItems) ? lineItems : []) {
			const item = Object(line);
			const extra = FROM_BOOK.find((name) => item[name] !== undefined);
			if (item.priceBookLineItemId !== undefined && extra)
				return `Leave out ${extra}: the price book sets it for a line with priceBookLineItemId`;
			const rate = item.discountRate;
			if (
				rate !== undefined &&
				!(typeof rate === 'number' && rate >= 0 && rate <= 1)
			)
				return 'Give discountRate as a fraction, such as 0.1 for 10 %';
		}
		const fault = quoteFault(inner);
		if (fault) return fault;
	}
	return undefined;
}

const upsertQuoteSectionInput = z.strictObject({
	name: z.string(),
	favouriteSectionId: z
		.union([
			id,
			z.strictObject({
				value: z.number(),
				combined: z.boolean().optional(),
				lineItemMultiplier: z
					.number()
					.optional()
					.describe('How many times the lines of the favourite count.'),
			}),
		])
		.optional(),
	favouriteSectionIds: z
		.union([
			z.array(id),
			z.array(
				z.strictObject({
					value: z.number(),
					combined: z.boolean().optional(),
					lineItemMultiplier: z
						.number()
						.optional()
						.describe('How many times the lines of the favourite count.'),
				}),
			),
		])
		.optional(),
	sectionLineItemMultiplier: z
		.number()
		.optional()
		.describe(
			'How many times the lines of this section count. 1 when you leave it out. quotes.get does not show it.',
		),
	parentSectionId: id.optional(),
	description: z.string().optional(),
	sortOrder: z.number().optional(),
	lineItems: z
		.array(
			z.strictObject({
				quoteLineItemId: id.optional(),
				priceBookLineItemId: id
					.optional()
					.describe(
						'The item of a price book. Fergus then sets the name, price, cost, sales account and labour of the line itself, so leave those out.',
					),
				itemName: z
					.string()
					.optional()
					.describe('The name of a line without a price book item.'),
				itemQuantity: z
					.number()
					.optional()
					.describe('How many. 1 when you leave it out.'),
				itemPrice: z
					.number()
					.optional()
					.describe(
						'The price of one before any discount, for a line without a price book item. When you leave it out and itemCost is more than 0, Fergus works it out from the cost.',
					),
				itemCost: z
					.number()
					.optional()
					.describe(
						'What one costs you, for a line without a price book item. 0 when you leave it out.',
					),
				salesAccountId: id
					.optional()
					.describe(
						'The sales account of a line without a price book item. Fergus takes the default account when you leave it out.',
					),
				discountRate: z
					.number()
					.min(0)
					.max(1)
					.optional()
					.describe(
						'The discount as a fraction of itemPrice, not a percentage: 0.1 is 10 % off, 0.5 is half price, 1 gives the line away.',
					),
				isLabour: z
					.boolean()
					.optional()
					.describe(
						'Whether the line is labour, for a line without a price book item.',
					),
				sortOrder: z.number().optional(),
				isCombined: z.boolean().optional(),
				combinedItemName: z.string().optional(),
			}),
		)
		.optional(),
	sections: z.array(open).optional(),
});
const contactItemPayloadInput = z.strictObject({
	id: id.optional(),
	contactType: z
		.enum(['email', 'phone', 'mobile', 'other', 'fax', 'website'])
		.describe(
			'The type of this contact item. It can be one of the following: email, phone, mobile, other, fax, website',
		),
	contactValue: z.string().describe('The value of this contact item.'),
});
const personPayloadInput = z.strictObject({
	firstName: z.string().min(1),
	lastName: z.string().optional(),
	position: z.string().optional(),
	company: z.string().optional(),
	contactItems: z.array(contactItemPayloadInput).optional(),
});
const addressPayloadInput = z.strictObject({
	address1: z.string(),
	address2: z.string().optional(),
	addressSuburb: z.string().optional(),
	addressCity: z.string().optional(),
	addressRegion: z.string().optional(),
	addressPostcode: z.string().optional(),
	addressCountry: z.string().optional(),
});
const siteAddressPayloadInput = z.strictObject({
	address1: z.string(),
	address2: z.string().optional(),
	addressSuburb: z.string().optional(),
	addressCity: z.string().optional(),
	addressRegion: z.string().optional(),
	addressPostcode: z.string().optional(),
	addressCountry: z.string().optional(),
	latitude: z
		.number()
		.min(-90)
		.max(90)
		.nullable()
		.optional()
		.describe(
			'The latitude of the site in decimal degrees, between -90 and 90.',
		),
	longitude: z
		.number()
		.min(-180)
		.max(180)
		.nullable()
		.optional()
		.describe(
			'The longitude of the site in decimal degrees, between -180 and 180.',
		),
});
const customFieldValidationRequestInput = z.strictObject({
	min: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Lowest number for int and decimal fields, or fewest characters for string fields.',
		),
	max: z
		.number()
		.nullable()
		.optional()
		.describe(
			'Highest number for int and decimal fields, or most characters for string fields.',
		),
	regex: z
		.string()
		.nullable()
		.optional()
		.describe(
			'A regular expression string values must match, in PCRE syntax without delimiters, up to 255 characters, e.g. ^WS-\\d+$.',
		),
});
const customFieldRecordValuesRequestInput = z.strictObject({
	entityId: id.describe("The record's id."),
	values: z
		.record(
			z.string(),
			z.union([z.string(), z.number(), z.boolean()]).nullable(),
		)
		.describe(
			"Values by field key, each typed as SetCustomFieldValueRequest.value is. null removes the field's value. 1 to 100 fields.",
		),
});
const linksReply = z.looseObject({
	href: text.nullish(),
	rel: text.nullish(),
	type: text.nullish(),
});
const favouritesFolderReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	parentId: text.nullish(),
	createdAt: text.nullish(),
	children: z.array(open).nullish(),
	sortOrder: count.nullish(),
	sections: z
		.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				createdAt: text.nullish(),
				links: linksReply.nullish(),
			}),
		)
		.nullish(),
});
const paginationReply = z.looseObject({
	perPage: count.nullish(),
	pageCount: count.nullish(),
	links: z
		.looseObject({
			self: text.nullish(),
			previous: text.nullish(),
			next: text.nullish(),
		})
		.nullish(),
});
const jobCustomerReply = z.looseObject({
	id: text.nullish(),
	customerFullName: text.nullish(),
});
const jobSiteAddressReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	address1: text.nullish(),
	address2: text.nullish(),
	addressSuburb: text.nullish(),
	addressCity: text.nullish(),
	addressRegion: text.nullish(),
	addressCountry: text.nullish(),
	addressPostcode: text.nullish(),
});
const contactItemReply = z.looseObject({
	id: text.nullish(),
	contactType: text.nullish(),
	contactValue: text.nullish(),
});
const jobReplySchema = z.looseObject({
	id: text.nullish(),
	jobNo: text.nullish(),
	jobNumber: text.nullish(),
	description: text.nullish(),
	longDescription: text.nullish(),
	createdAt: text.nullish(),
	lastModified: text.nullish(),
	jobType: text.nullish(),
	status: text.nullish(),
	assignedGroups: z.array(text).nullish(),
	customer: jobCustomerReply.nullish(),
	siteAddress: jobSiteAddressReply.nullish(),
	mainContact: z
		.looseObject({
			id: text.nullish(),
			firstName: text.nullish(),
			lastName: text.nullish(),
			contactItems: z.array(contactItemReply).nullish(),
		})
		.nullish(),
	activeQuote: z
		.looseObject({
			id: text.nullish(),
			versionNumber: count.nullish(),
			guid: text.nullish(),
			title: text.nullish(),
			description: text.nullish(),
			quoteDate: text.nullish(),
			isSent: flag.nullish(),
			isAccepted: flag.nullish(),
			isSuperseded: flag.nullish(),
			isLocked: flag.nullish(),
			voidedAt: text.nullish(),
			declinedAt: text.nullish(),
			createdAt: text.nullish(),
			lastModified: text.nullish(),
			publishedAt: text.nullish(),
			dueDate: text.nullish(),
			dueDays: text.nullish(),
			isDraft: flag.nullish(),
			total: count.nullish(),
		})
		.nullish(),
	onHold: flag.nullish(),
	archived: flag.nullish(),
	customerReference: text.nullish(),
	parentJobId: text.nullish(),
	jobVariants: z.array(count).nullish(),
	links: z.array(linksReply).nullish(),
});
export interface JobReply extends z.infer<typeof jobReplySchema> {}
const jobReply: z.ZodType<JobReply> = jobReplySchema;
const jobPhaseReply = z.looseObject({
	id: text.nullish(),
	jobId: text.nullish(),
	description: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	title: text.nullish(),
	status: text.nullish(),
	assignedGroups: z.array(text).nullish(),
	links: z.array(linksReply).nullish(),
});
const quoteTotalReply = z.looseObject({
	subTotal: count.nullish(),
	discount: count.nullish(),
	discountedSubTotal: count.nullish(),
	gst: count.nullish(),
	total: count.nullish(),
});
const quoteConfigReplySchema = z.looseObject({
	showDocumentTotals: flag.nullish(),
	showLineItemPrices: flag.nullish(),
	showLineItemTotals: flag.nullish(),
	showLineItemQuantities: flag.nullish(),
	showSectionTotals: flag.nullish(),
	showLabourPrices: flag.nullish(),
	showMaterialPrices: flag.nullish(),
	showLabourSummary: flag.nullish(),
	showMaterialSummary: flag.nullish(),
	showAllLineItems: flag.nullish(),
	mainColour: text.nullish(),
	accentColour: text.nullish(),
	fontColour: text.nullish(),
	orientation: text.nullish(),
	fontSizeOverride: text.nullish(),
	indentCustomerAddress: flag.nullish(),
});
export interface QuoteConfigReply
	extends z.infer<typeof quoteConfigReplySchema> {}
const quoteConfigReply: z.ZodType<QuoteConfigReply> = quoteConfigReplySchema;
const quoteSectionReplySchema = z.looseObject({
	sectionId: text.nullish(),
	name: text.nullish(),
	sortOrder: count.nullish(),
	parentSectionId: text.nullish(),
	description: text.nullish(),
	selectionMode: text.nullish(),
	sectionConfig: z
		.looseObject({
			showAllLineItems: flag.nullish(),
			showPrices: flag.nullish(),
			showTotals: flag.nullish(),
			showSummary: flag.nullish(),
			showQuantities: flag.nullish(),
		})
		.nullish(),
	lineItems: z
		.array(
			z.looseObject({
				quoteLineItemId: text.nullish(),
				priceBookLineItemId: text.nullish(),
				itemName: text.nullish(),
				itemQuantity: count.nullish(),
				unitOfMeasureSell: text.nullish(),
				itemPrice: count.nullish(),
				itemRrp: count.nullish(),
				itemCost: count.nullish(),
				salesAccountId: text.nullish(),
				isLabour: flag.nullish(),
				sortOrder: count.nullish(),
				discountRate: count.nullish(),
				isCombined: flag.nullish(),
				combinedItemId: text.nullish(),
				combinedItemName: text.nullish(),
			}),
		)
		.nullish(),
	sections: z.array(open).nullish(),
});
export interface QuoteSectionReply
	extends z.infer<typeof quoteSectionReplySchema> {}
const quoteSectionReply: z.ZodType<QuoteSectionReply> = quoteSectionReplySchema;
const quoteReplySchema = z.looseObject({
	id: text.nullish(),
	versionNumber: count.nullish(),
	jobId: text.nullish(),
	guid: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	footerText: text.nullish(),
	quoteDate: text.nullish(),
	isSent: flag.nullish(),
	isAccepted: flag.nullish(),
	isSuperseded: flag.nullish(),
	isLocked: flag.nullish(),
	isDraft: flag.nullish(),
	createdAt: text.nullish(),
	lastModified: text.nullish(),
	publishedAt: text.nullish(),
	dueDate: text.nullish(),
	declinedAt: text.nullish(),
	voidedAt: text.nullish(),
	acceptedAt: text.nullish(),
	dueDays: text.nullish(),
	acceptedBy: text.nullish(),
	attn: text.nullish(),
	receiverPostalAddress: text.nullish(),
	receiverFullName: text.nullish(),
	jobNo: count.nullish(),
	totals: quoteTotalReply.nullish(),
	quoteConfig: quoteConfigReply.nullish(),
	sections: z
		.array(
			z.looseObject({
				sectionId: text.nullish(),
				name: text.nullish(),
				sortOrder: count.nullish(),
				parentSectionId: text.nullish(),
				description: text.nullish(),
				selectionMode: text.nullish(),
				sectionConfig: z
					.looseObject({
						showAllLineItems: flag.nullish(),
						showPrices: flag.nullish(),
						showTotals: flag.nullish(),
						showSummary: flag.nullish(),
						showQuantities: flag.nullish(),
					})
					.nullish(),
				lineItems: z
					.array(
						z.looseObject({
							quoteLineItemId: text.nullish(),
							priceBookLineItemId: text.nullish(),
							itemName: text.nullish(),
							itemQuantity: count.nullish(),
							unitOfMeasureSell: text.nullish(),
							itemPrice: count.nullish(),
							itemRrp: count.nullish(),
							itemCost: count.nullish(),
							salesAccountId: text.nullish(),
							isLabour: flag.nullish(),
							sortOrder: count.nullish(),
							discountRate: count.nullish(),
							isCombined: flag.nullish(),
							combinedItemId: text.nullish(),
							combinedItemName: text.nullish(),
						}),
					)
					.nullish(),
				sections: z.array(quoteSectionReply).nullish(),
			}),
		)
		.nullish(),
	deposit: z
		.looseObject({
			optionType: text.nullish(),
			optionValue: count.nullish(),
			isPaid: flag.nullish(),
			invoiceGuid: text.nullish(),
			invoiceUrl: text.nullish(),
		})
		.nullish(),
	links: z
		.array(
			z.looseObject({
				href: text.nullish(),
				rel: text.nullish(),
				type: text.nullish(),
			}),
		)
		.nullish(),
});
export interface QuoteReply extends z.infer<typeof quoteReplySchema> {}
const quoteReply: z.ZodType<QuoteReply> = quoteReplySchema;
const acceptQuoteDataReply = z.looseObject({
	depositPaymentUrl: text.nullish(),
	id: text.nullish(),
	versionNumber: count.nullish(),
	jobId: text.nullish(),
	guid: text.nullish(),
});
const quoteTaxedSubtotalsReply = z.looseObject({
	taxed: count.nullish(),
	exempt: count.nullish(),
	mixed: flag.nullish(),
});
const quoteTotalsReply = z.looseObject({
	sectionTotals: z
		.array(
			z.looseObject({
				sectionId: text.nullish(),
				subTotal: count.nullish(),
				discount: count.nullish(),
				discountedSubTotal: count.nullish(),
				gst: count.nullish(),
				total: count.nullish(),
			}),
		)
		.nullish(),
	quoteTotal: quoteTotalReply.nullish(),
	taxedSubtotals: quoteTaxedSubtotalsReply.nullish(),
});
const customerInvoiceReplySchema = z.looseObject({
	id: text.nullish(),
	jobId: text.nullish(),
	customerId: text.nullish(),
	attn: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	invoiceNumber: text.nullish(),
	receiverEmail: text.nullish(),
	receiverFullName: text.nullish(),
	receiverPostalAddress: text.nullish(),
	dueDate: text.nullish(),
	dueDays: z.union([count, text]).nullish(),
	invoiceDate: text.nullish(),
	paidAt: text.nullish(),
	subtotal: count.nullish(),
	taxValue: count.nullish(),
	totalPaid: count.nullish(),
	taxRate: count.nullish(),
	type: text.nullish(),
	status: text.nullish(),
	isSent: flag.nullish(),
	isFinal: flag.nullish(),
	createdAt: text.nullish(),
	fergusPayEnabled: flag.nullish(),
	directDebitStatus: text.nullish(),
	links: z.array(linksReply).nullish(),
});
export interface CustomerInvoiceReply
	extends z.infer<typeof customerInvoiceReplySchema> {}
const customerInvoiceReply: z.ZodType<CustomerInvoiceReply> =
	customerInvoiceReplySchema;
const invoiceSectionReplySchema = z.looseObject({
	sectionId: text.nullish(),
	name: text.nullish(),
	sortOrder: count.nullish(),
	parentSectionId: text.nullish(),
	description: text.nullish(),
	lineItems: z
		.array(
			z.looseObject({
				priceBookLineItemId: text.nullish(),
				itemName: text.nullish(),
				itemQuantity: count.nullish(),
				unitOfMeasureSell: text.nullish(),
				itemPrice: count.nullish(),
				salesAccountId: text.nullish(),
				isLabour: flag.nullish(),
				sortOrder: count.nullish(),
				discountRate: count.nullish(),
				isCombined: flag.nullish(),
				combinedItemId: text.nullish(),
				customerInvoiceLineItemId: text.nullish(),
				itemDescription: text.nullish(),
				isCardPaymentFee: flag.nullish(),
			}),
		)
		.nullish(),
	sections: z.array(open).nullish(),
});
export interface InvoiceSectionReply
	extends z.infer<typeof invoiceSectionReplySchema> {}
const invoiceSectionReply: z.ZodType<InvoiceSectionReply> =
	invoiceSectionReplySchema;
const detailedCustomerInvoiceReplySchema = z.looseObject({
	id: text.nullish(),
	jobId: text.nullish(),
	customerId: text.nullish(),
	attn: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	invoiceNumber: text.nullish(),
	receiverEmail: text.nullish(),
	receiverFullName: text.nullish(),
	receiverPostalAddress: text.nullish(),
	dueDate: text.nullish(),
	dueDays: z.union([count, text]).nullish(),
	invoiceDate: text.nullish(),
	paidAt: text.nullish(),
	subtotal: count.nullish(),
	taxValue: count.nullish(),
	totalPaid: count.nullish(),
	taxRate: count.nullish(),
	type: text.nullish(),
	status: text.nullish(),
	isSent: flag.nullish(),
	isFinal: flag.nullish(),
	createdAt: text.nullish(),
	fergusPayEnabled: flag.nullish(),
	directDebitStatus: text.nullish(),
	links: z.array(linksReply).nullish(),
	customer: z
		.looseObject({
			id: text.nullish(),
			customerFullName: text.nullish(),
			links: z.array(linksReply).nullish(),
		})
		.nullish(),
	sections: z
		.array(
			z.looseObject({
				sectionId: text.nullish(),
				name: text.nullish(),
				sortOrder: count.nullish(),
				parentSectionId: text.nullish(),
				description: text.nullish(),
				lineItems: z
					.array(
						z.looseObject({
							priceBookLineItemId: text.nullish(),
							itemName: text.nullish(),
							itemQuantity: count.nullish(),
							unitOfMeasureSell: text.nullish(),
							itemPrice: count.nullish(),
							salesAccountId: text.nullish(),
							isLabour: flag.nullish(),
							sortOrder: count.nullish(),
							discountRate: count.nullish(),
							isCombined: flag.nullish(),
							combinedItemId: text.nullish(),
							customerInvoiceLineItemId: text.nullish(),
							itemDescription: text.nullish(),
							isCardPaymentFee: flag.nullish(),
						}),
					)
					.nullish(),
				sections: z.array(invoiceSectionReply).nullish(),
			}),
		)
		.nullish(),
});
export interface DetailedCustomerInvoiceReply
	extends z.infer<typeof detailedCustomerInvoiceReplySchema> {}
const detailedCustomerInvoiceReply: z.ZodType<DetailedCustomerInvoiceReply> =
	detailedCustomerInvoiceReplySchema;
const personContactReply = z.looseObject({
	id: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	position: text.nullish(),
	company: text.nullish(),
	contactItems: z.array(contactItemReply).nullish(),
});
const addressContactReply = z.looseObject({
	id: text.nullish(),
	address1: text.nullish(),
	address2: text.nullish(),
	addressSuburb: text.nullish(),
	addressCity: text.nullish(),
	addressRegion: text.nullish(),
	addressPostcode: text.nullish(),
	addressCountry: text.nullish(),
});
const pricingTierReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	isDefault: flag.nullish(),
	tierType: text.nullish(),
	markupRate: count.nullish(),
	createdAt: text.nullish(),
	links: z.array(linksReply).nullish(),
});
const customerReply = z.looseObject({
	id: text.nullish(),
	companyId: text.nullish(),
	customerFullName: text.nullish(),
	createdAt: text.nullish(),
	mainContact: personContactReply.nullish(),
	physicalAddress: addressContactReply.nullish(),
	postalAddress: addressContactReply.nullish(),
	billingContact: personContactReply.nullish(),
	pricingTier: pricingTierReply.nullish(),
	customerSource: text.nullish(),
	links: z.array(linksReply).nullish(),
});
const siteReply = z.looseObject({
	id: text.nullish(),
	companyId: text.nullish(),
	name: text.nullish(),
	createdAt: text.nullish(),
	defaultContact: personContactReply.nullish(),
	billingContact: personContactReply.nullish(),
	physicalAddress: addressContactReply.nullish(),
	postalAddress: addressContactReply.nullish(),
	isArchived: flag.nullish(),
	deletedAt: text.nullish(),
	links: z.array(linksReply).nullish(),
});
const contactReply = z.looseObject({
	id: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	position: text.nullish(),
	company: text.nullish(),
	contactItems: z.array(contactItemReply).nullish(),
	contactType: text.nullish(),
	isMain: flag.nullish(),
	isBilling: flag.nullish(),
	customerId: text.nullish(),
	siteId: text.nullish(),
	createdAt: text.nullish(),
	modifiedAt: text.nullish(),
	links: z.array(linksReply).nullish(),
});
const enquiryWithJobIdsReplySchema = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	contactName: text.nullish(),
	address1: text.nullish(),
	address2: text.nullish(),
	addressSuburb: text.nullish(),
	addressRegion: text.nullish(),
	addressPostcode: text.nullish(),
	addressCity: text.nullish(),
	addressCountry: text.nullish(),
	description: text.nullish(),
	createdAt: text.nullish(),
	source: text.nullish(),
	status: text.nullish(),
	links: z.array(linksReply).nullish(),
	jobIds: z.array(text).nullish(),
});
export interface EnquiryWithJobIdsReply
	extends z.infer<typeof enquiryWithJobIdsReplySchema> {}
const enquiryWithJobIdsReply: z.ZodType<EnquiryWithJobIdsReply> =
	enquiryWithJobIdsReplySchema;
const enquiryReplySchema = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	contactName: text.nullish(),
	address1: text.nullish(),
	address2: text.nullish(),
	addressSuburb: text.nullish(),
	addressRegion: text.nullish(),
	addressPostcode: text.nullish(),
	addressCity: text.nullish(),
	addressCountry: text.nullish(),
	description: text.nullish(),
	createdAt: text.nullish(),
	source: text.nullish(),
	status: text.nullish(),
	links: z.array(linksReply).nullish(),
});
export interface EnquiryReply extends z.infer<typeof enquiryReplySchema> {}
const enquiryReply: z.ZodType<EnquiryReply> = enquiryReplySchema;
const stockOnHandItemReplySchema = z.looseObject({
	id: text.nullish(),
	itemDescription: text.nullish(),
	jobId: text.nullish(),
	jobPhaseId: text.nullish(),
	itemCost: count.nullish(),
	itemCostQuantity: count.nullish(),
	itemCostTotal: count.nullish(),
	itemPrice: count.nullish(),
	itemQuantity: count.nullish(),
	itemTotal: count.nullish(),
	priceBookLineItemId: text.nullish(),
	priceBookId: text.nullish(),
	createdBy: count.nullish(),
	dateEntered: text.nullish(),
	lastModified: text.nullish(),
	links: z.array(linksReply).nullish(),
});
export interface StockOnHandItemReply
	extends z.infer<typeof stockOnHandItemReplySchema> {}
const stockOnHandItemReply: z.ZodType<StockOnHandItemReply> =
	stockOnHandItemReplySchema;
const stockUsedItemReply = z.looseObject({
	productCode: text.nullish(),
	productName: text.nullish(),
	pricebookLineItemId: text.nullish(),
	pricebookId: text.nullish(),
	totalQty: count.nullish(),
});
const userReplySchema = z.looseObject({
	id: text.nullish(),
	companyId: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	email: text.nullish(),
	userType: text.nullish(),
	createdAt: text.nullish(),
	modifiedAt: text.nullish(),
	address: addressContactReply.nullish(),
	contactItems: z.array(contactItemReply).nullish(),
	payRate: count.nullish(),
	chargeOutRate: count.nullish(),
	status: text.nullish(),
	isOwner: flag.nullish(),
	links: z.array(linksReply).nullish(),
});
export interface UserReply extends z.infer<typeof userReplySchema> {}
const userReply: z.ZodType<UserReply> = userReplySchema;
const timeEntryReplySchema = z.looseObject({
	timeEntryId: text.nullish(),
	companyId: text.nullish(),
	userId: text.nullish(),
	user: text.nullish(),
	dateEntered: text.nullish(),
	startTime: text.nullish(),
	endTime: text.nullish(),
	isLocked: flag.nullish(),
	payRate: count.nullish(),
	chargeOutRate: count.nullish(),
	paidDuration: count.nullish(),
	unchargedTimeDuration: count.nullish(),
	unchargedTimeStart: text.nullish(),
	unchargedTimeType: text.nullish(),
	isUnchargedTimeUnpaid: flag.nullish(),
	workDescription: text.nullish(),
	jobId: text.nullish(),
	jobNo: count.nullish(),
	jobPhaseId: text.nullish(),
	jobPhaseTitle: text.nullish(),
	jobPhaseDetails: text.nullish(),
	links: z.array(linksReply).nullish(),
});
export interface TimeEntryReply extends z.infer<typeof timeEntryReplySchema> {}
const timeEntryReply: z.ZodType<TimeEntryReply> = timeEntryReplySchema;
const recurringEventDetailsReply = z.looseObject({
	startDate: text.nullish(),
	endDate: text.nullish(),
	rRule: text.nullish(),
	text: text.nullish(),
});
const calendarEventReplySchema = z.looseObject({
	id: text.nullish(),
	companyId: text.nullish(),
	userId: text.nullish(),
	userName: text.nullish(),
	groupId: text.nullish(),
	title: text.nullish(),
	description: text.nullish(),
	eventType: text.nullish(),
	jobPhaseId: text.nullish(),
	jobId: text.nullish(),
	startTime: text.nullish(),
	endTime: text.nullish(),
	isActive: flag.nullish(),
	isAllDay: flag.nullish(),
	isRecurring: flag.nullish(),
	recurringEventDetails: recurringEventDetailsReply.nullish(),
	createdAt: text.nullish(),
	links: z.array(linksReply).nullish(),
});
export interface CalendarEventReply
	extends z.infer<typeof calendarEventReplySchema> {}
const calendarEventReply: z.ZodType<CalendarEventReply> =
	calendarEventReplySchema;
const pricebookSearchItemReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	productCode: text.nullish(),
	priceBookId: text.nullish(),
	salesAccountId: text.nullish(),
	unitType: text.nullish(),
	costPrice: count.nullish(),
	retailPrice: count.nullish(),
	searchValues: text.nullish(),
	updatedAt: text.nullish(),
	supplierSku: text.nullish(),
	links: z.array(linksReply).nullish(),
});
const pricebookReply = z.looseObject({
	id: text.nullish(),
	supplierName: text.nullish(),
	supplierId: text.nullish(),
	type: text.nullish(),
	itemCount: count.nullish(),
	createdAt: text.nullish(),
	lastUpdatedAt: text.nullish(),
	supplierContact: z.array(contactItemReply).nullish(),
	links: z.array(linksReply).nullish(),
});
const pricebookItemPricingTierReply = z.looseObject({
	id: text.nullish(),
	price: count.nullish(),
	markup: count.nullish(),
	discountRate: count.nullish(),
	links: z.array(linksReply).nullish(),
});
const pricebookItemReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	productCode: text.nullish(),
	priceBookId: text.nullish(),
	unitType: text.nullish(),
	costPrice: count.nullish(),
	retailPrice: count.nullish(),
	searchValues: text.nullish(),
	updatedAt: text.nullish(),
	supplierSku: text.nullish(),
	pricingTier: z.array(pricebookItemPricingTierReply).nullish(),
	links: z.array(linksReply).nullish(),
});
const noteReplyReply = z.looseObject({
	id: text.nullish(),
	companyId: text.nullish(),
	entityId: text.nullish(),
	entityName: text.nullish(),
	text: text.nullish(),
	createdById: text.nullish(),
	createdAt: text.nullish(),
	isPinned: flag.nullish(),
	parentId: text.nullish(),
	links: z.array(linksReply).nullish(),
});
const noteReply = z.looseObject({
	id: text.nullish(),
	companyId: text.nullish(),
	entityId: text.nullish(),
	entityName: text.nullish(),
	text: text.nullish(),
	createdById: text.nullish(),
	createdAt: text.nullish(),
	isPinned: flag.nullish(),
	parentId: text.nullish(),
	links: z.array(linksReply).nullish(),
	replies: z.array(noteReplyReply).nullish(),
});
const companyReplySchema = z.looseObject({
	guid: text.nullish(),
	prefix: text.nullish(),
	name: text.nullish(),
	dateCreated: text.nullish(),
	active: flag.nullish(),
	hasTermsOfTrade: flag.nullish(),
	hasLogo: flag.nullish(),
	contact: z
		.looseObject({
			firstName: text.nullish(),
			lastName: text.nullish(),
			position: text.nullish(),
			companyName: text.nullish(),
			address1: text.nullish(),
			address2: text.nullish(),
			addressSuburb: text.nullish(),
			addressCity: text.nullish(),
			addressRegion: text.nullish(),
			addressPostcode: text.nullish(),
			addressCountry: text.nullish(),
			contactItems: z
				.array(
					z.looseObject({
						contactType: text.nullish(),
						contactValue: text.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	settings: z
		.array(
			z.looseObject({
				settingKey: text.nullish(),
				settingValue: text.nullish(),
			}),
		)
		.nullish(),
	tax: z.looseObject({ rate: count.nullish(), type: text.nullish() }).nullish(),
});
export interface CompanyReply extends z.infer<typeof companyReplySchema> {}
const companyReply: z.ZodType<CompanyReply> = companyReplySchema;
const taskReply = z.looseObject({
	id: text.nullish(),
	description: text.nullish(),
	dueDate: text.nullish(),
	jobId: text.nullish(),
	status: text.nullish(),
	createdById: text.nullish(),
	createdAt: text.nullish(),
	completedAt: text.nullish(),
	completedById: text.nullish(),
	assignedEmployeeIds: z.array(text).nullish(),
	links: z.array(linksReply).nullish(),
});
const fileReply = z.looseObject({
	id: text.nullish(),
	companyId: text.nullish(),
	entityType: text.nullish(),
	entityId: text.nullish(),
	fileGuid: text.nullish(),
	fileName: text.nullish(),
	fileSize: count.nullish(),
	mimeType: text.nullish(),
	createdBy: count.nullish(),
	createdAt: text.nullish(),
	links: z.array(linksReply).nullish(),
});
const customFieldValidationResponseReply = z.looseObject({
	min: count.nullish(),
	max: count.nullish(),
	regex: text.nullish(),
});
const customFieldDefinitionResponseReply = z.looseObject({
	entityType: text.nullish(),
	dataType: text.nullish(),
	id: text.nullish(),
	key: text.nullish(),
	label: text.nullish(),
	required: flag.nullish(),
	options: z.array(text).nullish(),
	validation: customFieldValidationResponseReply.nullish(),
	archivedAt: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const customFieldDefinitionsResponseReply = z.looseObject({
	fields: z.array(customFieldDefinitionResponseReply).nullish(),
});
const customFieldValueResponseReply = z.looseObject({
	value: z.union([text, count, flag]).nullish(),
	updatedAt: text.nullish(),
});
const customFieldValuesResponseReply = z.looseObject({
	fields: z
		.union([
			z.record(z.string(), customFieldDefinitionResponseReply),
			z.array(open),
		])
		.nullish(),
	values: z
		.union([z.record(z.string(), customFieldValueResponseReply), z.array(open)])
		.nullish(),
});
const customFieldRecordValuesResponseReply = z.looseObject({
	entityId: text.nullish(),
	values: z
		.union([z.record(z.string(), customFieldValueResponseReply), z.array(open)])
		.nullish(),
});
const bulkReadCustomFieldValuesResponseReply = z.looseObject({
	fields: z
		.union([
			z.record(z.string(), customFieldDefinitionResponseReply),
			z.array(open),
		])
		.nullish(),
	records: z.array(customFieldRecordValuesResponseReply).nullish(),
});

export const fergusEndpointInputSchemas = {
	'favourites.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		filterSectionName: z
			.string()
			.optional()
			.describe(
				'Searchable fields: - representation: tree - section.name - representation: flat - section.name',
			),
		sortField: z.enum(['name', 'createdAt', 'sortOrder']).optional(),
		representation: z.enum(['flat', 'tree']).optional(),
		filterSearchText: z
			.string()
			.optional()
			.describe(
				'Searchable fields: - representation: tree - section.name - lineItem.itemName, - representation: flat - section.name - section.description, - lineItem.itemName',
			),
	}),
	'favourites.get': z.strictObject({ sectionId: segment }),
	'jobs.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		filterJobNo: z.string().optional(),
		filterJobStatus: z
			.enum([
				'Active',
				'Completed',
				'Estimate Rejected',
				'Estimate Sent',
				'Inactive',
				'Quote Sent',
				'Quote Rejected',
				'To Price',
			])
			.optional(),
		filterJobType: z.enum(['Quote', 'Estimate', 'Charge Up']).optional(),
		filterCustomerId: id.optional(),
		filterSiteId: id.optional(),
		filterCustomerReference: z
			.string()
			.max(300)
			.optional()
			.describe(
				'Returns only jobs whose Customer Order Number matches this value exactly. Not a partial match: PO12 does not match PO123. Surrounding whitespace is ignored, and the match ignores case and accents. Use it to check whether a job already exists before creating one: - Archived jobs are left out by default, and filterShowArchived=true returns only archived jobs. To check both, call once without it and once with it.',
			),
		sortField: z.enum(['jobNo', 'createdAt', 'lastModified']).optional(),
		filterShowOnHold: z.boolean().optional(),
		filterShowArchived: z.boolean().optional(),
		filterSearchText: z
			.string()
			.optional()
			.describe(
				'Searchable fields: - description - longDescription - jobNo - customer.customerFullName - siteAddress.name - siteAddress.firstName - siteAddress.lastName - mainContact.firstName - mainContact.lastName',
			),
	}),
	'jobs.create': z
		.strictObject({
			isDraft: z.boolean().optional(),
			jobType: z.enum(['Quote', 'Estimate', 'Charge Up']),
			title: z.string().optional(),
			description: z.string().optional(),
			customerId: id.optional(),
			customerReference: z.string().optional(),
			siteId: id.optional(),
			parentJobId: id
				.optional()
				.describe(
					'When provided, creates a variation of the job with this id as its parent. Only jobType is required; title, description and customerReference are optional and inherited from the parent when omitted.',
				),
		})
		.refine(
			(value) =>
				value.parentJobId !== undefined ||
				(value.isDraft === true
					? value.title !== undefined
					: [
							value.title,
							value.description,
							value.customerId,
							value.siteId,
						].every((part) => part !== undefined)),
			'A job needs title, description, customerId and siteId, a draft needs title, and a variation needs parentJobId',
		),
	'jobs.get': z.strictObject({ jobId: segment }),
	'jobs.updateDraft': z
		.strictObject({
			jobId: segment,
			title: z.string().optional(),
			description: z.string().optional(),
			customerId: id.optional(),
			customerReference: z.string().optional(),
			siteId: id.optional(),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'jobs.archive': z.strictObject({ jobId: segment }),
	'jobs.finalise': z.strictObject({ jobId: segment }),
	'phases.list': z.strictObject({
		jobId: segment,
		filterStatus: z
			.enum([
				'To Schedule',
				'To Start',
				'In Progress',
				'Labour Complete',
				'To Invoice',
				'To Be Approved',
				'Invoiced',
			])
			.optional(),
		filterUpdatedSince: instant
			.optional()
			.describe(
				'Only return phases updated at or after this ISO 8601 datetime.',
			),
	}),
	'phases.create': z.strictObject({
		jobId: segment,
		title: z.string(),
		description: z.string(),
	}),
	'phases.get': z.strictObject({ jobId: segment, jobPhaseId: segment }),
	'phases.update': z.strictObject({
		jobId: segment,
		jobPhaseId: segment,
		title: z.string(),
		description: z.string(),
	}),
	'phases.void': z.strictObject({ jobId: segment, jobPhaseId: segment }),
	'phases.markReadyForInvoice': z.strictObject({
		jobId: segment,
		jobPhaseId: segment,
	}),
	'phases.reopen': z.strictObject({ jobId: segment, jobPhaseId: segment }),
	'jobs.getFinancialSummary': z.strictObject({ jobId: segment }),
	'phases.getFinancialSummary': z.strictObject({
		jobId: segment,
		jobPhaseId: segment,
	}),
	'jobs.hold': z.strictObject({
		jobId: segment,
		holdUntil: day,
		notes: z.string(),
	}),
	'jobs.resume': z.strictObject({ jobId: segment }),
	'quotes.listForJob': z.strictObject({
		jobId: segment,
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		includeCombinedItemParents: z.boolean().optional(),
		filterStatus: z
			.enum([
				'draft',
				'accepted',
				'voided',
				'superseded',
				'declined',
				'published',
				'emailSent',
				'emailNotSent',
			])
			.optional(),
		sortField: z.enum(['id', 'versionNumber']).optional(),
	}),
	'quotes.create': z
		.strictObject({
			jobId: segment,
			title: z.string().min(1),
			description: z.string().optional(),
			dueDays: z.number().min(7).max(180),
			versionNumber: z.number().optional(),
			sections: z.array(
				z.strictObject({
					name: z.string(),
					favouriteSectionId: z
						.union([
							id,
							z.strictObject({
								value: z.number(),
								combined: z.boolean().optional(),
								lineItemMultiplier: z
									.number()
									.optional()
									.describe('How many times the lines of the favourite count.'),
							}),
						])
						.optional(),
					favouriteSectionIds: z
						.union([
							z.array(id),
							z.array(
								z.strictObject({
									value: z.number(),
									combined: z.boolean().optional(),
									lineItemMultiplier: z
										.number()
										.optional()
										.describe(
											'How many times the lines of the favourite count.',
										),
								}),
							),
						])
						.optional(),
					sectionLineItemMultiplier: z
						.number()
						.optional()
						.describe(
							'How many times the lines of this section count. 1 when you leave it out. quotes.get does not show it.',
						),
					parentSectionId: id.optional(),
					description: z.string().optional(),
					sortOrder: z.number().optional(),
					lineItems: z
						.array(
							z.strictObject({
								quoteLineItemId: id.optional(),
								priceBookLineItemId: id
									.optional()
									.describe(
										'The item of a price book. Fergus then sets the name, price, cost, sales account and labour of the line itself, so leave those out.',
									),
								itemName: z
									.string()
									.optional()
									.describe('The name of a line without a price book item.'),
								itemQuantity: z
									.number()
									.optional()
									.describe('How many. 1 when you leave it out.'),
								itemPrice: z
									.number()
									.optional()
									.describe(
										'The price of one before any discount, for a line without a price book item. When you leave it out and itemCost is more than 0, Fergus works it out from the cost.',
									),
								itemCost: z
									.number()
									.optional()
									.describe(
										'What one costs you, for a line without a price book item. 0 when you leave it out.',
									),
								salesAccountId: id
									.optional()
									.describe(
										'The sales account of a line without a price book item. Fergus takes the default account when you leave it out.',
									),
								discountRate: z
									.number()
									.min(0)
									.max(1)
									.optional()
									.describe(
										'The discount as a fraction of itemPrice, not a percentage: 0.1 is 10 % off, 0.5 is half price, 1 gives the line away.',
									),
								isLabour: z
									.boolean()
									.optional()
									.describe(
										'Whether the line is labour, for a line without a price book item.',
									),
								sortOrder: z.number().optional(),
								isCombined: z.boolean().optional(),
								combinedItemName: z.string().optional(),
							}),
						)
						.optional(),
					sections: z.array(upsertQuoteSectionInput).optional(),
				}),
			),
		})
		.superRefine((value, ctx) => {
			const message = quoteFault(value.sections);
			if (message) ctx.addIssue({ code: 'custom', message });
		}),
	'quotes.updateDraft': z
		.strictObject({
			jobId: segment,
			quoteId: segment,
			title: z.string().optional(),
			description: z.string().optional(),
			sections: z.array(
				z.strictObject({
					name: z.string(),
					favouriteSectionId: z
						.union([
							id,
							z.strictObject({
								value: z.number(),
								combined: z.boolean().optional(),
								lineItemMultiplier: z
									.number()
									.optional()
									.describe('How many times the lines of the favourite count.'),
							}),
						])
						.optional(),
					favouriteSectionIds: z
						.union([
							z.array(id),
							z.array(
								z.strictObject({
									value: z.number(),
									combined: z.boolean().optional(),
									lineItemMultiplier: z
										.number()
										.optional()
										.describe(
											'How many times the lines of the favourite count.',
										),
								}),
							),
						])
						.optional(),
					sectionLineItemMultiplier: z
						.number()
						.optional()
						.describe(
							'How many times the lines of this section count. 1 when you leave it out. quotes.get does not show it.',
						),
					parentSectionId: id.optional(),
					description: z.string().optional(),
					sortOrder: z.number().optional(),
					lineItems: z
						.array(
							z.strictObject({
								quoteLineItemId: id.optional(),
								priceBookLineItemId: id
									.optional()
									.describe(
										'The item of a price book. Fergus then sets the name, price, cost, sales account and labour of the line itself, so leave those out.',
									),
								itemName: z
									.string()
									.optional()
									.describe('The name of a line without a price book item.'),
								itemQuantity: z
									.number()
									.optional()
									.describe('How many. 1 when you leave it out.'),
								itemPrice: z
									.number()
									.optional()
									.describe(
										'The price of one before any discount, for a line without a price book item. When you leave it out and itemCost is more than 0, Fergus works it out from the cost.',
									),
								itemCost: z
									.number()
									.optional()
									.describe(
										'What one costs you, for a line without a price book item. 0 when you leave it out.',
									),
								salesAccountId: id
									.optional()
									.describe(
										'The sales account of a line without a price book item. Fergus takes the default account when you leave it out.',
									),
								discountRate: z
									.number()
									.min(0)
									.max(1)
									.optional()
									.describe(
										'The discount as a fraction of itemPrice, not a percentage: 0.1 is 10 % off, 0.5 is half price, 1 gives the line away.',
									),
								isLabour: z
									.boolean()
									.optional()
									.describe(
										'Whether the line is labour, for a line without a price book item.',
									),
								sortOrder: z.number().optional(),
								isCombined: z.boolean().optional(),
								combinedItemName: z.string().optional(),
							}),
						)
						.optional(),
					sections: z.array(upsertQuoteSectionInput).optional(),
				}),
			),
		})
		.superRefine((value, ctx) => {
			const message = quoteFault(value.sections);
			if (message) ctx.addIssue({ code: 'custom', message });
		}),
	'quotes.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		filterStatus: z
			.enum([
				'draft',
				'accepted',
				'voided',
				'superseded',
				'declined',
				'published',
				'emailSent',
				'emailNotSent',
			])
			.optional(),
		sortField: z.enum(['id', 'createdAt', 'lastModified']).optional(),
		createdAfter: instant
			.optional()
			.describe(
				'Get quote created after certain time. Overrides sortField and sortOrder',
			),
		modifiedAfter: instant
			.optional()
			.describe(
				'Get quote modified after certain time. Overrides sortField and sortOrder',
			),
	}),
	'quotes.get': z.strictObject({ quoteId: segment }),
	'quotes.publish': z.strictObject({
		quoteId: segment,
		publishedAt: instant.optional(),
		publishedBy: z.string().optional(),
	}),
	'quotes.markAsSent': z.strictObject({
		quoteId: segment,
		isSent: z.boolean().optional(),
	}),
	'quotes.accept': z.strictObject({
		quoteId: segment,
		acceptedBy: z
			.string()
			.describe('The name of the person accepting the quote'),
		acceptedAt: instant.optional(),
		selectedSectionIds: z
			.array(id)
			.optional()
			.describe(
				'The IDs of the sections that the customer has accepted. Required if the quote has optional or multi-select sections.',
			),
		source: z
			.string()
			.optional()
			.describe(
				"The source application that initiated the accept (e.g. 'c2-portal').",
			),
		customerAccepted: z
			.boolean()
			.optional()
			.describe(
				"Set to true when this call is relaying a decision the customer actually made (e.g. captured in the integrator's own customer-facing UI), as opposed to a staff member in the integrator's product deciding to mark the quote accepted. Defaults to false. This does not affect authorization: it only affects which notifications are sent to the customer and how the acceptance is attributed in Fergus's job activity log.",
			),
	}),
	'quotes.decline': z.strictObject({
		quoteId: segment,
		declinedAt: instant.optional(),
		reasonNotes: z.string().optional(),
		rejectedBy: z.string().optional(),
		source: z
			.string()
			.optional()
			.describe(
				"The source application that initiated the decline (e.g. 'c2-portal').",
			),
	}),
	'quotes.void': z.strictObject({
		quoteId: segment,
		voidedAt: instant.optional(),
	}),
	'quotes.getTotals': z.strictObject({
		quoteId: segment,
		selectedSectionIds: z
			.array(id)
			.optional()
			.describe(
				'[], returns totals for fixed sections only. [1, 2, 3], returns totals for fixed sections + the provided optional/multiselect section IDs.',
			),
	}),
	'invoices.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		sortField: z.enum(['id', 'createdAt', 'dueDate']).optional(),
		customerId: id.optional().describe('Filter by customer ID'),
		jobId: id.optional().describe('Filter by job ID'),
		invoiceNumber: z.string().optional().describe('Search by invoiceNumber'),
		dueBefore: instant
			.optional()
			.describe('Filter invoices due before this datetime'),
		dueAfter: instant
			.optional()
			.describe('Filter invoices due after this datetime'),
		filterDirectDebitStatus: z
			.enum(['processing', 'succeeded', 'failed'])
			.optional()
			.describe('Filter by direct debit status'),
	}),
	'invoices.get': z.strictObject({ invoiceId: segment }),
	'customers.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		sortField: z.enum(['name', 'createdAt']).optional(),
		filterSearchText: z
			.string()
			.optional()
			.describe(
				'Searchable fields: - customerFullName - mainContact.firstName - mainContact.lastName - mainContact.contactItems[].contactValue - billingContact.firstName - billingContact.lastName, - billingContact.contactItems[].contactValue',
			),
	}),
	'customers.create': z.strictObject({
		customerFullName: z.string().min(1),
		mainContact: personPayloadInput,
		physicalAddress: addressPayloadInput.optional(),
		postalAddress: addressPayloadInput.optional(),
	}),
	'customers.get': z.strictObject({ customerId: segment }),
	'customers.replace': z.strictObject({
		customerId: segment,
		customerFullName: z.string().min(1),
		mainContact: personPayloadInput,
		physicalAddress: addressPayloadInput.optional(),
		postalAddress: addressPayloadInput.optional(),
	}),
	'customers.delete': z.strictObject({ customerId: segment }),
	'sites.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		filterSiteName: z.string().optional(),
		filterAddressCity: z.string().optional(),
		filterAddressPostalCode: z.string().optional(),
		sortField: z.enum(['name', 'createdAt']).optional(),
		filterSearchText: z
			.string()
			.optional()
			.describe(
				'Searchable fields: - name - defaultContact.firstName - defaultContact.lastName - billingContact.firstName - billingContact.lastName - physicalAddress.address1 - physicalAddress.address2',
			),
	}),
	'sites.create': z.strictObject({
		name: z.string().optional(),
		defaultContact: personPayloadInput,
		billingContact: personPayloadInput.optional(),
		siteAddress: siteAddressPayloadInput.describe(
			'Send latitude and longitude together to use your own coordinates.',
		),
		postalAddress: addressPayloadInput.optional(),
	}),
	'sites.get': z.strictObject({ siteId: segment }),
	'sites.update': z.strictObject({
		siteId: segment,
		name: z.string().optional(),
		siteAddress: addressPayloadInput,
		postalAddress: addressPayloadInput.optional(),
	}),
	'sites.archive': z.strictObject({ siteId: segment }),
	'sites.restore': z.strictObject({ siteId: segment }),
	'contacts.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		sortField: z.enum(['firstName', 'lastName', 'createdAt']).optional(),
		filterContactType: z.enum(['CUSTOMER', 'SITE']).optional(),
		filterCustomerId: id.optional(),
		filterSiteId: id.optional(),
		filterSearchText: z
			.string()
			.optional()
			.describe(
				'Searchable fields: - firstName - lastName - email - phoneNumber',
			),
	}),
	'contacts.create': z
		.strictObject({
			firstName: z.string().min(1),
			lastName: z.string().optional(),
			position: z.string().optional(),
			company: z.string().optional(),
			contactItems: z.array(contactItemPayloadInput).optional(),
			email: z.string().optional(),
			isMain: z
				.boolean()
				.optional()
				.describe(
					'Whether this is the main contact of a site. Fergus refuses true for the contact of a customer.',
				),
			isBilling: z.boolean().optional(),
			siteId: id.optional(),
			customerId: id.optional(),
			contactType: z.enum(['CUSTOMER', 'SITE']),
		})
		.refine(
			(value) =>
				value.contactType === 'CUSTOMER'
					? value.customerId !== undefined
					: value.siteId !== undefined,
			'Give customerId for a customer or siteId for a site',
		)
		.refine(
			(value) => value.contactType !== 'CUSTOMER' || !value.isMain,
			'The main contact of a customer is set with customers.replace',
		)
		.refine(
			(value) => value.email !== undefined || value.contactItems?.length,
			'Give email or contactItems',
		),
	'contacts.get': z.strictObject({ contactId: segment }),
	'contacts.replace': z.strictObject({
		contactId: segment,
		firstName: z.string().min(1),
		lastName: z.string().optional(),
		position: z.string().optional(),
		company: z.string().optional(),
		isMain: z
			.boolean()
			.optional()
			.describe(
				'Whether this is the main contact of a site. Fergus refuses true for the contact of a customer.',
			),
		isBilling: z.boolean().optional(),
		contactItems: z.array(contactItemPayloadInput).min(1),
	}),
	'enquiries.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		sortField: z.enum(['createdAt']).optional(),
		filterStatus: z
			.enum(['TODO', 'CONTACTED', 'JOBCREATED', 'REJECTED'])
			.optional(),
		filterSource: z.string().optional(),
		filterSearchText: z
			.string()
			.optional()
			.describe('Searchable fields: - name - description - phone - email'),
	}),
	'enquiries.create': z.strictObject({
		name: z.string(),
		email: z.string().optional(),
		phoneNumber: z.string().optional(),
		description: z.string(),
		source: z.string().max(150),
		address1: z.string().optional(),
		address2: z.string().optional(),
		addressSuburb: z.string().optional(),
		addressCity: z.string().optional(),
		addressRegion: z.string().optional(),
		addressPostcode: z.string().optional(),
		addressCountry: z.string().optional(),
	}),
	'enquiries.get': z.strictObject({ enquiryId: segment }),
	'stock.listForPhase': z.strictObject({
		jobPhaseId: segment,
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		sortField: z.enum(['dateEntered', 'lastModified']).optional(),
		filterSearchText: z
			.string()
			.optional()
			.describe('Searchable fields: - itemDescription'),
		lastModified: instant.optional(),
		dateEntered: instant.optional(),
	}),
	'stock.add': z
		.strictObject({
			jobPhaseId: segment,
			itemQuantity: z.number(),
			priceBookLineItemId: id.optional(),
			salesAccountId: id.optional(),
			itemDescription: z.string().optional(),
			itemPrice: z.number().optional(),
			itemCost: z.number().optional(),
		})
		.refine(
			(value) =>
				value.priceBookLineItemId === undefined
					? [value.itemDescription, value.itemPrice, value.itemCost].every(
							(part) => part !== undefined,
						)
					: [value.itemDescription, value.itemPrice, value.itemCost].every(
							(part) => part === undefined,
						),
			'Give priceBookLineItemId, or itemDescription, itemPrice and itemCost',
		),
	'stock.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		sortField: z.enum(['dateEntered', 'lastModified']).optional(),
		filterSearchText: z
			.string()
			.optional()
			.describe('Searchable fields: - itemDescription'),
		lastModified: instant.optional(),
		dateEntered: instant.optional(),
	}),
	'stock.update': z
		.strictObject({
			jobPhaseId: segment,
			stockOnHandId: segment,
			itemDescription: z.string().optional(),
			itemPrice: z.number().optional(),
			itemCost: z.number().optional(),
			itemQuantity: z.number().optional(),
			salesAccountId: id.optional(),
			isLabour: z.boolean().optional(),
		})
		.refine(
			(value) => Object.keys(value).length > 2,
			'Give at least one value to change',
		),
	'stock.remove': z.strictObject({
		jobPhaseId: segment,
		stockOnHandId: segment,
	}),
	'stock.listUsed': z.strictObject({
		filterDateFrom: day
			.optional()
			.describe(
				'Filter stock used on or after this date (yyyy-mm-dd) default is 90 days ago and max up to 180 days ago',
			),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
	}),
	'users.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		sortField: z.enum(['firstName', 'lastName', 'createdAt']).optional(),
		filterUserType: z
			.enum([
				'contractor',
				'time_sheet_only',
				'field_worker',
				'apprentice',
				'tradesman',
				'advisor',
				'full_user',
			])
			.optional(),
		filterStatus: z.enum(['active', 'disabled', 'invited']).optional(),
		filterSearchText: z
			.string()
			.optional()
			.describe(
				"Searchable fields: - firstName - lastName - employee's username - email - address.address1 - address.address2",
			),
	}),
	'account.get': z.strictObject({}),
	'users.get': z.strictObject({ userId: segment }),
	'users.update': z
		.strictObject({
			userId: segment,
			firstName: z.string().optional(),
			lastName: z.string().optional(),
			address: addressPayloadInput.optional(),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'users.setRates': z
		.strictObject({
			userId: segment,
			payRate: z.number().min(0).optional(),
			chargeOutRate: z.number().min(0).optional(),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'users.setContactItems': z.strictObject({
		userId: segment,
		contactItems: z.array(
			z.strictObject({
				id: id.optional(),
				contactType: z
					.enum(['phone', 'mobile', 'other', 'fax', 'website'])
					.describe(
						'The type of this contact item. It can be one of the following: phone, mobile, fax, other, website',
					),
				contactValue: z.string().describe('The value of this contact item.'),
			}),
		),
	}),
	'timeEntries.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		sortField: z.enum(['timeEntryDate', 'jobNo', 'user']).optional(),
		filterSearchText: z
			.string()
			.optional()
			.describe(
				"Searchable fields: - user - employee's username - jobPhaseTitle, - jobPhaseDetails",
			),
		filterLockedOnly: z.boolean().optional(),
		filterUserId: id
			.optional()
			.describe('The user id to filter time entries by'),
		filterJobNo: z
			.number()
			.optional()
			.describe('The job no to filter time entries by'),
		filterJobPhaseId: id
			.optional()
			.describe('The job phase id to filter time entries by'),
		filterDateFrom: day
			.optional()
			.describe('The start date in yyyy-mm-dd format'),
		filterDateTo: day.optional().describe('The end date in yyyy-mm-dd format'),
	}),
	'calendarEvents.list': z.strictObject({
		filterCalendarEventType: z
			.enum(['JOB_PHASE', 'QUOTE', 'ESTIMATE', 'OTHER'])
			.optional(),
		filterUserId: id.optional(),
		filterJobId: id.optional(),
		filterJobPhaseId: id.optional(),
		filterJobEventsOnly: z.boolean().optional(),
		filterNonJobEventsOnly: z.boolean().optional(),
		filterUnassignedEventsOnly: z.boolean().optional(),
		filterActiveOnly: z.boolean().optional(),
		filterDateFrom: instant
			.optional()
			.describe(
				'The start date for filtering calendar events, in ISO 8601 format. - The time portion is discarded only the date is used. - A timezone offset (+/-HH:MM or +/-HHMM) is expected to ensure accurate timezone interpretation. - If none is provided, the value will be treated as UTC. Defaults to the current day if not provided.',
			),
		filterCalendarRange: z
			.enum(['DAY', 'THREE_DAY', 'WEEK', 'FORTNIGHT', 'MONTH'])
			.optional()
			.describe(
				"The filterDateFrom (or currentDate if not provided) sets the start of the period. - For DAY and THREE_DAY options, it's that exact date. - For WEEK and MONTH options, it's the week or month that includes that date (weeks run Monday to Sunday). - For FORTNIGHT option, it starts at the Monday of the week that contains that date. This defaults to WEEK if not provided.",
			),
	}),
	'calendarEvents.create': z
		.strictObject({
			userId: id.optional(),
			linkedUserIds: z.array(id).optional(),
			startTime: instant,
			endTime: instant,
			jobId: id.optional(),
			jobPhaseId: id.optional(),
			eventTitle: z.string().min(1),
			eventType: z.enum(['JOB_PHASE', 'QUOTE', 'ESTIMATE', 'OTHER']),
			description: z.string().min(1).optional(),
			frequency: z
				.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY', 'NEVER'])
				.optional(),
			interval: z.number().optional(),
			repeatEndType: z.enum(['NEVER', 'ON_DATE', 'AFTER']).optional(),
			repeatEndDate: day.nullable().optional(),
			repeatCount: z.number().optional(),
		})
		.refine(
			(value) =>
				value.repeatEndType !== 'ON_DATE' || value.repeatEndDate !== undefined,
			'Give repeatEndDate',
		)
		.refine(
			(value) =>
				value.repeatEndType !== 'AFTER' || value.repeatCount !== undefined,
			'Give repeatCount',
		),
	'calendarEvents.get': z.strictObject({ calendarEventId: segment }),
	'calendarEvents.update': z
		.strictObject({
			calendarEventId: segment,
			startTime: instant,
			endTime: instant,
			eventTitle: z.string().min(1),
			description: z.string().min(1).optional(),
			userId: id.optional(),
			linkedUserIds: z.array(id).optional(),
			frequency: z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY', 'NEVER']),
			interval: z.number().optional(),
			repeatEndType: z.enum(['NEVER', 'ON_DATE', 'AFTER']).optional(),
			repeatEndDate: day.nullable().optional(),
			repeatCount: z.number().optional(),
			repeatSplitOnDate: instant.nullable().optional(),
			updateAllRecurring: z.enum(['TRUE', 'FALSE']).nullable().optional(),
			updateAllGrouped: z.enum(['TRUE', 'FALSE']).nullable().optional(),
		})
		.refine(
			(value) =>
				value.repeatEndType !== 'ON_DATE' || value.repeatEndDate !== undefined,
			'Give repeatEndDate',
		)
		.refine(
			(value) =>
				value.repeatEndType !== 'AFTER' || value.repeatCount !== undefined,
			'Give repeatCount',
		)
		.refine(
			(value) =>
				value.userId !== undefined || Boolean(value.linkedUserIds?.length),
			'Give userId or linkedUserIds, or nobody has the event any more',
		),
	'calendarEvents.delete': z.strictObject({
		calendarEventId: segment,
		deleteOnDate: instant.nullable().optional(),
		deleteAllRecurring: z.enum(['TRUE', 'FALSE']).nullable().optional(),
		deleteAllGrouped: z.enum(['TRUE', 'FALSE']).nullable().optional(),
	}),
	'pricingTiers.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		sortField: z.enum(['createdAt']).optional(),
	}),
	'pricingTiers.get': z.strictObject({ id: segment }),
	'pricebooks.search': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		search: z
			.string()
			.min(3)
			.describe(
				'Search term for pricebook items (minimum 3 characters). Searches across: - name - Product or item name - productCode - Product identification code - supplierSku - Supplier SKU/part number',
			),
		pricingTierId: id
			.optional()
			.describe(
				'Filter results to show prices for a specific pricing tier ID. If not provided, the default pricing tier will be used',
			),
		allSuppliers: z
			.boolean()
			.optional()
			.describe(
				'When true (default), searches across all supplier pricebooks. When false, only searches pricebooks specified in supplierIds',
			),
		supplierIds: z
			.array(id)
			.optional()
			.describe(
				'Array of supplier/pricebook IDs to limit the search scope. Only used when allSuppliers is false',
			),
	}),
	'pricebooks.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		sortField: z.enum(['createdAt']).optional(),
		filterSupplierName: z
			.string()
			.optional()
			.describe('Filter pricebooks by supplier name containing this string'),
	}),
	'pricebooks.get': z.strictObject({ id: segment }),
	'pricebooks.listItems': z.strictObject({
		id: segment,
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
	}),
	'pricebooks.getItem': z.strictObject({
		id: segment,
		pricebookItemId: segment,
		filterPricingTierId: id.optional(),
	}),
	'notes.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		sortField: z.enum(['created_at']).optional(),
		filterEntityId: id.optional().describe('The entity id to filter notes by'),
		filterEntityName: z
			.enum([
				'JOB',
				'CUSTOMER',
				'CUSTOMER_INVOICE',
				'QUOTE',
				'SITE',
				'TASK',
				'ENQUIRY',
				'JOB_PHASE',
			])
			.describe('The entity type to filter notes by (required)'),
		filterCreatedById: id
			.optional()
			.describe('The user id who created the notes to filter by'),
	}),
	'notes.create': z.strictObject({
		text: z.string().min(1).describe('The body text of the note'),
		entityName: z
			.enum([
				'JOB',
				'CUSTOMER',
				'CUSTOMER_INVOICE',
				'QUOTE',
				'SITE',
				'TASK',
				'ENQUIRY',
				'JOB_PHASE',
				'job',
				'customer',
				'customer_invoice',
				'quote',
				'site',
				'task',
				'enquiry',
				'works_order',
			])
			.describe(
				'The type of entity this note belongs to. Accepts the enum key (e.g. JOB, JOB_PHASE). The lowercase internal values (e.g. job, works_order) are also accepted but deprecated and will be removed in a future version.',
			),
		entityId: id.describe('The ID of the entity this note belongs to'),
		parentId: id
			.nullable()
			.optional()
			.describe(
				'Parent note ID for a reply. Omit or set null for top-level notes.',
			),
		isPinned: z
			.boolean()
			.optional()
			.describe('Pin the note on creation. Defaults to false.'),
	}),
	'notes.update': z
		.strictObject({
			noteId: segment,
			text: z
				.string()
				.min(1)
				.optional()
				.describe('Updated body text for the note'),
			isPinned: z.boolean().optional().describe('Pin or unpin the note'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'account.getCompany': z.strictObject({}),
	'tasks.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		sortField: z.enum(['createdAt', 'dueDate']).optional(),
		filterStatus: z
			.enum(['pending', 'completed'])
			.optional()
			.describe('Filter by task status'),
		filterEmployeeId: id
			.optional()
			.describe('Filter tasks assigned to this employee ID'),
		filterJobId: id.optional().describe('Filter tasks linked to this job ID'),
		filterDueDateFrom: day
			.optional()
			.describe(
				'Filter tasks with due date on or after this date (yyyy-mm-dd)',
			),
		filterDueDateTo: day
			.optional()
			.describe(
				'Filter tasks with due date on or before this date (yyyy-mm-dd)',
			),
		filterOverdue: z
			.boolean()
			.optional()
			.describe(
				'Filter to tasks that are past their due date and not completed',
			),
	}),
	'tasks.create': z.strictObject({
		description: z.string().min(1).describe('The task description'),
		dueDate: day
			.nullable()
			.optional()
			.describe('The due date in yyyy-mm-dd format'),
		jobId: id
			.nullable()
			.optional()
			.describe('Link this task to a job. Cannot be changed after creation.'),
		assignedEmployeeIds: z
			.array(id)
			.optional()
			.describe('Employee IDs to assign to this task'),
	}),
	'tasks.get': z.strictObject({ taskId: segment }),
	'tasks.update': z
		.strictObject({
			taskId: segment,
			description: z
				.string()
				.min(1)
				.optional()
				.describe('Updated task description'),
			dueDate: day
				.nullable()
				.optional()
				.describe('Updated due date (yyyy-mm-dd). Pass null to clear.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'tasks.setAssignees': z.strictObject({
		taskId: segment,
		assignedEmployeeIds: z
			.array(id)
			.describe(
				'Replace all assigned employees with this list. Pass empty array to remove all.',
			),
	}),
	'tasks.delete': z.strictObject({ taskId: segment }),
	'tasks.complete': z.strictObject({ taskId: segment }),
	'tasks.reopen': z.strictObject({ taskId: segment }),
	'attachments.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 100. Default: 10.'),
		sortOrder: z.enum(['asc', 'desc']).optional(),
		pageCursor: z
			.string()
			.optional()
			.describe(
				'paging.links.next of the page before. If that is an address, the pageCursor in it.',
			),
		entityType: z
			.enum([
				'customer',
				'job',
				'site',
				'enquiry',
				'job_phase',
				'form',
				'certificate',
			])
			.describe(
				"Entity type to list attachments for. A job list also includes attachments on the job's phases, forms and certificates. form and certificate are read-only (list + download only; upload and delete are not supported).",
			),
		entityId: id.describe('Entity ID to list attachments for'),
		search: z
			.string()
			.optional()
			.describe('Search by file name (partial match)'),
		filterMimeType: z.string().optional().describe('Filter by exact MIME type'),
		filterCreatedAfter: instant
			.optional()
			.describe('Filter files created after this date-time (ISO 8601)'),
		filterCreatedBefore: instant
			.optional()
			.describe('Filter files created before this date-time (ISO 8601)'),
		filterCreatedById: id
			.optional()
			.describe('Filter by the user ID who uploaded the file'),
	}),
	'attachments.upload': z.strictObject({
		file: FileInputSchema.describe('The file, up to 20 MB.'),
		entityType: z.enum(['customer', 'job', 'site', 'enquiry', 'job_phase']),
		entityId: id.describe('Id of the record.'),
	}),
	'attachments.download': z.strictObject({ id: segment }),
	'attachments.delete': z.strictObject({ id: segment }),
	'customFields.list': z.strictObject({
		entityType: segment.describe(
			"The kind of record a custom field is on: job; phase, a phase of a job; quote; invoice, a customer invoice; customer; site; supplier; enquiry; purchase_order; or supplier_invoice, an invoice or credit received from a supplier. A deleted customer, site, enquiry or purchase order counts as no record when reading or setting one record's values.",
		),
		includeArchived: z
			.boolean()
			.optional()
			.describe('Include archived fields as well as active ones.'),
	}),
	'customFields.create': z.strictObject({
		entityType: segment.describe(
			"The kind of record a custom field is on: job; phase, a phase of a job; quote; invoice, a customer invoice; customer; site; supplier; enquiry; purchase_order; or supplier_invoice, an invoice or credit received from a supplier. A deleted customer, site, enquiry or purchase order counts as no record when reading or setting one record's values.",
		),
		dataType: z
			.enum(['string', 'int', 'decimal', 'bool', 'date', 'enum'])
			.describe(
				"The type of a field's values, fixed when the field is created: string, text; int, a whole number; decimal, a number that can have a fractional part; bool, true or false; date, a calendar date; enum, one of the field's options, like a drop-down list.",
			),
		validation: customFieldValidationRequestInput
			.nullable()
			.optional()
			.describe(
				"Optional limits on a field's values. min and max bound the number for int and decimal fields, and the number of characters for string fields. regex applies to string fields only.",
			),
		key: z
			.string()
			.describe(
				"A stable name for the field, used by the API, reports and search, e.g. warranty_serial: a lowercase letter, then up to 63 lowercase letters, digits or underscores. Unique per entity type, archived fields included. Can't be changed later.",
			),
		label: z
			.string()
			.describe(
				'Name shown to users, e.g. Warranty serial. 1 to 255 characters.',
			),
		required: z
			.boolean()
			.optional()
			.describe(
				"Whether Fergus AI asks for a value when the record is saved. The API doesn't enforce it.",
			),
		options: z
			.array(z.string())
			.nullable()
			.optional()
			.describe(
				'The choices, in order. Required for enum fields and not allowed on other types: 1 to 100 distinct choices of 1 to 255 characters.',
			),
	}),
	'customFields.replace': z.strictObject({
		entityType: segment.describe(
			"The kind of record a custom field is on: job; phase, a phase of a job; quote; invoice, a customer invoice; customer; site; supplier; enquiry; purchase_order; or supplier_invoice, an invoice or credit received from a supplier. A deleted customer, site, enquiry or purchase order counts as no record when reading or setting one record's values.",
		),
		id: segment,
		validation: customFieldValidationRequestInput
			.nullable()
			.optional()
			.describe(
				"Optional limits on a field's values. min and max bound the number for int and decimal fields, and the number of characters for string fields. regex applies to string fields only.",
			),
		label: z.string().describe('Name shown to users. 1 to 255 characters.'),
		required: z
			.boolean()
			.describe(
				"Whether Fergus AI asks for a value when the record is saved. The API doesn't enforce it.",
			),
		options: z
			.array(z.string())
			.nullable()
			.optional()
			.describe(
				"The choices, in order, for enum fields. Removing a choice doesn't change values that already hold it.",
			),
	}),
	'customFields.archive': z.strictObject({
		entityType: segment.describe(
			"The kind of record a custom field is on: job; phase, a phase of a job; quote; invoice, a customer invoice; customer; site; supplier; enquiry; purchase_order; or supplier_invoice, an invoice or credit received from a supplier. A deleted customer, site, enquiry or purchase order counts as no record when reading or setting one record's values.",
		),
		id: segment,
	}),
	'customFields.restore': z.strictObject({
		entityType: segment.describe(
			"The kind of record a custom field is on: job; phase, a phase of a job; quote; invoice, a customer invoice; customer; site; supplier; enquiry; purchase_order; or supplier_invoice, an invoice or credit received from a supplier. A deleted customer, site, enquiry or purchase order counts as no record when reading or setting one record's values.",
		),
		id: segment,
	}),
	'customFieldValues.get': z.strictObject({
		entityType: segment.describe(
			"The kind of record a custom field is on: job; phase, a phase of a job; quote; invoice, a customer invoice; customer; site; supplier; enquiry; purchase_order; or supplier_invoice, an invoice or credit received from a supplier. A deleted customer, site, enquiry or purchase order counts as no record when reading or setting one record's values.",
		),
		entityId: segment,
	}),
	'customFieldValues.getMany': z.strictObject({
		entityType: segment.describe(
			"The kind of record a custom field is on: job; phase, a phase of a job; quote; invoice, a customer invoice; customer; site; supplier; enquiry; purchase_order; or supplier_invoice, an invoice or credit received from a supplier. A deleted customer, site, enquiry or purchase order counts as no record when reading or setting one record's values.",
		),
		entityIds: z
			.array(id)
			.min(1)
			.max(100)
			.describe(
				"Ids of records of the path's entity type, e.g. the rows of a list.",
			),
	}),
	'customFieldValues.setMany': z.strictObject({
		entityType: segment.describe(
			"The kind of record a custom field is on: job; phase, a phase of a job; quote; invoice, a customer invoice; customer; site; supplier; enquiry; purchase_order; or supplier_invoice, an invoice or credit received from a supplier. A deleted customer, site, enquiry or purchase order counts as no record when reading or setting one record's values.",
		),
		records: z
			.array(customFieldRecordValuesRequestInput)
			.min(1)
			.max(100)
			.describe('Each record once, with the values to set or remove on it.'),
	}),
	'customFieldValues.set': z.strictObject({
		entityType: segment.describe(
			"The kind of record a custom field is on: job; phase, a phase of a job; quote; invoice, a customer invoice; customer; site; supplier; enquiry; purchase_order; or supplier_invoice, an invoice or credit received from a supplier. A deleted customer, site, enquiry or purchase order counts as no record when reading or setting one record's values.",
		),
		entityId: segment,
		key: segment,
		value: z
			.union([z.string(), z.number(), z.boolean()])
			.describe(
				'Typed for the field: a string for string and enum fields; an integer for int fields; a number or a decimal string for decimal fields (a JSON number holds at most 15 significant digits, so send more as a string); true or false for bool fields; a YYYY-MM-DD string for date fields. To remove a value, send DELETE to the same path.',
			),
	}),
	'customFieldValues.remove': z.strictObject({
		entityType: segment.describe(
			"The kind of record a custom field is on: job; phase, a phase of a job; quote; invoice, a customer invoice; customer; site; supplier; enquiry; purchase_order; or supplier_invoice, an invoice or credit received from a supplier. A deleted customer, site, enquiry or purchase order counts as no record when reading or setting one record's values.",
		),
		entityId: segment,
		key: segment,
	}),
};

export const fergusEndpointOutputSchemas = {
	'favourites.list': z.looseObject({
		result: text.nullish(),
		data: z.array(
			z.union([
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					parentId: text.nullish(),
					createdAt: text.nullish(),
					children: z.array(favouritesFolderReply).nullish(),
					sortOrder: count.nullish(),
					sections: z
						.array(
							z.looseObject({
								id: text.nullish(),
								name: text.nullish(),
								description: text.nullish(),
								createdAt: text.nullish(),
								links: linksReply.nullish(),
							}),
						)
						.nullish(),
				}),
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					description: text.nullish(),
					folderId: text.nullish(),
					createdAt: text.nullish(),
					fixturePrice: count.nullish(),
					totalItemCost: count.nullish(),
					totalItemPrice: count.nullish(),
					path: z
						.array(
							z.looseObject({
								id: text.nullish(),
								name: text.nullish(),
								position: count.nullish(),
								href: text.nullish(),
							}),
						)
						.nullish(),
				}),
			]),
		),
		paging: paginationReply.nullish(),
	}),
	'favourites.get': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		createdAt: text.nullish(),
		folderId: text.nullish(),
		path: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					position: count.nullish(),
					href: text.nullish(),
				}),
			)
			.nullish(),
		lineItems: z
			.array(
				z.looseObject({
					id: text.nullish(),
					itemName: text.nullish(),
					itemQuantity: count.nullish(),
					itemCost: count.nullish(),
					sortOrder: count.nullish(),
					salesAccountId: text.nullish(),
					priceBookLineItemId: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'jobs.list': z.looseObject({
		result: text.nullish(),
		data: z.array(jobReply),
		paging: paginationReply.nullish(),
	}),
	'jobs.create': z.looseObject({ result: text.nullish(), data: jobReply }),
	'jobs.get': z.looseObject({ result: text.nullish(), data: jobReply }),
	'jobs.updateDraft': z.looseObject({ result: text.nullish(), data: jobReply }),
	'jobs.archive': z.null(),
	'jobs.finalise': z.looseObject({ result: text.nullish(), data: jobReply }),
	'phases.list': z.looseObject({
		result: text.nullish(),
		data: z.array(jobPhaseReply),
	}),
	'phases.create': z.looseObject({
		result: text.nullish(),
		data: jobPhaseReply,
	}),
	'phases.get': z.looseObject({ result: text.nullish(), data: jobPhaseReply }),
	'phases.update': z.looseObject({
		result: text.nullish(),
		data: jobPhaseReply,
	}),
	'phases.void': z.null(),
	'phases.markReadyForInvoice': z.null(),
	'phases.reopen': z.null(),
	'jobs.getFinancialSummary': z.looseObject({
		result: text.nullish(),
		data: z.union([
			z.looseObject({
				jobType: text.nullish(),
				jobId: text.nullish(),
				jobNo: text.nullish(),
				lastUpdated: text.nullish(),
				currency: text.nullish(),
				costsIncurred: z
					.looseObject({
						labour: count.nullish(),
						materials: count.nullish(),
						total: count.nullish(),
					})
					.nullish(),
				chargeableAmount: z
					.looseObject({
						labour: count.nullish(),
						materials: count.nullish(),
						total: count.nullish(),
					})
					.nullish(),
				totalBilled: z
					.looseObject({
						labour: count.nullish(),
						materials: count.nullish(),
						total: count.nullish(),
					})
					.nullish(),
				labourHours: z
					.looseObject({
						billable: count.nullish(),
						unbillable: count.nullish(),
						total: count.nullish(),
					})
					.nullish(),
				quoteSummary: z
					.looseObject({
						quotedHours: count.nullish(),
						quotedAmount: count.nullish(),
						labour: count.nullish(),
						materials: count.nullish(),
						quoteStatus: text.nullish(),
					})
					.nullish(),
				links: z.array(linksReply).nullish(),
			}),
			z.looseObject({
				jobType: text.nullish(),
				jobId: text.nullish(),
				jobNo: text.nullish(),
				lastUpdated: text.nullish(),
				currency: text.nullish(),
				costsIncurred: z
					.looseObject({
						labour: count.nullish(),
						materials: count.nullish(),
						total: count.nullish(),
					})
					.nullish(),
				chargeableAmount: z
					.looseObject({
						labour: count.nullish(),
						materials: count.nullish(),
						total: count.nullish(),
					})
					.nullish(),
				totalBilled: z
					.looseObject({
						labour: count.nullish(),
						materials: count.nullish(),
						total: count.nullish(),
					})
					.nullish(),
				labourHours: z
					.looseObject({
						billable: count.nullish(),
						unbillable: count.nullish(),
						total: count.nullish(),
					})
					.nullish(),
				links: z.array(linksReply).nullish(),
			}),
		]),
	}),
	'phases.getFinancialSummary': z.looseObject({
		result: text.nullish(),
		data: z.union([
			z.looseObject({
				jobType: text.nullish(),
				jobId: text.nullish(),
				jobNo: text.nullish(),
				lastUpdated: text.nullish(),
				currency: text.nullish(),
				costsIncurred: z
					.looseObject({
						labour: count.nullish(),
						materials: count.nullish(),
						total: count.nullish(),
					})
					.nullish(),
				chargeableAmount: z
					.looseObject({
						labour: count.nullish(),
						materials: count.nullish(),
						total: count.nullish(),
					})
					.nullish(),
				totalBilled: z
					.looseObject({
						labour: count.nullish(),
						materials: count.nullish(),
						total: count.nullish(),
					})
					.nullish(),
				labourHours: z
					.looseObject({
						billable: count.nullish(),
						unbillable: count.nullish(),
						total: count.nullish(),
					})
					.nullish(),
				quoteSummary: z
					.looseObject({
						quotedHours: count.nullish(),
						quotedAmount: count.nullish(),
						labour: count.nullish(),
						materials: count.nullish(),
						quoteStatus: text.nullish(),
					})
					.nullish(),
				links: z.array(linksReply).nullish(),
			}),
			z.looseObject({
				jobType: text.nullish(),
				jobId: text.nullish(),
				jobNo: text.nullish(),
				lastUpdated: text.nullish(),
				currency: text.nullish(),
				costsIncurred: z
					.looseObject({
						labour: count.nullish(),
						materials: count.nullish(),
						total: count.nullish(),
					})
					.nullish(),
				chargeableAmount: z
					.looseObject({
						labour: count.nullish(),
						materials: count.nullish(),
						total: count.nullish(),
					})
					.nullish(),
				totalBilled: z
					.looseObject({
						labour: count.nullish(),
						materials: count.nullish(),
						total: count.nullish(),
					})
					.nullish(),
				labourHours: z
					.looseObject({
						billable: count.nullish(),
						unbillable: count.nullish(),
						total: count.nullish(),
					})
					.nullish(),
				links: z.array(linksReply).nullish(),
			}),
		]),
	}),
	'jobs.hold': z.null(),
	'jobs.resume': z.null(),
	'quotes.listForJob': z.looseObject({
		result: text.nullish(),
		data: z.array(quoteReply),
		paging: paginationReply.nullish(),
	}),
	'quotes.create': z.looseObject({ result: text.nullish(), data: quoteReply }),
	'quotes.updateDraft': z.looseObject({
		result: text.nullish(),
		data: z.looseObject({
			id: text.nullish(),
			versionNumber: count.nullish(),
			jobId: text.nullish(),
			guid: text.nullish(),
			title: text.nullish(),
			description: text.nullish(),
			footerText: text.nullish(),
			quoteDate: text.nullish(),
			isSent: flag.nullish(),
			isAccepted: flag.nullish(),
			isSuperseded: flag.nullish(),
			isLocked: flag.nullish(),
			isDraft: flag.nullish(),
			createdAt: text.nullish(),
			lastModified: text.nullish(),
			publishedAt: text.nullish(),
			dueDate: text.nullish(),
			declinedAt: text.nullish(),
			voidedAt: text.nullish(),
			acceptedAt: text.nullish(),
			dueDays: text.nullish(),
			acceptedBy: text.nullish(),
			attn: text.nullish(),
			receiverPostalAddress: text.nullish(),
			receiverFullName: text.nullish(),
			jobNo: count.nullish(),
			totals: quoteTotalReply.nullish(),
			quoteConfig: quoteConfigReply.nullish(),
			sections: z
				.array(
					z.looseObject({
						sectionId: text.nullish(),
						name: text.nullish(),
						sortOrder: count.nullish(),
						parentSectionId: text.nullish(),
						description: text.nullish(),
						selectionMode: text.nullish(),
						sectionConfig: z
							.looseObject({
								showAllLineItems: flag.nullish(),
								showPrices: flag.nullish(),
								showTotals: flag.nullish(),
								showSummary: flag.nullish(),
								showQuantities: flag.nullish(),
							})
							.nullish(),
						lineItems: z
							.array(
								z.looseObject({
									quoteLineItemId: text.nullish(),
									priceBookLineItemId: text.nullish(),
									itemName: text.nullish(),
									itemQuantity: count.nullish(),
									unitOfMeasureSell: open.nullish(),
									itemPrice: count.nullish(),
									itemRrp: count.nullish(),
									itemCost: count.nullish(),
									salesAccountId: text.nullish(),
									isLabour: flag.nullish(),
									sortOrder: count.nullish(),
									discountRate: count.nullish(),
									isCombined: flag.nullish(),
									combinedItemId: text.nullish(),
									combinedItemName: text.nullish(),
								}),
							)
							.nullish(),
						sections: z.array(quoteSectionReply).nullish(),
					}),
				)
				.nullish(),
			deposit: z
				.looseObject({
					optionType: text.nullish(),
					optionValue: count.nullish(),
					isPaid: flag.nullish(),
					invoiceGuid: text.nullish(),
					invoiceUrl: text.nullish(),
				})
				.nullish(),
			links: z
				.array(
					z.looseObject({
						href: text.nullish(),
						rel: text.nullish(),
						type: text.nullish(),
					}),
				)
				.nullish(),
			lineItems: z
				.array(
					z.looseObject({
						quoteLineItemId: text.nullish(),
						priceBookLineItemId: text.nullish(),
						itemName: text.nullish(),
						itemQuantity: count.nullish(),
						unitOfMeasureSell: text.nullish(),
						itemPrice: count.nullish(),
						itemRrp: count.nullish(),
						itemCost: count.nullish(),
						salesAccountId: text.nullish(),
						isLabour: flag.nullish(),
						sortOrder: count.nullish(),
						discountRate: count.nullish(),
						isCombined: flag.nullish(),
						combinedItemId: text.nullish(),
						combinedItemName: text.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'quotes.list': z.looseObject({
		result: text.nullish(),
		data: z.array(quoteReply),
		paging: paginationReply.nullish(),
	}),
	'quotes.get': z.looseObject({ result: text.nullish(), data: quoteReply }),
	'quotes.publish': z.null(),
	'quotes.markAsSent': z.null(),
	'quotes.accept': z
		.looseObject({ result: text.nullish(), data: acceptQuoteDataReply })
		.nullable(),
	'quotes.decline': z.null(),
	'quotes.void': z.null(),
	'quotes.getTotals': z.looseObject({
		result: text.nullish(),
		data: quoteTotalsReply,
	}),
	'invoices.list': z.looseObject({
		result: text.nullish(),
		data: z.array(customerInvoiceReply),
		paging: paginationReply.nullish(),
	}),
	'invoices.get': z.looseObject({
		result: text.nullish(),
		data: detailedCustomerInvoiceReply,
	}),
	'customers.list': z.looseObject({
		result: text.nullish(),
		data: z.array(customerReply),
		paging: paginationReply.nullish(),
	}),
	'customers.create': z.looseObject({
		result: text.nullish(),
		data: customerReply,
	}),
	'customers.get': z.looseObject({
		result: text.nullish(),
		data: customerReply,
	}),
	'customers.replace': z.looseObject({
		result: text.nullish(),
		data: customerReply,
	}),
	'customers.delete': z.null(),
	'sites.list': z.looseObject({
		result: text.nullish(),
		data: z.array(siteReply),
		paging: paginationReply.nullish(),
	}),
	'sites.create': z.looseObject({ result: text.nullish(), data: siteReply }),
	'sites.get': z.looseObject({ result: text.nullish(), data: siteReply }),
	'sites.update': z.looseObject({ result: text.nullish(), data: siteReply }),
	'sites.archive': z.null(),
	'sites.restore': z.looseObject({ result: text.nullish(), data: siteReply }),
	'contacts.list': z.looseObject({
		result: text.nullish(),
		data: z.array(contactReply),
		paging: paginationReply.nullish(),
	}),
	'contacts.create': z.looseObject({
		result: text.nullish(),
		data: contactReply,
	}),
	'contacts.get': z.looseObject({ result: text.nullish(), data: contactReply }),
	'contacts.replace': z.looseObject({
		result: text.nullish(),
		data: contactReply,
	}),
	'enquiries.list': z.looseObject({
		result: text.nullish(),
		data: z.array(enquiryWithJobIdsReply),
		paging: paginationReply.nullish(),
	}),
	'enquiries.create': z.looseObject({
		result: text.nullish(),
		data: enquiryReply,
	}),
	'enquiries.get': z.looseObject({
		result: text.nullish(),
		data: enquiryWithJobIdsReply,
	}),
	'stock.listForPhase': z.looseObject({
		result: text.nullish(),
		data: z.array(stockOnHandItemReply),
		paging: paginationReply.nullish(),
	}),
	'stock.add': z.looseObject({
		result: text.nullish(),
		data: stockOnHandItemReply,
	}),
	'stock.list': z.looseObject({
		result: text.nullish(),
		data: z.array(stockOnHandItemReply),
		paging: paginationReply.nullish(),
	}),
	'stock.update': z.looseObject({
		result: text.nullish(),
		data: stockOnHandItemReply,
	}),
	'stock.remove': z.null(),
	'stock.listUsed': z.looseObject({
		result: text.nullish(),
		data: z.array(stockUsedItemReply),
		paging: paginationReply.nullish(),
	}),
	'users.list': z.looseObject({
		result: text.nullish(),
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				companyId: text.nullish(),
				firstName: text.nullish(),
				lastName: text.nullish(),
				email: text.nullish(),
				userType: text.nullish(),
				createdAt: text.nullish(),
				modifiedAt: text.nullish(),
				address: addressContactReply.nullish(),
				payRate: count.nullish(),
				chargeOutRate: count.nullish(),
				status: text.nullish(),
				isOwner: flag.nullish(),
				links: z.array(linksReply).nullish(),
			}),
		),
		paging: paginationReply.nullish(),
	}),
	'account.get': z.looseObject({ result: text.nullish(), data: userReply }),
	'users.get': z.looseObject({ result: text.nullish(), data: userReply }),
	'users.update': z.looseObject({ result: text.nullish(), data: userReply }),
	'users.setRates': z.looseObject({ result: text.nullish(), data: userReply }),
	'users.setContactItems': z.looseObject({
		result: text.nullish(),
		data: userReply,
	}),
	'timeEntries.list': z.looseObject({
		result: text.nullish(),
		data: z.array(timeEntryReply),
		paging: paginationReply.nullish(),
	}),
	'calendarEvents.list': z.looseObject({
		result: text.nullish(),
		data: z.array(calendarEventReply),
	}),
	'calendarEvents.create': z.looseObject({
		result: text.nullish(),
		data: z.array(calendarEventReply),
	}),
	'calendarEvents.get': z.looseObject({
		result: text.nullish(),
		data: calendarEventReply,
	}),
	'calendarEvents.update': z.looseObject({
		result: text.nullish(),
		data: z.array(calendarEventReply),
	}),
	'calendarEvents.delete': z.null(),
	'pricingTiers.list': z.looseObject({
		result: text.nullish(),
		data: z.array(pricingTierReply),
		paging: paginationReply.nullish(),
	}),
	'pricingTiers.get': z.looseObject({
		result: text.nullish(),
		data: pricingTierReply,
	}),
	'pricebooks.search': z.looseObject({
		result: text.nullish(),
		data: z.array(pricebookSearchItemReply),
		paging: paginationReply.nullish(),
	}),
	'pricebooks.list': z.looseObject({
		result: text.nullish(),
		data: z.array(pricebookReply),
		paging: paginationReply.nullish(),
	}),
	'pricebooks.get': z.looseObject({
		result: text.nullish(),
		data: pricebookReply,
	}),
	'pricebooks.listItems': z.looseObject({
		result: text.nullish(),
		data: z.array(pricebookItemReply),
		paging: paginationReply.nullish(),
	}),
	'pricebooks.getItem': z.looseObject({
		result: text.nullish(),
		data: pricebookItemReply,
	}),
	'notes.list': z.looseObject({
		result: text.nullish(),
		data: z.array(noteReply),
		paging: paginationReply.nullish(),
	}),
	'notes.create': z.looseObject({
		result: text.nullish(),
		data: noteReplyReply,
	}),
	'notes.update': z.looseObject({
		result: text.nullish(),
		data: noteReplyReply,
	}),
	'account.getCompany': z.looseObject({
		result: text.nullish(),
		data: companyReply,
	}),
	'tasks.list': z.looseObject({
		result: text.nullish(),
		data: z.array(taskReply),
		paging: paginationReply.nullish(),
	}),
	'tasks.create': z.looseObject({ result: text.nullish(), data: taskReply }),
	'tasks.get': z.looseObject({ result: text.nullish(), data: taskReply }),
	'tasks.update': z.looseObject({ result: text.nullish(), data: taskReply }),
	'tasks.setAssignees': z.looseObject({
		result: text.nullish(),
		data: taskReply,
	}),
	'tasks.delete': z.null(),
	'tasks.complete': z.looseObject({ result: text.nullish(), data: taskReply }),
	'tasks.reopen': z.looseObject({ result: text.nullish(), data: taskReply }),
	'attachments.list': z.looseObject({
		result: text.nullish(),
		data: z.array(fileReply),
		paging: paginationReply.nullish(),
	}),
	'attachments.upload': z.looseObject({
		result: text.nullish(),
		data: fileReply,
	}),
	'attachments.download': FileOutputSchema,
	'attachments.delete': z.null(),
	'customFields.list': z.looseObject({
		result: text.nullish(),
		data: customFieldDefinitionsResponseReply,
	}),
	'customFields.create': z.looseObject({
		result: text.nullish(),
		data: customFieldDefinitionResponseReply,
	}),
	'customFields.replace': z.looseObject({
		result: text.nullish(),
		data: customFieldDefinitionResponseReply,
	}),
	'customFields.archive': z.looseObject({
		result: text.nullish(),
		data: customFieldDefinitionResponseReply,
	}),
	'customFields.restore': z.looseObject({
		result: text.nullish(),
		data: customFieldDefinitionResponseReply,
	}),
	'customFieldValues.get': z.looseObject({
		result: text.nullish(),
		data: customFieldValuesResponseReply,
	}),
	'customFieldValues.getMany': z.looseObject({
		result: text.nullish(),
		data: bulkReadCustomFieldValuesResponseReply,
	}),
	'customFieldValues.setMany': z.looseObject({
		result: text.nullish(),
		data: bulkReadCustomFieldValuesResponseReply,
	}),
	'customFieldValues.set': z.looseObject({
		result: text.nullish(),
		data: customFieldValueResponseReply,
	}),
	'customFieldValues.remove': z.looseObject({
		result: text.nullish(),
		data: open,
	}),
};
