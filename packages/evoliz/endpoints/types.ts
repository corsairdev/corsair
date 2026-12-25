import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// The API reference leaves these open.
const open = z.json();
// Named values the API reference does not list.
const map = z.record(z.string(), z.json());

/** An exact moment, such as 2027-06-01T12:00:00Z. */
const instant = z.iso.datetime({ offset: true, local: true });
const day = z.iso.date();
const email = z.email();
/** An amount, or a percentage from 0% to 100% such as 10%. */
const rebate = z.union([
	z.number().min(0),
	z
		.string()
		.regex(
			/^(100(\.0{1,2})?|\d{1,2}(\.\d{1,2})?)%$/,
			'Give an amount as a number, or a percentage such as 10%',
		),
]);
/** Evoliz refuses 0: a line without VAT has no rate. */
const vatRate = z
	.number()
	.positive('Leave vat_rate out for a line without VAT');
/** An amount or a percentage on a credit note, where a get shows amounts below 0. */
const creditRebate = z.union([
	z.number(),
	z
		.string()
		.regex(
			/^(100(\.0{1,2})?|\d{1,2}(\.\d{1,2})?)%$/,
			'Give an amount as a number, or a percentage such as 10%',
		),
]);

const textItemInput = z.strictObject({
	type: z.enum(['text']).describe('Item type, must be "text"'),
	designation: z.string().describe('Text item designation'),
});
const retentionBodyInput = z.strictObject({
	percent: z
		.number()
		.min(0.0)
		.max(100.0)
		.optional()
		.describe(
			'Retention percentage (prohibited if retention is not enabled in company settings)',
		),
	date: day
		.nullable()
		.optional()
		.describe(
			'Retention date (prohibited if retention is not enabled in company settings)',
		),
});
const subTotalItemInput = z.strictObject({
	type: z.enum(['sub_total']).describe('Item type, must be "sub_total"'),
	designation: z
		.string()
		.optional()
		.describe(
			'Sub total item designation, default value is "Sous-total HT" or "Sous-total TTC" according to prices_include_vat value',
		),
});
const supplierOrderItemInput = z.strictObject({
	type: z
		.enum(['article'])
		.optional()
		.describe('Item type. Left out, Evoliz uses article.'),
	articleid: z.number().int().optional().describe('Article unique identifier'),
	reference: z.string().max(25).optional().describe('Item reference with html'),
	designation: z
		.string()
		.optional()
		.describe(
			'Item designation with html, required when no articleid is given',
		),
	quantity: z
		.number()
		.optional()
		.describe('Item quantity, required when no articleid is given'),
	unit: z.string().optional().describe('Quantity unit'),
	unit_price: z
		.number()
		.min(0)
		.describe('Item unit price excluding vat, never taken from the article'),
	vat_rate: vatRate
		.nullable()
		.optional()
		.describe(
			'VAT rate in percent, one of settings.listVatRates. Leave it out for a line without VAT, 0 is refused.',
		),
	rebate: rebate
		.optional()
		.describe(
			'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
		),
});
const itemWithoutArticleIdInput = z.strictObject({
	type: z.enum(['article']).optional().describe('Item type'),
	reference: z.string().optional().describe('Item reference with html'),
	designation: z.string().describe('Item designation with html'),
	quantity: z.number().describe('Item quantity'),
	unit: z.string().optional().describe('Quantity unit'),
	unit_price: z
		.number()
		.min(0)
		.describe('Price of one. Without VAT, unless prices_include_vat is true.'),
	vat_rate: vatRate
		.nullable()
		.optional()
		.describe(
			'VAT rate in percent, one of settings.listVatRates. Leave it out for a line without VAT, 0 is refused.',
		),
	rebate: rebate
		.optional()
		.describe(
			'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
		),
	sale_classificationid: z
		.number()
		.int()
		.optional()
		.describe(
			'Item sale classification id, only accepted when sale classification are enabled, required if invoice is checked in classifications configuration.',
		),
});
const itemWithArticleIdInput = z.strictObject({
	type: z.enum(['article']).optional().describe('Item type'),
	articleid: z.number().int().describe('Article unique identifier'),
	reference: z
		.string()
		.optional()
		.describe('Override article reference with html'),
	designation: z
		.string()
		.optional()
		.describe('Override article designation with html'),
	quantity: z
		.number()
		.optional()
		.describe('Override article quantity, required when no articleid is given'),
	unit: z.string().optional().describe('Override article quantity unit'),
	unit_price: z
		.number()
		.min(0)
		.optional()
		.describe(
			"Price of one. Without VAT, unless prices_include_vat is true. Left out, the article's own counts.",
		),
	vat_rate: vatRate
		.nullable()
		.optional()
		.describe(
			"VAT rate in percent, one of settings.listVatRates. Left out, the article's own counts.",
		),
	rebate: rebate
		.optional()
		.describe(
			'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
		),
	sale_classificationid: z
		.number()
		.int()
		.optional()
		.describe(
			'Override article sale classification id, only accepted when sale classification are enabled, required if invoice is checked in classifications configuration.',
		),
});
const articleCreateRequestInput = z.strictObject({
	reference: z
		.string()
		.describe(
			'Article reference, stored HTML-encoded (max length applies to the encoded value)',
		),
	nature: z.enum(['product', 'service']).optional().describe('Article type'),
	designation: z.string().describe('Article designation'),
	quantity: z.number().optional().describe('Article quantity'),
	weight: z.number().optional().describe('Article weight'),
	unit: z.string().optional().describe('Article quantity unit'),
	sale_classificationid: z
		.number()
		.int()
		.optional()
		.describe(
			'Article sell classification id, only accepted when sell classifications are enabled',
		),
	unit_price: z
		.number()
		.min(0)
		.optional()
		.describe(
			'Article unit price (excluding or including vat according to ttc field value or defaults to current company configuration if ttc is not filled)',
		),
	vat_rate: z.number().nullable().optional().describe('Article VAT rate'),
	ttc: z
		.boolean()
		.nullable()
		.optional()
		.describe(
			'Billing option (true is incl. taxes, false is excl. taxes and null is Company billing option)',
		),
	purchase_unit_price_vat_exclude: z
		.number()
		.min(0.0)
		.optional()
		.describe(
			'Article purchase unit price, must be less than unit price vat excluded',
		),
	purchase_classificationid: z
		.number()
		.int()
		.optional()
		.describe('Article buy classification id'),
	supplierid: z.number().int().optional().describe('Linked supplier Id'),
	supplier_reference: z
		.string()
		.optional()
		.describe('Article reference from the supplier, stored HTML-encoded'),
	stock_management: z
		.boolean()
		.optional()
		.describe('Stock management for the article'),
	stocked_quantity: z.number().optional().describe('Article stocked quantity'),
	custom_fields: map
		.optional()
		.describe(
			"Your own custom fields: each name is the hash of the field's id, as it stands in the custom field settings of Evoliz and in the custom_fields of a get. Fields marked as required there are required here. Dates as 2027-06-01, yes or no as true or false.",
		),
});
const supplierBankInformationInput = z.strictObject({
	bank_account_detail: z.string().optional().describe('Bank account details'),
	iban: z.string().optional().describe('International Bank Account Number'),
	bank_identification_code: z
		.string()
		.optional()
		.describe('Bank Identifier Code (BIC, SWIFT)'),
});
const bankInformationReply = z.looseObject({
	bank_name: text.nullish(),
	bank_account_detail: text.nullish(),
	iban: text.nullish(),
	bank_identification_code: text.nullish(),
});
const countryReply = z.looseObject({
	label: text.nullish(),
	iso2: text.nullish(),
});
const clientMainAddressReply = z.looseObject({
	addr: text.nullish(),
	addr2: text.nullish(),
	addr3: text.nullish(),
	postcode: text.nullish(),
	town: text.nullish(),
	country: countryReply.nullish(),
	business_number: text.nullish(),
});
const clientAddressDeprecatedReply = z.looseObject({
	addressid: count.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	code: text.nullish(),
	favorite: flag.nullish(),
	addr: text.nullish(),
	addr2: text.nullish(),
	addr3: text.nullish(),
	postcode: text.nullish(),
	town: text.nullish(),
	country: countryReply.nullish(),
	business_number: text.nullish(),
	enabled: flag.nullish(),
});
const paytermReply = z.looseObject({
	paytermid: count.nullish(),
	label: text.nullish(),
});
const paytypeReply = z.looseObject({
	paytypeid: count.nullish(),
	label: text.nullish(),
});
const analyticReply = z.looseObject({
	id: text.nullish(),
	code: text.nullish(),
	label: text.nullish(),
	enabled: flag.nullish(),
});
const clientReplySchema = z.looseObject({
	clientid: count.nullish(),
	userid: count.nullish(),
	code: text.nullish(),
	civility: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	legalform: text.nullish(),
	business_number: text.nullish(),
	business_identification_number: text.nullish(),
	activity_number: text.nullish(),
	vat_number: text.nullish(),
	default_addressing: z
		.looseObject({
			addressing_identifier: text.nullish(),
			routing_identifier: text.nullish(),
		})
		.nullish(),
	immat_number: text.nullish(),
	bank_information: bankInformationReply.nullish(),
	address: clientMainAddressReply.nullish(),
	delivery_address: clientAddressDeprecatedReply.nullish(),
	phone: text.nullish(),
	mobile: text.nullish(),
	fax: text.nullish(),
	website: text.nullish(),
	safe_amount: count.nullish(),
	term: z
		.looseObject({
			penalty: count.nullish(),
			nopenalty: flag.nullish(),
			recovery_indemnity: flag.nullish(),
			discount_term: count.nullish(),
			no_discount_term: flag.nullish(),
			payterm: paytermReply.nullish(),
			paytype: paytypeReply.nullish(),
			validity: count.nullish(),
			vat_rate: count.nullish(),
			rebate_percent: count.nullish(),
			invoice_templateid: text.nullish(),
			quote_templateid: text.nullish(),
			order_templateid: text.nullish(),
			delivery_templateid: text.nullish(),
			analytic: analyticReply.nullish(),
			vat_exoneration: z.union([count, text]).nullish(),
			vat_exoneration_other_reason: text.nullish(),
		})
		.nullish(),
	ttc: flag.nullish(),
	comment: text.nullish(),
	stampdate: text.nullish(),
	enabled: flag.nullish(),
	custom_fields: z
		.record(
			z.string(),
			z
				.looseObject({ label: text.nullish(), value: open.nullish() })
				.nullable(),
		)
		.nullish(),
});
export interface ClientReply extends z.infer<typeof clientReplySchema> {}
const clientReply: z.ZodType<ClientReply> = clientReplySchema;
const batchSummaryReply = z.looseObject({
	total: count.nullish(),
	succeeded: count.nullish(),
	failed: count.nullish(),
});
const clientBatchResultReply = z.looseObject({
	index: count.nullish(),
	status: count.nullish(),
	data: clientReply.nullish(),
	error: text.nullish(),
	message: z.record(z.string(), z.array(text)).nullish(),
});
const addressReply = z.looseObject({
	addr: text.nullish(),
	addr2: text.nullish(),
	postcode: text.nullish(),
	town: text.nullish(),
	country: countryReply.nullish(),
});
const homeSiteReply = z.looseObject({
	home_siteid: count.nullish(),
	home_site: text.nullish(),
});
const templateMenuReply = z.looseObject({
	template_menuid: count.nullish(),
	label: text.nullish(),
	mode: text.nullish(),
	mode_label: text.nullish(),
	stampdate: text.nullish(),
});
const accountingReply = z.looseObject({
	beginning_date: text.nullish(),
	ending_date: text.nullish(),
	accounts_client: text.nullish(),
	vat_rate_suffix: flag.nullish(),
	vat_basis: text.nullish(),
	vat_exoneration: z
		.looseObject({
			enabled: flag.nullish(),
			reason: z.union([count, text]).nullish(),
			other_reason: text.nullish(),
		})
		.nullish(),
});
const onboardingReply = z.looseObject({
	enabled: flag.nullish(),
	flows: z
		.looseObject({
			invoice: flag.nullish(),
			applications: flag.nullish(),
			parameters: flag.nullish(),
			'documents-templates': flag.nullish(),
			buys: flag.nullish(),
		})
		.nullish(),
});
const companyReplySchema = z.looseObject({
	company_code: text.nullish(),
	company_name: text.nullish(),
	access_path: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	legal_status: z
		.looseObject({
			legal_status_code: text.nullish(),
			label: text.nullish(),
			other_label: text.nullish(),
		})
		.nullish(),
	capital: text.nullish(),
	address: addressReply.nullish(),
	home_site: homeSiteReply.nullish(),
	template_menu: templateMenuReply.nullish(),
	accounting: accountingReply.nullish(),
	onboarding: onboardingReply.nullish(),
	lastconnect: text.nullish(),
	mode: text.nullish(),
	live: flag.nullish(),
	term: z
		.looseObject({
			payterm: z
				.looseObject({
					paytermid: count.nullish(),
					label: text.nullish(),
					endmonth: flag.nullish(),
					paydelay: count.nullish(),
					payday: count.nullish(),
				})
				.nullish(),
			paytype: paytypeReply.nullish(),
			recovery_indemnity: flag.nullish(),
		})
		.nullish(),
	e_invoicing_registrations: z
		.array(
			z.looseObject({
				status: text.nullish(),
				addressing_identifier: text.nullish(),
				activation_date: text.nullish(),
			}),
		)
		.nullish(),
	companyid: count.nullish(),
});
export interface CompanyReply extends z.infer<typeof companyReplySchema> {}
const companyReply: z.ZodType<CompanyReply> = companyReplySchema;
const saleGeneralConditionsReply = z.looseObject({
	sale_general_conditions_id: text.nullish(),
	label: text.nullish(),
	favorite: flag.nullish(),
	original_filename: text.nullish(),
	active: flag.nullish(),
});
const featureSettingsReply = z.looseObject({
	bonuses: flag.nullish(),
	retention_percent: count.nullish(),
	e_invoicing: flag.nullish(),
	e_invoicing_auto_emit_default: flag.nullish(),
});
const linkedContactReply = z.looseObject({
	contactid: count.nullish(),
	firstname: text.nullish(),
	lastname: text.nullish(),
	email: text.nullish(),
});
const linkedDeliveryAddressReply = z.looseObject({
	delivery_addressid: count.nullish(),
	code: text.nullish(),
	name: text.nullish(),
});
const linkedClientWithContactReply = z.looseObject({
	clientid: count.nullish(),
	code: text.nullish(),
	name: text.nullish(),
	civility: text.nullish(),
	contact: linkedContactReply.nullish(),
	delivery_address: linkedDeliveryAddressReply.nullish(),
});
const contactClientReplySchema = z.looseObject({
	contactid: count.nullish(),
	userid: count.nullish(),
	client: linkedClientWithContactReply.nullish(),
	civility: text.nullish(),
	lastname: text.nullish(),
	firstname: text.nullish(),
	email: text.nullish(),
	profil: text.nullish(),
	label_tel_primary: text.nullish(),
	tel_primary: text.nullish(),
	label_tel_secondary: text.nullish(),
	tel_secondary: text.nullish(),
	label_tel_tertiary: text.nullish(),
	tel_tertiary: text.nullish(),
	enabled: flag.nullish(),
	consent: text.nullish(),
	favorite: flag.nullish(),
	custom_fields: z
		.record(
			z.string(),
			z
				.looseObject({ label: text.nullish(), value: open.nullish() })
				.nullable(),
		)
		.nullish(),
});
export interface ContactClientReply
	extends z.infer<typeof contactClientReplySchema> {}
const contactClientReply: z.ZodType<ContactClientReply> =
	contactClientReplySchema;
const linkedClientReply = z.looseObject({
	clientid: count.nullish(),
	code: text.nullish(),
	name: text.nullish(),
	civility: text.nullish(),
});
const clientAddressReply = z.looseObject({
	addressid: count.nullish(),
	client: linkedClientReply.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	code: text.nullish(),
	favorite: flag.nullish(),
	addr: text.nullish(),
	addr2: text.nullish(),
	addr3: text.nullish(),
	postcode: text.nullish(),
	town: text.nullish(),
	country: countryReply.nullish(),
	business_number: text.nullish(),
	enabled: flag.nullish(),
});
const linkedProspectReply = z.looseObject({
	prospectid: count.nullish(),
	code: text.nullish(),
	name: text.nullish(),
	contact: z
		.looseObject({
			contactid: count.nullish(),
			firstname: text.nullish(),
			lastname: text.nullish(),
			email: text.nullish(),
		})
		.nullish(),
});
const contactProspectReplySchema = z.looseObject({
	contactid: count.nullish(),
	userid: count.nullish(),
	prospect: linkedProspectReply.nullish(),
	civility: text.nullish(),
	lastname: text.nullish(),
	firstname: text.nullish(),
	email: text.nullish(),
	profil: text.nullish(),
	label_tel_primary: text.nullish(),
	tel_primary: text.nullish(),
	label_tel_secondary: text.nullish(),
	tel_secondary: text.nullish(),
	label_tel_tertiary: text.nullish(),
	tel_tertiary: text.nullish(),
	consent: text.nullish(),
	custom_fields: z
		.record(
			z.string(),
			z
				.looseObject({ label: text.nullish(), value: open.nullish() })
				.nullable(),
		)
		.nullish(),
});
export interface ContactProspectReply
	extends z.infer<typeof contactProspectReplySchema> {}
const contactProspectReply: z.ZodType<ContactProspectReply> =
	contactProspectReplySchema;
const defaultCurrencyReply = z.looseObject({
	code: text.nullish(),
	conversion: count.nullish(),
	symbol: text.nullish(),
});
const documentCurrencyReply = z.looseObject({
	code: text.nullish(),
	conversion: count.nullish(),
	symbol: text.nullish(),
});
const saleDocumentMarginReply = z.looseObject({
	purchase_price_vat_exclude: count.nullish(),
	margin_percent: count.nullish(),
	markup_percent: count.nullish(),
	amount: count.nullish(),
});
const documentBankReply = z.looseObject({
	bankid: count.nullish(),
	label: text.nullish(),
	iban: text.nullish(),
	bic: text.nullish(),
});
const saleDocumentTermReply = z.looseObject({
	penalty: count.nullish(),
	nopenalty: flag.nullish(),
	recovery_indemnity: flag.nullish(),
	discount_term: count.nullish(),
	no_discount_term: flag.nullish(),
	payterm: paytermReply.nullish(),
	paytype: paytypeReply.nullish(),
	bank: documentBankReply.nullish(),
});
const deliveryReplySchema = z.looseObject({
	deliveryid: count.nullish(),
	document_number: text.nullish(),
	userid: count.nullish(),
	client: linkedClientWithContactReply.nullish(),
	default_currency: defaultCurrencyReply.nullish(),
	document_currency: documentCurrencyReply.nullish(),
	total: z
		.looseObject({
			rebate: z
				.looseObject({
					amount_vat_exclude: count.nullish(),
					percent: count.nullish(),
				})
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
			margin: saleDocumentMarginReply.nullish(),
			net_to_pay: count.nullish(),
			total_quantity: count.nullish(),
			number_packages: count.nullish(),
			package_weight: count.nullish(),
		})
		.nullish(),
	currency_total: z
		.looseObject({
			rebate: z
				.looseObject({
					amount_vat_exclude: count.nullish(),
					percent: count.nullish(),
				})
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
			margin: saleDocumentMarginReply.nullish(),
			advance: count.nullish(),
			paid: count.nullish(),
			net_to_pay: count.nullish(),
		})
		.nullish(),
	status_code: count.nullish(),
	status: text.nullish(),
	status_dates: z
		.looseObject({
			create: text.nullish(),
			sent: text.nullish(),
			accept: text.nullish(),
			wait: text.nullish(),
			reject: text.nullish(),
			invoice: text.nullish(),
			close: text.nullish(),
		})
		.nullish(),
	object: text.nullish(),
	documentdate: text.nullish(),
	duedate: text.nullish(),
	execdate: text.nullish(),
	term: saleDocumentTermReply.nullish(),
	comment: text.nullish(),
	comment_clean: text.nullish(),
	additional_information: text.nullish(),
	additional_information_clean: text.nullish(),
	shipping: text.nullish(),
	shipping_clean: text.nullish(),
	external_document_number: text.nullish(),
	enabled: flag.nullish(),
	analytic: analyticReply.nullish(),
	file: text.nullish(),
	links: text.nullish(),
	webdoc: text.nullish(),
	template: z
		.looseObject({ templateid: count.nullish(), label: text.nullish() })
		.nullish(),
	items: z.looseObject({ weight: count.nullish() }).nullish(),
});
export interface DeliveryReply extends z.infer<typeof deliveryReplySchema> {}
const deliveryReply: z.ZodType<DeliveryReply> = deliveryReplySchema;
const paymentDocumentReply = z.looseObject({
	invoiceid: count.nullish(),
	creditid: count.nullish(),
	advanceid: count.nullish(),
	document_number: text.nullish(),
});
const linkedCashEntryReply = z.looseObject({
	entryid: count.nullish(),
	date: text.nullish(),
	cash: z
		.looseObject({ cashid: count.nullish(), label: text.nullish() })
		.nullish(),
});
const paymentPayTypeReply = z.looseObject({
	paytypeid: count.nullish(),
	paytype: text.nullish(),
});
const paymentReplySchema = z.looseObject({
	paymentid: count.nullish(),
	userid: count.nullish(),
	document: paymentDocumentReply.nullish(),
	cashentry: linkedCashEntryReply.nullish(),
	paydate: text.nullish(),
	stampdate: text.nullish(),
	client: linkedClientWithContactReply.nullish(),
	label: text.nullish(),
	paytype: paymentPayTypeReply.nullish(),
	default_currency: defaultCurrencyReply.nullish(),
	document_currency: documentCurrencyReply.nullish(),
	amount: count.nullish(),
	currency_amount: count.nullish(),
	links: text.nullish(),
	comment: text.nullish(),
});
export interface PaymentReply extends z.infer<typeof paymentReplySchema> {}
const paymentReply: z.ZodType<PaymentReply> = paymentReplySchema;
const accountReply = z.looseObject({
	accountid: count.nullish(),
	code: text.nullish(),
	label: text.nullish(),
});
const purchaseClassificationReply = z.looseObject({
	classificationid: count.nullish(),
	code: text.nullish(),
	label: text.nullish(),
	account: accountReply.nullish(),
	vataccount: accountReply.nullish(),
	rate: count.nullish(),
	enabled: flag.nullish(),
});
const affectationReply = z.looseObject({
	affectationid: count.nullish(),
	code: text.nullish(),
	label: text.nullish(),
	account: accountReply.nullish(),
	enabled: flag.nullish(),
});
const retentionReply = z.looseObject({
	percent: count.nullish(),
	amount: count.nullish(),
	currency_amount: count.nullish(),
	date: count.nullish(),
});
const documentAddressingReply = z.looseObject({
	addressing_identifier: text.nullish(),
	routing_identifier: text.nullish(),
});
const einvoicingEmissionReply = z.looseObject({
	status: text.nullish(),
	status_code: text.nullish(),
});
const itemMarginReply = z.looseObject({
	purchase_unit_price_vat_exclude: count.nullish(),
	coefficient: count.nullish(),
	margin_percent: count.nullish(),
	markup_percent: count.nullish(),
	amount: count.nullish(),
});
const sellDocItemCurrencyTotalReply = z.looseObject({
	rebate: z
		.looseObject({
			amount_vat_exclude: count.nullish(),
			percent: count.nullish(),
		})
		.nullish(),
	vat_exclude: count.nullish(),
	vat: count.nullish(),
	vat_include: count.nullish(),
	margin: saleDocumentMarginReply.nullish(),
});
const sellDocItemTypeItemReplySchema = z.looseObject({
	itemid: count.nullish(),
	articleid: count.nullish(),
	reference: text.nullish(),
	reference_clean: text.nullish(),
	designation: text.nullish(),
	designation_clean: text.nullish(),
	quantity: count.nullish(),
	type: text.nullish(),
	unit: text.nullish(),
	unit_price_vat_exclude: count.nullish(),
	unit_price_vat_exclude_currency: count.nullish(),
	vat: count.nullish(),
	total: z
		.looseObject({
			rebate: z
				.looseObject({
					amount_vat_exclude: count.nullish(),
					percent: count.nullish(),
				})
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
			margin: itemMarginReply.nullish(),
		})
		.nullish(),
	currency_total: sellDocItemCurrencyTotalReply.nullish(),
	sale_classification: z
		.looseObject({
			id: text.nullish(),
			code: text.nullish(),
			label: text.nullish(),
		})
		.nullish(),
	progress: z
		.looseObject({ overall: count.nullish(), current: count.nullish() })
		.nullish(),
});
export interface SellDocItemTypeItemReply
	extends z.infer<typeof sellDocItemTypeItemReplySchema> {}
const sellDocItemTypeItemReply: z.ZodType<SellDocItemTypeItemReply> =
	sellDocItemTypeItemReplySchema;
const sellDocItemTypeTextReply = z.looseObject({
	itemid: count.nullish(),
	designation: text.nullish(),
	designation_clean: text.nullish(),
	type: text.nullish(),
});
const sellDocItemTypeSubTotalReply = z.looseObject({
	itemid: count.nullish(),
	designation: text.nullish(),
	designation_clean: text.nullish(),
	type: text.nullish(),
	total: z
		.looseObject({ vat_exclude: count.nullish(), vat_include: count.nullish() })
		.nullish(),
});
const invoiceReplySchema = z.looseObject({
	document_number: text.nullish(),
	userid: count.nullish(),
	client: linkedClientWithContactReply.nullish(),
	default_currency: defaultCurrencyReply.nullish(),
	document_currency: documentCurrencyReply.nullish(),
	total: z
		.looseObject({
			rebate: z
				.looseObject({
					amount_vat_exclude: count.nullish(),
					percent: count.nullish(),
				})
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
			margin: saleDocumentMarginReply.nullish(),
			advance: count.nullish(),
			paid: count.nullish(),
			bonus: count.nullish(),
			net_to_pay: count.nullish(),
		})
		.nullish(),
	currency_total: z
		.looseObject({
			rebate: z
				.looseObject({
					amount_vat_exclude: count.nullish(),
					percent: count.nullish(),
				})
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
			margin: saleDocumentMarginReply.nullish(),
			bonus: count.nullish(),
			net_to_pay: count.nullish(),
		})
		.nullish(),
	status_code: count.nullish(),
	status: text.nullish(),
	status_dates: z
		.looseObject({
			inpayment: text.nullish(),
			paid: text.nullish(),
			match: text.nullish(),
		})
		.nullish(),
	locked: flag.nullish(),
	lockdate: text.nullish(),
	object: text.nullish(),
	documentdate: text.nullish(),
	duedate: text.nullish(),
	execdate: text.nullish(),
	term: saleDocumentTermReply.nullish(),
	comment: text.nullish(),
	comment_clean: text.nullish(),
	additional_information: text.nullish(),
	additional_information_clean: text.nullish(),
	external_document_number: text.nullish(),
	enabled: flag.nullish(),
	analytic: analyticReply.nullish(),
	vat_exoneration: z.union([count, text]).nullish(),
	vat_exoneration_other_reason: text.nullish(),
	file: text.nullish(),
	links: text.nullish(),
	webdoc: text.nullish(),
	prices_include_vat: flag.nullish(),
	business_process: z
		.looseObject({ label: text.nullish(), code: text.nullish() })
		.nullish(),
	recovery_number: count.nullish(),
	retention: retentionReply.nullish(),
	bonuses: z
		.array(
			z.looseObject({
				bonusid: count.nullish(),
				label: text.nullish(),
				amount: count.nullish(),
				currency_amount: count.nullish(),
			}),
		)
		.nullish(),
	legal_commitment_code: text.nullish(),
	buyer_reference: text.nullish(),
	addressing: documentAddressingReply.nullish(),
	e_invoicing: einvoicingEmissionReply.nullish(),
	template: z
		.looseObject({ templateid: count.nullish(), label: text.nullish() })
		.nullish(),
	items: z
		.array(
			z.union([
				sellDocItemTypeItemReply,
				sellDocItemTypeTextReply,
				sellDocItemTypeSubTotalReply,
			]),
		)
		.nullish(),
	invoiceid: count.nullish(),
	typedoc: text.nullish(),
	advance_deduction_mode: text.nullish(),
	progress: z
		.looseObject({ overall: count.nullish(), current: count.nullish() })
		.nullish(),
});
export interface InvoiceReply extends z.infer<typeof invoiceReplySchema> {}
const invoiceReply: z.ZodType<InvoiceReply> = invoiceReplySchema;
const saveTransmissionReply = z.looseObject({
	status: count.nullish(),
	success: flag.nullish(),
	error: text.nullish(),
	message: text.nullish(),
});
const creditReplySchema = z.looseObject({
	document_number: text.nullish(),
	userid: count.nullish(),
	client: linkedClientWithContactReply.nullish(),
	default_currency: defaultCurrencyReply.nullish(),
	document_currency: documentCurrencyReply.nullish(),
	total: z
		.looseObject({
			rebate: z
				.looseObject({
					amount_vat_exclude: count.nullish(),
					percent: count.nullish(),
				})
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
			margin: saleDocumentMarginReply.nullish(),
			advance: count.nullish(),
			paid: count.nullish(),
			bonus: count.nullish(),
			net_to_pay: count.nullish(),
		})
		.nullish(),
	currency_total: z
		.looseObject({
			rebate: z
				.looseObject({
					amount_vat_exclude: count.nullish(),
					percent: count.nullish(),
				})
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
			margin: saleDocumentMarginReply.nullish(),
			bonus: count.nullish(),
			net_to_pay: count.nullish(),
		})
		.nullish(),
	status_code: count.nullish(),
	status: text.nullish(),
	status_dates: z
		.looseObject({
			inpayment: text.nullish(),
			paid: text.nullish(),
			match: text.nullish(),
		})
		.nullish(),
	locked: flag.nullish(),
	lockdate: text.nullish(),
	object: text.nullish(),
	documentdate: text.nullish(),
	duedate: text.nullish(),
	execdate: text.nullish(),
	term: saleDocumentTermReply.nullish(),
	comment: text.nullish(),
	comment_clean: text.nullish(),
	additional_information: text.nullish(),
	additional_information_clean: text.nullish(),
	external_document_number: text.nullish(),
	enabled: flag.nullish(),
	analytic: analyticReply.nullish(),
	vat_exoneration: z.union([count, text]).nullish(),
	vat_exoneration_other_reason: text.nullish(),
	file: text.nullish(),
	links: text.nullish(),
	webdoc: text.nullish(),
	prices_include_vat: flag.nullish(),
	business_process: z
		.looseObject({ label: text.nullish(), code: text.nullish() })
		.nullish(),
	retention: retentionReply.nullish(),
	bonuses: z
		.array(
			z.looseObject({
				bonusid: count.nullish(),
				label: text.nullish(),
				amount: count.nullish(),
				currency_amount: count.nullish(),
			}),
		)
		.nullish(),
	invoice_ref: text.nullish(),
	invoice_ref_date: text.nullish(),
	legal_commitment_code: text.nullish(),
	buyer_reference: text.nullish(),
	addressing: documentAddressingReply.nullish(),
	e_invoicing: einvoicingEmissionReply.nullish(),
	template: z
		.looseObject({ templateid: count.nullish(), label: text.nullish() })
		.nullish(),
	items: z
		.array(
			z.union([
				sellDocItemTypeItemReply,
				sellDocItemTypeTextReply,
				sellDocItemTypeSubTotalReply,
			]),
		)
		.nullish(),
	creditid: count.nullish(),
});
export interface CreditReply extends z.infer<typeof creditReplySchema> {}
const creditReply: z.ZodType<CreditReply> = creditReplySchema;
const advanceReplySchema = z.looseObject({
	document_number: text.nullish(),
	userid: count.nullish(),
	client: linkedClientWithContactReply.nullish(),
	default_currency: defaultCurrencyReply.nullish(),
	document_currency: documentCurrencyReply.nullish(),
	total: z
		.looseObject({
			rebate: z
				.looseObject({
					amount_vat_exclude: count.nullish(),
					percent: count.nullish(),
				})
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
			margin: saleDocumentMarginReply.nullish(),
			paid: count.nullish(),
			net_to_pay: count.nullish(),
		})
		.nullish(),
	currency_total: z
		.looseObject({
			rebate: z
				.looseObject({
					amount_vat_exclude: count.nullish(),
					percent: count.nullish(),
				})
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
			margin: saleDocumentMarginReply.nullish(),
			advance: count.nullish(),
			paid: count.nullish(),
			net_to_pay: count.nullish(),
		})
		.nullish(),
	status_code: count.nullish(),
	status: text.nullish(),
	status_dates: z
		.looseObject({
			inpayment: text.nullish(),
			paid: text.nullish(),
			match: text.nullish(),
		})
		.nullish(),
	locked: flag.nullish(),
	lockdate: text.nullish(),
	object: text.nullish(),
	documentdate: text.nullish(),
	duedate: text.nullish(),
	execdate: text.nullish(),
	term: saleDocumentTermReply.nullish(),
	comment: text.nullish(),
	comment_clean: text.nullish(),
	additional_information: text.nullish(),
	additional_information_clean: text.nullish(),
	external_document_number: text.nullish(),
	enabled: flag.nullish(),
	analytic: analyticReply.nullish(),
	vat_exoneration: z.union([count, text]).nullish(),
	vat_exoneration_other_reason: text.nullish(),
	file: text.nullish(),
	links: text.nullish(),
	webdoc: text.nullish(),
	prices_include_vat: flag.nullish(),
	business_process: z
		.looseObject({ label: text.nullish(), code: text.nullish() })
		.nullish(),
	buyer_reference: text.nullish(),
	addressing: documentAddressingReply.nullish(),
	e_invoicing: einvoicingEmissionReply.nullish(),
	template: z
		.looseObject({ templateid: count.nullish(), label: text.nullish() })
		.nullish(),
	items: z
		.array(
			z.union([
				sellDocItemTypeItemReply,
				sellDocItemTypeTextReply,
				sellDocItemTypeSubTotalReply,
			]),
		)
		.nullish(),
	advanceid: count.nullish(),
});
export interface AdvanceReply extends z.infer<typeof advanceReplySchema> {}
const advanceReply: z.ZodType<AdvanceReply> = advanceReplySchema;
const linkedSupplierReply = z.looseObject({
	supplierid: count.nullish(),
	code: text.nullish(),
	name: text.nullish(),
});
const einvoicingReceptionReply = z.looseObject({
	status: text.nullish(),
	status_code: text.nullish(),
});
const buyDocItemReply = z.looseObject({
	itemid: count.nullish(),
	total: z
		.looseObject({ vat_exclude: count.nullish(), vat: count.nullish() })
		.nullish(),
	purchase_classification: z
		.looseObject({
			id: text.nullish(),
			code: text.nullish(),
			label: text.nullish(),
		})
		.nullish(),
});
const buyReplySchema = z.looseObject({
	status_dates: z
		.looseObject({
			create: text.nullish(),
			prepare: text.nullish(),
			voucher: text.nullish(),
			inpayment: text.nullish(),
			paid: text.nullish(),
			match: text.nullish(),
		})
		.nullish(),
	locked: flag.nullish(),
	lockdate: text.nullish(),
	document_number: text.nullish(),
	supplier: linkedSupplierReply.nullish(),
	default_currency: defaultCurrencyReply.nullish(),
	total: z
		.looseObject({
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
			paid: count.nullish(),
			net_to_pay: count.nullish(),
		})
		.nullish(),
	status_code: count.nullish(),
	status: text.nullish(),
	documentdate: text.nullish(),
	duedate: text.nullish(),
	term: z
		.looseObject({
			paytype: paytypeReply.nullish(),
			payterm: paytermReply.nullish(),
		})
		.nullish(),
	comment: text.nullish(),
	label: text.nullish(),
	external_document_number: text.nullish(),
	enabled: flag.nullish(),
	input_mode: text.nullish(),
	analytic: analyticReply.nullish(),
	file: text.nullish(),
	webdoc: text.nullish(),
	source: text.nullish(),
	e_invoicing: einvoicingReceptionReply.nullish(),
	billable: flag.nullish(),
	client: linkedClientWithContactReply.nullish(),
	startdate: text.nullish(),
	enddate: text.nullish(),
	cashentry: linkedCashEntryReply.nullish(),
	items: buyDocItemReply.nullish(),
	buyid: count.nullish(),
	userid: count.nullish(),
});
export interface BuyReply extends z.infer<typeof buyReplySchema> {}
const buyReply: z.ZodType<BuyReply> = buyReplySchema;
const saleClassificationReply = z.looseObject({
	classificationid: count.nullish(),
	code: text.nullish(),
	label: text.nullish(),
	account: accountReply.nullish(),
	enabled: flag.nullish(),
});
const buyCreditReplySchema = z.looseObject({
	status_dates: z
		.looseObject({
			create: text.nullish(),
			inpayment: text.nullish(),
			paid: text.nullish(),
			match: text.nullish(),
		})
		.nullish(),
	locked: flag.nullish(),
	lockdate: text.nullish(),
	document_number: text.nullish(),
	supplier: linkedSupplierReply.nullish(),
	default_currency: defaultCurrencyReply.nullish(),
	total: z
		.looseObject({
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
			paid: count.nullish(),
			net_to_pay: count.nullish(),
		})
		.nullish(),
	status_code: count.nullish(),
	status: text.nullish(),
	documentdate: text.nullish(),
	duedate: text.nullish(),
	term: z
		.looseObject({
			paytype: paytypeReply.nullish(),
			payterm: paytermReply.nullish(),
		})
		.nullish(),
	comment: text.nullish(),
	label: text.nullish(),
	external_document_number: text.nullish(),
	enabled: flag.nullish(),
	input_mode: text.nullish(),
	analytic: analyticReply.nullish(),
	file: text.nullish(),
	webdoc: text.nullish(),
	source: text.nullish(),
	e_invoicing: einvoicingReceptionReply.nullish(),
	items: buyDocItemReply.nullish(),
	supplier_creditid: count.nullish(),
});
export interface BuyCreditReply extends z.infer<typeof buyCreditReplySchema> {}
const buyCreditReply: z.ZodType<BuyCreditReply> = buyCreditReplySchema;
const bintrayReply = z.looseObject({
	documentid: count.nullish(),
	filename: text.nullish(),
	date: text.nullish(),
	source: text.nullish(),
	file: text.nullish(),
	status: z
		.looseObject({ id: text.nullish(), label: text.nullish() })
		.nullish(),
	document_type: text.nullish(),
	e_invoicing: einvoicingReceptionReply.nullish(),
});
const linkedSupplierWithContactReply = z.looseObject({
	supplierid: count.nullish(),
	code: text.nullish(),
	name: text.nullish(),
	contact: linkedContactReply.nullish(),
});
const supplierOrderReplySchema = z.looseObject({
	orderid: count.nullish(),
	document_number: text.nullish(),
	userid: count.nullish(),
	supplier: linkedSupplierWithContactReply.nullish(),
	default_currency: defaultCurrencyReply.nullish(),
	document_currency: documentCurrencyReply.nullish(),
	total: z
		.looseObject({
			rebate: z
				.looseObject({
					amount_vat_exclude: count.nullish(),
					percent: count.nullish(),
				})
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
		})
		.nullish(),
	currency_total: z
		.looseObject({
			rebate: z
				.looseObject({ amount: count.nullish(), percent: count.nullish() })
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
		})
		.nullish(),
	status_code: count.nullish(),
	status: text.nullish(),
	status_dates: z
		.looseObject({
			create: text.nullish(),
			sent: text.nullish(),
			accept: text.nullish(),
			reject: text.nullish(),
			receipt: text.nullish(),
			buy: text.nullish(),
		})
		.nullish(),
	object: text.nullish(),
	documentdate: text.nullish(),
	duedate: text.nullish(),
	delivery_date: text.nullish(),
	term: z
		.looseObject({
			paytype: paytypeReply.nullish(),
			payterm: paytermReply.nullish(),
		})
		.nullish(),
	comment: text.nullish(),
	comment_clean: text.nullish(),
	external_document_number: text.nullish(),
	enabled: flag.nullish(),
	analytic: analyticReply.nullish(),
	template: z
		.looseObject({ templateid: count.nullish(), label: text.nullish() })
		.nullish(),
	prices_include_vat: flag.nullish(),
	items: z
		.array(
			z.union([
				sellDocItemTypeItemReply,
				sellDocItemTypeTextReply,
				sellDocItemTypeSubTotalReply,
			]),
		)
		.nullish(),
});
export interface SupplierOrderReply
	extends z.infer<typeof supplierOrderReplySchema> {}
const supplierOrderReply: z.ZodType<SupplierOrderReply> =
	supplierOrderReplySchema;
const receiptReplySchema = z.looseObject({
	receiptid: count.nullish(),
	document_number: text.nullish(),
	userid: count.nullish(),
	supplier: linkedSupplierWithContactReply.nullish(),
	supplier_orderid: count.nullish(),
	default_currency: defaultCurrencyReply.nullish(),
	document_currency: documentCurrencyReply.nullish(),
	total: z
		.looseObject({
			rebate: z
				.looseObject({
					amount_vat_exclude: count.nullish(),
					percent: count.nullish(),
				})
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
		})
		.nullish(),
	currency_total: z
		.looseObject({
			rebate: z
				.looseObject({ amount: count.nullish(), percent: count.nullish() })
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
		})
		.nullish(),
	status_code: count.nullish(),
	status: text.nullish(),
	status_dates: z
		.looseObject({
			create: text.nullish(),
			sent: text.nullish(),
			accept: text.nullish(),
			reject: text.nullish(),
			buy: text.nullish(),
		})
		.nullish(),
	object: text.nullish(),
	documentdate: text.nullish(),
	duedate: text.nullish(),
	term: z
		.looseObject({
			paytype: paytypeReply.nullish(),
			payterm: paytermReply.nullish(),
		})
		.nullish(),
	comment: text.nullish(),
	comment_clean: text.nullish(),
	external_document_number: text.nullish(),
	enabled: flag.nullish(),
	analytic: analyticReply.nullish(),
	template: z
		.looseObject({ templateid: count.nullish(), label: text.nullish() })
		.nullish(),
	prices_include_vat: flag.nullish(),
	items: z
		.array(
			z.union([
				sellDocItemTypeItemReply,
				sellDocItemTypeTextReply,
				sellDocItemTypeSubTotalReply,
			]),
		)
		.nullish(),
});
export interface ReceiptReply extends z.infer<typeof receiptReplySchema> {}
const receiptReply: z.ZodType<ReceiptReply> = receiptReplySchema;
const turnoverItemReply = z.looseObject({
	turnover_vat_exclude: count.nullish(),
	turnover_vat_include: count.nullish(),
	evolution_turnover_vat_include: text.nullish(),
	payment: count.nullish(),
	evolution_payment: text.nullish(),
	forecast_goal: count.nullish(),
});
const balanceJournalResourceReply = z.looseObject({
	account_number: text.nullish(),
	account_label: text.nullish(),
	debit: count.nullish(),
	credit: count.nullish(),
	balance: count.nullish(),
});
const generalLedgerResourceReply = z.looseObject({
	account_number: text.nullish(),
	account_label: text.nullish(),
	entry_date: text.nullish(),
	journal_code: text.nullish(),
	document_number: text.nullish(),
	third_party: text.nullish(),
	document_status: text.nullish(),
	file: text.nullish(),
	debit: count.nullish(),
	credit: count.nullish(),
	balance: count.nullish(),
});
const journalPurchaseResourceReplySchema = z.looseObject({
	journal_code: text.nullish(),
	journal_label: text.nullish(),
	journal_entry_number: text.nullish(),
	accountdate: text.nullish(),
	account_number: text.nullish(),
	account_label: text.nullish(),
	account_third_party_number: text.nullish(),
	account_third_party_label: text.nullish(),
	document_number: text.nullish(),
	documentdate: text.nullish(),
	journal_entry_label: text.nullish(),
	debit: count.nullish(),
	credit: count.nullish(),
	accounting_lettering: text.nullish(),
	accounting_lettering_date: text.nullish(),
	lockdate: text.nullish(),
	currency_amount: count.nullish(),
	currency_code: text.nullish(),
	document_link: text.nullish(),
	line_number: count.nullish(),
	filename: text.nullish(),
	startdate: text.nullish(),
	enddate: text.nullish(),
	external_document_number: count.nullish(),
	analytic_code: text.nullish(),
	duedate: text.nullish(),
});
export interface JournalPurchaseResourceReply
	extends z.infer<typeof journalPurchaseResourceReplySchema> {}
const journalPurchaseResourceReply: z.ZodType<JournalPurchaseResourceReply> =
	journalPurchaseResourceReplySchema;
const purchasesJournalCollectionReply = z.looseObject({
	links: z
		.looseObject({
			first: text.nullish(),
			last: text.nullish(),
			prev: text.nullish(),
			next: text.nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			current_page: count.nullish(),
			from: count.nullish(),
			last_page: count.nullish(),
			path: text.nullish(),
			per_page: count.nullish(),
			to: count.nullish(),
			total: count.nullish(),
		})
		.nullish(),
	data: z.array(journalPurchaseResourceReply).nullish(),
});
const journalOdresourceReplySchema = z.looseObject({
	journal_code: text.nullish(),
	journal_label: text.nullish(),
	journal_entry_number: text.nullish(),
	accountdate: text.nullish(),
	account_number: text.nullish(),
	account_label: text.nullish(),
	account_third_party_number: text.nullish(),
	account_third_party_label: text.nullish(),
	document_number: text.nullish(),
	documentdate: text.nullish(),
	journal_entry_label: text.nullish(),
	debit: count.nullish(),
	credit: count.nullish(),
	accounting_lettering: text.nullish(),
	accounting_lettering_date: text.nullish(),
	lockdate: text.nullish(),
	currency_amount: count.nullish(),
	currency_code: text.nullish(),
	document_link: text.nullish(),
	line_number: count.nullish(),
	filename: text.nullish(),
	paydate: text.nullish(),
	analytic_code: text.nullish(),
});
export interface JournalOdresourceReply
	extends z.infer<typeof journalOdresourceReplySchema> {}
const journalOdresourceReply: z.ZodType<JournalOdresourceReply> =
	journalOdresourceReplySchema;
const odjournalCollectionReply = z.looseObject({
	links: z
		.looseObject({
			first: text.nullish(),
			last: text.nullish(),
			prev: text.nullish(),
			next: text.nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			current_page: count.nullish(),
			from: count.nullish(),
			last_page: count.nullish(),
			path: text.nullish(),
			per_page: count.nullish(),
			to: count.nullish(),
			total: count.nullish(),
		})
		.nullish(),
	data: z.array(journalOdresourceReply).nullish(),
});
const journalAnresourceReplySchema = z.looseObject({
	journal_code: text.nullish(),
	journal_label: text.nullish(),
	journal_entry_number: text.nullish(),
	accountdate: text.nullish(),
	account_number: text.nullish(),
	account_label: text.nullish(),
	account_third_party_number: text.nullish(),
	account_third_party_label: text.nullish(),
	document_number: text.nullish(),
	documentdate: text.nullish(),
	journal_entry_label: text.nullish(),
	debit: count.nullish(),
	credit: count.nullish(),
	accounting_lettering: text.nullish(),
	accounting_lettering_date: text.nullish(),
	lockdate: text.nullish(),
	currency_amount: count.nullish(),
	currency_code: text.nullish(),
	document_link: text.nullish(),
	line_number: count.nullish(),
	filename: text.nullish(),
	paydate: text.nullish(),
	analytic_code: text.nullish(),
});
export interface JournalAnresourceReply
	extends z.infer<typeof journalAnresourceReplySchema> {}
const journalAnresourceReply: z.ZodType<JournalAnresourceReply> =
	journalAnresourceReplySchema;
const anjournalCollectionReply = z.looseObject({
	links: z
		.looseObject({
			first: text.nullish(),
			last: text.nullish(),
			prev: text.nullish(),
			next: text.nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			current_page: count.nullish(),
			from: count.nullish(),
			last_page: count.nullish(),
			path: text.nullish(),
			per_page: count.nullish(),
			to: count.nullish(),
			total: count.nullish(),
		})
		.nullish(),
	data: z.array(journalAnresourceReply).nullish(),
});
const journalBankResourceReplySchema = z.looseObject({
	journal_code: text.nullish(),
	journal_label: text.nullish(),
	journal_entry_number: text.nullish(),
	accountdate: text.nullish(),
	account_number: text.nullish(),
	account_label: text.nullish(),
	account_third_party_number: text.nullish(),
	account_third_party_label: text.nullish(),
	document_number: text.nullish(),
	documentdate: text.nullish(),
	journal_entry_label: text.nullish(),
	debit: count.nullish(),
	credit: count.nullish(),
	accounting_lettering: text.nullish(),
	accounting_lettering_date: text.nullish(),
	lockdate: text.nullish(),
	currency_amount: count.nullish(),
	currency_code: text.nullish(),
	document_link: text.nullish(),
	line_number: count.nullish(),
	filename: text.nullish(),
	execdate: text.nullish(),
	duedate: text.nullish(),
	startdate: text.nullish(),
	enddate: text.nullish(),
	analytic_code: text.nullish(),
});
export interface JournalBankResourceReply
	extends z.infer<typeof journalBankResourceReplySchema> {}
const journalBankResourceReply: z.ZodType<JournalBankResourceReply> =
	journalBankResourceReplySchema;
const bankJournalCollectionReply = z.looseObject({
	links: z
		.looseObject({
			first: text.nullish(),
			last: text.nullish(),
			prev: text.nullish(),
			next: text.nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			current_page: count.nullish(),
			from: count.nullish(),
			last_page: count.nullish(),
			path: text.nullish(),
			per_page: count.nullish(),
			to: count.nullish(),
			total: count.nullish(),
		})
		.nullish(),
	data: z.array(journalBankResourceReply).nullish(),
});
const journalSellResourceReplySchema = z.looseObject({
	journal_code: text.nullish(),
	journal_label: text.nullish(),
	journal_entry_number: text.nullish(),
	accountdate: text.nullish(),
	account_number: text.nullish(),
	account_label: text.nullish(),
	account_third_party_number: text.nullish(),
	account_third_party_label: text.nullish(),
	document_number: text.nullish(),
	documentdate: text.nullish(),
	journal_entry_label: text.nullish(),
	debit: count.nullish(),
	credit: count.nullish(),
	accounting_lettering: text.nullish(),
	accounting_lettering_date: text.nullish(),
	lockdate: text.nullish(),
	currency_amount: count.nullish(),
	currency_code: text.nullish(),
	document_link: text.nullish(),
	line_number: count.nullish(),
	filename: text.nullish(),
	duedate: text.nullish(),
	execdate: text.nullish(),
	analytic_code: text.nullish(),
});
export interface JournalSellResourceReply
	extends z.infer<typeof journalSellResourceReplySchema> {}
const journalSellResourceReply: z.ZodType<JournalSellResourceReply> =
	journalSellResourceReplySchema;
const sellJournalCollectionReply = z.looseObject({
	links: z
		.looseObject({
			first: text.nullish(),
			last: text.nullish(),
			prev: text.nullish(),
			next: text.nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			current_page: count.nullish(),
			from: count.nullish(),
			last_page: count.nullish(),
			path: text.nullish(),
			per_page: count.nullish(),
			to: count.nullish(),
			total: count.nullish(),
		})
		.nullish(),
	data: z.array(journalSellResourceReply).nullish(),
});
const journalBaseResourceReplySchema = z.looseObject({
	journal_code: text.nullish(),
	journal_label: text.nullish(),
	journal_entry_number: text.nullish(),
	accountdate: text.nullish(),
	account_number: text.nullish(),
	account_label: text.nullish(),
	account_third_party_number: text.nullish(),
	account_third_party_label: text.nullish(),
	document_number: text.nullish(),
	documentdate: text.nullish(),
	journal_entry_label: text.nullish(),
	debit: count.nullish(),
	credit: count.nullish(),
	accounting_lettering: text.nullish(),
	accounting_lettering_date: text.nullish(),
	lockdate: text.nullish(),
	currency_amount: count.nullish(),
	currency_code: text.nullish(),
	document_link: text.nullish(),
	line_number: count.nullish(),
	filename: text.nullish(),
});
export interface JournalBaseResourceReply
	extends z.infer<typeof journalBaseResourceReplySchema> {}
const journalBaseResourceReply: z.ZodType<JournalBaseResourceReply> =
	journalBaseResourceReplySchema;
const cashJournalCollectionReply = z.looseObject({
	links: z
		.looseObject({
			first: text.nullish(),
			last: text.nullish(),
			prev: text.nullish(),
			next: text.nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			current_page: count.nullish(),
			from: count.nullish(),
			last_page: count.nullish(),
			path: text.nullish(),
			per_page: count.nullish(),
			to: count.nullish(),
			total: count.nullish(),
		})
		.nullish(),
	data: z.array(journalBaseResourceReply).nullish(),
});
const journalFecResourceReplySchema = z.looseObject({
	journal_code: text.nullish(),
	journal_label: text.nullish(),
	journal_entry_number: text.nullish(),
	accountdate: text.nullish(),
	account_number: text.nullish(),
	account_label: text.nullish(),
	account_third_party_number: text.nullish(),
	account_third_party_label: text.nullish(),
	document_number: text.nullish(),
	documentdate: text.nullish(),
	journal_entry_label: text.nullish(),
	debit: count.nullish(),
	credit: count.nullish(),
	accounting_lettering: text.nullish(),
	accounting_lettering_date: text.nullish(),
	lockdate: text.nullish(),
	currency_amount: count.nullish(),
	currency_code: text.nullish(),
	file: text.nullish(),
});
export interface JournalFecResourceReply
	extends z.infer<typeof journalFecResourceReplySchema> {}
const journalFecResourceReply: z.ZodType<JournalFecResourceReply> =
	journalFecResourceReplySchema;
const fecJournalCollectionReply = z.looseObject({
	links: z
		.looseObject({
			first: text.nullish(),
			last: text.nullish(),
			prev: text.nullish(),
			next: text.nullish(),
		})
		.nullish(),
	meta: z
		.looseObject({
			current_page: count.nullish(),
			from: count.nullish(),
			last_page: count.nullish(),
			path: text.nullish(),
			per_page: count.nullish(),
			to: count.nullish(),
			total: count.nullish(),
		})
		.nullish(),
	data: z.array(journalFecResourceReply).nullish(),
});
const linkItemResourceReply = z.looseObject({
	id: text.nullish(),
	link: text.nullish(),
});
const linkResourceReply = z.looseObject({
	credits: z.array(linkItemResourceReply).nullish(),
	payments: z.array(linkItemResourceReply).nullish(),
	advances: z.array(linkItemResourceReply).nullish(),
	invoices: z.array(linkItemResourceReply).nullish(),
	deliveries: z.array(linkItemResourceReply).nullish(),
	sale_orders: z.array(linkItemResourceReply).nullish(),
	quotes: z.array(linkItemResourceReply).nullish(),
	cashentries: z.array(linkItemResourceReply).nullish(),
});
const paymentPrimeReply = z.looseObject({
	paymentid: count.nullish(),
	userid: count.nullish(),
	paydate: text.nullish(),
	stampdate: text.nullish(),
	client: linkedClientReply.nullish(),
	label: text.nullish(),
	paytype: paymentPayTypeReply.nullish(),
	default_currency: defaultCurrencyReply.nullish(),
	document_currency: documentCurrencyReply.nullish(),
	amount: count.nullish(),
	currency_amount: count.nullish(),
	comment: text.nullish(),
});
const bankReply = z.looseObject({
	bankid: count.nullish(),
	label: text.nullish(),
	'bank-name': text.nullish(),
	'account-code': text.nullish(),
	'journal-code': text.nullish(),
	balance: count.nullish(),
	'balance-date': text.nullish(),
	iban: text.nullish(),
	rib: text.nullish(),
	bic: text.nullish(),
	domiciliation: text.nullish(),
	enabled: flag.nullish(),
});
const bankItemBankReply = z.looseObject({
	bankid: count.nullish(),
	bank_name: text.nullish(),
});
const bankItemReply = z.looseObject({
	bank_itemid: count.nullish(),
	label: text.nullish(),
	date: text.nullish(),
	amount: count.nullish(),
	comment: text.nullish(),
	bank: bankItemBankReply.nullish(),
	matched: flag.nullish(),
	matchdate: text.nullish(),
	matched_elements: z
		.array(z.looseObject({ type: text.nullish(), id: text.nullish() }))
		.nullish(),
	locked: flag.nullish(),
	lockdate: text.nullish(),
});
const fileReply = z.looseObject({
	file_name: text.nullish(),
	file_size: count.nullish(),
	file_content: text.nullish(),
});
const attachmentReply = z.looseObject({
	attachmentid: count.nullish(),
	doc_type: text.nullish(),
	docid: count.nullish(),
	file_name: text.nullish(),
	file_size: count.nullish(),
});
const singleAttachmentReply = z.looseObject({
	attachmentid: count.nullish(),
	doc_type: text.nullish(),
	docid: count.nullish(),
	file_name: text.nullish(),
	file_size: count.nullish(),
	file_content: text.nullish(),
});
const articleReplySchema = z.looseObject({
	articleid: count.nullish(),
	userid: text.nullish(),
	reference: text.nullish(),
	reference_clean: text.nullish(),
	nature: text.nullish(),
	sale_classification: z
		.looseObject({
			id: text.nullish(),
			code: text.nullish(),
			label: text.nullish(),
		})
		.nullish(),
	designation: text.nullish(),
	designation_clean: text.nullish(),
	quantity: count.nullish(),
	weight: count.nullish(),
	unit: text.nullish(),
	unit_price_vat_exclude: count.nullish(),
	unit_price_vat_include: count.nullish(),
	vat: count.nullish(),
	ttc: flag.nullish(),
	purchase_classification: z
		.looseObject({
			id: text.nullish(),
			code: text.nullish(),
			label: text.nullish(),
		})
		.nullish(),
	margin: z
		.looseObject({
			purchase_unit_price_vat_exclude: count.nullish(),
			coefficient: count.nullish(),
			margin_percent: count.nullish(),
			markup_percent: count.nullish(),
			amount: count.nullish(),
		})
		.nullish(),
	supplier: linkedSupplierReply.nullish(),
	supplier_reference: text.nullish(),
	supplier_reference_clean: text.nullish(),
	stock_management: flag.nullish(),
	stocked_quantity: count.nullish(),
	enabled: flag.nullish(),
	picture_link: text.nullish(),
	custom_fields: z
		.record(
			z.string(),
			z
				.looseObject({ label: text.nullish(), value: open.nullish() })
				.nullable(),
		)
		.nullish(),
});
export interface ArticleReply extends z.infer<typeof articleReplySchema> {}
const articleReply: z.ZodType<ArticleReply> = articleReplySchema;
const articleBatchResultReply = z.looseObject({
	index: count.nullish(),
	status: count.nullish(),
	data: articleReply.nullish(),
	error: text.nullish(),
	message: z.record(z.string(), z.array(text)).nullish(),
});
const userReply = z.looseObject({
	userid: count.nullish(),
	firstname: text.nullish(),
	lastname: text.nullish(),
	profile: text.nullish(),
	email: text.nullish(),
	createdate: text.nullish(),
	lastconnect: text.nullish(),
	role: text.nullish(),
	phone: text.nullish(),
	mobile: text.nullish(),
	fax: text.nullish(),
	enabled: flag.nullish(),
});
const prospectReplySchema = z.looseObject({
	prospectid: count.nullish(),
	userid: count.nullish(),
	type: text.nullish(),
	name: text.nullish(),
	business_number: text.nullish(),
	business_identification_number: text.nullish(),
	activity_number: text.nullish(),
	vat_number: text.nullish(),
	address: addressReply.nullish(),
	phone: text.nullish(),
	mobile: text.nullish(),
	fax: text.nullish(),
	website: text.nullish(),
	comment: text.nullish(),
	enabled: flag.nullish(),
	custom_fields: z
		.record(
			z.string(),
			z
				.looseObject({ label: text.nullish(), value: open.nullish() })
				.nullable(),
		)
		.nullish(),
});
export interface ProspectReply extends z.infer<typeof prospectReplySchema> {}
const prospectReply: z.ZodType<ProspectReply> = prospectReplySchema;
const saleOrderReplySchema = z.looseObject({
	orderid: count.nullish(),
	document_number: text.nullish(),
	userid: count.nullish(),
	client: linkedClientWithContactReply.nullish(),
	default_currency: defaultCurrencyReply.nullish(),
	document_currency: documentCurrencyReply.nullish(),
	total: z
		.looseObject({
			rebate: z
				.looseObject({
					amount_vat_exclude: count.nullish(),
					percent: count.nullish(),
				})
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
			margin: saleDocumentMarginReply.nullish(),
			bonus: count.nullish(),
			net_to_pay: count.nullish(),
		})
		.nullish(),
	currency_total: z
		.looseObject({
			rebate: z
				.looseObject({
					amount_vat_exclude: count.nullish(),
					percent: count.nullish(),
				})
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
			margin: saleDocumentMarginReply.nullish(),
			bonus: count.nullish(),
			net_to_pay: count.nullish(),
		})
		.nullish(),
	status_code: count.nullish(),
	status: text.nullish(),
	status_dates: z
		.looseObject({
			create: text.nullish(),
			sent: text.nullish(),
			accept: text.nullish(),
			wait: text.nullish(),
			reject: text.nullish(),
			pack: text.nullish(),
			invoice: text.nullish(),
			close: text.nullish(),
		})
		.nullish(),
	object: text.nullish(),
	documentdate: text.nullish(),
	duedate: text.nullish(),
	execdate: text.nullish(),
	delivery_date: text.nullish(),
	retract: flag.nullish(),
	term: saleDocumentTermReply.nullish(),
	comment: text.nullish(),
	comment_clean: text.nullish(),
	additional_information: text.nullish(),
	additional_information_clean: text.nullish(),
	external_document_number: text.nullish(),
	enabled: flag.nullish(),
	analytic: analyticReply.nullish(),
	file: text.nullish(),
	links: text.nullish(),
	webdoc: text.nullish(),
	retention: retentionReply.nullish(),
	bonuses: z
		.array(
			z.looseObject({
				bonusid: count.nullish(),
				label: text.nullish(),
				amount: count.nullish(),
				currency_amount: count.nullish(),
			}),
		)
		.nullish(),
	template: z
		.looseObject({ templateid: count.nullish(), label: text.nullish() })
		.nullish(),
	items: z
		.union([
			sellDocItemTypeItemReply,
			sellDocItemTypeTextReply,
			sellDocItemTypeSubTotalReply,
		])
		.nullish(),
});
export interface SaleOrderReply extends z.infer<typeof saleOrderReplySchema> {}
const saleOrderReply: z.ZodType<SaleOrderReply> = saleOrderReplySchema;
const quoteReplySchema = z.looseObject({
	quoteid: count.nullish(),
	document_number: text.nullish(),
	userid: count.nullish(),
	client: linkedClientWithContactReply.nullish(),
	prospect: linkedProspectReply.nullish(),
	organization: text.nullish(),
	advance_deduction_mode: text.nullish(),
	default_currency: defaultCurrencyReply.nullish(),
	document_currency: documentCurrencyReply.nullish(),
	total: z
		.looseObject({
			rebate: z
				.looseObject({
					amount_vat_exclude: count.nullish(),
					percent: count.nullish(),
				})
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
			margin: saleDocumentMarginReply.nullish(),
			bonus: count.nullish(),
			net_to_pay: count.nullish(),
		})
		.nullish(),
	currency_total: z
		.looseObject({
			rebate: z
				.looseObject({
					amount_vat_exclude: count.nullish(),
					percent: count.nullish(),
				})
				.nullish(),
			vat_exclude: count.nullish(),
			vat: count.nullish(),
			vat_include: count.nullish(),
			margin: saleDocumentMarginReply.nullish(),
			bonus: count.nullish(),
			net_to_pay: count.nullish(),
		})
		.nullish(),
	status_code: count.nullish(),
	status: text.nullish(),
	status_dates: z
		.looseObject({
			create: text.nullish(),
			sent: text.nullish(),
			accept: text.nullish(),
			wait: text.nullish(),
			reject: text.nullish(),
			order: text.nullish(),
			pack: text.nullish(),
			invoice: text.nullish(),
			close: text.nullish(),
		})
		.nullish(),
	object: text.nullish(),
	documentdate: text.nullish(),
	duedate: text.nullish(),
	execdate: text.nullish(),
	delivery_date: text.nullish(),
	validity: count.nullish(),
	term: saleDocumentTermReply.nullish(),
	comment: text.nullish(),
	comment_clean: text.nullish(),
	additional_information: text.nullish(),
	additional_information_clean: text.nullish(),
	external_document_number: text.nullish(),
	enabled: flag.nullish(),
	analytic: analyticReply.nullish(),
	file: text.nullish(),
	links: text.nullish(),
	webdoc: text.nullish(),
	retention: retentionReply.nullish(),
	bonuses: z
		.array(
			z.looseObject({
				bonusid: count.nullish(),
				label: text.nullish(),
				amount: count.nullish(),
				currency_amount: count.nullish(),
			}),
		)
		.nullish(),
	template: z
		.looseObject({ templateid: count.nullish(), label: text.nullish() })
		.nullish(),
	items: z
		.array(
			z.union([
				sellDocItemTypeItemReply,
				sellDocItemTypeTextReply,
				sellDocItemTypeSubTotalReply,
			]),
		)
		.nullish(),
});
export interface QuoteReply extends z.infer<typeof quoteReplySchema> {}
const quoteReply: z.ZodType<QuoteReply> = quoteReplySchema;
const unitCodeReply = z.looseObject({
	unitcodeid: count.nullish(),
	unitcode: text.nullish(),
	label: text.nullish(),
	symbol: text.nullish(),
});
const vatReply = z.looseObject({
	vatid: count.nullish(),
	rate: count.nullish(),
	account: accountReply.nullish(),
});
const vatAvailabilityReply = z.looseObject({
	vatid: count.nullish(),
	rate: count.nullish(),
	linked: flag.nullish(),
});
const eventReply = z.looseObject({
	eventid: count.nullish(),
	userid: count.nullish(),
	action: text.nullish(),
	linked_element: z
		.looseObject({
			type: text.nullish(),
			id: text.nullish(),
			info: text.nullish(),
			link: text.nullish(),
		})
		.nullish(),
	stampdate: text.nullish(),
});
const templateDocReplySchema = z.looseObject({
	templateid: count.nullish(),
	type: text.nullish(),
	label: text.nullish(),
	logo: text.nullish(),
	colors: z
		.looseObject({
			separator: text.nullish(),
			main: text.nullish(),
			secondary: text.nullish(),
			client: text.nullish(),
		})
		.nullish(),
	secondary_logos: z
		.looseObject({ position: text.nullish(), files: z.array(text).nullish() })
		.nullish(),
	default: flag.nullish(),
	enabled: flag.nullish(),
	stampdate: text.nullish(),
});
export interface TemplateDocReply
	extends z.infer<typeof templateDocReplySchema> {}
const templateDocReply: z.ZodType<TemplateDocReply> = templateDocReplySchema;
const supplierBankInformationReply = z.looseObject({
	bank_account_detail: text.nullish(),
	iban: text.nullish(),
	bank_identification_code: text.nullish(),
});
const supplierReplySchema = z.looseObject({
	supplierid: count.nullish(),
	userid: count.nullish(),
	code: text.nullish(),
	name: text.nullish(),
	legalform: text.nullish(),
	business_number: text.nullish(),
	activity_number: text.nullish(),
	vat_number: text.nullish(),
	bank_information: supplierBankInformationReply.nullish(),
	address: addressReply.nullish(),
	phone: text.nullish(),
	mobile: text.nullish(),
	fax: text.nullish(),
	website: text.nullish(),
	comment: text.nullish(),
	enabled: flag.nullish(),
	custom_fields: z
		.record(
			z.string(),
			z
				.looseObject({ label: text.nullish(), value: open.nullish() })
				.nullable(),
		)
		.nullish(),
	default_values: z
		.looseObject({
			payterm: paytermReply.nullish(),
			paytype: paytypeReply.nullish(),
			analytic: analyticReply.nullish(),
		})
		.nullish(),
});
export interface SupplierReply extends z.infer<typeof supplierReplySchema> {}
const supplierReply: z.ZodType<SupplierReply> = supplierReplySchema;
const contactSupplierReplySchema = z.looseObject({
	contactid: count.nullish(),
	userid: count.nullish(),
	supplier: linkedSupplierReply.nullish(),
	civility: text.nullish(),
	lastname: text.nullish(),
	firstname: text.nullish(),
	email: text.nullish(),
	profil: text.nullish(),
	label_tel_primary: text.nullish(),
	tel_primary: text.nullish(),
	label_tel_secondary: text.nullish(),
	tel_secondary: text.nullish(),
	label_tel_tertiary: text.nullish(),
	tel_tertiary: text.nullish(),
	enabled: flag.nullish(),
	consent: text.nullish(),
});
export interface ContactSupplierReply
	extends z.infer<typeof contactSupplierReplySchema> {}
const contactSupplierReply: z.ZodType<ContactSupplierReply> =
	contactSupplierReplySchema;
const cashPaytypeReply = z.looseObject({
	paytypeid: count.nullish(),
	label: text.nullish(),
	automatic: flag.nullish(),
	initial_balance: count.nullish(),
	with_fees: flag.nullish(),
	accounting_code: text.nullish(),
	balance: count.nullish(),
	enabled: flag.nullish(),
	cash_paytype: flag.nullish(),
});
const cashReply = z.looseObject({
	cashid: count.nullish(),
	userid: count.nullish(),
	label: text.nullish(),
	stampdate: text.nullish(),
	startdate: text.nullish(),
	accounting_code: text.nullish(),
	journal_code: text.nullish(),
	paytypes: z.array(cashPaytypeReply).nullish(),
});
const cashEntryReplySchema = z.looseObject({
	entryid: count.nullish(),
	cashid: count.nullish(),
	userid: open.nullish(),
	stampdate: text.nullish(),
	date: text.nullish(),
	sales: z
		.looseObject({
			turnover: z
				.looseObject({
					total: count.nullish(),
					classifications: z
						.array(
							z.looseObject({
								sale_classificationid: count.nullish(),
								code: text.nullish(),
								label: text.nullish(),
								total: z
									.looseObject({
										vat_exclude: count.nullish(),
										vat: count.nullish(),
										vat_include: count.nullish(),
									})
									.nullish(),
								vat: count.nullish(),
							}),
						)
						.nullish(),
					payments: z.array(paymentReply).nullish(),
				})
				.nullish(),
			paytypes: z
				.looseObject({
					total: count.nullish(),
					entries: z
						.array(
							z.looseObject({
								paytype: z
									.looseObject({ id: text.nullish(), label: text.nullish() })
									.nullish(),
								amount: count.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	purchases: z
		.looseObject({ total: count.nullish(), buys: z.array(buyReply).nullish() })
		.nullish(),
	paytypes_deposits: z
		.looseObject({
			total: count.nullish(),
			entries: z
				.array(
					z.looseObject({
						paytype: z
							.looseObject({ id: text.nullish(), label: text.nullish() })
							.nullish(),
						amount: count.nullish(),
						with_fees: flag.nullish(),
						cost: z
							.looseObject({ amount: count.nullish(), vat: count.nullish() })
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	others: z
		.looseObject({
			cash_contribution: z
				.looseObject({ amount: count.nullish(), comment: text.nullish() })
				.nullish(),
			cash_difference: count.nullish(),
			cash_disbursement: z.looseObject({ amount: count.nullish() }).nullish(),
		})
		.nullish(),
	file: text.nullish(),
});
export interface CashEntryReply extends z.infer<typeof cashEntryReplySchema> {}
const cashEntryReply: z.ZodType<CashEntryReply> = cashEntryReplySchema;
const electronicAddressReply = z.looseObject({
	addressing_identifier: text.nullish(),
	siren: text.nullish(),
	siret: text.nullish(),
	status: text.nullish(),
	business_name: text.nullish(),
	facility_name: text.nullish(),
	routing_identifier: text.nullish(),
	routing_code_name: text.nullish(),
	needs_legal_commitment: flag.nullish(),
});
const paAddressingReply = z.looseObject({
	addressing_identifier: text.nullish(),
	routing_identifier: text.nullish(),
	legal_commitment_code: text.nullish(),
});

export const evolizEndpointInputSchemas = {
	'clients.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		userid: z.number().int().optional().describe('Client’s creator ID'),
		vat_number: z
			.enum(['nc', 'filled', 'empty'])
			.optional()
			.describe('Vat number'),
		country_iso2: z.string().optional().describe('Iso2 country code'),
		enabled: z
			.boolean()
			.optional()
			.describe('Filter active / inactive clients'),
		search: z.string().optional().describe('Search param'),
		code: z
			.string()
			.optional()
			.describe('Filter clients with client code identifier'),
		type: z
			.enum(['part', 'pro', 'gov'])
			.optional()
			.describe('Filter clients by their type'),
		sort_by: z
			.enum(['clientid'])
			.optional()
			.describe(
				'Sort the response by the given field, if not given the collection is sorted by name ascendantly.',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'clients.create': z.strictObject({
		code: z
			.string()
			.optional()
			.describe(
				'Client code, if not filled it will be automatically generated',
			),
		name: z.string().describe('Client name'),
		civility: z.string().optional().describe('Client civility'),
		type: z
			.enum(['Particulier', 'Professionnel', 'Administration publique'])
			.describe('Client type'),
		legalform: z.string().optional().describe('Client legal form'),
		activity_number: z.string().optional().describe('Client activity number'),
		immat_number: z
			.string()
			.optional()
			.describe('Client immatriculation number'),
		address: z
			.strictObject({
				addr: z.string().optional().describe('Address line 1'),
				addr2: z.string().optional().describe('Address line 2'),
				addr3: z.string().optional().describe('Address line 3'),
				postcode: z.string().describe('Postcode'),
				town: z.string().describe('Town'),
				iso2: z.string().min(2).max(2).describe('Country (ISO2 format)'),
			})
			.describe('Client address information'),
		phone: z.string().optional().describe('Client phone number'),
		mobile: z.string().optional().describe('Client mobile number'),
		fax: z.string().optional().describe('Client fax number'),
		website: z.string().optional().describe('Client website URL'),
		safe_amount: z
			.number()
			.optional()
			.describe('Amount of outstanding guarantee'),
		term: z
			.strictObject({
				recovery_indemnity: z
					.boolean()
					.optional()
					.describe('Use legal collection cost'),
				validity: z
					.number()
					.int()
					.optional()
					.describe("Client's quote period of validity (in days)"),
				penalty: z
					.number()
					.optional()
					.describe('Penalty rate, prohibited if nopenalty is true'),
				nopenalty: z
					.boolean()
					.optional()
					.describe('Use legal mention about penalty rate'),
				discount_term: z
					.number()
					.optional()
					.describe('Discount rate, prohibited if no_discount_term is true'),
				no_discount_term: z
					.boolean()
					.optional()
					.describe(
						'Define the display of the "no discount applicable" legal mention (prohibited if a discount_term is given)',
					),
				paytermid: z
					.number()
					.int()
					.optional()
					.describe('Payment term identifier'),
				paytypeid: z
					.number()
					.int()
					.optional()
					.describe('Payment type identifier'),
				vat_rate: z.number().optional().describe("Client's default vat rate"),
				vat_exoneration: z
					.union([z.number().int(), z.string()])
					.optional()
					.describe(
						"Client's default vat exoneration reason, only accepted when vat exoneration option is enabled, must be one of the vat exoneration reasons codes",
					),
				vat_exoneration_other_reason: z
					.string()
					.max(250)
					.nullable()
					.optional()
					.describe(
						"Client's default custom vat exoneration reason, only accepted when the selected vat_exoneration is other",
					),
				analyticid: z
					.number()
					.int()
					.optional()
					.describe(
						'Analytic axis id, this field is accepted only when analytic option is enabled',
					),
				rebate_percent: z
					.number()
					.optional()
					.describe(
						"Client's default rebate in percent, must be between 0 and 100",
					),
			})
			.optional()
			.describe(
				'Specific document conditions for the current client. A key that is not listed below is ignored',
			),
		ttc: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Billing option (true is incl. taxes, false is excl. taxes and null is Company billing option)',
			),
		comment: z.string().optional().describe('Comments on this client'),
		business_number: z
			.string()
			.min(14)
			.max(14)
			.optional()
			.describe(
				'Client business Number (SIRET). Required (14 digits) for professional (Professionnel) and public administration (Administration publique) clients domiciled in a French territory (FR, GP, MQ, RE). Optional for individuals (Particulier) and for foreign clients. For public administrations the SIRET is required in every case.',
			),
		business_identification_number: z
			.string()
			.min(9)
			.max(9)
			.optional()
			.describe(
				'Client business identification Number (SIREN). Required (9 digits) for professional (Professionnel) and public administration (Administration publique) clients domiciled in a French territory (FR, GP, MQ, RE). Optional for individuals (Particulier) and for foreign clients.',
			),
		vat_number: z
			.string()
			.optional()
			.describe(
				"Client intra-community VAT number Set the 'N/C' if Not Concerned, Not Known or Not Communicated, if current user is located in FR-DOM-TOM this field can be required.",
			),
		custom_fields: map
			.optional()
			.describe(
				"Your own custom fields: each name is the hash of the field's id, as it stands in the custom field settings of Evoliz and in the custom_fields of a get. Fields marked as required there are required here. Dates as 2027-06-01, yes or no as true or false.",
			),
	}),
	'clients.createMany': z.strictObject({
		items: z
			.array(
				z.strictObject({
					code: z
						.string()
						.optional()
						.describe(
							'Client code, if not filled it will be automatically generated',
						),
					name: z.string().describe('Client name'),
					civility: z.string().optional().describe('Client civility'),
					type: z
						.enum(['Particulier', 'Professionnel', 'Administration publique'])
						.describe('Client type'),
					legalform: z.string().optional().describe('Client legal form'),
					activity_number: z
						.string()
						.optional()
						.describe('Client activity number'),
					immat_number: z
						.string()
						.optional()
						.describe('Client immatriculation number'),
					address: z
						.strictObject({
							addr: z.string().optional().describe('Address line 1'),
							addr2: z.string().optional().describe('Address line 2'),
							addr3: z.string().optional().describe('Address line 3'),
							postcode: z.string().describe('Postcode'),
							town: z.string().describe('Town'),
							iso2: z.string().min(2).max(2).describe('Country (ISO2 format)'),
						})
						.describe('Client address information'),
					phone: z.string().optional().describe('Client phone number'),
					mobile: z.string().optional().describe('Client mobile number'),
					fax: z.string().optional().describe('Client fax number'),
					website: z.string().optional().describe('Client website URL'),
					safe_amount: z
						.number()
						.optional()
						.describe('Amount of outstanding guarantee'),
					term: z
						.strictObject({
							recovery_indemnity: z
								.boolean()
								.optional()
								.describe('Use legal collection cost'),
							validity: z
								.number()
								.int()
								.optional()
								.describe("Client's quote period of validity (in days)"),
							penalty: z
								.number()
								.optional()
								.describe('Penalty rate, prohibited if nopenalty is true'),
							nopenalty: z
								.boolean()
								.optional()
								.describe('Use legal mention about penalty rate'),
							discount_term: z
								.number()
								.optional()
								.describe(
									'Discount rate, prohibited if no_discount_term is true',
								),
							no_discount_term: z
								.boolean()
								.optional()
								.describe(
									'Define the display of the "no discount applicable" legal mention (prohibited if a discount_term is given)',
								),
							paytermid: z
								.number()
								.int()
								.optional()
								.describe('Payment term identifier'),
							paytypeid: z
								.number()
								.int()
								.optional()
								.describe('Payment type identifier'),
							vat_rate: z
								.number()
								.optional()
								.describe("Client's default vat rate"),
							vat_exoneration: z
								.union([z.number().int(), z.string()])
								.optional()
								.describe(
									"Client's default vat exoneration reason, only accepted when vat exoneration option is enabled, must be one of the vat exoneration reasons codes",
								),
							vat_exoneration_other_reason: z
								.string()
								.max(250)
								.nullable()
								.optional()
								.describe(
									"Client's default custom vat exoneration reason, only accepted when the selected vat_exoneration is other",
								),
							analyticid: z
								.number()
								.int()
								.optional()
								.describe(
									'Analytic axis id, this field is accepted only when analytic option is enabled',
								),
							rebate_percent: z
								.number()
								.optional()
								.describe(
									"Client's default rebate in percent, must be between 0 and 100",
								),
						})
						.optional()
						.describe(
							'Specific document conditions for the current client. A key that is not listed below is ignored',
						),
					ttc: z
						.boolean()
						.nullable()
						.optional()
						.describe(
							'Billing option (true is incl. taxes, false is excl. taxes and null is Company billing option)',
						),
					comment: z.string().optional().describe('Comments on this client'),
					business_number: z
						.string()
						.min(14)
						.max(14)
						.optional()
						.describe(
							'Client business Number (SIRET). Required (14 digits) for professional (Professionnel) and public administration (Administration publique) clients domiciled in a French territory (FR, GP, MQ, RE). Optional for individuals (Particulier) and for foreign clients. For public administrations the SIRET is required in every case.',
						),
					business_identification_number: z
						.string()
						.min(9)
						.max(9)
						.optional()
						.describe(
							'Client business identification Number (SIREN). Required (9 digits) for professional (Professionnel) and public administration (Administration publique) clients domiciled in a French territory (FR, GP, MQ, RE). Optional for individuals (Particulier) and for foreign clients.',
						),
					vat_number: z
						.string()
						.optional()
						.describe(
							"Client intra-community VAT number Set the 'N/C' if Not Concerned, Not Known or Not Communicated, if current user is located in FR-DOM-TOM this field can be required.",
						),
					custom_fields: map
						.optional()
						.describe(
							"Your own custom fields: each name is the hash of the field's id, as it stands in the custom field settings of Evoliz and in the custom_fields of a get. Fields marked as required there are required here. Dates as 2027-06-01, yes or no as true or false.",
						),
				}),
			)
			.min(1)
			.max(100)
			.describe(
				'Clients to create, 1 to 100 items, each one validated like the body of POST /clients',
			),
	}),
	'clients.get': z.strictObject({ clientid: segment.describe('Client Id') }),
	'clients.update': z
		.strictObject({
			clientid: segment.describe('Client Id'),
			code: z.string().optional().describe('Client code'),
			name: z.string().optional().describe('Client name'),
			civility: z.string().nullable().optional().describe('Client civility'),
			type: z
				.enum(['Particulier', 'Professionnel', 'Administration publique'])
				.optional()
				.describe('Client type'),
			legalform: z.string().nullable().optional().describe('Client legal form'),
			activity_number: z
				.string()
				.nullable()
				.optional()
				.describe('Client activity number'),
			immat_number: z
				.string()
				.nullable()
				.optional()
				.describe('Client immatriculation number'),
			address: z
				.strictObject({
					addr: z.string().nullable().optional().describe('Address line 1'),
					addr2: z.string().nullable().optional().describe('Address line 2'),
					addr3: z.string().nullable().optional().describe('Address line 3'),
					postcode: z.string().optional().describe('Postcode'),
					town: z.string().optional().describe('Town'),
					iso2: z
						.string()
						.min(2)
						.max(2)
						.optional()
						.describe('Country (ISO2 format)'),
				})
				.optional()
				.describe('Client address information'),
			phone: z.string().nullable().optional().describe('Client phone number'),
			mobile: z.string().nullable().optional().describe('Client mobile number'),
			fax: z.string().nullable().optional().describe('Client fax number'),
			website: z.string().nullable().optional().describe('Client website URL'),
			safe_amount: z
				.number()
				.nullable()
				.optional()
				.describe('Amount of outstanding guarantee'),
			term: z
				.strictObject({
					recovery_indemnity: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe('Enable or disable the recovery_indemnity field'),
							value: z
								.boolean()
								.optional()
								.describe(
									'Use legal collection cost, only accepted if term.recovery_indemnity.enabled is true',
								),
						})
						.optional()
						.describe('Legal collection cost'),
					validity: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe('Enable or disable the validity field'),
							value: z
								.number()
								.int()
								.optional()
								.describe("Client's quote period of validity (in days)"),
						})
						.optional()
						.describe("Client's quote period of validity (in days)"),
					penalty: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe('Enable or disable the penalty field'),
							value: z
								.number()
								.optional()
								.describe(
									"Penalty rate, prohibited if term.nopenalty.value or client's nopenalty is true",
								),
						})
						.optional()
						.describe('Penalty rate'),
					nopenalty: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe('Enable or disable the nopenalty field'),
							value: z
								.boolean()
								.optional()
								.describe('Use legal mention about penalty rate'),
						})
						.optional()
						.describe('Legal mention about penalty rate'),
					discount_term: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe('Enable or disable the discount_term field'),
							value: z
								.number()
								.optional()
								.describe(
									"Discount rate, prohibited if term.no_discount_term.value or client's no_discount_term is true",
								),
						})
						.optional()
						.describe('Discount rate'),
					no_discount_term: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe('Enable or disable the no_discount_term field'),
							value: z
								.boolean()
								.optional()
								.describe(
									'Define the display of the "no discount applicable" legal mention (prohibited if a discount_term is given)',
								),
						})
						.optional()
						.describe(
							'Define the display of the "no discount applicable" legal mention',
						),
					paytermid: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe('Enable or disable the paytermid field'),
							value: z
								.number()
								.int()
								.optional()
								.describe('Payment term identifier'),
						})
						.optional()
						.describe('Payment term identifier'),
					paytypeid: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe('Enable or disable the paytypeid field'),
							value: z
								.number()
								.int()
								.optional()
								.describe('Payment type identifier'),
						})
						.optional()
						.describe('Payment type identifier'),
					vat_rate: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe('Enable or disable the vat_rate field'),
							value: z
								.number()
								.optional()
								.describe("Client's default vat rate"),
						})
						.optional()
						.describe("Client's default vat rate"),
					vat_exoneration: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe('Enable or disable the vat_exoneration field'),
							value: z
								.union([z.number().int(), z.string()])
								.optional()
								.describe(
									"Client's default vat exoneration reason, only accepted when vat exoneration option is enabled, must be one of the vat exoneration reasons codes",
								),
						})
						.optional()
						.describe("Client's default vat exoneration reason"),
					vat_exoneration_other_reason: z
						.string()
						.max(250)
						.nullable()
						.optional()
						.describe("Client's default custom vat exoneration reason"),
					analyticid: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe('Enable or disable the analyticid field'),
							value: z
								.number()
								.int()
								.optional()
								.describe(
									'Analytic axis id, this field is accepted only when analytic option is enabled',
								),
						})
						.optional()
						.describe('Analytic axis id'),
					rebate_percent: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe('Enable or disable the rebate_percent field'),
							value: z
								.number()
								.optional()
								.describe(
									"Client's default rebate in percent, must be between 0 and 100",
								),
						})
						.optional()
						.describe("Client's default rebate in percent"),
				})
				.optional()
				.describe(
					'Specific document conditions for the current client. A key that is not listed below is ignored',
				),
			ttc: z
				.strictObject({
					enabled: z
						.boolean()
						.optional()
						.describe('Enable or disable the ttc field'),
					value: z
						.boolean()
						.nullable()
						.optional()
						.describe(
							'Billing option (true is incl. taxes, false is excl. taxes and null is Company billing option)',
						),
				})
				.optional()
				.describe('Billing option'),
			comment: z
				.string()
				.nullable()
				.optional()
				.describe('Comments on this client'),
			business_number: z
				.string()
				.min(14)
				.max(14)
				.nullable()
				.optional()
				.describe(
					'Client business Number (SIRET). For professional (Professionnel) and public administration (Administration publique) clients domiciled in a French territory (FR, GP, MQ, RE) this field is mandatory and cannot be emptied; the update is rejected if the SIRET is missing or cleared. Optional for individuals (Particulier) and for foreign clients.',
				),
			business_identification_number: z
				.string()
				.min(9)
				.max(9)
				.nullable()
				.optional()
				.describe(
					'Business identification number (SIREN). For professional (Professionnel) and public administration (Administration publique) clients domiciled in a French territory (FR, GP, MQ, RE) this field is mandatory and cannot be emptied; the update is rejected if the SIREN is missing or cleared. Optional for individuals (Particulier) and for foreign clients.',
				),
			vat_number: z
				.string()
				.nullable()
				.optional()
				.describe(
					"Client intra-community VAT number Set the 'N/C' if Not Concerned, Not Known or Not Communicated, if current user is located in FR-DOM-TOM this field can be required.",
				),
			enabled: z
				.boolean()
				.optional()
				.describe('Determines if the client is active'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'clients.setBilling': z
		.strictObject({
			clientid: segment.describe('Client Id'),
			bank_information: z
				.strictObject({
					bank_name: z.string().nullable().optional().describe('Bank name'),
					bank_account_detail: z
						.string()
						.nullable()
						.optional()
						.describe('Bank account details'),
					iban: z
						.string()
						.nullable()
						.optional()
						.describe('International Bank Account Number'),
					bank_identification_code: z
						.string()
						.nullable()
						.optional()
						.describe('Bank Identifier Code (BIC, SWIFT)'),
				})
				.optional()
				.describe('Client bank information'),
			default_addressing_identifier: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					"Default electronic address Evoliz proposes on the client's invoices and credit notes: an addressing_identifier of the client's SIREN, as returned by the electronic-addresses endpoint of a document. Only accepted for a professional (Professionnel) client domiciled in a French territory (FR, GP, MQ, RE) when the company has enabled electronic invoicing, and checked against the directory: an unknown or inactive line is rejected (422).",
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'companies.list': z.strictObject({
		mode_label: z
			.enum(['business', 'banking'])
			.optional()
			.describe('Fonctional mode'),
		home_siteid: z.number().int().optional().describe('Affiliated site Id'),
		search: z.string().optional().describe('Search param'),
		live: z
			.boolean()
			.optional()
			.describe('Determines if the company is in production mode'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'companies.get': z.strictObject({
		companyid: segment.describe('Company ID'),
	}),
	'settings.listSaleConditions': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		enabled: z
			.boolean()
			.optional()
			.describe(
				'Filter active / inactive sale general conditions. - Not provided: shows all records including deleted - false: shows all records including deleted - true: shows only active (non-deleted) records',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'settings.addSaleConditions': z.strictObject({
		file: FileInputSchema.describe(
			'The PDF file (application/pdf, maximum size is 10MB and minimum size is 56B.',
		),
		label: z.string().describe('Your sale general conditions label'),
	}),
	'settings.updateSaleConditions': z
		.strictObject({
			cgvid: segment.describe('Sale general conditions ID'),
			favorite: z.boolean().optional().describe('Mark as favorite or not'),
			active: z
				.boolean()
				.optional()
				.describe('Activate (true) or deactivate (false)'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'settings.deleteSaleConditions': z.strictObject({
		cgvid: segment.describe('sale general conditions ID'),
	}),
	'settings.getFeatures': z.strictObject({}),
	'settings.getPdf': z.strictObject({}),
	'settings.setPdfLogo': z.strictObject({
		logo: FileInputSchema.describe(
			'Logo image file (jpg, jpeg, png). Max 10MB, 2000x2000px',
		),
		resize: z
			.boolean()
			.optional()
			.describe(
				'Resize logo to recommended dimensions. Left out, Evoliz uses true.',
			),
	}),
	'clientContacts.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		clientid: z.number().int().optional().describe('Linked client ID'),
		enabled: z
			.boolean()
			.optional()
			.describe('Filter active / inactive contacts client'),
		consent: z
			.enum(['without', 'unauthorized', 'authorized'])
			.optional()
			.describe('Filter contacts by their consent information'),
		search: z.string().optional().describe('Search param'),
		email: email.optional().describe('Filter contacts with email address'),
		sort_by: z
			.enum(['contactid'])
			.optional()
			.describe(
				'Sort the response by the given field. If not given, the collection is sorted by lastname ascendantly.',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'clientContacts.create': z.strictObject({
		clientid: z
			.number()
			.int()
			.describe("The client's id to attach the contact to"),
		civility: z.string().optional().describe('Contact client civility'),
		lastname: z.string().describe('Contact last name'),
		firstname: z.string().optional().describe('Contact first name'),
		profil: z.string().optional().describe('Contact profil'),
		email: z
			.string()
			.nullable()
			.optional()
			.describe('Contact email, required when favorite is true'),
		label_tel_primary: z
			.string()
			.optional()
			.describe(
				'What the number is for: Assistant(e), Tel Bureau, Tel Bureau 2, Télécopie (bureau), Télécopie (domicile), Portable, Domicile, Domicile 2, Principal, Secondaire, Autre 1, Autre 2. The number of one of these works too, such as 6 for Portable.',
			),
		tel_primary: z
			.string()
			.optional()
			.describe(
				'Primary phone number, required when label_tel_primary is present',
			),
		label_tel_secondary: z
			.string()
			.optional()
			.describe(
				'What the number is for: Assistant(e), Tel Bureau, Tel Bureau 2, Télécopie (bureau), Télécopie (domicile), Portable, Domicile, Domicile 2, Principal, Secondaire, Autre 1, Autre 2. The number of one of these works too, such as 6 for Portable.',
			),
		tel_secondary: z
			.string()
			.optional()
			.describe(
				'Secondary phone number, required when label_tel_secondary is present',
			),
		label_tel_tertiary: z
			.string()
			.optional()
			.describe(
				'What the number is for: Assistant(e), Tel Bureau, Tel Bureau 2, Télécopie (bureau), Télécopie (domicile), Portable, Domicile, Domicile 2, Principal, Secondaire, Autre 1, Autre 2. The number of one of these works too, such as 6 for Portable.',
			),
		tel_tertiary: z
			.string()
			.optional()
			.describe(
				'Tertiary phone number, required when label_tel_tertiary is present',
			),
		favorite: z
			.boolean()
			.optional()
			.describe(
				"Contact is client's favorite, a contact cannot be set as favorite without an email address",
			),
	}),
	'clientContacts.get': z.strictObject({
		contactid: segment.describe('Contact Id'),
	}),
	'clientContacts.update': z
		.strictObject({
			contactid: segment.describe('Contact Id'),
			civility: z
				.string()
				.nullable()
				.optional()
				.describe('Contact client civility, null clears it'),
			lastname: z.string().optional().describe('Contact last name'),
			firstname: z
				.string()
				.nullable()
				.optional()
				.describe('Contact first name'),
			profil: z.string().nullable().optional().describe('Contact profil'),
			email: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Contact email, cannot be unset when the contact is favorite',
				),
			label_tel_primary: z
				.string()
				.optional()
				.describe(
					'What the number is for: Assistant(e), Tel Bureau, Tel Bureau 2, Télécopie (bureau), Télécopie (domicile), Portable, Domicile, Domicile 2, Principal, Secondaire, Autre 1, Autre 2. The number of one of these works too, such as 6 for Portable.',
				),
			tel_primary: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Primary phone number, required when label_tel_primary is present and tel_primary is not set on the contact',
				),
			label_tel_secondary: z
				.string()
				.optional()
				.describe(
					'What the number is for: Assistant(e), Tel Bureau, Tel Bureau 2, Télécopie (bureau), Télécopie (domicile), Portable, Domicile, Domicile 2, Principal, Secondaire, Autre 1, Autre 2. The number of one of these works too, such as 6 for Portable.',
				),
			tel_secondary: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Secondary phone number, required when label_tel_secondary is present and tel_secondary is not set on the contact',
				),
			label_tel_tertiary: z
				.string()
				.optional()
				.describe(
					'What the number is for: Assistant(e), Tel Bureau, Tel Bureau 2, Télécopie (bureau), Télécopie (domicile), Portable, Domicile, Domicile 2, Principal, Secondaire, Autre 1, Autre 2. The number of one of these works too, such as 6 for Portable.',
				),
			tel_tertiary: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Tertiary phone number, required when label_tel_tertiary is present and tel_tertiary is not set on the contact',
				),
			favorite: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					"Contact is client's favorite, a contact cannot be set as favorite without an email adress",
				),
			enabled: z
				.boolean()
				.optional()
				.describe('Determines if the contact is active'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'clientContacts.setConsent': z.strictObject({
		contactid: segment.describe('Contact Id'),
		consent: z
			.enum(['without', 'authorized', 'unauthorized'])
			.describe('Contact consent information'),
	}),
	'clientAddresses.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		clientid: z.number().int().optional().describe('Linked client ID'),
		country_iso2: z.string().optional().describe('Iso2 country code'),
		enabled: z
			.boolean()
			.optional()
			.describe('Filter active / inactive client addresses'),
		code: z
			.string()
			.optional()
			.describe('Filter addresses with address code identifier'),
		type: z
			.enum(['delivery'])
			.optional()
			.describe('Filter addresses by their type'),
		search: z.string().optional().describe('Search param'),
		sort_by: z
			.enum(['addressid'])
			.optional()
			.describe(
				'Sort the response by the given field. If not given, the collection is sorted by lastname ascendantly.',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'clientAddresses.create': z.strictObject({
		clientid: z
			.number()
			.int()
			.describe("The client's id to attach the address to"),
		code: z
			.string()
			.optional()
			.describe(
				'Address code, if not filled it will be automatically generated',
			),
		name: z.string().describe('Address name'),
		type: z.enum(['delivery']).describe('Address type'),
		addr: z
			.string()
			.optional()
			.describe(
				'Address line 1. Required only when the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique); otherwise the field stays optional.',
			),
		addr2: z.string().optional().describe('Address line 2'),
		addr3: z.string().optional().describe('Address line 3'),
		postcode: z.string().describe('Postcode'),
		town: z.string().describe('Town'),
		iso2: z.string().min(2).max(2).describe('Country (ISO2 format)'),
		favorite: z.boolean().optional().describe("Address is client's favorite"),
		business_number: z
			.string()
			.min(14)
			.max(14)
			.optional()
			.describe('Business Number (SIRET).'),
	}),
	'clientAddresses.get': z.strictObject({
		addressid: segment.describe('Address Id'),
	}),
	'clientAddresses.update': z
		.strictObject({
			addressid: segment.describe('Address Id'),
			code: z.string().optional().describe('Address code'),
			name: z.string().optional().describe('Address name'),
			addr: z
				.string()
				.optional()
				.describe(
					'Address line 1. When the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique) an existing value may not be emptied: the field can be omitted, but not sent blank.',
				),
			addr2: z.string().optional().describe('Address line 2'),
			addr3: z.string().optional().describe('Address line 3'),
			postcode: z.string().optional().describe('Postcode'),
			town: z.string().optional().describe('Town'),
			iso2: z
				.string()
				.min(2)
				.max(2)
				.optional()
				.describe('Country (ISO2 format)'),
			favorite: z.boolean().optional().describe("Address is client's favorite"),
			business_number: z
				.string()
				.min(14)
				.max(14)
				.optional()
				.describe('Business Number (SIRET).'),
			enabled: z
				.boolean()
				.nullable()
				.optional()
				.describe('Determines if the address is active'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'prospectContacts.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		prospectid: z.number().int().optional().describe('Linked prospect ID'),
		consent: z
			.enum(['without', 'unauthorized', 'authorized'])
			.optional()
			.describe('Filter contacts by their consent information'),
		search: z.string().optional().describe('Search param'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'prospectContacts.create': z.strictObject({
		prospectid: z
			.number()
			.int()
			.describe("The prospect's id to attach the contact to"),
		civility: z.string().optional().describe('Contact client civility'),
		lastname: z.string().describe('Contact last name'),
		firstname: z.string().optional().describe('Contact first name'),
		profil: z.string().optional().describe('Contact profil'),
		email: z.string().optional().describe('Contact email'),
		label_tel_primary: z
			.string()
			.optional()
			.describe(
				'What the number is for: Assistant(e), Tel Bureau, Tel Bureau 2, Télécopie (bureau), Télécopie (domicile), Portable, Domicile, Domicile 2, Principal, Secondaire, Autre 1, Autre 2. The number of one of these works too, such as 6 for Portable.',
			),
		tel_primary: z
			.string()
			.optional()
			.describe(
				'Primary phone number, required when label_tel_primary is present',
			),
		label_tel_secondary: z
			.string()
			.optional()
			.describe(
				'What the number is for: Assistant(e), Tel Bureau, Tel Bureau 2, Télécopie (bureau), Télécopie (domicile), Portable, Domicile, Domicile 2, Principal, Secondaire, Autre 1, Autre 2. The number of one of these works too, such as 6 for Portable.',
			),
		tel_secondary: z
			.string()
			.optional()
			.describe(
				'Secondary phone number, required when label_tel_secondary is present',
			),
		label_tel_tertiary: z
			.string()
			.optional()
			.describe(
				'What the number is for: Assistant(e), Tel Bureau, Tel Bureau 2, Télécopie (bureau), Télécopie (domicile), Portable, Domicile, Domicile 2, Principal, Secondaire, Autre 1, Autre 2. The number of one of these works too, such as 6 for Portable.',
			),
		tel_tertiary: z
			.string()
			.optional()
			.describe(
				'Tertiary phone number, required when label_tel_tertiary is present',
			),
	}),
	'prospectContacts.get': z.strictObject({
		contactid: segment.describe('Contact Prospect Id'),
	}),
	'deliveries.list': z
		.strictObject({
			per_page: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Pagination parameter. If not specified the default value will be 15.',
				),
			userid: z.number().int().optional().describe("Delivery's creator id"),
			clientid: z.number().int().optional().describe("Delivery's client id"),
			currency: z.string().max(3).optional().describe('ISO currency code'),
			status: z
				.enum([
					'filled',
					'create',
					'sent',
					'reject',
					'accept',
					'wait',
					'invoice',
					'close',
					'noinvoice',
					'all',
				])
				.optional()
				.describe("Delivery's status"),
			paytypeid: z.number().int().optional().describe('Payment method id'),
			amount_min: z
				.number()
				.optional()
				.describe(
					'Lowest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_max: z
				.number()
				.optional()
				.describe(
					'Highest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_type: z
				.enum(['vat_include', 'vat_exclude'])
				.optional()
				.describe(
					'Set vat type to filter with amount_min and amount_max parameter. Left out, Evoliz uses vat_exclude.',
				),
			search: z.string().optional().describe('Search parameter'),
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.optional()
				.describe(
					'Which dates to look at. Left out, Evoliz takes the default period of the account.',
				),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			sort_by: z
				.enum(['deliveryid'])
				.optional()
				.describe('Sort the response by the given field.'),
			order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe(
					'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
				),
			show_items_extended: z
				.boolean()
				.optional()
				.describe(
					'true also gives text and subtotal lines. Left out, Evoliz leaves them out.',
				),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'deliveries.create': z.strictObject({
		clientid: z
			.number()
			.int()
			.describe("The client's id to attach the delivery to"),
		contactid: z
			.number()
			.int()
			.optional()
			.describe("The client's contact id to address the delivery to"),
		delivery_addressid: z
			.number()
			.int()
			.optional()
			.describe("The client's delivery address id to attach the delivery to"),
		documentdate: day.describe('Document date'),
		external_document_number: z
			.string()
			.nullable()
			.optional()
			.describe('External Document number, must be unique'),
		object: z.string().nullable().optional().describe('object on the document'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe('Comments on the delivery with html'),
		additional_information: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Additional information printed at the top right of the document PDF, html allowed, never included in the Factur-X',
			),
		term: z
			.strictObject({
				paytermid: z.number().int().describe('Payment term identifier'),
				duedate: day
					.optional()
					.describe(
						'Payment due date, required if paytermid is 18 (Saisir une date), must be after or equal to documentdate',
					),
				paydelay: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe(
						'Payment delay in days, required if paytermid is 16 (Autre condition)',
					),
				endmonth: z
					.boolean()
					.optional()
					.describe(
						'Payment is due at the end of the month, required if paytermid is 16 (Autre condition)',
					),
				payday: z
					.number()
					.int()
					.min(0)
					.max(31)
					.optional()
					.describe(
						'Payment day, required if paytermid is 16 (Autre condition)',
					),
				paytypeid: z
					.number()
					.int()
					.optional()
					.describe('Payment type identifier'),
				bankid: z
					.number()
					.int()
					.optional()
					.describe(
						'Bank account whose IBAN and BIC are communicated to the buyer, printed on the PDF and carried by the Factur-X. Only taken into account on a bank transfer (paytypeid 2). Defaults to the company principal account when omitted. When the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique) the resulting account must carry an IBAN, otherwise the request is rejected (400).',
					),
				recovery_indemnity: z
					.boolean()
					.optional()
					.describe('Use legal mention about recovery indemnity'),
			})
			.describe('Delivery condition information'),
		vat_exoneration: z
			.union([z.number().int(), z.string()])
			.optional()
			.describe(
				"VAT exoneration reason code, only accepted when vat exoneration option is enabled on the company, must be one of the vat exoneration reasons codes. If not provided, defaults to the company's setting. On a company that enabled electronic invoicing, an invoice or a credit carrying at least one article line without vat_rate must carry this reason, otherwise the request is rejected with a 400.",
			),
		vat_exoneration_other_reason: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe(
				'Custom vat exoneration reason, only accepted when vat_exoneration is other',
			),
		prices_include_vat: z
			.boolean()
			.optional()
			.describe(
				'true when unit_price includes VAT, false when not. Left out, Evoliz uses false.',
			),
		analyticid: z
			.number()
			.int()
			.optional()
			.describe(
				'Analytic axis id, this field is accepted only when analytic option is enabled, required if delivery is checked in analytic configuration. Multiple analytics are not supported yet from the API.',
			),
		business_process: z
			.enum(['goods', 'services', 'mixed'])
			.nullable()
			.optional()
			.describe(
				'Business process type associated with the document (FR: nature des opérations). On creation, when the field is omitted, the default nature configured in the company settings (Evoliz: Paramètres) is applied, taking the professional or the private individual default according to the client (or, on a quote, the prospect) type.',
			),
		include_sale_general_conditions: z
			.boolean()
			.optional()
			.describe(
				'Indicate whether to include sale general conditions in the document PDF or not. Left out, Evoliz uses false.',
			),
		templateid: z.number().int().optional().describe('Template ID'),
		number_packages: z
			.number()
			.min(0)
			.nullable()
			.optional()
			.describe('Number of packages'),
		shipping_info: z
			.string()
			.nullable()
			.optional()
			.describe('Shipping information'),
		items: z
			.array(
				z.union([
					z.strictObject({
						type: z.enum(['article']),
						reference: z.string().optional().describe('Article reference'),
						designation: z.string().optional().describe('Article designation'),
						quantity: z.number().describe('Quantity'),
						unit: z.string().optional().describe('Unit code'),
						unit_price: z
							.number()
							.min(0)
							.describe(
								'Price of one. Without VAT, unless prices_include_vat is true.',
							),
						weight: z
							.number()
							.nullable()
							.optional()
							.describe('Weight per unit (optional)'),
					}),
					z.strictObject({
						type: z.enum(['article']),
						articleid: z.number().int().describe('Article ID to link to'),
						quantity: z.number().describe('Quantity'),
						reference: z
							.string()
							.optional()
							.describe(
								'Article reference (optional, overrides article reference)',
							),
						designation: z
							.string()
							.optional()
							.describe(
								'Article designation (optional, overrides article designation)',
							),
						unit: z
							.string()
							.optional()
							.describe('Unit code (optional, overrides article unit)'),
						unit_price: z
							.number()
							.min(0)
							.optional()
							.describe(
								"Price of one. Without VAT, unless prices_include_vat is true. Left out, the article's own counts.",
							),
						weight: z
							.number()
							.nullable()
							.optional()
							.describe('Weight per unit (optional, overrides article weight)'),
					}),
					textItemInput,
				]),
			)
			.describe('Delivery items'),
	}),
	'payments.list': z
		.strictObject({
			per_page: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Pagination parameter. If not specified the default value will be 15.',
				),
			amount_min: z
				.number()
				.optional()
				.describe('Amount minimum must be used with amount_max'),
			amount_max: z
				.number()
				.optional()
				.describe('Amount maximum must be used with amount_min'),
			clientid: z.number().int().optional().describe('Linked client Id'),
			paytypeid: z.number().int().optional().describe('Payment method id'),
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.optional()
				.describe(
					'Which dates to look at. Left out, Evoliz takes the default period of the account.',
				),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			userid: z.number().int().optional().describe('Creator of payments'),
			typedoc: z
				.enum(['invoice', 'advance'])
				.optional()
				.describe("Payment's type"),
			search: z.string().optional().describe('Search param'),
			sort_by: z
				.enum(['paymentid'])
				.optional()
				.describe(
					'Sort the response by the given field, if not given the collection is sorted by paydate descendantly.',
				),
			order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe(
					'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
				),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'payments.get': z.strictObject({ paymentid: segment.describe('Payment Id') }),
	'payments.delete': z.strictObject({
		paymentid: segment.describe('Payment Id'),
	}),
	'purchaseClassifications.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		enabled: z
			.boolean()
			.optional()
			.describe('Filter active / inactive classifications'),
		search: z.string().optional().describe('Search parameter'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'purchaseClassifications.create': z.strictObject({
		code: z
			.string()
			.max(50)
			.describe('Classification code (unique per company)'),
		label: z.string().max(250).describe('Classification label'),
		accountid: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Account ID to link to this classification'),
		vataccountid: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('VAT account ID to link to this classification'),
		vat_rate: z.number().nullable().optional().describe('VAT rate percentage'),
	}),
	'purchaseClassifications.get': z.strictObject({
		classificationid: segment.describe('Classification Id'),
	}),
	'purchaseClassifications.update': z
		.strictObject({
			classificationid: segment.describe('Classification Id'),
			code: z
				.string()
				.max(50)
				.optional()
				.describe('Classification code (unique per company)'),
			label: z.string().max(250).optional().describe('Classification label'),
			accountid: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Account ID to link to this classification'),
			vataccountid: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('VAT account ID to link to this classification'),
			vat_rate: z
				.number()
				.nullable()
				.optional()
				.describe('VAT rate percentage'),
			enabled: z
				.boolean()
				.optional()
				.describe('Determines if the classification is active'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'purchaseClassifications.delete': z.strictObject({
		classificationid: segment.describe('Classification Id'),
	}),
	'purchaseAllocations.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		enabled: z
			.boolean()
			.optional()
			.describe('Filter active / inactive affectations'),
		search: z.string().optional().describe('Search parameter'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'purchaseAllocations.create': z.strictObject({
		code: z.string().max(50).describe('Affectation code (unique per company)'),
		label: z.string().max(250).describe('Affectation label'),
		accountid: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Account ID to link to this affectation'),
	}),
	'purchaseAllocations.get': z.strictObject({
		affectationid: segment.describe('Affectation Id'),
	}),
	'purchaseAllocations.update': z
		.strictObject({
			affectationid: segment.describe('Affectation Id'),
			code: z
				.string()
				.max(50)
				.optional()
				.describe('Affectation code (unique per company)'),
			label: z.string().max(250).optional().describe('Affectation label'),
			accountid: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Account ID to link to this affectation'),
			enabled: z
				.boolean()
				.optional()
				.describe('Determines if the affectation is active'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'purchaseAllocations.delete': z.strictObject({
		affectationid: segment.describe('Affectation Id'),
	}),
	'invoices.list': z
		.strictObject({
			per_page: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Pagination parameter. If not specified the default value will be 15.',
				),
			userid: z.number().int().optional().describe("Invoice's creator ID."),
			clientid: z.number().int().optional().describe('Client id'),
			currency: z.string().max(3).optional().describe('ISO currency code.'),
			enabled: z
				.boolean()
				.optional()
				.describe('Filter active / inactive invoices.'),
			typedoc: z
				.enum(['invoice', 'retention', 'situation', 'benefit'])
				.optional()
				.describe("Invoice's type."),
			status: z
				.enum([
					'filled',
					'create',
					'sent',
					'inpayment',
					'paid',
					'match',
					'nopaid',
					'unpaid',
					'all',
					'locked',
					'vat',
					'directdebit',
				])
				.optional()
				.describe("Invoice's status."),
			amount_min: z
				.number()
				.optional()
				.describe(
					'Lowest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_max: z
				.number()
				.optional()
				.describe(
					'Highest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_type: z
				.enum(['vat_include', 'vat_exclude'])
				.optional()
				.describe(
					'Set vat type to filter with amount_min and amount_max parameter. Left out, Evoliz uses vat_exclude.',
				),
			search: z.string().optional().describe('Search param.'),
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.optional()
				.describe(
					'Which dates to look at. Left out, Evoliz takes the default period of the account.',
				),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			paytypeid: z.number().int().optional().describe('Payment method id.'),
			analyticid: z.number().int().optional().describe('Analytic axis id.'),
			direct_debit: z
				.boolean()
				.optional()
				.describe('Direct debit initialized on invoices or not.'),
			sort_by: z
				.enum(['invoiceid'])
				.optional()
				.describe(
					'Sort the response by the given field, if not given the collection is sorted by document_date and document_number descendantly.',
				),
			order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe(
					'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
				),
			document_number: z
				.string()
				.optional()
				.describe(
					'Filter the response by document_number, this filter performs strict comparison.',
				),
			show_items_extended: z
				.boolean()
				.optional()
				.describe(
					'true also gives text and subtotal lines. Left out, Evoliz leaves them out.',
				),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'invoices.create': z.strictObject({
		clientid: z
			.number()
			.int()
			.describe("The client's id to attach the invoice to"),
		contactid: z
			.number()
			.int()
			.optional()
			.describe("The client's contact id to address the invoice to"),
		delivery_addressid: z
			.number()
			.int()
			.optional()
			.describe("The client's delivery address id to attach the invoice to"),
		documentdate: day.describe('Document date'),
		execdate: day.optional().describe('Execution date of payment terms'),
		external_document_number: z
			.string()
			.nullable()
			.optional()
			.describe('External Document number, must be unique'),
		legal_commitment_code: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe(
				'Legal commitment (engagement) number, carried by the Factur-X on BT-13. Never mandatory here, even when the recipient requires one: the routing address endpoints (PATCH /invoices/{invoiceid}/routing-address, PATCH /credits/{creditid}/routing-address) keep the stored number when their own legal_commitment_code is omitted, and only reject a document left without one for an address that requires it.',
			),
		buyer_reference: z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe(
				'Buyer reference: the reference the client asks for on its invoices (internal order number, service to charge), carried by the Factur-X on BT-10. The stored reference is returned as buyer_reference by the invoice, credit and advance endpoints.',
			),
		addressing_identifier: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'Electronic address of the buyer (addressing line, BT-49), carried by the Factur-X generated at the save: the addressing_identifier of an active directory line of the client, as returned by the electronic-addresses endpoints or as default_addressing by the client endpoints. It is read again in the directory, which gives the routing code: an unknown or inactive line is rejected (422, invalid_addressing) and nothing is created or updated.',
			),
		object: z.string().nullable().optional().describe('object on the document'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe('Comments on the invoice with html'),
		additional_information: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Additional information printed at the top right of the document PDF, html allowed, never included in the Factur-X',
			),
		term: z
			.strictObject({
				penalty: z
					.number()
					.optional()
					.describe('Penalty rate, prohibited if nopenalty is true'),
				nopenalty: z
					.boolean()
					.optional()
					.describe(
						'Define the display of legal mention about penalty rate on the created document (prohibited if a penalty is given)',
					),
				recovery_indemnity: z
					.boolean()
					.optional()
					.describe('Use legal mention about recovery indemnity'),
				discount_term: z
					.number()
					.optional()
					.describe('Discount rate, prohibited if no_discount_term is true'),
				no_discount_term: z
					.boolean()
					.optional()
					.describe(
						'Define the display of the no discount applicable legal mention (prohibited if a discount_term is given)',
					),
				paytermid: z.number().int().describe('Payment term identifier'),
				duedate: day
					.optional()
					.describe(
						'Payment due date, required if paytermid is 18 (Saisir une date), must be after or equal to documentdate',
					),
				paydelay: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe(
						'Payment delay in days, required if paytermid is 16 (Autre condition)',
					),
				endmonth: z
					.boolean()
					.optional()
					.describe(
						'Payment is due at the end of the month, required if paytermid is 16 (Autre condition)',
					),
				payday: z
					.number()
					.int()
					.min(0)
					.max(31)
					.optional()
					.describe(
						'Payment day, required if paytermid is 16 (Autre condition)',
					),
				paytypeid: z
					.number()
					.int()
					.optional()
					.describe('Payment type identifier'),
				bankid: z
					.number()
					.int()
					.optional()
					.describe(
						'Bank account whose IBAN and BIC are communicated to the buyer, printed on the PDF and carried by the Factur-X. Only taken into account on a bank transfer (paytypeid 2). Defaults to the company principal account when omitted. When the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique) the resulting account must carry an IBAN, otherwise the request is rejected (400).',
					),
			})
			.describe('Invoice condition information'),
		vat_exoneration: z
			.union([z.number().int(), z.string()])
			.optional()
			.describe(
				"VAT exoneration reason code, only accepted when vat exoneration option is enabled on the company, must be one of the vat exoneration reasons codes. If not provided, defaults to the company's setting. On a company that enabled electronic invoicing, an invoice or a credit carrying at least one article line without vat_rate must carry this reason, otherwise the request is rejected with a 400.",
			),
		vat_exoneration_other_reason: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe(
				'Custom vat exoneration reason, only accepted when vat_exoneration is other',
			),
		prices_include_vat: z
			.boolean()
			.optional()
			.describe(
				'true when unit_price, rebate and an amount in global_rebate include VAT, false when not. Left out, Evoliz uses false.',
			),
		global_rebate: rebate
			.optional()
			.describe(
				'Rebate on the whole document: the number 10 is an amount, "10%" is a percentage.',
			),
		retention: retentionBodyInput
			.optional()
			.describe(
				'Retention information (requires retention to be enabled in company settings)',
			),
		bonuses: z
			.array(
				z.strictObject({
					label: z.string().max(80).describe('Bonus label/description'),
					amount: z.number().min(0).describe('Bonus amount'),
				}),
			)
			.max(3)
			.optional()
			.describe(
				"Post-VAT deductions (bonuses) applied to the invoice. Maximum 3 bonuses per invoice. The total sum of all bonuses amounts cannot exceed the invoice's net to pay amount (before bonuses are applied).",
			),
		analyticid: z
			.number()
			.int()
			.optional()
			.describe(
				'Analytic axis id, this field is accepted only when analytic option is enabled, required if invoice is checked in analytic configuration. Multiple analytics are not supported yet from the API.',
			),
		business_process: z
			.enum(['goods', 'services', 'mixed'])
			.nullable()
			.optional()
			.describe(
				'Business process type associated with the document (FR: nature des opérations). Mandatory for invoices and credits only when the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique). For such a company the request is rejected (400) when it would result in a document without a business process. A company that has not enabled the feature keeps the field optional and may leave it null.',
			),
		include_sale_general_conditions: z
			.boolean()
			.optional()
			.describe(
				'Indicate whether to include sale general conditions in the document PDF or not. Left out, Evoliz uses false.',
			),
		templateid: z.number().int().optional().describe('Template ID'),
		items: z
			.array(
				z.union([
					z.strictObject({
						type: z
							.enum(['article'])
							.optional()
							.describe('Item type. Left out, Evoliz uses article.'),
						reference: z
							.string()
							.optional()
							.describe('Item reference with html'),
						designation: z.string().describe('Item designation with html'),
						quantity: z.number().describe('Item quantity'),
						unit: z.string().optional().describe('Quantity unit'),
						unit_price: z
							.number()
							.min(0)
							.describe(
								'Price of one. Without VAT, unless prices_include_vat is true.',
							),
						vat_rate: vatRate
							.nullable()
							.optional()
							.describe(
								'VAT rate in percent, one of settings.listVatRates. Leave it out for a line without VAT, 0 is refused.',
							),
						rebate: rebate
							.optional()
							.describe(
								'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
							),
						sale_classificationid: z
							.number()
							.int()
							.optional()
							.describe(
								'Item sale classification id, only accepted when sale classification are enabled, required if invoice is checked in classifications configuration.',
							),
						purchase_unit_price_vat_exclude: z
							.number()
							.min(0.0)
							.nullable()
							.optional()
							.describe(
								'Item purchase unit price vat excluded, must be less than unit price vat excluded',
							),
					}),
					z.strictObject({
						type: z
							.enum(['article'])
							.optional()
							.describe('Item type. Left out, Evoliz uses article.'),
						articleid: z.number().int().describe('Article unique identifier'),
						reference: z
							.string()
							.optional()
							.describe('Override article reference with html'),
						designation: z
							.string()
							.optional()
							.describe('Override article designation with html'),
						quantity: z
							.number()
							.optional()
							.describe(
								'Override article quantity, required when no articleid is given',
							),
						unit: z
							.string()
							.optional()
							.describe('Override article quantity unit'),
						unit_price: z
							.number()
							.min(0)
							.optional()
							.describe(
								"Price of one. Without VAT, unless prices_include_vat is true. Left out, the article's own counts.",
							),
						vat_rate: vatRate
							.nullable()
							.optional()
							.describe(
								"VAT rate in percent, one of settings.listVatRates. Left out, the article's own counts.",
							),
						rebate: rebate
							.optional()
							.describe(
								'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
							),
						sale_classificationid: z
							.number()
							.int()
							.optional()
							.describe(
								'Override article sale classification id, only accepted when sale classification are enabled, required if invoice is checked in classifications configuration.',
							),
						purchase_unit_price_vat_exclude: z
							.number()
							.min(0.0)
							.nullable()
							.optional()
							.describe(
								'Override article purchase unit price, must be less than unit price vat excluded',
							),
					}),
					subTotalItemInput,
					textItemInput,
				]),
			)
			.describe('Invoice items'),
	}),
	'invoices.finalize': z.strictObject({
		invoiceid: segment.describe('Draft Invoice Id'),
		auto_recovery_enabled: z
			.boolean()
			.describe(
				'true lets Evoliz send payment reminders to the client by itself. Always say which, because Evoliz follows a setting of the account when nothing is said.',
			),
		transmit: z
			.boolean()
			.describe(
				'true sends the document to the approved platform and so to the buyer, right after it is saved. false never does. Always say which, because Evoliz follows a setting of the account when nothing is said.',
			),
	}),
	'invoices.credit': z.strictObject({
		invoiceid: segment.describe('Invoice Id'),
		documentdate: day
			.optional()
			.describe(
				"Credit note date (optional). If not provided, today's date is used. Must be between today and +30 days.",
			),
		transmit: z
			.boolean()
			.describe(
				'true sends the document to the approved platform and so to the buyer, right after it is saved. false never does. Always say which, because Evoliz follows a setting of the account when nothing is said.',
			),
	}),
	'invoices.creditPart': z.strictObject({
		invoiceid: segment.describe('Invoice Id'),
		clientid: z
			.number()
			.int()
			.describe("The client's id to attach the credit to"),
		contactid: z
			.number()
			.int()
			.optional()
			.describe("The client's contact id to address the credit to"),
		delivery_addressid: z
			.number()
			.int()
			.optional()
			.describe("The client's delivery address id to attach the credit to"),
		documentdate: day.describe('Document date'),
		execdate: day.optional().describe('Execution date of payment terms'),
		external_document_number: z
			.string()
			.nullable()
			.optional()
			.describe('External Document number, must be unique'),
		legal_commitment_code: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe(
				'Legal commitment (engagement) number, carried by the Factur-X on BT-13. Never mandatory here, even when the recipient requires one: the routing address endpoints (PATCH /invoices/{invoiceid}/routing-address, PATCH /credits/{creditid}/routing-address) keep the stored number when their own legal_commitment_code is omitted, and only reject a document left without one for an address that requires it.',
			),
		buyer_reference: z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe(
				'Buyer reference: the reference the client asks for on its invoices (internal order number, service to charge), carried by the Factur-X on BT-10. The stored reference is returned as buyer_reference by the invoice, credit and advance endpoints.',
			),
		addressing_identifier: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'Electronic address of the buyer (addressing line, BT-49), carried by the Factur-X generated at the save: the addressing_identifier of an active directory line of the client, as returned by the electronic-addresses endpoints or as default_addressing by the client endpoints. It is read again in the directory, which gives the routing code: an unknown or inactive line is rejected (422, invalid_addressing) and nothing is created or updated.',
			),
		object: z.string().nullable().optional().describe('object on the document'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe('Comments on the credit with html'),
		additional_information: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Additional information printed at the top right of the document PDF, html allowed, never included in the Factur-X',
			),
		term: z
			.strictObject({
				penalty: z
					.number()
					.optional()
					.describe('Penalty rate, prohibited if nopenalty is true'),
				nopenalty: z
					.boolean()
					.optional()
					.describe(
						'Define the display of legal mention about penalty rate on the created document (prohibited if a penalty is given)',
					),
				recovery_indemnity: z
					.boolean()
					.optional()
					.describe('Use legal mention about recovery indemnity'),
				discount_term: z
					.number()
					.optional()
					.describe('Discount rate, prohibited if no_discount_term is true'),
				no_discount_term: z
					.boolean()
					.optional()
					.describe(
						'Define the display of the no discount applicable legal mention (prohibited if a discount_term is given)',
					),
				paytermid: z.number().int().describe('Payment term identifier'),
				duedate: day
					.optional()
					.describe(
						'Payment due date, required if paytermid is 18 (Saisir une date), must be after or equal to documentdate',
					),
				paydelay: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe(
						'Payment delay in days, required if paytermid is 16 (Autre condition)',
					),
				endmonth: z
					.boolean()
					.optional()
					.describe(
						'Payment is due at the end of the month, required if paytermid is 16 (Autre condition)',
					),
				payday: z
					.number()
					.int()
					.min(0)
					.max(31)
					.optional()
					.describe(
						'Payment day, required if paytermid is 16 (Autre condition)',
					),
				paytypeid: z
					.number()
					.int()
					.optional()
					.describe('Payment type identifier'),
				bankid: z
					.number()
					.int()
					.optional()
					.describe(
						'Bank account whose IBAN and BIC are communicated to the buyer, printed on the PDF and carried by the Factur-X. Only taken into account on a bank transfer (paytypeid 2). Defaults to the company principal account when omitted. When the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique) the resulting account must carry an IBAN, otherwise the request is rejected (400).',
					),
			})
			.describe('Credit condition information'),
		vat_exoneration: z
			.union([z.number().int(), z.string()])
			.optional()
			.describe(
				"VAT exoneration reason code, only accepted when vat exoneration option is enabled on the company, must be one of the vat exoneration reasons codes. If not provided, defaults to the company's setting. On a company that enabled electronic invoicing, an invoice or a credit carrying at least one article line without vat_rate must carry this reason, otherwise the request is rejected with a 400.",
			),
		vat_exoneration_other_reason: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe(
				'Custom vat exoneration reason, only accepted when vat_exoneration is other',
			),
		global_rebate: rebate
			.optional()
			.describe(
				'Rebate on the whole document: the number 10 is an amount, "10%" is a percentage.',
			),
		retention: z
			.strictObject({
				percent: z
					.number()
					.optional()
					.describe(
						'Retention percent, this field is accepted only when retention option is enabled, required if retention date is given',
					),
				date: day
					.optional()
					.describe(
						'Retention date, this field is accepted only when retention option is enabled, required if retention percent is given',
					),
			})
			.optional()
			.describe('Credit retention information'),
		analyticid: z
			.number()
			.int()
			.optional()
			.describe(
				'Analytic axis id, this field is accepted only when analytic option is enabled, required if credit is checked in analytic configuration. Multiple analytics are not supported yet from the API.',
			),
		business_process: z
			.enum(['goods', 'services', 'mixed'])
			.nullable()
			.optional()
			.describe(
				'Business process type associated with the document (FR: nature des opérations). On creation, when the field is omitted, the default nature configured in the company settings (Evoliz: Paramètres) is applied, taking the professional or the private individual default according to the client (or, on a quote, the prospect) type.',
			),
		include_sale_general_conditions: z
			.boolean()
			.optional()
			.describe(
				'Indicate whether to include sale general conditions in the document PDF or not. Left out, Evoliz uses false.',
			),
		templateid: z.number().int().optional().describe('Template ID'),
		items: z
			.array(
				z.union([
					z.strictObject({
						type: z
							.enum(['article'])
							.optional()
							.describe('Item type. Left out, Evoliz uses article.'),
						reference: z.string().optional().describe('Item reference'),
						designation: z.string().describe('Item designation'),
						quantity: z.number().describe('Item quantity'),
						unit: z.string().optional().describe('Quantity unit'),
						unit_price: z
							.number()
							.min(0)
							.describe(
								'Price of one, above 0. With or without VAT as on the invoice: its prices_include_vat tells.',
							),
						vat_rate: vatRate
							.nullable()
							.optional()
							.describe(
								'VAT rate in percent, one of settings.listVatRates. Leave it out for a line without VAT, 0 is refused.',
							),
						rebate: rebate
							.optional()
							.describe(
								'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
							),
						sale_classificationid: z
							.number()
							.int()
							.optional()
							.describe(
								'Item sale classification id, only accepted when sale classification are enabled',
							),
						purchase_unit_price_vat_exclude: z
							.number()
							.min(0.0)
							.nullable()
							.optional()
							.describe(
								'Item purchase unit price vat excluded, must be less than unit price vat excluded',
							),
					}),
					z.strictObject({
						articleid: z
							.number()
							.int()
							.describe('Article ID to create item from'),
						quantity: z
							.number()
							.optional()
							.describe('Item quantity (overrides article default)'),
						unit_price: z
							.number()
							.min(0)
							.optional()
							.describe(
								"Price of one, above 0. With or without VAT as on the invoice: its prices_include_vat tells. Left out, the article's own counts.",
							),
						rebate: rebate
							.optional()
							.describe(
								'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
							),
						sale_classificationid: z
							.number()
							.int()
							.optional()
							.describe('Item sale classification id'),
						purchase_unit_price_vat_exclude: z
							.number()
							.min(0.0)
							.nullable()
							.optional()
							.describe('Item purchase unit price vat excluded'),
					}),
				]),
			)
			.describe(
				'Credit items with partial quantities/amounts. Important: User provides positive amounts, system automatically inverts to negative.',
			),
	}),
	'advances.list': z
		.strictObject({
			per_page: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Pagination parameter. If not specified the default value will be 15.',
				),
			userid: z.number().int().optional().describe('Advance’s creator ID'),
			currency: z.string().max(3).optional().describe('ISO currency code'),
			enabled: z
				.boolean()
				.optional()
				.describe('Filter active / inactive advances'),
			status: z
				.enum([
					'filled',
					'create',
					'sent',
					'inpayment',
					'paid',
					'match',
					'nopaid',
					'unpaid',
					'all',
					'locked',
					'vat',
					'directdebit',
				])
				.optional()
				.describe("Advance's status"),
			amount_min: z
				.number()
				.optional()
				.describe(
					'Lowest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_max: z
				.number()
				.optional()
				.describe(
					'Highest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_type: z
				.enum(['vat_include', 'vat_exclude'])
				.optional()
				.describe(
					'Set vat type to filter with amount_min and amount_max parameter. Left out, Evoliz uses vat_exclude.',
				),
			search: z.string().optional().describe('Search param'),
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.optional()
				.describe(
					'Which dates to look at. Left out, Evoliz takes the default period of the account.',
				),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			paytypeid: z.number().int().optional().describe('Payment method id'),
			analyticid: z.number().int().optional().describe('Analytic axis id'),
			direct_debit: z
				.boolean()
				.optional()
				.describe('Direct debit initialized on advances or not.'),
			clientid: z.number().int().optional().describe('Client id'),
			sort_by: z
				.enum(['advanceid'])
				.optional()
				.describe(
					'Sort the response by the given field, if not given the collection is sorted by document_date and document_number descendantly.',
				),
			order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe(
					'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
				),
			show_items_extended: z
				.boolean()
				.optional()
				.describe(
					'true also gives text and subtotal lines. Left out, Evoliz leaves them out.',
				),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'advances.listPayments': z.strictObject({
		advanceid: segment.describe('Advance Id'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'advances.addPayment': z
		.strictObject({
			advanceid: segment.describe('Advance Id'),
			paydate: day.describe('Payment entry date'),
			label: z.string().describe('Payment label'),
			paytypeid: z.number().int().describe('Payment method id'),
			amount: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Payment amount, cannot be greater than invoice left to pay. Required if paytypeid is not 13 (credit), prohibited otherwise',
				),
			creditid: z
				.number()
				.int()
				.optional()
				.describe(
					'Credit id. Required if paytypeid (credit) is 13, prohibited otherwise. The payment amount will be automatically calculated from the credit and cannot be greater than invoice left to pay',
				),
			comment: z.string().optional().describe('Comments on the payment'),
		})
		.refine(
			(value) =>
				value.paytypeid === 13
					? value.creditid !== undefined && value.amount === undefined
					: value.amount !== undefined && value.creditid === undefined,
			'Give amount, or for paytypeid 13 give creditid and no amount',
		),
	'credits.list': z
		.strictObject({
			per_page: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Pagination parameter. If not specified the default value will be 15.',
				),
			userid: z.number().int().optional().describe('Credit’s creator ID'),
			currency: z.string().max(3).optional().describe('ISO currency code'),
			enabled: z
				.boolean()
				.optional()
				.describe('Filter active / inactive credits'),
			status: z
				.enum([
					'filled',
					'create',
					'sent',
					'inpayment',
					'paid',
					'match',
					'nopaid',
					'unpaid',
					'all',
					'locked',
					'vat',
				])
				.optional()
				.describe("Credit's status"),
			amount_min: z
				.number()
				.optional()
				.describe(
					'Lowest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_max: z
				.number()
				.optional()
				.describe(
					'Highest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_type: z
				.enum(['vat_include', 'vat_exclude'])
				.optional()
				.describe(
					'Set vat type to filter with amount_min and amount_max parameter. Left out, Evoliz uses vat_exclude.',
				),
			search: z.string().optional().describe('Search param'),
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.optional()
				.describe(
					'Which dates to look at. Left out, Evoliz takes the default period of the account.',
				),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			paytypeid: z.number().int().optional().describe('Payment method id'),
			analyticid: z.number().int().optional().describe('Analytic axis id'),
			clientid: z.number().int().optional().describe('Client id'),
			sort_by: z
				.enum(['invoiceid'])
				.optional()
				.describe(
					'Sort the response by the given field, if not given the collection is sorted by document_date and document_number descendantly.',
				),
			order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe(
					'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
				),
			show_items_extended: z
				.boolean()
				.optional()
				.describe(
					'true also gives text and subtotal lines. Left out, Evoliz leaves them out.',
				),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'credits.create': z
		.strictObject({
			clientid: z
				.number()
				.int()
				.describe("The client's id to attach the credit to"),
			contactid: z
				.number()
				.int()
				.optional()
				.describe("The client's contact id to address the credit to"),
			delivery_addressid: z
				.number()
				.int()
				.optional()
				.describe("The client's delivery address id to attach the credit to"),
			documentdate: day.describe('Document date'),
			execdate: day.optional().describe('Execution date of payment terms'),
			external_document_number: z
				.string()
				.nullable()
				.optional()
				.describe('External Document number, must be unique'),
			invoice_ref: z
				.string()
				.max(35)
				.nullable()
				.optional()
				.describe(
					'Previous invoice number reference. Required when creating a credit note manually (not derived from a source invoice or advance), and only when the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique). Only that obligation is conditional: pattern and maxLength are validated for every company on a value actually supplied.',
				),
			invoice_ref_date: day
				.nullable()
				.optional()
				.describe(
					"Previous invoice date reference. Required under the same conditions as invoice_ref. Cannot be later than the credit's document date.",
				),
			legal_commitment_code: z
				.string()
				.max(50)
				.nullable()
				.optional()
				.describe(
					'Legal commitment (engagement) number, carried by the Factur-X on BT-13. Never mandatory here, even when the recipient requires one: the routing address endpoints (PATCH /invoices/{invoiceid}/routing-address, PATCH /credits/{creditid}/routing-address) keep the stored number when their own legal_commitment_code is omitted, and only reject a document left without one for an address that requires it.',
				),
			buyer_reference: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe(
					'Buyer reference: the reference the client asks for on its invoices (internal order number, service to charge), carried by the Factur-X on BT-10. The stored reference is returned as buyer_reference by the invoice, credit and advance endpoints.',
				),
			addressing_identifier: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					'Electronic address of the buyer (addressing line, BT-49), carried by the Factur-X generated at the save: the addressing_identifier of an active directory line of the client, as returned by the electronic-addresses endpoints or as default_addressing by the client endpoints. It is read again in the directory, which gives the routing code: an unknown or inactive line is rejected (422, invalid_addressing) and nothing is created or updated.',
				),
			object: z
				.string()
				.nullable()
				.optional()
				.describe('object on the document'),
			comment: z
				.string()
				.nullable()
				.optional()
				.describe('Comments on the credit with html'),
			additional_information: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Additional information printed at the top right of the document PDF, html allowed, never included in the Factur-X',
				),
			term: z
				.strictObject({
					penalty: z
						.number()
						.optional()
						.describe('Penalty rate, prohibited if nopenalty is true'),
					nopenalty: z
						.boolean()
						.optional()
						.describe(
							'Define the display of legal mention about penalty rate on the created document (prohibited if a penalty is given)',
						),
					recovery_indemnity: z
						.boolean()
						.optional()
						.describe('Use legal mention about recovery indemnity'),
					discount_term: z
						.number()
						.optional()
						.describe('Discount rate, prohibited if no_discount_term is true'),
					no_discount_term: z
						.boolean()
						.optional()
						.describe(
							'Define the display of the no discount applicable legal mention (prohibited if a discount_term is given)',
						),
					paytermid: z.number().int().describe('Payment term identifier'),
					duedate: day
						.optional()
						.describe(
							'Payment due date, required if paytermid is 18 (Saisir une date), must be after or equal to documentdate',
						),
					paydelay: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe(
							'Payment delay in days, required if paytermid is 16 (Autre condition)',
						),
					endmonth: z
						.boolean()
						.optional()
						.describe(
							'Payment is due at the end of the month, required if paytermid is 16 (Autre condition)',
						),
					payday: z
						.number()
						.int()
						.min(0)
						.max(31)
						.optional()
						.describe(
							'Payment day, required if paytermid is 16 (Autre condition)',
						),
					paytypeid: z
						.number()
						.int()
						.optional()
						.describe('Payment type identifier'),
					bankid: z
						.number()
						.int()
						.optional()
						.describe(
							'Bank account whose IBAN and BIC are communicated to the buyer, printed on the PDF and carried by the Factur-X. Only taken into account on a bank transfer (paytypeid 2). Defaults to the company principal account when omitted. When the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique) the resulting account must carry an IBAN, otherwise the request is rejected (400).',
						),
				})
				.describe('Credit condition information'),
			vat_exoneration: z
				.union([z.number().int(), z.string()])
				.optional()
				.describe(
					"VAT exoneration reason code, only accepted when vat exoneration option is enabled on the company, must be one of the vat exoneration reasons codes. If not provided, defaults to the company's setting. On a company that enabled electronic invoicing, an invoice or a credit carrying at least one article line without vat_rate must carry this reason, otherwise the request is rejected with a 400.",
				),
			vat_exoneration_other_reason: z
				.string()
				.max(250)
				.nullable()
				.optional()
				.describe(
					'Custom vat exoneration reason, only accepted when vat_exoneration is other',
				),
			prices_include_vat: z
				.boolean()
				.optional()
				.describe(
					'true when unit_price, rebate and an amount in global_rebate include VAT, false when not. Left out, Evoliz uses false.',
				),
			global_rebate: creditRebate
				.optional()
				.describe(
					'Rebate on the whole document: the number 10 is an amount, "10%" is a percentage.',
				),
			retention: z
				.strictObject({
					percent: z
						.number()
						.optional()
						.describe(
							'Retention percent, this field is accepted only when retention option is enabled, required if retention date is given',
						),
					date: day
						.optional()
						.describe(
							'Retention date, this field is accepted only when retention option is enabled, required if retention percent is given',
						),
				})
				.optional()
				.describe('Credit retention information'),
			analyticid: z
				.number()
				.int()
				.optional()
				.describe(
					'Analytic axis id, this field is accepted only when analytic option is enabled, required if credit is checked in analytic configuration. Multiple analytics are not supported yet from the API.',
				),
			business_process: z
				.enum(['goods', 'services', 'mixed'])
				.nullable()
				.optional()
				.describe(
					'Business process type associated with the document (FR: nature des opérations). Mandatory for invoices and credits only when the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique). For such a company the request is rejected (400) when it would result in a document without a business process. A company that has not enabled the feature keeps the field optional and may leave it null.',
				),
			include_sale_general_conditions: z
				.boolean()
				.optional()
				.describe(
					'Indicate whether to include sale general conditions in the document PDF or not. Left out, Evoliz uses false.',
				),
			templateid: z.number().int().optional().describe('Template ID'),
			items: z
				.array(
					z.union([
						z.strictObject({
							type: z
								.enum(['article'])
								.optional()
								.describe('Item type. Left out, Evoliz uses article.'),
							reference: z
								.string()
								.optional()
								.describe('Item reference with html'),
							designation: z.string().describe('Item designation with html'),
							quantity: z.number().describe('Item quantity'),
							unit: z.string().optional().describe('Quantity unit'),
							unit_price: z
								.number()
								.describe(
									'Price of one. Without VAT, unless prices_include_vat is true. Give it above 0. One below 0, as credits.get shows it, is taken for the same amount.',
								),
							vat_rate: vatRate
								.nullable()
								.optional()
								.describe(
									'VAT rate in percent, one of settings.listVatRates. Leave it out for a line without VAT, 0 is refused.',
								),
							rebate: creditRebate
								.optional()
								.describe(
									'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
								),
							sale_classificationid: z
								.number()
								.int()
								.optional()
								.describe(
									'Item sale classification id, only accepted when sale classification are enabled, required if invoice is checked in classifications configuration.',
								),
							purchase_unit_price_vat_exclude: z
								.number()
								.nullable()
								.optional()
								.describe(
									'Item purchase unit price vat excluded, must be less than unit price vat excluded.',
								),
						}),
						z.strictObject({
							type: z
								.enum(['article'])
								.optional()
								.describe('Item type. Left out, Evoliz uses article.'),
							articleid: z.number().int().describe('Article unique identifier'),
							reference: z
								.string()
								.optional()
								.describe('Override article reference with html'),
							designation: z
								.string()
								.optional()
								.describe('Override article designation with html'),
							quantity: z
								.number()
								.optional()
								.describe(
									'Override article quantity, required when no articleid is given',
								),
							unit: z
								.string()
								.optional()
								.describe('Override article quantity unit'),
							unit_price: z
								.number()
								.optional()
								.describe(
									"Price of one. Without VAT, unless prices_include_vat is true. Left out, the article's own counts. Give it above 0. One below 0, as credits.get shows it, is taken for the same amount.",
								),
							vat_rate: vatRate
								.nullable()
								.optional()
								.describe(
									"VAT rate in percent, one of settings.listVatRates. Left out, the article's own counts.",
								),
							rebate: creditRebate
								.optional()
								.describe(
									'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
								),
							sale_classificationid: z
								.number()
								.int()
								.optional()
								.describe(
									'Override article sale classification id, only accepted when sale classification are enabled, required if invoice is checked in classifications configuration.',
								),
							purchase_unit_price_vat_exclude: z
								.number()
								.nullable()
								.optional()
								.describe(
									'Override article purchase unit price, must be less than unit price vat excluded.',
								),
						}),
						subTotalItemInput,
						textItemInput,
					]),
				)
				.describe('Credit items'),
		})
		.refine(
			(value) =>
				new Set(
					value.items.flatMap((line) =>
						'unit_price' in line && line.unit_price
							? [line.unit_price > 0]
							: [],
					),
				).size < 2,
			{
				message:
					'Give all prices above 0, or all below 0 as credits.get shows them',
				path: ['items'],
			},
		),
	'purchases.list': z
		.strictObject({
			per_page: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Pagination parameter. If not specified the default value will be 15.',
				),
			userid: z.number().int().optional().describe('Buy’s creator ID'),
			supplierid: z.number().int().optional().describe('Buy’s supplier ID'),
			clientid: z.number().int().optional().describe('Buy’s client ID'),
			enabled: z.boolean().optional().describe('Filter active / inactive buys'),
			file: z.boolean().optional().describe('Buy has file or not'),
			billable: z.boolean().optional().describe('Buy is billable or not'),
			classificationid: z
				.number()
				.int()
				.optional()
				.describe('Buy classification id'),
			status: z
				.enum([
					'create',
					'inpayment',
					'prepare',
					'voucher',
					'paid',
					'match',
					'nopaid',
					'unpaid',
					'locked',
					'vat',
				])
				.optional()
				.describe("Buy's status"),
			amount_min: z
				.number()
				.optional()
				.describe(
					'Lowest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_max: z
				.number()
				.optional()
				.describe(
					'Highest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_type: z
				.enum(['vat_include', 'vat_exclude'])
				.optional()
				.describe(
					'Set vat type to filter with amount_min and amount_max parameter. Left out, Evoliz uses vat_exclude.',
				),
			search: z.string().optional().describe('Search param'),
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.optional()
				.describe(
					'Which dates to look at. Left out, Evoliz takes the default period of the account.',
				),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			paytypeid: z.number().int().optional().describe('Payment method id'),
			analyticid: z.number().int().optional().describe('Analytic axis id'),
			supplier_pay: z
				.boolean()
				.optional()
				.describe('Supplier Pay initialized on buys or not.'),
			sort_by: z
				.enum(['buyid', 'e_invoicing_status'])
				.optional()
				.describe(
					'Sort the response by the given field, if not given the collection is sorted by documentdate descendantly. Sorting by e_invoicing_status orders the buys without e-invoicing status first, then received, refused and cashed.',
				),
			order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe(
					'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
				),
			document_type: z
				.enum(['buy', 'expense_report'])
				.optional()
				.describe('Document type'),
			source: z
				.enum(['web', 'email', 'scan', 'portal', 'mobile', 'api', 'ext', 'pa'])
				.optional()
				.describe(
					'Keep only the documents ingested through the given channel, read from the reception box document they were created from. Use pa to keep only the electronic invoices received from the Plateforme Agréée.',
				),
			e_invoicing_status: z
				.enum(['received', 'refused', 'cashed'])
				.optional()
				.describe(
					'Keep only the documents carrying the given e-invoicing status. Documents that were not received from the Plateforme Agréée never match.',
				),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'purchases.create': z.strictObject({
		supplierid: z
			.number()
			.int()
			.describe("The supplier's id to attach the buy to."),
		documentdate: day.describe('Document date.'),
		label: z.string().describe('Label of the buy.'),
		total_vat_include: z.number().describe('The buy total including vat.'),
		external_document_number: z
			.string()
			.nullable()
			.optional()
			.describe('External document number written on the document.'),
		analyticid: z
			.number()
			.int()
			.optional()
			.describe(
				'Analytic axis id, this field is accepted only when analytic option is enabled, required if buy is checked in analytic configuration. Multiple analytics are not supported yet from the API.',
			),
		clientid: z
			.number()
			.int()
			.optional()
			.describe("The client's id to attach the buy to."),
		billable: z
			.boolean()
			.optional()
			.describe('Tells whether the buy is billable, required with clientid.'),
		comment: z.string().optional().describe('Comments on the buy.'),
		term: z
			.strictObject({
				paytermid: z
					.number()
					.int()
					.optional()
					.describe('Payment term identifier.'),
				duedate: day
					.optional()
					.describe(
						'Payment due date, required if paytermid is 18 (Saisir une date), must be after or equal to documentdate, otherwise it is automatically calculated.',
					),
				paydelay: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe(
						'Payment delay in days, required if paytermid is 16 (Autre condition).',
					),
				endmonth: z
					.boolean()
					.optional()
					.describe(
						'Payment is due at the end of the month, required if paytermid is 16 (Autre condition).',
					),
				payday: z
					.number()
					.int()
					.min(0)
					.max(31)
					.optional()
					.describe(
						'Payment day, required if paytermid is 16 (Autre condition).',
					),
				paytypeid: z
					.number()
					.int()
					.optional()
					.describe('Payment type identifier.'),
			})
			.optional()
			.describe('Document condition information.'),
		startdate: day.optional().describe('The buy start date.'),
		enddate: day.optional().describe('The buy end date.'),
		items: z
			.array(
				z.strictObject({
					classificationid: z
						.number()
						.int()
						.optional()
						.describe('Purchase classification id.'),
					total_vat_exclude: z.number().describe('Item total excluding vat.'),
				}),
			)
			.describe(
				'Buy items, the total of all total_vat_exclude must be less than or equal total_vat_include, both totals being rounded to two decimals before the comparison. It must also be higher than 0, except when total_vat_include, limited to two decimals, is equal to 0: a buy totalling 0 including vat is accepted whatever its items, and the vat rate check is disabled.',
			),
	}),
	'saleClassifications.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		enabled: z
			.boolean()
			.optional()
			.describe('Filter active / inactive classifications'),
		search: z.string().optional().describe('Search parameter'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'saleClassifications.create': z.strictObject({
		code: z
			.string()
			.max(50)
			.describe('Classification code (unique per company)'),
		label: z.string().max(250).describe('Classification label'),
		accountid: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Account ID to link to this classification'),
		vatbox: z
			.string()
			.max(20)
			.nullable()
			.optional()
			.describe('VAT box reference'),
	}),
	'saleClassifications.get': z.strictObject({
		classificationid: segment.describe('Classification Id'),
	}),
	'saleClassifications.update': z
		.strictObject({
			classificationid: segment.describe('Classification Id'),
			code: z
				.string()
				.max(50)
				.optional()
				.describe('Classification code (unique per company)'),
			label: z.string().max(250).optional().describe('Classification label'),
			accountid: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Account ID to link to this classification'),
			vatbox: z
				.string()
				.max(20)
				.nullable()
				.optional()
				.describe('VAT box reference'),
			enabled: z
				.boolean()
				.optional()
				.describe('Determines if the classification is active'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'saleClassifications.delete': z.strictObject({
		classificationid: segment.describe('Classification Id'),
	}),
	'saleAllocations.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		enabled: z
			.boolean()
			.optional()
			.describe('Filter active / inactive affectations'),
		search: z.string().optional().describe('Search parameter'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'saleAllocations.create': z.strictObject({
		code: z.string().max(50).describe('Affectation code (unique per company)'),
		label: z.string().max(250).describe('Affectation label'),
		accountid: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Account ID to link to this affectation'),
	}),
	'saleAllocations.get': z.strictObject({
		affectationid: segment.describe('Affectation Id'),
	}),
	'saleAllocations.update': z
		.strictObject({
			affectationid: segment.describe('Affectation Id'),
			code: z
				.string()
				.max(50)
				.optional()
				.describe('Affectation code (unique per company)'),
			label: z.string().max(250).optional().describe('Affectation label'),
			accountid: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Account ID to link to this affectation'),
			enabled: z
				.boolean()
				.optional()
				.describe('Determines if the affectation is active'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'saleAllocations.delete': z.strictObject({
		affectationid: segment.describe('Affectation Id'),
	}),
	'supplierCredits.list': z
		.strictObject({
			per_page: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Pagination parameter. If not specified the default value will be 15.',
				),
			userid: z
				.number()
				.int()
				.optional()
				.describe('Supplier credit’s creator ID'),
			supplierid: z.number().int().optional().describe('Supplier’s ID'),
			enabled: z
				.boolean()
				.optional()
				.describe('Filter active / inactive supplier credit'),
			file: z.boolean().optional().describe('Supplier credit has file or not'),
			status: z
				.enum([
					'create',
					'inpayment',
					'paid',
					'match',
					'nopaid',
					'locked',
					'vat',
				])
				.optional()
				.describe(
					"Supplier credit's status. inpayment keeps the credits partially consumed by settlements, nopaid keeps those not fully consumed yet (create and inpayment).",
				),
			classificationid: z
				.number()
				.int()
				.optional()
				.describe('Buy classification id'),
			amount_min: z
				.number()
				.optional()
				.describe(
					'Lowest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_max: z
				.number()
				.optional()
				.describe(
					'Highest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_type: z
				.enum(['vat_include', 'vat_exclude'])
				.optional()
				.describe(
					'Set vat type to filter with amount_min and amount_max parameter. Left out, Evoliz uses vat_exclude.',
				),
			search: z.string().optional().describe('Search param'),
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.optional()
				.describe(
					'Which dates to look at. Left out, Evoliz takes the default period of the account.',
				),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			paytypeid: z.number().int().optional().describe('Payment method id'),
			analyticid: z.number().int().optional().describe('Analytic axis id'),
			source: z
				.enum(['web', 'email', 'scan', 'portal', 'mobile', 'api', 'ext', 'pa'])
				.optional()
				.describe(
					'Keep only the documents ingested through the given channel, read from the reception box document they were created from. Use pa to keep only the electronic invoices received from the Plateforme Agréée.',
				),
			e_invoicing_status: z
				.enum(['received', 'refused', 'cashed'])
				.optional()
				.describe(
					'Keep only the documents carrying the given e-invoicing status. Documents that were not received from the Plateforme Agréée never match.',
				),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'purchases.get': z.strictObject({ buyid: segment.describe('Buy Id') }),
	'purchases.setLocked': z.strictObject({
		buyid: segment.describe('Buy Id'),
		locked: z.boolean().describe('Locked state'),
	}),
	'purchases.refuse': z.strictObject({
		buyid: segment.describe('Buy Id'),
		reason_code: z
			.enum([
				'TX_TVA_ERR',
				'DEST_ERR',
				'TRANSAC_INC',
				'EMMET_INC',
				'CONTRAT_TERM',
				'DOUBLE_FACT',
				'NON_CONFORME',
				'DOUBLON',
				'CMD_ERR',
				'REF_CT_ABSENT',
				'CALCUL_ERR',
				'MONTANTTOTAL_ERR',
				'ADR_ERR',
			])
			.describe(
				'Reason of the refusal | Code | Reason | |---|---| | TX_TVA_ERR | Incorrect VAT rate | | DEST_ERR | Wrong recipient | | TRANSAC_INC | Unknown transaction | | EMMET_INC | Unknown issuer | | CONTRAT_TERM | Contract ended | | DOUBLE_FACT | Double invoicing | | NON_CONFORME | Missing legal mention | | DOUBLON | Duplicate invoice | | CMD_ERR | Commitment number incorrect, non-existent or already invoiced | | REF_CT_ABSENT | Missing…',
			),
		note: z
			.string()
			.max(500)
			.nullable()
			.optional()
			.describe(
				'Comment for the supplier, the wording of the reason is sent when omitted',
			),
	}),
	'inbox.list': z.strictObject({
		document_type: z
			.enum(['buy', 'expense_report'])
			.optional()
			.describe('Document type'),
		source: z
			.enum(['web', 'email', 'scan', 'portal', 'mobile', 'api', 'ext', 'pa'])
			.optional()
			.describe(
				'Source of the file. Use pa to keep only the electronic invoices received from the Plateforme Agréée.',
			),
		e_invoicing_status: z
			.enum(['received', 'refused', 'cashed'])
			.optional()
			.describe(
				'Keep only the documents carrying the given e-invoicing status. Documents that were not received from the Plateforme Agréée never match.',
			),
	}),
	'inbox.upload': z.strictObject({
		files: z
			.array(FileInputSchema)
			.min(1)
			.max(20)
			.describe(
				'Several JPEG pictures, or one PDF of up to 20 pages. Up to 20 files in one call, each up to 10 MB.',
			),
		document_type: z
			.enum(['buy', 'expense_report'])
			.optional()
			.describe('Submitted document type. Left out, Evoliz uses buy.'),
		purchase_classificationid: z
			.number()
			.int()
			.optional()
			.describe(
				'Submitted document purchase classification id (Allowed only with expense_report document type)',
			),
	}),
	'inbox.listMine': z.strictObject({
		document_type: z
			.enum(['buy', 'expense_report'])
			.optional()
			.describe('Document type'),
		source: z
			.enum(['web', 'email', 'scan', 'portal', 'mobile', 'api', 'ext', 'pa'])
			.optional()
			.describe(
				'Source of the file. Use pa to keep only the electronic invoices received from the Plateforme Agréée.',
			),
		e_invoicing_status: z
			.enum(['received', 'refused', 'cashed'])
			.optional()
			.describe(
				'Keep only the documents carrying the given e-invoicing status. Documents that were not received from the Plateforme Agréée never match.',
			),
	}),
	'inbox.refuse': z.strictObject({
		documentid: segment.describe(
			'Reception box document Id, the documentid returned by GET /bintray',
		),
		reason_code: z
			.enum([
				'TX_TVA_ERR',
				'DEST_ERR',
				'TRANSAC_INC',
				'EMMET_INC',
				'CONTRAT_TERM',
				'DOUBLE_FACT',
				'NON_CONFORME',
				'DOUBLON',
				'CMD_ERR',
				'REF_CT_ABSENT',
				'CALCUL_ERR',
				'MONTANTTOTAL_ERR',
				'ADR_ERR',
			])
			.describe(
				'Reason of the refusal | Code | Reason | |---|---| | TX_TVA_ERR | Incorrect VAT rate | | DEST_ERR | Wrong recipient | | TRANSAC_INC | Unknown transaction | | EMMET_INC | Unknown issuer | | CONTRAT_TERM | Contract ended | | DOUBLE_FACT | Double invoicing | | NON_CONFORME | Missing legal mention | | DOUBLON | Duplicate invoice | | CMD_ERR | Commitment number incorrect, non-existent or already invoiced | | REF_CT_ABSENT | Missing…',
			),
		note: z
			.string()
			.max(500)
			.nullable()
			.optional()
			.describe(
				'Comment for the supplier, the wording of the reason is sent when omitted',
			),
	}),
	'supplierCredits.get': z.strictObject({
		supplier_creditid: segment.describe('Supplier credit Id'),
	}),
	'supplierCredits.setLocked': z.strictObject({
		supplier_creditid: segment.describe('Supplier credit Id'),
		locked: z.boolean().describe('Locked state'),
	}),
	'supplierOrders.list': z
		.strictObject({
			per_page: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Pagination parameter. If not specified the default value will be 15.',
				),
			userid: z.number().int().optional().describe("Order's creator id"),
			supplierid: z.number().int().optional().describe('Supplier id'),
			currency: z.string().max(3).optional().describe('ISO currency code'),
			paytypeid: z.number().int().optional().describe('Payment method id'),
			analyticid: z.number().int().optional().describe('Analytic axis id'),
			status: z
				.enum([
					'filled',
					'create',
					'sent',
					'reject',
					'accept',
					'receipt',
					'buy',
					'all',
				])
				.optional()
				.describe("Order's status"),
			amount_min: z
				.number()
				.optional()
				.describe(
					'Lowest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_max: z
				.number()
				.optional()
				.describe(
					'Highest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_type: z
				.enum(['vat_include', 'vat_exclude'])
				.optional()
				.describe(
					'Set vat type to filter with amount_min and amount_max parameter. Left out, Evoliz uses vat_exclude.',
				),
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.optional()
				.describe(
					'Which dates to look at. Left out, Evoliz takes the default period of the account.',
				),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			enabled: z
				.boolean()
				.optional()
				.describe('Filter active / inactive supplier orders'),
			document_number: z
				.string()
				.optional()
				.describe(
					'Filter the response by document_number, this filter performs strict comparison.',
				),
			sort_by: z
				.enum(['orderid'])
				.optional()
				.describe('Sort the response by the given field.'),
			order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe(
					'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
				),
			show_items_extended: z
				.boolean()
				.optional()
				.describe(
					'true also gives text and subtotal lines. Left out, Evoliz leaves them out.',
				),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'supplierOrders.create': z.strictObject({
		supplierid: z
			.number()
			.int()
			.describe(
				"The supplier's id to attach the supplier order to, must be an enabled supplier of the company",
			),
		contactid: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				"Supplier contact's id to address the supplier order to, must be an enabled contact of the given supplier, see GET /contacts-suppliers",
			),
		documentdate: day.describe(
			'Document date, must be strictly before the current date + 30 days',
		),
		external_document_number: z
			.string()
			.max(40)
			.nullable()
			.optional()
			.describe('External Document number, must be unique'),
		delivery_date: day
			.nullable()
			.optional()
			.describe('Delivery date of the document'),
		object: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe('Object on the document'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe('Comments on the supplier order with html'),
		term: z
			.strictObject({
				paytermid: z.number().int().describe('Payment term identifier'),
				duedate: day
					.optional()
					.describe(
						'Payment due date, required if paytermid is 18 (Saisir une date), must be after or equal documentdate',
					),
				paydelay: z
					.number()
					.int()
					.optional()
					.describe(
						'Payment delay, required if paytermid is 16 (Autre condition)',
					),
				endmonth: z
					.boolean()
					.optional()
					.describe(
						'Payment endmonth, required if paytermid is 16 (Autre condition)',
					),
				payday: z
					.number()
					.int()
					.min(0)
					.max(31)
					.optional()
					.describe(
						'Payment day, only accepted if paytermid is 16 (Autre condition)',
					),
				paytypeid: z
					.number()
					.int()
					.optional()
					.describe('Payment type identifier'),
			})
			.describe('Supplier order condition information, bankid is prohibited'),
		global_rebate: rebate
			.optional()
			.describe(
				'Rebate on the whole document: the number 10 is an amount, "10%" is a percentage.',
			),
		analyticid: z
			.number()
			.int()
			.optional()
			.describe(
				'Analytic axis id, this field is accepted only when analytic option is enabled, required if supplier order is checked in analytic configuration. Multiple analytics are not supported yet from the API.',
			),
		templateid: z
			.number()
			.int()
			.optional()
			.describe(
				'Template ID, only accepted when multiple templates are enabled',
			),
		items: z
			.array(
				z.union([supplierOrderItemInput, subTotalItemInput, textItemInput]),
			)
			.describe(
				'Supplier order items, at least one article line is required; the classification of a line is taken from the article purchase classification. Prices are always excluding vat.',
			),
	}),
	'supplierOrders.get': z.strictObject({
		orderid: segment.describe('Order id'),
		show_items_extended: z
			.boolean()
			.default(true)
			.describe(
				'true (the default here) also gives text and subtotal lines. Evoliz leaves them out when false.',
			),
	}),
	'supplierOrders.replace': z.strictObject({
		orderid: segment.describe('Order id'),
		supplierid: z
			.number()
			.int()
			.describe(
				"The supplier's id to attach the supplier order to, must be an enabled supplier of the company",
			),
		contactid: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				"Supplier contact's id to address the supplier order to, must be an enabled contact of the given supplier, see GET /contacts-suppliers",
			),
		documentdate: day.describe(
			'Document date, must be strictly before the current date + 30 days',
		),
		external_document_number: z
			.string()
			.max(40)
			.nullable()
			.optional()
			.describe('External Document number, must be unique'),
		delivery_date: day
			.nullable()
			.optional()
			.describe('Delivery date of the document'),
		object: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe('Object on the document'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe('Comments on the supplier order with html'),
		term: z
			.strictObject({
				paytermid: z.number().int().describe('Payment term identifier'),
				duedate: day
					.optional()
					.describe(
						'Payment due date, required if paytermid is 18 (Saisir une date), must be after or equal documentdate',
					),
				paydelay: z
					.number()
					.int()
					.optional()
					.describe(
						'Payment delay, required if paytermid is 16 (Autre condition)',
					),
				endmonth: z
					.boolean()
					.optional()
					.describe(
						'Payment endmonth, required if paytermid is 16 (Autre condition)',
					),
				payday: z
					.number()
					.int()
					.min(0)
					.max(31)
					.optional()
					.describe(
						'Payment day, only accepted if paytermid is 16 (Autre condition)',
					),
				paytypeid: z
					.number()
					.int()
					.optional()
					.describe('Payment type identifier'),
			})
			.describe('Supplier order condition information, bankid is prohibited'),
		global_rebate: rebate
			.optional()
			.describe(
				'Rebate on the whole document: the number 10 is an amount, "10%" is a percentage.',
			),
		analyticid: z
			.number()
			.int()
			.optional()
			.describe(
				'Analytic axis id, this field is accepted only when analytic option is enabled, required if supplier order is checked in analytic configuration. Multiple analytics are not supported yet from the API.',
			),
		templateid: z
			.number()
			.int()
			.optional()
			.describe(
				'Template ID, only accepted when multiple templates are enabled',
			),
		items: z
			.array(
				z.union([supplierOrderItemInput, subTotalItemInput, textItemInput]),
			)
			.describe(
				'Supplier order items, at least one article line is required; the classification of a line is taken from the article purchase classification. Prices are always excluding vat.',
			),
	}),
	'supplierOrders.setTemplate': z.strictObject({
		orderid: segment.describe('Order id'),
		templateid: z
			.number()
			.int()
			.describe(
				'Template ID to use for this supplier order, only accepted when multiple templates are enabled',
			),
	}),
	'receipts.list': z
		.strictObject({
			per_page: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Pagination parameter. If not specified the default value will be 15.',
				),
			userid: z.number().int().optional().describe("Receipt's creator id"),
			supplierid: z.number().int().optional().describe('Supplier id'),
			currency: z.string().max(3).optional().describe('ISO currency code'),
			paytypeid: z.number().int().optional().describe('Payment method id'),
			analyticid: z.number().int().optional().describe('Analytic axis id'),
			status: z
				.enum(['filled', 'create', 'sent', 'reject', 'accept', 'buy', 'all'])
				.optional()
				.describe("Receipt's status"),
			amount_min: z
				.number()
				.optional()
				.describe(
					'Lowest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_max: z
				.number()
				.optional()
				.describe(
					'Highest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_type: z
				.enum(['vat_include', 'vat_exclude'])
				.optional()
				.describe(
					'Set vat type to filter with amount_min and amount_max parameter. Left out, Evoliz uses vat_exclude.',
				),
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.optional()
				.describe(
					'Which dates to look at. Left out, Evoliz takes the default period of the account.',
				),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			enabled: z
				.boolean()
				.optional()
				.describe('Filter active / inactive receipts'),
			document_number: z
				.string()
				.optional()
				.describe(
					'Filter the response by document_number, this filter performs strict comparison.',
				),
			sort_by: z
				.enum(['receiptid'])
				.optional()
				.describe('Sort the response by the given field.'),
			order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe(
					'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
				),
			show_items_extended: z
				.boolean()
				.optional()
				.describe(
					'true also gives text and subtotal lines. Left out, Evoliz leaves them out.',
				),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'receipts.create': z.strictObject({
		supplierid: z
			.number()
			.int()
			.describe(
				"The supplier's id to attach the receipt to, must be an enabled supplier of the company",
			),
		contactid: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				"Supplier contact's id to address the receipt to, must be an enabled contact of the given supplier, see GET /contacts-suppliers",
			),
		documentdate: day.describe(
			'Document date, must be strictly before the current date + 30 days',
		),
		external_document_number: z
			.string()
			.max(40)
			.nullable()
			.optional()
			.describe('External Document number, must be unique'),
		object: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe('Object on the document'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe('Comments on the receipt with html'),
		term: z
			.strictObject({
				paytermid: z.number().int().describe('Payment term identifier'),
				duedate: day
					.optional()
					.describe(
						'Payment due date, required if paytermid is 18 (Saisir une date), must be after or equal documentdate',
					),
				paydelay: z
					.number()
					.int()
					.optional()
					.describe(
						'Payment delay, required if paytermid is 16 (Autre condition)',
					),
				endmonth: z
					.boolean()
					.optional()
					.describe(
						'Payment endmonth, required if paytermid is 16 (Autre condition)',
					),
				payday: z
					.number()
					.int()
					.min(0)
					.max(31)
					.optional()
					.describe(
						'Payment day, only accepted if paytermid is 16 (Autre condition)',
					),
				paytypeid: z
					.number()
					.int()
					.optional()
					.describe('Payment type identifier'),
			})
			.describe('Receipt condition information, bankid is prohibited'),
		global_rebate: rebate
			.optional()
			.describe(
				'Rebate on the whole document: the number 10 is an amount, "10%" is a percentage.',
			),
		analyticid: z
			.number()
			.int()
			.optional()
			.describe(
				'Analytic axis id, this field is accepted only when analytic option is enabled, required if receipt is checked in analytic configuration. Multiple analytics are not supported yet from the API.',
			),
		templateid: z
			.number()
			.int()
			.optional()
			.describe(
				'Template ID, only accepted when multiple templates are enabled',
			),
		items: z
			.array(
				z.union([supplierOrderItemInput, subTotalItemInput, textItemInput]),
			)
			.describe(
				'Receipt items, at least one article line is required; the classification of a line is taken from the article purchase classification. Prices are always excluding vat.',
			),
	}),
	'receipts.get': z.strictObject({
		receiptid: segment.describe('Receipt id'),
		show_items_extended: z
			.boolean()
			.default(true)
			.describe(
				'true (the default here) also gives text and subtotal lines. Evoliz leaves them out when false.',
			),
	}),
	'receipts.replace': z.strictObject({
		receiptid: segment.describe('Receipt id'),
		supplierid: z
			.number()
			.int()
			.describe(
				"The supplier's id to attach the receipt to, must be an enabled supplier of the company",
			),
		contactid: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe(
				"Supplier contact's id to address the receipt to, must be an enabled contact of the given supplier, see GET /contacts-suppliers",
			),
		documentdate: day.describe(
			'Document date, must be strictly before the current date + 30 days',
		),
		external_document_number: z
			.string()
			.max(40)
			.nullable()
			.optional()
			.describe('External Document number, must be unique'),
		object: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe('Object on the document'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe('Comments on the receipt with html'),
		term: z
			.strictObject({
				paytermid: z.number().int().describe('Payment term identifier'),
				duedate: day
					.optional()
					.describe(
						'Payment due date, required if paytermid is 18 (Saisir une date), must be after or equal documentdate',
					),
				paydelay: z
					.number()
					.int()
					.optional()
					.describe(
						'Payment delay, required if paytermid is 16 (Autre condition)',
					),
				endmonth: z
					.boolean()
					.optional()
					.describe(
						'Payment endmonth, required if paytermid is 16 (Autre condition)',
					),
				payday: z
					.number()
					.int()
					.min(0)
					.max(31)
					.optional()
					.describe(
						'Payment day, only accepted if paytermid is 16 (Autre condition)',
					),
				paytypeid: z
					.number()
					.int()
					.optional()
					.describe('Payment type identifier'),
			})
			.describe('Receipt condition information, bankid is prohibited'),
		global_rebate: rebate
			.optional()
			.describe(
				'Rebate on the whole document: the number 10 is an amount, "10%" is a percentage.',
			),
		analyticid: z
			.number()
			.int()
			.optional()
			.describe(
				'Analytic axis id, this field is accepted only when analytic option is enabled, required if receipt is checked in analytic configuration. Multiple analytics are not supported yet from the API.',
			),
		templateid: z
			.number()
			.int()
			.optional()
			.describe(
				'Template ID, only accepted when multiple templates are enabled',
			),
		items: z
			.array(
				z.union([supplierOrderItemInput, subTotalItemInput, textItemInput]),
			)
			.describe(
				'Receipt items, at least one article line is required; the classification of a line is taken from the article purchase classification. Prices are always excluding vat.',
			),
	}),
	'receipts.setTemplate': z.strictObject({
		receiptid: segment.describe('Receipt id'),
		templateid: z
			.number()
			.int()
			.describe(
				'Template ID to use for this receipt, only accepted when multiple templates are enabled; a template of another document type is refused (400)',
			),
	}),
	'supplierCredits.refuse': z.strictObject({
		supplier_creditid: segment.describe('Supplier credit Id'),
		reason_code: z
			.enum([
				'TX_TVA_ERR',
				'DEST_ERR',
				'TRANSAC_INC',
				'EMMET_INC',
				'CONTRAT_TERM',
				'DOUBLE_FACT',
				'NON_CONFORME',
				'DOUBLON',
				'CMD_ERR',
				'REF_CT_ABSENT',
				'CALCUL_ERR',
				'MONTANTTOTAL_ERR',
				'ADR_ERR',
			])
			.describe(
				'Reason of the refusal | Code | Reason | |---|---| | TX_TVA_ERR | Incorrect VAT rate | | DEST_ERR | Wrong recipient | | TRANSAC_INC | Unknown transaction | | EMMET_INC | Unknown issuer | | CONTRAT_TERM | Contract ended | | DOUBLE_FACT | Double invoicing | | NON_CONFORME | Missing legal mention | | DOUBLON | Duplicate invoice | | CMD_ERR | Commitment number incorrect, non-existent or already invoiced | | REF_CT_ABSENT | Missing…',
			),
		note: z
			.string()
			.max(500)
			.nullable()
			.optional()
			.describe(
				'Comment for the supplier, the wording of the reason is sent when omitted',
			),
	}),
	'reports.listOverdueInvoices': z.strictObject({
		userid: z.number().int().optional().describe('Documents creator ID'),
		clientid: z.string().optional().describe('Documents client ID'),
		paytypeid: z
			.number()
			.int()
			.optional()
			.describe('Document payment method id'),
		retention: z
			.boolean()
			.optional()
			.describe('Report is based on documents with retention'),
		search: z.string().optional().describe('Search param'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'reports.listOverdueBills': z.strictObject({
		userid: z.number().int().optional().describe('Documents creator ID'),
		supplierid: z.string().optional().describe('Documents supplier ID'),
		paytypeid: z
			.number()
			.int()
			.optional()
			.describe('Document payment method id'),
		search: z.string().optional().describe('Search param'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'reports.getTurnover': z.strictObject({
		userid: z.number().int().optional().describe('Documents creator ID'),
		clientid: z.string().optional().describe('Documents client ID'),
		analyticid: z.boolean().optional().describe('Active analytic axis'),
		period: z
			.enum([
				'lastmonth',
				'currentmonth',
				'last3months',
				'last6months',
				'currentyear',
				'lastyear',
				'fiscalyear',
				'lastfiscalyear',
				'vatperiod',
			])
			.describe('Which period to report on.'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'journals.getTrialBalance': z
		.strictObject({
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.describe('Which period to report on.'),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			include_locked: z
				.boolean()
				.optional()
				.describe(
					'Include locked journal entries or not. Left out, Evoliz uses false.',
				),
			include_unmatched: z
				.boolean()
				.optional()
				.describe(
					'Include unmatched bank items to the trial balance or not. Left out, Evoliz uses false.',
				),
			journal: z
				.enum([
					'sales',
					'cashes',
					'banks',
					'miscellaneous-operations',
					'purchases',
					'opening-balance',
				])
				.optional()
				.describe('Display specific journal entries.'),
			excluded_journals: z
				.array(
					z.enum([
						'sales',
						'cashes',
						'banks',
						'miscellaneous-operations',
						'purchases',
						'opening-balance',
					]),
				)
				.min(1)
				.optional()
				.describe('Not displaying one or more journals entries.'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'journals.getGeneralLedger': z
		.strictObject({
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.describe('Which period to report on.'),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			include_locked: z
				.boolean()
				.optional()
				.describe(
					'Include locked journal entries or not. Left out, Evoliz uses false.',
				),
			include_unmatched: z
				.boolean()
				.optional()
				.describe(
					'Include unmatched bank items to the trial balance or not. Left out, Evoliz uses false.',
				),
			journal: z
				.enum([
					'sales',
					'cashes',
					'banks',
					'miscellaneous-operations',
					'purchases',
					'opening-balance',
				])
				.optional()
				.describe('Display specific journal entries.'),
			excluded_journals: z
				.array(
					z.enum([
						'sales',
						'cashes',
						'banks',
						'miscellaneous-operations',
						'purchases',
						'opening-balance',
					]),
				)
				.min(1)
				.optional()
				.describe('Not displaying one or more journals entries.'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'journals.getPurchases': z
		.strictObject({
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.describe('Which period to report on.'),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			locked: z
				.boolean()
				.optional()
				.describe('Display only locked / unlocked entries'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'journals.getMiscellaneous': z
		.strictObject({
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.describe('Which period to report on.'),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			locked: z
				.boolean()
				.optional()
				.describe('Display only locked / unlocked entries'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'journals.getOpeningBalance': z
		.strictObject({
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.describe('Which period to report on.'),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			locked: z
				.boolean()
				.optional()
				.describe('Display only locked / unlocked entries'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'journals.getBanks': z
		.strictObject({
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.describe('Which period to report on.'),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			locked: z
				.boolean()
				.optional()
				.describe('Display only locked / unlocked entries'),
			bankid: z
				.number()
				.int()
				.optional()
				.describe('journal entries bank identifier'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'journals.getSales': z
		.strictObject({
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.describe('Which period to report on.'),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			locked: z
				.boolean()
				.optional()
				.describe('Display only locked / unlocked entries'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'journals.getCash': z
		.strictObject({
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.describe('Which period to report on.'),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			locked: z
				.boolean()
				.optional()
				.describe('Display only locked / unlocked entries'),
			cash_confid: z
				.number()
				.int()
				.optional()
				.describe('Cash configuration identifier'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'journals.getFec': z
		.strictObject({
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.describe('Which period to report on.'),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'invoices.get': z.strictObject({
		invoiceid: segment.describe('Invoice Id'),
		show_items_extended: z
			.boolean()
			.default(true)
			.describe(
				'true (the default here) also gives text and subtotal lines. Evoliz leaves them out when false.',
			),
	}),
	'invoices.replace': z.strictObject({
		invoiceid: segment.describe('Invoice id'),
		clientid: z
			.number()
			.int()
			.describe("The client's id to attach the invoice to"),
		contactid: z
			.number()
			.int()
			.optional()
			.describe("The client's contact id to address the invoice to"),
		delivery_addressid: z
			.number()
			.int()
			.optional()
			.describe("The client's delivery address id to attach the invoice to"),
		documentdate: day.describe('Document date'),
		execdate: day.optional().describe('Execution date of payment terms'),
		external_document_number: z
			.string()
			.nullable()
			.optional()
			.describe('External Document number, must be unique'),
		legal_commitment_code: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe(
				'Legal commitment (engagement) number, carried by the Factur-X on BT-13. Never mandatory here, even when the recipient requires one: the routing address endpoints (PATCH /invoices/{invoiceid}/routing-address, PATCH /credits/{creditid}/routing-address) keep the stored number when their own legal_commitment_code is omitted, and only reject a document left without one for an address that requires it.',
			),
		buyer_reference: z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe(
				'Buyer reference: the reference the client asks for on its invoices (internal order number, service to charge), carried by the Factur-X on BT-10. The stored reference is returned as buyer_reference by the invoice, credit and advance endpoints.',
			),
		addressing_identifier: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'Electronic address of the buyer (addressing line, BT-49), carried by the Factur-X generated at the save: the addressing_identifier of an active directory line of the client, as returned by the electronic-addresses endpoints or as default_addressing by the client endpoints. It is read again in the directory, which gives the routing code: an unknown or inactive line is rejected (422, invalid_addressing) and nothing is created or updated.',
			),
		object: z.string().nullable().optional().describe('object on the document'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe('Comments on the invoice with html'),
		additional_information: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Additional information printed at the top right of the document PDF, html allowed, never included in the Factur-X; omitting it clears the stored value',
			),
		term: z
			.strictObject({
				penalty: z
					.number()
					.optional()
					.describe('Penalty rate, prohibited if nopenalty is true'),
				nopenalty: z
					.boolean()
					.optional()
					.describe(
						'Define the display of legal mention about penalty rate on the created document (prohibited if a penalty is given)',
					),
				recovery_indemnity: z
					.boolean()
					.optional()
					.describe('Use legal mention about recovery indemnity'),
				discount_term: z
					.number()
					.optional()
					.describe('Discount rate, prohibited if no_discount_term is true'),
				no_discount_term: z
					.boolean()
					.optional()
					.describe(
						'Define the display of the no discount applicable legal mention (prohibited if a discount_term is given)',
					),
				paytermid: z.number().int().describe('Payment term identifier'),
				duedate: day
					.optional()
					.describe(
						'Payment due date, required if paytermid is 18 (Saisir une date), must be after or equal to documentdate',
					),
				paydelay: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe(
						'Payment delay in days, required if paytermid is 16 (Autre condition)',
					),
				endmonth: z
					.boolean()
					.optional()
					.describe(
						'Payment is due at the end of the month, required if paytermid is 16 (Autre condition)',
					),
				payday: z
					.number()
					.int()
					.min(0)
					.max(31)
					.optional()
					.describe(
						'Payment day, required if paytermid is 16 (Autre condition)',
					),
				paytypeid: z
					.number()
					.int()
					.optional()
					.describe('Payment type identifier'),
				bankid: z
					.number()
					.int()
					.optional()
					.describe(
						'Bank account whose IBAN and BIC are communicated to the buyer, printed on the PDF and carried by the Factur-X. Only taken into account on a bank transfer (paytypeid 2). Defaults to the company principal account when omitted. When the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique) the resulting account must carry an IBAN, otherwise the request is rejected (400).',
					),
			})
			.describe('Invoice condition information'),
		vat_exoneration: z
			.union([z.number().int(), z.string()])
			.optional()
			.describe(
				"VAT exoneration reason code, only accepted when vat exoneration option is enabled on the company, must be one of the vat exoneration reasons codes. If not provided, defaults to the company's setting. On a company that enabled electronic invoicing, an invoice or a credit carrying at least one article line without vat_rate must carry this reason, otherwise the request is rejected with a 400.",
			),
		vat_exoneration_other_reason: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe(
				'Custom vat exoneration reason, only accepted when vat_exoneration is other',
			),
		prices_include_vat: z
			.boolean()
			.optional()
			.describe(
				'true when unit_price, rebate and an amount in global_rebate include VAT, false when not. Left out, Evoliz uses false.',
			),
		global_rebate: rebate
			.optional()
			.describe(
				'Rebate on the whole document: the number 10 is an amount, "10%" is a percentage.',
			),
		retention: z
			.strictObject({
				percent: z
					.number()
					.optional()
					.describe(
						'Retention percent, this field is accepted only when retention option is enabled, required if retention date is given',
					),
				date: day
					.nullable()
					.optional()
					.describe(
						'Retention date, this field is accepted only when retention option is enabled, required if retention percent is given',
					),
			})
			.optional()
			.describe('Invoice retention information'),
		bonuses: z
			.array(
				z.strictObject({
					label: z.string().max(80).describe('Bonus label/description'),
					amount: z.number().min(0).describe('Bonus amount'),
				}),
			)
			.max(3)
			.optional()
			.describe(
				"Post-VAT deductions (bonuses) applied to the invoice. Maximum 3 bonuses per invoice. The total sum of all bonuses amounts cannot exceed the invoice's net to pay amount (before bonuses are applied).",
			),
		analyticid: z
			.number()
			.int()
			.optional()
			.describe(
				'Analytic axis id, this field is accepted only when analytic option is enabled, required if invoice is checked in analytic configuration. Multiple analytics are not supported yet from the API.',
			),
		business_process: z
			.enum(['goods', 'services', 'mixed'])
			.nullable()
			.optional()
			.describe(
				'Business process type associated with the document (FR: nature des opérations). Mandatory for invoices and credits only when the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique). For such a company the request is rejected (400) when it would result in a document without a business process. A company that has not enabled the feature keeps the field optional and may leave it null.',
			),
		include_sale_general_conditions: z
			.boolean()
			.optional()
			.describe(
				'Indicate whether to include sale general conditions in the document PDF or not. Left out, Evoliz uses false.',
			),
		templateid: z.number().int().optional().describe('Template ID'),
		items: z
			.array(
				z.union([
					z.strictObject({
						type: z
							.enum(['article'])
							.optional()
							.describe('Item type. Left out, Evoliz uses article.'),
						reference: z
							.string()
							.optional()
							.describe('Item reference with html'),
						designation: z.string().describe('Item designation with html'),
						quantity: z.number().describe('Item quantity'),
						unit: z.string().optional().describe('Quantity unit'),
						unit_price: z
							.number()
							.min(0)
							.describe(
								'Price of one. Without VAT, unless prices_include_vat is true.',
							),
						vat_rate: vatRate
							.nullable()
							.optional()
							.describe(
								'VAT rate in percent, one of settings.listVatRates. Leave it out for a line without VAT, 0 is refused.',
							),
						rebate: rebate
							.optional()
							.describe(
								'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
							),
						sale_classificationid: z
							.number()
							.int()
							.optional()
							.describe(
								'Item sale classification id, only accepted when sale classification are enabled, required if invoice is checked in classifications configuration.',
							),
						purchase_unit_price_vat_exclude: z
							.number()
							.min(0.0)
							.nullable()
							.optional()
							.describe(
								'Item purchase unit price vat excluded, must be less than unit price vat excluded',
							),
					}),
					z.strictObject({
						type: z
							.enum(['article'])
							.optional()
							.describe('Item type. Left out, Evoliz uses article.'),
						articleid: z.number().int().describe('Article unique identifier'),
						reference: z
							.string()
							.optional()
							.describe('Override article reference with html'),
						designation: z
							.string()
							.optional()
							.describe('Override article designation with html'),
						quantity: z
							.number()
							.optional()
							.describe(
								'Override article quantity, required when no articleid is given',
							),
						unit: z
							.string()
							.optional()
							.describe('Override article quantity unit'),
						unit_price: z
							.number()
							.min(0)
							.optional()
							.describe(
								"Price of one. Without VAT, unless prices_include_vat is true. Left out, the article's own counts.",
							),
						vat_rate: vatRate
							.nullable()
							.optional()
							.describe(
								"VAT rate in percent, one of settings.listVatRates. Left out, the article's own counts.",
							),
						rebate: rebate
							.optional()
							.describe(
								'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
							),
						sale_classificationid: z
							.number()
							.int()
							.optional()
							.describe(
								'Override article sale classification id, only accepted when sale classification are enabled, required if invoice is checked in classifications configuration.',
							),
						purchase_unit_price_vat_exclude: z
							.number()
							.min(0.0)
							.nullable()
							.optional()
							.describe(
								'Override article purchase unit price, must be less than unit price vat excluded',
							),
					}),
					subTotalItemInput,
					textItemInput,
				]),
			)
			.describe('Invoice items'),
	}),
	'invoices.setTemplate': z.strictObject({
		invoiceid: segment.describe('Invoice id'),
		templateid: z
			.number()
			.int()
			.describe(
				"Template ID to assign to the invoice. Note: This field is only allowed if the company has MULTITEMPLATE enabled. The template must exist for the company and be of type 'invoice'.",
			),
	}),
	'invoices.delete': z.strictObject({
		invoiceid: segment.describe('Invoice Id'),
	}),
	'invoices.updateProgress': z.strictObject({
		invoiceid: segment.describe('Progress invoice id'),
		documentdate: day.optional().describe('Invoice date'),
		execdate: day.optional().describe('Execution date of payment terms'),
		object: z.string().nullable().optional().describe('Object on the document'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe('Comments on the invoice with html'),
		additional_information: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Additional information printed at the top right of the document PDF, html allowed, never included in the Factur-X; omitted keeps the stored value, null clears it',
			),
		global_rebate: rebate
			.optional()
			.describe(
				'Rebate on the whole document: the number 10 is an amount, "10%" is a percentage.',
			),
		retention: retentionBodyInput
			.nullable()
			.optional()
			.describe(
				'Retention information (requires retention to be enabled in company settings)',
			),
		bonus_ids: z
			.array(id)
			.optional()
			.describe(
				'Array of bonus IDs from the source document to apply to this progress invoice. - If omitted (field not present in request): existing bonuses on the invoice are preserved - If empty array ([]): all bonuses are removed from the invoice - If array with IDs ([1, 2]): replaces existing bonuses with the specified ones Note: Do not send bonus_ids: null - the field must be either omitted entirely or contain an array.',
			),
		progress: z
			.strictObject({
				overall: z
					.number()
					.min(0)
					.max(100)
					.optional()
					.describe(
						'Cumulative progress percentage from all situation invoices of the same quote',
					),
				current: z
					.number()
					.min(0)
					.max(100)
					.optional()
					.describe('Progress percentage for this specific invoice or item'),
			})
			.nullable()
			.optional()
			.describe(
				'Progress information for situation invoices (progress invoices)',
			),
		business_process: z
			.enum(['goods', 'services', 'mixed'])
			.nullable()
			.optional()
			.describe(
				'Business process type associated with the document (FR: nature des opérations). On creation, when the field is omitted, the default nature configured in the company settings (Evoliz: Paramètres) is applied, taking the professional or the private individual default according to the client (or, on a quote, the prospect) type.',
			),
		include_sale_general_conditions: z
			.boolean()
			.optional()
			.describe(
				'Indicate whether to include sale general conditions in the document PDF or not',
			),
		items: z
			.array(
				z.union([
					z.strictObject({
						itemid: z
							.number()
							.int()
							.describe(
								'The id of the existing item to update (must be linked to the quote), unique within the request (400 when repeated)',
							),
						progress: z
							.strictObject({
								overall: z
									.number()
									.min(0)
									.max(100)
									.optional()
									.describe(
										'Cumulative progress percentage from all situation invoices of the same quote',
									),
								current: z
									.number()
									.min(0)
									.max(100)
									.optional()
									.describe(
										'Progress percentage for this specific invoice or item',
									),
							})
							.nullable()
							.optional()
							.describe(
								'Progress information for situation invoices (progress invoices)',
							),
						quantity: z
							.number()
							.optional()
							.describe(
								'The quantity of the item to invoice, up to 4 decimals. Rejected (400) when it exceeds the remaining quantity of the item (origin quantity minus the quantities invoiced on the other situation invoices).',
							),
					}),
					itemWithoutArticleIdInput,
					itemWithArticleIdInput,
					subTotalItemInput,
					textItemInput,
				]),
			)
			.optional()
			.describe(
				'Items to update or add. - Items with itemid: update progression of existing items linked to the quote - Items without itemid: add new free items not linked to the quote',
			),
	}),
	'files.listLinked': z.strictObject({
		doc_type: z
			.enum([
				'payment',
				'invoice',
				'advance',
				'credit',
				'quote',
				'corder',
				'delivery',
				'cash-deposit',
			])
			.describe('Type of document'),
		docid: segment.describe('Document id'),
	}),
	'invoices.addItems': z.strictObject({
		invoiceid: segment.describe('Progress invoice id'),
		items: z
			.array(
				z.union([
					z.strictObject({
						type: z
							.enum(['article'])
							.optional()
							.describe('Item type. Left out, Evoliz uses article.'),
						reference: z
							.string()
							.optional()
							.describe('Item reference with html'),
						designation: z.string().describe('Item designation with html'),
						quantity: z.number().describe('Item quantity'),
						unit: z.string().optional().describe('Quantity unit'),
						unit_price: z
							.number()
							.min(0)
							.describe(
								'Price of one. Without VAT, unless prices_include_vat is true.',
							),
						vat_rate: vatRate
							.nullable()
							.optional()
							.describe(
								'VAT rate in percent, one of settings.listVatRates. Leave it out for a line without VAT, 0 is refused.',
							),
						rebate: rebate
							.optional()
							.describe(
								'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
							),
						sale_classificationid: z
							.number()
							.int()
							.optional()
							.describe(
								'Item sale classification id, only accepted when sale classification are enabled',
							),
						purchase_unit_price_vat_exclude: z
							.number()
							.min(0.0)
							.nullable()
							.optional()
							.describe(
								'Item purchase unit price vat excluded, must be less than unit price vat excluded',
							),
					}),
					z.strictObject({
						type: z
							.enum(['article'])
							.optional()
							.describe('Item type. Left out, Evoliz uses article.'),
						articleid: z.number().int().describe('Article unique identifier'),
						reference: z
							.string()
							.optional()
							.describe('Override article reference with html'),
						designation: z
							.string()
							.optional()
							.describe('Override article designation with html'),
						quantity: z
							.number()
							.optional()
							.describe(
								'Override article quantity, required when no articleid is given',
							),
						unit: z
							.string()
							.optional()
							.describe('Override article quantity unit'),
						unit_price: z
							.number()
							.min(0)
							.optional()
							.describe(
								"Price of one. Without VAT, unless prices_include_vat is true. Left out, the article's own counts.",
							),
						vat_rate: vatRate
							.nullable()
							.optional()
							.describe(
								"VAT rate in percent, one of settings.listVatRates. Left out, the article's own counts.",
							),
						rebate: rebate
							.optional()
							.describe(
								'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
							),
						sale_classificationid: z
							.number()
							.int()
							.optional()
							.describe(
								'Override article sale classification id, only accepted when sale classification are enabled',
							),
						purchase_unit_price_vat_exclude: z
							.number()
							.min(0.0)
							.nullable()
							.optional()
							.describe(
								'Override article purchase unit price, must be less than unit price vat excluded',
							),
					}),
					subTotalItemInput,
					textItemInput,
				]),
			)
			.min(1)
			.describe('Array of items to add to the invoice'),
	}),
	'invoices.deleteItem': z.strictObject({
		invoiceid: segment.describe('Progress invoice id'),
		itemid: segment.describe('Item id to delete'),
	}),
	'invoices.sendByEmail': z.strictObject({
		invoiceid: segment.describe('Invoice Id'),
		to: z
			.array(email)
			.min(1)
			.max(15)
			.describe(
				'Array of email recipients address (maximum 15), when in demo mode you are only allowed to send email to the email address of the authenticated company.',
			),
		cc: z
			.array(email)
			.max(5)
			.optional()
			.describe(
				'Array of carbon copy (Cc) email addresses (maximum 5). Ignored (forced to empty) when in demo mode.',
			),
		cci: z
			.array(email)
			.max(5)
			.optional()
			.describe(
				'Array of blind carbon copy (Cci/Bcc) email addresses (maximum 5). Ignored (forced to empty) when in demo mode.',
			),
		from: z
			.string()
			.optional()
			.describe(
				"You can select any email from your configured SMTP servers. The default sender's email is your favored SMTP address. If not set, it defaults to notification@evoliz.com",
			),
		copy: z
			.boolean()
			.optional()
			.describe('Send copy to your user email address'),
		attachment: z
			.boolean()
			.optional()
			.describe(
				'Add the PDF document as an attachment. When parameter is not set, the parameter in Evoliz app email setting is used.',
			),
		signature: z
			.boolean()
			.optional()
			.describe(
				'Send signature of your company in the email. Left out, Evoliz uses true.',
			),
		contact: z
			.strictObject({
				civility: z.string().optional().describe('Contact client civility'),
				lastname: z.string().optional().describe('Contact last name'),
				firstname: z.string().optional().describe('Contact first name'),
			})
			.optional(),
		subject: z
			.string()
			.optional()
			.describe('Subject of the email. See dynamic fields'),
		body: z
			.string()
			.optional()
			.describe('Body of the email in txt or Html. See dynamic fields'),
	}),
	'invoices.listPayments': z.strictObject({
		invoiceid: segment.describe('Invoice Id'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'invoices.addPayment': z
		.strictObject({
			invoiceid: segment.describe('Invoice Id'),
			paydate: day.describe('Payment entry date'),
			label: z.string().describe('Payment label'),
			paytypeid: z
				.number()
				.int()
				.describe(
					'Payment method id (paytypeid 13 for credit note payment is now allowed)',
				),
			amount: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Payment amount (cannot be greater than invoice left to pay). PROHIBITED when using paytypeid 13 (credit note)',
				),
			creditid: z
				.number()
				.int()
				.optional()
				.describe(
					'Credit note id. REQUIRED when paytypeid is 13, PROHIBITED otherwise. The payment amount will be automatically calculated from the credit note',
				),
			comment: z.string().optional().describe('Comments on the payment'),
		})
		.refine(
			(value) =>
				value.paytypeid === 13
					? value.creditid !== undefined && value.amount === undefined
					: value.amount !== undefined && value.creditid === undefined,
			'Give amount, or for paytypeid 13 give creditid and no amount',
		),
	'invoices.listBonusPayments': z.strictObject({
		invoiceid: segment.describe('Invoice Id'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'invoices.addBonusPayment': z.strictObject({
		invoiceid: segment.describe('Invoice Id'),
		paydate: day.describe('Payment entry date'),
		label: z.string().describe('Payment label'),
		paytypeid: z
			.number()
			.int()
			.describe(
				'Payment method id (paytypeid 13 for credit note payment is not allowed)',
			),
		amount: z
			.number()
			.min(0)
			.describe('Payment amount (cannot be greater than bonuses left to pay).'),
		comment: z.string().optional().describe('Comments on the payment'),
	}),
	'credits.get': z.strictObject({
		creditid: segment.describe('Credit Id'),
		show_items_extended: z
			.boolean()
			.default(true)
			.describe(
				'true (the default here) also gives text and subtotal lines. Evoliz leaves them out when false.',
			),
	}),
	'credits.replace': z
		.strictObject({
			creditid: segment.describe('Credit id'),
			clientid: z
				.number()
				.int()
				.describe("The client's id to attach the credit to"),
			contactid: z
				.number()
				.int()
				.optional()
				.describe("The client's contact id to address the credit to"),
			delivery_addressid: z
				.number()
				.int()
				.optional()
				.describe("The client's delivery address id to attach the credit to"),
			documentdate: day.describe('Document date'),
			execdate: day.optional().describe('Execution date of payment terms'),
			external_document_number: z
				.string()
				.nullable()
				.optional()
				.describe('External Document number, must be unique'),
			invoice_ref: z
				.string()
				.max(35)
				.nullable()
				.optional()
				.describe(
					'Previous invoice number reference. Cannot be modified when the credit is linked to an existing invoice or advance. pattern and maxLength are validated for every company.',
				),
			invoice_ref_date: day
				.nullable()
				.optional()
				.describe(
					"Previous invoice date reference. Cannot be modified when the credit is linked to an existing invoice or advance. Cannot be later than the credit's document date.",
				),
			legal_commitment_code: z
				.string()
				.max(50)
				.nullable()
				.optional()
				.describe(
					'Legal commitment (engagement) number, carried by the Factur-X on BT-13. Never mandatory here, even when the recipient requires one: the routing address endpoints (PATCH /invoices/{invoiceid}/routing-address, PATCH /credits/{creditid}/routing-address) keep the stored number when their own legal_commitment_code is omitted, and only reject a document left without one for an address that requires it.',
				),
			buyer_reference: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe(
					'Buyer reference: the reference the client asks for on its invoices (internal order number, service to charge), carried by the Factur-X on BT-10. The stored reference is returned as buyer_reference by the invoice, credit and advance endpoints.',
				),
			addressing_identifier: z
				.string()
				.max(255)
				.nullable()
				.optional()
				.describe(
					'Electronic address of the buyer (addressing line, BT-49), carried by the Factur-X generated at the save: the addressing_identifier of an active directory line of the client, as returned by the electronic-addresses endpoints or as default_addressing by the client endpoints. It is read again in the directory, which gives the routing code: an unknown or inactive line is rejected (422, invalid_addressing) and nothing is created or updated.',
				),
			object: z
				.string()
				.nullable()
				.optional()
				.describe('object on the document'),
			comment: z
				.string()
				.nullable()
				.optional()
				.describe('Comments on the credit with html'),
			additional_information: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Additional information printed at the top right of the document PDF, html allowed, never included in the Factur-X; omitting it clears the stored value',
				),
			term: z
				.strictObject({
					penalty: z
						.number()
						.optional()
						.describe('Penalty rate, prohibited if nopenalty is true'),
					nopenalty: z
						.boolean()
						.optional()
						.describe(
							'Define the display of legal mention about penalty rate on the created document (prohibited if a penalty is given)',
						),
					recovery_indemnity: z
						.boolean()
						.optional()
						.describe('Use legal mention about recovery indemnity'),
					discount_term: z
						.number()
						.optional()
						.describe('Discount rate, prohibited if no_discount_term is true'),
					no_discount_term: z
						.boolean()
						.optional()
						.describe(
							'Define the display of the no discount applicable legal mention (prohibited if a discount_term is given)',
						),
					paytermid: z.number().int().describe('Payment term identifier'),
					duedate: day
						.optional()
						.describe(
							'Payment due date, required if paytermid is 18 (Saisir une date), must be after or equal to documentdate',
						),
					paydelay: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe(
							'Payment delay in days, required if paytermid is 16 (Autre condition)',
						),
					endmonth: z
						.boolean()
						.optional()
						.describe(
							'Payment is due at the end of the month, required if paytermid is 16 (Autre condition)',
						),
					payday: z
						.number()
						.int()
						.min(0)
						.max(31)
						.optional()
						.describe(
							'Payment day, required if paytermid is 16 (Autre condition)',
						),
					paytypeid: z
						.number()
						.int()
						.optional()
						.describe('Payment type identifier'),
					bankid: z
						.number()
						.int()
						.optional()
						.describe(
							'Bank account whose IBAN and BIC are communicated to the buyer, printed on the PDF and carried by the Factur-X. Only taken into account on a bank transfer (paytypeid 2). Defaults to the company principal account when omitted. When the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique) the resulting account must carry an IBAN, otherwise the request is rejected (400).',
						),
				})
				.describe('Credit condition information'),
			vat_exoneration: z
				.union([z.number().int(), z.string()])
				.optional()
				.describe(
					"VAT exoneration reason code, only accepted when vat exoneration option is enabled on the company, must be one of the vat exoneration reasons codes. If not provided, defaults to the company's setting. On a company that enabled electronic invoicing, an invoice or a credit carrying at least one article line without vat_rate must carry this reason, otherwise the request is rejected with a 400.",
				),
			vat_exoneration_other_reason: z
				.string()
				.max(250)
				.nullable()
				.optional()
				.describe(
					'Custom vat exoneration reason, only accepted when vat_exoneration is other',
				),
			prices_include_vat: z
				.boolean()
				.optional()
				.describe(
					'true when unit_price, rebate and an amount in global_rebate include VAT, false when not. Left out, Evoliz uses false.',
				),
			global_rebate: creditRebate
				.optional()
				.describe(
					'Rebate on the whole document: the number 10 is an amount, "10%" is a percentage.',
				),
			retention: z
				.strictObject({
					percent: z
						.number()
						.optional()
						.describe(
							'Retention percent, this field is accepted only when retention option is enabled, required if retention date is given',
						),
					date: day
						.optional()
						.describe(
							'Retention date, this field is accepted only when retention option is enabled, required if retention percent is given',
						),
				})
				.optional()
				.describe('Credit retention information'),
			analyticid: z
				.number()
				.int()
				.optional()
				.describe(
					'Analytic axis id, this field is accepted only when analytic option is enabled, required if credit is checked in analytic configuration. Multiple analytics are not supported yet from the API.',
				),
			business_process: z
				.enum(['goods', 'services', 'mixed'])
				.nullable()
				.optional()
				.describe(
					'Business process type associated with the document (FR: nature des opérations). Mandatory for invoices and credits only when the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique). For such a company the request is rejected (400) when it would result in a document without a business process. A company that has not enabled the feature keeps the field optional and may leave it null.',
				),
			include_sale_general_conditions: z
				.boolean()
				.optional()
				.describe(
					'Indicate whether to include sale general conditions in the document PDF or not. Left out, Evoliz uses false.',
				),
			templateid: z.number().int().optional().describe('Template ID'),
			items: z
				.array(
					z.union([
						z.strictObject({
							type: z
								.enum(['article'])
								.optional()
								.describe('Item type. Left out, Evoliz uses article.'),
							reference: z
								.string()
								.optional()
								.describe('Item reference with html'),
							designation: z.string().describe('Item designation with html'),
							quantity: z.number().describe('Item quantity'),
							unit: z.string().optional().describe('Quantity unit'),
							unit_price: z
								.number()
								.describe(
									'Price of one. Without VAT, unless prices_include_vat is true. Give it above 0. One below 0, as credits.get shows it, is taken for the same amount.',
								),
							vat_rate: vatRate
								.nullable()
								.optional()
								.describe(
									'VAT rate in percent, one of settings.listVatRates. Leave it out for a line without VAT, 0 is refused.',
								),
							rebate: creditRebate
								.optional()
								.describe(
									'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
								),
							sale_classificationid: z
								.number()
								.int()
								.optional()
								.describe(
									'Item sale classification id, only accepted when sale classification are enabled, required if invoice is checked in classifications configuration.',
								),
							purchase_unit_price_vat_exclude: z
								.number()
								.nullable()
								.optional()
								.describe(
									'Item purchase unit price vat excluded, must be less than unit price vat excluded.',
								),
						}),
						z.strictObject({
							type: z
								.enum(['article'])
								.optional()
								.describe('Item type. Left out, Evoliz uses article.'),
							articleid: z.number().int().describe('Article unique identifier'),
							reference: z
								.string()
								.optional()
								.describe('Override article reference with html'),
							designation: z
								.string()
								.optional()
								.describe('Override article designation with html'),
							quantity: z
								.number()
								.optional()
								.describe(
									'Override article quantity, required when no articleid is given',
								),
							unit: z
								.string()
								.optional()
								.describe('Override article quantity unit'),
							unit_price: z
								.number()
								.optional()
								.describe(
									"Price of one. Without VAT, unless prices_include_vat is true. Left out, the article's own counts. Give it above 0. One below 0, as credits.get shows it, is taken for the same amount.",
								),
							vat_rate: vatRate
								.nullable()
								.optional()
								.describe(
									"VAT rate in percent, one of settings.listVatRates. Left out, the article's own counts.",
								),
							rebate: creditRebate
								.optional()
								.describe(
									'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
								),
							sale_classificationid: z
								.number()
								.int()
								.optional()
								.describe(
									'Override article sale classification id, only accepted when sale classification are enabled, required if invoice is checked in classifications configuration.',
								),
							purchase_unit_price_vat_exclude: z
								.number()
								.nullable()
								.optional()
								.describe(
									'Item purchase unit price vat excluded, must be less than unit price vat excluded.',
								),
						}),
					]),
				)
				.describe('Credit items'),
		})
		.refine(
			(value) =>
				new Set(
					value.items.flatMap((line) =>
						'unit_price' in line && line.unit_price
							? [line.unit_price > 0]
							: [],
					),
				).size < 2,
			{
				message:
					'Give all prices above 0, or all below 0 as credits.get shows them',
				path: ['items'],
			},
		),
	'credits.setTemplate': z.strictObject({
		creditid: segment.describe('Credit id'),
		templateid: z
			.number()
			.int()
			.describe(
				"Template ID to assign to the credit. Note: This field is only allowed if the company has MULTITEMPLATE enabled. The template must exist for the company and be of type 'invoice'.",
			),
	}),
	'credits.delete': z.strictObject({ creditid: segment.describe('Credit id') }),
	'credits.finalize': z.strictObject({
		creditid: segment.describe('Draft Credit Id'),
		transmit: z
			.boolean()
			.describe(
				'true sends the document to the approved platform and so to the buyer, right after it is saved. false never does. Always say which, because Evoliz follows a setting of the account when nothing is said.',
			),
	}),
	'credits.sendByEmail': z.strictObject({
		creditid: segment.describe('Credit Id'),
		to: z
			.array(email)
			.min(1)
			.max(15)
			.describe(
				'Array of email recipients address (maximum 15), when in demo mode you are only allowed to send email to the email address of the authenticated company.',
			),
		cc: z
			.array(email)
			.max(5)
			.optional()
			.describe(
				'Array of carbon copy (Cc) email addresses (maximum 5). Ignored (forced to empty) when in demo mode.',
			),
		cci: z
			.array(email)
			.max(5)
			.optional()
			.describe(
				'Array of blind carbon copy (Cci/Bcc) email addresses (maximum 5). Ignored (forced to empty) when in demo mode.',
			),
		from: z
			.string()
			.optional()
			.describe(
				"You can select any email from your configured SMTP servers. The default sender's email is your favored SMTP address. If not set, it defaults to notification@evoliz.com",
			),
		copy: z
			.boolean()
			.optional()
			.describe('Send copy to your user email address'),
		attachment: z
			.boolean()
			.optional()
			.describe(
				'Add the PDF document as an attachment. When parameter is not set, the parameter in Evoliz app email setting is used.',
			),
		signature: z
			.boolean()
			.optional()
			.describe(
				'Send signature of your company in the email. Left out, Evoliz uses true.',
			),
		contact: z
			.strictObject({
				civility: z.string().optional().describe('Contact client civility'),
				lastname: z.string().optional().describe('Contact last name'),
				firstname: z.string().optional().describe('Contact first name'),
			})
			.optional(),
		subject: z
			.string()
			.optional()
			.describe('Subject of the email. See dynamic fields'),
		body: z
			.string()
			.optional()
			.describe('Body of the email in txt or Html. See dynamic fields'),
	}),
	'advances.get': z.strictObject({
		advanceid: segment.describe('Advance Id'),
		show_items_extended: z
			.boolean()
			.default(true)
			.describe(
				'true (the default here) also gives text and subtotal lines. Evoliz leaves them out when false.',
			),
	}),
	'advances.credit': z.strictObject({
		advanceid: segment.describe('Advance Id'),
		documentdate: day
			.optional()
			.describe(
				"Credit note date (optional). If not provided, today's date is used. Must be between today and +30 days.",
			),
		transmit: z
			.boolean()
			.describe(
				'true sends the document to the approved platform and so to the buyer, right after it is saved. false never does. Always say which, because Evoliz follows a setting of the account when nothing is said.',
			),
	}),
	'banks.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		enabled: z.boolean().optional().describe('Filter active / inactive banks.'),
		search: z.string().optional().describe('Search param'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'banks.create': z.strictObject({
		label: z.string().max(100).describe('Bank label / account name'),
		'bank-name': z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe('Name of the bank the account belongs to'),
		rib: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe(
				'French bank account identifier (RIB key is validated when provided)',
			),
		iban: z
			.string()
			.max(80)
			.nullable()
			.optional()
			.describe('International Bank Account Number (free input)'),
		bic: z
			.string()
			.max(50)
			.nullable()
			.optional()
			.describe('Bank Identifier Code (free input)'),
		domiciliation: z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe('Bank domiciliation / branch'),
		'account-code': z
			.string()
			.max(20)
			.nullable()
			.optional()
			.describe(
				'Accounting account code (defaults to a unique value based on 512 when omitted)',
			),
		'journal-code': z
			.string()
			.max(200)
			.nullable()
			.optional()
			.describe(
				'Accounting journal code (defaults to a unique value based on BQ when omitted)',
			),
		balance: z.number().nullable().optional().describe('Initial bank balance'),
	}),
	'banks.get': z.strictObject({ bankid: segment.describe('Bank Id') }),
	'banks.update': z
		.strictObject({
			bankid: segment.describe('Bank Id'),
			label: z
				.string()
				.max(100)
				.optional()
				.describe('Bank label (cannot be empty when provided)'),
			'bank-name': z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe('Name of the bank the account belongs to'),
			iban: z
				.string()
				.max(80)
				.nullable()
				.optional()
				.describe('International Bank Account Number (free input)'),
			rib: z
				.string()
				.max(50)
				.nullable()
				.optional()
				.describe(
					'French bank account identifier (RIB key is validated when provided)',
				),
			bic: z
				.string()
				.max(50)
				.nullable()
				.optional()
				.describe('Bank Identifier Code (free input)'),
			domiciliation: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe('Bank domiciliation / branch'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'banks.listItems': z
		.strictObject({
			per_page: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Pagination parameter. If not specified the default value will be 15.',
				),
			purchase_affectationid: z
				.number()
				.int()
				.optional()
				.describe('Bank item purchase affectation id'),
			sale_affectationid: z
				.number()
				.int()
				.optional()
				.describe('Bank item sale affectation id'),
			bankid: z.number().int().optional().describe('Bank item bank id'),
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.optional()
				.describe(
					'Which dates to look at. Left out, Evoliz takes the default period of the account.',
				),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			matched: z
				.boolean()
				.optional()
				.describe('Bank item state of bank reconciliation'),
			movement: z
				.enum(['in', 'out'])
				.optional()
				.describe('Bank item movement (in > 0, out < 0)'),
			search: z.string().optional().describe('Search param'),
			sort_by: z
				.enum(['bank_itemid'])
				.optional()
				.describe('Sort the response by the given field.'),
			order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe(
					'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
				),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'banks.getItem': z.strictObject({
		bank_itemid: segment.describe('Bank item Id'),
	}),
	'banks.setItemLocked': z.strictObject({
		bank_itemid: segment.describe('Bank item Id'),
		locked: z.boolean().describe('Locked state'),
	}),
	'files.getDocument': z.strictObject({
		doc_type: z
			.enum([
				'buy',
				'supplier-credit',
				'cash-deposit',
				'bank_item',
				'book_entry',
				'invoice',
				'advance',
				'credit',
				'quote',
				'corder',
				'delivery',
				'article',
				'bintray',
			])
			.describe('Document name'),
		docid: segment.describe('Document Id'),
	}),
	'files.listAttachments': z.strictObject({
		doc_type: z
			.enum(['buys', 'quotes', 'invoices', 'clients'])
			.describe('Document name'),
		docid: segment.describe('Document Id'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'files.addAttachment': z.strictObject({
		doc_type: z
			.enum(['buys', 'quotes', 'invoices', 'clients'])
			.describe('Document name'),
		docid: segment.describe('Document Id'),
		file: FileInputSchema.describe(
			'The file to upload. Maximum size is 10MB and minimum size is 56B. Accepted file extensions are : pdf, gif, jpeg, png, tiff, txt, zip, rar, ods, odt, odp, odg, xls, xlsm, xslx doc, csv, ppt, pptx, docx.',
		),
	}),
	'files.getAttachment': z.strictObject({
		doc_type: z
			.enum(['buys', 'quotes', 'invoices', 'clients'])
			.describe('Document name'),
		docid: segment.describe('Document Id'),
		fileid: segment.describe('File Id'),
	}),
	'analyticAxes.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		enabled: z
			.boolean()
			.optional()
			.describe('Filter active / inactive analytics'),
		search: z.string().optional().describe('Search param'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'analyticAxes.get': z.strictObject({
		analyticid: segment.describe('Analytic Id'),
	}),
	'articles.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		enabled: z
			.boolean()
			.optional()
			.describe('Filter active / inactive articles'),
		search: z.string().optional().describe('Search param'),
		nature: z
			.enum(['product', 'service'])
			.optional()
			.describe('type of article'),
		sale_classificationid: z
			.number()
			.int()
			.optional()
			.describe('Sell classification id'),
		purchase_classificationid: z
			.number()
			.int()
			.optional()
			.describe('Purchase classification id'),
		supplierid: z.number().int().optional().describe('Supplier id'),
		reference: z.string().optional().describe('Filter articles by reference'),
		sort_by: z
			.enum(['articleid'])
			.optional()
			.describe(
				'Sort the response by the given field, if not given the collection is sorted by reference ascendantly.',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'articles.create': z.strictObject({
		reference: z
			.string()
			.describe(
				'Article reference, stored HTML-encoded (max length applies to the encoded value)',
			),
		nature: z.enum(['product', 'service']).optional().describe('Article type'),
		designation: z.string().describe('Article designation'),
		quantity: z.number().optional().describe('Article quantity'),
		weight: z.number().optional().describe('Article weight'),
		unit: z.string().optional().describe('Article quantity unit'),
		sale_classificationid: z
			.number()
			.int()
			.optional()
			.describe(
				'Article sell classification id, only accepted when sell classifications are enabled',
			),
		unit_price: z
			.number()
			.min(0)
			.optional()
			.describe(
				'Article unit price (excluding or including vat according to ttc field value or defaults to current company configuration if ttc is not filled)',
			),
		vat_rate: z.number().nullable().optional().describe('Article VAT rate'),
		ttc: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Billing option (true is incl. taxes, false is excl. taxes and null is Company billing option)',
			),
		purchase_unit_price_vat_exclude: z
			.number()
			.min(0.0)
			.optional()
			.describe(
				'Article purchase unit price, must be less than unit price vat excluded',
			),
		purchase_classificationid: z
			.number()
			.int()
			.optional()
			.describe('Article buy classification id'),
		supplierid: z.number().int().optional().describe('Linked supplier Id'),
		supplier_reference: z
			.string()
			.optional()
			.describe('Article reference from the supplier, stored HTML-encoded'),
		stock_management: z
			.boolean()
			.optional()
			.describe('Stock management for the article'),
		stocked_quantity: z
			.number()
			.optional()
			.describe('Article stocked quantity'),
		custom_fields: map
			.optional()
			.describe(
				"Your own custom fields: each name is the hash of the field's id, as it stands in the custom field settings of Evoliz and in the custom_fields of a get. Fields marked as required there are required here. Dates as 2027-06-01, yes or no as true or false.",
			),
	}),
	'articles.createMany': z.strictObject({
		items: z
			.array(articleCreateRequestInput)
			.min(1)
			.max(100)
			.describe(
				'Articles to create, 1 to 100 items, each one validated like the body of POST /articles',
			),
	}),
	'articles.get': z.strictObject({ articleid: segment.describe('Article id') }),
	'articles.update': z
		.strictObject({
			articleid: segment.describe('Article id'),
			reference: z
				.string()
				.optional()
				.describe(
					'Article reference, stored HTML-encoded (max length applies to the encoded value)',
				),
			nature: z
				.enum(['product', 'service'])
				.nullable()
				.optional()
				.describe('Article type'),
			designation: z.string().optional().describe('Article designation'),
			quantity: z.number().nullable().optional().describe('Article quantity'),
			weight: z.number().nullable().optional().describe('Article weight'),
			unit: z.string().nullable().optional().describe('Article quantity unit'),
			sale_classificationid: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe(
					'Article sell classification id, only accepted when sell classifications are enabled',
				),
			unit_price: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Article unit price (excluding or including vat according to ttc field value or defaults to current company configuration if ttc is not filled)',
				),
			vat_rate: z.number().nullable().optional().describe('Article VAT rate'),
			ttc: z
				.boolean()
				.nullable()
				.optional()
				.describe(
					'Billing option (true is incl. taxes, false is excl. taxes and null is Company billing option)',
				),
			purchase_unit_price_vat_exclude: z
				.number()
				.min(0.0)
				.nullable()
				.optional()
				.describe(
					'Article purchase unit price, must be less than unit price vat excluded',
				),
			purchase_classificationid: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Article buy classification id'),
			supplierid: z
				.number()
				.int()
				.nullable()
				.optional()
				.describe('Linked supplier Id'),
			supplier_reference: z
				.string()
				.nullable()
				.optional()
				.describe('Article reference from the supplier, stored HTML-encoded'),
			stock_management: z
				.boolean()
				.nullable()
				.optional()
				.describe('Stock management for the article'),
			stocked_quantity: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Article stocked quantity, only accepted when stock_management is given true or article stock management is true',
				),
			enabled: z
				.boolean()
				.nullable()
				.optional()
				.describe('Determines if the article is active'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'users.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		enabled: z.boolean().optional().describe('Filter active / inactive users'),
		search: z.string().optional().describe('Search param'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'users.create': z.strictObject({
		firstname: z.string().describe('User first name'),
		lastname: z.string().describe('User last name'),
		email: z.string().describe('User email address'),
		email_notification: z
			.boolean()
			.describe('Send an email notification for the user creation'),
	}),
	'users.get': z.strictObject({ userid: segment.describe('User id') }),
	'users.setEnabled': z.strictObject({
		userid: segment.describe('User id'),
		enabled: z.boolean().describe('Determines if the user is active'),
	}),
	'prospects.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		userid: z.number().int().optional().describe('Prospect’s creator ID'),
		country_iso2: z.string().optional().describe('Iso2 country code'),
		enabled: z
			.boolean()
			.optional()
			.describe('Filter active / inactive prospects'),
		search: z.string().optional().describe('Search param'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'prospects.create': z.strictObject({
		type: z
			.enum(['Particulier', 'Professionnel', 'Administration publique'])
			.describe('Prospect type'),
		name: z.string().describe('Prospect name, must be unique.'),
		activity_number: z.string().optional().describe('Prospect activity number'),
		business_number: z
			.string()
			.min(14)
			.max(14)
			.optional()
			.describe(
				'Prospect business Number (SIRET), if current user is located in FR-DOM-TOM this field can be required. For professional and public administration prospects domiciled in a French territory (FR, GP, MQ, RE) the check digit (Luhn) is verified: a 14-digit number no establishment was ever issued is rejected. Not gated on electronic invoicing: only the obligation to supply the identifiers is.',
			),
		business_identification_number: z
			.string()
			.min(9)
			.max(9)
			.optional()
			.describe(
				'Prospect business identification Number (SIREN), if current user is located in FR-DOM-TOM this field can be required. For professional and public administration prospects domiciled in a French territory (FR, GP, MQ, RE) it must be the first 9 digits of business_number (SIRET): both designate the same legal unit, and a pair that does not match is rejected. Omit it and the SIREN is derived from the SIRET instead.',
			),
		vat_number: z
			.string()
			.optional()
			.describe(
				'Prospect intra-community VAT number, if current user is located in FR-DOM-TOM this field can be required.',
			),
		address: z
			.strictObject({
				addr: z.string().optional().describe('Address line 1'),
				addr2: z.string().optional().describe('Address line 2'),
				postcode: z.string().describe('Postcode'),
				town: z.string().describe('Town'),
				iso2: z.string().min(2).max(2).describe('Country (ISO2 format)'),
			})
			.describe('Prospect address information'),
		phone: z.string().optional().describe('Prospect phone number'),
		mobile: z.string().optional().describe('Prospect mobile number'),
		fax: z.string().optional().describe('Prospect fax number'),
		website: z.string().optional().describe('Prospect website URL'),
		comment: z.string().optional().describe('Comments on this prospect'),
	}),
	'prospects.get': z.strictObject({
		prospectid: segment.describe('Prospect Id'),
	}),
	'prospects.makeClient': z.strictObject({
		prospectid: segment.describe('Prospect id'),
	}),
	'saleOrders.list': z
		.strictObject({
			per_page: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Pagination parameter. If not specified the default value will be 15.',
				),
			userid: z.number().int().optional().describe("Order's creator id"),
			clientid: z.number().int().optional().describe('Client id'),
			currency: z.string().max(3).optional().describe('ISO currency code'),
			paytypeid: z.number().int().optional().describe('Payment method id'),
			analyticid: z.number().int().optional().describe('Analytic axis id'),
			status: z
				.enum([
					'filled',
					'create',
					'sent',
					'reject',
					'accept',
					'wait',
					'delivery',
					'invoice',
					'close',
					'noinvoice',
					'nopack',
					'recovery',
					'all',
				])
				.optional()
				.describe("Order's status"),
			amount_min: z
				.number()
				.optional()
				.describe(
					'Lowest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_max: z
				.number()
				.optional()
				.describe(
					'Highest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_type: z
				.enum(['vat_include', 'vat_exclude'])
				.optional()
				.describe(
					'Set vat type to filter with amount_min and amount_max parameter. Left out, Evoliz uses vat_exclude.',
				),
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.optional()
				.describe(
					'Which dates to look at. Left out, Evoliz takes the default period of the account.',
				),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			search: z.string().optional().describe('Search parameter'),
			enabled: z
				.boolean()
				.optional()
				.describe('Filter active / inactive client orders'),
			document_number: z
				.string()
				.optional()
				.describe(
					'Filter the response by document_number, this filter performs strict comparison.',
				),
			sort_by: z
				.enum(['orderid'])
				.optional()
				.describe('Sort the response by the given field.'),
			order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe(
					'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
				),
			show_items_extended: z
				.boolean()
				.optional()
				.describe(
					'true also gives text and subtotal lines. Left out, Evoliz leaves them out.',
				),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'saleOrders.create': z.strictObject({
		clientid: z
			.number()
			.int()
			.describe("The client's id to attach the sale order to"),
		contactid: z
			.number()
			.int()
			.optional()
			.describe("The contact client's id to address the sale order to"),
		delivery_addressid: z
			.number()
			.int()
			.optional()
			.describe("The client's delivery address id to attach the sale order to"),
		documentdate: day.describe('Document date'),
		external_document_number: z
			.string()
			.nullable()
			.optional()
			.describe('External Document number, must be unique'),
		delivery_date: day.optional().describe('Delivery date of the document'),
		retract: z.boolean().optional().describe('Withdrawal period'),
		object: z.string().nullable().optional().describe('object on the document'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe('Comments on the sale order with html'),
		additional_information: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Additional information printed at the top right of the document PDF, html allowed, never included in the Factur-X',
			),
		term: z
			.strictObject({
				penalty: z
					.number()
					.optional()
					.describe('Penalty rate, prohibited if nopenalty is true'),
				nopenalty: z
					.boolean()
					.optional()
					.describe('Use legal mention about penalty rate'),
				recovery_indemnity: z
					.boolean()
					.optional()
					.describe('Use legal collection cost'),
				discount_term: z
					.number()
					.optional()
					.describe('Discount rate, prohibited if no_discount_term is true'),
				no_discount_term: z
					.boolean()
					.optional()
					.describe('No relevant discount rate'),
				paytermid: z.number().int().describe('Payment term identifier'),
				duedate: day
					.optional()
					.describe(
						'Payment due date, required if paytermid is 18 (Saisir une date), must be after or equal documentdate',
					),
				paydelay: z
					.number()
					.int()
					.optional()
					.describe(
						'Payment delay, required if paytermid is 16 (Autre condition), must be after or equal to documentdate',
					),
				endmonth: z
					.boolean()
					.optional()
					.describe(
						'Payment endmonth, required if paytermid is 16 (Autre condition)',
					),
				payday: z
					.number()
					.int()
					.min(0)
					.max(31)
					.optional()
					.describe(
						'Payment day, required if paytermid is 16 (Autre condition)',
					),
				paytypeid: z
					.number()
					.int()
					.optional()
					.describe('Payment type identifier'),
				bankid: z
					.number()
					.int()
					.optional()
					.describe(
						'Bank account whose IBAN and BIC are communicated to the buyer, printed on the PDF and carried by the Factur-X. Only taken into account on a bank transfer (paytypeid 2). Defaults to the company principal account when omitted. When the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique) the resulting account must carry an IBAN, otherwise the request is rejected (400).',
					),
			})
			.describe('Sale order condition information'),
		vat_exoneration: z
			.union([z.number().int(), z.string()])
			.optional()
			.describe(
				"VAT exoneration reason code, only accepted when vat exoneration option is enabled on the company, must be one of the vat exoneration reasons codes. If not provided, defaults to the company's setting. On a company that enabled electronic invoicing, an invoice or a credit carrying at least one article line without vat_rate must carry this reason, otherwise the request is rejected with a 400.",
			),
		vat_exoneration_other_reason: z
			.string()
			.max(250)
			.nullable()
			.optional()
			.describe(
				'Custom vat exoneration reason, only accepted when vat_exoneration is other',
			),
		prices_include_vat: z
			.boolean()
			.optional()
			.describe(
				'true when unit_price, rebate and an amount in global_rebate include VAT, false when not. Left out, Evoliz uses false.',
			),
		global_rebate: rebate
			.optional()
			.describe(
				'Rebate on the whole document: the number 10 is an amount, "10%" is a percentage.',
			),
		retention: retentionBodyInput
			.optional()
			.describe(
				'Retention information (requires retention to be enabled in company settings)',
			),
		bonuses: z
			.array(
				z.strictObject({
					label: z.string().max(80).describe('Bonus label/description'),
					amount: z.number().min(0).describe('Bonus amount'),
				}),
			)
			.max(3)
			.optional()
			.describe(
				"Post-VAT deductions (bonuses) applied to the sale order. Maximum 3 bonuses per sale order. The total sum of all bonuses amounts cannot exceed the sale order's net to pay amount (before bonuses are applied).",
			),
		analyticid: z
			.number()
			.int()
			.optional()
			.describe(
				'Analytic axis id, this field is accepted only when analytic option is enabled, required if sale order is checked in analytic configuration. Multiple analytics are not supported yet from the API.',
			),
		business_process: z
			.enum(['goods', 'services', 'mixed'])
			.nullable()
			.optional()
			.describe(
				'Business process type associated with the document (FR: nature des opérations). On creation, when the field is omitted, the default nature configured in the company settings (Evoliz: Paramètres) is applied, taking the professional or the private individual default according to the client (or, on a quote, the prospect) type.',
			),
		include_sale_general_conditions: z
			.boolean()
			.optional()
			.describe(
				'Indicate whether to include sale general conditions in the document PDF or not. Left out, Evoliz uses false.',
			),
		templateid: z.number().int().optional().describe('Template ID'),
		items: z
			.array(
				z.union([
					z.strictObject({
						type: z
							.enum(['article'])
							.optional()
							.describe('Item type. Left out, Evoliz uses article.'),
						reference: z
							.string()
							.optional()
							.describe('Item reference with html'),
						designation: z.string().describe('Item designation with html'),
						quantity: z.number().describe('Item quantity'),
						unit: z.string().optional().describe('Quantity unit'),
						unit_price: z
							.number()
							.min(0)
							.describe(
								'Price of one. Without VAT, unless prices_include_vat is true.',
							),
						vat_rate: vatRate
							.nullable()
							.optional()
							.describe(
								'VAT rate in percent, one of settings.listVatRates. Leave it out for a line without VAT, 0 is refused.',
							),
						rebate: rebate
							.optional()
							.describe(
								'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
							),
						sale_classificationid: z
							.number()
							.int()
							.optional()
							.describe(
								'Item sale classification id, only accepted when sale classification are enabled, required if sale order is checked in classifications configuration.',
							),
						purchase_unit_price_vat_exclude: z
							.number()
							.min(0.0)
							.nullable()
							.optional()
							.describe(
								'Item purchase unit price vat excluded, must be less than unit price vat excluded',
							),
					}),
					z.strictObject({
						type: z
							.enum(['article'])
							.optional()
							.describe('Item type. Left out, Evoliz uses article.'),
						articleid: z.number().int().describe('Article unique identifier'),
						reference: z
							.string()
							.optional()
							.describe('Override article reference with html'),
						designation: z
							.string()
							.optional()
							.describe('Override article designation with html'),
						quantity: z
							.number()
							.optional()
							.describe(
								'Override article quantity, required when no articleid is given',
							),
						unit: z
							.string()
							.optional()
							.describe('Override article quantity unit'),
						unit_price: z
							.number()
							.min(0)
							.optional()
							.describe(
								"Price of one. Without VAT, unless prices_include_vat is true. Left out, the article's own counts.",
							),
						vat_rate: vatRate
							.nullable()
							.optional()
							.describe(
								"VAT rate in percent, one of settings.listVatRates. Left out, the article's own counts.",
							),
						rebate: rebate
							.optional()
							.describe(
								'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
							),
						sale_classificationid: z
							.number()
							.int()
							.optional()
							.describe(
								'Override article sale classification id, only accepted when sale classification are enabled, required if sale order is checked in classifications configuration.',
							),
						purchase_unit_price_vat_exclude: z
							.number()
							.min(0.0)
							.nullable()
							.optional()
							.describe(
								'Override article purchase unit price, must be less than unit price vat excluded',
							),
					}),
					subTotalItemInput,
					textItemInput,
				]),
			)
			.describe('Sale order items'),
	}),
	'saleOrders.get': z.strictObject({
		orderid: segment.describe('Order id'),
		show_items_extended: z
			.boolean()
			.default(true)
			.describe(
				'true (the default here) also gives text and subtotal lines. Evoliz leaves them out when false.',
			),
	}),
	'saleOrders.replace': z.strictObject({
		orderid: segment.describe('Order id'),
		clientid: z
			.number()
			.int()
			.describe("The client's id to attach the sale order to"),
		contactid: z
			.number()
			.int()
			.optional()
			.describe("The contact client's id to address the sale order to"),
		documentdate: day.describe('Document date'),
		external_document_number: z
			.string()
			.nullable()
			.optional()
			.describe('External Document number, must be unique'),
		delivery_date: day.optional().describe('Delivery date of the document'),
		retract: z.boolean().optional().describe('Withdrawal period'),
		object: z.string().nullable().optional().describe('Object on the document'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe('Comments on the sale order with html'),
		additional_information: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Additional information printed at the top right of the document PDF, html allowed, never included in the Factur-X; omitting it clears the stored value',
			),
		term: z
			.strictObject({
				penalty: z
					.number()
					.optional()
					.describe('Penalty rate, prohibited if nopenalty is true'),
				nopenalty: z
					.boolean()
					.optional()
					.describe('Use legal mention about penalty rate'),
				recovery_indemnity: z
					.boolean()
					.optional()
					.describe('Use legal collection cost'),
				discount_term: z
					.number()
					.optional()
					.describe('Discount rate, prohibited if no_discount_term is true'),
				no_discount_term: z
					.boolean()
					.optional()
					.describe('No relevant discount rate'),
				paytermid: z
					.number()
					.int()
					.describe(
						'Payment term identifier, client specific term.paytermid will be used if the field is not filled',
					),
				duedate: day
					.optional()
					.describe(
						'Payment due date, required if paytermid is 18 (Saisir une date), must be after or equal documentdate',
					),
				paydelay: z
					.number()
					.int()
					.optional()
					.describe(
						'Payment delay, required if paytermid is 16 (Autre condition), must be after or equal to documentdate',
					),
				endmonth: z
					.boolean()
					.optional()
					.describe(
						'Payment endmonth, required if paytermid is 16 (Autre condition)',
					),
				payday: z
					.number()
					.int()
					.min(0)
					.max(31)
					.optional()
					.describe(
						'Payment day, required if paytermid is 16 (Autre condition)',
					),
				paytypeid: z
					.number()
					.int()
					.optional()
					.describe('Payment type identifier'),
				bankid: z
					.number()
					.int()
					.optional()
					.describe(
						'Bank account whose IBAN and BIC are communicated to the buyer, printed on the PDF and carried by the Factur-X. Only taken into account on a bank transfer (paytypeid 2). Defaults to the company principal account when omitted. When the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique) the resulting account must carry an IBAN, otherwise the request is rejected (400).',
					),
			})
			.describe('Sale order condition information'),
		prices_include_vat: z
			.boolean()
			.optional()
			.describe(
				'true when unit_price, rebate and an amount in global_rebate include VAT, false when not. Left out, Evoliz uses false.',
			),
		global_rebate: rebate
			.optional()
			.describe(
				'Rebate on the whole document: the number 10 is an amount, "10%" is a percentage.',
			),
		retention: retentionBodyInput
			.optional()
			.describe(
				'Retention information (requires retention to be enabled in company settings)',
			),
		bonuses: z
			.array(
				z.strictObject({
					label: z.string().max(80).describe('Bonus label/description'),
					amount: z.number().min(0).describe('Bonus amount'),
				}),
			)
			.max(3)
			.optional()
			.describe(
				"Post-VAT deductions (bonuses) applied to the sale order. Maximum 3 bonuses per sale order. The total sum of all bonuses amounts cannot exceed the sale order's net to pay amount (before bonuses are applied).",
			),
		analyticid: z
			.number()
			.int()
			.optional()
			.describe(
				'Analytic axis id, this field is accepted only when analytic option is enabled, required if sale order is checked in analytic configuration. Multiple analytics are not supported yet from the API.',
			),
		business_process: z
			.enum(['goods', 'services', 'mixed'])
			.nullable()
			.optional()
			.describe(
				'Business process type associated with the document (FR: nature des opérations). On creation, when the field is omitted, the default nature configured in the company settings (Evoliz: Paramètres) is applied, taking the professional or the private individual default according to the client (or, on a quote, the prospect) type.',
			),
		include_sale_general_conditions: z
			.boolean()
			.optional()
			.describe(
				'Indicate whether to include sale general conditions in the document PDF or not. Left out, Evoliz uses false.',
			),
		templateid: z.number().int().optional().describe('Template ID'),
		items: z
			.array(
				z.union([
					z.strictObject({
						type: z
							.enum(['article'])
							.optional()
							.describe('Item type. Left out, Evoliz uses article.'),
						reference: z
							.string()
							.optional()
							.describe('Item reference with html'),
						designation: z.string().describe('Item designation with html'),
						quantity: z.number().describe('Item quantity'),
						unit: z.string().optional().describe('Quantity unit'),
						unit_price: z
							.number()
							.min(0)
							.describe(
								'Price of one. Without VAT, unless prices_include_vat is true.',
							),
						vat_rate: vatRate
							.nullable()
							.optional()
							.describe(
								'VAT rate in percent, one of settings.listVatRates. Leave it out for a line without VAT, 0 is refused.',
							),
						rebate: rebate
							.optional()
							.describe(
								'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
							),
						sale_classificationid: z
							.number()
							.int()
							.optional()
							.describe(
								'Item sale classification id, only accepted when sale classification are enabled, required if sale order is checked in classifications configuration.',
							),
						purchase_unit_price_vat_exclude: z
							.number()
							.min(0.0)
							.nullable()
							.optional()
							.describe(
								'Item purchase unit price vat excluded, must be less than unit price vat excluded',
							),
					}),
					z.strictObject({
						type: z
							.enum(['article'])
							.optional()
							.describe('Item type. Left out, Evoliz uses article.'),
						articleid: z.number().int().describe('Article unique identifier'),
						reference: z
							.string()
							.optional()
							.describe('Override article reference with html'),
						designation: z
							.string()
							.optional()
							.describe('Override article designation with html'),
						quantity: z
							.number()
							.optional()
							.describe(
								'Override article quantity, required when no articleid is given',
							),
						unit: z
							.string()
							.optional()
							.describe('Override article quantity unit'),
						unit_price: z
							.number()
							.min(0)
							.optional()
							.describe(
								"Price of one. Without VAT, unless prices_include_vat is true. Left out, the article's own counts.",
							),
						vat_rate: vatRate
							.nullable()
							.optional()
							.describe(
								"VAT rate in percent, one of settings.listVatRates. Left out, the article's own counts.",
							),
						rebate: rebate
							.optional()
							.describe(
								'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
							),
						sale_classificationid: z
							.number()
							.int()
							.optional()
							.describe(
								'Override article sale classification id, only accepted when sale classification are enabled, required if sale order is checked in classifications configuration.',
							),
						purchase_unit_price_vat_exclude: z
							.number()
							.min(0.0)
							.nullable()
							.optional()
							.describe(
								'Override article purchase unit price, must be less than unit price vat excluded',
							),
					}),
					subTotalItemInput,
					textItemInput,
				]),
			)
			.describe('Sale order items'),
	}),
	'saleOrders.setTemplate': z.strictObject({
		orderid: segment.describe('Order Id'),
		templateid: z
			.number()
			.int()
			.describe(
				'Template ID to use for this sale order (requires MULTITEMPLATE enabled)',
			),
	}),
	'saleOrders.invoice': z.strictObject({
		orderid: segment.describe('Order id'),
	}),
	'saleOrders.invoiceProgress': z.strictObject({
		orderid: segment.describe('Order id'),
		body: z.union([
			z.strictObject({
				advance_deduction_mode: z
					.enum(['prorate', 'first', 'last'])
					.optional()
					.describe(
						'Required on the first progress invoice when there are advances (no fallback/default). Ignored on subsequent progress invoices where the mode is already locked.',
					),
				progress: z
					.strictObject({
						overall: z
							.number()
							.min(0)
							.max(100)
							.optional()
							.describe(
								'Cumulative progress percentage from all situation invoices of the same quote',
							),
						current: z
							.number()
							.min(0)
							.max(100)
							.optional()
							.describe(
								'Progress percentage for this specific invoice or item',
							),
					})
					.nullable()
					.describe(
						'Progress information for situation invoices (progress invoices)',
					),
				bonus_ids: z
					.array(id)
					.optional()
					.describe(
						'Array of bonus IDs from the source document to apply to this progress invoice. Each bonus can only be applied to one progress invoice. Only available when bonuses are enabled for the company.',
					),
			}),
			z.strictObject({
				advance_deduction_mode: z
					.enum(['prorate', 'first', 'last'])
					.optional()
					.describe(
						'Required on the first progress invoice when there are advances (no fallback/default). Ignored on subsequent progress invoices where the mode is already locked.',
					),
				items: z
					.array(
						z.strictObject({
							itemid: z
								.number()
								.int()
								.describe(
									'The item to progress id, unique within the request (400 when repeated).',
								),
							progress: z
								.strictObject({
									overall: z
										.number()
										.min(0)
										.max(100)
										.optional()
										.describe(
											'Cumulative progress percentage from all situation invoices of the same quote',
										),
									current: z
										.number()
										.min(0)
										.max(100)
										.optional()
										.describe(
											'Progress percentage for this specific invoice or item',
										),
								})
								.nullable()
								.optional()
								.describe(
									'Progress information for situation invoices (progress invoices)',
								),
							quantity: z
								.number()
								.optional()
								.describe(
									'The quantity of the item to invoice, up to 4 decimals. Rejected (400) when it exceeds the remaining quantity of the item (origin quantity minus the quantities already invoiced).',
								),
						}),
					)
					.describe(
						'The items to progress. Only items that are not fully invoiced are allowed, use one of the fields progress.overall, progress.current or quantity. At least one item must be provided.',
					),
				bonus_ids: z
					.array(id)
					.optional()
					.describe(
						'Array of bonus IDs from the source document to apply to this progress invoice. Each bonus can only be applied to one progress invoice. Only available when bonuses are enabled for the company.',
					),
			}),
		]),
	}),
	'saleOrders.createAdvance': z.strictObject({
		orderid: segment.describe('Sale order Id'),
		documentdate: day.describe('Document date'),
		buyer_reference: z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe(
				'Buyer reference: the reference the client asks for on its invoices (internal order number, service to charge), carried by the Factur-X on BT-10. The stored reference is returned as buyer_reference by the invoice, credit and advance endpoints.',
			),
		addressing_identifier: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'Electronic address of the buyer (addressing line, BT-49), carried by the Factur-X generated at the save: the addressing_identifier of an active directory line of the client, as returned by the electronic-addresses endpoints or as default_addressing by the client endpoints. It is read again in the directory, which gives the routing code: an unknown or inactive line is rejected (422, invalid_addressing) and nothing is created or updated.',
			),
		delivery_addressid: z
			.number()
			.int()
			.optional()
			.describe("The client's delivery address id to attach the sale order to"),
		paytypeid: z
			.number()
			.int()
			.optional()
			.describe(
				"Payment method id, defaults to the sale order's paytypeid, required when no paytypeid is set on the sale order",
			),
		bankid: z
			.number()
			.int()
			.optional()
			.describe(
				"Bank account whose IBAN and BIC are communicated to the buyer, printed on the PDF and carried by the Factur-X. Only taken into account on a bank transfer (paytypeid 2). Defaults to the sale order's bank account when omitted. When the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique) the resulting account must carry an IBAN, otherwise the request is rejected (400).",
			),
		templateid: z
			.number()
			.int()
			.optional()
			.describe(
				'The advance template Id, only allowed when multi-template is enabled in Evoliz, when not given the client or company invoice template id will be used',
			),
		comment: z.string().optional().describe('Comments on the sale order'),
		additional_information: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Additional information printed at the top right of the document PDF, html allowed, never included in the Factur-X',
			),
		include_sale_general_conditions: z
			.boolean()
			.optional()
			.describe(
				'Indicate whether to include sale general conditions in the document PDF or not, when not given the sale order value is used',
			),
		business_process: z
			.enum(['goods', 'services', 'mixed'])
			.nullable()
			.optional()
			.describe(
				'Business process type. Inherited from the source sale order when omitted, or overridden with an explicit value. When the sale order carries no business process, the default nature configured in the company settings (Evoliz: Paramètres) is applied instead.',
			),
		designation: z
			.string()
			.optional()
			.describe(
				'Advance item designation. Left out, Evoliz uses Acompte sur Commande n°{numéro de document}.',
			),
		amount: z
			.number()
			.describe(
				'Advance item amount including VAT, less than the sale order left to pay amount and greater than 0. It is split by VAT rate of the sale order lines, one advance line per rate: the amount excluding VAT of each line, which is also its unit price, is rounded to the cent and its VAT is the difference.',
			),
	}),
	'quotes.list': z
		.strictObject({
			per_page: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Pagination parameter. If not specified the default value will be 15.',
				),
			userid: z.number().int().optional().describe("Quote's creator id"),
			clientid: z
				.number()
				.int()
				.optional()
				.describe(
					"Quote's client id. Can't be used with prospectid or organization set to PROSPECT.",
				),
			prospectid: z
				.number()
				.int()
				.optional()
				.describe(
					"Quote's prospect id. Can't be used with clientid or organization set to CLIENT.",
				),
			organization: z
				.enum(['CLIENT', 'PROSPECT'])
				.optional()
				.describe("Organization's type."),
			currency: z.string().max(3).optional().describe('ISO currency code'),
			status: z
				.enum([
					'filled',
					'create',
					'sent',
					'reject',
					'wait',
					'accept',
					'corder',
					'delivery',
					'invoice',
					'close',
					'noinvoice',
					'recovery',
					'all',
				])
				.optional()
				.describe("Quote's status"),
			paytypeid: z.number().int().optional().describe('Payment method id'),
			analyticid: z.number().int().optional().describe('Analytic axis id'),
			amount_min: z
				.number()
				.optional()
				.describe(
					'Lowest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_max: z
				.number()
				.optional()
				.describe(
					'Highest total. Without VAT, unless amount_type is vat_include.',
				),
			amount_type: z
				.enum(['vat_include', 'vat_exclude'])
				.optional()
				.describe(
					'Set vat type to filter with amount_min and amount_max parameter. Left out, Evoliz uses vat_exclude.',
				),
			enabled: z
				.boolean()
				.optional()
				.describe('Filter active / inactive quotes'),
			search: z.string().optional().describe('Search parameter'),
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.optional()
				.describe(
					'Which dates to look at. Left out, Evoliz takes the default period of the account.',
				),
			date_min: day
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: day
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			sort_by: z
				.enum(['quoteid'])
				.optional()
				.describe(
					'Sort the response by the given field, if not given the collection is sorted by document_date and document_number descendantly.',
				),
			order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe(
					'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
				),
			document_number: z
				.string()
				.optional()
				.describe(
					'Filter the response by document_number, this filter performs strict comparison.',
				),
			show_items_extended: z
				.boolean()
				.optional()
				.describe(
					'true also gives text and subtotal lines. Left out, Evoliz leaves them out.',
				),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'quotes.create': z
		.strictObject({
			clientid: z
				.number()
				.int()
				.optional()
				.describe(
					"The client's id to attach the quote to (required if prospectid is not used)",
				),
			prospectid: z
				.number()
				.int()
				.optional()
				.describe(
					"The prospect's id to attach the quote to (required if clientid is not used)",
				),
			contactid: z
				.number()
				.int()
				.optional()
				.describe('The client or prospect contact id to address the quote to'),
			delivery_addressid: z
				.number()
				.int()
				.optional()
				.describe(
					"The client's delivery address id to attach the invoice to, this field can be given only with clientid",
				),
			documentdate: day.describe('Document date'),
			external_document_number: z
				.string()
				.nullable()
				.optional()
				.describe('External Document number, must be unique'),
			validity: z
				.number()
				.int()
				.optional()
				.describe('Validity duration of the document in days'),
			delivery_date: day.optional().describe('Delivery date of the document'),
			object: z
				.string()
				.nullable()
				.optional()
				.describe('object on the document'),
			comment: z
				.string()
				.nullable()
				.optional()
				.describe('Comments on the quote with html'),
			additional_information: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Additional information printed at the top right of the document PDF, html allowed, never included in the Factur-X',
				),
			term: z
				.strictObject({
					penalty: z
						.number()
						.optional()
						.describe('Penalty rate, prohibited if nopenalty is true'),
					nopenalty: z
						.boolean()
						.optional()
						.describe('Use legal mention about penalty rate'),
					recovery_indemnity: z
						.boolean()
						.optional()
						.describe('Use legal collection cost'),
					discount_term: z
						.number()
						.optional()
						.describe('Discount rate, prohibited if no_discount_term is true'),
					no_discount_term: z
						.boolean()
						.optional()
						.describe('No relevant discount rate'),
					paytermid: z.number().int().describe('Payment term identifier'),
					duedate: day
						.optional()
						.describe(
							'Payment due date, required if paytermid is 18 (Saisir une date), must be after or equal documentdate',
						),
					paydelay: z
						.number()
						.int()
						.optional()
						.describe(
							'Payment delay, required if paytermid is 16 (Autre condition), must be after or equal to documentdate',
						),
					endmonth: z
						.boolean()
						.optional()
						.describe(
							'Payment endmonth, required if paytermid is 16 (Autre condition)',
						),
					payday: z
						.number()
						.int()
						.min(0)
						.max(31)
						.optional()
						.describe(
							'Payment day, required if paytermid is 16 (Autre condition)',
						),
					paytypeid: z
						.number()
						.int()
						.optional()
						.describe('Payment type identifier'),
					bankid: z
						.number()
						.int()
						.optional()
						.describe(
							'Bank account whose IBAN and BIC are communicated to the buyer, printed on the PDF and carried by the Factur-X. Only taken into account on a bank transfer (paytypeid 2). Defaults to the company principal account when omitted. When the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique) the resulting account must carry an IBAN, otherwise the request is rejected (400).',
						),
				})
				.describe('Quote condition information'),
			vat_exoneration: z
				.union([z.number().int(), z.string()])
				.optional()
				.describe(
					"VAT exoneration reason code, only accepted when vat exoneration option is enabled on the company, must be one of the vat exoneration reasons codes. If not provided, defaults to the company's setting. On a company that enabled electronic invoicing, an invoice or a credit carrying at least one article line without vat_rate must carry this reason, otherwise the request is rejected with a 400.",
				),
			vat_exoneration_other_reason: z
				.string()
				.max(250)
				.nullable()
				.optional()
				.describe(
					'Custom vat exoneration reason, only accepted when vat_exoneration is other',
				),
			prices_include_vat: z
				.boolean()
				.optional()
				.describe(
					'true when unit_price, rebate and an amount in global_rebate include VAT, false when not. Left out, Evoliz uses false.',
				),
			global_rebate: rebate
				.optional()
				.describe(
					'Rebate on the whole document: the number 10 is an amount, "10%" is a percentage.',
				),
			retention: retentionBodyInput
				.optional()
				.describe(
					'Retention information (requires retention to be enabled in company settings)',
				),
			bonuses: z
				.array(
					z.strictObject({
						label: z.string().max(80).describe('Bonus label/description'),
						amount: z.number().min(0).describe('Bonus amount'),
					}),
				)
				.max(3)
				.optional()
				.describe(
					"Post-VAT deductions (bonuses) applied to the quote. Maximum 3 bonuses per quote. The total sum of all bonuses amounts cannot exceed the quote's net to pay amount (before bonuses are applied).",
				),
			analyticid: z
				.number()
				.int()
				.optional()
				.describe(
					'Analytic axis id, this field is accepted only when analytic option is enabled, required if quote is checked in analytic configuration. Multiple analytics are not supported yet from the API.',
				),
			business_process: z
				.enum(['goods', 'services', 'mixed'])
				.nullable()
				.optional()
				.describe(
					'Business process type associated with the document (FR: nature des opérations). On creation, when the field is omitted, the default nature configured in the company settings (Evoliz: Paramètres) is applied, taking the professional or the private individual default according to the client (or, on a quote, the prospect) type.',
				),
			include_sale_general_conditions: z
				.boolean()
				.optional()
				.describe(
					'Indicate whether to include sale general conditions in the document PDF or not. Left out, Evoliz uses false.',
				),
			templateid: z.number().int().optional().describe('Template ID'),
			items: z
				.array(
					z.union([
						z.strictObject({
							type: z
								.enum(['article'])
								.optional()
								.describe('Item type. Left out, Evoliz uses article.'),
							reference: z
								.string()
								.optional()
								.describe('Item reference with html'),
							designation: z.string().describe('Item designation with html'),
							quantity: z.number().describe('Item quantity'),
							unit: z.string().optional().describe('Quantity unit'),
							unit_price: z
								.number()
								.min(0)
								.describe(
									'Price of one. Without VAT, unless prices_include_vat is true.',
								),
							vat_rate: vatRate
								.nullable()
								.optional()
								.describe(
									'VAT rate in percent, one of settings.listVatRates. Leave it out for a line without VAT, 0 is refused.',
								),
							rebate: rebate
								.optional()
								.describe(
									'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
								),
							sale_classificationid: z
								.number()
								.int()
								.optional()
								.describe(
									'Item sale classification id, only accepted when sale classification are enabled, required if quote is checked in classifications configuration.',
								),
							purchase_unit_price_vat_exclude: z
								.number()
								.min(0.0)
								.nullable()
								.optional()
								.describe(
									'Item purchase unit price vat excluded, must be less than unit price vat excluded',
								),
						}),
						z.strictObject({
							type: z
								.enum(['article'])
								.optional()
								.describe('Item type. Left out, Evoliz uses article.'),
							articleid: z.number().int().describe('Article unique identifier'),
							reference: z
								.string()
								.optional()
								.describe('Override article reference with html'),
							designation: z
								.string()
								.optional()
								.describe('Override article designation with html'),
							quantity: z
								.number()
								.optional()
								.describe(
									'Override article quantity, required when no articleid is given',
								),
							unit: z
								.string()
								.optional()
								.describe('Override article quantity unit'),
							unit_price: z
								.number()
								.min(0)
								.optional()
								.describe(
									"Price of one. Without VAT, unless prices_include_vat is true. Left out, the article's own counts.",
								),
							vat_rate: vatRate
								.nullable()
								.optional()
								.describe(
									"VAT rate in percent, one of settings.listVatRates. Left out, the article's own counts.",
								),
							rebate: rebate
								.optional()
								.describe(
									'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
								),
							sale_classificationid: z
								.number()
								.int()
								.optional()
								.describe(
									'Override article sale classification id, only accepted when sale classification are enabled, required if quote is checked in classifications configuration.',
								),
							purchase_unit_price_vat_exclude: z
								.number()
								.min(0.0)
								.nullable()
								.optional()
								.describe(
									'Override article purchase unit price, must be less than unit price vat excluded',
								),
						}),
						subTotalItemInput,
						textItemInput,
					]),
				)
				.describe('Quote items'),
		})
		.refine(
			(value) => value.clientid !== undefined || value.prospectid !== undefined,
			'Give clientid or prospectid',
		),
	'quotes.get': z.strictObject({
		quoteid: segment.describe('Quote id'),
		show_items_extended: z
			.boolean()
			.default(true)
			.describe(
				'true (the default here) also gives text and subtotal lines. Evoliz leaves them out when false.',
			),
	}),
	'quotes.replace': z
		.strictObject({
			quoteid: segment.describe('Quote id'),
			clientid: z
				.number()
				.int()
				.optional()
				.describe(
					"The client's id to attach the quote to (required if prospectid is not used)",
				),
			prospectid: z
				.number()
				.int()
				.optional()
				.describe(
					"The prospect's id to attach the quote to (required if clientid is not used)",
				),
			contactid: z
				.number()
				.int()
				.optional()
				.describe('The client or prospect contact id to address the quote to'),
			documentdate: day.describe('Document date'),
			external_document_number: z
				.string()
				.nullable()
				.optional()
				.describe('External Document number, must be unique'),
			validity: z
				.number()
				.int()
				.optional()
				.describe('Validity duration of the document in days'),
			delivery_date: day.optional().describe('Delivery date of the document'),
			object: z
				.string()
				.nullable()
				.optional()
				.describe('object on the document'),
			comment: z
				.string()
				.nullable()
				.optional()
				.describe('Comments on the quote with html'),
			additional_information: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Additional information printed at the top right of the document PDF, html allowed, never included in the Factur-X; omitting it clears the stored value',
				),
			term: z
				.strictObject({
					penalty: z
						.number()
						.optional()
						.describe('Penalty rate, prohibited if nopenalty is true'),
					nopenalty: z
						.boolean()
						.optional()
						.describe('Use legal mention about penalty rate'),
					recovery_indemnity: z
						.boolean()
						.optional()
						.describe('Use legal collection cost'),
					discount_term: z
						.number()
						.optional()
						.describe('Discount rate, prohibited if no_discount_term is true'),
					no_discount_term: z
						.boolean()
						.optional()
						.describe('No relevant discount rate'),
					paytermid: z
						.number()
						.int()
						.optional()
						.describe('Payment term identifier'),
					duedate: day
						.optional()
						.describe(
							'Payment due date, required if paytermid is 18 (Saisir une date), must be after or equal documentdate',
						),
					paydelay: z
						.number()
						.int()
						.optional()
						.describe(
							'Payment delay, required if paytermid is 16 (Autre condition), must be after or equal to documentdate',
						),
					endmonth: z
						.boolean()
						.optional()
						.describe(
							'Payment endmonth, required if paytermid is 16 (Autre condition)',
						),
					payday: z
						.number()
						.int()
						.min(0)
						.max(31)
						.optional()
						.describe(
							'Payment day, required if paytermid is 16 (Autre condition)',
						),
					paytypeid: z
						.number()
						.int()
						.optional()
						.describe('Payment type identifier'),
					bankid: z
						.number()
						.int()
						.optional()
						.describe(
							'Bank account whose IBAN and BIC are communicated to the buyer, printed on the PDF and carried by the Factur-X. Only taken into account on a bank transfer (paytypeid 2). Defaults to the company principal account when omitted. When the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique) the resulting account must carry an IBAN, otherwise the request is rejected (400).',
						),
				})
				.describe('Quote condition information'),
			prices_include_vat: z
				.boolean()
				.optional()
				.describe(
					'true when unit_price, rebate and an amount in global_rebate include VAT, false when not. Left out, Evoliz uses false.',
				),
			global_rebate: rebate
				.optional()
				.describe(
					'Rebate on the whole document: the number 10 is an amount, "10%" is a percentage.',
				),
			retention: retentionBodyInput
				.optional()
				.describe(
					'Retention information (requires retention to be enabled in company settings)',
				),
			bonuses: z
				.array(
					z.strictObject({
						label: z.string().max(80).describe('Bonus label/description'),
						amount: z.number().min(0).describe('Bonus amount'),
					}),
				)
				.max(3)
				.optional()
				.describe(
					"Post-VAT deductions (bonuses) applied to the quote. Maximum 3 bonuses per quote. The total sum of all bonuses amounts cannot exceed the quote's net to pay amount (before bonuses are applied).",
				),
			analyticid: z
				.number()
				.int()
				.optional()
				.describe(
					'Analytic axis id, this field is accepted only when the analytic option is enabled, required if quote is checked in analytic configuration and not defined in the quote. Nullable if quote is not checked in analytic configuration. Multiple analytics are not supported yet from the API.',
				),
			business_process: z
				.enum(['goods', 'services', 'mixed'])
				.nullable()
				.optional()
				.describe(
					'Business process type associated with the document (FR: nature des opérations). On creation, when the field is omitted, the default nature configured in the company settings (Evoliz: Paramètres) is applied, taking the professional or the private individual default according to the client (or, on a quote, the prospect) type.',
				),
			include_sale_general_conditions: z
				.boolean()
				.optional()
				.describe(
					'Indicate whether to include sale general conditions in the document PDF or not. Left out, Evoliz uses false.',
				),
			templateid: z.number().int().optional().describe('Template ID'),
			items: z
				.array(
					z.union([
						z.strictObject({
							type: z
								.enum(['article'])
								.optional()
								.describe('Item type. Left out, Evoliz uses article.'),
							reference: z
								.string()
								.optional()
								.describe('Item reference with html'),
							designation: z.string().describe('Item designation with html'),
							quantity: z.number().describe('Item quantity'),
							unit: z.string().optional().describe('Quantity unit'),
							unit_price: z
								.number()
								.min(0)
								.describe(
									'Price of one. Without VAT, unless prices_include_vat is true.',
								),
							vat_rate: vatRate
								.nullable()
								.optional()
								.describe(
									'VAT rate in percent, one of settings.listVatRates. Leave it out for a line without VAT, 0 is refused.',
								),
							rebate: rebate
								.optional()
								.describe(
									'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
								),
							sale_classificationid: z
								.number()
								.int()
								.optional()
								.describe(
									'Item sale classification id, only accepted when sale classification are enabled, required if quote is checked in classifications configuration.',
								),
							purchase_unit_price_vat_exclude: z
								.number()
								.min(0.0)
								.nullable()
								.optional()
								.describe(
									'Item purchase unit price vat excluded, must be less than unit price vat excluded',
								),
						}),
						z.strictObject({
							type: z
								.enum(['article'])
								.optional()
								.describe('Item type. Left out, Evoliz uses article.'),
							articleid: z.number().int().describe('Article unique identifier'),
							reference: z
								.string()
								.optional()
								.describe('Override article reference with html'),
							designation: z
								.string()
								.optional()
								.describe('Override article designation with html'),
							quantity: z
								.number()
								.optional()
								.describe(
									'Override article quantity, required when no articleid is given',
								),
							unit: z
								.string()
								.optional()
								.describe('Override article quantity unit'),
							unit_price: z
								.number()
								.min(0)
								.optional()
								.describe(
									"Price of one. Without VAT, unless prices_include_vat is true. Left out, the article's own counts.",
								),
							vat_rate: vatRate
								.nullable()
								.optional()
								.describe(
									"VAT rate in percent, one of settings.listVatRates. Left out, the article's own counts.",
								),
							rebate: rebate
								.optional()
								.describe(
									'Rebate on the line: the number 10 is an amount, "10%" is a percentage.',
								),
							sale_classificationid: z
								.number()
								.int()
								.optional()
								.describe(
									'Override article sale classification id, only accepted when sale classification are enabled, required if quote is checked in classifications configuration.',
								),
							purchase_unit_price_vat_exclude: z
								.number()
								.min(0.0)
								.nullable()
								.optional()
								.describe(
									'Override article purchase unit price, must be less than unit price vat excluded',
								),
						}),
						subTotalItemInput,
						textItemInput,
					]),
				)
				.describe('Quote items'),
		})
		.refine(
			(value) => value.clientid !== undefined || value.prospectid !== undefined,
			'Give clientid or prospectid',
		),
	'quotes.setTemplate': z.strictObject({
		quoteid: segment.describe('Quote id'),
		templateid: z
			.number()
			.int()
			.describe(
				"Template ID to assign to the quote. Note: This field is only allowed if the company has MULTITEMPLATE enabled. The template must exist for the company and be of type 'quote'.",
			),
	}),
	'quotes.delete': z.strictObject({ quoteid: segment.describe('Quote Id') }),
	'quotes.invoice': z.strictObject({ quoteid: segment.describe('Quote id') }),
	'quotes.invoiceProgress': z.strictObject({
		quoteid: segment.describe('Quote id'),
		body: z.union([
			z.strictObject({
				advance_deduction_mode: z
					.enum(['prorate', 'first', 'last'])
					.optional()
					.describe(
						'Required on the first progress invoice when there are advances (no fallback/default). Ignored on subsequent progress invoices where the mode is already locked.',
					),
				progress: z
					.strictObject({
						overall: z
							.number()
							.min(0)
							.max(100)
							.optional()
							.describe(
								'Cumulative progress percentage from all situation invoices of the same quote',
							),
						current: z
							.number()
							.min(0)
							.max(100)
							.optional()
							.describe(
								'Progress percentage for this specific invoice or item',
							),
					})
					.nullable()
					.describe(
						'Progress information for situation invoices (progress invoices)',
					),
				bonus_ids: z
					.array(id)
					.optional()
					.describe(
						'Array of bonus IDs from the source document to apply to this progress invoice. Each bonus can only be applied to one progress invoice. Only available when bonuses are enabled for the company.',
					),
			}),
			z.strictObject({
				advance_deduction_mode: z
					.enum(['prorate', 'first', 'last'])
					.optional()
					.describe(
						'Required on the first progress invoice when there are advances (no fallback/default). Ignored on subsequent progress invoices where the mode is already locked.',
					),
				items: z
					.array(
						z.strictObject({
							itemid: z
								.number()
								.int()
								.describe(
									'The item to progress id, unique within the request (400 when repeated).',
								),
							progress: z
								.strictObject({
									overall: z
										.number()
										.min(0)
										.max(100)
										.optional()
										.describe(
											'Cumulative progress percentage from all situation invoices of the same quote',
										),
									current: z
										.number()
										.min(0)
										.max(100)
										.optional()
										.describe(
											'Progress percentage for this specific invoice or item',
										),
								})
								.nullable()
								.optional()
								.describe(
									'Progress information for situation invoices (progress invoices)',
								),
							quantity: z
								.number()
								.optional()
								.describe(
									'The quantity of the item to invoice, up to 4 decimals. Rejected (400) when it exceeds the remaining quantity of the item (origin quantity minus the quantities already invoiced).',
								),
						}),
					)
					.describe(
						'The items to progress. Only items that are not fully invoiced are allowed, use one of the fields progress.overall, progress.current or quantity. At least one item must be provided.',
					),
				bonus_ids: z
					.array(id)
					.optional()
					.describe(
						'Array of bonus IDs from the source document to apply to this progress invoice. Each bonus can only be applied to one progress invoice. Only available when bonuses are enabled for the company.',
					),
			}),
		]),
	}),
	'quotes.createAdvance': z.strictObject({
		quoteid: segment.describe('Quote Id'),
		documentdate: day.describe('Document date'),
		buyer_reference: z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe(
				'Buyer reference: the reference the client asks for on its invoices (internal order number, service to charge), carried by the Factur-X on BT-10. The stored reference is returned as buyer_reference by the invoice, credit and advance endpoints.',
			),
		addressing_identifier: z
			.string()
			.max(255)
			.nullable()
			.optional()
			.describe(
				'Electronic address of the buyer (addressing line, BT-49), carried by the Factur-X generated at the save: the addressing_identifier of an active directory line of the client, as returned by the electronic-addresses endpoints or as default_addressing by the client endpoints. It is read again in the directory, which gives the routing code: an unknown or inactive line is rejected (422, invalid_addressing) and nothing is created or updated.',
			),
		delivery_addressid: z
			.number()
			.int()
			.optional()
			.describe("The client's delivery address id to attach the advance to"),
		paytypeid: z
			.number()
			.int()
			.optional()
			.describe(
				"Payment method id, defaults to the quote's paytypeid, required when no paytypeid is set on the quote",
			),
		bankid: z
			.number()
			.int()
			.optional()
			.describe(
				"Bank account whose IBAN and BIC are communicated to the buyer, printed on the PDF and carried by the Factur-X. Only taken into account on a bank transfer (paytypeid 2). Defaults to the quote's bank account when omitted. When the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique) the resulting account must carry an IBAN, otherwise the request is rejected (400).",
			),
		templateid: z
			.number()
			.int()
			.optional()
			.describe(
				'The advance template Id, only allowed when multi-template is enabled in Evoliz, when not given the client or company invoice template id will be used',
			),
		comment: z.string().optional().describe('Comments on the advance'),
		additional_information: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Additional information printed at the top right of the document PDF, html allowed, never included in the Factur-X',
			),
		include_sale_general_conditions: z
			.boolean()
			.optional()
			.describe(
				'Indicate whether to include sale general conditions in the document PDF or not, when not given the quote value is used',
			),
		business_process: z
			.enum(['goods', 'services', 'mixed'])
			.nullable()
			.optional()
			.describe(
				'Business process type. Inherited from the source quote when omitted, or overridden with an explicit value. When the quote carries no business process, the default nature configured in the company settings (Evoliz: Paramètres) is applied instead.',
			),
		designation: z
			.string()
			.optional()
			.describe(
				'Advance item designation. Left out, Evoliz uses Acompte sur Devis n°{numéro de devis}.',
			),
		amount: z
			.number()
			.describe(
				'Advance item amount including VAT, less than the quote left to pay amount and greater than 0. It is split by VAT rate of the quote lines, one advance line per rate: the amount excluding VAT of each line, which is also its unit price, is rounded to the cent and its VAT is the difference.',
			),
	}),
	'quotes.sendByEmail': z.strictObject({
		quoteid: segment.describe('Quote Id'),
		to: z
			.array(email)
			.min(1)
			.max(15)
			.describe(
				'Array of email recipients address (maximum 15), when in demo mode you are only allowed to send email to the email address of the authenticated company.',
			),
		cc: z
			.array(email)
			.max(5)
			.optional()
			.describe(
				'Array of carbon copy (Cc) email addresses (maximum 5). Ignored (forced to empty) when in demo mode.',
			),
		cci: z
			.array(email)
			.max(5)
			.optional()
			.describe(
				'Array of blind carbon copy (Cci/Bcc) email addresses (maximum 5). Ignored (forced to empty) when in demo mode.',
			),
		from: z
			.string()
			.optional()
			.describe(
				"You can select any email from your configured SMTP servers. The default sender's email is your favored SMTP address. If not set, it defaults to notification@evoliz.com",
			),
		copy: z
			.boolean()
			.optional()
			.describe('Send copy to your user email address'),
		attachment: z
			.boolean()
			.optional()
			.describe(
				'Add the PDF document as an attachment. When parameter is not set, the parameter in Evoliz app email setting is used.',
			),
		signature: z
			.boolean()
			.optional()
			.describe(
				'Send signature of your company in the email. Left out, Evoliz uses true.',
			),
		contact: z
			.strictObject({
				civility: z.string().optional().describe('Contact client civility'),
				lastname: z.string().optional().describe('Contact last name'),
				firstname: z.string().optional().describe('Contact first name'),
			})
			.optional(),
		subject: z
			.string()
			.optional()
			.describe('Subject of the email. See dynamic fields'),
		body: z
			.string()
			.optional()
			.describe('Body of the email in txt or Html. See dynamic fields'),
	}),
	'deliveries.get': z.strictObject({
		deliveryid: segment.describe('Delivery id'),
		show_items_extended: z
			.boolean()
			.default(true)
			.describe(
				'true (the default here) also gives text and subtotal lines. Evoliz leaves them out when false.',
			),
	}),
	'deliveries.replace': z.strictObject({
		deliveryid: segment.describe('Delivery id'),
		clientid: z
			.number()
			.int()
			.describe("The client's id to attach the delivery to"),
		contactid: z
			.number()
			.int()
			.optional()
			.describe("The client's contact id to address the delivery to"),
		delivery_addressid: z
			.number()
			.int()
			.optional()
			.describe("The client's delivery address id to attach the delivery to"),
		documentdate: day.describe('Document date'),
		external_document_number: z
			.string()
			.nullable()
			.optional()
			.describe('External Document number, must be unique'),
		object: z.string().nullable().optional().describe('object on the document'),
		comment: z
			.string()
			.nullable()
			.optional()
			.describe('Comments on the delivery with html'),
		additional_information: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Additional information printed at the top right of the document PDF, html allowed, never included in the Factur-X; omitting it clears the stored value',
			),
		term: z
			.strictObject({
				paytermid: z.number().int().describe('Payment term identifier'),
				duedate: day
					.optional()
					.describe(
						'Payment due date, required if paytermid is 18 (Saisir une date), must be after or equal to documentdate',
					),
				paydelay: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe(
						'Payment delay in days, required if paytermid is 16 (Autre condition)',
					),
				endmonth: z
					.boolean()
					.optional()
					.describe(
						'Payment is due at the end of the month, required if paytermid is 16 (Autre condition)',
					),
				payday: z
					.number()
					.int()
					.min(0)
					.max(31)
					.optional()
					.describe(
						'Payment day, required if paytermid is 16 (Autre condition)',
					),
				paytypeid: z
					.number()
					.int()
					.optional()
					.describe('Payment type identifier'),
				bankid: z
					.number()
					.int()
					.optional()
					.describe(
						'Bank account whose IBAN and BIC are communicated to the buyer, printed on the PDF and carried by the Factur-X. Only taken into account on a bank transfer (paytypeid 2). Defaults to the company principal account when omitted. When the company has enabled electronic invoicing (Evoliz: Paramètres > Comptabilité > Facturation électronique) the resulting account must carry an IBAN, otherwise the request is rejected (400).',
					),
				recovery_indemnity: z
					.boolean()
					.optional()
					.describe('Use legal mention about recovery indemnity'),
			})
			.describe('Delivery condition information'),
		prices_include_vat: z
			.boolean()
			.optional()
			.describe(
				'true when unit_price includes VAT, false when not. Left out, Evoliz uses false.',
			),
		analyticid: z
			.number()
			.int()
			.optional()
			.describe(
				'Analytic axis id, this field is accepted only when analytic option is enabled.',
			),
		business_process: z
			.enum(['goods', 'services', 'mixed'])
			.nullable()
			.optional()
			.describe(
				'Business process type associated with the document (FR: nature des opérations). On creation, when the field is omitted, the default nature configured in the company settings (Evoliz: Paramètres) is applied, taking the professional or the private individual default according to the client (or, on a quote, the prospect) type.',
			),
		include_sale_general_conditions: z
			.boolean()
			.optional()
			.describe(
				'Indicate whether to include sale general conditions in the document PDF or not. Left out, Evoliz uses false.',
			),
		templateid: z.number().int().optional().describe('Template ID'),
		number_packages: z
			.number()
			.min(0)
			.nullable()
			.optional()
			.describe('Number of packages (QTYPACK)'),
		shipping_info: z
			.string()
			.nullable()
			.optional()
			.describe('Shipping information'),
		items: z
			.array(
				z.union([
					z.strictObject({
						type: z.enum(['article']),
						reference: z.string().optional().describe('Article reference'),
						designation: z.string().optional().describe('Article designation'),
						quantity: z.number().describe('Quantity'),
						unit: z.string().optional().describe('Unit code'),
						unit_price: z
							.number()
							.min(0)
							.describe(
								'Price of one. Without VAT, unless prices_include_vat is true.',
							),
						weight: z
							.number()
							.nullable()
							.optional()
							.describe('Weight per unit (optional)'),
					}),
					z.strictObject({
						type: z.enum(['article']),
						articleid: z.number().int().describe('Article ID to link to'),
						quantity: z.number().describe('Quantity'),
						reference: z
							.string()
							.optional()
							.describe(
								'Article reference (optional, overrides article reference)',
							),
						designation: z
							.string()
							.optional()
							.describe(
								'Article designation (optional, overrides article designation)',
							),
						unit: z
							.string()
							.optional()
							.describe('Unit code (optional, overrides article unit)'),
						unit_price: z
							.number()
							.min(0)
							.optional()
							.describe(
								"Price of one. Without VAT, unless prices_include_vat is true. Left out, the article's own counts.",
							),
						weight: z
							.number()
							.nullable()
							.optional()
							.describe('Weight per unit (optional, overrides article weight)'),
					}),
					textItemInput,
				]),
			)
			.describe('Delivery items'),
	}),
	'deliveries.delete': z.strictObject({
		deliveryid: segment.describe('Delivery id'),
	}),
	'deliveries.invoice': z.strictObject({
		deliveryid: segment.describe('Delivery id'),
	}),
	'deliveries.sendByEmail': z.strictObject({
		deliveryid: segment.describe('Delivery Id'),
		to: z
			.array(email)
			.min(1)
			.max(15)
			.describe(
				'Array of email recipients address (maximum 15), when in demo mode you are only allowed to send email to the email address of the authenticated company.',
			),
		cc: z
			.array(email)
			.max(5)
			.optional()
			.describe(
				'Array of carbon copy (Cc) email addresses (maximum 5). Ignored (forced to empty) when in demo mode.',
			),
		cci: z
			.array(email)
			.max(5)
			.optional()
			.describe(
				'Array of blind carbon copy (Cci/Bcc) email addresses (maximum 5). Ignored (forced to empty) when in demo mode.',
			),
		from: z
			.string()
			.optional()
			.describe(
				"You can select any email from your configured SMTP servers. The default sender's email is your favored SMTP address. If not set, it defaults to notification@evoliz.com",
			),
		copy: z
			.boolean()
			.optional()
			.describe('Send copy to your user email address'),
		attachment: z
			.boolean()
			.optional()
			.describe(
				'Add the PDF document as an attachment. When parameter is not set, the parameter in Evoliz app email setting is used.',
			),
		signature: z
			.boolean()
			.optional()
			.describe(
				'Send signature of your company in the email. Left out, Evoliz uses true.',
			),
		contact: z
			.strictObject({
				civility: z.string().optional().describe('Contact client civility'),
				lastname: z.string().optional().describe('Contact last name'),
				firstname: z.string().optional().describe('Contact first name'),
			})
			.optional(),
		subject: z
			.string()
			.optional()
			.describe('Subject of the email. See dynamic fields'),
		body: z
			.string()
			.optional()
			.describe('Body of the email in txt or Html. See dynamic fields'),
	}),
	'deliveries.setTemplate': z.strictObject({
		deliveryid: segment.describe('Delivery id'),
		templateid: z
			.number()
			.int()
			.describe(
				"Template ID to assign to the delivery. Note: This field is only allowed if the company has MULTITEMPLATE enabled. The template must exist for the company and be of type 'delivery'.",
			),
	}),
	'accounts.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		search: z.string().optional().describe('Search param'),
		sort_by: z
			.enum(['accountid'])
			.optional()
			.describe('Sort the response by the given field.'),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'accounts.create': z.strictObject({
		code: z.string().describe('Account code'),
		label: z.string().describe('Account label'),
	}),
	'accounts.get': z.strictObject({
		accountid: segment.describe('Accounting account Id'),
	}),
	'accounts.update': z
		.strictObject({
			accountid: segment.describe('Accounting account Id'),
			code: z
				.string()
				.max(50)
				.optional()
				.describe('Account number (unique per company)'),
			label: z.string().max(250).optional().describe('Account label'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'accounts.delete': z.strictObject({
		accountid: segment.describe('Accounting account Id'),
	}),
	'integrations.getInqom': z.strictObject({}),
	'settings.listPaymentTypes': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'settings.getPaymentType': z.strictObject({
		paytypeid: segment.describe('Payment type id'),
	}),
	'settings.listUnitCodes': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'settings.getUnitCode': z.strictObject({
		unitcodeid: segment.describe('Unit code id'),
	}),
	'settings.listVatRates': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'settings.enableVatRate': z.strictObject({
		rate: z
			.number()
			.describe(
				"VAT rate to activate, must match an existing rate in Evoliz's catalog",
			),
		accountid: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Id of the accounting account to link with this rate'),
	}),
	'settings.getVatRate': z.strictObject({
		vatid: segment.describe('Var rate Id'),
	}),
	'settings.disableVatRate': z.strictObject({
		vatid: segment.describe('Vat rate Id'),
	}),
	'settings.listAvailableVatRates': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'settings.listPaymentTerms': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'settings.getPaymentTerm': z.strictObject({
		paytermid: segment.describe('Payment term Id'),
	}),
	'events.list': z
		.strictObject({
			userid: z.number().int().optional().describe("Event's creator ID"),
			action: z
				.enum([
					'accept',
					'bintray_create',
					'create',
					'delete',
					'disable',
					'filled',
					'invoice',
					'match',
					'reactivate',
					'reject',
					'sent',
					'update',
				])
				.optional()
				.describe('Event action'),
			element_type: z
				.enum([
					'advance',
					'buy',
					'client',
					'contact_client',
					'contact_prospect',
					'corder',
					'credit',
					'delivery',
					'invoice',
					'payment',
					'prospect',
					'quote',
				])
				.optional()
				.describe('Element type where the event occured'),
			per_page: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Pagination parameter. If not specified the default value will be 15.',
				),
			period: z
				.enum([
					'lastmonth',
					'currentmonth',
					'last3months',
					'last6months',
					'currentyear',
					'lastyear',
					'fiscalyear',
					'lastfiscalyear',
					'vatperiod',
					'custom',
				])
				.optional()
				.describe(
					'Which dates to look at. Left out, Evoliz takes the default period of the account.',
				),
			date_min: z
				.string()
				.optional()
				.describe('First day. It needs date_max and period custom.'),
			date_max: z
				.string()
				.optional()
				.describe('Last day. It needs date_min and period custom.'),
			latest_per_document: z
				.boolean()
				.optional()
				.describe(
					'If set to 1, only the most recent event per document is returned (instead of the full history within the period).',
				),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe(
					'Page to read, from 1. meta.last_page in the reply is the last one.',
				),
		})
		.refine(
			(value) =>
				value.period === 'custom'
					? value.date_min !== undefined && value.date_max !== undefined
					: value.date_min === undefined && value.date_max === undefined,
			'date_min and date_max go together, with period custom',
		),
	'events.get': z.strictObject({ eventid: segment.describe('Event Id') }),
	'settings.getDocumentNumbers': z.strictObject({
		documentType: z
			.enum([
				'invoice',
				'quote',
				'credit',
				'delivery',
				'sale-order',
				'buy',
				'supplier-credit',
			])
			.describe('Document type'),
	}),
	'settings.setDocumentNumbers': z
		.strictObject({
			documentType: z
				.enum([
					'invoice',
					'quote',
					'credit',
					'delivery',
					'sale-order',
					'buy',
					'supplier-credit',
				])
				.describe('Document type'),
			prefix: z
				.string()
				.max(3)
				.optional()
				.describe(
					'The prefix for the document number. Only letters, numbers, hyphens (-), plus signs (+), and underscores (_) are allowed.',
				),
			year_separator: z
				.enum(['-', '_', '+'])
				.optional()
				.describe(
					'The separator for the year in the document number. Only hyphen (-), underscore (_) and plus sign (+) are allowed.',
				),
			month_separator: z
				.enum(['-', '_', '+'])
				.optional()
				.describe(
					'The separator for the month in the document number. Only hyphen (-), underscore (_) and plus sign (+) are allowed.',
				),
			counter: z
				.number()
				.int()
				.optional()
				.describe('The starting counter for the document number.'),
			length: z
				.number()
				.int()
				.min(1)
				.max(30)
				.optional()
				.describe('The total length of the document number.'),
			mode: z
				.enum(['a', 'r', 'n'])
				.optional()
				.describe(
					'The mode of the document number generation (monthly, yearly..). See Document numbers modes list for details',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'documentTemplates.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		type: z
			.enum([
				'invoice',
				'quote',
				'corder',
				'delivery',
				'porder',
				'receipt',
				'recovery',
				'checks',
				'certificatetax',
			])
			.optional()
			.describe('Filter templates by document type'),
		search: z.string().optional().describe('Search parameter'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'documentTemplates.get': z.strictObject({
		templateid: segment.describe('Template Id'),
	}),
	'suppliers.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		country_iso2: z.string().optional().describe('Iso2 country code'),
		enabled: z
			.boolean()
			.optional()
			.describe('Filter active / inactive suppliers'),
		search: z.string().optional().describe('Search param'),
		code: z
			.string()
			.optional()
			.describe('Filter suppliers with supplier code identifier'),
		sort_by: z
			.enum(['supplierid'])
			.optional()
			.describe(
				'Sort the response by the given field, if not given the collection is sorted by name ascendantly.',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'suppliers.create': z.strictObject({
		name: z.string().describe('Supplier name'),
		code: z
			.string()
			.optional()
			.describe(
				'Supplier code, if not filled it will be automatically generated',
			),
		legalform: z.string().optional().describe('Supplier legal form'),
		activity_number: z.string().optional().describe('Supplier activity number'),
		business_number: z
			.string()
			.optional()
			.describe('Supplier business Number (SIRET).'),
		vat_number: z
			.string()
			.optional()
			.describe('Supplier intra-community VAT number'),
		address: z
			.strictObject({
				addr: z.string().optional().describe('Address line 1'),
				addr2: z.string().optional().describe('Address line 2'),
				postcode: z.string().optional().describe('Postcode'),
				town: z.string().optional().describe('Town'),
				iso2: z
					.string()
					.min(2)
					.max(2)
					.optional()
					.describe('Country (ISO2 format)'),
			})
			.optional()
			.describe('Supplier address information'),
		phone: z.string().optional().describe('Supplier phone number'),
		mobile: z.string().optional().describe('Supplier mobile number'),
		fax: z.string().optional().describe('Supplier fax number'),
		website: z.string().optional().describe('Supplier website URL'),
		default_values: z
			.strictObject({
				paytermid: z
					.number()
					.int()
					.optional()
					.describe('Payment term identifier'),
				paytypeid: z
					.number()
					.int()
					.optional()
					.describe('Payment type identifier'),
				analyticid: z
					.number()
					.int()
					.optional()
					.describe(
						'Analytic axis id, this field is accepted only when analytic option is enabled',
					),
			})
			.optional()
			.describe('Specific document conditions for the current supplier'),
		comment: z.string().optional().describe('Comments on this supplier'),
		purchase_classifications: z
			.array(z.number().int())
			.optional()
			.describe('Supplier default purchase classifications'),
	}),
	'suppliers.createWithBankDetails': z
		.strictObject({
			name: z.string().describe('Supplier name'),
			code: z
				.string()
				.optional()
				.describe(
					'Supplier code, if not filled it will be automatically generated',
				),
			legalform: z.string().optional().describe('Supplier legal form'),
			activity_number: z
				.string()
				.optional()
				.describe('Supplier activity number'),
			business_number: z
				.string()
				.optional()
				.describe('Supplier business Number (SIRET).'),
			vat_number: z
				.string()
				.optional()
				.describe('Supplier intra-community VAT number'),
			bank_information: supplierBankInformationInput.describe(
				'Supplier bank information',
			),
			address: z
				.strictObject({
					addr: z.string().optional().describe('Address line 1'),
					addr2: z.string().optional().describe('Address line 2'),
					postcode: z.string().optional().describe('Postcode'),
					town: z.string().optional().describe('Town'),
					iso2: z
						.string()
						.min(2)
						.max(2)
						.optional()
						.describe('Country (ISO2 format)'),
				})
				.optional()
				.describe('Supplier address information'),
			phone: z.string().optional().describe('Supplier phone number'),
			mobile: z.string().optional().describe('Supplier mobile number'),
			fax: z.string().optional().describe('Supplier fax number'),
			website: z.string().optional().describe('Supplier website URL'),
			default_values: z
				.strictObject({
					paytermid: z
						.number()
						.int()
						.optional()
						.describe('Payment term identifier'),
					paytypeid: z
						.number()
						.int()
						.optional()
						.describe('Payment type identifier'),
					analyticid: z
						.number()
						.int()
						.optional()
						.describe(
							'Analytic axis id, this field is accepted only when analytic option is enabled',
						),
				})
				.optional()
				.describe('Specific document conditions for the current supplier'),
			comment: z.string().optional().describe('Comments on this supplier'),
			purchase_classifications: z
				.array(z.number().int())
				.optional()
				.describe('Supplier default purchase classifications'),
		})
		.refine(
			(value) => Object.values(value.bank_information).some((part) => part),
			{ message: 'Give the bank details', path: ['bank_information'] },
		),
	'suppliers.get': z.strictObject({
		supplierid: segment.describe('Supplier Id'),
	}),
	'supplierContacts.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		supplierid: z.number().int().optional().describe('Linked supplier ID'),
		enabled: z
			.boolean()
			.optional()
			.describe('Filter active / inactive supplier contacts'),
		consent: z
			.enum(['without', 'unauthorized', 'authorized'])
			.optional()
			.describe('Filter contacts by their consent information'),
		email: email.optional().describe('Filter contacts with email address'),
		sort_by: z
			.enum(['contactid'])
			.optional()
			.describe(
				'Sort the response by the given field. If not given, the collection is sorted by lastname ascendantly.',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Precise the sort direction. If given, the sort_by parameter is required. Sort order: asc - Ascending desc - Descending. Left out, Evoliz uses asc.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'supplierContacts.create': z.strictObject({
		supplierid: z
			.number()
			.int()
			.describe(
				"The supplier's id to attach the contact to, must be an enabled supplier of the company",
			),
		civility: z.string().optional().describe('Contact client civility'),
		lastname: z.string().describe('Contact last name'),
		firstname: z.string().optional().describe('Contact first name'),
		profil: z.string().optional().describe('Contact profil'),
		email: email.nullable().optional().describe('Contact email'),
		label_tel_primary: z
			.string()
			.optional()
			.describe(
				'What the number is for: Assistant(e), Tel Bureau, Tel Bureau 2, Télécopie (bureau), Télécopie (domicile), Portable, Domicile, Domicile 2, Principal, Secondaire, Autre 1, Autre 2. The number of one of these works too, such as 6 for Portable.',
			),
		tel_primary: z
			.string()
			.optional()
			.describe(
				'Primary phone number, required when label_tel_primary is present',
			),
		label_tel_secondary: z
			.string()
			.optional()
			.describe(
				'What the number is for: Assistant(e), Tel Bureau, Tel Bureau 2, Télécopie (bureau), Télécopie (domicile), Portable, Domicile, Domicile 2, Principal, Secondaire, Autre 1, Autre 2. The number of one of these works too, such as 6 for Portable.',
			),
		tel_secondary: z
			.string()
			.optional()
			.describe(
				'Secondary phone number, required when label_tel_secondary is present',
			),
		label_tel_tertiary: z
			.string()
			.optional()
			.describe(
				'What the number is for: Assistant(e), Tel Bureau, Tel Bureau 2, Télécopie (bureau), Télécopie (domicile), Portable, Domicile, Domicile 2, Principal, Secondaire, Autre 1, Autre 2. The number of one of these works too, such as 6 for Portable.',
			),
		tel_tertiary: z
			.string()
			.optional()
			.describe(
				'Tertiary phone number, required when label_tel_tertiary is present',
			),
	}),
	'supplierContacts.get': z.strictObject({
		contactid: segment.describe('Contact Id'),
	}),
	'supplierContacts.update': z
		.strictObject({
			contactid: segment.describe('Contact Id'),
			civility: z
				.string()
				.nullable()
				.optional()
				.describe('Supplier contact civility, null clears it'),
			lastname: z.string().optional().describe('Contact last name'),
			firstname: z
				.string()
				.nullable()
				.optional()
				.describe('Contact first name'),
			profil: z.string().nullable().optional().describe('Contact profil'),
			email: email.nullable().optional().describe('Contact email'),
			label_tel_primary: z
				.string()
				.optional()
				.describe(
					'What the number is for: Assistant(e), Tel Bureau, Tel Bureau 2, Télécopie (bureau), Télécopie (domicile), Portable, Domicile, Domicile 2, Principal, Secondaire, Autre 1, Autre 2. The number of one of these works too, such as 6 for Portable.',
				),
			tel_primary: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Primary phone number, must be filled or emptied together with label_tel_primary, considering the values already stored on the contact',
				),
			label_tel_secondary: z
				.string()
				.optional()
				.describe(
					'What the number is for: Assistant(e), Tel Bureau, Tel Bureau 2, Télécopie (bureau), Télécopie (domicile), Portable, Domicile, Domicile 2, Principal, Secondaire, Autre 1, Autre 2. The number of one of these works too, such as 6 for Portable.',
				),
			tel_secondary: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Secondary phone number, must be filled or emptied together with label_tel_secondary, considering the values already stored on the contact',
				),
			label_tel_tertiary: z
				.string()
				.optional()
				.describe(
					'What the number is for: Assistant(e), Tel Bureau, Tel Bureau 2, Télécopie (bureau), Télécopie (domicile), Portable, Domicile, Domicile 2, Principal, Secondaire, Autre 1, Autre 2. The number of one of these works too, such as 6 for Portable.',
				),
			tel_tertiary: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Tertiary phone number, must be filled or emptied together with label_tel_tertiary, considering the values already stored on the contact',
				),
			enabled: z
				.boolean()
				.optional()
				.describe('Determines if the contact is active'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'supplierContacts.setConsent': z.strictObject({
		contactid: segment.describe('Contact Id'),
		consent: z
			.enum(['without', 'authorized', 'unauthorized'])
			.describe('Contact consent information'),
	}),
	'cashRegisters.list': z.strictObject({
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'cashRegisters.get': z.strictObject({ cashid: segment.describe('Cash Id') }),
	'cashRegisters.listEntries': z.strictObject({
		cashid: segment.describe('Cash Id'),
		per_page: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Pagination parameter. If not specified the default value will be 15.',
			),
		period: z
			.enum([
				'lastmonth',
				'currentmonth',
				'last3months',
				'last6months',
				'currentyear',
				'lastyear',
				'fiscalyear',
				'lastfiscalyear',
				'vatperiod',
			])
			.optional()
			.describe(
				'Which dates to look at. Left out, Evoliz takes the default period of the account.',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Page to read, from 1. meta.last_page in the reply is the last one.',
			),
	}),
	'cashRegisters.addEntry': z.strictObject({
		cashid: segment.describe('Cash Id'),
		date: day.describe(
			'Cash entry date, it must be after or equal to the cash start date',
		),
		sales: z
			.strictObject({
				turnover: z
					.strictObject({
						classifications: z
							.array(
								z.strictObject({
									sale_classificationid: z
										.number()
										.int()
										.optional()
										.describe('Sale classification Id'),
									vat_rate: z.number().optional().describe('Vat rate'),
									total_vat_include: z
										.number()
										.optional()
										.describe('Total amount of the entry including vat'),
								}),
							)
							.optional()
							.describe(
								'Sale classification entries, the sale_classificationid, vat_rate and total_vat_include fields must be present together',
							),
						payments: z
							.strictObject({
								invoices: z
									.array(
										z.strictObject({
											id: id.describe(
												'The invoice to pay Id, the invoice should not be already paid.',
											),
											amount: z
												.number()
												.describe(
													'Payment amount (cannot be greater than invoice left to pay)',
												),
										}),
									)
									.optional()
									.describe(
										'Payments on invoices, you need the sale_invoice scope in order to create payments on invoices.',
									),
								advances: z
									.array(
										z.strictObject({
											id: id.describe(
												'The advance to pay Id, the advance should not be already paid.',
											),
											amount: z
												.number()
												.describe(
													'Payment amount (partiel payment is not allowed on advance)',
												),
										}),
									)
									.optional()
									.describe(
										'Payments on advances, you need the sale_advance scope in order to create payments on advances.',
									),
							})
							.optional()
							.describe('Payments entries.'),
					})
					.optional()
					.describe(
						'Turnover related entries. The turnover total (sum of sales.turnover.classifications..total_vat_include + sales.turnover.payments.invoices..amount + sales.turnover.payments.advances..amount) cannot be negative.',
					),
				paytypes: z
					.array(
						z.strictObject({
							id: id
								.optional()
								.describe('Paytype Id, it must be unique in the array'),
							amount: z
								.number()
								.optional()
								.describe('The paytype entry amount'),
						}),
					)
					.optional()
					.describe(
						'Paytypes entries, the id and amount fields must be present together',
					),
			})
			.optional()
			.describe('Sales related entries'),
		buys: z
			.array(
				z.strictObject({
					supplierid: z
						.number()
						.int()
						.describe("The supplier's id to attach the buy to."),
					total_vat_include: z
						.number()
						.describe('The buy total including vat.'),
					external_document_number: z
						.string()
						.optional()
						.describe('External document number written on the document.'),
					analyticid: z
						.number()
						.int()
						.optional()
						.describe(
							'Analytic axis id, this field is accepted only when analytic option is enabled, required if buy is checked in analytic configuration. Multiple analytics are not supported yet from the API.',
						),
					items: z
						.array(
							z.strictObject({
								classificationid: z
									.number()
									.int()
									.optional()
									.describe('Purchase classification id.'),
								total_vat_exclude: z
									.number()
									.describe('Item total excluding vat.'),
							}),
						)
						.describe(
							'Buy items, the total of all total_vat_exclude must be less than or equal total_vat_include, both totals being rounded to two decimals before the comparison. It must also be higher than 0, except when total_vat_include, limited to two decimals, is equal to 0: a buy totalling 0 including vat is accepted whatever its items, and the vat rate check is disabled.',
						),
				}),
			)
			.optional()
			.describe('Buys entries.'),
		paytypes_deposits: z
			.array(
				z.strictObject({
					id: id
						.optional()
						.describe('Paytype Id, it must be unique in the array'),
					amount: z
						.number()
						.optional()
						.describe(
							'The paytype deposit amount, the amount must be less than or equal the paytype balance + the entered amount for the same paytype in the sales.paytypes array.',
						),
					cost: z
						.number()
						.optional()
						.describe(
							'The paytype deposit cost, required if the paytype has fees',
						),
					cost_vat: z
						.number()
						.optional()
						.describe(
							'The paytype deposit cost vat, required if the paytype has fees',
						),
				}),
			)
			.optional()
			.describe('Paytypes deposits'),
		others: z
			.strictObject({
				cash_contribution: z
					.strictObject({
						amount: z.number().optional().describe('Cash contribution amount'),
						comment: z
							.string()
							.optional()
							.describe('Cash contribution comment'),
					})
					.optional()
					.describe(
						'Cash contribution (cash money injected into the cash register)',
					),
				cash_difference: z
					.number()
					.optional()
					.describe(
						'Cash difference (difference between the theoretical cash sale and the actual cash sale)',
					),
				cash_disbursement: z
					.strictObject({
						amount: z.number().optional().describe('Cash disbursement amount'),
					})
					.optional()
					.describe('Cash disbursement (cash output apart buys)'),
			})
			.optional(),
	}),
	'cashRegisters.getEntry': z.strictObject({
		cashid: segment.describe('Cash Id'),
		entryid: segment.describe('Cash entry Id'),
	}),
	'reminders.create': z.strictObject({
		invoiceid: z.number().int().describe('Invoice ID'),
		contactid: z
			.number()
			.int()
			.optional()
			.describe("Invoice client's contact ID"),
		recovery_templateid: z
			.number()
			.int()
			.optional()
			.describe('Recovery content template ID'),
		recovery_date: day.describe('Recovery date'),
		subject: z.string().max(200).describe('Recovery content subject'),
		body: z.string().describe('Recovery content body'),
		signature: z
			.boolean()
			.optional()
			.describe(
				'Add signature of your company in the recovery body. Left out, Evoliz uses true.',
			),
		comment: z
			.string()
			.optional()
			.describe('Recovery comment (invisible by the client)'),
	}),
	'reminders.sendByEmail': z.strictObject({
		recoveryid: segment.describe('Recovery ID'),
		to: z
			.array(email)
			.min(1)
			.max(15)
			.describe(
				'Array of email recipients address (maximum 15), when in demo mode you are only allowed to send email to the email address of the authenticated company.',
			),
		cc: z
			.array(email)
			.max(5)
			.optional()
			.describe(
				'Array of carbon copy (Cc) email addresses (maximum 5). Ignored (forced to empty) when in demo mode.',
			),
		cci: z
			.array(email)
			.max(5)
			.optional()
			.describe(
				'Array of blind carbon copy (Cci/Bcc) email addresses (maximum 5). Ignored (forced to empty) when in demo mode.',
			),
		from: z
			.string()
			.optional()
			.describe(
				"You can select any email from your configured SMTP servers. The default sender's email is your favored SMTP address. If not set, it defaults to notification@evoliz.com",
			),
		copy: z
			.boolean()
			.optional()
			.describe('Send copy to your user email address'),
		attachment: z
			.boolean()
			.optional()
			.describe(
				'Add the PDF document as an attachment. When parameter is not set, the parameter in Evoliz app email setting is used.',
			),
	}),
	'invoices.listElectronicAddresses': z.strictObject({
		invoiceid: segment.describe('Invoice Id'),
	}),
	'invoices.setElectronicAddress': z.strictObject({
		invoiceid: segment.describe('Invoice Id'),
		addressing_identifier: z
			.string()
			.describe(
				"The recipient's electronic address, as returned by the electronic-addresses endpoint. Its routing code is re-derived and validated server-side, so no other field is needed to identify the recipient.",
			),
		legal_commitment_code: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Legal commitment (engagement) number, carried by the Factur-X on BT-13. Always accepted and always persisted, whatever the chosen address requires. When omitted, the number already stored on the document (legal_commitment_code sent at creation or update) is kept; null removes it.',
			),
	}),
	'credits.setElectronicAddress': z.strictObject({
		creditid: segment.describe('Credit Id'),
		addressing_identifier: z
			.string()
			.describe(
				"The recipient's electronic address, as returned by the electronic-addresses endpoint. Its routing code is re-derived and validated server-side, so no other field is needed to identify the recipient.",
			),
		legal_commitment_code: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Legal commitment (engagement) number, carried by the Factur-X on BT-13. Always accepted and always persisted, whatever the chosen address requires. When omitted, the number already stored on the document (legal_commitment_code sent at creation or update) is kept; null removes it.',
			),
	}),
	'advances.setElectronicAddress': z.strictObject({
		advanceid: segment.describe('Advance Id'),
		addressing_identifier: z
			.string()
			.describe(
				"The recipient's electronic address, as returned by the electronic-addresses endpoint. Its routing code is re-derived and validated server-side, so no other field is needed to identify the recipient.",
			),
		legal_commitment_code: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Legal commitment (engagement) number, carried by the Factur-X on BT-13. Always accepted and always persisted, whatever the chosen address requires. When omitted, the number already stored on the advance (set by a previous call to this endpoint) is kept; null removes it.',
			),
	}),
	'invoices.transmit': z.strictObject({
		invoiceid: segment.describe('Invoice Id'),
	}),
	'credits.transmit': z.strictObject({
		creditid: segment.describe('Credit Id'),
	}),
	'advances.transmit': z.strictObject({
		advanceid: segment.describe('Advance Id'),
	}),
	'credits.listElectronicAddresses': z.strictObject({
		creditid: segment.describe('Credit Id'),
	}),
	'advances.listElectronicAddresses': z.strictObject({
		advanceid: segment.describe('Advance Id'),
	}),
	'payments.notifyPlatform': z.strictObject({
		paymentid: segment.describe('Payment Id'),
	}),
};

export const evolizEndpointOutputSchemas = {
	'clients.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(clientReply),
	}),
	'clients.create': clientReply,
	'clients.createMany': z.looseObject({
		summary: batchSummaryReply.nullish(),
		has_errors: flag.nullish(),
		results: z.array(clientBatchResultReply),
	}),
	'clients.get': clientReply,
	'clients.update': clientReply,
	'clients.setBilling': clientReply,
	'companies.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(companyReply),
	}),
	'companies.get': companyReply,
	'settings.listSaleConditions': z.looseObject({
		data: z.array(saleGeneralConditionsReply),
	}),
	'settings.addSaleConditions': z.null(),
	'settings.updateSaleConditions': z.looseObject({
		data: saleGeneralConditionsReply,
	}),
	'settings.deleteSaleConditions': z.null(),
	'settings.getFeatures': featureSettingsReply,
	'settings.getPdf': z.looseObject({
		logo: z
			.looseObject({ filename: text.nullish(), url: text.nullish() })
			.nullable(),
	}),
	'settings.setPdfLogo': z.looseObject({
		logo: z
			.looseObject({ filename: text.nullish(), url: text.nullish() })
			.nullable(),
	}),
	'clientContacts.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(contactClientReply),
	}),
	'clientContacts.create': contactClientReply,
	'clientContacts.get': contactClientReply,
	'clientContacts.update': contactClientReply,
	'clientContacts.setConsent': contactClientReply,
	'clientAddresses.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(clientAddressReply),
	}),
	'clientAddresses.create': clientAddressReply,
	'clientAddresses.get': clientAddressReply,
	'clientAddresses.update': clientAddressReply,
	'prospectContacts.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(contactProspectReply),
	}),
	'prospectContacts.create': contactProspectReply,
	'prospectContacts.get': contactProspectReply,
	'deliveries.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(deliveryReply),
	}),
	'deliveries.create': deliveryReply,
	'payments.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(paymentReply),
	}),
	'payments.get': paymentReply,
	'payments.delete': z.null(),
	'purchaseClassifications.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(purchaseClassificationReply),
	}),
	'purchaseClassifications.create': purchaseClassificationReply,
	'purchaseClassifications.get': purchaseClassificationReply,
	'purchaseClassifications.update': purchaseClassificationReply,
	'purchaseClassifications.delete': z.null(),
	'purchaseAllocations.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(affectationReply),
	}),
	'purchaseAllocations.create': affectationReply,
	'purchaseAllocations.get': affectationReply,
	'purchaseAllocations.update': affectationReply,
	'purchaseAllocations.delete': z.null(),
	'invoices.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(invoiceReply),
	}),
	'invoices.create': invoiceReply,
	'invoices.finalize': z.looseObject({
		document_number: text.nullish(),
		userid: count.nullish(),
		client: linkedClientWithContactReply.nullish(),
		default_currency: defaultCurrencyReply.nullish(),
		document_currency: documentCurrencyReply.nullish(),
		total: z
			.looseObject({
				rebate: z
					.looseObject({
						amount_vat_exclude: count.nullish(),
						percent: count.nullish(),
					})
					.nullish(),
				vat_exclude: count.nullish(),
				vat: count.nullish(),
				vat_include: count.nullish(),
				margin: saleDocumentMarginReply.nullish(),
				advance: count.nullish(),
				paid: count.nullish(),
				bonus: count.nullish(),
				net_to_pay: count.nullish(),
			})
			.nullish(),
		currency_total: z
			.looseObject({
				rebate: z
					.looseObject({
						amount_vat_exclude: count.nullish(),
						percent: count.nullish(),
					})
					.nullish(),
				vat_exclude: count.nullish(),
				vat: count.nullish(),
				vat_include: count.nullish(),
				margin: saleDocumentMarginReply.nullish(),
				bonus: count.nullish(),
				net_to_pay: count.nullish(),
			})
			.nullish(),
		status_code: count.nullish(),
		status: text.nullish(),
		status_dates: z
			.looseObject({
				inpayment: text.nullish(),
				paid: text.nullish(),
				match: text.nullish(),
			})
			.nullish(),
		locked: flag.nullish(),
		lockdate: text.nullish(),
		object: text.nullish(),
		documentdate: text.nullish(),
		duedate: text.nullish(),
		execdate: text.nullish(),
		term: saleDocumentTermReply.nullish(),
		comment: text.nullish(),
		comment_clean: text.nullish(),
		additional_information: text.nullish(),
		additional_information_clean: text.nullish(),
		external_document_number: text.nullish(),
		enabled: flag.nullish(),
		analytic: analyticReply.nullish(),
		vat_exoneration: z.union([count, text]).nullish(),
		vat_exoneration_other_reason: text.nullish(),
		file: text.nullish(),
		links: text.nullish(),
		webdoc: text.nullish(),
		prices_include_vat: flag.nullish(),
		business_process: z
			.looseObject({ label: text.nullish(), code: text.nullish() })
			.nullish(),
		recovery_number: count.nullish(),
		retention: retentionReply.nullish(),
		bonuses: z
			.array(
				z.looseObject({
					bonusid: count.nullish(),
					label: text.nullish(),
					amount: count.nullish(),
					currency_amount: count.nullish(),
				}),
			)
			.nullish(),
		legal_commitment_code: text.nullish(),
		buyer_reference: text.nullish(),
		addressing: documentAddressingReply.nullish(),
		e_invoicing: einvoicingEmissionReply.nullish(),
		template: z
			.looseObject({ templateid: count.nullish(), label: text.nullish() })
			.nullish(),
		items: z
			.array(
				z.union([
					sellDocItemTypeItemReply,
					sellDocItemTypeTextReply,
					sellDocItemTypeSubTotalReply,
				]),
			)
			.nullish(),
		invoiceid: count.nullish(),
		typedoc: text.nullish(),
		advance_deduction_mode: text.nullish(),
		progress: z
			.looseObject({ overall: count.nullish(), current: count.nullish() })
			.nullish(),
		transmission: saveTransmissionReply.nullish(),
	}),
	'invoices.credit': z.looseObject({
		document_number: text.nullish(),
		userid: count.nullish(),
		client: linkedClientWithContactReply.nullish(),
		default_currency: defaultCurrencyReply.nullish(),
		document_currency: documentCurrencyReply.nullish(),
		total: z
			.looseObject({
				rebate: z
					.looseObject({
						amount_vat_exclude: count.nullish(),
						percent: count.nullish(),
					})
					.nullish(),
				vat_exclude: count.nullish(),
				vat: count.nullish(),
				vat_include: count.nullish(),
				margin: saleDocumentMarginReply.nullish(),
				advance: count.nullish(),
				paid: count.nullish(),
				bonus: count.nullish(),
				net_to_pay: count.nullish(),
			})
			.nullish(),
		currency_total: z
			.looseObject({
				rebate: z
					.looseObject({
						amount_vat_exclude: count.nullish(),
						percent: count.nullish(),
					})
					.nullish(),
				vat_exclude: count.nullish(),
				vat: count.nullish(),
				vat_include: count.nullish(),
				margin: saleDocumentMarginReply.nullish(),
				bonus: count.nullish(),
				net_to_pay: count.nullish(),
			})
			.nullish(),
		status_code: count.nullish(),
		status: text.nullish(),
		status_dates: z
			.looseObject({
				inpayment: text.nullish(),
				paid: text.nullish(),
				match: text.nullish(),
			})
			.nullish(),
		locked: flag.nullish(),
		lockdate: text.nullish(),
		object: text.nullish(),
		documentdate: text.nullish(),
		duedate: text.nullish(),
		execdate: text.nullish(),
		term: saleDocumentTermReply.nullish(),
		comment: text.nullish(),
		comment_clean: text.nullish(),
		additional_information: text.nullish(),
		additional_information_clean: text.nullish(),
		external_document_number: text.nullish(),
		enabled: flag.nullish(),
		analytic: analyticReply.nullish(),
		vat_exoneration: z.union([count, text]).nullish(),
		vat_exoneration_other_reason: text.nullish(),
		file: text.nullish(),
		links: text.nullish(),
		webdoc: text.nullish(),
		prices_include_vat: flag.nullish(),
		business_process: z
			.looseObject({ label: text.nullish(), code: text.nullish() })
			.nullish(),
		retention: retentionReply.nullish(),
		bonuses: z
			.array(
				z.looseObject({
					bonusid: count.nullish(),
					label: text.nullish(),
					amount: count.nullish(),
					currency_amount: count.nullish(),
				}),
			)
			.nullish(),
		invoice_ref: text.nullish(),
		invoice_ref_date: text.nullish(),
		legal_commitment_code: text.nullish(),
		buyer_reference: text.nullish(),
		addressing: documentAddressingReply.nullish(),
		e_invoicing: einvoicingEmissionReply.nullish(),
		template: z
			.looseObject({ templateid: count.nullish(), label: text.nullish() })
			.nullish(),
		items: z
			.array(
				z.union([
					sellDocItemTypeItemReply,
					sellDocItemTypeTextReply,
					sellDocItemTypeSubTotalReply,
				]),
			)
			.nullish(),
		creditid: count.nullish(),
		transmission: saveTransmissionReply.nullish(),
	}),
	'invoices.creditPart': creditReply,
	'advances.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(advanceReply),
	}),
	'advances.listPayments': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(paymentReply),
	}),
	'advances.addPayment': paymentReply,
	'credits.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(creditReply),
	}),
	'credits.create': creditReply,
	'purchases.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(buyReply),
	}),
	'purchases.create': buyReply,
	'saleClassifications.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(saleClassificationReply),
	}),
	'saleClassifications.create': saleClassificationReply,
	'saleClassifications.get': saleClassificationReply,
	'saleClassifications.update': saleClassificationReply,
	'saleClassifications.delete': z.null(),
	'saleAllocations.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(affectationReply),
	}),
	'saleAllocations.create': affectationReply,
	'saleAllocations.get': affectationReply,
	'saleAllocations.update': affectationReply,
	'saleAllocations.delete': z.null(),
	'supplierCredits.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(buyCreditReply),
	}),
	'purchases.get': buyReply,
	'purchases.setLocked': z.null(),
	'purchases.refuse': z.looseObject({
		success: flag.nullish(),
		documentid: count.nullish(),
	}),
	'inbox.list': z.array(bintrayReply),
	'inbox.upload': z.null(),
	'inbox.listMine': z.array(bintrayReply),
	'inbox.refuse': z.looseObject({
		success: flag.nullish(),
		documentid: count.nullish(),
	}),
	'supplierCredits.get': buyCreditReply,
	'supplierCredits.setLocked': z.null(),
	'supplierOrders.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(supplierOrderReply),
	}),
	'supplierOrders.create': supplierOrderReply,
	'supplierOrders.get': supplierOrderReply,
	'supplierOrders.replace': supplierOrderReply,
	'supplierOrders.setTemplate': supplierOrderReply,
	'receipts.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(receiptReply),
	}),
	'receipts.create': receiptReply,
	'receipts.get': receiptReply,
	'receipts.replace': receiptReply,
	'receipts.setTemplate': receiptReply,
	'supplierCredits.refuse': z.looseObject({
		success: flag.nullish(),
		documentid: count.nullish(),
	}),
	'reports.listOverdueInvoices': z.looseObject({
		infos: z
			.looseObject({
				report_name: text.nullish(),
				stampdate: text.nullish(),
				currency: text.nullish(),
			})
			.nullish(),
		data: z.array(
			z.looseObject({
				from: count.nullish(),
				to: count.nullish(),
				amount: count.nullish(),
				period_unit: text.nullish(),
			}),
		),
		total: z
			.looseObject({
				overdue_count: count.nullish(),
				overdue_net_to_pay: count.nullish(),
			})
			.nullish(),
	}),
	'reports.listOverdueBills': z.looseObject({
		infos: z
			.looseObject({
				report_name: text.nullish(),
				stampdate: text.nullish(),
				currency: text.nullish(),
			})
			.nullish(),
		data: z.array(
			z.looseObject({
				from: count.nullish(),
				to: count.nullish(),
				amount: count.nullish(),
				period_unit: text.nullish(),
			}),
		),
		total: z
			.looseObject({
				overdue_count: count.nullish(),
				overdue_net_to_pay: count.nullish(),
			})
			.nullish(),
	}),
	'reports.getTurnover': z.looseObject({
		infos: z
			.looseObject({
				report_name: text.nullish(),
				stampdate: text.nullish(),
				currency: text.nullish(),
				start_period: text.nullish(),
				end_period: text.nullish(),
			})
			.nullish(),
		data: z
			.array(z.record(z.string(), z.record(z.string(), turnoverItemReply)))
			.nullish(),
		total: turnoverItemReply.nullish(),
	}),
	'journals.getTrialBalance': z.looseObject({
		data: z.array(balanceJournalResourceReply),
	}),
	'journals.getGeneralLedger': z.looseObject({
		data: z.array(generalLedgerResourceReply),
	}),
	'journals.getPurchases': purchasesJournalCollectionReply,
	'journals.getMiscellaneous': odjournalCollectionReply,
	'journals.getOpeningBalance': anjournalCollectionReply,
	'journals.getBanks': bankJournalCollectionReply,
	'journals.getSales': sellJournalCollectionReply,
	'journals.getCash': cashJournalCollectionReply,
	'journals.getFec': fecJournalCollectionReply,
	'invoices.get': invoiceReply,
	'invoices.replace': invoiceReply,
	'invoices.setTemplate': invoiceReply,
	'invoices.delete': z.null(),
	'invoices.updateProgress': invoiceReply,
	'files.listLinked': linkResourceReply,
	'invoices.addItems': invoiceReply,
	'invoices.deleteItem': invoiceReply,
	'invoices.sendByEmail': z.null(),
	'invoices.listPayments': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(paymentReply),
	}),
	'invoices.addPayment': paymentReply,
	'invoices.listBonusPayments': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(paymentReply),
	}),
	'invoices.addBonusPayment': paymentPrimeReply,
	'credits.get': creditReply,
	'credits.replace': creditReply,
	'credits.setTemplate': creditReply,
	'credits.delete': z.null(),
	'credits.finalize': z.looseObject({
		document_number: text.nullish(),
		userid: count.nullish(),
		client: linkedClientWithContactReply.nullish(),
		default_currency: defaultCurrencyReply.nullish(),
		document_currency: documentCurrencyReply.nullish(),
		total: z
			.looseObject({
				rebate: z
					.looseObject({
						amount_vat_exclude: count.nullish(),
						percent: count.nullish(),
					})
					.nullish(),
				vat_exclude: count.nullish(),
				vat: count.nullish(),
				vat_include: count.nullish(),
				margin: saleDocumentMarginReply.nullish(),
				advance: count.nullish(),
				paid: count.nullish(),
				bonus: count.nullish(),
				net_to_pay: count.nullish(),
			})
			.nullish(),
		currency_total: z
			.looseObject({
				rebate: z
					.looseObject({
						amount_vat_exclude: count.nullish(),
						percent: count.nullish(),
					})
					.nullish(),
				vat_exclude: count.nullish(),
				vat: count.nullish(),
				vat_include: count.nullish(),
				margin: saleDocumentMarginReply.nullish(),
				bonus: count.nullish(),
				net_to_pay: count.nullish(),
			})
			.nullish(),
		status_code: count.nullish(),
		status: text.nullish(),
		status_dates: z
			.looseObject({
				inpayment: text.nullish(),
				paid: text.nullish(),
				match: text.nullish(),
			})
			.nullish(),
		locked: flag.nullish(),
		lockdate: text.nullish(),
		object: text.nullish(),
		documentdate: text.nullish(),
		duedate: text.nullish(),
		execdate: text.nullish(),
		term: saleDocumentTermReply.nullish(),
		comment: text.nullish(),
		comment_clean: text.nullish(),
		additional_information: text.nullish(),
		additional_information_clean: text.nullish(),
		external_document_number: text.nullish(),
		enabled: flag.nullish(),
		analytic: analyticReply.nullish(),
		vat_exoneration: z.union([count, text]).nullish(),
		vat_exoneration_other_reason: text.nullish(),
		file: text.nullish(),
		links: text.nullish(),
		webdoc: text.nullish(),
		prices_include_vat: flag.nullish(),
		business_process: z
			.looseObject({ label: text.nullish(), code: text.nullish() })
			.nullish(),
		retention: retentionReply.nullish(),
		bonuses: z
			.array(
				z.looseObject({
					bonusid: count.nullish(),
					label: text.nullish(),
					amount: count.nullish(),
					currency_amount: count.nullish(),
				}),
			)
			.nullish(),
		invoice_ref: text.nullish(),
		invoice_ref_date: text.nullish(),
		legal_commitment_code: text.nullish(),
		buyer_reference: text.nullish(),
		addressing: documentAddressingReply.nullish(),
		e_invoicing: einvoicingEmissionReply.nullish(),
		template: z
			.looseObject({ templateid: count.nullish(), label: text.nullish() })
			.nullish(),
		items: z
			.array(
				z.union([
					sellDocItemTypeItemReply,
					sellDocItemTypeTextReply,
					sellDocItemTypeSubTotalReply,
				]),
			)
			.nullish(),
		creditid: count.nullish(),
		transmission: saveTransmissionReply.nullish(),
	}),
	'credits.sendByEmail': z.null(),
	'advances.get': advanceReply,
	'advances.credit': z.looseObject({
		document_number: text.nullish(),
		userid: count.nullish(),
		client: linkedClientWithContactReply.nullish(),
		default_currency: defaultCurrencyReply.nullish(),
		document_currency: documentCurrencyReply.nullish(),
		total: z
			.looseObject({
				rebate: z
					.looseObject({
						amount_vat_exclude: count.nullish(),
						percent: count.nullish(),
					})
					.nullish(),
				vat_exclude: count.nullish(),
				vat: count.nullish(),
				vat_include: count.nullish(),
				margin: saleDocumentMarginReply.nullish(),
				advance: count.nullish(),
				paid: count.nullish(),
				bonus: count.nullish(),
				net_to_pay: count.nullish(),
			})
			.nullish(),
		currency_total: z
			.looseObject({
				rebate: z
					.looseObject({
						amount_vat_exclude: count.nullish(),
						percent: count.nullish(),
					})
					.nullish(),
				vat_exclude: count.nullish(),
				vat: count.nullish(),
				vat_include: count.nullish(),
				margin: saleDocumentMarginReply.nullish(),
				bonus: count.nullish(),
				net_to_pay: count.nullish(),
			})
			.nullish(),
		status_code: count.nullish(),
		status: text.nullish(),
		status_dates: z
			.looseObject({
				inpayment: text.nullish(),
				paid: text.nullish(),
				match: text.nullish(),
			})
			.nullish(),
		locked: flag.nullish(),
		lockdate: text.nullish(),
		object: text.nullish(),
		documentdate: text.nullish(),
		duedate: text.nullish(),
		execdate: text.nullish(),
		term: saleDocumentTermReply.nullish(),
		comment: text.nullish(),
		comment_clean: text.nullish(),
		additional_information: text.nullish(),
		additional_information_clean: text.nullish(),
		external_document_number: text.nullish(),
		enabled: flag.nullish(),
		analytic: analyticReply.nullish(),
		vat_exoneration: z.union([count, text]).nullish(),
		vat_exoneration_other_reason: text.nullish(),
		file: text.nullish(),
		links: text.nullish(),
		webdoc: text.nullish(),
		prices_include_vat: flag.nullish(),
		business_process: z
			.looseObject({ label: text.nullish(), code: text.nullish() })
			.nullish(),
		retention: retentionReply.nullish(),
		bonuses: z
			.array(
				z.looseObject({
					bonusid: count.nullish(),
					label: text.nullish(),
					amount: count.nullish(),
					currency_amount: count.nullish(),
				}),
			)
			.nullish(),
		invoice_ref: text.nullish(),
		invoice_ref_date: text.nullish(),
		legal_commitment_code: text.nullish(),
		buyer_reference: text.nullish(),
		addressing: documentAddressingReply.nullish(),
		e_invoicing: einvoicingEmissionReply.nullish(),
		template: z
			.looseObject({ templateid: count.nullish(), label: text.nullish() })
			.nullish(),
		items: z
			.array(
				z.union([
					sellDocItemTypeItemReply,
					sellDocItemTypeTextReply,
					sellDocItemTypeSubTotalReply,
				]),
			)
			.nullish(),
		creditid: count.nullish(),
		transmission: saveTransmissionReply.nullish(),
	}),
	'banks.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z.looseObject({ 'balance-total': count.nullish() }).nullish(),
		data: z.array(bankReply),
	}),
	'banks.create': bankReply,
	'banks.get': bankReply,
	'banks.update': bankReply,
	'banks.listItems': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(bankItemReply),
	}),
	'banks.getItem': bankItemReply,
	'banks.setItemLocked': z.null(),
	'files.getDocument': fileReply,
	'files.listAttachments': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(attachmentReply),
	}),
	'files.addAttachment': attachmentReply,
	'files.getAttachment': singleAttachmentReply,
	'analyticAxes.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(analyticReply),
	}),
	'analyticAxes.get': z.looseObject({
		id: text,
		code: text.nullish(),
		label: text.nullish(),
		enabled: flag.nullish(),
	}),
	'articles.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(articleReply),
	}),
	'articles.create': articleReply,
	'articles.createMany': z.looseObject({
		summary: batchSummaryReply.nullish(),
		has_errors: flag.nullish(),
		results: z.array(articleBatchResultReply),
	}),
	'articles.get': articleReply,
	'articles.update': articleReply,
	'users.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(userReply),
	}),
	'users.create': userReply,
	'users.get': userReply,
	'users.setEnabled': userReply,
	'prospects.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(prospectReply),
	}),
	'prospects.create': prospectReply,
	'prospects.get': prospectReply,
	'prospects.makeClient': clientReply,
	'saleOrders.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(saleOrderReply),
	}),
	'saleOrders.create': saleOrderReply,
	'saleOrders.get': saleOrderReply,
	'saleOrders.replace': saleOrderReply,
	'saleOrders.setTemplate': saleOrderReply,
	'saleOrders.invoice': invoiceReply,
	'saleOrders.invoiceProgress': invoiceReply,
	'saleOrders.createAdvance': advanceReply,
	'quotes.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(quoteReply),
	}),
	'quotes.create': quoteReply,
	'quotes.get': quoteReply,
	'quotes.replace': quoteReply,
	'quotes.setTemplate': quoteReply,
	'quotes.delete': z.null(),
	'quotes.invoice': invoiceReply,
	'quotes.invoiceProgress': invoiceReply,
	'quotes.createAdvance': advanceReply,
	'quotes.sendByEmail': z.null(),
	'deliveries.get': deliveryReply,
	'deliveries.replace': deliveryReply,
	'deliveries.delete': z.null(),
	'deliveries.invoice': invoiceReply,
	'deliveries.sendByEmail': z.null(),
	'deliveries.setTemplate': deliveryReply,
	'accounts.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(accountReply),
	}),
	'accounts.create': accountReply,
	'accounts.get': accountReply,
	'accounts.update': accountReply,
	'accounts.delete': z.null(),
	'integrations.getInqom': z.looseObject({
		dossier_id: text.nullish(),
		export: z
			.looseObject({
				sale: z
					.looseObject({
						journal_id: text.nullish(),
						send_mode: text.nullish(),
					})
					.nullish(),
				purchase: z.looseObject({ journal_id: text.nullish() }).nullish(),
				misc: z.looseObject({ journal_id: text.nullish() }).nullish(),
				banks: z
					.array(
						z.looseObject({
							journal_id: text.nullish(),
							bankid: count.nullish(),
						}),
					)
					.nullish(),
				cash: z
					.array(
						z.looseObject({
							journal_id: text.nullish(),
							journal_code: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	'settings.listPaymentTypes': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(paytypeReply),
	}),
	'settings.getPaymentType': paytypeReply,
	'settings.listUnitCodes': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(unitCodeReply),
	}),
	'settings.getUnitCode': unitCodeReply,
	'settings.listVatRates': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(vatReply),
	}),
	'settings.enableVatRate': vatReply,
	'settings.getVatRate': vatReply,
	'settings.disableVatRate': z.null(),
	'settings.listAvailableVatRates': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(vatAvailabilityReply),
	}),
	'settings.listPaymentTerms': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(paytermReply),
	}),
	'settings.getPaymentTerm': paytermReply,
	'events.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(eventReply),
	}),
	'events.get': eventReply,
	'settings.getDocumentNumbers': z.looseObject({
		prefix: text.nullish(),
		year_separator: text.nullish(),
		month_separator: text.nullish(),
		counter: count.nullish(),
		length: count.nullish(),
		mode: text.nullish(),
		is_editable: flag.nullish(),
	}),
	'settings.setDocumentNumbers': z.looseObject({
		prefix: text.nullish(),
		year_separator: text.nullish(),
		month_separator: text.nullish(),
		counter: count.nullish(),
		length: count.nullish(),
		mode: text.nullish(),
		is_editable: flag.nullish(),
	}),
	'documentTemplates.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(templateDocReply),
	}),
	'documentTemplates.get': templateDocReply,
	'suppliers.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(supplierReply),
	}),
	'suppliers.create': supplierReply,
	'suppliers.createWithBankDetails': supplierReply,
	'suppliers.get': supplierReply,
	'supplierContacts.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(contactSupplierReply),
	}),
	'supplierContacts.create': contactSupplierReply,
	'supplierContacts.get': contactSupplierReply,
	'supplierContacts.update': contactSupplierReply,
	'supplierContacts.setConsent': contactSupplierReply,
	'cashRegisters.list': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(cashReply),
	}),
	'cashRegisters.get': cashReply,
	'cashRegisters.listEntries': z.looseObject({
		links: z
			.looseObject({
				first: text.nullish(),
				last: text.nullish(),
				prev: text.nullish(),
				next: text.nullish(),
			})
			.nullish(),
		meta: z
			.looseObject({
				current_page: count.nullish(),
				from: count.nullish(),
				last_page: count.nullish(),
				path: text.nullish(),
				per_page: count.nullish(),
				to: count.nullish(),
				total: count.nullish(),
			})
			.nullish(),
		data: z.array(cashEntryReply),
	}),
	'cashRegisters.addEntry': cashEntryReply,
	'cashRegisters.getEntry': cashEntryReply,
	'reminders.create': z.looseObject({ recoveryid: count }),
	'reminders.sendByEmail': z.null(),
	'invoices.listElectronicAddresses': z.union([
		z.looseObject({
			total: count.nullish(),
			results: z.array(electronicAddressReply).nullish(),
		}),
		z.looseObject({ skip: flag.nullish() }),
	]),
	'invoices.setElectronicAddress': z.looseObject({
		success: flag.nullish(),
		addressing: paAddressingReply.nullish(),
	}),
	'credits.setElectronicAddress': z.looseObject({
		success: flag.nullish(),
		addressing: paAddressingReply.nullish(),
	}),
	'advances.setElectronicAddress': z.looseObject({
		success: flag.nullish(),
		addressing: paAddressingReply.nullish(),
	}),
	'invoices.transmit': z.looseObject({
		success: flag.nullish(),
		flow_id: text.nullish(),
		tracking_id: text.nullish(),
		tech_status: text.nullish(),
		pa_response: map.nullish(),
		ack: map.nullish(),
	}),
	'credits.transmit': z.looseObject({
		success: flag.nullish(),
		flow_id: text.nullish(),
		tracking_id: text.nullish(),
		tech_status: text.nullish(),
		pa_response: map.nullish(),
		ack: map.nullish(),
	}),
	'advances.transmit': z.looseObject({
		success: flag.nullish(),
		flow_id: text.nullish(),
		tracking_id: text.nullish(),
		tech_status: text.nullish(),
		pa_response: map.nullish(),
		ack: map.nullish(),
	}),
	'credits.listElectronicAddresses': z.union([
		z.looseObject({
			total: count.nullish(),
			results: z.array(electronicAddressReply).nullish(),
		}),
		z.looseObject({ skip: flag.nullish() }),
	]),
	'advances.listElectronicAddresses': z.union([
		z.looseObject({
			total: count.nullish(),
			results: z.array(electronicAddressReply).nullish(),
		}),
		z.looseObject({ skip: flag.nullish() }),
	]),
	'payments.notifyPlatform': z.looseObject({
		success: flag.nullish(),
		flow_id: text.nullish(),
		tracking_id: text.nullish(),
		tech_status: text.nullish(),
	}),
};
