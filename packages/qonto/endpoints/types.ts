import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
export const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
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
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	)
	.describe('A time with its offset, such as 2027-01-04T12:00:00Z.');
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const some = <T extends z.ZodType>(schema: T) =>
	schema.refine(
		// An update without a single field would change nothing and still look done.
		(v) => Object.values(v as object).some((x) => x !== undefined),
		'Send at least one field',
	);
// A header can't carry spaces or line breaks.
export const headerText = z.string().regex(/^[!-~]{1,255}$/);
const iban = z.string().refine((v) => {
	const all = v.replace(/ /g, '').toUpperCase();
	if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(all) || /X{4}/.test(all))
		return false;
	// The two digits after the country check the rest: divided by 97 it leaves 1.
	let rest = 0;
	for (const c of all.slice(4) + all.slice(0, 4))
		for (const digit of String(Number.parseInt(c, 36)))
			rest = (rest * 10 + Number(digit)) % 97;
	return rest === 1;
}, 'Give the whole IBAN, with the right check digits. Qonto hides one with X in place of its digits until the company is verified');
const terminalAmount = z
	.string()
	.refine(
		(v) =>
			/^\d+(\.\d{1,2})?$/.test(v) && Number(v) >= 0.1 && Number(v) <= 100_000,
		'Use an amount from 0.10 to 100000, such as "13.30"',
	);
// What the person who approves reads. Neither goes to Qonto.
const payeeName = z
	.string()
	.min(1)
	.describe(
		'The name of who gets the money. For a saved beneficiary it has to be the saved name: the plugin reads it and sends nothing when it differs.',
	);
const matchResult = z
	.enum([
		'MATCH_RESULT_MATCH',
		'MATCH_RESULT_CLOSE_MATCH',
		'MATCH_RESULT_NO_MATCH',
		'MATCH_RESULT_NOT_POSSIBLE',
		'MATCH_RESULT_UNSPECIFIED',
		'NAME_NOT_CHECKED',
	])
	.describe(
		'What the check of this name answered, copied as it was. Anything but MATCH_RESULT_MATCH can mean that the money goes to someone else, so tell the user first.',
	);
// A limit counts only with its switch on.
// Qonto lets these out only when the card can't take out cash.
const cashFits = (card: object) =>
	Reflect.get(card, 'atm_option') !== true ||
	(Reflect.get(card, 'atm_monthly_limit') !== undefined &&
		Reflect.get(card, 'atm_daily_limit_option') !== undefined);
const LIMITS = [
	'atm_daily_limit',
	'payment_daily_limit',
	'payment_transaction_limit',
];
const limitsFit = (card: object) =>
	LIMITS.every(
		(name) =>
			(Reflect.get(card, name) !== undefined) ===
			(Reflect.get(card, name + '_option') === true),
	);
const money = z
	.string()
	.refine(
		(v) => /^\d+(\.\d{1,2})?$/.test(v) && Number(v) > 0,
		'Use a decimal amount above 0, such as "100.50"',
	);
// Qonto reads a missing end as no end, so it has to be said. It takes no null.
const lastDay = day.nullable().transform((v) => v ?? undefined);
const collections = z
	.number()
	.int()
	.min(1)
	.nullable()
	.transform((v) => v ?? undefined);
// Qonto asks the person to confirm a payment in its app. This is what a call
// answers until they did.
const approvalNeeded = z.looseObject({
	sca_required: z.literal(true),
	sca_session_token: z.string(),
	next: z.string(),
});
// People choose what is in it. Qonto stores it and gives it back.
// The reference writes a month like this in its example and calls it a date.
const month = z.string().regex(/^((0[1-9]|1[0-2])-\d{4}|\d{4}-\d\d-\d\d)$/);
// A masked number would replace the real one.
const whole = z
	.string()
	.refine(
		(v) => !/[*•]|X{4}/.test(v),
		'Give the whole number, not the masked one',
	);
const metadata = z
	.record(z.string(), z.json())
	.refine((v) => JSON.stringify(v).length <= 1000, 'Send 1 kB at most');
const payee = z.strictObject({
	name: z.string().min(1),
	iban,
	bic: z.string().min(1).optional(),
	email: email.optional(),
	activity_tag: z.string().min(1).optional(),
});
const inBulkSingleRequest = z.strictObject({
	id: identifier.describe(
		'Unique identifier for the request per verification. This key is used to assist in matching the response to the request.',
	),
	beneficiary_name: z
		.string()
		.min(1)
		.max(140)
		.describe('Beneficiary name to be verified'),
	iban: iban.describe('IBAN of the beneficiary account to be verified'),
});
const inSepaBeneficiaryCreate = z.strictObject({
	name: z.string().min(1).describe('Name of the beneficiary'),
	iban: iban.describe('IBAN of the beneficiary'),
	bic: z
		.string()
		.optional()
		.describe("BIC/SWIFT code of the beneficiary's bank"),
	email: email.optional(),
	activity_tag: z.string().optional(),
});
const inSepaBeneficiaryUpdate = z.strictObject({
	name: z.string().min(1).describe('Name of the beneficiary'),
	email: email.optional(),
	activity_tag: z.string().optional(),
});
const inCardAddress = z.strictObject({
	contact_name: z.string().nullable().optional(),
	first_line: z.string().optional(),
	second_line: z.string().optional(),
	third_line: z.string().optional(),
	zipcode: z.string().optional(),
	city: z.string().optional(),
	country: z.string().optional(),
});
const inPhysicalCardWithRestrictions = z.strictObject({
	card: z.strictObject({
		active_days: z
			.array(
				z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
				]),
			)
			.optional()
			.describe(
				'Days card is active i.e. [1-7]. ISO8601: starts on Monday with 1.',
			),
		categories: z
			.array(z.string())
			.optional()
			.describe(
				"By default it's empty array - []. If it's empty array - [] means that category restrictions are turned off and all the categories are allowed. Can be set to not empty only for organizations with price plan starting from Team.",
			),
	}),
});
const inVirtualCardWithRestrictions = z.strictObject({
	card: z.strictObject({
		active_days: z
			.array(
				z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
				]),
			)
			.optional()
			.describe(
				'Days card is active i.e. [1-7]. ISO8601: starts on Monday with 1.',
			),
		categories: z
			.array(z.string())
			.optional()
			.describe(
				"By default it's empty array - []. If it's empty array - [] means that category restrictions are turned off and all the categories are allowed. Can be set to not empty only for organizations with price plan starting from Team.",
			),
	}),
});
const inDirectDebitPaymentMethodPayload = z
	.strictObject({
		mandate_id: identifier.describe(
			"ID of the SEPA Direct Debit mandate to use. It must belong to the invoice's client and be `pending_signature` or `approved`.",
		),
	})
	.nullable();
const inInvoiceSettingsOverride = z.strictObject({
	vat_number: z.string().optional(),
	company_leadership: z.string().optional(),
	district_court: z.string().optional(),
	commercial_register_number: z.string().optional(),
	tax_number: z.string().optional(),
	legal_capital_share: z
		.strictObject({
			value: z.string().max(12).optional(),
			currency: z
				.enum([
					'AED',
					'AUD',
					'BGN',
					'CAD',
					'CHF',
					'CNY',
					'CZK',
					'DKK',
					'EUR',
					'GBP',
					'GHS',
					'HKD',
					'HUF',
					'ILS',
					'MXN',
					'NOK',
					'NZD',
					'PEN',
					'PLN',
					'RON',
					'RSD',
					'SAR',
					'SEK',
					'SGD',
					'TRY',
					'USD',
					'ZAR',
					'ZMW',
				])
				.optional()
				.describe('The default is EUR.'),
		})
		.optional(),
	transaction_type: z
		.enum(['goods', 'services', 'goods_and_services'])
		.optional(),
	vat_payment_condition: z
		.enum(['on_receipts', 'compensated_for_sales'])
		.optional(),
	discount_conditions: z.string().nullable().optional(),
	late_payment_penalties: z.string().nullable().optional(),
	legal_fixed_compensation: z.string().nullable().optional(),
});
const inDocumentItemPayload = z.strictObject({
	title: z
		.string()
		.min(1)
		.max(40)
		.describe(
			'Item’s title. It is displayed as the first line of the item in bold in the invoice table. It indicates in a short sentence the product or service being sold.',
		),
	description: z
		.string()
		.max(1800)
		.optional()
		.describe(
			'Item’s description of the product or service being sold. It is added below the title of each item in the invoice table. Free format, with a maximum of 300 characters. Use `\\n` to indicate line breaks.',
		),
	quantity: z
		.string()
		.min(1)
		.describe(
			'Item’s quantity of the specific product or services being sold. For example, it can be in hours or in number of products. Decimals should be separated by a period “.”',
		),
	unit: z
		.string()
		.optional()
		.describe(
			'Item’s unit. It is an optional field and allows maximum 20 characters for non Italian organizations. - For Italian organizations, documents are generated in PDF format and in XML format (automatically sent to the Italian tax authorites). In the PDF, unit will appear with a maximum of 20 characters.',
		),
	unit_price: z.strictObject({
		value: z
			.string()
			.min(1)
			.describe(
				'Price per unit of product or service sold. Decimals should be separated by a period “.”',
			),
		currency: z
			.string()
			.min(1)
			.describe(
				'Item’s currency. Currently, only value allowed is EUR. Format supported is a trigram following ISO 4217.',
			),
	}),
	vat_rate: z
		.string()
		.min(1)
		.describe(
			'VAT rate applicable for that particular item. Written in decimals, separated by a period “.” For example, for a VAT of 10%, input is 0.1',
		),
	vat_exemption_reason: z
		.enum([
			'N1',
			'N2',
			'N2.1',
			'N2.2',
			'N3',
			'N3.1',
			'N3.2',
			'N3.3',
			'N3.4',
			'N3.5',
			'N3.6',
			'N4',
			'N5',
			'N6',
			'N6.1',
			'N6.2',
			'N6.3',
			'N6.4',
			'N6.5',
			'N6.6',
			'N6.7',
			'N6.8',
			'N6.9',
			'N7',
			'S293B',
			'S262.1',
			'S259',
			'S283',
			'S261',
			'S262',
			'S263',
			'S19.1',
			'S4.1B',
			'S4.1A',
			'S4',
			'S13B',
			'S122',
			'S25',
			'S21',
			'S69',
			'S20',
			'S84.1.2',
			'S6.1.27',
			'S11.1A',
			'S6.1.16',
			'S6.1.13',
			'S6.1.19',
			'S44.1',
			'S44.3.11',
			'S44.3.2',
			'S44.3.4',
			'S39bis',
			'S56bis',
			'S39',
			'S9',
			'S11',
			'S12',
			'S53',
			'S9.29.30',
			'S9.27.28',
			'S9.1-5',
		])
		.optional()
		.describe(
			'VAT exemption reason when the item’s vat_rate is equal to 0. If VAT rate is not 0, this field should not be included. Required for Italian organizations and for French organizations subject to e-reporting.',
		),
	discount: z
		.strictObject({
			type: z
				.enum(['percentage', 'absolute'])
				.optional()
				.describe('Type of the discount for that item.'),
			value: z
				.string()
				.optional()
				.describe('Rate or the absolute amount that will be discounted'),
		})
		.optional(),
});
const inRecurringInvoiceFrequency = z.strictObject({
	value: z
		.number()
		.int()
		.min(1)
		.describe('How many `recurrence` units elapse between two occurrences.'),
	recurrence: z.enum(['weekly', 'monthly', 'quarterly', 'yearly']),
});
const inRecurringInvoiceBankAccountPayload = z.strictObject({
	iban: iban.describe(
		"The IBAN generated invoices are paid to. When it is not one of the organization's bank accounts, it is saved as a manual bank account.",
	),
});
const inRecurringInvoicePaymentMethodsPayload = z.strictObject({
	direct_debit: inDirectDebitPaymentMethodPayload
		.optional()
		.describe(
			'Collects the invoice by SEPA Direct Debit, using a mandate your client has signed. Leave it out or send `null` to be paid by bank transfer.',
		),
});
const inRecurringInvoiceEmailTemplatePayload = z.strictObject({
	send_to: z
		.array(email)
		.min(1)
		.describe('The email addresses each generated invoice is sent to.'),
	copy_to_self: z
		.boolean()
		.optional()
		.describe(
			"Whether a copy of each generated invoice email is also sent to your organization's contact email. The default is false.",
		),
	email_title: z
		.string()
		.min(1)
		.describe('The subject of the email each generated invoice is sent with.'),
	email_body: z
		.string()
		.optional()
		.describe('The body of the email each generated invoice is sent with.'),
});
const inRecurringInvoicePaymentReportingPayload = z.strictObject({
	method: z
		.enum([
			'MP01',
			'MP02',
			'MP03',
			'MP04',
			'MP05',
			'MP06',
			'MP07',
			'MP08',
			'MP09',
			'MP10',
			'MP11',
			'MP12',
			'MP13',
			'MP14',
			'MP15',
			'MP16',
			'MP17',
			'MP18',
			'MP19',
			'MP20',
			'MP21',
			'MP22',
			'MP23',
		])
		.describe('Payment method of the generated invoices.'),
	conditions: z
		.enum(['TP01', 'TP02', 'TP03'])
		.describe('Payment conditions of the generated invoices.'),
});
const inRecurringInvoiceUpdatePaymentMethodsPayload = z.strictObject({
	direct_debit: z
		.strictObject({
			mandate_id: identifier.describe(
				"ID of the SEPA Direct Debit mandate to use. It must belong to the invoice's client and be `pending_signature` or `approved`.",
			),
		})
		.nullable()
		.optional()
		.describe(
			'Send an object to set or change the mandate, `null` to go back to bank transfer. Leave it out to keep the current payment method.',
		),
});
const inSupplierAddress = z.strictObject({
	street_address: z.string().optional(),
	zip_code: z.string().max(20).optional(),
	province_code: z.string().optional(),
	city: z.string().optional(),
	country_code: z
		.string()
		.optional()
		.describe(
			'ISO 3166-1 alpha-2 country code. When omitted, it is inferred from the VAT number or the IBAN when possible.',
		),
});
const inSupplierContactInfo = z.strictObject({
	email: email.optional(),
	phone_number: z.string().max(20).optional(),
});
const inSupplierEInvoicing = z.strictObject({
	recipient_code: z
		.string()
		.max(20)
		.optional()
		.describe(
			'Recipient code (for example the Italian SDI code) used to route e-invoices.',
		),
});
const inSupplierPaymentDetails = z.strictObject({
	iban: iban.optional().describe('IBAN of the supplier. Must be a valid IBAN.'),
});

const organizationGetInput = z.strictObject({
	include_external_accounts: z
		.boolean()
		.optional()
		.describe(
			"By default includes only Qonto accounts. Set to 'true' if you also want to include your connected externals account(s).",
		),
});
const organizationListMineInput = z.strictObject({});
const organizationGetSubscriptionInput = z.strictObject({});
const membershipsGetMineInput = z.strictObject({});
const membershipsListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Returned page.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Number of memberships per page (cf. Pagination).'),
});
const membershipsInviteInput = z.strictObject({
	body: z.strictObject({
		membership: z.strictObject({
			email: email.describe(
				'email of the person being invited to join the organization',
			),
			first_name: z
				.string()
				.describe(
					'first name of the person being invited to join the organization',
				),
			last_name: z
				.string()
				.describe(
					'last name of the person being invited to join the organization',
				),
			role: z
				.enum(['reporting', 'employee'])
				.describe('role of the person being invited to join the organization'),
			team_id: identifier
				.optional()
				.describe(
					'unique identifier of the team the new membership is being assigned',
				),
		}),
	}),
});
const teamsListInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination).'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of teams per page (cf. Pagination). The default is 1.'),
});
const teamsCreateInput = z.strictObject({
	body: z.strictObject({
		name: z.string().min(1).describe('name for the new team being created'),
	}),
});
const teamsRenameInput = z.strictObject({
	id: segment.describe('ID of the team'),
	body: z.strictObject({
		name: z
			.string()
			.min(1)
			.describe('new name of the team, between 2 and 100 characters'),
	}),
});
const labelsListInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination).'),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Number of labels per page (cf. Pagination).'),
});
const labelsGetInput = z.strictObject({ id: segment });
const bankAccountsListInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Page number for pagination. Must be greater than 0. The default is 1.',
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of business accounts per page. Must be between 1 and 100. The default is 100.',
		),
});
const bankAccountsGetInput = z.strictObject({
	id: segment.describe('ID of the business account to retrieve'),
});
const bankAccountsCreateInput = z.strictObject({
	body: z.strictObject({
		bank_account: z.strictObject({
			name: z.string().min(1).describe('Name of the business account'),
		}),
	}),
	idempotency_key: headerText.describe(
		'A unique text, such as a UUID: a new one for each new request, and the same one to repeat a request whose answer was lost or that had to be confirmed. A new one there can do it twice. Qonto keeps it for 30 minutes: the same text returns the first answer, even if the request differs, and nothing new is made. After that the same text does it again, so look at the list first.',
	),
});
const bankAccountsRenameInput = z.strictObject({
	id: segment.describe('ID of the business account to update'),
	body: z.strictObject({
		bank_account: z.strictObject({
			name: z.string().min(1).describe('New name for the business account'),
		}),
	}),
});
const bankAccountsCloseInput = z.strictObject({
	id: segment.describe('ID of the business account to close'),
	sca_session_token: headerText
		.optional()
		.describe(
			'Leave it out at first. When the reply says sca_required, wait until scaSessions.get answers allow, then send the same request again, with the same idempotency_key when it has one, and the token of that reply.',
		),
	sca_method: z
		.enum(['paired-device', 'passkey'])
		.optional()
		.describe(
			'How the person confirms: in the Qonto app on their phone (paired-device, the default) or with a passkey. Send the same value both times.',
		),
});
const scaSessionsGetInput = z.strictObject({
	sca_session_token: segment.describe(
		'Token retrieved when initiating a sensitive action. This token is only valid for 15 minutes.',
	),
});
const transactionsListInput = z.strictObject({
	bank_account_id: identifier
		.optional()
		.describe(
			'`id` of the bank account for which transactions will be retrieved. Use organization.get to get this parameter. If both `bank_account_id` and `iban` are specified, `bank_account_id` takes precedence.',
		),
	iban: z
		.string()
		.optional()
		.describe(
			'IBAN of the bank account for which transactions will be retrieved. Use organization.get to get this parameter. If both `bank_account_id` and `iban` are specified, `bank_account_id` takes precedence.',
		),
	includes: z
		.array(z.enum(['vat_details', 'labels', 'attachments']))
		.min(1)
		.optional()
		.describe(
			'Use this query parameter to embed the associated resources (labels, attachments and/or VAT details) of the transactions in the JSON response.',
		),
	status: z
		.array(z.enum(['pending', 'declined', 'completed', 'reversed']))
		.min(1)
		.optional()
		.describe(
			'Transactions can be filtered by their `status` property. When not specified, only `completed` transactions will be returned.',
		),
	updated_at_from: moment
		.optional()
		.describe(
			'Transactions can be filtered by their `updated_at` property. This filter can be used in combination with the `updated_at_to` query parameter to get transactions updated within a specific timeframe.',
		),
	updated_at_to: moment
		.optional()
		.describe(
			'Transactions can be filtered by their `updated_at` property. This filter can be used in combination with the `updated_at_from` query parameter to get transactions updated within a specific timeframe.',
		),
	created_at_from: moment
		.optional()
		.describe(
			'Transactions can be filtered by their `created_at` property. This filter can be used in combination with the `created_at_to` query parameter to get transactions created within a specific timeframe.',
		),
	created_at_to: moment
		.optional()
		.describe(
			'Transactions can be filtered by their `created_at` property. This filter can be used in combination with the `created_at_from` query parameter to get transactions created within a specific timeframe.',
		),
	emitted_at_from: moment
		.optional()
		.describe(
			'Transactions can be filtered by their `emitted_at` property. This filter can be used in combination with the `emitted_at_to` query parameter to get transactions emitted within a specific timeframe.',
		),
	emitted_at_to: moment
		.optional()
		.describe(
			'Transactions can be filtered by their `emitted_at` property. This filter can be used in combination with the `emitted_at_from` query parameter to get transactions emitted within a specific timeframe.',
		),
	settled_at_from: moment
		.optional()
		.describe(
			'Transactions can be filtered by their `settled_at` property. This filter can be used in combination with the `settled_at_to` query parameter to get transactions settled within a specific timeframe.',
		),
	settled_at_to: moment
		.optional()
		.describe(
			'Transactions can be filtered by their `settled_at` property. This filter can be used in combination with the `settled_at_from` query parameter to get transactions settled within a specific timeframe.',
		),
	side: z
		.enum(['credit', 'debit'])
		.optional()
		.describe('Transactions can be filtered by their `side` property.'),
	operation_type: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'Transactions can be filtered by their `operation_type` property.',
		),
	with_attachments: z
		.boolean()
		.optional()
		.describe(
			'Transactions can be filtered based on the presence of one or more attachments.',
		),
	sort_by: z
		.string()
		.optional()
		.describe(
			'Sorts transactions, written as `property:order`. - `property`: `settled_at` (default), `created_at`, `updated_at` or `emitted_at`. - `order`: `asc` or `desc` (default). Either part can be left out: - `settled_at` is `settled_at:desc`. - `:asc` is `settled_at:asc`.',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			"Returned page (cf. Pagination). Must be an integer of 1 or more, otherwise the API returns a 422. `page` × `per_page` can't exceed 10,000. Past that, the API returns a 422 too. To reach older transactions, narrow the date filters. The default is 1.",
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Number of transactions per page (cf. Pagination). From 1 to 100. The default is 100.',
		),
});
const transactionsGetInput = z.strictObject({
	id: segment.describe('UUID of the transaction to retrieve.'),
	includes: z
		.array(z.enum(['vat_details', 'labels', 'attachments']))
		.min(1)
		.optional()
		.describe(
			'Use this parameter to embed the associated resources (labels, attachments and/or VAT details) of the transactions in the JSON response.',
		),
});
const transactionsListChildrenInput = z.strictObject({
	id: segment.describe('UUID of the parent transaction.'),
	link_types: z
		.array(z.enum(['ddc_repayment', 'related_fee', 'merged_fee']))
		.min(1)
		.optional()
		.describe(
			'Filter links by type. When omitted, all link types are returned. Possible values: - `ddc_repayment`: a deferred debit card repayment installment linked to a repayment transaction - `related_fee`: a fee transaction related to the parent transaction - `merged_fee`: a merged fee transaction related to the parent transaction',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination).'),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Number of links per page (cf. Pagination).'),
});
const transactionsListAttachmentsInput = z.strictObject({
	id: segment,
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination).'),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Number of attachments per page (cf. Pagination).'),
});
const transactionsRemoveAttachmentInput = z.strictObject({
	transaction_id: segment,
	attachment_id: segment,
});
const transactionsRemoveAllAttachmentsInput = z.strictObject({ id: segment });
const attachmentsGetInput = z.strictObject({ id: segment });
const statementsListInput = z.strictObject({
	bank_account_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Statements can be filtered by their `bank_account_id`. ⚠️ `ibans` and `bank_account_ids` are mutually exclusive and cannot be used together.',
		),
	ibans: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'Statements can be filtered by their `iban`. ⚠️ `ibans` and `bank_account_ids` are mutually exclusive and cannot be used together.',
		),
	period_from: month.optional().describe('A month such as 01-2026, or a date.'),
	period_to: month.optional().describe('A month such as 01-2026, or a date.'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination). The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of statements per page (cf. Pagination). The default is 100.',
		),
	sort_by: z
		.string()
		.optional()
		.describe(
			'Statements can be sorted by their `period` in 2 possible directions: `asc` (Ascending) / `desc` (Descending). The default is period:desc.',
		),
});
const statementsGetInput = z.strictObject({
	id: segment.describe('Unique identifier of the statement.'),
});
const cashFlowCategoriesListInput = z.strictObject({});
const cashFlowCategoriesCreateInput = z.strictObject({
	body: z.strictObject({
		name: z
			.string()
			.min(1)
			.describe('Display name of the new category. Must be non-empty.'),
		type: z
			.enum(['CATEGORY_TYPE_INFLOW', 'CATEGORY_TYPE_OUTFLOW'])
			.describe('Money coming in or going out.'),
	}),
});
const cashFlowCategoriesCreateSubcategoryInput = z.strictObject({
	category_id: segment.describe('UUID of the parent cash flow category.'),
	body: z.strictObject({
		name: z
			.string()
			.min(1)
			.describe('Display name of the new subcategory. Must be non-empty.'),
	}),
});
const cashFlowCategoriesUpdateInput = z.strictObject({
	id: segment.describe('ID of the category or subcategory to update'),
	body: some(
		z.strictObject({
			name: z
				.string()
				.optional()
				.describe(
					'New display name. Must be non-empty and within the category name length limit.',
				),
			type: z
				.enum(['CATEGORY_TYPE_INFLOW', 'CATEGORY_TYPE_OUTFLOW'])
				.optional()
				.describe(
					'New direction for a top-level category. Ignored for subcategories. - `CATEGORY_TYPE_INFLOW`: money coming in - `CATEGORY_TYPE_OUTFLOW`: money going out',
				),
		}),
	),
});
const cashFlowCategoriesDeleteInput = z.strictObject({
	id: segment.describe('ID of the category or subcategory to delete'),
});
const cashFlowCategoriesAssignInput = z.strictObject({
	body: z.strictObject({
		transaction_ids: z
			.array(identifier)
			.min(1)
			.max(100)
			.describe('UUIDs of the transactions to tag. Up to `100` per call.'),
		category_id: identifier.describe(
			'UUID of the cash flow category (or subcategory) to apply.',
		),
	}),
});
const cashFlowCategoriesUnassignInput = z.strictObject({
	body: z.strictObject({
		transaction_ids: z
			.array(identifier)
			.min(1)
			.max(100)
			.describe('UUIDs of the transactions to clear. Up to `100` per call.'),
	}),
});
const cashFlowScenariosListInput = z.strictObject({});
const cashFlowScenariosCreateInput = z.strictObject({
	body: z.strictObject({
		name: z
			.string()
			.min(1)
			.describe(
				'Display name of the new scenario. Must be non-empty and unique for the organization.',
			),
		color: z
			.enum([
				'SCENARIO_COLOR_ORANGE',
				'SCENARIO_COLOR_GREEN',
				'SCENARIO_COLOR_RED',
				'SCENARIO_COLOR_PURPLE',
				'SCENARIO_COLOR_CYAN',
				'SCENARIO_COLOR_YELLOW',
				'SCENARIO_COLOR_PEACH',
				'SCENARIO_COLOR_PURPLE_LIGHT',
				'SCENARIO_COLOR_PINK',
			])
			.optional()
			.describe(
				'Color key used to display the scenario. Defaults to `SCENARIO_COLOR_ORANGE` when omitted. `SCENARIO_COLOR_GREY` is reserved for the main scenario and cannot be assigned here.',
			),
		parent_id: identifier
			.optional()
			.describe(
				"ID of the scenario to derive from. Defaults to the organization's main scenario when omitted.",
			),
	}),
});
const cashFlowScenariosUpdateInput = z.strictObject({
	id: segment.describe('UUID of the cash flow scenario.'),
	body: some(
		z.strictObject({
			name: z
				.string()
				.optional()
				.describe(
					'New display name. Must be non-empty and unique for the organization when provided.',
				),
			color: z
				.enum([
					'SCENARIO_COLOR_ORANGE',
					'SCENARIO_COLOR_GREEN',
					'SCENARIO_COLOR_RED',
					'SCENARIO_COLOR_PURPLE',
					'SCENARIO_COLOR_CYAN',
					'SCENARIO_COLOR_YELLOW',
					'SCENARIO_COLOR_PEACH',
					'SCENARIO_COLOR_PURPLE_LIGHT',
					'SCENARIO_COLOR_PINK',
				])
				.optional()
				.describe(
					'New color key used to display the scenario. `SCENARIO_COLOR_GREY` is reserved for the main scenario and cannot be assigned here.',
				),
		}),
	),
});
const cashFlowScenariosDeleteInput = z.strictObject({
	id: segment.describe('UUID of the cash flow scenario.'),
});
const cashFlowTargetsListInput = z.strictObject({
	scenario_id: identifier
		.optional()
		.describe(
			"Scenario ID filter. Defaults to the organization's main scenario when omitted.",
		),
	category_id: identifier
		.optional()
		.describe(
			'Category ID filter. When omitted, targets for all categories are returned.',
		),
	from_year: z
		.number()
		.int()
		.optional()
		.describe(
			'Start year of the period range (inclusive). When omitted along with `from_month`, `to_year`, and `to_month`, defaults to the current year.',
		),
	from_month: z
		.number()
		.int()
		.optional()
		.describe(
			'Start month of the period range (inclusive, `1`-`12`). When omitted along with `from_year`, `to_year`, and `to_month`, defaults to the current month.',
		),
	to_year: z
		.number()
		.int()
		.optional()
		.describe(
			'End year of the period range (inclusive). When omitted along with `to_month`, `from_year`, and `from_month`, defaults to the same month next year.',
		),
	to_month: z
		.number()
		.int()
		.optional()
		.describe(
			'End month of the period range (inclusive, `1`-`12`). When omitted along with `to_year`, `from_year`, and `from_month`, defaults to the same month next year.',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination). The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Number of targets per page. Default `25`, max `1000` (cf. Pagination).',
		),
});
const cashFlowTargetsSetInput = z.strictObject({
	body: z.strictObject({
		targets: z
			.array(
				z.strictObject({
					scenario_id: identifier
						.optional()
						.describe(
							"Scenario ID. Defaults to the organization's main scenario when omitted.",
						),
					category_id: identifier.describe(
						'ID of the cash flow category this target applies to.',
					),
					year: z
						.number()
						.int()
						.describe('Year of the target period (e.g. `2025`).'),
					month: z
						.number()
						.int()
						.min(1)
						.max(12)
						.describe('Month of the target period (`1`-`12`).'),
					amount: z
						.strictObject({
							value: z.string().min(1),
							currency: z.string().min(1),
						})
						.describe('Target amount for the period.'),
				}),
			)
			.min(1),
	}),
});
const cashFlowTargetsDeleteInput = z.strictObject({
	scenario_id: identifier
		.optional()
		.describe(
			"Scenario ID. Defaults to the organization's main scenario when omitted.",
		),
	category_id: identifier.describe('ID of the cash flow category.'),
	year: z.number().int().describe('Year of the target period.'),
	month: z
		.number()
		.int()
		.min(1)
		.max(12)
		.describe('Month of the target period (`1`-`12`).'),
});
const payeesVerifyInput = z.strictObject({
	body: z.strictObject({
		iban: iban.describe('IBAN of the beneficiary account to be verified'),
		beneficiary_name: z
			.string()
			.min(1)
			.max(140)
			.describe('Name of the beneficiary to verify against the account'),
	}),
});
const payeesVerifyManyInput = z.strictObject({
	body: z.strictObject({
		requests: z
			.array(inBulkSingleRequest)
			.min(1)
			.max(400)
			.describe('List of verification requests to be processed in bulk'),
	}),
});
const sepaTransfersListInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			"Returned page (cf. Pagination). Must be an integer of 1 or more. `page` × `per_page` can't exceed 10,000. Past that, the API returns a 422. To reach transfers beyond that, narrow your filters (e.g. `updated_at_from`/`updated_at_to`, `scheduled_date_from`/`scheduled_date_to`).",
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of records per page. Must be between 1 and 100. The default is 100.',
		),
	status: z
		.array(z.enum(['pending', 'processing', 'canceled', 'declined', 'settled']))
		.min(1)
		.optional()
		.describe(
			'Transfers can be filtered by their `status`. This filter accepts an array of statuses.',
		),
	updated_at_from: moment
		.optional()
		.describe(
			'Transfers can be filtered by their `updated_at` property. This filter can be used in combination with the `updated_at_to` query parameter to get transfers updated within a specific timeframe.',
		),
	updated_at_to: moment
		.optional()
		.describe(
			'Transfers can be filtered by their `updated_at` property. This filter can be used in combination with the `updated_at_from` query parameter to get external transfers updated within a specific timeframe.',
		),
	scheduled_date_from: day
		.optional()
		.describe(
			'Transfers can be filtered by their `scheduled_date` property. This filter can be used in combination with the `scheduled_date_to` query parameter to get transfers scheduled within a specific timeframe.',
		),
	scheduled_date_to: day
		.optional()
		.describe(
			'Transfers can be filtered by their `scheduled_date` property. This filter can be used in combination with the `scheduled_date_from` query parameter to get transfers scheduled within a specific timeframe.',
		),
	beneficiary_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Transfers can be filtered by their `beneficiary_id`. You can provide a list of ids.',
		),
	sort_by: z
		.enum([
			'updated_at:asc',
			'updated_at:desc',
			'scheduled_date:asc',
			'scheduled_date:desc',
		])
		.optional()
		.describe(
			'Transfers can be sorted by their `scheduled_date` / `updated_at` property in 2 possible orders: `asc` (Ascending) / `desc` (Descending). The default is updated_at:desc.',
		),
	ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Transfers can be filtered by their `id`. You can provide a list of ids.',
		),
	recurring_transfer_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Transfers can be filtered by the Recurring Transfer that created them.',
		),
});
const sepaTransfersGetInput = z.strictObject({
	id: segment.describe('ID of the SEPA transfer'),
});
const sepaTransfersCreateInput = z.strictObject({
	payee_name: payeeName,
	match_result: matchResult,
	body: z
		.strictObject({
			vop_proof_token: z
				.string()
				.min(1)
				.describe(
					'The token of proof_token from payees.verify. Look at its match_result first: anything but MATCH_RESULT_MATCH can mean that the money goes to someone else.',
				),
			transfer: z.strictObject({
				beneficiary_id: identifier
					.describe('A saved beneficiary, from beneficiaries.list.')
					.optional(),
				beneficiary: payee
					.describe(
						'Someone who is not saved yet. Qonto saves them. If the IBAN is saved already, the name and the other details you give here replace the saved ones.',
					)
					.optional(),
				bank_account_id: identifier.describe(
					'The ID of the bank account from which the amount will be debited from.',
				),
				reference: z
					.string()
					.min(1)
					.max(140)
					.describe('The reference of the transfer'),
				amount: money.describe(
					'In the currency of the bank account, such as \"100.50\".',
				),
				scheduled_date: day
					.optional()
					.describe(
						'The date for the transfer to be executed in YYYY-MM-DD format. If not provided, the transfer will be executed the same day or the next available date.',
					),
				note: z.string().optional().describe('A note for the transfer'),
				attachment_ids: z
					.array(identifier)
					.max(5)
					.optional()
					.describe(
						'You can link up to 5 attachments per transfer by passing the `attachment_ids` parameter. You can upload your attachments using our with attachments.upload endpoint. Note: For SEPA transfers above 30,000 EUR at least one attachment is required',
					),
			}),
		})
		.refine(
			(v) =>
				(v.transfer.beneficiary_id === undefined) !==
				(v.transfer.beneficiary === undefined),
			{
				path: ['transfer', 'beneficiary_id'],
				message: 'Give either beneficiary_id or beneficiary',
			},
		),
	idempotency_key: headerText.describe(
		'A unique text, such as a UUID: a new one for each new request, and the same one to repeat a request whose answer was lost or that had to be confirmed. A new one there can do it twice. Qonto keeps it for 30 minutes: the same text returns the first answer, even if the request differs, and nothing new is made. After that the same text does it again, so look at the list first.',
	),
	sca_session_token: headerText
		.optional()
		.describe(
			'Leave it out at first. When the reply says sca_required, wait until scaSessions.get answers allow, then send the same request again, with the same idempotency_key when it has one, and the token of that reply.',
		),
	sca_method: z
		.enum(['paired-device', 'passkey'])
		.optional()
		.describe(
			'How the person confirms: in the Qonto app on their phone (paired-device, the default) or with a passkey. Send the same value both times.',
		),
});
const sepaTransfersCancelInput = z.strictObject({
	id: segment.describe('ID of the SEPA transfer'),
});
const recurringTransfersListInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Page number for pagination. Must be greater than 0. The default is 1.',
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of records per page. Must be between 1 and 100. The default is 100.',
		),
});
const recurringTransfersGetInput = z.strictObject({
	id: segment.describe('ID of the SEPA recurring transfer'),
});
const recurringTransfersCreateInput = z.strictObject({
	payee_name: payeeName,
	match_result: matchResult,
	body: z
		.strictObject({
			vop_proof_token: z
				.string()
				.min(1)
				.describe(
					'The token of proof_token from payees.verify. Look at its match_result first: anything but MATCH_RESULT_MATCH can mean that the money goes to someone else.',
				),
			recurring_transfer: z.strictObject({
				beneficiary_id: identifier
					.describe('A saved beneficiary, from beneficiaries.list.')
					.optional(),
				beneficiary: payee
					.describe(
						'Someone who is not saved yet. Qonto saves them. If the IBAN is saved already, the name and the other details you give here replace the saved ones.',
					)
					.optional(),
				bank_account_id: identifier.describe(
					'ID of the bank account to debit from',
				),
				reference: z
					.string()
					.min(1)
					.max(140)
					.describe('Payment reference (max 140 characters)'),
				amount: money.describe(
					'In the currency of the bank account, such as \"100.50\".',
				),
				frequency: z
					.enum(['weekly', 'monthly', 'quarterly', 'half_yearly', 'yearly'])
					.describe('Frequency of the recurring transfer'),
				first_execution_date: day.describe(
					'First execution date (must be in the future)',
				),
				last_execution_date: lastDay.describe(
					'The last day it may run, or null to repeat without an end.',
				),
				note: z
					.string()
					.max(140)
					.optional()
					.describe('Optional note (max 140 characters)'),
				attachment_ids: z
					.array(identifier)
					.max(5)
					.optional()
					.describe('Array of attachment IDs (max 5)'),
			}),
		})
		.refine(
			(v) =>
				(v.recurring_transfer.beneficiary_id === undefined) !==
				(v.recurring_transfer.beneficiary === undefined),
			{
				path: ['recurring_transfer', 'beneficiary_id'],
				message: 'Give either beneficiary_id or beneficiary',
			},
		),
	idempotency_key: headerText.describe(
		'A unique text, such as a UUID: a new one for each new request, and the same one to repeat a request whose answer was lost or that had to be confirmed. A new one there can do it twice. Qonto keeps it for 30 minutes: the same text returns the first answer, even if the request differs, and nothing new is made. After that the same text does it again, so look at the list first.',
	),
	sca_session_token: headerText
		.optional()
		.describe(
			'Leave it out at first. When the reply says sca_required, wait until scaSessions.get answers allow, then send the same request again, with the same idempotency_key when it has one, and the token of that reply.',
		),
	sca_method: z
		.enum(['paired-device', 'passkey'])
		.optional()
		.describe(
			'How the person confirms: in the Qonto app on their phone (paired-device, the default) or with a passkey. Send the same value both times.',
		),
});
const recurringTransfersCancelInput = z.strictObject({
	id: segment.describe('ID of the SEPA recurring transfer'),
});
const bulkTransfersListInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Page number for pagination. Must be greater than 0. The default is 1.',
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of records per page. Must be between 1 and 100. The default is 100.',
		),
});
const bulkTransfersGetInput = z.strictObject({
	id: segment.describe('Unique identifier of the bulk transfer.'),
});
const bulkTransfersCreateInput = z.strictObject({
	body: z
		.strictObject({
			vop_proof_token: z
				.string()
				.min(1)
				.describe(
					'The token of proof_token from payees.verifyMany, for exactly the same IBANs. Look at each match_result first.',
				),
			bank_account_id: identifier.describe(
				'The ID of the bank account from which the amount will be debited from.',
			),
			is_aggregated: z
				.boolean()
				.optional()
				.describe(
					'When `true`, all transfers in the batch appear as a single aggregate transaction on the account instead of N individual debit lines. The aggregate status updates automatically as child transfers settle. Requires `reference` to be set. The default is false.',
				),
			reference: z
				.string()
				.max(255)
				.optional()
				.describe(
					'Label for the aggregate transaction shown on the account (e.g. `"October payroll"`). Required when `is_aggregated` is `true`. Ignored when `is_aggregated` is `false`.',
				),
			bulk_transfers: z
				.array(
					z.strictObject({
						beneficiary_id: identifier
							.describe('A saved beneficiary, from beneficiaries.list.')
							.optional(),
						beneficiary: payee
							.describe(
								'Someone who is not saved yet. Qonto saves them. If the IBAN is saved already, the name and the other details you give here replace the saved ones.',
							)
							.optional(),
						reference: z
							.string()
							.min(1)
							.max(140)
							.describe('The reference of the transfer'),
						amount: money.describe(
							'In the currency of the bank account, such as \"100.50\".',
						),
						scheduled_date: day
							.optional()
							.describe(
								'The date for the transfer to be executed in YYYY-MM-DD format. If not provided, the transfer will be executed the same day or the next available date.',
							),
						note: z.string().optional().describe('A note for the transfer'),
						attachment_ids: z
							.array(identifier)
							.optional()
							.describe(
								'You can link up to 5 attachments per transfer by passing the `attachment_ids` parameter. You can upload your attachments using our with attachments.upload endpoint. Note: For SEPA transfers above 30,000 EUR at least one attachment is required',
							),
						client_transfer_id: identifier.describe(
							'Your own ID for this transfer: a new one for each new transfer, and the same one when the same batch is sent again.',
						),
						payee_name: payeeName,
						match_result: matchResult,
					}),
				)
				.min(1)
				.max(400)
				.describe('List of SEPA transfers to process (up to 400).'),
		})
		.refine(
			(v) =>
				v.bulk_transfers.every(
					(t) =>
						(t.beneficiary_id === undefined) !== (t.beneficiary === undefined),
				),
			{
				path: ['bulk_transfers'],
				message: 'Give either beneficiary_id or beneficiary for each transfer',
			},
		)
		.refine((v) => !v.is_aggregated || v.reference !== undefined, {
			path: ['reference'],
			message: 'Give the reference that the one line on the account shows',
		}),
	idempotency_key: headerText.describe(
		'A unique text, such as a UUID: a new one for each new request, and the same one to repeat a request whose answer was lost or that had to be confirmed. A new one there can do it twice. Qonto keeps it for 30 minutes: the same text returns the first answer, even if the request differs, and nothing new is made. After that the same text does it again, so look at the list first.',
	),
	sca_session_token: headerText
		.optional()
		.describe(
			'Leave it out at first. When the reply says sca_required, wait until scaSessions.get answers allow, then send the same request again, with the same idempotency_key when it has one, and the token of that reply.',
		),
	sca_method: z
		.enum(['paired-device', 'passkey'])
		.optional()
		.describe(
			'How the person confirms: in the Qonto app on their phone (paired-device, the default) or with a passkey. Send the same value both times.',
		),
});
const internalTransfersCreateInput = z.strictObject({
	body: z.strictObject({
		internal_transfer: z.strictObject({
			debit_iban: iban.describe('IBAN of account to debit.'),
			credit_iban: iban.describe('IBAN of account to credit.'),
			reference: z
				.string()
				.min(1)
				.max(99)
				.describe(
					'Can be used to enter transfer details to further describe the transfer. Maximum `reference` length is `99` characters.',
				),
			amount: money.describe(
				'Corresponds to the amount of the transaction in the `currency` of the bank account.',
			),
			currency: z.literal('EUR').describe('Only accepts "EUR".'),
		}),
	}),
	idempotency_key: headerText.describe(
		'A unique text, such as a UUID: a new one for each new request, and the same one to repeat a request whose answer was lost or that had to be confirmed. A new one there can do it twice. Qonto keeps it for 30 minutes: the same text returns the first answer, even if the request differs, and nothing new is made. After that the same text does it again, so look at the list first.',
	),
});
const beneficiariesListInput = z.strictObject({
	iban: z.array(z.string()).min(1).optional().describe('Filter by IBAN'),
	status: z
		.array(z.enum(['pending', 'validated', 'declined']))
		.min(1)
		.optional()
		.describe('Filter by status'),
	trusted: z.boolean().optional().describe('Filter by trusted status'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number. The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Number of items per page. The default is 25.'),
	sort_by: z
		.enum(['updated_at:desc', 'updated_at:asc'])
		.optional()
		.describe(
			'Sort by property and direction (format is `property:direction`). The default is updated_at:desc.',
		),
});
const beneficiariesGetInput = z.strictObject({
	id: segment.describe('Beneficiary ID'),
});
const beneficiariesCreateInput = z.strictObject({
	body: z.strictObject({ beneficiary: inSepaBeneficiaryCreate }),
	idempotency_key: headerText.describe(
		'A unique text, such as a UUID: a new one for each new request, and the same one to repeat a request whose answer was lost or that had to be confirmed. A new one there can do it twice. Qonto keeps it for 30 minutes: the same text returns the first answer, even if the request differs, and nothing new is made. After that the same text does it again, so look at the list first.',
	),
});
const beneficiariesUpdateInput = z.strictObject({
	id: segment.describe('Beneficiary ID'),
	body: z.strictObject({ beneficiary: inSepaBeneficiaryUpdate }),
});
const beneficiariesUntrustInput = z.strictObject({
	body: z.strictObject({
		ids: z
			.array(identifier)
			.min(1)
			.max(400)
			.describe('Array of beneficiary IDs to trust/untrust'),
	}),
});
const beneficiariesDeleteInput = z.strictObject({
	id: segment.describe('Beneficiary ID'),
});
const internationalGetEligibilityInput = z.strictObject({});
const internationalListCurrenciesInput = z.strictObject({
	source: z.string().min(1).describe('The source currency for the transfer'),
});
const internationalListBeneficiariesInput = z.strictObject({
	currency: z
		.string()
		.min(1)
		.describe(
			'The currency of the international beneficiaries to retrieve (ISO 4217 format, alpha 3)',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination).'),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Number of beneficiaries per page (cf. Pagination).'),
});
const internationalListTransfersInput = z.strictObject({
	bank_account_id: identifier
		.optional()
		.describe('Only return transfers debited from this bank account.'),
	status: z
		.array(z.enum(['pending', 'processing', 'settled', 'declined', 'canceled']))
		.min(1)
		.optional()
		.describe(
			'Filter by one or more transfer statuses. Repeat the parameter to pass several values (e.g. `?status=pending&status=processing`).',
		),
	updated_at_from: moment
		.optional()
		.describe(
			'Only return transfers updated at or after this timestamp (RFC 3339).',
		),
	updated_at_to: moment
		.optional()
		.describe(
			'Only return transfers updated at or before this timestamp (RFC 3339).',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination). The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of transfers per page (cf. Pagination). Values above the maximum are capped. The default is 25.',
		),
});
const internationalGetTransferInput = z.strictObject({
	id: segment.describe('Unique identifier of the international transfer.'),
});
const internationalCreateQuoteInput = z.strictObject({
	body: z
		.strictObject({
			source_currency: z
				.string()
				.min(1)
				.describe('The currency of the source account.'),
			target_currency: z
				.string()
				.min(1)
				.describe('The currency of the target account.'),
			source_amount: money
				.optional()
				.describe(
					'The amount to be transferred from the source account. If `source_amount` is defined, then the `target_amount` must not be defined.',
				),
			target_amount: money
				.optional()
				.describe(
					'The amount to be received in the target account. If `target_amount` is defined, then the `source_amount` must not be defined.',
				),
		})
		.refine(
			(v) =>
				(v.source_amount === undefined) !== (v.target_amount === undefined),
			{
				path: ['source_amount'],
				message: 'Give either source_amount or target_amount',
			},
		),
});
const internationalGetBeneficiaryRequirementsInput = z.strictObject({
	body: z.strictObject({
		quote_id: identifier.describe('Unique identifier for the quote.'),
		beneficiary_id: identifier
			.optional()
			.describe(
				'Unique identifier for the beneficiary (null if creating a new beneficiary).',
			),
		payload: z
			.strictObject({
				currency: z
					.string()
					.min(1)
					.describe(
						'Currency the beneficiary receives money in (ISO 4217 format, alpha 3).',
					),
				type: z
					.string()
					.optional()
					.describe('The type of the beneficiary selected'),
				details: z
					.record(z.string(), z.json())
					.describe('What is filled in so far. Start with an empty object.'),
				legal_type: z
					.enum(['LEGAL_TYPE_PERSON', 'LEGAL_TYPE_COMPANY'])
					.describe(
						'Legal type of the beneficiary. The requirements returned by this endpoint depend on the legal type (e.g. natural persons require first/last name and date of birth; companies require registered name).',
					),
			})
			.describe('Data collected from the user to create the beneficiary.'),
	}),
});
const internationalCreateBeneficiaryInput = z.strictObject({
	body: z.strictObject({
		quote_id: identifier.describe('The quote unique identifier'),
		payload: z.strictObject({
			currency: z
				.string()
				.min(1)
				.describe(
					'Currency the beneficiary receives money in (ISO 4217 format, alpha 3).',
				),
			type: z
				.enum(['aba', 'swift_code'])
				.describe(
					'Payment method the beneficiary receives money in (aba or swift_code)',
				),
			details: z
				.record(z.string(), z.json())
				.describe('The fields from international.getBeneficiaryRequirements.'),
			legal_type: z
				.enum(['LEGAL_TYPE_PERSON', 'LEGAL_TYPE_COMPANY'])
				.describe(
					'Legal type of the beneficiary. Set at creation time and cannot be changed via update. Required to comply with the EU Travel Rule (Regulation 2023/1113), which mandates structured payee identification for natural persons.',
				),
			owned_by_customer: z
				.boolean()
				.describe(
					'Whether the beneficiary account is owned by the same organization (self-transfer). Set at creation time and cannot be changed via update.',
				),
		}),
	}),
});
const internationalUpdateBeneficiaryInput = z.strictObject({
	id: segment,
	body: z.strictObject({
		quote_id: identifier.describe('The quote unique identifier'),
		payload: z.strictObject({
			currency: z
				.string()
				.min(1)
				.describe(
					'Currency the beneficiary receives money in (ISO 4217 format, alpha 3).',
				),
			type: z
				.enum(['aba', 'swift_code'])
				.describe(
					'Payment method the beneficiary receives money in (aba or swift_code)',
				),
			details: z
				.record(z.string(), z.json())
				.describe('The fields from international.getBeneficiaryRequirements.'),
		}),
	}),
});
const internationalDeleteBeneficiaryInput = z.strictObject({ id: segment });
const internationalGetTransferRequirementsInput = z.strictObject({
	body: z.strictObject({
		quote_id: identifier.describe('The quote unique identifier'),
		target_account_id: identifier.describe(
			'The beneficiary\'s `target_account_id`, as returned when the beneficiary is created or updated. Send it as a string, even though the beneficiary endpoints return it as a number: `123456` becomes `"123456"`.',
		),
		details: z
			.record(z.string(), z.json())
			.describe('What is filled in so far. Start with an empty object.'),
	}),
});
const internationalCreateTransferInput = z.strictObject({
	payee_name: payeeName,
	body: z.strictObject({
		beneficiary_id: identifier.describe('The beneficiary unique identifier'),
		bank_account_id: identifier.describe('The bank account unique identifier'),
		quote_id: identifier.describe('The quote unique identifier'),
		target_account_id: identifier.describe(
			'The beneficiary\'s `target_account_id`, as returned when the beneficiary is created or updated. Send it as a string, even though the beneficiary endpoints return it as a number: `123456` becomes `"123456"`.',
		),
		attachment_ids: z
			.array(identifier)
			.optional()
			.describe('List of attachment IDs associated with the transaction'),
		details: z
			.record(z.string(), z.json())
			.describe('The fields from international.getTransferRequirements.'),
		source_amount: z.strictObject({
			currency: z
				.string()
				.min(1)
				.describe('The currency of the source account.'),
			value: money.describe(
				'The amount to be transferred from the source account.',
			),
		}),
		target_amount: z.strictObject({
			currency: z
				.string()
				.min(1)
				.describe('The currency of the target account.'),
			value: money.describe(
				'The amount to be transferred from the target account.',
			),
		}),
	}),
	idempotency_key: headerText.describe(
		'A unique text, such as a UUID: a new one for each new request, and the same one to repeat a request whose answer was lost or that had to be confirmed. A new one there can do it twice. Qonto keeps it for 30 minutes: the same text returns the first answer, even if the request differs, and nothing new is made. After that the same text does it again, so look at the list first.',
	),
	sca_session_token: headerText
		.optional()
		.describe(
			'Leave it out at first. When the reply says sca_required, wait until scaSessions.get answers allow, then send the same request again, with the same idempotency_key when it has one, and the token of that reply.',
		),
	sca_method: z
		.enum(['paired-device', 'passkey'])
		.optional()
		.describe(
			'How the person confirms: in the Qonto app on their phone (paired-device, the default) or with a passkey. Send the same value both times.',
		),
});
const requestsListInput = z.strictObject({
	status: z
		.array(z.enum(['pending', 'approved', 'canceled', 'declined']))
		.min(1)
		.optional()
		.describe(
			'Requests can be filtered by their `status`. This filter accepts an array of the following statuses: `pending`: a request still waiting for final status. - `approved`: a request that has been approved by approver. Final status. - `declined`: a request that has been declined by approver. Final status. - `canceled`: a request that has been canceled by requester.',
		),
	request_type: z
		.array(
			z.enum([
				'transfer',
				'multi_transfer',
				'flash_card',
				'virtual_card',
				'expense_report',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Requests can be filtered by their `request_type`. This filter accepts an array of the following statuses: - `flash_card`: a flash card is a non-physical card with a budget and a last day of validity. The card becomes inactive after the budget is totally spent or the last date of validity is past. Above that, transactions will be refused.',
		),
	created_at_from: moment
		.optional()
		.describe('Requests can be filtered by their `created_at` property.'),
	processed_at_from: moment
		.optional()
		.describe('Requests can be filtered by their `processed_at` property.'),
	sort_by: z
		.string()
		.optional()
		.describe(
			'Requests can be sorted by a specific property and order. Property: `processed_at`, `created_at` or `status` Order: `asc` (Ascending) / `desc` (Descending) Do note: Sorting by `status:asc` returns a list of requests with statuses in the following order: `pending`, `approved`, `declined`, `canceled`. The default is created_at:desc.',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination).'),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Number of requests per page (cf. Pagination).'),
});
const requestsDeclineInput = z.strictObject({
	request_type: z
		.enum(['flash_cards', 'virtual_cards', 'transfers', 'multi_transfers'])
		.describe('Type of a request to be declined.'),
	id: segment.describe('UUID of the request to be processed.'),
	body: z.strictObject({ declined_note: z.string().min(1) }),
	idempotency_key: headerText.describe(
		'A unique text, such as a UUID: a new one for each new request, and the same one to repeat a request whose answer was lost or that had to be confirmed. A new one there can do it twice. Qonto keeps it for 30 minutes: the same text returns the first answer, even if the request differs, and nothing new is made. After that the same text does it again, so look at the list first.',
	),
});
const requestsCreateTransferInput = z.strictObject({
	body: z
		.strictObject({
			request_transfer: z.strictObject({
				note: z
					.string()
					.min(1)
					.describe(
						'Description of a nature of request. Helps approver to understand the reason of this request.',
					),
				credit_iban: iban.describe(
					'International beneficiary Bank Account Identifier (IBAN) of creditor. Must respect ISO 13616.',
				),
				credit_account_name: z
					.string()
					.min(1)
					.max(140)
					.describe(
						'Free format for the name of the beneficiary. Limited to 140 chars.',
					),
				credit_account_currency: z
					.string()
					.min(1)
					.describe('ISO 4217 formatted. Allowed values: EUR.'),
				amount: money.describe(
					'Should be decimal with 2 digits after coma, ex: "1", "1.99", "1.1"',
				),
				currency: z
					.string()
					.min(1)
					.describe('ISO 4217 formatted. Allowed values: EUR.'),
				reference: z
					.string()
					.min(1)
					.max(140)
					.describe('Reference of a transfer. Limited to 140 chars.'),
				attachment_ids: z.array(identifier).optional(),
				scheduled_date: day
					.optional()
					.describe(
						'Start date of the transfer (YYYY-MM-DD). If the request is approved, the transfer will be executed on this date at midnight (GMT). Required when `recurrence` is set. Optional otherwise — defaults to the current date.',
					),
				recurrence: z
					.enum(['weekly', 'monthly', 'quarterly', 'half_yearly', 'yearly'])
					.optional()
					.describe(
						'Frequency of the standing order. When set, the transfer repeats automatically at the given frequency starting from `scheduled_date`. When `recurrence` is present, `scheduled_date` must also be provided. Use `last_recurrence_date` to set an end date for the standing order — if omitted, the standing order runs indefinitely.',
					),
				last_recurrence_date: day
					.nullable()
					.describe(
						'With recurrence: the last day it may run, or null to repeat without an end.',
					)
					.optional(),
				debit_iban: iban
					.optional()
					.describe(
						'International Bank Account Identifier (IBAN) of the debit account. Must respect ISO 13616. Must match an active bank account of the authenticated organization.',
					),
			}),
		})
		.refine(
			(v) =>
				v.request_transfer.recurrence === undefined ||
				v.request_transfer.scheduled_date !== undefined,
			{
				path: ['request_transfer', 'scheduled_date'],
				message: 'Give the scheduled_date the first transfer runs on',
			},
		)
		.refine(
			(v) =>
				(v.request_transfer.recurrence === undefined) ===
				(v.request_transfer.last_recurrence_date === undefined),
			{
				path: ['request_transfer', 'last_recurrence_date'],
				message:
					'Give the last day together with recurrence, or null to repeat without an end',
			},
		)
		.transform(({ request_transfer: { last_recurrence_date, ...rest } }) => ({
			request_transfer: {
				...rest,
				...(last_recurrence_date && { last_recurrence_date }),
			},
		})),
	idempotency_key: headerText.describe(
		'A unique text, such as a UUID: a new one for each new request, and the same one to repeat a request whose answer was lost or that had to be confirmed. A new one there can do it twice. Qonto keeps it for 30 minutes: the same text returns the first answer, even if the request differs, and nothing new is made. After that the same text does it again, so look at the list first.',
	),
});
const requestsCreateTransfersInput = z.strictObject({
	body: z.strictObject({
		request_multi_transfer: z.strictObject({
			note: z
				.string()
				.min(1)
				.describe(
					'Description of a nature of request. Helps approver to understand the reason of this request.',
				),
			transfers: z
				.array(
					z.strictObject({
						amount: money.describe(
							'Should be decimal with 2 digits after coma, ex: "1", "1.99", "1.1"',
						),
						currency: z
							.string()
							.min(1)
							.describe(
								'ISO 4217 formatted. Can be either the currency of the debit_iban or the currency of the beneficiary. Allowed values: EUR',
							),
						credit_iban: iban.describe(
							'International beneficiary Bank Account Identifier (IBAN) of creditor. Must respect ISO 13616.',
						),
						credit_account_name: z
							.string()
							.min(1)
							.max(140)
							.describe(
								'Free format for the name of the beneficiary. Limited to 140 chars.',
							),
						credit_account_currency: z
							.string()
							.min(1)
							.describe(
								'ISO 4217 formatted. Can be either the currency of the debit_iban or the currency of the beneficiary. Allowed values: EUR',
							),
						reference: z
							.string()
							.min(1)
							.max(140)
							.describe('Reference of a transfer. Limited to 140 chars.'),
						attachment_ids: z
							.array(identifier)
							.optional()
							.describe(
								'Attachments linked to this transfer. At least one is required for a transfer of €30,000 or more.',
							),
					}),
				)
				.min(1)
				.max(400),
			scheduled_date: day
				.optional()
				.describe(
					'If the request is approved, the transfers will be executed on the `scheduled_date` (YYYY-MM-DD) at midnight (GMT). The default is Current date or next banking day.',
				),
			debit_iban: iban
				.optional()
				.describe(
					'International beneficiary Bank Account Identifier (IBAN) of debitor. Must respect ISO 13616.',
				),
		}),
	}),
	idempotency_key: headerText.describe(
		'A unique text, such as a UUID: a new one for each new request, and the same one to repeat a request whose answer was lost or that had to be confirmed. A new one there can do it twice. Qonto keeps it for 30 minutes: the same text returns the first answer, even if the request differs, and nothing new is made. After that the same text does it again, so look at the list first.',
	),
});
const requestsCreateFlashCardInput = z.strictObject({
	body: z.strictObject({
		request_flash_card: z.strictObject({
			note: z
				.string()
				.optional()
				.describe(
					'Description of a nature of request. Helps approver to understand the reason of this request.',
				),
			payment_lifespan_limit: money.describe(
				'Should be decimal with 2 digits after coma, ex: "1", "1.99", "1.1"',
			),
			pre_expires_at: moment.describe(
				'Date time when the card will be expired. Must be in the future and not more than 1 year from now.',
			),
		}),
	}),
});
const requestsCreateVirtualCardInput = z.strictObject({
	body: z.strictObject({
		request_virtual_card: z.strictObject({
			note: z
				.string()
				.optional()
				.describe(
					'Description of a nature of request. Helps approver to understand the reason of this request.',
				),
			payment_monthly_limit: money.describe(
				'Should be decimal with 2 digits after coma, ex: "1", "1.99", "1.1"',
			),
			card_level: z
				.enum(['virtual', 'virtual_partner'])
				.optional()
				.describe('Which card level to request. The default is virtual.'),
			card_design: z
				.string()
				.optional()
				.describe(
					'Design of the card to request. If not provided, the default design will be used.',
				),
		}),
	}),
});
const cardsListInput = z.strictObject({
	query: z
		.string()
		.optional()
		.describe(
			'Text search can be performed on the following fields: - memberships.first_name - memberships.last_name - cards.id - cards.nickname - cards.last_digits - cards.status - cards.pre_expires_at - cards.exp_year - cards.exp_month',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination). The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of cards per page (cf. Pagination). The default is 100.'),
	sort_by: z
		.string()
		.optional()
		.describe(
			'Cards can be sorted by a specific property and order. Property: `status`, `nickname`, `last_activity_at` or `created_at` Order: `asc` (Ascending) / `desc` (Descending). The default is status:asc.',
		),
	holder_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Cards can be filtered by their `holder_id`.'),
	statuses: z
		.array(
			z.enum([
				'pending',
				'live',
				'paused',
				'stolen',
				'lost',
				'pin_blocked',
				'discarded',
				'expired',
				'shipped_lost',
				'onhold',
				'order_canceled',
				'pre_expired',
				'abusive',
			]),
		)
		.min(1)
		.optional()
		.describe('Cards can be filtered by their `status`.'),
	bank_account_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Cards can be filtered by their `bank_account_id`.'),
	card_levels: z
		.array(
			z.enum([
				'standard',
				'plus',
				'metal',
				'mirror',
				'ultra',
				'virtual',
				'virtual_partner',
				'flash',
				'advertising',
			]),
		)
		.min(1)
		.optional()
		.describe('Cards can be filtered by their `card_level`.'),
	ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Cards can be filtered by their `id`.'),
});
const cardsListAppearancesInput = z.strictObject({});
const cardsCreateInput = z.strictObject({
	body: z
		.union([
			z.strictObject({
				card: z.strictObject({
					ship_to_business: z
						.boolean()
						.describe(
							'Whether the card is shipped to the business location, which is the organisation address as registered in Qonto.',
						),
					atm_option: z.boolean(),
					nfc_option: z.boolean(),
					foreign_option: z.boolean(),
					online_option: z.boolean(),
					atm_monthly_limit: z.number().int().min(10).max(3000).optional(),
					atm_daily_limit_option: z.boolean().optional(),
					atm_daily_limit: z.number().int().min(10).max(3000).optional(),
					payment_monthly_limit_option: z
						.boolean()
						.optional()
						.describe(
							'Flag indicating whether the total amount per month limit should be applied to payments',
						),
					payment_monthly_limit: z
						.number()
						.int()
						.min(0)
						.max(200000)
						.describe('Total of payment limit by month (unit: euro).'),
					payment_daily_limit_option: z
						.boolean()
						.optional()
						.describe(
							'Flag indicating whether the total amount per day limit should be applied to payments',
						),
					payment_daily_limit: z
						.number()
						.int()
						.min(0)
						.max(60000)
						.optional()
						.describe('Total of payment limit per day.'),
					payment_transaction_limit_option: z
						.boolean()
						.optional()
						.describe(
							'Flag indicating whether the total amount per transaction limit should be applied to payments',
						),
					payment_transaction_limit: z
						.number()
						.int()
						.optional()
						.describe('Total of payment limit per transaction.'),
					active_days: z
						.array(
							z.union([
								z.literal(1),
								z.literal(2),
								z.literal(3),
								z.literal(4),
								z.literal(5),
								z.literal(6),
								z.literal(7),
							]),
						)
						.optional()
						.describe(
							'Days card is active i.e. [1-7]. ISO8601: starts on Monday with 1.',
						),
					holder_id: identifier.describe(
						'The membership identifier of the card holder.',
					),
					initiator_id: identifier.describe(
						'The membership identifier of the card holder.',
					),
					organization_id: identifier.describe(
						'The ID of the organization the card belongs to.',
					),
					bank_account_id: identifier.describe(
						'The id of the bank account to which the card is attached',
					),
					address: inCardAddress
						.optional()
						.describe(
							'Address used for the delivery of the card if not shipping to the business address',
						),
					card_level: z.enum(['standard', 'plus', 'metal']),
					categories: z
						.array(z.string())
						.optional()
						.describe(
							"By default it's empty array - []. If it's empty array - [] means that category restrictions are turned off and all the categories are allowed. Can be set to not empty only for organizations with price plan starting from Team.",
						),
					card_design: z
						.enum([
							'standard.recycled.plastic.2023',
							'plus.recycled.plastic.silver.2023',
							'plus.recycled.plastic.black.2023',
							'plus.recycled.plastic.lilac.2023',
							'metal.graphite.black.2019',
							'metal.mineral.gray.2024',
							'metal.sand.gold.2024',
							'virtual.default.2017',
							'virtual.blueberry.2025',
							'virtual.sakura.2025',
							'virtual.plum.2025',
							'virtual.dawn.2025',
							'virtual.together.or.nothing.2025',
							'virtual.gus.gus.2025',
							'virtual.forever.bound.2025',
							'virtual.puzzle.2025',
							'flash.default.2021',
							'advertising.default.2023',
						])
						.optional()
						.describe(
							'The visuals for the card are specified according to the card level. For example, "standard.recycled.plastic.2023" is available only for the standard design level, while "plus.recycled.plastic.lilac.2023" is available only for the plus design level.',
						),
					type_of_print: z
						.enum(['print', 'embossed'])
						.nullable()
						.optional()
						.describe(
							'Specifies how the card information is presented on the physical card. This property is exclusively available for `plus` cards; other card levels must omit the value.',
						),
				}),
			}),
			z.strictObject({
				card: z.strictObject({
					payment_monthly_limit: z
						.number()
						.int()
						.min(0)
						.max(200000)
						.describe('Total of payment limit by month (unit: euro).'),
					payment_daily_limit: z
						.number()
						.int()
						.min(0)
						.max(60000)
						.optional()
						.describe('Total of payment limit per day.'),
					payment_daily_limit_option: z
						.boolean()
						.optional()
						.describe(
							'Flag indicating whether the total amount per day limit should be applied to payments',
						),
					payment_transaction_limit: z
						.number()
						.int()
						.optional()
						.describe('Total of payment limit per transaction.'),
					payment_transaction_limit_option: z
						.boolean()
						.optional()
						.describe(
							'Flag indicating whether the total amount per transaction limit should be applied to payments',
						),
					active_days: z
						.array(
							z.union([
								z.literal(1),
								z.literal(2),
								z.literal(3),
								z.literal(4),
								z.literal(5),
								z.literal(6),
								z.literal(7),
							]),
						)
						.optional()
						.describe(
							'Days card is active i.e. [1-7]. ISO8601: starts on Monday with 1.',
						),
					holder_id: identifier.describe(
						'The membership identifier of the card holder.',
					),
					initiator_id: identifier.describe(
						'The membership identifier for the initiator of the card order.',
					),
					organization_id: identifier.describe(
						'The ID of the organization the card belongs to.',
					),
					bank_account_id: identifier.describe(
						'The id of the bank account to which the card is attached',
					),
					card_level: z
						.enum(['virtual', 'virtual_partner'])
						.describe('The default is virtual.'),
					categories: z
						.array(z.string())
						.optional()
						.describe(
							"By default it's empty array - []. If it's empty array - [] means that category restrictions are turned off and all the categories are allowed. Can be set to not empty only for organizations with price plan starting from Team.",
						),
				}),
			}),
			z.strictObject({
				card: z.strictObject({
					payment_lifespan_limit: z
						.number()
						.int()
						.min(5)
						.max(20000)
						.describe(
							'Total of payment limit until card expires (unit: euro). Applicable only for Flash cards. The default is 100.',
						),
					pre_expires_at: moment
						.nullable()
						.describe('Flash card will be valid until this date.'),
					holder_id: identifier.describe(
						'The membership identifier of the card holder.',
					),
					initiator_id: identifier.describe(
						'The membership identifier for the initiator of the card order.',
					),
					organization_id: identifier.describe(
						'The ID of the organization the card belongs to.',
					),
					bank_account_id: identifier.describe(
						'The id of the bank account to which the card is attached',
					),
					card_level: z.string().min(1).describe('The default is flash.'),
				}),
			}),
			z.strictObject({
				card: z.strictObject({
					payment_monthly_limit: z
						.number()
						.int()
						.min(0)
						.max(200000)
						.optional()
						.describe('Total of payment limit by month (unit: euro).'),
					payment_daily_limit: z
						.number()
						.int()
						.min(0)
						.max(60000)
						.optional()
						.describe('Total of payment limit per day.'),
					payment_daily_limit_option: z
						.boolean()
						.optional()
						.describe(
							'Flag indicating whether the total amount per day limit should be applied to payments',
						),
					holder_id: identifier.describe(
						'The membership identifier of the card holder.',
					),
					initiator_id: identifier
						.optional()
						.describe(
							'The membership identifier for the initiator of the card order.',
						),
					organization_id: identifier.describe(
						'The ID of the organization the card belongs to.',
					),
					bank_account_id: identifier.describe(
						'The id of the bank account to which the card is attached',
					),
					card_level: z.string().min(1).describe('The default is advertising.'),
				}),
			}),
		])
		.refine((v) => limitsFit(v.card), {
			path: ['card'],
			message:
				'Give each daily or single limit together with its _option set to true, and no limit with false',
		})
		.refine((v) => cashFits(v.card), {
			path: ['card'],
			message:
				'With cash switched on give atm_monthly_limit and atm_daily_limit_option too',
		}),
	idempotency_key: headerText.describe(
		'A unique text, such as a UUID: a new one for each new request, and the same one to repeat a request whose answer was lost or that had to be confirmed. A new one there can do it twice. Qonto keeps it for 30 minutes: the same text returns the first answer, even if the request differs, and nothing new is made. After that the same text does it again, so look at the list first.',
	),
	sca_session_token: headerText
		.optional()
		.describe(
			'Leave it out at first. When the reply says sca_required, wait until scaSessions.get answers allow, then send the same request again, with the same idempotency_key when it has one, and the token of that reply.',
		),
	sca_method: z
		.enum(['paired-device', 'passkey'])
		.optional()
		.describe(
			'How the person confirms: in the Qonto app on their phone (paired-device, the default) or with a passkey. Send the same value both times.',
		),
});
const cardsCreateManyInput = z.strictObject({
	body: z
		.strictObject({
			cards: z
				.array(
					z.union([
						z.strictObject({
							card: z.strictObject({
								ship_to_business: z
									.boolean()
									.describe(
										'Whether the card is shipped to the business location, which is the organisation address as registered in Qonto.',
									),
								atm_option: z.boolean(),
								nfc_option: z.boolean(),
								foreign_option: z.boolean(),
								online_option: z.boolean(),
								atm_monthly_limit: z
									.number()
									.int()
									.min(10)
									.max(3000)
									.optional(),
								atm_daily_limit_option: z.boolean().optional(),
								atm_daily_limit: z.number().int().min(10).max(3000).optional(),
								payment_monthly_limit_option: z
									.boolean()
									.optional()
									.describe(
										'Flag indicating whether the total amount per month limit should be applied to payments',
									),
								payment_monthly_limit: z
									.number()
									.int()
									.min(0)
									.max(200000)
									.describe('Total of payment limit by month (unit: euro).'),
								payment_daily_limit_option: z
									.boolean()
									.optional()
									.describe(
										'Flag indicating whether the total amount per day limit should be applied to payments',
									),
								payment_daily_limit: z
									.number()
									.int()
									.min(0)
									.max(60000)
									.optional()
									.describe('Total of payment limit per day.'),
								payment_transaction_limit_option: z
									.boolean()
									.optional()
									.describe(
										'Flag indicating whether the total amount per transaction limit should be applied to payments',
									),
								payment_transaction_limit: z
									.number()
									.int()
									.optional()
									.describe('Total of payment limit per transaction.'),
								active_days: z
									.array(
										z.union([
											z.literal(1),
											z.literal(2),
											z.literal(3),
											z.literal(4),
											z.literal(5),
											z.literal(6),
											z.literal(7),
										]),
									)
									.optional()
									.describe(
										'Days card is active i.e. [1-7]. ISO8601: starts on Monday with 1.',
									),
								holder_id: identifier.describe(
									'The membership identifier of the card holder.',
								),
								initiator_id: identifier.describe(
									'The membership identifier of the card holder.',
								),
								organization_id: identifier.describe(
									'The ID of the organization the card belongs to.',
								),
								bank_account_id: identifier.describe(
									'The id of the bank account to which the card is attached',
								),
								address: inCardAddress
									.optional()
									.describe(
										'Address used for the delivery of the card if not shipping to the business address',
									),
								card_level: z.enum(['standard', 'plus', 'metal']),
								categories: z
									.array(z.string())
									.optional()
									.describe(
										"By default it's empty array - []. If it's empty array - [] means that category restrictions are turned off and all the categories are allowed. Can be set to not empty only for organizations with price plan starting from Team.",
									),
								card_design: z
									.enum([
										'standard.recycled.plastic.2023',
										'plus.recycled.plastic.silver.2023',
										'plus.recycled.plastic.black.2023',
										'plus.recycled.plastic.lilac.2023',
										'metal.graphite.black.2019',
										'metal.mineral.gray.2024',
										'metal.sand.gold.2024',
										'virtual.default.2017',
										'virtual.blueberry.2025',
										'virtual.sakura.2025',
										'virtual.plum.2025',
										'virtual.dawn.2025',
										'virtual.together.or.nothing.2025',
										'virtual.gus.gus.2025',
										'virtual.forever.bound.2025',
										'virtual.puzzle.2025',
										'flash.default.2021',
										'advertising.default.2023',
									])
									.optional()
									.describe(
										'The visuals for the card are specified according to the card level. For example, "standard.recycled.plastic.2023" is available only for the standard design level, while "plus.recycled.plastic.lilac.2023" is available only for the plus design level.',
									),
								type_of_print: z
									.enum(['print', 'embossed'])
									.nullable()
									.optional()
									.describe(
										'Specifies how the card information is presented on the physical card. This property is exclusively available for `plus` cards; other card levels must omit the value.',
									),
							}),
						}),
						z.strictObject({
							card: z.strictObject({
								payment_monthly_limit: z
									.number()
									.int()
									.min(0)
									.max(200000)
									.describe('Total of payment limit by month (unit: euro).'),
								payment_daily_limit: z
									.number()
									.int()
									.min(0)
									.max(60000)
									.optional()
									.describe('Total of payment limit per day.'),
								payment_daily_limit_option: z
									.boolean()
									.optional()
									.describe(
										'Flag indicating whether the total amount per day limit should be applied to payments',
									),
								payment_transaction_limit: z
									.number()
									.int()
									.optional()
									.describe('Total of payment limit per transaction.'),
								payment_transaction_limit_option: z
									.boolean()
									.optional()
									.describe(
										'Flag indicating whether the total amount per transaction limit should be applied to payments',
									),
								active_days: z
									.array(
										z.union([
											z.literal(1),
											z.literal(2),
											z.literal(3),
											z.literal(4),
											z.literal(5),
											z.literal(6),
											z.literal(7),
										]),
									)
									.optional()
									.describe(
										'Days card is active i.e. [1-7]. ISO8601: starts on Monday with 1.',
									),
								holder_id: identifier.describe(
									'The membership identifier of the card holder.',
								),
								initiator_id: identifier.describe(
									'The membership identifier for the initiator of the card order.',
								),
								organization_id: identifier.describe(
									'The ID of the organization the card belongs to.',
								),
								bank_account_id: identifier.describe(
									'The id of the bank account to which the card is attached',
								),
								card_level: z
									.enum(['virtual', 'virtual_partner'])
									.describe('The default is virtual.'),
								categories: z
									.array(z.string())
									.optional()
									.describe(
										"By default it's empty array - []. If it's empty array - [] means that category restrictions are turned off and all the categories are allowed. Can be set to not empty only for organizations with price plan starting from Team.",
									),
							}),
						}),
						z.strictObject({
							card: z.strictObject({
								payment_lifespan_limit: z
									.number()
									.int()
									.min(5)
									.max(20000)
									.describe(
										'Total of payment limit until card expires (unit: euro). Applicable only for Flash cards. The default is 100.',
									),
								pre_expires_at: moment
									.nullable()
									.describe('Flash card will be valid until this date.'),
								holder_id: identifier.describe(
									'The membership identifier of the card holder.',
								),
								initiator_id: identifier.describe(
									'The membership identifier for the initiator of the card order.',
								),
								organization_id: identifier.describe(
									'The ID of the organization the card belongs to.',
								),
								bank_account_id: identifier.describe(
									'The id of the bank account to which the card is attached',
								),
								card_level: z.string().min(1).describe('The default is flash.'),
							}),
						}),
						z.strictObject({
							card: z.strictObject({
								payment_monthly_limit: z
									.number()
									.int()
									.min(0)
									.max(200000)
									.optional()
									.describe('Total of payment limit by month (unit: euro).'),
								payment_daily_limit: z
									.number()
									.int()
									.min(0)
									.max(60000)
									.optional()
									.describe('Total of payment limit per day.'),
								payment_daily_limit_option: z
									.boolean()
									.optional()
									.describe(
										'Flag indicating whether the total amount per day limit should be applied to payments',
									),
								holder_id: identifier.describe(
									'The membership identifier of the card holder.',
								),
								initiator_id: identifier
									.optional()
									.describe(
										'The membership identifier for the initiator of the card order.',
									),
								organization_id: identifier.describe(
									'The ID of the organization the card belongs to.',
								),
								bank_account_id: identifier.describe(
									'The id of the bank account to which the card is attached',
								),
								card_level: z
									.string()
									.min(1)
									.describe('The default is advertising.'),
							}),
						}),
					]),
				)
				.min(1)
				.max(50),
		})
		.refine((v) => v.cards.every((c) => limitsFit(c.card)), {
			path: ['cards'],
			message:
				'Give each daily or single limit together with its _option set to true, and no limit with false',
		})
		.refine((v) => v.cards.every((c) => cashFits(c.card)), {
			path: ['cards'],
			message:
				'With cash switched on give atm_monthly_limit and atm_daily_limit_option too',
		}),
	sca_session_token: headerText
		.optional()
		.describe(
			'Leave it out at first. When the reply says sca_required, wait until scaSessions.get answers allow, then send the same request again, with the same idempotency_key when it has one, and the token of that reply.',
		),
	sca_method: z
		.enum(['paired-device', 'passkey'])
		.optional()
		.describe(
			'How the person confirms: in the Qonto app on their phone (paired-device, the default) or with a passkey. Send the same value both times.',
		),
});
const cardsLockInput = z.strictObject({
	id: segment.describe('Unique card identifier'),
});
const cardsUnlockInput = z.strictObject({
	id: segment.describe('Unique card identifier'),
});
const cardsDiscardInput = z.strictObject({
	id: segment.describe('Unique card identifier'),
});
const cardsReportLostInput = z.strictObject({
	id: segment.describe('Unique card identifier'),
});
const cardsReportStolenInput = z.strictObject({
	id: segment.describe('Unique card identifier'),
});
const cardsRenameInput = z.strictObject({
	id: segment.describe('Unique card identifier'),
	body: z.strictObject({
		card: z.strictObject({
			nickname: z
				.string()
				.min(1)
				.max(40)
				.describe('Display name for the card.'),
		}),
	}),
});
const cardsUpdateLimitsInput = z.strictObject({
	id: segment.describe('Unique card identifier'),
	body: z
		.union([
			z.strictObject({
				card: z.strictObject({
					atm_monthly_limit: z
						.number()
						.int()
						.min(10)
						.max(3000)
						.optional()
						.describe('Total of ATM limit per month (unit: euro).'),
					atm_daily_limit_option: z
						.boolean()
						.optional()
						.describe(
							'Flag indicating whether the total amount per day limit should be applied to atm withdrawals',
						),
					atm_daily_limit: z
						.number()
						.int()
						.min(10)
						.max(3000)
						.optional()
						.describe('Total of withdrawal limit per day. (unit: euro)'),
					payment_monthly_limit_option: z
						.boolean()
						.optional()
						.describe(
							'Flag indicating whether the total amount per month limit should be applied to payments',
						),
					payment_monthly_limit: z
						.number()
						.int()
						.min(0)
						.max(200000)
						.optional()
						.describe('Total of payment limit by month (unit: euro).'),
					payment_daily_limit_option: z
						.boolean()
						.optional()
						.describe(
							'Flag indicating whether the total amount per day limit should be applied to payments',
						),
					payment_daily_limit: z
						.number()
						.int()
						.min(0)
						.max(60000)
						.optional()
						.describe('Total of payment limit per day.'),
					payment_transaction_limit_option: z
						.boolean()
						.optional()
						.describe(
							'Flag indicating whether the total amount per transaction limit should be applied to payments',
						),
					payment_transaction_limit: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('Total of payment limit per transaction.'),
				}),
			}),
			z.strictObject({
				card: z.strictObject({
					payment_monthly_limit: z
						.number()
						.int()
						.min(0)
						.max(200000)
						.optional()
						.describe('Total of payment limit by month (unit: euro).'),
					payment_daily_limit_option: z
						.boolean()
						.optional()
						.describe(
							'Flag indicating whether the total amount per day limit should be applied to payments',
						),
					payment_daily_limit: z
						.number()
						.int()
						.min(0)
						.max(60000)
						.optional()
						.describe('Total of payment limit per day.'),
					payment_transaction_limit_option: z
						.boolean()
						.optional()
						.describe(
							'Flag indicating whether the total amount per transaction limit should be applied to payments',
						),
					payment_transaction_limit: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('Total of payment limit per transaction.'),
				}),
			}),
			z.strictObject({
				card: z.strictObject({
					payment_monthly_limit: z
						.number()
						.int()
						.min(0)
						.max(200000)
						.optional()
						.describe('Total of payment limit by month (unit: euro).'),
					payment_daily_limit_option: z
						.boolean()
						.optional()
						.describe(
							'Flag indicating whether the total amount per day limit should be applied to payments',
						),
					payment_daily_limit: z
						.number()
						.int()
						.min(0)
						.max(60000)
						.optional()
						.describe('Total of payment limit per day.'),
				}),
			}),
			z.strictObject({
				card: z.strictObject({
					payment_lifespan_limit: z
						.number()
						.int()
						.min(5)
						.max(20000)
						.optional()
						.describe(
							'Total of payment limit until card expires (unit: euro). Applicable only for Flash cards. The default is 100.',
						),
				}),
			}),
		])
		.refine((v) => limitsFit(v.card), {
			path: ['card'],
			message:
				'Give each daily or single limit together with its _option set to true, and no limit with false',
		})
		.refine((v) => Object.values(v.card).some((x) => x !== undefined), {
			path: ['card'],
			message: 'Send at least one limit',
		}),
	sca_session_token: headerText
		.optional()
		.describe(
			'Leave it out at first. When the reply says sca_required, wait until scaSessions.get answers allow, then send the same request again, with the same idempotency_key when it has one, and the token of that reply.',
		),
	sca_method: z
		.enum(['paired-device', 'passkey'])
		.optional()
		.describe(
			'How the person confirms: in the Qonto app on their phone (paired-device, the default) or with a passkey. Send the same value both times.',
		),
});
const cardsUpdateOptionsInput = z.strictObject({
	id: segment.describe('Unique card identifier'),
	body: z.strictObject({
		card: z.strictObject({
			atm_option: z
				.boolean()
				.describe(
					'Flag indicating whether the card could withdraw money on an ATM.',
				),
			nfc_option: z
				.boolean()
				.describe(
					'Flag indicating whether the card could make a payment with NFC mode (contactless).',
				),
			online_option: z
				.boolean()
				.describe(
					'Flag indicating whether the card could make an online payment. Online payment are not related to any mastercard registered Point of Sale or terminal of payment.',
				),
			foreign_option: z
				.boolean()
				.describe(
					'Flag indicating whether the card could make a payment outside of France.',
				),
		}),
	}),
});
const cardsUpdateRestrictionsInput = z.strictObject({
	id: segment.describe('Unique card identifier'),
	body: z
		.union([inPhysicalCardWithRestrictions, inVirtualCardWithRestrictions])
		.refine((v) => Object.values(v.card).some((x) => x !== undefined), {
			path: ['card'],
			message: 'Send the days or the kinds of shops',
		}),
});
const paymentLinksListInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Page number for pagination. Must be greater than 0. The default is 1.',
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of records per page. Must be between 1 and 100. The default is 100.',
		),
	status: z
		.array(z.enum(['open', 'expired', 'canceled', 'paid', 'processing']))
		.min(1)
		.optional()
		.describe('Filter payments by status.'),
	sort_by: z
		.enum([
			'amount:asc',
			'amount:desc',
			'expiration_date:asc',
			'expiration_date:desc',
		])
		.optional()
		.describe('Sort payments by a field.'),
});
const paymentLinksGetInput = z.strictObject({
	id: segment.describe('Payment link ID'),
});
const paymentLinksListPaymentsInput = z.strictObject({
	id: segment.describe('Payment link ID'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Page number for pagination. Must be greater than 0. The default is 1.',
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of records per page. Must be between 1 and 100. The default is 100.',
		),
	status: z
		.array(
			z.enum([
				'open',
				'pending',
				'authorized',
				'paid',
				'canceled',
				'expired',
				'failed',
			]),
		)
		.min(1)
		.optional()
		.describe('Filter payments by status.'),
	sort_by: z
		.enum(['creation_date:asc', 'creation_date:desc'])
		.optional()
		.describe('Sort payments by a field.'),
});
const paymentLinksListMethodsInput = z.strictObject({
	amount: z
		.string()
		.optional()
		.describe(
			'The amount of the payment link. Must be provided along with the currency.',
		),
	currency: z
		.string()
		.optional()
		.describe(
			'The currency of the payment link. Must be provided along with the amount.',
		),
	locale: z
		.string()
		.optional()
		.describe(
			'The locale of the payment link. Can be provided instead of the amount and currency.',
		),
});
const paymentLinksGetStatusInput = z.strictObject({});
const paymentLinksCreateInput = z.strictObject({
	body: z.union([
		z.strictObject({
			payment_link: z.strictObject({
				potential_payment_methods: z
					.array(z.enum(['credit_card', 'apple_pay']))
					.min(1)
					.describe(
						'The payment methods that can be used to pay the payment link.',
					),
				reusable: z
					.boolean()
					.describe(
						'Whether the payment link can be reused. The default is false.',
					),
				items: z
					.array(
						z.strictObject({
							title: z.string().min(1).describe('The title of the item.'),
							type: z
								.enum(['good', 'service'])
								.optional()
								.describe('The type of the item.'),
							description: z
								.string()
								.optional()
								.describe('The description of the item.'),
							quantity: z.number().describe('The quantity of the item.'),
							measure_unit: z
								.string()
								.optional()
								.describe('The unit of measure of the item.'),
							unit_price: z.strictObject({
								value: money.describe(
									'The amount of the item, formatted as a decimal string, with 2 decimal places at most.',
								),
								currency: z
									.literal('EUR')
									.describe(
										'The currency of the item, formatted as an ISO 4217 currency code. Only `EUR` is supported.',
									),
							}),
							vat_rate: z
								.string()
								.min(1)
								.describe(
									'The VAT rate of the item, formatted as a decimal string.',
								),
						}),
					)
					.min(1)
					.describe('Items that make up the payment link.'),
			}),
		}),
		z.strictObject({
			payment_link: z.strictObject({
				invoice_id: identifier.describe('The ID of the invoice.'),
				invoice_number: z
					.string()
					.min(1)
					.describe('The invoice number for reference.'),
				debitor_name: z
					.string()
					.min(1)
					.describe('Name of the customer/debitor.'),
				amount: z
					.strictObject({
						currency: z
							.literal('EUR')
							.describe(
								'Currency of the amount, formatted as an ISO 4217 currency code. Only `EUR` is supported.',
							),
						value: money.describe(
							'Value of the amount, formatted as a decimal string.',
						),
					})
					.describe('Total amount for the invoice payment link.'),
				potential_payment_methods: z
					.array(z.enum(['credit_card', 'apple_pay', 'bank_transfer']))
					.min(1)
					.describe(
						'The payment methods that can be used to pay the payment link.',
					),
			}),
		}),
	]),
});
const paymentLinksDeactivateInput = z.strictObject({
	id: segment.describe('Payment link ID'),
});
const terminalsListInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Page number for pagination. Must be greater than 0. The default is 1.',
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of records per page. Must be between 1 and 100. The default is 100.',
		),
});
const terminalsGetPaymentInput = z.strictObject({
	id: segment.describe(
		'Terminal payment UUID returned in the response body of terminals.createPayment.',
	),
});
const terminalsCreatePaymentInput = z.strictObject({
	id: segment.describe('Terminal UUID (from terminals.list).'),
	body: z.strictObject({
		amount: z.strictObject({
			value: terminalAmount.describe(
				'Amount as a decimal string (min 0.10, max 100000.00).',
			),
			currency: z
				.string()
				.min(1)
				.describe('ISO 4217 currency code. Only EUR is supported.'),
		}),
		metadata: metadata
			.optional()
			.describe(
				'Optional free-form JSON object. Must be a valid JSON object and must not exceed 1kB. Stored as-is and echoed back in the `202` response. Use it to cross-reference the payment with your own system — for example an order ID, table number, or any other POS-specific data. The content is not interpreted by Qonto.',
			),
	}),
	idempotency_key: headerText.describe(
		'A unique text, such as a UUID: a new one for each new request, and the same one to repeat a request whose answer was lost or that had to be confirmed. A new one there can do it twice. Qonto keeps it for 30 minutes: the same text returns the first answer, even if the request differs, and nothing new is made. After that the same text asks for the payment again. When the reply is lost, ask a person to look at the terminal or in the Qonto app first.',
	),
});
const directDebitMandatesListInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Page number for pagination. Must be greater than 0. The default is 1.',
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of records per page. Must be between 1 and 100. The default is 100.',
		),
	client_id: identifier.optional().describe('Filter mandates by client ID'),
});
const directDebitMandatesGetInput = z.strictObject({
	direct_debit_mandate_id: segment.describe('The SEPA Direct Debit mandate ID'),
});
const directDebitMandatesRevealSignUrlInput = z.strictObject({
	direct_debit_mandate_id: segment.describe('The SEPA Direct Debit mandate ID'),
});
const directDebitMandatesCreateInput = z.strictObject({
	body: z
		.strictObject({
			direct_debit_mandate: z.strictObject({
				client_id: identifier,
				payment_info: z
					.strictObject({
						first_payment: z.strictObject({
							collection_date: day.describe(
								'ISO8601 date (YYYY-MM-DD) when the first collection will be executed',
							),
							amount: z.strictObject({
								value: money.describe('Amount as decimal string'),
								currency: z
									.enum(['EUR'])
									.describe('ISO 4217 currency code. Only `EUR` is supported.'),
							}),
							reference: z
								.string()
								.min(1)
								.describe('Reference for the collection'),
						}),
						notify_client: z.boolean(),
						schedule_type: z
							.enum([
								'one_off',
								'weekly',
								'monthly',
								'quarterly',
								'yearly',
								'custom',
							])
							.describe(
								'Collection frequency. `custom` requires `schedule_custom_interval` and `schedule_custom_unit`.',
							),
						schedule_custom_interval: z
							.number()
							.int()
							.min(1)
							.optional()
							.describe(
								'Number of units between two collections. Required when `schedule_type` is `custom`, must be omitted otherwise.',
							),
						schedule_custom_unit: z
							.enum(['weeks', 'months', 'years'])
							.optional()
							.describe(
								'Unit of `schedule_custom_interval`. Required when `schedule_type` is `custom`, must be omitted otherwise.',
							),
						schedule_total_collection_count: collections.describe(
							'How many times to collect, or null for no end. Send null with one_off.',
						),
					})
					.optional(),
				send_mandate_signature_email: z
					.boolean()
					.describe(
						'When true, send the mandate signature email, even when payment_info is omitted. Defaults to true when payment_info is provided and false otherwise.',
					),
			}),
		})
		.refine(
			(v) => {
				const s = v.direct_debit_mandate.payment_info;
				if (!s) return true;
				const given = [
					s.schedule_custom_interval,
					s.schedule_custom_unit,
				].filter((x) => x !== undefined).length;
				return given === (s.schedule_type === 'custom' ? 2 : 0);
			},
			{
				path: [
					'direct_debit_mandate',
					'payment_info',
					'schedule_custom_interval',
				],
				message:
					'Send schedule_custom_interval and schedule_custom_unit with custom, and only then',
			},
		)
		.refine(
			(v) =>
				v.direct_debit_mandate.payment_info?.schedule_type !== 'one_off' ||
				v.direct_debit_mandate.payment_info.schedule_total_collection_count ===
					undefined,
			{
				path: [
					'direct_debit_mandate',
					'payment_info',
					'schedule_total_collection_count',
				],
				message: 'Send null with one_off',
			},
		),
});
const directDebitMandatesCancelInput = z.strictObject({
	direct_debit_mandate_id: segment.describe('The SEPA Direct Debit mandate ID'),
});
const directDebitSubscriptionsListInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Page number for pagination. Must be greater than 0. The default is 1.',
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of records per page. Must be between 1 and 100. The default is 100.',
		),
	status: z
		.array(z.enum(['pending_mandate_signature', 'scheduled', 'in_progress']))
		.min(1)
		.optional()
		.describe('Filter subscriptions by status.'),
	sort_by: z
		.enum(['amount:asc', 'amount:desc'])
		.optional()
		.describe(
			'Sort subscriptions by a field. Format is `field:direction` (e.g. `amount:desc`). When omitted, subscriptions are sorted by client name, ascending.',
		),
});
const directDebitSubscriptionsGetInput = z.strictObject({
	direct_debit_subscription_id: segment.describe(
		'The SEPA Direct Debit subscription ID',
	),
});
const directDebitSubscriptionsCreateInput = z.strictObject({
	body: z
		.strictObject({
			direct_debit_subscription: z.strictObject({
				client_id: identifier,
				direct_debit_mandate_id: identifier
					.optional()
					.describe(
						'When omitted, a new mandate is created and sign_url is returned.',
					),
				bank_account_id: identifier,
				initial_collection_date: day,
				amount: z.strictObject({
					value: money.describe('Amount as decimal string, at least `0.01`'),
					currency: z
						.enum(['EUR'])
						.describe('ISO 4217 currency code. Only `EUR` is supported.'),
				}),
				reference: z
					.string()
					.min(1)
					.max(140)
					.describe(
						"Sent to your client's bank as the SEPA remittance information. Use it to match each collection with your own records, such as an invoice or order ID.",
					),
				notify_client: z.boolean(),
				schedule_type: z
					.enum([
						'one_off',
						'weekly',
						'monthly',
						'quarterly',
						'yearly',
						'custom',
					])
					.describe(
						'Collection frequency. `custom` requires `schedule_custom_interval` and `schedule_custom_unit`.',
					),
				schedule_custom_interval: z
					.number()
					.int()
					.min(1)
					.optional()
					.describe(
						'Number of units between two collections. Required when `schedule_type` is `custom`, must be omitted otherwise.',
					),
				schedule_custom_unit: z
					.enum(['weeks', 'months', 'years'])
					.optional()
					.describe(
						'Unit of `schedule_custom_interval`. Required when `schedule_type` is `custom`, must be omitted otherwise.',
					),
				schedule_total_collection_count: collections.describe(
					'How many times to collect, or null for no end. Send null with one_off.',
				),
				send_mandate_signature_email: z
					.boolean()
					.describe(
						'When true, send the mandate signature email to the debitor. Optional; default true when omitted.',
					),
			}),
		})
		.refine(
			(v) => {
				const s = v.direct_debit_subscription;
				if (!s) return true;
				const given = [
					s.schedule_custom_interval,
					s.schedule_custom_unit,
				].filter((x) => x !== undefined).length;
				return given === (s.schedule_type === 'custom' ? 2 : 0);
			},
			{
				path: ['direct_debit_subscription', 'schedule_custom_interval'],
				message:
					'Send schedule_custom_interval and schedule_custom_unit with custom, and only then',
			},
		)
		.refine(
			(v) =>
				v.direct_debit_subscription?.schedule_type !== 'one_off' ||
				v.direct_debit_subscription.schedule_total_collection_count ===
					undefined,
			{
				path: ['direct_debit_subscription', 'schedule_total_collection_count'],
				message: 'Send null with one_off',
			},
		),
});
const directDebitSubscriptionsCancelInput = z.strictObject({
	direct_debit_subscription_id: segment.describe(
		'The SEPA Direct Debit subscription ID',
	),
});
const directDebitCollectionsListInput = z.strictObject({
	direct_debit_subscription_id: identifier
		.optional()
		.describe('Filter collections by direct_debit_subscription_id.'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Page number for pagination. Must be greater than 0. The default is 1.',
		),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of records per page. Must be between 1 and 100. The default is 100.',
		),
	sort_by: z
		.enum([
			'collection_date:asc',
			'collection_date:desc',
			'status:asc',
			'status:desc',
			'amount:asc',
			'amount:desc',
		])
		.optional()
		.describe(
			'Sort collections by a field. Format is `field:direction` (e.g. `amount:desc`). When omitted, defaults to collection_date, descending.',
		),
});
const directDebitCollectionsGetInput = z.strictObject({
	direct_debit_collection_id: segment.describe(
		'SEPA Direct Debit collection ID',
	),
});
const clientsListInput = z.strictObject({
	updated_at_from: moment
		.optional()
		.describe(
			'Clients can be filtered by their `updated_at` property. This filter can be used in combination with the `updated_at_to` query parameter to get clients updated within a specific timeframe.',
		),
	updated_at_to: moment
		.optional()
		.describe(
			'Clients can be filtered by their `updated_at` property. This filter can be used in combination with the `updated_at_from` query parameter to get clients updated within a specific timeframe.',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination).'),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Number of clients per page (cf. Pagination).'),
	sort_by: z
		.enum([
			'created_at:asc',
			'created_at:desc',
			'updated_at:asc',
			'updated_at:desc',
			'name:asc',
			'name:desc',
		])
		.optional()
		.describe(
			'Clients can be sorted by their `created_at` / `updated_at` / `name` property in 2 possible orders: `asc` (Ascending) / `desc` (Descending). The default is name:asc.',
		),
	name: z.string().min(1).optional(),
	email: z.string().min(1).optional(),
	vat_number: z.string().min(1).optional(),
	tax_identification_number: z.string().min(1).optional(),
});
const clientsGetInput = z.strictObject({
	id: segment.describe('ID of the client'),
});
const clientsCreateInput = z.strictObject({
	body: z.union([
		z.strictObject({
			name: z
				.string()
				.max(250)
				.optional()
				.describe(
					'Name of the client that needs to pay the client invoice. It is required if type is `company`',
				),
			first_name: z
				.string()
				.min(1)
				.max(60)
				.describe(
					'First name of the client that needs to pay the invoice. It is required if type is `individual` or `freelancer`',
				),
			last_name: z
				.string()
				.min(1)
				.max(60)
				.describe(
					'Last name of the client that needs to pay the invoice. It is required if type is individual or freelancer.',
				),
			kind: z
				.enum(['individual', 'company', 'freelancer'])
				.describe(
					'Client kind: `individual` represents a physical person (a consumer) whereas `company` represents a legal entity. For Italian organizations only, `freelancer` (a legal entity with the name of a person) is also accepted.',
				),
			email: email
				.optional()
				.describe(
					'E-mail address of the client that needs to pay the invoice, which is displayed in the invoice.',
				),
			extra_emails: z
				.array(email)
				.max(100)
				.nullable()
				.optional()
				.describe(
					"Additional email addresses for the client. Store additional emails that won't appear in the document but will be used as recipients when sending the document via email.",
				),
			phone: z
				.strictObject({
					country_code: z
						.string()
						.optional()
						.describe("Country code of the client's phone number."),
					number: z.string().optional().describe('Phone number of the client.'),
				})
				.optional()
				.describe("Client's phone country code and number."),
			e_invoicing_address: z
				.string()
				.optional()
				.describe(
					'Specifically for French organizations. A unique address in one of the formats: - siren e.g. 987654321 - siren_siret e.g. 987654321_98765432100012 - siren_siret_routingCode e.g. 987654321_98765432100012_00001 - siren_suffix e.g. 987654321_00002 Note the address should also exist in the Annuaire to be accepted.',
				),
			vat_number: z
				.string()
				.max(20)
				.optional()
				.describe(
					'Value Added Tax number of the client (a legal entity) that needs to pay the invoice.',
				),
			tax_identification_number: z
				.string()
				.max(20)
				.optional()
				.describe(
					'Tax Identification Number (TIN) of the client. If you receive a validation error related to `tax_identification_number` when creating an invoice, update the client first and then retry creating the invoice.',
				),
			billing_address: z
				.strictObject({
					street_address: z
						.string()
						.max(250)
						.optional()
						.describe(
							'Street address section of the billing address of the client (eg street, number, floor, door, etc).',
						),
					city: z
						.string()
						.max(50)
						.optional()
						.describe('City on the billing address of the client'),
					zip_code: z
						.string()
						.max(20)
						.optional()
						.describe('Zip code on the billing address of the client'),
					province_code: z
						.string()
						.max(2)
						.optional()
						.describe(
							"Province code of the client's billing address. It is required only for Italian organizations.",
						),
					country_code: z
						.string()
						.max(2)
						.optional()
						.describe(
							'Country code on the billing address of the client (ISO 3166 format)',
						),
				})
				.optional()
				.describe(
					'Billing address of the client, which will be reflected on the invoice. Required to fill in either this object (with fields `street_address`, `city`, `zip_code`, `province_code` and `country_code`) or the root level fields (`address`, `city`, `zip_code`, `province_code` and `country_code`) when creating an invoice with this client.',
				),
			delivery_address: z
				.strictObject({
					street_address: z
						.string()
						.max(250)
						.optional()
						.describe(
							'Street address section of the delivery address of the client. (eg street, number, floor, door, etc)',
						),
					city: z
						.string()
						.max(50)
						.optional()
						.describe('City on the delivery address of the client'),
					zip_code: z
						.string()
						.max(20)
						.optional()
						.describe('Zip code on the delivery address of the client'),
					province_code: z
						.string()
						.max(2)
						.optional()
						.describe(
							"Province code of the client's delivery address. It is required only for Italian organizations",
						),
					country_code: z
						.string()
						.max(2)
						.optional()
						.describe(
							'Country code on the delivery address of the client (ISO 3166 format)',
						),
				})
				.optional()
				.describe('Delivery address of the client whose'),
			recipient_code: z
				.string()
				.optional()
				.describe(
					"Only for Italian clients. Represents the client's recipient code, so that the client can receive the e-invoice in his SDI portal.",
				),
			currency: z
				.string()
				.optional()
				.describe(
					"Client's currency in ISO 4217 format (alpha-3). Required when creating a client invoice and will be used as the invoice currency.",
				),
			locale: z
				.string()
				.optional()
				.describe(
					'Language of the documents created on Qonto (invoices, quotes, credit notes) for this particular client. It is possible to choose between five languages: French, English, Italian, German, and Spanish. Required when creating an invoice with this client.',
				),
		}),
		z.strictObject({
			name: z
				.string()
				.min(1)
				.max(250)
				.describe(
					'Name of the client that needs to pay the client invoice. It is required if type is `company`',
				),
			first_name: z
				.string()
				.max(60)
				.optional()
				.describe(
					'First name of the client that needs to pay the invoice. It is required if type is `individual` or `freelancer`',
				),
			last_name: z
				.string()
				.max(60)
				.optional()
				.describe(
					'Last name of the client that needs to pay the invoice. It is required if type is individual or freelancer.',
				),
			kind: z
				.enum(['company', 'freelancer'])
				.describe(
					'Describes the client type. `individual` represents a physical person (a consumer) whereas `company` or `freelancer` represent a legal entity. Usually a `freelancer` is a legal entity with the name of a person.',
				),
			email: email
				.optional()
				.describe(
					'E-mail address of the client that needs to pay the invoice, which is displayed in the invoice.',
				),
			extra_emails: z
				.array(email)
				.max(100)
				.nullable()
				.optional()
				.describe(
					"Additional email addresses for the client. Store additional emails that won't appear in the document but will be used as recipients when sending the document via email.",
				),
			phone: z
				.strictObject({
					country_code: z
						.string()
						.optional()
						.describe("Country code of the client's phone number."),
					number: z.string().optional().describe('Phone number of the client.'),
				})
				.optional()
				.describe("Client's phone number."),
			e_invoicing_address: z
				.string()
				.optional()
				.describe(
					'Specifically for French organizations. A unique address in one of the formats: - siren e.g. 987654321 - siren_siret e.g. 987654321_98765432100012 - siren_siret_routingCode e.g. 987654321_98765432100012_00001 - siren_suffix e.g. 987654321_00002 Note the address should also exist in the Annuaire to be accepted.',
				),
			vat_number: z
				.string()
				.max(20)
				.optional()
				.describe(
					'Value Added Tax number of the client (a legal entity) that needs to pay the invoice.',
				),
			tax_identification_number: z
				.string()
				.max(20)
				.optional()
				.describe(
					'Tax Identification Number (TIN) of the client. If you receive a validation error related to `tax_identification_number` when creating an invoice, update the client first and then retry creating the invoice.',
				),
			billing_address: z
				.strictObject({
					street_address: z
						.string()
						.max(250)
						.optional()
						.describe(
							'Street address section of the billing address of the client (eg street, number, floor, door, etc).',
						),
					city: z
						.string()
						.max(50)
						.optional()
						.describe('City on the billing address of the client'),
					zip_code: z
						.string()
						.max(20)
						.optional()
						.describe('Zip code on the billing address of the client'),
					province_code: z
						.string()
						.max(2)
						.optional()
						.describe(
							"Province code of the client's billing address. It is required only for Italian organizations.",
						),
					country_code: z
						.string()
						.max(2)
						.optional()
						.describe(
							'Country code on the billing address of the client (ISO 3166 format)',
						),
				})
				.optional()
				.describe(
					'Billing address of the client, which will be reflected on the invoice. Required to fill in either this object (with fields `street_address`, `city`, `zip_code`, `province_code` and `country_code`) or the root level fields (`address`, `city`, `zip_code`, `province_code` and `country_code`) when creating an invoice with this client.',
				),
			delivery_address: z
				.strictObject({
					street_address: z
						.string()
						.max(250)
						.optional()
						.describe(
							'Street address section of the delivery address of the client. (eg street, number, floor, door, etc)',
						),
					city: z
						.string()
						.max(50)
						.optional()
						.describe('City on the delivery address of the client'),
					zip_code: z
						.string()
						.max(20)
						.optional()
						.describe('Zip code on the delivery address of the client'),
					province_code: z
						.string()
						.max(2)
						.optional()
						.describe(
							"Province code of the client's delivery address. It is required only for Italian organizations",
						),
					country_code: z
						.string()
						.max(2)
						.optional()
						.describe(
							'Country code on the delivery address of the client (ISO 3166 format)',
						),
				})
				.optional()
				.describe('Delivery address of the client whose'),
			recipient_code: z
				.string()
				.optional()
				.describe(
					"Only for Italian clients. Represents the client's recipient code, so that the client can receive the e-invoice in his SDI portal.",
				),
			currency: z
				.string()
				.optional()
				.describe(
					"Client's currency in ISO 4217 format (alpha-3). Required when creating a client invoice and will be used as the invoice currency.",
				),
			locale: z
				.string()
				.optional()
				.describe(
					'Language of the documents created on Qonto (invoices, quotes, credit notes) for this particular client. It is possible to choose between five languages: French, English, Italian, German, and Spanish. Required when creating an invoice with this client.',
				),
		}),
	]),
});
const clientsUpdateInput = z.strictObject({
	id: segment.describe('ID of the client'),
	body: some(
		z.strictObject({
			name: z
				.string()
				.max(250)
				.optional()
				.describe(
					'Name of the client that needs to pay the client invoice. It is required if type is `company`',
				),
			first_name: z
				.string()
				.max(60)
				.nullable()
				.optional()
				.describe(
					'First name of the client that needs to pay the invoice. It is required if type is `individual` or `freelancer`',
				),
			last_name: z
				.string()
				.max(60)
				.nullable()
				.optional()
				.describe(
					'Last name of the client that needs to pay the invoice. It is required if type is `individual` or `freelancer`.',
				),
			kind: z
				.enum(['individual', 'company', 'freelancer'])
				.optional()
				.describe(
					'Client kind: `individual` represents a physical person (a consumer) whereas `company` represents a legal entity. For Italian organizations only, `freelancer` (a legal entity with the name of a person) is also accepted. When the kind is changed to `individual`, any existing `vat_number` on the client will be cleared, as individuals cannot have a VAT number.',
				),
			email: email
				.nullable()
				.optional()
				.describe(
					'E-mail address of the client that needs to pay the invoice, which is displayed in the invoice.',
				),
			extra_emails: z
				.array(email)
				.max(100)
				.nullable()
				.optional()
				.describe(
					"Additional email addresses for the client. Store additional emails that won't appear in the document but will be used as recipients when sending the document via email.",
				),
			phone: z
				.strictObject({
					country_code: z
						.string()
						.nullable()
						.optional()
						.describe("Country code of the client's phone number."),
					number: z
						.string()
						.nullable()
						.optional()
						.describe('Phone number of the client.'),
				})
				.nullable()
				.optional()
				.describe("Client's phone number."),
			e_invoicing_address: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Specifically for French organizations. A unique address in one of the formats: - siren e.g. 987654321 - siren_siret e.g. 987654321_98765432100012 - siren_siret_routingCode e.g. 987654321_98765432100012_00001 - siren_suffix e.g. 987654321_00002 Note the address should also exist in the Annuaire to be accepted.',
				),
			vat_number: z
				.string()
				.max(20)
				.nullable()
				.optional()
				.describe(
					'Value Added Tax number of the client (a legal entity) that needs to pay the invoice.',
				),
			tax_identification_number: z
				.string()
				.max(20)
				.nullable()
				.optional()
				.describe(
					'Tax Identification Number (TIN) of the client. If you receive a validation error related to `tax_identification_number` when creating an invoice, update the client first and then retry creating the invoice.',
				),
			billing_address: z
				.strictObject({
					street_address: z
						.string()
						.max(250)
						.optional()
						.describe(
							'Street address section of the billing address of the client (eg street, number, floor, door, etc).',
						),
					city: z
						.string()
						.max(50)
						.optional()
						.describe('City on the billing address of the client'),
					zip_code: z
						.string()
						.max(20)
						.optional()
						.describe('Zip code on the billing address of the client'),
					province_code: z
						.string()
						.max(2)
						.optional()
						.describe(
							"Province code of the client's billing address. It is required only for Italian organizations.",
						),
					country_code: z
						.string()
						.max(2)
						.optional()
						.describe(
							'Country code on the billing address of the client (ISO 3166 format)',
						),
				})
				.nullable()
				.optional()
				.describe(
					'Billing address of the client, which will be reflected on the invoice.',
				),
			delivery_address: z
				.strictObject({
					street_address: z
						.string()
						.max(250)
						.optional()
						.describe(
							'Street address section of the delivery address of the client. (eg street, number, floor, door, etc)',
						),
					city: z
						.string()
						.max(50)
						.optional()
						.describe('City on the delivery address of the client'),
					zip_code: z
						.string()
						.max(20)
						.optional()
						.describe('Zip code on the delivery address of the client'),
					province_code: z
						.string()
						.max(2)
						.optional()
						.describe(
							"Province code of the client's delivery address. It is required only for Italian organizations",
						),
					country_code: z
						.string()
						.max(2)
						.optional()
						.describe(
							'Country code on the delivery address of the client (ISO 3166 format)',
						),
				})
				.nullable()
				.optional()
				.describe('Delivery address of the client whose'),
			recipient_code: z
				.string()
				.nullable()
				.optional()
				.describe(
					"Only for Italian clients. Represents the client's recipient code, so that the client can receive the e-invoice in his SDI portal.",
				),
			currency: z
				.string()
				.nullable()
				.optional()
				.describe(
					"Client's currency in ISO 4217 format (alpha-3). Required when creating a client invoice and will be used as the invoice currency.",
				),
			locale: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Language of the documents created on Qonto (invoices, quotes, credit notes) for this particular client. It is possible to choose between five languages: French, English, Italian, German, and Spanish. Note, although we accept locales of format fr-FR we ignore the region part, treating this as fr.',
				),
		}),
	),
});
const clientsDeleteInput = z.strictObject({
	id: segment.describe('ID of the client'),
});
const productsListInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination). The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe(
			'Number of products per page (cf. Pagination). The default is 100.',
		),
	sort_by: z
		.enum(['created_at:asc', 'created_at:desc', 'title:asc', 'title:desc'])
		.optional()
		.describe(
			'Products can be sorted by their `created_at` / `title` property in 2 possible orders: `asc` (Ascending) / `desc` (Descending). The default is created_at:desc.',
		),
	type: z
		.enum(['good', 'service'])
		.optional()
		.describe(
			'Filter products by type. Omit to return all products regardless of type.',
		),
});
const productsGetInput = z.strictObject({
	id: segment.describe('ID of the product'),
});
const productsCreateInput = z.strictObject({
	body: z.strictObject({
		title: z.string().min(1).max(120).describe('Title of the product.'),
		description: z
			.string()
			.max(600)
			.optional()
			.describe('Description of the product.'),
		internal_note: z
			.string()
			.max(50000)
			.optional()
			.describe('Internal note for the product (not visible to clients).'),
		type: z
			.enum(['good', 'service'])
			.describe('Whether the product is a good or a service.'),
		unit_price: z
			.strictObject({
				value: z
					.string()
					.min(1)
					.describe('The decimal value of the unit price.'),
				currency: z.string().min(1).describe('The ISO 4217 currency code.'),
			})
			.describe('The unit price of the product.'),
		vat_rate: z
			.string()
			.min(1)
			.describe('The VAT rate as a decimal (e.g. "0.2" for 20%).'),
		unit: z
			.string()
			.optional()
			.describe(
				'The unit of measurement for the product (e.g. "kilogram", "hour").',
			),
		vat_exemption_code: z
			.enum([
				'N1',
				'N2',
				'N2.1',
				'N2.2',
				'N3',
				'N3.1',
				'N3.2',
				'N3.3',
				'N3.4',
				'N3.5',
				'N3.6',
				'N4',
				'N5',
				'N6',
				'N6.1',
				'N6.2',
				'N6.3',
				'N6.4',
				'N6.5',
				'N6.6',
				'N6.7',
				'N6.8',
				'N6.9',
				'N7',
				'S293B',
				'S262.1',
				'S259',
				'S283',
				'S261',
				'S262',
				'S263',
				'S19.1',
				'S4.1B',
				'S4.1A',
				'S4',
				'S13B',
				'S122',
				'S25',
				'S21',
				'S69',
				'S20',
				'S84.1.2',
			])
			.optional()
			.describe(
				'VAT exemption code, applicable when `vat_rate` is "0". Required for Italian organizations when the VAT rate is 0.',
			),
		links: z
			.array(
				z.strictObject({
					title: z.string().min(1).describe('Title of the link.'),
					url: z.url().describe('URL of the link.'),
				}),
			)
			.optional()
			.describe('External links associated with the product.'),
	}),
});
const productsDeleteInput = z.strictObject({
	id: segment.describe('ID of the product'),
});
const clientInvoicesListInput = z.strictObject({
	status: z
		.array(z.enum(['draft', 'unpaid', 'paid', 'canceled']))
		.min(1)
		.optional()
		.describe(
			'Invoices can be filtered by their `status`: - `draft`: the invoice was created but not validated. The invoice still needs to be validated to be paid. - `unpaid`: the invoice was created and validated. The invoice is ready to be paid. - `canceled`: the invoice was created but canceled by the initiator. `draft,unpaid`).',
		),
	created_at_from: moment
		.optional()
		.describe(
			'Invoices can be filtered by their `created_at` property. This filter can be used in combination with the `created_at_to` query parameter to get invoices created within a specific timeframe.',
		),
	created_at_to: moment
		.optional()
		.describe(
			'Invoices can be filtered by their `created_at` property. This filter can be used in combination with the `created_at_from` query parameter to get invoices created within a specific timeframe.',
		),
	updated_at_from: moment
		.optional()
		.describe(
			'Invoices can be filtered by their `updated_at` property. This filter can be used in combination with the `updated_at_to` query parameter to get invoices updated within a specific timeframe.',
		),
	updated_at_to: moment
		.optional()
		.describe(
			'Invoices can be filtered by their `updated_at` property. This filter can be used in combination with the `updated_at_from` query parameter to get invoices updated within a specific timeframe.',
		),
	due_date: day
		.optional()
		.describe(
			'Invoices can be filtered by their `due_date` property to get invoices with an exact due date. Please use the YYYY-MM-DD format.',
		),
	due_date_from: day
		.optional()
		.describe(
			'Invoices can be filtered by their `due_date` property. This filter can be used in combination with the `due_date_to` query parameter to get invoices with a due date within a specific timeframe. The filter is inclusive. Please use the YYYY-MM-DD format.',
		),
	due_date_to: day
		.optional()
		.describe(
			'Invoices can be filtered by their `due_date` property. This filter can be used in combination with the `due_date_from` query parameter to get invoices with a due date within a specific timeframe. The filter is inclusive. Please use the YYYY-MM-DD format.',
		),
	exclude_imported: z
		.boolean()
		.optional()
		.describe(
			'Controls whether imported invoices should be excluded from the results. - `true` (default): Excludes invoices that have been imported. - `false`: Includes all invoices, including imported ones. Note: By default, imported invoices are excluded. To retrieve imported invoices, explicitly set this parameter to `false`.',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination).'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(500)
		.optional()
		.describe(
			'Number of invoices per page (cf. Pagination). The default is 100.',
		),
	sort_by: z
		.enum(['created_at:desc', 'created_at:asc'])
		.optional()
		.describe(
			'Invoices can be sorted by their `created_at` property in 2 possible orders: `asc` (Ascending) / `desc` (Descending). The default is created_at:desc.',
		),
});
const clientInvoicesGetInput = z.strictObject({
	id: segment.describe('UUID of the client invoice to retrieve.'),
});
const clientInvoicesRevealUrlInput = z.strictObject({
	id: segment.describe('UUID of the client invoice to retrieve.'),
});
const clientInvoicesCreateDraftInput = z.strictObject({
	body: z.strictObject({
		client_id: identifier.describe(
			'The ID of the associated client. The client is validated against the business rules of the invoicing domain. In case of getting a validation error related to a field in the customer, you will need to issue a request to update the customer itself and then try to re-create the invoice itself.',
		),
		upload_id: identifier
			.optional()
			.describe(
				'Optional ID of a previously uploaded file to attach to this invoice. The upload must have been created using the clientInvoices.uploadFile endpoint.',
			),
		quote_id: identifier
			.optional()
			.describe(
				'Optional ID of a quote to link to this invoice. The quote must belong to the same organization. If the quote does not exist, a `404` error is returned.',
			),
		issue_date: day,
		performance_start_date: day
			.optional()
			.describe(
				'Start date of the performance period for the invoice. The format should be `YYYY-MM-DD`. The performance period defines the date range during which the job or service is expected to be completed by the client.',
			),
		performance_end_date: day
			.optional()
			.describe(
				'End date of the performance period for the invoice. The format should be `YYYY-MM-DD`. This field defines the end of the performance date range, allowing clients to complete the job or service anytime between `performance_start_date` and `performance_end_date`.',
			),
		due_date: day.describe(
			'Payment deadline that is added by the initiator. The format should be `YYYY-MM-DD`',
		),
		number: z
			.string()
			.max(40)
			.optional()
			.describe(
				"Invoice's number. Must be unique within the organization and is: - required if automatic numbering is disabled for the authenticated organization; - optional if automatic numbering is enabled for the authenticated organization (default setting). However, if provided, it will be used as the invoice's number.",
			),
		purchase_order: z
			.string()
			.max(40)
			.optional()
			.describe('Purchase order data added by the invoice’s initiator.'),
		project_reference: z
			.string()
			.optional()
			.describe(
				'Project reference (BT-11) added by the invoice’s initiator. No length limit.',
			),
		contract_reference: z
			.string()
			.optional()
			.describe(
				'Contract reference (BT-12) added by the invoice’s initiator. No length limit.',
			),
		terms_and_conditions: z
			.string()
			.max(525)
			.optional()
			.describe('Additional notes added by the invoice’s initiator.'),
		header: z.string().optional(),
		footer: z.string().optional(),
		currency: z
			.enum([
				'EUR',
				'AED',
				'AUD',
				'BGN',
				'CAD',
				'CHF',
				'CNY',
				'CZK',
				'DKK',
				'GBP',
				'GHS',
				'HKD',
				'HUF',
				'ILS',
				'MXN',
				'NOK',
				'NZD',
				'PEN',
				'PLN',
				'RON',
				'RSD',
				'SAR',
				'SEK',
				'SGD',
				'TRY',
				'USD',
				'ZAR',
				'ZMW',
			])
			.optional()
			.describe(
				'Currency of the invoice, as an ISO 4217 trigram. If omitted, the currency of the client is used.',
			),
		payment_methods: z
			.strictObject({
				iban: iban.describe(
					'Beneficiary’s International Bank Account Number (IBAN). The format must follow ISO 13616, and should be a valid IBAN (must start with two letters, followed by 25 digits). The IBAN must be associated to a Qonto account. Always required, whatever the payment method: it is the Qonto account that receives the money.',
				),
				direct_debit: inDirectDebitPaymentMethodPayload
					.optional()
					.describe(
						'Collects the invoice by SEPA Direct Debit, using a mandate your client has signed. Leave it out or send `null` to be paid by bank transfer.',
					),
			})
			.describe(
				"How your client pays the invoice. With `iban` alone, your client pays by bank transfer to that account. Add `direct_debit` to collect the invoice from your client's bank account by SEPA Direct Debit instead: `iban` then only tells Qonto which of your accounts receives the money.",
			),
		settings: inInvoiceSettingsOverride
			.optional()
			.describe(
				"This collection of properties can be optionally used to temporarily override some of the organization's properties for this one invoice.",
			),
		items: z.array(inDocumentItemPayload),
		report_einvoicing: z
			.boolean()
			.optional()
			.describe(
				'- For Italian organizations only - Non-Italian organizations should not include this property in the request. - Italian organizations must have e-invoicing activated to use this endpoint, no matter the value of the flag. If set to `false`, the invoice will not be sent to SdI.',
			),
		payment_reporting: z
			.strictObject({
				conditions: z
					.enum(['TP01', 'TP02', 'TP03'])
					.describe('Payment conditions on the invoice.'),
				method: z
					.enum([
						'MP01',
						'MP02',
						'MP03',
						'MP04',
						'MP05',
						'MP06',
						'MP07',
						'MP08',
						'MP09',
						'MP10',
						'MP11',
						'MP12',
						'MP13',
						'MP14',
						'MP15',
						'MP16',
						'MP17',
						'MP18',
						'MP19',
						'MP20',
						'MP21',
						'MP22',
					])
					.describe('Payment method of the invoice.'),
			})
			.optional()
			.describe(
				'- For Italian organizations only - Non-Italian organizations should not include this property in the request. - Object which relates to payment methods and conditions of the invoice.',
			),
		welfare_fund: z
			.strictObject({
				type: z
					.enum([
						'TC01',
						'TC02',
						'TC03',
						'TC04',
						'TC05',
						'TC06',
						'TC07',
						'TC08',
						'TC09',
						'TC10',
						'TC11',
						'TC12',
						'TC13',
						'TC14',
						'TC15',
						'TC16',
						'TC17',
						'TC18',
						'TC19',
						'TC20',
						'TC21',
						'TC22',
					])
					.describe('Welfare fund type.'),
				rate: z
					.string()
					.min(4)
					.max(6)
					.describe(
						'Welfare fund rate applicable for the invoice. Written in decimals, separated by a period “.” For example, for a rate of 1%, input is 0.01, and for a rate of 10%, input is 0.1',
					),
			})
			.optional()
			.describe(
				'- For Italian organizations only - Non-Italian organizations should not include this property in the request. - Object which relates to pension contributions added to the total amount to pay, applicable in some cases. - This amount is a percentage added to the total amount of the invoice pre-taxes.',
			),
		withholding_tax: z
			.strictObject({
				reason: z
					.enum(['RF01', 'RF02', 'RF03', 'RF04', 'RF05', 'RF06'])
					.describe('Reason the withholding tax.'),
				rate: z
					.string()
					.min(4)
					.max(6)
					.describe(
						'Withholding tax rate applicable for the invoice. Written in decimals, separated by a period “.” For example, for a rate of 1%, input is 0.01 and for a rate of 10%, input is 0.1',
					),
				payment_reason: z
					.string()
					.min(1)
					.max(2)
					.describe('Payment reason the withholding tax.'),
			})
			.optional()
			.describe(
				'- Only for Italian organizations and Spanish freelancers - Other organizations should not include this property in the request. - Object which relates to an amount of tax paid by the client, rather than the supplier, for specific cases. - This amount is a percentage deducted from the total amount of the invoice after VAT application.',
			),
		stamp_duty_amount: z
			.string()
			.min(4)
			.max(15)
			.optional()
			.describe(
				'- For Italian organizations only - Non-Italian organizations should not include this property in the request. - Represents an amount (2.00 EUR) applicable on invoices where VAT is excluded and the invoice has a value exceeding 77.47 EUR.',
			),
		discount: z
			.strictObject({
				type: z
					.enum(['percentage', 'absolute'])
					.optional()
					.describe(
						'Type of the discount. `percentage` for a rate-based discount or `absolute` for a fixed amount discount.',
					),
				value: z
					.string()
					.optional()
					.describe(
						'Rate or absolute amount that will be discounted from the invoice total. - For `percentage` type: Value between 0.0001 (0.01%) and 1 (100%), with at most 4 decimals. For example, for a 20% discount, use `0.2` or `0.20`. - For `absolute` type: Fixed amount to be deducted, with at most 2 decimals. Decimals should be separated by a period "."',
					),
			})
			.optional()
			.describe(
				'Global discount applied to the entire invoice. This discount is applied to the sum of all items (after item-level discounts, if any).',
			),
	}),
});
const clientInvoicesIssueInput = z.strictObject({
	body: z.strictObject({
		client_id: identifier.describe(
			'The ID of the associated client. The client is validated against the business rules of the invoicing domain. In case of getting a validation error related to a field in the customer, you will need to issue a request to update the customer itself and then try to re-create the invoice itself.',
		),
		upload_id: identifier
			.optional()
			.describe(
				'Optional ID of a previously uploaded file to attach to this invoice. The upload must have been created using the clientInvoices.uploadFile endpoint.',
			),
		quote_id: identifier
			.optional()
			.describe(
				'Optional ID of a quote to link to this invoice. The quote must belong to the same organization. If the quote does not exist, a `404` error is returned.',
			),
		issue_date: day,
		performance_start_date: day
			.optional()
			.describe(
				'Start date of the performance period for the invoice. The format should be `YYYY-MM-DD`. The performance period defines the date range during which the job or service is expected to be completed by the client.',
			),
		performance_end_date: day
			.optional()
			.describe(
				'End date of the performance period for the invoice. The format should be `YYYY-MM-DD`. This field defines the end of the performance date range, allowing clients to complete the job or service anytime between `performance_start_date` and `performance_end_date`.',
			),
		due_date: day.describe(
			'Payment deadline that is added by the initiator. The format should be `YYYY-MM-DD`',
		),
		number: z
			.string()
			.max(40)
			.optional()
			.describe(
				"Invoice's number. Must be unique within the organization and is: - required if automatic numbering is disabled for the authenticated organization; - optional if automatic numbering is enabled for the authenticated organization (default setting). However, if provided, it will be used as the invoice's number.",
			),
		purchase_order: z
			.string()
			.max(40)
			.optional()
			.describe('Purchase order data added by the invoice’s initiator.'),
		project_reference: z
			.string()
			.optional()
			.describe(
				'Project reference (BT-11) added by the invoice’s initiator. No length limit.',
			),
		contract_reference: z
			.string()
			.optional()
			.describe(
				'Contract reference (BT-12) added by the invoice’s initiator. No length limit.',
			),
		terms_and_conditions: z
			.string()
			.max(525)
			.optional()
			.describe('Additional notes added by the invoice’s initiator.'),
		header: z.string().optional(),
		footer: z.string().optional(),
		currency: z
			.enum([
				'EUR',
				'AED',
				'AUD',
				'BGN',
				'CAD',
				'CHF',
				'CNY',
				'CZK',
				'DKK',
				'GBP',
				'GHS',
				'HKD',
				'HUF',
				'ILS',
				'MXN',
				'NOK',
				'NZD',
				'PEN',
				'PLN',
				'RON',
				'RSD',
				'SAR',
				'SEK',
				'SGD',
				'TRY',
				'USD',
				'ZAR',
				'ZMW',
			])
			.optional()
			.describe(
				'Currency of the invoice, as an ISO 4217 trigram. If omitted, the currency of the client is used.',
			),
		payment_methods: z
			.strictObject({
				iban: iban.describe(
					'Beneficiary’s International Bank Account Number (IBAN). The format must follow ISO 13616, and should be a valid IBAN (must start with two letters, followed by 25 digits). The IBAN must be associated to a Qonto account. Always required, whatever the payment method: it is the Qonto account that receives the money.',
				),
				direct_debit: inDirectDebitPaymentMethodPayload
					.optional()
					.describe(
						'Collects the invoice by SEPA Direct Debit, using a mandate your client has signed. Leave it out or send `null` to be paid by bank transfer.',
					),
			})
			.describe(
				"How your client pays the invoice. With `iban` alone, your client pays by bank transfer to that account. Add `direct_debit` to collect the invoice from your client's bank account by SEPA Direct Debit instead: `iban` then only tells Qonto which of your accounts receives the money.",
			),
		settings: inInvoiceSettingsOverride
			.optional()
			.describe(
				"This collection of properties can be optionally used to temporarily override some of the organization's properties for this one invoice.",
			),
		items: z.array(inDocumentItemPayload),
		report_einvoicing: z
			.boolean()
			.optional()
			.describe(
				'- For Italian organizations only - Non-Italian organizations should not include this property in the request. - Italian organizations must have e-invoicing activated to use this endpoint, no matter the value of the flag. If set to `false`, the invoice will not be sent to SdI.',
			),
		payment_reporting: z
			.strictObject({
				conditions: z
					.enum(['TP01', 'TP02', 'TP03'])
					.describe('Payment conditions on the invoice.'),
				method: z
					.enum([
						'MP01',
						'MP02',
						'MP03',
						'MP04',
						'MP05',
						'MP06',
						'MP07',
						'MP08',
						'MP09',
						'MP10',
						'MP11',
						'MP12',
						'MP13',
						'MP14',
						'MP15',
						'MP16',
						'MP17',
						'MP18',
						'MP19',
						'MP20',
						'MP21',
						'MP22',
					])
					.describe('Payment method of the invoice.'),
			})
			.optional()
			.describe(
				'- For Italian organizations only - Non-Italian organizations should not include this property in the request. - Object which relates to payment methods and conditions of the invoice.',
			),
		welfare_fund: z
			.strictObject({
				type: z
					.enum([
						'TC01',
						'TC02',
						'TC03',
						'TC04',
						'TC05',
						'TC06',
						'TC07',
						'TC08',
						'TC09',
						'TC10',
						'TC11',
						'TC12',
						'TC13',
						'TC14',
						'TC15',
						'TC16',
						'TC17',
						'TC18',
						'TC19',
						'TC20',
						'TC21',
						'TC22',
					])
					.describe('Welfare fund type.'),
				rate: z
					.string()
					.min(4)
					.max(6)
					.describe(
						'Welfare fund rate applicable for the invoice. Written in decimals, separated by a period “.” For example, for a rate of 1%, input is 0.01, and for a rate of 10%, input is 0.1',
					),
			})
			.optional()
			.describe(
				'- For Italian organizations only - Non-Italian organizations should not include this property in the request. - Object which relates to pension contributions added to the total amount to pay, applicable in some cases. - This amount is a percentage added to the total amount of the invoice pre-taxes.',
			),
		withholding_tax: z
			.strictObject({
				reason: z
					.enum(['RF01', 'RF02', 'RF03', 'RF04', 'RF05', 'RF06'])
					.describe('Reason the withholding tax.'),
				rate: z
					.string()
					.min(4)
					.max(6)
					.describe(
						'Withholding tax rate applicable for the invoice. Written in decimals, separated by a period “.” For example, for a rate of 1%, input is 0.01 and for a rate of 10%, input is 0.1',
					),
				payment_reason: z
					.string()
					.min(1)
					.max(2)
					.describe('Payment reason the withholding tax.'),
			})
			.optional()
			.describe(
				'- Only for Italian organizations and Spanish freelancers - Other organizations should not include this property in the request. - Object which relates to an amount of tax paid by the client, rather than the supplier, for specific cases. - This amount is a percentage deducted from the total amount of the invoice after VAT application.',
			),
		stamp_duty_amount: z
			.string()
			.min(4)
			.max(15)
			.optional()
			.describe(
				'- For Italian organizations only - Non-Italian organizations should not include this property in the request. - Represents an amount (2.00 EUR) applicable on invoices where VAT is excluded and the invoice has a value exceeding 77.47 EUR.',
			),
		discount: z
			.strictObject({
				type: z
					.enum(['percentage', 'absolute'])
					.optional()
					.describe(
						'Type of the discount. `percentage` for a rate-based discount or `absolute` for a fixed amount discount.',
					),
				value: z
					.string()
					.optional()
					.describe(
						'Rate or absolute amount that will be discounted from the invoice total. - For `percentage` type: Value between 0.0001 (0.01%) and 1 (100%), with at most 4 decimals. For example, for a 20% discount, use `0.2` or `0.20`. - For `absolute` type: Fixed amount to be deducted, with at most 2 decimals. Decimals should be separated by a period "."',
					),
			})
			.optional()
			.describe(
				'Global discount applied to the entire invoice. This discount is applied to the sum of all items (after item-level discounts, if any).',
			),
	}),
});
const clientInvoicesUpdateDraftInput = z.strictObject({
	id: segment.describe('UUID of the client invoice to update.'),
	body: some(
		z.strictObject({
			client_id: identifier.optional(),
			upload_id: identifier
				.optional()
				.describe(
					'Optional ID of a previously uploaded file to attach to this invoice. The upload must have been created using the clientInvoices.uploadFile endpoint.',
				),
			issue_date: day
				.optional()
				.describe(
					'Date the initiator has issued or shared the invoice as legally viable. The format should be `YYYY-MM-DD`. Required on draft invoices: sending `null` or an empty string returns a `422` error.',
				),
			performance_start_date: day
				.nullable()
				.optional()
				.describe(
					'Start date of the performance period for the invoice. The format should be `YYYY-MM-DD`. Validation rules: - Required if the invoice has a `performance_end_date` - Must be less than or equal to `performance_end_date` Fallback behavior: - If not provided, the deprecated `performance_date` value is used, when provided - If provided, this value overrides the deprecated `performance_date` field Send `null` or an empty string to clear the date.',
				),
			performance_end_date: day
				.nullable()
				.optional()
				.describe(
					'End date of the performance period for the invoice. The format should be `YYYY-MM-DD`. Validation rules: - Requires a `performance_start_date`, either provided in the request or already set on the invoice - Must be greater than or equal to `performance_start_date` Send `null` or an empty string to clear the date.',
				),
			due_date: day
				.optional()
				.describe(
					'Payment deadline that is added by the initiator. The format should be `YYYY-MM-DD`. Required on draft invoices: sending `null` or an empty string returns a `422` error.',
				),
			number: z
				.string()
				.max(40)
				.optional()
				.describe("Invoice's number. Must be unique within the organization."),
			purchase_order: z
				.string()
				.max(40)
				.optional()
				.describe('Purchase order data added by the invoice’s initiator.'),
			project_reference: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Project reference (BT-11) added by the invoice’s initiator. No length limit. Leave it out to keep the current value, and send an empty string or `null` to remove it.',
				),
			contract_reference: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Contract reference (BT-12) added by the invoice’s initiator. No length limit. Leave it out to keep the current value, and send an empty string or `null` to remove it.',
				),
			terms_and_conditions: z
				.string()
				.max(525)
				.optional()
				.describe('Additional notes added by the invoice’s initiator.'),
			header: z.string().optional(),
			footer: z.string().optional(),
			payment_methods: z
				.strictObject({
					iban: iban
						.optional()
						.describe(
							'Beneficiary’s International Bank Account Number (IBAN). The format must follow ISO 13616, and should be a valid IBAN (must start with two letters, followed by 25 digits). The IBAN must be associated to a Qonto account. It is the Qonto account that receives the money, whatever the payment method. Leave it out to keep the current one.',
						),
					direct_debit: z
						.strictObject({
							mandate_id: identifier.describe(
								"ID of the SEPA Direct Debit mandate to use. It must belong to the invoice's client and be `pending_signature` or `approved`.",
							),
						})
						.nullable()
						.optional()
						.describe(
							'Drafts only. Send an object to set or change the mandate. Send `null` to stop using direct debit: the invoice goes back to bank transfer and the response shows a single `transfer` entry. Leave it out to keep the current payment method. Imported invoices cannot use direct debit (`412 direct_debit_forbidden_on_imported_invoice`).',
						),
				})
				.optional()
				.describe(
					"How your client pays the invoice. With `iban` alone, your client pays by bank transfer to that account. Add `direct_debit` to collect the invoice from your client's bank account by SEPA Direct Debit instead: `iban` then only tells Qonto which of your accounts receives the money.",
				),
			settings: inInvoiceSettingsOverride
				.optional()
				.describe(
					"This collection of properties can be optionally used to temporarily override some of the organization's properties for this one invoice.",
				),
			items: z.array(inDocumentItemPayload).optional(),
			report_einvoicing: z
				.boolean()
				.optional()
				.describe(
					'- For Italian organizations only - Non-Italian organizations should not include this property in the request. - Italian organizations must have e-invoicing activated to use this endpoint, no matter the value of the flag. If set to `false`, the invoice will not be sent to SdI.',
				),
			payment_reporting: z
				.strictObject({
					conditions: z
						.enum(['TP01', 'TP02', 'TP03'])
						.describe('Payment conditions on the invoice.'),
					method: z
						.enum([
							'MP01',
							'MP02',
							'MP03',
							'MP04',
							'MP05',
							'MP06',
							'MP07',
							'MP08',
							'MP09',
							'MP10',
							'MP11',
							'MP12',
							'MP13',
							'MP14',
							'MP15',
							'MP16',
							'MP17',
							'MP18',
							'MP19',
							'MP20',
							'MP21',
							'MP22',
						])
						.describe('Payment method of the invoice.'),
				})
				.optional()
				.describe(
					'- For Italian organizations only - Non-Italian organizations should not include this property in the request. - Object which relates to payment methods and conditions of the invoice.',
				),
			welfare_fund: z
				.strictObject({
					type: z
						.enum([
							'TC01',
							'TC02',
							'TC03',
							'TC04',
							'TC05',
							'TC06',
							'TC07',
							'TC08',
							'TC09',
							'TC10',
							'TC11',
							'TC12',
							'TC13',
							'TC14',
							'TC15',
							'TC16',
							'TC17',
							'TC18',
							'TC19',
							'TC20',
							'TC21',
							'TC22',
						])
						.describe('Welfare fund type.'),
					rate: z
						.string()
						.min(4)
						.max(6)
						.describe(
							'Welfare fund rate applicable for the invoice. Written in decimals, separated by a period “.” For example, for a rate of 1%, input is 0.01, and for a rate of 10%, input is 0.1',
						),
				})
				.optional()
				.describe(
					'- For Italian organizations only - Non-Italian organizations should not include this property in the request. - Object which relates to pension contributions added to the total amount to pay, applicable in some cases. - This amount is a percentage added to the total amount of the invoice pre-taxes.',
				),
			withholding_tax: z
				.strictObject({
					reason: z
						.enum(['RF01', 'RF02', 'RF03', 'RF04', 'RF05', 'RF06'])
						.describe('Reason the withholding tax.'),
					rate: z
						.string()
						.min(4)
						.max(6)
						.describe(
							'Withholding tax rate applicable for the invoice. Written in decimals, separated by a period “.” For example, for a rate of 1%, input is 0.01 and for a rate of 10%, input is 0.1',
						),
					payment_reason: z
						.string()
						.min(1)
						.max(2)
						.describe('Payment reason the withholding tax.'),
				})
				.optional()
				.describe(
					'- Only for Italian organizations and Spanish freelancers - Other organizations should not include this property in the request. - Object which relates to an amount of tax paid by the client, rather than the supplier, for specific cases. - This amount is a percentage deducted from the total amount of the invoice after VAT application.',
				),
			stamp_duty_amount: z
				.string()
				.min(4)
				.max(15)
				.optional()
				.describe(
					'- For Italian organizations only - Non-Italian organizations should not include this property in the request. - Represents an amount (2.00 EUR) applicable on invoices where VAT is excluded and the invoice has a value exceeding 77.47 EUR.',
				),
			discount: z
				.strictObject({
					type: z
						.enum(['percentage', 'absolute'])
						.optional()
						.describe(
							'Type of the discount. `percentage` for a rate-based discount or `absolute` for a fixed amount discount.',
						),
					value: z
						.string()
						.optional()
						.describe(
							'Rate or absolute amount that will be discounted from the invoice total. - For `percentage` type: Value between 0.0001 (0.01%) and 1 (100%), with at most 4 decimals. For example, for a 20% discount, use `0.2` or `0.20`. - For `absolute` type: Fixed amount to be deducted, with at most 2 decimals. Decimals should be separated by a period "."',
						),
				})
				.optional()
				.describe(
					'Global discount applied to the entire invoice. This discount is applied to the sum of all items (after item-level discounts, if any).',
				),
		}),
	),
});
const clientInvoicesFinalizeInput = z.strictObject({
	id: segment.describe('The client invoice identifier'),
});
const clientInvoicesCancelInput = z.strictObject({
	id: segment.describe('The client invoice identifier'),
});
const clientInvoicesMarkAsPaidInput = z.strictObject({
	id: segment.describe('UUID of the client invoice to mark as paid.'),
	body: z.strictObject({
		paid_at: day
			.optional()
			.describe(
				'The date when the invoice was paid. Must be in YYYY-MM-DD format and cannot be in the future. If not filled, by default the current date is used.',
			),
	}),
});
const clientInvoicesUnmarkAsPaidInput = z.strictObject({
	id: segment.describe('The client invoice identifier'),
});
const clientInvoicesDeleteInput = z.strictObject({
	id: segment.describe('UUID of the client invoice to delete.'),
});
const clientInvoicesSendInput = z.strictObject({
	id: segment.describe('The ID of the client invoice to send'),
	body: z.strictObject({
		send_to: z.array(email).min(1),
		copy_to_self: z
			.boolean()
			.optional()
			.describe(
				'Whether to copy/send the client invoice to the authenticated user. The default is true.',
			),
		email_title: z.string().min(1),
		email_body: z.string().optional(),
	}),
});
const clientInvoicesSendByEinvoiceInput = z.strictObject({
	id: segment.describe('The ID of the client invoice to send'),
});
const clientInvoicesGetUploadInput = z.strictObject({
	id: segment.describe('The ID of the client invoice upload to retrieve'),
});
const eInvoicingGetSettingsInput = z.strictObject({});
const invoicingSettingsGetInput = z.strictObject({});
const invoicingSettingsUpdateInput = z.strictObject({
	body: some(
		z.strictObject({
			numbering_mode: z
				.enum(['automatic', 'manual'])
				.optional()
				.describe(
					'Whether invoice, credit note and quote numbers are generated automatically (`automatic`) or entered manually (`manual`). Omit to keep the current value.',
				),
			expected_date_enabled: z
				.boolean()
				.optional()
				.describe(
					'Whether expected payment dates are shown on invoices. Omit to keep the current value.',
				),
		}),
	),
});
const creditNotesListInput = z.strictObject({
	created_at_from: moment
		.optional()
		.describe(
			'Credit notes can be filtered by their `created_at` property. Can be use in combination with the `created_at_to` query parameter to get credit notes created within a specific timeframe.',
		),
	created_at_to: moment
		.optional()
		.describe(
			'Credit notes can be filtered by their `created_at` property. Can be use in combination with the `created_at_from` query parameter to get credit notes created within a specific timeframe.',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination).'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(500)
		.optional()
		.describe(
			'Number of credit notes per page (cf. Pagination). The default is 100.',
		),
	sort_by: z
		.string()
		.optional()
		.describe(
			'Credit notes can be sorted by their `created_at` property in 2 possible orders: `asc` (Ascending) / `desc` (Descending). The default is created_at:desc.',
		),
});
const creditNotesGetInput = z.strictObject({
	id: segment.describe('ID of the credit note'),
});
const creditNotesCreateInput = z.strictObject({
	body: z.strictObject({
		invoice_id: identifier.describe(
			'ID of the invoice to create the credit note for.',
		),
		issue_date: day.describe(
			'Date the credit note was issued. The format should be `YYYY-MM-DD`.',
		),
		reason: z
			.string()
			.min(1)
			.max(500)
			.describe('Reason for issuing the credit note.'),
		currency: z
			.string()
			.min(1)
			.describe('Currency for the credit note. Trigram following ISO 4217.'),
		number: z
			.string()
			.max(40)
			.optional()
			.describe(
				'Credit note number. Must be unique within the organization and is: - required if automatic numbering is disabled for the authenticated organization; - optional if automatic numbering is enabled for the authenticated organization (default setting). However, if provided, it will be used as the credit note number.',
			),
		terms_and_conditions: z
			.string()
			.max(525)
			.optional()
			.describe("Additional notes added by the credit note's initiator."),
		discount: z
			.strictObject({
				type: z
					.enum(['percentage', 'absolute'])
					.optional()
					.describe(
						'Type of the discount. `percentage` for a rate-based discount or `absolute` for a fixed amount discount.',
					),
				value: z
					.string()
					.optional()
					.describe(
						'Rate or absolute amount that will be discounted. - For `percentage` type: Value between 0.0001 (0.01%) and 1 (100%), with at most 4 decimals. For example, for a 20% discount, use `0.2`. - For `absolute` type: Fixed amount to be deducted, with at most 2 decimals.',
					),
			})
			.optional()
			.describe(
				'Global discount applied to the entire credit note. This discount is applied to the sum of all items (after item-level discounts, if any).',
			),
		items: z
			.array(inDocumentItemPayload)
			.min(1)
			.describe(
				'Line items for the credit note. Quantities must be negative (for example `-2`) so the credit note offsets the invoice.',
			),
		welfare_fund: z
			.strictObject({
				type: z.string().optional(),
				rate: z.string().optional(),
			})
			.optional()
			.describe('Italian-specific welfare fund details.'),
		withholding_tax: z
			.strictObject({
				reason: z.string().optional(),
				rate: z.string().optional(),
				payment_reason: z.string().optional(),
			})
			.optional()
			.describe('Italian and Spanish-specific withholding tax details.'),
		stamp_duty_amount: z
			.string()
			.optional()
			.describe('Italian-specific stamp duty amount.'),
	}),
});
const creditNotesSendInput = z.strictObject({
	id: segment.describe('The ID of the credit note to send'),
	body: z.strictObject({
		send_to: z.array(email).min(1),
		copy_to_self: z
			.boolean()
			.optional()
			.describe(
				'Whether to copy/send the credit note to the authenticated user. The default is true.',
			),
		email_title: z.string().min(1),
		email_body: z.string().optional(),
	}),
});
const quotesListInput = z.strictObject({
	status: z
		.array(z.enum(['pending_approval', 'approved', 'canceled']))
		.min(1)
		.optional()
		.describe(
			'Quotes can be filtered by their `status`: Status can be one of: `pending_approval`, `approved`, `canceled`. To filter by multiple statuses, use a comma-separated list (e.g. `approved,canceled`).',
		),
	created_at_from: moment
		.optional()
		.describe(
			'Quotes can be filtered by their `created_at` property. This filter can be used in combination with the `created_at_to` query parameter to get quotes created within a specific timeframe.',
		),
	created_at_to: moment
		.optional()
		.describe(
			'Quotes can be filtered by their `created_at` property. This filter can be used in combination with the `created_at_from` query parameter to get quotes created within a specific timeframe.',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination).'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(500)
		.optional()
		.describe(
			'Number of quotes per page (cf. Pagination). The default is 100.',
		),
	sort_by: z
		.enum(['created_at:desc', 'created_at:asc'])
		.optional()
		.describe(
			'Quotes can be sorted by their `created_at` property in 2 possible orders: `asc` (Ascending) / `desc` (Descending). The default is created_at:desc.',
		),
});
const quotesGetInput = z.strictObject({
	id: segment.describe('The unique identifier of the quote.'),
});
const quotesRevealUrlInput = z.strictObject({
	id: segment.describe('The unique identifier of the quote.'),
});
const quotesCreateInput = z.strictObject({
	body: z.strictObject({
		client_id: identifier.describe('Client ID'),
		upload_id: identifier
			.optional()
			.describe(
				'Optional ID of a previously uploaded file to attach to this quote. The upload must have been created using the clientInvoices.uploadFile endpoint.',
			),
		issue_date: day.describe('Issue date in YYYY-MM-DD format'),
		expiry_date: day.describe('Expiry date in YYYY-MM-DD format'),
		number: z
			.string()
			.max(40)
			.optional()
			.describe(
				"Quote's number. Must be unique within the organization and is: - required if automatic numbering is disabled for the authenticated organization; - optional if automatic numbering is enabled for the authenticated organization (default setting). However, if provided, it will be used as the quote's number.",
			),
		terms_and_conditions: z
			.string()
			.min(1)
			.max(3000)
			.describe('Terms and conditions text'),
		currency: z
			.string()
			.optional()
			.describe(
				'Currency of the quote, as an ISO 4217 trigram. If omitted, the currency of the client is used.',
			),
		header: z
			.string()
			.max(1000)
			.optional()
			.describe('Optional header text for the quote.'),
		footer: z
			.string()
			.max(1000)
			.optional()
			.describe('Optional footer text for the quote.'),
		settings: z
			.strictObject({
				vat_number: z.string().optional().describe('VAT number'),
				district_court: z
					.string()
					.optional()
					.describe('District court (German specific)'),
				company_leadership: z
					.string()
					.optional()
					.describe('Company leadership info'),
				commercial_register_number: z
					.string()
					.optional()
					.describe('Commercial register number'),
				tax_number: z.string().optional().describe('Tax number'),
			})
			.optional()
			.describe(
				"This collection of properties can be optionally used to temporarily override some of the organization's properties for this one invoice.",
			),
		discount: z
			.strictObject({
				type: z
					.enum(['percentage', 'absolute'])
					.optional()
					.describe('Discount type'),
				value: z
					.string()
					.optional()
					.describe(
						'Rate or absolute amount that will be discounted. - For `percentage` type: Value between 0.0001 (0.01%) and 1 (100%), with at most 4 decimals. - For `absolute` type: Fixed amount to be deducted, with at most 2 decimals. Decimals should be separated by a period "."',
					),
			})
			.optional()
			.describe('Global discount applied to the quote'),
		items: z
			.array(
				z.strictObject({
					title: z.string().min(1).max(255).describe('Item title'),
					description: z
						.string()
						.max(1800)
						.optional()
						.describe('Item description'),
					currency: z
						.string()
						.min(1)
						.describe(
							'Currency code (must match quote currency), ISO 4217 format alpha 3',
						),
					quantity: z
						.string()
						.min(1)
						.describe('Quantity (decimal number as string)'),
					unit: z.string().max(50).optional().describe('Unit of measurement'),
					unit_price: z.strictObject({
						value: z.string().min(1).describe('Unit price value'),
						currency: z
							.string()
							.min(1)
							.describe('Currency code (ISO 4217, alpha 3)'),
					}),
					vat_rate: z
						.string()
						.min(1)
						.describe('VAT rate as a decimal string (e.g., "0.2" for 20%)'),
					discount: z
						.strictObject({
							type: z
								.enum(['percentage', 'absolute'])
								.optional()
								.describe('Discount type'),
							value: z
								.string()
								.optional()
								.describe(
									'Rate or absolute amount that will be discounted. - For `percentage` type: Value between 0.0001 (0.01%) and 1 (100%), with at most 4 decimals. - For `absolute` type: Fixed amount to be deducted, with at most 2 decimals. Decimals should be separated by a period "."',
								),
						})
						.optional()
						.describe('Item-level discount'),
					vat_exemption_reason: z
						.string()
						.optional()
						.describe(
							'VAT exemption code. Same allowed codes as `vat_exemption_reason` on client invoice items, depending on the organization’s country.',
						),
				}),
			)
			.min(1)
			.describe("Quote's line items"),
		welfare_fund: z
			.strictObject({
				type: z.string().optional().describe('Welfare fund type'),
				rate: z.string().optional().describe('Welfare fund rate as decimal'),
			})
			.optional()
			.describe('Welfare fund details (Italian specific)'),
		withholding_tax: z
			.strictObject({
				reason: z.string().optional().describe('Withholding tax reason'),
				rate: z.string().optional().describe('Withholding tax rate as decimal'),
				payment_reason: z.string().optional().describe('Payment reason code'),
			})
			.optional()
			.describe('Withholding tax details (Italian specific)'),
		stamp_duty_amount: z
			.string()
			.optional()
			.describe('Stamp duty amount (Italian specific)'),
	}),
});
const quotesUpdateInput = z.strictObject({
	id: segment.describe('The unique identifier of the quote.'),
	body: some(
		z.strictObject({
			upload_id: identifier
				.optional()
				.describe(
					'Optional ID of a previously uploaded file to attach to this quote. The upload must have been created using the clientInvoices.uploadFile endpoint.',
				),
			issue_date: day
				.optional()
				.describe(
					'Issue date in YYYY-MM-DD format. Required: sending `null` or an empty string returns a `422` error.',
				),
			expiry_date: day
				.optional()
				.describe(
					'Expiry date in YYYY-MM-DD format. Required: sending `null` or an empty string returns a `422` error.',
				),
			number: z
				.string()
				.max(40)
				.optional()
				.describe(
					"Quote's number. Must be unique within the organization and is: - required if automatic numbering is disabled for the authenticated organization; - optional if automatic numbering is enabled for the authenticated organization (default setting). However, if provided, it will be used as the quote's number.",
				),
			terms_and_conditions: z
				.string()
				.max(3000)
				.optional()
				.describe('Terms and conditions text'),
			currency: z
				.string()
				.optional()
				.describe('Currency code (ISO 4217, alpha 3)'),
			header: z
				.string()
				.max(1000)
				.optional()
				.describe('Optional header text for the quote.'),
			footer: z
				.string()
				.max(1000)
				.optional()
				.describe('Optional footer text for the quote.'),
			settings: z
				.strictObject({
					vat_number: z.string().optional().describe('VAT number'),
					district_court: z
						.string()
						.optional()
						.describe('District court (German specific)'),
					company_leadership: z
						.string()
						.optional()
						.describe('Company leadership info'),
					commercial_register_number: z
						.string()
						.optional()
						.describe('Commercial register number'),
					tax_number: z.string().optional().describe('Tax number'),
				})
				.optional()
				.describe(
					"This collection of properties can be optionally used to temporarily override some of the organization's properties for this one invoice.",
				),
			discount: z
				.strictObject({
					type: z
						.enum(['percentage', 'absolute'])
						.optional()
						.describe('Discount type'),
					value: z
						.string()
						.optional()
						.describe(
							'Rate or absolute amount that will be discounted. - For `percentage` type: Value between 0.0001 (0.01%) and 1 (100%), with at most 4 decimals. - For `absolute` type: Fixed amount to be deducted, with at most 2 decimals. Decimals should be separated by a period "."',
						),
				})
				.optional()
				.describe('Global discount applied to the quote'),
			items: z
				.array(
					z.strictObject({
						title: z.string().min(1).max(255).describe('Item title'),
						description: z
							.string()
							.max(1800)
							.optional()
							.describe('Item description'),
						currency: z
							.string()
							.min(1)
							.describe(
								'Currency code (must match quote currency), ISO 4217 format alpha 3',
							),
						quantity: z
							.string()
							.min(1)
							.describe('Quantity (decimal number as string)'),
						unit: z.string().max(50).optional().describe('Unit of measurement'),
						unit_price: z.strictObject({
							value: z.string().min(1).describe('Unit price value'),
							currency: z
								.string()
								.min(1)
								.describe('Currency code (ISO 4217, alpha 3)'),
						}),
						vat_rate: z
							.string()
							.min(1)
							.describe('VAT rate as a decimal string (e.g., "0.2" for 20%)'),
						discount: z
							.strictObject({
								type: z
									.enum(['percentage', 'absolute'])
									.optional()
									.describe('Discount type'),
								value: z
									.string()
									.optional()
									.describe(
										'Rate or absolute amount that will be discounted. - For `percentage` type: Value between 0.0001 (0.01%) and 1 (100%), with at most 4 decimals. - For `absolute` type: Fixed amount to be deducted, with at most 2 decimals. Decimals should be separated by a period "."',
									),
							})
							.optional()
							.describe('Item-level discount'),
						vat_exemption_reason: z
							.string()
							.optional()
							.describe(
								'VAT exemption code. Same allowed codes as `vat_exemption_reason` on client invoice items, depending on the organization’s country.',
							),
					}),
				)
				.min(1)
				.optional()
				.describe("Quote's line items"),
			welfare_fund: z
				.strictObject({
					type: z.string().optional().describe('Welfare fund type'),
					rate: z.string().optional().describe('Welfare fund rate as decimal'),
				})
				.optional()
				.describe('Welfare fund details (Italian specific)'),
			withholding_tax: z
				.strictObject({
					reason: z.string().optional().describe('Withholding tax reason'),
					rate: z
						.string()
						.optional()
						.describe('Withholding tax rate as decimal'),
					payment_reason: z.string().optional().describe('Payment reason code'),
				})
				.optional()
				.describe('Withholding tax details (Italian specific)'),
			stamp_duty_amount: z
				.string()
				.optional()
				.describe('Stamp duty amount (Italian specific)'),
		}),
	),
});
const quotesDeleteInput = z.strictObject({
	id: segment.describe('The unique identifier of the quote.'),
});
const quotesSendInput = z.strictObject({
	id: segment.describe('The ID of the quote to send'),
	body: z.strictObject({
		send_to: z.array(email).min(1),
		copy_to_self: z
			.boolean()
			.optional()
			.describe(
				'Whether to copy/send the quote to the authenticated user. The default is true.',
			),
		email_title: z.string().min(1),
		email_body: z.string().optional(),
	}),
});
const recurringInvoicesListInput = z.strictObject({
	status: z
		.array(z.enum(['scheduled', 'active', 'suspended', 'canceled', 'finished']))
		.min(1)
		.optional()
		.describe(
			'Filter by one or more statuses, comma-separated. One of: `scheduled`, `active`, `suspended`, `canceled`, `finished`. Invalid values return a `422`.',
		),
	payment_method: z
		.array(
			z.enum(['direct_debit', 'credit_card', 'apple_pay', 'bank_transfer']),
		)
		.min(1)
		.optional()
		.describe(
			'Filter by one or more payment methods, comma-separated. `direct_debit` matches recurring invoices collected by SEPA direct debit. `credit_card`, `apple_pay` and `bank_transfer` match the methods in `payment_link`. A recurring invoice matches if it has any of the values.',
		),
	client_id: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Filter by one or more client ids, comma-separated. Ids that are not UUIDs return a `422`.',
		),
	next_invoice_date_from: day
		.optional()
		.describe(
			'Only return recurring invoices whose next invoice date is on or after this date, in `YYYY-MM-DD` format. A `suspended` recurring invoice can match even though its `next_invoice_date` is left out of the response.',
		),
	next_invoice_date_to: day
		.optional()
		.describe(
			'Only return recurring invoices whose next invoice date is on or before this date, in `YYYY-MM-DD` format.',
		),
	invoice_id: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Return the recurring invoices that generated one or more client invoices, as comma-separated client invoice ids. Ids that are not UUIDs return a `422`.',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination). The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(500)
		.optional()
		.describe(
			'Number of recurring invoices per page (cf. Pagination). The default is 100.',
		),
});
const recurringInvoicesGetInput = z.strictObject({
	id: segment.describe('The unique identifier of the recurring invoice.'),
});
const recurringInvoicesCreateInput = z.strictObject({
	body: z
		.strictObject({
			client_id: identifier.describe(
				'The client this recurring invoice bills.',
			),
			start_date: day.describe(
				'The date of the first occurrence. Cannot be in the past (UTC).',
			),
			frequency: inRecurringInvoiceFrequency.describe(
				'Together, `value` and `recurrence` define the schedule. For example, `{"value": 2, "recurrence": "monthly"}` bills every two months.',
			),
			payment_terms_days: z
				.number()
				.int()
				.min(0)
				.max(365)
				.describe(
					"Days between an occurrence's invoice date and its due date.",
				),
			invoice_status: z
				.enum(['draft', 'unpaid'])
				.describe(
					'unpaid issues each invoice and emails it to the client. draft leaves both to you.',
				),
			currency: z
				.string()
				.optional()
				.describe(
					'Currency of the recurring invoice and its items, as an ISO 4217 trigram. If omitted, the currency of the client is used.',
				),
			bank_account: inRecurringInvoiceBankAccountPayload.describe(
				'The bank account generated invoices are paid to, identified by IBAN.',
			),
			payment_methods: inRecurringInvoicePaymentMethodsPayload
				.optional()
				.describe(
					'How your client pays the generated invoices. Add `direct_debit` to collect them by SEPA Direct Debit. `bank_account.iban` stays required: it is the Qonto account that receives the money.',
				),
			email_template: inRecurringInvoiceEmailTemplatePayload
				.optional()
				.describe(
					"How each generated invoice is emailed to the client. Required when `invoice_status` is `unpaid` (or omitted, since that's the default); optional when `invoice_status` is `draft`.",
				),
			items: z
				.array(
					z.strictObject({
						title: z.string().min(1).max(120).describe("The item's title."),
						description: z
							.string()
							.max(1800)
							.optional()
							.describe("The item's description."),
						quantity: z
							.string()
							.min(1)
							.describe(
								'The item\'s quantity. Decimals are separated by a period ".".',
							),
						unit: z
							.string()
							.max(50)
							.optional()
							.describe("The item's unit, for example `hour` or `day`."),
						unit_price: z.strictObject({
							value: z
								.string()
								.min(1)
								.describe(
									'Price per unit. Decimals are separated by a period ".".',
								),
							currency: z
								.string()
								.optional()
								.describe(
									"ISO 4217 currency trigram. Defaults to the recurring invoice's top-level `currency` when omitted. A different currency is rejected with a `422`.",
								),
						}),
						vat_rate: z
							.string()
							.min(1)
							.describe(
								'VAT rate, written as a decimal between `0` and `1`. For example, `0.2` for a 20% VAT rate.',
							),
						vat_exemption_code: z
							.string()
							.optional()
							.describe(
								"VAT exemption code. Only allowed when `vat_rate` is `0`. Required when `vat_rate` is `0` for Italian organizations and for French organizations subject to e-reporting. The allowed codes depend on the organization's country and are the same as for `vat_exemption_reason` on client invoice items.",
							),
						discount: z
							.strictObject({
								type: z
									.enum(['percentage', 'absolute'])
									.describe('Type of the discount for that item.'),
								value: z
									.string()
									.min(1)
									.describe(
										'The rate (for `percentage`, between `0` and `1`, with at most 4 decimals) or amount (for `absolute`, with at most 2 decimals) discounted.',
									),
							})
							.optional(),
					}),
				)
				.min(1)
				.describe('The line items billed on every occurrence.'),
			payment_reporting: inRecurringInvoicePaymentReportingPayload
				.optional()
				.describe(
					'Italian payment reporting details, required for organizations with an Italian legal country. When sent, both `method` and `conditions` are required. Non-Italian organizations should not send this property.',
				),
			purchase_order: z
				.string()
				.max(40)
				.optional()
				.describe(
					'The purchase order reference printed on every generated invoice.',
				),
			project_reference: z
				.string()
				.optional()
				.describe(
					'The project reference (BT-11) printed on every generated invoice. No length limit.',
				),
			contract_reference: z
				.string()
				.optional()
				.describe(
					'The contract reference (BT-12) printed on every generated invoice. No length limit.',
				),
		})
		.refine(
			(v) => v.invoice_status !== 'unpaid' || v.email_template !== undefined,
			{
				path: ['email_template'],
				message: 'Give the email_template that sends each invoice',
			},
		),
});
const recurringInvoicesValidateInput = z.strictObject({
	body: z
		.strictObject({
			client_id: identifier.describe(
				'The client this recurring invoice bills.',
			),
			start_date: day.describe(
				'The date of the first occurrence. Cannot be in the past (UTC).',
			),
			frequency: inRecurringInvoiceFrequency.describe(
				'Together, `value` and `recurrence` define the schedule. For example, `{"value": 2, "recurrence": "monthly"}` bills every two months.',
			),
			payment_terms_days: z
				.number()
				.int()
				.min(0)
				.max(365)
				.describe(
					"Days between an occurrence's invoice date and its due date.",
				),
			invoice_status: z
				.enum(['draft', 'unpaid'])
				.describe(
					'unpaid issues each invoice and emails it to the client. draft leaves both to you.',
				),
			currency: z
				.string()
				.optional()
				.describe(
					'Currency of the recurring invoice and its items, as an ISO 4217 trigram. If omitted, the currency of the client is used.',
				),
			bank_account: inRecurringInvoiceBankAccountPayload.describe(
				'The bank account generated invoices are paid to, identified by IBAN.',
			),
			payment_methods: inRecurringInvoicePaymentMethodsPayload
				.optional()
				.describe(
					'How your client pays the generated invoices. Add `direct_debit` to collect them by SEPA Direct Debit. `bank_account.iban` stays required: it is the Qonto account that receives the money.',
				),
			email_template: inRecurringInvoiceEmailTemplatePayload
				.optional()
				.describe(
					"How each generated invoice is emailed to the client. Required when `invoice_status` is `unpaid` (or omitted, since that's the default); optional when `invoice_status` is `draft`.",
				),
			items: z
				.array(
					z.strictObject({
						title: z.string().min(1).max(120).describe("The item's title."),
						description: z
							.string()
							.max(1800)
							.optional()
							.describe("The item's description."),
						quantity: z
							.string()
							.min(1)
							.describe(
								'The item\'s quantity. Decimals are separated by a period ".".',
							),
						unit: z
							.string()
							.max(50)
							.optional()
							.describe("The item's unit, for example `hour` or `day`."),
						unit_price: z.strictObject({
							value: z
								.string()
								.min(1)
								.describe(
									'Price per unit. Decimals are separated by a period ".".',
								),
							currency: z
								.string()
								.optional()
								.describe(
									"ISO 4217 currency trigram. Defaults to the recurring invoice's top-level `currency` when omitted. A different currency is rejected with a `422`.",
								),
						}),
						vat_rate: z
							.string()
							.min(1)
							.describe(
								'VAT rate, written as a decimal between `0` and `1`. For example, `0.2` for a 20% VAT rate.',
							),
						vat_exemption_code: z
							.string()
							.optional()
							.describe(
								"VAT exemption code. Only allowed when `vat_rate` is `0`. Required when `vat_rate` is `0` for Italian organizations and for French organizations subject to e-reporting. The allowed codes depend on the organization's country and are the same as for `vat_exemption_reason` on client invoice items.",
							),
						discount: z
							.strictObject({
								type: z
									.enum(['percentage', 'absolute'])
									.describe('Type of the discount for that item.'),
								value: z
									.string()
									.min(1)
									.describe(
										'The rate (for `percentage`, between `0` and `1`, with at most 4 decimals) or amount (for `absolute`, with at most 2 decimals) discounted.',
									),
							})
							.optional(),
					}),
				)
				.min(1)
				.describe('The line items billed on every occurrence.'),
			payment_reporting: inRecurringInvoicePaymentReportingPayload
				.optional()
				.describe(
					'Italian payment reporting details, required for organizations with an Italian legal country. When sent, both `method` and `conditions` are required. Non-Italian organizations should not send this property.',
				),
			purchase_order: z
				.string()
				.max(40)
				.optional()
				.describe(
					'The purchase order reference printed on every generated invoice.',
				),
			project_reference: z
				.string()
				.optional()
				.describe(
					'The project reference (BT-11) printed on every generated invoice. No length limit.',
				),
			contract_reference: z
				.string()
				.optional()
				.describe(
					'The contract reference (BT-12) printed on every generated invoice. No length limit.',
				),
		})
		.refine(
			(v) => v.invoice_status !== 'unpaid' || v.email_template !== undefined,
			{
				path: ['email_template'],
				message: 'Give the email_template that sends each invoice',
			},
		),
});
const recurringInvoicesReplaceInput = z.strictObject({
	id: segment.describe('The unique identifier of the recurring invoice.'),
	body: z
		.strictObject({
			client_id: identifier.describe(
				'The client this recurring invoice bills.',
			),
			start_date: day.describe(
				'The date of the first occurrence. Cannot change once the recurring invoice is `active` or `suspended`.',
			),
			end_date: day
				.nullable()
				.optional()
				.describe(
					'The date after which no further invoice is generated. Must be on or after `start_date`. Leave it out to remove it.',
				),
			currency: z
				.string()
				.optional()
				.describe(
					"Currency of the recurring invoice and its items, as an ISO 4217 trigram. If omitted, the currency of the client is used. Every item's currency has to match it.",
				),
			payment_terms_days: z
				.number()
				.int()
				.min(0)
				.max(365)
				.describe(
					"Days between an occurrence's invoice date and its due date.",
				),
			invoice_status: z
				.enum(['draft', 'unpaid'])
				.describe(
					'unpaid issues each invoice and emails it to the client. draft leaves both to you.',
				),
			frequency: inRecurringInvoiceFrequency.describe(
				'Cannot change once the recurring invoice is `active` or `suspended`.',
			),
			bank_account: inRecurringInvoiceBankAccountPayload.describe(
				'The bank account generated invoices are paid to, identified by IBAN.',
			),
			payment_methods: inRecurringInvoiceUpdatePaymentMethodsPayload
				.optional()
				.describe(
					'How your client pays the generated invoices. Add `direct_debit` to collect them by SEPA Direct Debit. `bank_account.iban` stays required: it is the Qonto account that receives the money.',
				),
			email_template: inRecurringInvoiceEmailTemplatePayload
				.optional()
				.describe(
					'How each generated invoice is emailed to the client. Required when `invoice_status` is `unpaid`. Leave it out to remove it, which is only valid when `invoice_status` is `draft`.',
				),
			items: z
				.array(
					z.strictObject({
						title: z.string().min(1).max(120).describe("The item's title."),
						description: z
							.string()
							.max(1800)
							.optional()
							.describe("The item's description."),
						quantity: z
							.string()
							.min(1)
							.describe(
								'The item\'s quantity. Decimals are separated by a period ".".',
							),
						unit: z
							.string()
							.max(50)
							.optional()
							.describe("The item's unit, for example `hour` or `day`."),
						unit_price: z.strictObject({
							value: z
								.string()
								.min(1)
								.describe(
									'Price per unit. Decimals are separated by a period ".".',
								),
							currency: z
								.string()
								.optional()
								.describe(
									"ISO 4217 currency trigram. Defaults to the recurring invoice's top-level `currency` when omitted. A different currency is rejected with a `422`.",
								),
						}),
						vat_rate: z
							.string()
							.min(1)
							.describe(
								'VAT rate, written as a decimal between `0` and `1`. For example, `0.2` for a 20% VAT rate.',
							),
						vat_exemption_code: z
							.string()
							.optional()
							.describe(
								"VAT exemption code. Only allowed when `vat_rate` is `0`. Required when `vat_rate` is `0` for Italian organizations and for French organizations subject to e-reporting. The allowed codes depend on the organization's country and are the same as for `vat_exemption_reason` on client invoice items.",
							),
						discount: z
							.strictObject({
								type: z
									.enum(['percentage', 'absolute'])
									.describe('Type of the discount for that item.'),
								value: z
									.string()
									.min(1)
									.describe(
										'The rate (for `percentage`, between `0` and `1`, with at most 4 decimals) or amount (for `absolute`, with at most 2 decimals) discounted.',
									),
							})
							.optional(),
					}),
				)
				.min(1)
				.describe(
					'The line items billed on every occurrence. The whole list is replaced, and the new items get new ids.',
				),
			purchase_order: z
				.string()
				.max(40)
				.nullable()
				.optional()
				.describe(
					'The purchase order reference printed on every generated invoice. Leave it out to remove it.',
				),
			project_reference: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The project reference (BT-11) printed on every generated invoice. No length limit. Leave it out to remove it.',
				),
			contract_reference: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The contract reference (BT-12) printed on every generated invoice. No length limit. Leave it out to remove it.',
				),
			terms_and_conditions: z
				.string()
				.max(50000)
				.nullable()
				.optional()
				.describe(
					'The terms and conditions printed on every generated invoice. Leave them out to remove them.',
				),
			header: z
				.string()
				.max(50000)
				.nullable()
				.optional()
				.describe(
					'The header printed on every generated invoice. Leave it out to remove it.',
				),
			footer: z
				.string()
				.max(50000)
				.nullable()
				.optional()
				.describe(
					'The footer printed on every generated invoice. Leave it out to remove it.',
				),
			discount: z
				.strictObject({
					type: z.enum(['percentage', 'absolute']),
					value: z
						.string()
						.min(1)
						.describe(
							'The rate (for `percentage`, between `0` and `1`, with at most 4 decimals) or amount (for `absolute`, with at most 2 decimals) discounted.',
						),
				})
				.nullable()
				.optional()
				.describe(
					'An overall discount applied to every generated invoice. Leave it out to remove the discount.',
				),
			payment_link: z
				.strictObject({
					methods: z
						.array(z.enum(['credit_card', 'apple_pay', 'bank_transfer']))
						.optional(),
				})
				.nullable()
				.optional()
				.describe(
					'The payment methods offered on every generated invoice. Leave it out, or send an empty `methods` list, to remove the payment link.',
				),
			payment_reporting: inRecurringInvoicePaymentReportingPayload
				.optional()
				.describe(
					'Italian payment reporting details. Required for organizations with an Italian legal country. For other organizations, leave them out to remove them.',
				),
		})
		.refine(
			(v) => v.invoice_status !== 'unpaid' || v.email_template !== undefined,
			{
				path: ['email_template'],
				message: 'Give the email_template that sends each invoice',
			},
		),
});
const recurringInvoicesSuspendInput = z.strictObject({
	id: segment.describe('The unique identifier of the recurring invoice.'),
});
const recurringInvoicesReactivateInput = z.strictObject({
	id: segment.describe('The unique identifier of the recurring invoice.'),
});
const recurringInvoicesCancelInput = z.strictObject({
	id: segment.describe('The unique identifier of the recurring invoice.'),
});
const remindersListInput = z.strictObject({
	client_id: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Filter by one or more client ids, comma-separated.'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Returned page (cf. Pagination). The default is 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(500)
		.optional()
		.describe(
			'Number of reminders per page (cf. Pagination). The default is 100.',
		),
});
const remindersGetInput = z.strictObject({
	id: segment.describe("The reminder's id."),
});
const remindersSetInput = z.strictObject({
	body: z
		.strictObject({
			client_id: identifier.describe(
				'The client the reminders are configured for.',
			),
			send_to: z
				.array(email)
				.min(1)
				.describe('The email addresses the reminders are sent to.'),
			copy_to_self: z
				.boolean()
				.optional()
				.describe(
					"Whether a copy of each reminder is also sent to your organization's contact email. The default is false.",
				),
			rules: z
				.array(
					z.strictObject({
						operator: z
							.enum(['on', 'before', 'after'])
							.describe(
								'When the reminder is sent, relative to the invoice due date.',
							),
						offset_days: z
							.number()
							.int()
							.min(1)
							.max(999)
							.optional()
							.describe(
								'How many days before or after the due date the reminder is sent. Required when `operator` is `before` or `after`. Ignored when `operator` is `on`.',
							),
						email_title: z
							.string()
							.min(1)
							.describe('The subject of the reminder email.'),
						email_body: z
							.string()
							.optional()
							.describe('The body of the reminder email.'),
					}),
				)
				.min(1)
				.max(5)
				.describe(
					'The reminder schedule. Between 1 and 5 rules, each anchored on the invoice due date.',
				),
		})
		.refine(
			(v) =>
				v.rules.every(
					(r) => r.operator === 'on' || r.offset_days !== undefined,
				),
			{ path: ['rules'], message: 'Give offset_days with before and after' },
		),
});
const remindersReplaceInput = z.strictObject({
	id: segment.describe("The reminder's id."),
	body: z
		.strictObject({
			send_to: z
				.array(email)
				.min(1)
				.describe('The email addresses the reminders are sent to.'),
			copy_to_self: z
				.boolean()
				.optional()
				.describe(
					"Whether a copy of each reminder is also sent to your organization's contact email. The default is false.",
				),
			rules: z
				.array(
					z.strictObject({
						operator: z
							.enum(['on', 'before', 'after'])
							.describe(
								'When the reminder is sent, relative to the invoice due date.',
							),
						offset_days: z
							.number()
							.int()
							.min(1)
							.max(999)
							.optional()
							.describe(
								'How many days before or after the due date the reminder is sent. Required when `operator` is `before` or `after`. Ignored when `operator` is `on`.',
							),
						email_title: z
							.string()
							.min(1)
							.describe('The subject of the reminder email.'),
						email_body: z
							.string()
							.optional()
							.describe('The body of the reminder email.'),
					}),
				)
				.min(1)
				.max(5)
				.describe(
					'The complete reminder schedule. Replaces the existing schedule entirely — see the warning above.',
				),
		})
		.refine(
			(v) =>
				v.rules.every(
					(r) => r.operator === 'on' || r.offset_days !== undefined,
				),
			{ path: ['rules'], message: 'Give offset_days with before and after' },
		),
});
const remindersDeleteInput = z.strictObject({
	id: segment.describe("The reminder's id."),
});
const supplierInvoicesListInput = z.strictObject({
	status: z
		.union([
			z.literal('to_review'),
			z.literal('to_pay'),
			z.literal('to_approve'),
			z.literal('awaiting_payment'),
			z.literal('pending'),
			z.literal('scheduled'),
			z.literal('paid'),
			z.literal('archived'),
			z.literal('rejected'),
			z.literal('discarded'),
		])
		.optional()
		.describe(
			'statuses to filter on. if provided multiple times, they will be parsed as an array',
		),
	due_date: z
		.enum(['past_and_today', 'future', 'missing_date'])
		.optional()
		.describe(
			'Due date filters for invoices. If provided multiple times, they will be parsed as an array',
		),
	attachment_id: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('attachment ID array filters for invoices.'),
	created_at_from: moment
		.optional()
		.describe('RFC3339 format (e.g 2022-01-21T12:01:02Z)'),
	created_at_to: moment
		.optional()
		.describe('RFC3339 format (e.g 2022-01-21T12:01:02Z)'),
	updated_at_from: moment
		.optional()
		.describe('RFC3339 format (e.g 2022-01-21T12:01:02Z)'),
	updated_at_to: moment
		.optional()
		.describe('RFC3339 format (e.g 2022-01-21T12:01:02Z)'),
	payment_date: z
		.enum([
			'today',
			'yesterday',
			'this_week',
			'past_week',
			'this_month',
			'past_month',
		])
		.optional()
		.describe('Filter payment dates by "friendly" values.'),
	issue_date: z
		.enum([
			'today',
			'yesterday',
			'this_week',
			'past_week',
			'this_month',
			'past_month',
		])
		.optional()
		.describe('Filter issue dates by "friendly" values.'),
	missing_data: z
		.boolean()
		.optional()
		.describe('Filter supplier invoices with missing data'),
	matched_transactions: z
		.boolean()
		.optional()
		.describe('Filter invoices with matched transactions'),
	marked_as_read: z
		.boolean()
		.optional()
		.describe(
			"Filter documents by their document-review status. `true` returns documents in Document Review's Resolved tab, and `false` returns documents in Document Review's To Review tab. If provided multiple times, values are parsed as an array. Omitting this filter returns documents from both Document Review and Supplier Invoices.",
		),
	document_type: z
		.array(z.enum(['duplicates', 'non_financial_documents']))
		.min(1)
		.optional()
		.describe('Document type array filters for invoices.'),
	approver_id: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Approval workflow approver ID array filters for invoices.'),
	exclude_credit_notes: z
		.boolean()
		.optional()
		.describe('Exclude credit notes from the result'),
	payable_amount: z
		.string()
		.optional()
		.describe(
			'Filter invoices by payable amount with operators lte/gte and currency with format payable_amount[lte]=lte:100.00:EUR',
		),
	ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Supplier invoice ID array filters. If provided multiple times, they will be parsed as an array.',
		),
	supplier_id: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Supplier ID array filters. If provided multiple times, they will be parsed as an array.',
		),
	source: z
		.array(
			z.enum([
				'email_forward',
				'e_invoicing',
				'supplier_invoices',
				'pay_by_invoice',
				'integration',
				'regate',
				'attachments_hub',
				'generic_upload',
				'pay_later',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Source array filters. If provided multiple times, they will be parsed as an array.',
		),
	attachment_category: z
		.array(
			z.enum([
				'INVOICE',
				'EXPENSE_RECEIPT',
				'CARD_RECEIPT',
				'CREDIT_CARD_RECEIPT',
				'CREDIT_NOTE',
				'OTHER_FINANCIAL_DOCUMENT',
				'OTHER_NON_FINANCIAL_DOCUMENT',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Attachment category array filters. If provided multiple times, they will be parsed as an array.',
		),
	currency: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'Currency array filters, as ISO 4217 codes (case-insensitive). If provided multiple times, they will be parsed as an array and invoices matching any of the currencies are returned.',
		),
	query: z
		.string()
		.optional()
		.describe(
			'Full-text search query. To be associated with the `query_fields` param.',
		),
	query_fields: z
		.string()
		.optional()
		.describe('Fields to search in. To be associated with the `query` param.'),
	page: z.number().int().min(1).optional(),
	per_page: z.number().int().min(1).optional(),
	sort_by: z.string().optional(),
});
const supplierInvoicesGetInput = z.strictObject({ id: segment });
const supplierInvoicesMarkAsPaidInput = z.strictObject({
	id: segment.describe('The ID of the supplier invoice to mark as paid'),
	body: z.strictObject({
		supplier_invoice: z.strictObject({
			payment_date: day
				.optional()
				.describe(
					'The date when the invoice was paid, in `YYYY-MM-DD` format. Optional — when omitted, null, or empty, the current date is used.',
				),
		}),
	}),
});
const supplierInvoicesUnmarkAsPaidInput = z.strictObject({
	id: segment.describe('The ID of the supplier invoice to unmark as paid'),
});
const supplierInvoicesRejectInput = z.strictObject({
	id: segment.describe('The ID of the supplier invoice to reject'),
	body: z.strictObject({
		supplier_invoice: z.strictObject({
			declined_note: z
				.string()
				.min(1)
				.describe(
					'Arbitrary note provided by the approver to explain the rejection reason.',
				),
			declined_reason_code: z
				.union([
					z.literal('TX_TVA_ERR'),
					z.literal('MONTANTTOTAL_ERR'),
					z.literal('CALCUL_ERR'),
					z.literal('NON_CONFORME'),
					z.literal('DOUBLON'),
					z.literal('DEST_ERR'),
					z.literal('TRANSAC_INC'),
					z.literal('EMMET_INC'),
					z.literal('CONTRAT_TERM'),
					z.literal('DOUBLE_FACT'),
					z.literal('CMD_ERR'),
					z.literal('ADR_ERR'),
					z.literal('REF_CT_ABSENT'),
				])
				.optional()
				.describe(
					'Required when rejecting a French e-invoice (`is_einvoice = true` and organization legal country `FR`); must be one of the values listed in `RejectionReasonCode`. Must be omitted for any other invoice. Requests that violate either rule return `422`.',
				),
		}),
	}),
});
const suppliersSearchInput = z.strictObject({
	body: z
		.strictObject({
			filter: z
				.strictObject({
					search: z
						.string()
						.max(255)
						.optional()
						.describe('Partial text search against the supplier name.'),
					statuses: z
						.array(z.enum(['unarchived', 'archived', 'draft']))
						.optional()
						.describe(
							'Statuses are OR-combined. When empty, only unarchived suppliers are returned.',
						),
					ids: z.array(identifier).optional(),
				})
				.optional(),
			sort: z
				.strictObject({
					field: z.enum(['name']).optional().describe('The default is name.'),
					direction: z
						.enum(['asc', 'desc'])
						.optional()
						.describe('The default is asc.'),
				})
				.optional(),
			pagination: z
				.strictObject({
					page: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('The default is 1.'),
					per_page: z
						.number()
						.int()
						.min(1)
						.max(100)
						.optional()
						.describe('The default is 25.'),
				})
				.optional(),
		})
		.optional(),
});
const suppliersGetInput = z.strictObject({ id: segment });
const suppliersCreateInput = z.strictObject({
	body: z.strictObject({
		supplier: z.strictObject({
			name: z.string().min(1).describe('Name of the supplier.'),
			currency: z
				.string()
				.optional()
				.describe('Default currency of the supplier, as an ISO 4217 code.'),
			default_vat_rate: z
				.number()
				.optional()
				.describe(
					"Default VAT rate applied to the supplier's invoices, in percent.",
				),
			tax_identifiers: z
				.strictObject({
					vat_number: whole.optional().describe('VAT number of the supplier.'),
					tin_number: whole
						.optional()
						.describe(
							'Tax identification number of the supplier. For French suppliers this is a SIREN (9 digits) or a SIRET (14 digits).',
						),
				})
				.optional()
				.describe(
					'Tax identifiers of the supplier. Omitted from responses when empty.',
				),
			address: inSupplierAddress
				.optional()
				.describe(
					'Postal address of the supplier. Omitted from responses when empty.',
				),
			contact_info: inSupplierContactInfo
				.optional()
				.describe(
					'Contact details of the supplier. Omitted from responses when empty.',
				),
			e_invoicing: inSupplierEInvoicing
				.optional()
				.describe(
					'E-invoicing details of the supplier. Omitted from responses when empty.',
				),
			payment_details: inSupplierPaymentDetails
				.optional()
				.describe(
					'Payment details of the supplier. Omitted from responses when empty.',
				),
		}),
	}),
});
const suppliersReplaceInput = z.strictObject({
	id: segment.describe('The ID of the supplier to update'),
	body: z.strictObject({
		supplier: z.strictObject({
			name: z.string().min(1).describe('Name of the supplier.'),
			currency: z
				.string()
				.optional()
				.describe('Default currency of the supplier, as an ISO 4217 code.'),
			default_vat_rate: z
				.number()
				.optional()
				.describe(
					"Default VAT rate applied to the supplier's invoices, in percent.",
				),
			tax_identifiers: z
				.strictObject({
					vat_number: whole.optional().describe('VAT number of the supplier.'),
					tin_number: whole
						.optional()
						.describe(
							'Tax identification number of the supplier. For French suppliers this is a SIREN (9 digits) or a SIRET (14 digits).',
						),
				})
				.optional()
				.describe(
					'Tax identifiers of the supplier. Omitted from responses when empty.',
				),
			address: inSupplierAddress
				.optional()
				.describe(
					'Postal address of the supplier. Omitted from responses when empty.',
				),
			contact_info: inSupplierContactInfo
				.optional()
				.describe(
					'Contact details of the supplier. Omitted from responses when empty.',
				),
			e_invoicing: inSupplierEInvoicing
				.optional()
				.describe(
					'E-invoicing details of the supplier. Omitted from responses when empty.',
				),
			payment_details: inSupplierPaymentDetails
				.optional()
				.describe(
					'Payment details of the supplier. Omitted from responses when empty.',
				),
		}),
	}),
});
const webhookSubscriptionsListInput = z.strictObject({
	per_page: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Number of items to return per page (1-100). The default is 100.',
		),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number to return. The default is 1.'),
});
const webhookSubscriptionsGetInput = z.strictObject({ id: segment });
const webhookSubscriptionsCreateInput = z.strictObject({
	body: z.strictObject({
		callback_url: z
			.url({ protocol: /^https$/ })
			.refine((v) => !v.includes('***'), 'Give the whole address')
			.describe('An HTTPS address of yours.'),
		types: z
			.array(
				z.enum([
					'v1/transactions',
					'v1/accounts',
					'v1/organizations',
					'v1/memberships',
					'v1/consent-revocations',
					'v1/cards',
					'v1/payment-links',
					'v1/payment-links-connections',
					'v1/beneficiaries',
					'v1/client-invoices',
					'v1/sepa-direct-debit-mandates',
					'v1/sepa-direct-debit-collections',
					'v1/terminal-payments',
					'v1/clients',
					'v1/products',
					'v1/transfers',
					'v1/recurring-transfers',
				]),
			)
			.min(1)
			.describe('The types of events to subscribe to'),
		description: z
			.string()
			.optional()
			.describe('Optional description for the webhook subscription'),
	}),
});
const webhookSubscriptionsReplaceInput = z.strictObject({
	id: segment,
	body: z.strictObject({
		callback_url: z
			.url({ protocol: /^https$/ })
			.refine((v) => !v.includes('***'), 'Give the whole address')
			.describe('An HTTPS address of yours.'),
		types: z
			.array(
				z.enum([
					'v1/transactions',
					'v1/accounts',
					'v1/organizations',
					'v1/memberships',
					'v1/consent-revocations',
					'v1/cards',
					'v1/payment-links',
					'v1/payment-links-connections',
					'v1/beneficiaries',
					'v1/client-invoices',
					'v1/sepa-direct-debit-mandates',
					'v1/sepa-direct-debit-collections',
					'v1/terminal-payments',
					'v1/clients',
					'v1/products',
					'v1/transfers',
					'v1/recurring-transfers',
				]),
			)
			.min(1)
			.describe('The types of events to subscribe to'),
		description: z
			.string()
			.max(256)
			.optional()
			.describe('Optional description for the webhook subscription'),
	}),
});
const webhookSubscriptionsDeleteInput = z.strictObject({ id: segment });
export const qontoEndpointInputSchemas: {
	'organization.get': typeof organizationGetInput;
	'organization.listMine': typeof organizationListMineInput;
	'organization.getSubscription': typeof organizationGetSubscriptionInput;
	'memberships.getMine': typeof membershipsGetMineInput;
	'memberships.list': typeof membershipsListInput;
	'memberships.invite': typeof membershipsInviteInput;
	'teams.list': typeof teamsListInput;
	'teams.create': typeof teamsCreateInput;
	'teams.rename': typeof teamsRenameInput;
	'labels.list': typeof labelsListInput;
	'labels.get': typeof labelsGetInput;
	'bankAccounts.list': typeof bankAccountsListInput;
	'bankAccounts.get': typeof bankAccountsGetInput;
	'bankAccounts.create': typeof bankAccountsCreateInput;
	'bankAccounts.rename': typeof bankAccountsRenameInput;
	'bankAccounts.close': typeof bankAccountsCloseInput;
	'scaSessions.get': typeof scaSessionsGetInput;
	'transactions.list': typeof transactionsListInput;
	'transactions.get': typeof transactionsGetInput;
	'transactions.listChildren': typeof transactionsListChildrenInput;
	'transactions.listAttachments': typeof transactionsListAttachmentsInput;
	'transactions.removeAttachment': typeof transactionsRemoveAttachmentInput;
	'transactions.removeAllAttachments': typeof transactionsRemoveAllAttachmentsInput;
	'attachments.get': typeof attachmentsGetInput;
	'statements.list': typeof statementsListInput;
	'statements.get': typeof statementsGetInput;
	'cashFlowCategories.list': typeof cashFlowCategoriesListInput;
	'cashFlowCategories.create': typeof cashFlowCategoriesCreateInput;
	'cashFlowCategories.createSubcategory': typeof cashFlowCategoriesCreateSubcategoryInput;
	'cashFlowCategories.update': typeof cashFlowCategoriesUpdateInput;
	'cashFlowCategories.delete': typeof cashFlowCategoriesDeleteInput;
	'cashFlowCategories.assign': typeof cashFlowCategoriesAssignInput;
	'cashFlowCategories.unassign': typeof cashFlowCategoriesUnassignInput;
	'cashFlowScenarios.list': typeof cashFlowScenariosListInput;
	'cashFlowScenarios.create': typeof cashFlowScenariosCreateInput;
	'cashFlowScenarios.update': typeof cashFlowScenariosUpdateInput;
	'cashFlowScenarios.delete': typeof cashFlowScenariosDeleteInput;
	'cashFlowTargets.list': typeof cashFlowTargetsListInput;
	'cashFlowTargets.set': typeof cashFlowTargetsSetInput;
	'cashFlowTargets.delete': typeof cashFlowTargetsDeleteInput;
	'payees.verify': typeof payeesVerifyInput;
	'payees.verifyMany': typeof payeesVerifyManyInput;
	'sepaTransfers.list': typeof sepaTransfersListInput;
	'sepaTransfers.get': typeof sepaTransfersGetInput;
	'sepaTransfers.create': typeof sepaTransfersCreateInput;
	'sepaTransfers.cancel': typeof sepaTransfersCancelInput;
	'recurringTransfers.list': typeof recurringTransfersListInput;
	'recurringTransfers.get': typeof recurringTransfersGetInput;
	'recurringTransfers.create': typeof recurringTransfersCreateInput;
	'recurringTransfers.cancel': typeof recurringTransfersCancelInput;
	'bulkTransfers.list': typeof bulkTransfersListInput;
	'bulkTransfers.get': typeof bulkTransfersGetInput;
	'bulkTransfers.create': typeof bulkTransfersCreateInput;
	'internalTransfers.create': typeof internalTransfersCreateInput;
	'beneficiaries.list': typeof beneficiariesListInput;
	'beneficiaries.get': typeof beneficiariesGetInput;
	'beneficiaries.create': typeof beneficiariesCreateInput;
	'beneficiaries.update': typeof beneficiariesUpdateInput;
	'beneficiaries.untrust': typeof beneficiariesUntrustInput;
	'beneficiaries.delete': typeof beneficiariesDeleteInput;
	'international.getEligibility': typeof internationalGetEligibilityInput;
	'international.listCurrencies': typeof internationalListCurrenciesInput;
	'international.listBeneficiaries': typeof internationalListBeneficiariesInput;
	'international.listTransfers': typeof internationalListTransfersInput;
	'international.getTransfer': typeof internationalGetTransferInput;
	'international.createQuote': typeof internationalCreateQuoteInput;
	'international.getBeneficiaryRequirements': typeof internationalGetBeneficiaryRequirementsInput;
	'international.createBeneficiary': typeof internationalCreateBeneficiaryInput;
	'international.updateBeneficiary': typeof internationalUpdateBeneficiaryInput;
	'international.deleteBeneficiary': typeof internationalDeleteBeneficiaryInput;
	'international.getTransferRequirements': typeof internationalGetTransferRequirementsInput;
	'international.createTransfer': typeof internationalCreateTransferInput;
	'requests.list': typeof requestsListInput;
	'requests.decline': typeof requestsDeclineInput;
	'requests.createTransfer': typeof requestsCreateTransferInput;
	'requests.createTransfers': typeof requestsCreateTransfersInput;
	'requests.createFlashCard': typeof requestsCreateFlashCardInput;
	'requests.createVirtualCard': typeof requestsCreateVirtualCardInput;
	'cards.list': typeof cardsListInput;
	'cards.listAppearances': typeof cardsListAppearancesInput;
	'cards.create': typeof cardsCreateInput;
	'cards.createMany': typeof cardsCreateManyInput;
	'cards.lock': typeof cardsLockInput;
	'cards.unlock': typeof cardsUnlockInput;
	'cards.discard': typeof cardsDiscardInput;
	'cards.reportLost': typeof cardsReportLostInput;
	'cards.reportStolen': typeof cardsReportStolenInput;
	'cards.rename': typeof cardsRenameInput;
	'cards.updateLimits': typeof cardsUpdateLimitsInput;
	'cards.updateOptions': typeof cardsUpdateOptionsInput;
	'cards.updateRestrictions': typeof cardsUpdateRestrictionsInput;
	'paymentLinks.list': typeof paymentLinksListInput;
	'paymentLinks.get': typeof paymentLinksGetInput;
	'paymentLinks.listPayments': typeof paymentLinksListPaymentsInput;
	'paymentLinks.listMethods': typeof paymentLinksListMethodsInput;
	'paymentLinks.getStatus': typeof paymentLinksGetStatusInput;
	'paymentLinks.create': typeof paymentLinksCreateInput;
	'paymentLinks.deactivate': typeof paymentLinksDeactivateInput;
	'terminals.list': typeof terminalsListInput;
	'terminals.getPayment': typeof terminalsGetPaymentInput;
	'terminals.createPayment': typeof terminalsCreatePaymentInput;
	'directDebitMandates.list': typeof directDebitMandatesListInput;
	'directDebitMandates.get': typeof directDebitMandatesGetInput;
	'directDebitMandates.revealSignUrl': typeof directDebitMandatesRevealSignUrlInput;
	'directDebitMandates.create': typeof directDebitMandatesCreateInput;
	'directDebitMandates.cancel': typeof directDebitMandatesCancelInput;
	'directDebitSubscriptions.list': typeof directDebitSubscriptionsListInput;
	'directDebitSubscriptions.get': typeof directDebitSubscriptionsGetInput;
	'directDebitSubscriptions.create': typeof directDebitSubscriptionsCreateInput;
	'directDebitSubscriptions.cancel': typeof directDebitSubscriptionsCancelInput;
	'directDebitCollections.list': typeof directDebitCollectionsListInput;
	'directDebitCollections.get': typeof directDebitCollectionsGetInput;
	'clients.list': typeof clientsListInput;
	'clients.get': typeof clientsGetInput;
	'clients.create': typeof clientsCreateInput;
	'clients.update': typeof clientsUpdateInput;
	'clients.delete': typeof clientsDeleteInput;
	'products.list': typeof productsListInput;
	'products.get': typeof productsGetInput;
	'products.create': typeof productsCreateInput;
	'products.delete': typeof productsDeleteInput;
	'clientInvoices.list': typeof clientInvoicesListInput;
	'clientInvoices.get': typeof clientInvoicesGetInput;
	'clientInvoices.revealUrl': typeof clientInvoicesRevealUrlInput;
	'clientInvoices.createDraft': typeof clientInvoicesCreateDraftInput;
	'clientInvoices.issue': typeof clientInvoicesIssueInput;
	'clientInvoices.updateDraft': typeof clientInvoicesUpdateDraftInput;
	'clientInvoices.finalize': typeof clientInvoicesFinalizeInput;
	'clientInvoices.cancel': typeof clientInvoicesCancelInput;
	'clientInvoices.markAsPaid': typeof clientInvoicesMarkAsPaidInput;
	'clientInvoices.unmarkAsPaid': typeof clientInvoicesUnmarkAsPaidInput;
	'clientInvoices.delete': typeof clientInvoicesDeleteInput;
	'clientInvoices.send': typeof clientInvoicesSendInput;
	'clientInvoices.sendByEinvoice': typeof clientInvoicesSendByEinvoiceInput;
	'clientInvoices.getUpload': typeof clientInvoicesGetUploadInput;
	'eInvoicing.getSettings': typeof eInvoicingGetSettingsInput;
	'invoicingSettings.get': typeof invoicingSettingsGetInput;
	'invoicingSettings.update': typeof invoicingSettingsUpdateInput;
	'creditNotes.list': typeof creditNotesListInput;
	'creditNotes.get': typeof creditNotesGetInput;
	'creditNotes.create': typeof creditNotesCreateInput;
	'creditNotes.send': typeof creditNotesSendInput;
	'quotes.list': typeof quotesListInput;
	'quotes.get': typeof quotesGetInput;
	'quotes.revealUrl': typeof quotesRevealUrlInput;
	'quotes.create': typeof quotesCreateInput;
	'quotes.update': typeof quotesUpdateInput;
	'quotes.delete': typeof quotesDeleteInput;
	'quotes.send': typeof quotesSendInput;
	'recurringInvoices.list': typeof recurringInvoicesListInput;
	'recurringInvoices.get': typeof recurringInvoicesGetInput;
	'recurringInvoices.create': typeof recurringInvoicesCreateInput;
	'recurringInvoices.validate': typeof recurringInvoicesValidateInput;
	'recurringInvoices.replace': typeof recurringInvoicesReplaceInput;
	'recurringInvoices.suspend': typeof recurringInvoicesSuspendInput;
	'recurringInvoices.reactivate': typeof recurringInvoicesReactivateInput;
	'recurringInvoices.cancel': typeof recurringInvoicesCancelInput;
	'reminders.list': typeof remindersListInput;
	'reminders.get': typeof remindersGetInput;
	'reminders.set': typeof remindersSetInput;
	'reminders.replace': typeof remindersReplaceInput;
	'reminders.delete': typeof remindersDeleteInput;
	'supplierInvoices.list': typeof supplierInvoicesListInput;
	'supplierInvoices.get': typeof supplierInvoicesGetInput;
	'supplierInvoices.markAsPaid': typeof supplierInvoicesMarkAsPaidInput;
	'supplierInvoices.unmarkAsPaid': typeof supplierInvoicesUnmarkAsPaidInput;
	'supplierInvoices.reject': typeof supplierInvoicesRejectInput;
	'suppliers.search': typeof suppliersSearchInput;
	'suppliers.get': typeof suppliersGetInput;
	'suppliers.create': typeof suppliersCreateInput;
	'suppliers.replace': typeof suppliersReplaceInput;
	'webhookSubscriptions.list': typeof webhookSubscriptionsListInput;
	'webhookSubscriptions.get': typeof webhookSubscriptionsGetInput;
	'webhookSubscriptions.create': typeof webhookSubscriptionsCreateInput;
	'webhookSubscriptions.replace': typeof webhookSubscriptionsReplaceInput;
	'webhookSubscriptions.delete': typeof webhookSubscriptionsDeleteInput;
} = {
	'organization.get': organizationGetInput,
	'organization.listMine': organizationListMineInput,
	'organization.getSubscription': organizationGetSubscriptionInput,
	'memberships.getMine': membershipsGetMineInput,
	'memberships.list': membershipsListInput,
	'memberships.invite': membershipsInviteInput,
	'teams.list': teamsListInput,
	'teams.create': teamsCreateInput,
	'teams.rename': teamsRenameInput,
	'labels.list': labelsListInput,
	'labels.get': labelsGetInput,
	'bankAccounts.list': bankAccountsListInput,
	'bankAccounts.get': bankAccountsGetInput,
	'bankAccounts.create': bankAccountsCreateInput,
	'bankAccounts.rename': bankAccountsRenameInput,
	'bankAccounts.close': bankAccountsCloseInput,
	'scaSessions.get': scaSessionsGetInput,
	'transactions.list': transactionsListInput,
	'transactions.get': transactionsGetInput,
	'transactions.listChildren': transactionsListChildrenInput,
	'transactions.listAttachments': transactionsListAttachmentsInput,
	'transactions.removeAttachment': transactionsRemoveAttachmentInput,
	'transactions.removeAllAttachments': transactionsRemoveAllAttachmentsInput,
	'attachments.get': attachmentsGetInput,
	'statements.list': statementsListInput,
	'statements.get': statementsGetInput,
	'cashFlowCategories.list': cashFlowCategoriesListInput,
	'cashFlowCategories.create': cashFlowCategoriesCreateInput,
	'cashFlowCategories.createSubcategory':
		cashFlowCategoriesCreateSubcategoryInput,
	'cashFlowCategories.update': cashFlowCategoriesUpdateInput,
	'cashFlowCategories.delete': cashFlowCategoriesDeleteInput,
	'cashFlowCategories.assign': cashFlowCategoriesAssignInput,
	'cashFlowCategories.unassign': cashFlowCategoriesUnassignInput,
	'cashFlowScenarios.list': cashFlowScenariosListInput,
	'cashFlowScenarios.create': cashFlowScenariosCreateInput,
	'cashFlowScenarios.update': cashFlowScenariosUpdateInput,
	'cashFlowScenarios.delete': cashFlowScenariosDeleteInput,
	'cashFlowTargets.list': cashFlowTargetsListInput,
	'cashFlowTargets.set': cashFlowTargetsSetInput,
	'cashFlowTargets.delete': cashFlowTargetsDeleteInput,
	'payees.verify': payeesVerifyInput,
	'payees.verifyMany': payeesVerifyManyInput,
	'sepaTransfers.list': sepaTransfersListInput,
	'sepaTransfers.get': sepaTransfersGetInput,
	'sepaTransfers.create': sepaTransfersCreateInput,
	'sepaTransfers.cancel': sepaTransfersCancelInput,
	'recurringTransfers.list': recurringTransfersListInput,
	'recurringTransfers.get': recurringTransfersGetInput,
	'recurringTransfers.create': recurringTransfersCreateInput,
	'recurringTransfers.cancel': recurringTransfersCancelInput,
	'bulkTransfers.list': bulkTransfersListInput,
	'bulkTransfers.get': bulkTransfersGetInput,
	'bulkTransfers.create': bulkTransfersCreateInput,
	'internalTransfers.create': internalTransfersCreateInput,
	'beneficiaries.list': beneficiariesListInput,
	'beneficiaries.get': beneficiariesGetInput,
	'beneficiaries.create': beneficiariesCreateInput,
	'beneficiaries.update': beneficiariesUpdateInput,
	'beneficiaries.untrust': beneficiariesUntrustInput,
	'beneficiaries.delete': beneficiariesDeleteInput,
	'international.getEligibility': internationalGetEligibilityInput,
	'international.listCurrencies': internationalListCurrenciesInput,
	'international.listBeneficiaries': internationalListBeneficiariesInput,
	'international.listTransfers': internationalListTransfersInput,
	'international.getTransfer': internationalGetTransferInput,
	'international.createQuote': internationalCreateQuoteInput,
	'international.getBeneficiaryRequirements':
		internationalGetBeneficiaryRequirementsInput,
	'international.createBeneficiary': internationalCreateBeneficiaryInput,
	'international.updateBeneficiary': internationalUpdateBeneficiaryInput,
	'international.deleteBeneficiary': internationalDeleteBeneficiaryInput,
	'international.getTransferRequirements':
		internationalGetTransferRequirementsInput,
	'international.createTransfer': internationalCreateTransferInput,
	'requests.list': requestsListInput,
	'requests.decline': requestsDeclineInput,
	'requests.createTransfer': requestsCreateTransferInput,
	'requests.createTransfers': requestsCreateTransfersInput,
	'requests.createFlashCard': requestsCreateFlashCardInput,
	'requests.createVirtualCard': requestsCreateVirtualCardInput,
	'cards.list': cardsListInput,
	'cards.listAppearances': cardsListAppearancesInput,
	'cards.create': cardsCreateInput,
	'cards.createMany': cardsCreateManyInput,
	'cards.lock': cardsLockInput,
	'cards.unlock': cardsUnlockInput,
	'cards.discard': cardsDiscardInput,
	'cards.reportLost': cardsReportLostInput,
	'cards.reportStolen': cardsReportStolenInput,
	'cards.rename': cardsRenameInput,
	'cards.updateLimits': cardsUpdateLimitsInput,
	'cards.updateOptions': cardsUpdateOptionsInput,
	'cards.updateRestrictions': cardsUpdateRestrictionsInput,
	'paymentLinks.list': paymentLinksListInput,
	'paymentLinks.get': paymentLinksGetInput,
	'paymentLinks.listPayments': paymentLinksListPaymentsInput,
	'paymentLinks.listMethods': paymentLinksListMethodsInput,
	'paymentLinks.getStatus': paymentLinksGetStatusInput,
	'paymentLinks.create': paymentLinksCreateInput,
	'paymentLinks.deactivate': paymentLinksDeactivateInput,
	'terminals.list': terminalsListInput,
	'terminals.getPayment': terminalsGetPaymentInput,
	'terminals.createPayment': terminalsCreatePaymentInput,
	'directDebitMandates.list': directDebitMandatesListInput,
	'directDebitMandates.get': directDebitMandatesGetInput,
	'directDebitMandates.revealSignUrl': directDebitMandatesRevealSignUrlInput,
	'directDebitMandates.create': directDebitMandatesCreateInput,
	'directDebitMandates.cancel': directDebitMandatesCancelInput,
	'directDebitSubscriptions.list': directDebitSubscriptionsListInput,
	'directDebitSubscriptions.get': directDebitSubscriptionsGetInput,
	'directDebitSubscriptions.create': directDebitSubscriptionsCreateInput,
	'directDebitSubscriptions.cancel': directDebitSubscriptionsCancelInput,
	'directDebitCollections.list': directDebitCollectionsListInput,
	'directDebitCollections.get': directDebitCollectionsGetInput,
	'clients.list': clientsListInput,
	'clients.get': clientsGetInput,
	'clients.create': clientsCreateInput,
	'clients.update': clientsUpdateInput,
	'clients.delete': clientsDeleteInput,
	'products.list': productsListInput,
	'products.get': productsGetInput,
	'products.create': productsCreateInput,
	'products.delete': productsDeleteInput,
	'clientInvoices.list': clientInvoicesListInput,
	'clientInvoices.get': clientInvoicesGetInput,
	'clientInvoices.revealUrl': clientInvoicesRevealUrlInput,
	'clientInvoices.createDraft': clientInvoicesCreateDraftInput,
	'clientInvoices.issue': clientInvoicesIssueInput,
	'clientInvoices.updateDraft': clientInvoicesUpdateDraftInput,
	'clientInvoices.finalize': clientInvoicesFinalizeInput,
	'clientInvoices.cancel': clientInvoicesCancelInput,
	'clientInvoices.markAsPaid': clientInvoicesMarkAsPaidInput,
	'clientInvoices.unmarkAsPaid': clientInvoicesUnmarkAsPaidInput,
	'clientInvoices.delete': clientInvoicesDeleteInput,
	'clientInvoices.send': clientInvoicesSendInput,
	'clientInvoices.sendByEinvoice': clientInvoicesSendByEinvoiceInput,
	'clientInvoices.getUpload': clientInvoicesGetUploadInput,
	'eInvoicing.getSettings': eInvoicingGetSettingsInput,
	'invoicingSettings.get': invoicingSettingsGetInput,
	'invoicingSettings.update': invoicingSettingsUpdateInput,
	'creditNotes.list': creditNotesListInput,
	'creditNotes.get': creditNotesGetInput,
	'creditNotes.create': creditNotesCreateInput,
	'creditNotes.send': creditNotesSendInput,
	'quotes.list': quotesListInput,
	'quotes.get': quotesGetInput,
	'quotes.revealUrl': quotesRevealUrlInput,
	'quotes.create': quotesCreateInput,
	'quotes.update': quotesUpdateInput,
	'quotes.delete': quotesDeleteInput,
	'quotes.send': quotesSendInput,
	'recurringInvoices.list': recurringInvoicesListInput,
	'recurringInvoices.get': recurringInvoicesGetInput,
	'recurringInvoices.create': recurringInvoicesCreateInput,
	'recurringInvoices.validate': recurringInvoicesValidateInput,
	'recurringInvoices.replace': recurringInvoicesReplaceInput,
	'recurringInvoices.suspend': recurringInvoicesSuspendInput,
	'recurringInvoices.reactivate': recurringInvoicesReactivateInput,
	'recurringInvoices.cancel': recurringInvoicesCancelInput,
	'reminders.list': remindersListInput,
	'reminders.get': remindersGetInput,
	'reminders.set': remindersSetInput,
	'reminders.replace': remindersReplaceInput,
	'reminders.delete': remindersDeleteInput,
	'supplierInvoices.list': supplierInvoicesListInput,
	'supplierInvoices.get': supplierInvoicesGetInput,
	'supplierInvoices.markAsPaid': supplierInvoicesMarkAsPaidInput,
	'supplierInvoices.unmarkAsPaid': supplierInvoicesUnmarkAsPaidInput,
	'supplierInvoices.reject': supplierInvoicesRejectInput,
	'suppliers.search': suppliersSearchInput,
	'suppliers.get': suppliersGetInput,
	'suppliers.create': suppliersCreateInput,
	'suppliers.replace': suppliersReplaceInput,
	'webhookSubscriptions.list': webhookSubscriptionsListInput,
	'webhookSubscriptions.get': webhookSubscriptionsGetInput,
	'webhookSubscriptions.create': webhookSubscriptionsCreateInput,
	'webhookSubscriptions.replace': webhookSubscriptionsReplaceInput,
	'webhookSubscriptions.delete': webhookSubscriptionsDeleteInput,
};
const organizationGetOutput = z.looseObject({
	organization: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			slug: z.string().nullish(),
			legal_name: z.string().nullish(),
			locale: z.string().nullish(),
			legal_share_capital: numeric.nullish(),
			legal_country: z.string().nullish(),
			legal_registration_date: z.string().nullish(),
			legal_form: z.string().nullish(),
			legal_address: z.string().nullish(),
			legal_sector: z.string().nullish(),
			contract_signed_at: z.string().nullish(),
			legal_number: z.string().nullish(),
			bank_accounts: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						slug: z.string().nullish(),
						iban: z.string().nullish(),
						bic: z.string().nullish(),
						currency: z.string().nullish(),
						balance: numeric.nullish(),
						balance_cents: numeric.nullish(),
						authorized_balance: numeric.nullish(),
						authorized_balance_cents: numeric.nullish(),
						name: z.string().nullish(),
						updated_at: z.string().nullish(),
						status: z.string().nullish(),
						main: z.boolean().nullish(),
						is_external_account: z.boolean().nullish(),
						account_number: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const organizationListMineOutput = z.looseObject({
	organizations: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			legal_name: z.string().nullish(),
			legal_number: z.string().nullish(),
			legal_country: z.string().nullish(),
			membership_role: z.string().nullish(),
		}),
	),
});
const organizationGetSubscriptionOutput = z.looseObject({
	plan: z
		.looseObject({
			code: z.string().nullish(),
			name: z.string().nullish(),
			lineup: z.string().nullish(),
			status: z.string().nullish(),
			recurrence: z.string().nullish(),
			monthly_price: z
				.looseObject({
					amount: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			trial_ends_at: z.string().nullish(),
		})
		.nullish(),
});
const membershipsGetMineOutput = z.looseObject({
	membership: z
		.looseObject({
			id: reference.nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			email: z.string().nullish(),
			phone_number: z.string().nullish(),
			position: z.string().nullish(),
			status: z.string().nullish(),
			role: z.string().nullish(),
			locale: z.string().nullish(),
			team_id: reference.nullish(),
			kyc_status: z.string().nullish(),
		})
		.nullish(),
});
const membershipsListOutput = z.looseObject({
	memberships: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				email: z.string().nullish(),
				role: z.string().nullish(),
				residence_country: z.string().nullish(),
				birthdate: z.string().nullish(),
				nationality: z.string().nullish(),
				ubo: z.boolean().nullish(),
				birth_country: z.string().nullish(),
				status: z.string().nullish(),
				team_id: reference.nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const membershipsInviteOutput = z.looseObject({
	membership: z
		.looseObject({
			id: reference.nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			email: z.string().nullish(),
			role: z.string().nullish(),
			locale: z.string().nullish(),
			team_id: reference.nullish(),
		})
		.nullish(),
});
const teamsListOutput = z.looseObject({
	teams: z
		.array(
			z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
		)
		.nullish(),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const teamsCreateOutput = z.looseObject({
	team: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
});
const teamsRenameOutput = z.looseObject({
	team: z
		.looseObject({ id: reference.nullish(), name: z.string().nullish() })
		.nullish(),
});
const labelsListOutput = z.looseObject({
	labels: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				parent_id: reference.nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const labelsGetOutput = z.looseObject({
	label: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			parent_id: reference.nullish(),
		})
		.nullish(),
});
const bankAccountsListOutput = z.looseObject({
	bank_accounts: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			organization_id: reference.nullish(),
			status: z.string().nullish(),
			main: z.boolean().nullish(),
			iban: z.string().nullish(),
			bic: z.string().nullish(),
			currency: z.string().nullish(),
			balance: z.string().nullish(),
			balance_cents: numeric.nullish(),
			authorized_balance: z.string().nullish(),
			authorized_balance_cents: numeric.nullish(),
			updated_at: z.string().nullish(),
			is_external_account: z.boolean().nullish(),
			account_number: z.union([z.string(), z.number()]).nullish(),
		}),
	),
});
const bankAccountsGetOutput = z.looseObject({
	bank_account: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			organization_id: reference.nullish(),
			status: z.string().nullish(),
			main: z.boolean().nullish(),
			iban: z.string().nullish(),
			bic: z.string().nullish(),
			currency: z.string().nullish(),
			balance: z.string().nullish(),
			balance_cents: numeric.nullish(),
			authorized_balance: z.string().nullish(),
			authorized_balance_cents: numeric.nullish(),
			updated_at: z.string().nullish(),
			is_external_account: z.boolean().nullish(),
			account_number: z.union([z.string(), z.number()]).nullish(),
		})
		.nullish(),
});
const bankAccountsCreateOutput = z.looseObject({
	bank_account: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			organization_id: reference.nullish(),
			status: z.string().nullish(),
			main: z.boolean().nullish(),
			iban: z.string().nullish(),
			bic: z.string().nullish(),
			currency: z.string().nullish(),
			balance: z.string().nullish(),
			balance_cents: numeric.nullish(),
			authorized_balance: z.string().nullish(),
			authorized_balance_cents: numeric.nullish(),
			updated_at: z.string().nullish(),
			is_external_account: z.boolean().nullish(),
			account_number: z.union([z.string(), z.number()]).nullish(),
		})
		.nullish(),
});
const bankAccountsRenameOutput = z.looseObject({
	bank_account: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			organization_id: reference.nullish(),
			status: z.string().nullish(),
			main: z.boolean().nullish(),
			iban: z.string().nullish(),
			bic: z.string().nullish(),
			currency: z.string().nullish(),
			balance: z.string().nullish(),
			balance_cents: numeric.nullish(),
			authorized_balance: z.string().nullish(),
			authorized_balance_cents: numeric.nullish(),
			updated_at: z.string().nullish(),
			is_external_account: z.boolean().nullish(),
			account_number: z.union([z.string(), z.number()]).nullish(),
		})
		.nullish(),
});
const bankAccountsCloseOutput = z.union([
	approvalNeeded,
	z.looseObject({
		bank_account: z
			.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				organization_id: reference.nullish(),
				status: z.string().nullish(),
				main: z.boolean().nullish(),
				iban: z.string().nullish(),
				bic: z.string().nullish(),
				currency: z.string().nullish(),
				balance: z.string().nullish(),
				balance_cents: numeric.nullish(),
				authorized_balance: z.string().nullish(),
				authorized_balance_cents: numeric.nullish(),
				updated_at: z.string().nullish(),
				is_external_account: z.boolean().nullish(),
				account_number: z.union([z.string(), z.number()]).nullish(),
			})
			.nullish(),
	}),
]);
const scaSessionsGetOutput = z.looseObject({
	result: z.string().nullish(),
	canceled_at: z.string().nullish(),
});
const transactionsListOutput = z.looseObject({
	transactions: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				transaction_id: reference.nullish(),
				amount: numeric.nullish(),
				amount_cents: numeric.nullish(),
				settled_balance: numeric.nullish(),
				settled_balance_cents: numeric.nullish(),
				attachment_ids: z.array(reference.nullable()).nullish(),
				logo: z
					.looseObject({
						small: z.string().nullish(),
						medium: z.string().nullish(),
					})
					.nullish(),
				local_amount: numeric.nullish(),
				local_amount_cents: numeric.nullish(),
				side: z.string().nullish(),
				operation_type: z.string().nullish(),
				currency: z.string().nullish(),
				local_currency: z.string().nullish(),
				label: z.string().nullish(),
				clean_counterparty_name: z.string().nullish(),
				settled_at: z.string().nullish(),
				emitted_at: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				status: z.string().nullish(),
				note: z.string().nullish(),
				reference: z.string().nullish(),
				vat_amount: numeric.nullish(),
				vat_amount_cents: numeric.nullish(),
				vat_rate: numeric.nullish(),
				initiator_id: reference.nullish(),
				label_ids: z.array(reference.nullable()).nullish(),
				attachment_lost: z.boolean().nullish(),
				attachment_required: z.boolean().nullish(),
				card_last_digits: z.string().nullish(),
				card_id: reference.nullish(),
				transfer_id: reference.nullish(),
				category: z.string().nullish(),
				cashflow_category: z
					.looseObject({ id: reference.nullish(), name: z.string().nullish() })
					.nullish(),
				cashflow_subcategory: z
					.looseObject({ id: reference.nullish(), name: z.string().nullish() })
					.nullish(),
				subject_type: z.string().nullish(),
				bank_account_id: reference.nullish(),
				is_external_transaction: z.boolean().nullish(),
				attachments: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							created_at: z.string().nullish(),
							file_name: z.string().nullish(),
							file_size: z.string().nullish(),
							file_content_type: z.string().nullish(),
							url: z.string().nullish(),
							probative_attachment: z
								.looseObject({
									status: z.string().nullish(),
									file_name: z.string().nullish(),
									file_content_type: z.string().nullish(),
									file_size: z.string().nullish(),
									url: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				labels: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							parent_id: reference.nullish(),
						}),
					)
					.nullish(),
				vat_details: z
					.looseObject({
						items: z
							.array(
								z.looseObject({
									amount: numeric.nullish(),
									amount_cents: numeric.nullish(),
									amount_excluding_vat: numeric.nullish(),
									amount_excluding_vat_cents: numeric.nullish(),
									rate: numeric.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
				transfer: z
					.looseObject({
						counterparty_account_number: z.string().nullish(),
						counterparty_account_number_format: z.string().nullish(),
						counterparty_bank_identifier: z.string().nullish(),
						counterparty_bank_identifier_format: z.string().nullish(),
					})
					.nullish(),
				income: z
					.looseObject({
						counterparty_account_number: z.string().nullish(),
						counterparty_account_number_format: z.string().nullish(),
						counterparty_bank_identifier: z.string().nullish(),
						counterparty_bank_identifier_format: z.string().nullish(),
					})
					.nullish(),
				swift_income: z
					.looseObject({
						counterparty_account_number: z.string().nullish(),
						counterparty_account_number_format: z.string().nullish(),
						counterparty_bank_identifier: z.string().nullish(),
						counterparty_bank_identifier_format: z.string().nullish(),
					})
					.nullish(),
				direct_debit: z
					.looseObject({
						counterparty_account_number: z.string().nullish(),
						counterparty_account_number_format: z.string().nullish(),
						counterparty_bank_identifier: z.string().nullish(),
						counterparty_bank_identifier_format: z.string().nullish(),
						unique_mandate_reference: z.string().nullish(),
					})
					.nullish(),
				check: z
					.looseObject({
						check_number: z.string().nullish(),
						check_key: z.string().nullish(),
					})
					.nullish(),
				financing_installment: z
					.looseObject({
						total_installments_number: numeric.nullish(),
						current_installment_number: numeric.nullish(),
					})
					.nullish(),
				pagopa_payment: z
					.looseObject({
						notice_number: z.string().nullish(),
						creditor_fiscal_code: z.string().nullish(),
						iuv: z.string().nullish(),
					})
					.nullish(),
				direct_debit_collection: z
					.looseObject({
						counterparty_account_number: z.string().nullish(),
						counterparty_account_number_format: z.string().nullish(),
						counterparty_bank_identifier: z.string().nullish(),
						counterparty_bank_identifier_format: z.string().nullish(),
						unique_mandate_reference: z.string().nullish(),
					})
					.nullish(),
				direct_debit_hold: z
					.looseObject({ guarding_rate: z.string().nullish() })
					.nullish(),
				deferred_debit_card_repayment: z
					.looseObject({
						period_start: z.string().nullish(),
						period_end: z.string().nullish(),
						capital_amount: numeric.nullish(),
						accumulated_fees_amount: numeric.nullish(),
						total_transactions_count: numeric.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const transactionsGetOutput = z.looseObject({
	transaction: z
		.looseObject({
			id: reference.nullish(),
			transaction_id: reference.nullish(),
			amount: numeric.nullish(),
			amount_cents: numeric.nullish(),
			settled_balance: numeric.nullish(),
			settled_balance_cents: numeric.nullish(),
			attachment_ids: z.array(reference.nullable()).nullish(),
			logo: z
				.looseObject({
					small: z.string().nullish(),
					medium: z.string().nullish(),
				})
				.nullish(),
			local_amount: numeric.nullish(),
			local_amount_cents: numeric.nullish(),
			side: z.string().nullish(),
			operation_type: z.string().nullish(),
			currency: z.string().nullish(),
			local_currency: z.string().nullish(),
			label: z.string().nullish(),
			clean_counterparty_name: z.string().nullish(),
			settled_at: z.string().nullish(),
			emitted_at: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			status: z.string().nullish(),
			note: z.string().nullish(),
			reference: z.string().nullish(),
			vat_amount: numeric.nullish(),
			vat_amount_cents: numeric.nullish(),
			vat_rate: numeric.nullish(),
			initiator_id: reference.nullish(),
			label_ids: z.array(reference.nullable()).nullish(),
			attachment_lost: z.boolean().nullish(),
			attachment_required: z.boolean().nullish(),
			card_last_digits: z.string().nullish(),
			card_id: reference.nullish(),
			transfer_id: reference.nullish(),
			category: z.string().nullish(),
			cashflow_category: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			cashflow_subcategory: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			subject_type: z.string().nullish(),
			bank_account_id: reference.nullish(),
			is_external_transaction: z.boolean().nullish(),
			attachments: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						created_at: z.string().nullish(),
						file_name: z.string().nullish(),
						file_size: z.string().nullish(),
						file_content_type: z.string().nullish(),
						url: z.string().nullish(),
						probative_attachment: z
							.looseObject({
								status: z.string().nullish(),
								file_name: z.string().nullish(),
								file_content_type: z.string().nullish(),
								file_size: z.string().nullish(),
								url: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			labels: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						parent_id: reference.nullish(),
					}),
				)
				.nullish(),
			vat_details: z
				.looseObject({
					items: z
						.array(
							z.looseObject({
								amount: numeric.nullish(),
								amount_cents: numeric.nullish(),
								amount_excluding_vat: numeric.nullish(),
								amount_excluding_vat_cents: numeric.nullish(),
								rate: numeric.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			transfer: z
				.looseObject({
					counterparty_account_number: z.string().nullish(),
					counterparty_account_number_format: z.string().nullish(),
					counterparty_bank_identifier: z.string().nullish(),
					counterparty_bank_identifier_format: z.string().nullish(),
				})
				.nullish(),
			income: z
				.looseObject({
					counterparty_account_number: z.string().nullish(),
					counterparty_account_number_format: z.string().nullish(),
					counterparty_bank_identifier: z.string().nullish(),
					counterparty_bank_identifier_format: z.string().nullish(),
				})
				.nullish(),
			swift_income: z
				.looseObject({
					counterparty_account_number: z.string().nullish(),
					counterparty_account_number_format: z.string().nullish(),
					counterparty_bank_identifier: z.string().nullish(),
					counterparty_bank_identifier_format: z.string().nullish(),
				})
				.nullish(),
			direct_debit: z
				.looseObject({
					counterparty_account_number: z.string().nullish(),
					counterparty_account_number_format: z.string().nullish(),
					counterparty_bank_identifier: z.string().nullish(),
					counterparty_bank_identifier_format: z.string().nullish(),
					unique_mandate_reference: z.string().nullish(),
				})
				.nullish(),
			check: z
				.looseObject({
					check_number: z.string().nullish(),
					check_key: z.string().nullish(),
				})
				.nullish(),
			financing_installment: z
				.looseObject({
					total_installments_number: numeric.nullish(),
					current_installment_number: numeric.nullish(),
				})
				.nullish(),
			pagopa_payment: z
				.looseObject({
					notice_number: z.string().nullish(),
					creditor_fiscal_code: z.string().nullish(),
					iuv: z.string().nullish(),
				})
				.nullish(),
			direct_debit_collection: z
				.looseObject({
					counterparty_account_number: z.string().nullish(),
					counterparty_account_number_format: z.string().nullish(),
					counterparty_bank_identifier: z.string().nullish(),
					counterparty_bank_identifier_format: z.string().nullish(),
					unique_mandate_reference: z.string().nullish(),
				})
				.nullish(),
			direct_debit_hold: z
				.looseObject({ guarding_rate: z.string().nullish() })
				.nullish(),
			deferred_debit_card_repayment: z
				.looseObject({
					period_start: z.string().nullish(),
					period_end: z.string().nullish(),
					capital_amount: numeric.nullish(),
					accumulated_fees_amount: numeric.nullish(),
					total_transactions_count: numeric.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const transactionsListChildrenOutput = z.looseObject({
	links: z
		.array(
			z.looseObject({
				link_type: z.string().nullish(),
				related_transaction_id: reference.nullish(),
				transaction: z
					.looseObject({
						id: reference.nullish(),
						transaction_id: reference.nullish(),
						amount: numeric.nullish(),
						amount_cents: numeric.nullish(),
						settled_balance: numeric.nullish(),
						settled_balance_cents: numeric.nullish(),
						attachment_ids: z.array(reference.nullable()).nullish(),
						logo: z
							.looseObject({
								small: z.string().nullish(),
								medium: z.string().nullish(),
							})
							.nullish(),
						local_amount: numeric.nullish(),
						local_amount_cents: numeric.nullish(),
						side: z.string().nullish(),
						operation_type: z.string().nullish(),
						currency: z.string().nullish(),
						local_currency: z.string().nullish(),
						label: z.string().nullish(),
						clean_counterparty_name: z.string().nullish(),
						settled_at: z.string().nullish(),
						emitted_at: z.string().nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						status: z.string().nullish(),
						note: z.string().nullish(),
						reference: z.string().nullish(),
						vat_amount: numeric.nullish(),
						vat_amount_cents: numeric.nullish(),
						vat_rate: numeric.nullish(),
						initiator_id: reference.nullish(),
						label_ids: z.array(reference.nullable()).nullish(),
						attachment_lost: z.boolean().nullish(),
						attachment_required: z.boolean().nullish(),
						card_last_digits: z.string().nullish(),
						card_id: reference.nullish(),
						transfer_id: reference.nullish(),
						category: z.string().nullish(),
						cashflow_category: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						cashflow_subcategory: z
							.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						subject_type: z.string().nullish(),
						bank_account_id: reference.nullish(),
						is_external_transaction: z.boolean().nullish(),
						attachments: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									created_at: z.string().nullish(),
									file_name: z.string().nullish(),
									file_size: z.string().nullish(),
									file_content_type: z.string().nullish(),
									url: z.string().nullish(),
									probative_attachment: z
										.looseObject({
											status: z.string().nullish(),
											file_name: z.string().nullish(),
											file_content_type: z.string().nullish(),
											file_size: z.string().nullish(),
											url: z.string().nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
						labels: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									name: z.string().nullish(),
									parent_id: reference.nullish(),
								}),
							)
							.nullish(),
						vat_details: z
							.looseObject({
								items: z
									.array(
										z.looseObject({
											amount: numeric.nullish(),
											amount_cents: numeric.nullish(),
											amount_excluding_vat: numeric.nullish(),
											amount_excluding_vat_cents: numeric.nullish(),
											rate: numeric.nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						transfer: z
							.looseObject({
								counterparty_account_number: z.string().nullish(),
								counterparty_account_number_format: z.string().nullish(),
								counterparty_bank_identifier: z.string().nullish(),
								counterparty_bank_identifier_format: z.string().nullish(),
							})
							.nullish(),
						income: z
							.looseObject({
								counterparty_account_number: z.string().nullish(),
								counterparty_account_number_format: z.string().nullish(),
								counterparty_bank_identifier: z.string().nullish(),
								counterparty_bank_identifier_format: z.string().nullish(),
							})
							.nullish(),
						swift_income: z
							.looseObject({
								counterparty_account_number: z.string().nullish(),
								counterparty_account_number_format: z.string().nullish(),
								counterparty_bank_identifier: z.string().nullish(),
								counterparty_bank_identifier_format: z.string().nullish(),
							})
							.nullish(),
						direct_debit: z
							.looseObject({
								counterparty_account_number: z.string().nullish(),
								counterparty_account_number_format: z.string().nullish(),
								counterparty_bank_identifier: z.string().nullish(),
								counterparty_bank_identifier_format: z.string().nullish(),
								unique_mandate_reference: z.string().nullish(),
							})
							.nullish(),
						check: z
							.looseObject({
								check_number: z.string().nullish(),
								check_key: z.string().nullish(),
							})
							.nullish(),
						financing_installment: z
							.looseObject({
								total_installments_number: numeric.nullish(),
								current_installment_number: numeric.nullish(),
							})
							.nullish(),
						pagopa_payment: z
							.looseObject({
								notice_number: z.string().nullish(),
								creditor_fiscal_code: z.string().nullish(),
								iuv: z.string().nullish(),
							})
							.nullish(),
						direct_debit_collection: z
							.looseObject({
								counterparty_account_number: z.string().nullish(),
								counterparty_account_number_format: z.string().nullish(),
								counterparty_bank_identifier: z.string().nullish(),
								counterparty_bank_identifier_format: z.string().nullish(),
								unique_mandate_reference: z.string().nullish(),
							})
							.nullish(),
						direct_debit_hold: z
							.looseObject({ guarding_rate: z.string().nullish() })
							.nullish(),
						deferred_debit_card_repayment: z
							.looseObject({
								period_start: z.string().nullish(),
								period_end: z.string().nullish(),
								capital_amount: numeric.nullish(),
								accumulated_fees_amount: numeric.nullish(),
								total_transactions_count: numeric.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const transactionsListAttachmentsOutput = z.looseObject({
	attachments: z
		.array(
			z
				.looseObject({
					id: reference.nullish(),
					created_at: z.string().nullish(),
					file_name: z.string().nullish(),
					file_size: z.string().nullish(),
					file_content_type: z.string().nullish(),
					url: z.string().nullish(),
					probative_attachment: z
						.looseObject({
							status: z.string().nullish(),
							file_name: z.string().nullish(),
							file_content_type: z.string().nullish(),
							file_size: z.string().nullish(),
							url: z.string().nullish(),
						})
						.nullish(),
				})
				.nullable(),
		)
		.nullish(),
});
const transactionsRemoveAttachmentOutput = z.null();
const transactionsRemoveAllAttachmentsOutput = z.null();
const attachmentsGetOutput = z.looseObject({
	attachment: z
		.looseObject({
			id: reference.nullish(),
			created_at: z.string().nullish(),
			file_name: z.string().nullish(),
			file_size: z.string().nullish(),
			file_content_type: z.string().nullish(),
			url: z.string().nullish(),
			probative_attachment: z
				.looseObject({
					status: z.string().nullish(),
					file_name: z.string().nullish(),
					file_content_type: z.string().nullish(),
					file_size: z.string().nullish(),
					url: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const statementsListOutput = z.looseObject({
	statements: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				bank_account_id: reference.nullish(),
				period: z.string().nullish(),
				file: z
					.looseObject({
						file_name: z.string().nullish(),
						file_content_type: z.string().nullish(),
						file_size: numeric.nullish(),
						file_url: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const statementsGetOutput = z.looseObject({
	statement: z
		.looseObject({
			id: reference.nullish(),
			bank_account_id: reference.nullish(),
			period: z.string().nullish(),
			file: z
				.looseObject({
					file_name: z.string().nullish(),
					file_content_type: z.string().nullish(),
					file_size: numeric.nullish(),
					file_url: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const cashFlowCategoriesListOutput = z.looseObject({
	cash_flow_categories: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			vat_rate: z.string().nullish(),
			subcategories: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						vat_rate: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
});
const cashFlowCategoriesCreateOutput = z.looseObject({
	cash_flow_category: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			type: z.string().nullish(),
			vat_rate: z.string().nullish(),
			subcategories: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						vat_rate: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const cashFlowCategoriesCreateSubcategoryOutput = z.looseObject({
	cash_flow_subcategory: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			vat_rate: z.string().nullish(),
		})
		.nullish(),
});
const cashFlowCategoriesUpdateOutput = z.union([
	z.looseObject({
		cash_flow_category: z
			.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				subcategories: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
	z.looseObject({
		cash_flow_subcategory: z
			.looseObject({ id: reference.nullish(), name: z.string().nullish() })
			.nullish(),
	}),
]);
const cashFlowCategoriesDeleteOutput = z.null();
const cashFlowCategoriesAssignOutput = z.looseObject({
	transaction_ids: z.array(reference),
	category_id: reference.nullish(),
});
const cashFlowCategoriesUnassignOutput = z.looseObject({
	transaction_ids: z.array(reference),
});
const cashFlowScenariosListOutput = z.looseObject({
	cash_flow_scenarios: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
			parent_id: reference.nullish(),
			is_main: z.boolean().nullish(),
		}),
	),
});
const cashFlowScenariosCreateOutput = z.looseObject({
	cash_flow_scenario: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
			parent_id: reference.nullish(),
			is_main: z.boolean().nullish(),
		})
		.nullish(),
});
const cashFlowScenariosUpdateOutput = z.looseObject({
	cash_flow_scenario: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
			parent_id: reference.nullish(),
			is_main: z.boolean().nullish(),
		})
		.nullish(),
});
const cashFlowScenariosDeleteOutput = z.null();
const cashFlowTargetsListOutput = z.looseObject({
	cash_flow_targets: z.array(
		z.looseObject({
			scenario_id: reference.nullish(),
			category_id: reference.nullish(),
			year: numeric.nullish(),
			month: numeric.nullish(),
			amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const cashFlowTargetsSetOutput = z.looseObject({
	cash_flow_targets: z.array(
		z.looseObject({
			scenario_id: reference.nullish(),
			category_id: reference.nullish(),
			year: numeric.nullish(),
			month: numeric.nullish(),
			amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
		}),
	),
});
const cashFlowTargetsDeleteOutput = z.null();
const payeesVerifyOutput = z.looseObject({
	match_result: z.string().nullish(),
	matched_name: z.string().nullish(),
	proof_token: z.looseObject({ token: z.string().nullish() }).nullish(),
});
const payeesVerifyManyOutput = z.looseObject({
	proof_token: z.looseObject({ token: z.string().nullish() }).nullish(),
	requests: z.array(
		z.looseObject({
			id: reference.nullish(),
			beneficiary_name: z.string().nullish(),
			iban: z.string().nullish(),
			response: z
				.looseObject({
					match_result: z.string().nullish(),
					matched_name: z.string().nullish(),
				})
				.nullish(),
			error: z.looseObject({ code: z.json().nullish() }).nullish(),
		}),
	),
});
const sepaTransfersListOutput = z.looseObject({
	transfers: z.array(
		z.looseObject({
			id: reference.nullish(),
			initiator_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			amount: numeric.nullish(),
			amount_cents: numeric.nullish(),
			amount_currency: z.string().nullish(),
			status: z.string().nullish(),
			beneficiary_id: reference.nullish(),
			reference: z.string().nullish(),
			note: z.string().nullish(),
			declined_reason: z.string().nullish(),
			scheduled_date: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			processed_at: z.string().nullish(),
			completed_at: z.string().nullish(),
			transaction_id: reference.nullish(),
			recurring_transfer_id: reference.nullish(),
		}),
	),
	multi_transfers: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				status: z.string().nullish(),
				amount: numeric.nullish(),
				amount_cents: numeric.nullish(),
				amount_currency: z.string().nullish(),
				reference: z.string().nullish(),
				is_aggregated: z.boolean().nullish(),
				bank_account_id: reference.nullish(),
				transfers_count: numeric.nullish(),
				failed_transfers_count: numeric.nullish(),
				transaction_id: reference.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				transfers: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							initiator_id: reference.nullish(),
							bank_account_id: reference.nullish(),
							amount: numeric.nullish(),
							amount_cents: numeric.nullish(),
							amount_currency: z.string().nullish(),
							status: z.string().nullish(),
							beneficiary_id: reference.nullish(),
							reference: z.string().nullish(),
							note: z.string().nullish(),
							declined_reason: z.string().nullish(),
							scheduled_date: z.string().nullish(),
							created_at: z.string().nullish(),
							updated_at: z.string().nullish(),
							processed_at: z.string().nullish(),
							completed_at: z.string().nullish(),
							transaction_id: reference.nullish(),
							recurring_transfer_id: reference.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const sepaTransfersGetOutput = z.looseObject({
	transfer: z
		.looseObject({
			id: reference.nullish(),
			initiator_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			amount: numeric.nullish(),
			amount_cents: numeric.nullish(),
			amount_currency: z.string().nullish(),
			status: z.string().nullish(),
			beneficiary_id: reference.nullish(),
			reference: z.string().nullish(),
			note: z.string().nullish(),
			declined_reason: z.string().nullish(),
			scheduled_date: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			processed_at: z.string().nullish(),
			completed_at: z.string().nullish(),
			transaction_id: reference.nullish(),
			recurring_transfer_id: reference.nullish(),
		})
		.nullish(),
});
const sepaTransfersCreateOutput = z.union([
	approvalNeeded,
	z.looseObject({
		transfer: z
			.looseObject({
				id: reference.nullish(),
				initiator_id: reference.nullish(),
				bank_account_id: reference.nullish(),
				amount: numeric.nullish(),
				amount_cents: numeric.nullish(),
				amount_currency: z.string().nullish(),
				status: z.string().nullish(),
				beneficiary_id: reference.nullish(),
				reference: z.string().nullish(),
				note: z.string().nullish(),
				declined_reason: z.string().nullish(),
				scheduled_date: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				processed_at: z.string().nullish(),
				completed_at: z.string().nullish(),
				transaction_id: reference.nullish(),
				recurring_transfer_id: reference.nullish(),
			})
			.nullish(),
	}),
]);
const sepaTransfersCancelOutput = z.null();
const recurringTransfersListOutput = z.looseObject({
	recurring_transfers: z.array(
		z.looseObject({
			id: reference.nullish(),
			initiator_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			status: z.string().nullish(),
			amount: numeric.nullish(),
			amount_cents: numeric.nullish(),
			amount_currency: z.string().nullish(),
			beneficiary_id: reference.nullish(),
			reference: z.string().nullish(),
			note: z.string().nullish(),
			first_execution_date: z.string().nullish(),
			last_execution_date: z.string().nullish(),
			next_execution_date: z.string().nullish(),
			frequency: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const recurringTransfersGetOutput = z.looseObject({
	recurring_transfer: z
		.looseObject({
			id: reference.nullish(),
			initiator_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			status: z.string().nullish(),
			amount: numeric.nullish(),
			amount_cents: numeric.nullish(),
			amount_currency: z.string().nullish(),
			beneficiary_id: reference.nullish(),
			reference: z.string().nullish(),
			note: z.string().nullish(),
			first_execution_date: z.string().nullish(),
			last_execution_date: z.string().nullish(),
			next_execution_date: z.string().nullish(),
			frequency: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const recurringTransfersCreateOutput = z.union([
	approvalNeeded,
	z.looseObject({
		recurring_transfer: z
			.looseObject({
				id: reference.nullish(),
				initiator_id: reference.nullish(),
				bank_account_id: reference.nullish(),
				status: z.string().nullish(),
				amount: numeric.nullish(),
				amount_cents: numeric.nullish(),
				amount_currency: z.string().nullish(),
				beneficiary_id: reference.nullish(),
				reference: z.string().nullish(),
				note: z.string().nullish(),
				first_execution_date: z.string().nullish(),
				last_execution_date: z.string().nullish(),
				next_execution_date: z.string().nullish(),
				frequency: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			})
			.nullish(),
	}),
]);
const recurringTransfersCancelOutput = z.null();
const bulkTransfersListOutput = z.looseObject({
	bulk_transfers: z.array(
		z.looseObject({
			id: reference.nullish(),
			initiator_id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			total_count: numeric.nullish(),
			completed_count: numeric.nullish(),
			failed_count: numeric.nullish(),
			pending_count: numeric.nullish(),
			results: z
				.array(
					z.looseObject({
						client_transfer_id: reference.nullish(),
						transfer_id: reference.nullish(),
						errors: z
							.array(
								z.looseObject({
									errors: z
										.array(
											z.union([
												z.looseObject({
													code: z.string().nullish(),
													detail: z.string().nullish(),
												}),
												z.looseObject({
													code: z.string().nullish(),
													detail: z.string().nullish(),
													source: z
														.looseObject({
															pointer: z.string().nullish(),
															parameter: z.string().nullish(),
														})
														.nullish(),
												}),
												z.looseObject({
													code: z.string().nullish(),
													detail: z.string().nullish(),
													source: z
														.looseObject({ parameter: z.string().nullish() })
														.nullish(),
												}),
												z.looseObject({
													status: z.string().nullish(),
													code: z.string().nullish(),
													detail: z.string().nullish(),
													message: z.string().nullish(),
													source: z
														.looseObject({
															pointer: z.string().nullish(),
															parameter: z.string().nullish(),
														})
														.nullish(),
												}),
											]),
										)
										.nullish(),
								}),
							)
							.nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const bulkTransfersGetOutput = z.looseObject({
	bulk_transfer: z
		.looseObject({
			id: reference.nullish(),
			initiator_id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			total_count: numeric.nullish(),
			completed_count: numeric.nullish(),
			failed_count: numeric.nullish(),
			pending_count: numeric.nullish(),
			results: z
				.array(
					z.looseObject({
						client_transfer_id: reference.nullish(),
						transfer_id: reference.nullish(),
						errors: z
							.array(
								z.looseObject({
									errors: z
										.array(
											z.union([
												z.looseObject({
													code: z.string().nullish(),
													detail: z.string().nullish(),
												}),
												z.looseObject({
													code: z.string().nullish(),
													detail: z.string().nullish(),
													source: z
														.looseObject({
															pointer: z.string().nullish(),
															parameter: z.string().nullish(),
														})
														.nullish(),
												}),
												z.looseObject({
													code: z.string().nullish(),
													detail: z.string().nullish(),
													source: z
														.looseObject({ parameter: z.string().nullish() })
														.nullish(),
												}),
												z.looseObject({
													status: z.string().nullish(),
													code: z.string().nullish(),
													detail: z.string().nullish(),
													message: z.string().nullish(),
													source: z
														.looseObject({
															pointer: z.string().nullish(),
															parameter: z.string().nullish(),
														})
														.nullish(),
												}),
											]),
										)
										.nullish(),
								}),
							)
							.nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const bulkTransfersCreateOutput = z.union([
	approvalNeeded,
	z.looseObject({
		bulk_transfer: z
			.looseObject({
				id: reference.nullish(),
				initiator_id: reference.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				total_count: numeric.nullish(),
				completed_count: numeric.nullish(),
				failed_count: numeric.nullish(),
				pending_count: numeric.nullish(),
				results: z
					.array(
						z.looseObject({
							client_transfer_id: reference.nullish(),
							transfer_id: reference.nullish(),
							errors: z
								.array(
									z.looseObject({
										errors: z
											.array(
												z.union([
													z.looseObject({
														code: z.string().nullish(),
														detail: z.string().nullish(),
													}),
													z.looseObject({
														code: z.string().nullish(),
														detail: z.string().nullish(),
														source: z
															.looseObject({
																pointer: z.string().nullish(),
																parameter: z.string().nullish(),
															})
															.nullish(),
													}),
													z.looseObject({
														code: z.string().nullish(),
														detail: z.string().nullish(),
														source: z
															.looseObject({ parameter: z.string().nullish() })
															.nullish(),
													}),
													z.looseObject({
														status: z.string().nullish(),
														code: z.string().nullish(),
														detail: z.string().nullish(),
														message: z.string().nullish(),
														source: z
															.looseObject({
																pointer: z.string().nullish(),
																parameter: z.string().nullish(),
															})
															.nullish(),
													}),
												]),
											)
											.nullish(),
									}),
								)
								.nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
	}),
]);
const internalTransfersCreateOutput = z.looseObject({
	internal_transfer: z
		.looseObject({
			id: reference.nullish(),
			slug: z.string().nullish(),
			status: z.string().nullish(),
			amount: numeric.nullish(),
			amount_cents: numeric.nullish(),
			currency: z.string().nullish(),
			reference: z.string().nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
});
const beneficiariesListOutput = z.looseObject({
	beneficiaries: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			iban: z.string().nullish(),
			bic: z.string().nullish(),
			email: z.string().nullish(),
			activity_tag: z.string().nullish(),
			status: z.string().nullish(),
			trusted: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const beneficiariesGetOutput = z.looseObject({
	beneficiary: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			iban: z.string().nullish(),
			bic: z.string().nullish(),
			email: z.string().nullish(),
			activity_tag: z.string().nullish(),
			status: z.string().nullish(),
			trusted: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const beneficiariesCreateOutput = z.looseObject({
	beneficiary: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			iban: z.string().nullish(),
			bic: z.string().nullish(),
			email: z.string().nullish(),
			activity_tag: z.string().nullish(),
			status: z.string().nullish(),
			trusted: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const beneficiariesUpdateOutput = z.looseObject({
	beneficiary: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			iban: z.string().nullish(),
			bic: z.string().nullish(),
			email: z.string().nullish(),
			activity_tag: z.string().nullish(),
			status: z.string().nullish(),
			trusted: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const beneficiariesUntrustOutput = z.looseObject({
	beneficiaries: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			iban: z.string().nullish(),
			bic: z.string().nullish(),
			email: z.string().nullish(),
			activity_tag: z.string().nullish(),
			status: z.string().nullish(),
			trusted: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
});
const beneficiariesDeleteOutput = z.null();
const internationalGetEligibilityOutput = z.looseObject({
	status: z.string().nullish(),
	reason: z.string().nullish(),
});
const internationalListCurrenciesOutput = z.looseObject({
	currencies: z.array(
		z.looseObject({
			currency_code: z.string().nullish(),
			country_code: z.string().nullish(),
			suggestion_priority: numeric.nullish(),
		}),
	),
});
const internationalListBeneficiariesOutput = z.looseObject({
	beneficiaries: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				country: z.string().nullish(),
				currency: z.string().nullish(),
				payment_type: z.string().nullish(),
				account_identifier: z.string().nullish(),
				bank_identifier: z.string().nullish(),
				branch_identifier: z.string().nullish(),
				legal_type: z.string().nullish(),
				owned_by_customer: z.boolean().nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			previous_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const internationalListTransfersOutput = z.looseObject({
	transfers: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				initiator_id: reference.nullish(),
				bank_account_id: reference.nullish(),
				beneficiary_id: reference.nullish(),
				amount: numeric.nullish(),
				amount_cents: z.string().nullish(),
				amount_currency: z.string().nullish(),
				reference: z.string().nullish(),
				status: z.string().nullish(),
				declined_reason: z.string().nullish(),
				transaction_id: reference.nullish(),
				source_amount: z
					.looseObject({
						currency: z.string().nullish(),
						value: z.string().nullish(),
					})
					.nullish(),
				target_amount: z
					.looseObject({
						currency: z.string().nullish(),
						value: z.string().nullish(),
					})
					.nullish(),
				exchange_rate: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const internationalGetTransferOutput = z.looseObject({
	transfer: z
		.looseObject({
			id: reference.nullish(),
			initiator_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			beneficiary_id: reference.nullish(),
			amount: numeric.nullish(),
			amount_cents: z.string().nullish(),
			amount_currency: z.string().nullish(),
			reference: z.string().nullish(),
			status: z.string().nullish(),
			declined_reason: z.string().nullish(),
			transaction_id: reference.nullish(),
			source_amount: z
				.looseObject({
					currency: z.string().nullish(),
					value: z.string().nullish(),
				})
				.nullish(),
			target_amount: z
				.looseObject({
					currency: z.string().nullish(),
					value: z.string().nullish(),
				})
				.nullish(),
			exchange_rate: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const internationalCreateQuoteOutput = z.looseObject({
	quote: z
		.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			expired_at: z.string().nullish(),
			source_amount: z
				.looseObject({
					currency: z.string().nullish(),
					value: z.string().nullish(),
				})
				.nullish(),
			target_amount: z
				.looseObject({
					currency: z.string().nullish(),
					value: z.string().nullish(),
				})
				.nullish(),
			rate: numeric.nullish(),
			fees: z
				.looseObject({
					total_amount: z
						.looseObject({
							currency: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					details: z
						.array(
							z.looseObject({
								currency: z.string().nullish(),
								value: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const internationalGetBeneficiaryRequirementsOutput = z.looseObject({
	requirements: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							group: z
								.array(
									z.looseObject({
										key: z.string().nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
										refresh_requirements_on_change: z.boolean().nullish(),
										required: z.boolean().nullish(),
										display_format: z.string().nullish(),
										example: z.string().nullish(),
										min_length: numeric.nullish(),
										max_length: numeric.nullish(),
										validation_regexp: z.string().nullish(),
										values_allowed: z
											.array(
												z.looseObject({
													key: z.string().nullish(),
													value: z.string().nullish(),
												}),
											)
											.nullish(),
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
const internationalCreateBeneficiaryOutput = z.looseObject({
	beneficiary: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			country: z.string().nullish(),
			currency: z.string().nullish(),
			payment_type: z.string().nullish(),
			account_identifier: z.string().nullish(),
			bank_identifier: z.string().nullish(),
			branch_identifier: z.string().nullish(),
			legal_type: z.string().nullish(),
			owned_by_customer: z.boolean().nullish(),
		})
		.nullish(),
	quote: z
		.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			expired_at: z.string().nullish(),
			source_amount: z
				.looseObject({
					currency: z.string().nullish(),
					value: z.string().nullish(),
				})
				.nullish(),
			target_amount: z
				.looseObject({
					currency: z.string().nullish(),
					value: z.string().nullish(),
				})
				.nullish(),
			rate: numeric.nullish(),
			fees: z
				.looseObject({
					total_amount: z
						.looseObject({
							currency: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					details: z
						.array(
							z.looseObject({
								currency: z.string().nullish(),
								value: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	target_account_id: reference.nullish(),
});
const internationalUpdateBeneficiaryOutput = z.looseObject({
	beneficiary: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			country: z.string().nullish(),
			currency: z.string().nullish(),
			payment_type: z.string().nullish(),
			account_identifier: z.string().nullish(),
			bank_identifier: z.string().nullish(),
			branch_identifier: z.string().nullish(),
			legal_type: z.string().nullish(),
			owned_by_customer: z.boolean().nullish(),
		})
		.nullish(),
	quote: z
		.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			expired_at: z.string().nullish(),
			source_amount: z
				.looseObject({
					currency: z.string().nullish(),
					value: z.string().nullish(),
				})
				.nullish(),
			target_amount: z
				.looseObject({
					currency: z.string().nullish(),
					value: z.string().nullish(),
				})
				.nullish(),
			rate: numeric.nullish(),
			fees: z
				.looseObject({
					total_amount: z
						.looseObject({
							currency: z.string().nullish(),
							value: z.string().nullish(),
						})
						.nullish(),
					details: z
						.array(
							z.looseObject({
								currency: z.string().nullish(),
								value: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	target_account_id: reference.nullish(),
});
const internationalDeleteBeneficiaryOutput = z.null();
const internationalGetTransferRequirementsOutput = z.looseObject({
	requirements: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				fields: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							group: z
								.array(
									z.looseObject({
										key: z.string().nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
										refresh_requirements_on_change: z.boolean().nullish(),
										required: z.boolean().nullish(),
										display_format: z.string().nullish(),
										example: z.string().nullish(),
										min_length: numeric.nullish(),
										max_length: numeric.nullish(),
										validation_regexp: z.string().nullish(),
										values_allowed: z
											.array(
												z.looseObject({
													key: z.string().nullish(),
													value: z.string().nullish(),
												}),
											)
											.nullish(),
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
const internationalCreateTransferOutput = z.union([
	approvalNeeded,
	z.looseObject({
		transfer: z
			.looseObject({
				id: reference.nullish(),
				beneficiary_id: reference.nullish(),
				bank_account_id: reference.nullish(),
				source_amount: z
					.looseObject({
						currency: z.string().nullish(),
						value: z.string().nullish(),
					})
					.nullish(),
				target_amount: z
					.looseObject({
						currency: z.string().nullish(),
						value: z.string().nullish(),
					})
					.nullish(),
				status: z.string().nullish(),
			})
			.nullish(),
	}),
]);
const requestsListOutput = z.looseObject({
	requests: z.array(
		z.union([
			z.looseObject({
				id: reference.nullish(),
				request_type: z.string().nullish(),
				status: z.string().nullish(),
				initiator_id: reference.nullish(),
				approver_id: reference.nullish(),
				note: z.string().nullish(),
				declined_note: z.string().nullish(),
				payment_lifespan_limit: z.string().nullish(),
				pre_expires_at: z.string().nullish(),
				currency: z.string().nullish(),
				processed_at: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
			z.looseObject({
				id: reference.nullish(),
				request_type: z.string().nullish(),
				status: z.string().nullish(),
				initiator_id: reference.nullish(),
				approver_id: reference.nullish(),
				note: z.string().nullish(),
				declined_note: z.string().nullish(),
				payment_monthly_limit: z.string().nullish(),
				currency: z.string().nullish(),
				processed_at: z.string().nullish(),
				created_at: z.string().nullish(),
				card_level: z.string().nullish(),
				card_design: z.string().nullish(),
			}),
			z.looseObject({
				id: reference.nullish(),
				request_type: z.string().nullish(),
				status: z.string().nullish(),
				initiator_id: reference.nullish(),
				approver_id: reference.nullish(),
				note: z.string().nullish(),
				declined_note: z.string().nullish(),
				total_transfers_amount: z.string().nullish(),
				total_transfers_amount_currency: z.string().nullish(),
				total_transfers_count: numeric.nullish(),
				scheduled_date: z.string().nullish(),
				processed_at: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
			z.looseObject({
				id: reference.nullish(),
				request_type: z.string().nullish(),
				status: z.string().nullish(),
				initiator_id: reference.nullish(),
				attachment_ids: z.array(reference).nullish(),
				approver_id: reference.nullish(),
				note: z.string().nullish(),
				declined_note: z.string().nullish(),
				creditor_name: z.string().nullish(),
				reference: z.string().nullish(),
				amount: z.string().nullish(),
				currency: z.string().nullish(),
				scheduled_date: z.string().nullish(),
				recurrence: z.string().nullish(),
				last_recurrence_date: z.string().nullish(),
				processed_at: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
			z.looseObject({
				id: reference.nullish(),
				request_type: z.string().nullish(),
				status: z.string().nullish(),
				initiator_id: reference.nullish(),
				approver_id: reference.nullish(),
				note: z.string().nullish(),
				declined_note: z.string().nullish(),
				expense_report_id: reference.nullish(),
				amount: z.string().nullish(),
				currency: z.string().nullish(),
				vat_amount: z.string().nullish(),
				attachment_ids: z.array(reference).nullish(),
				items: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							type: z.string().nullish(),
							amount: z.string().nullish(),
							currency: z.string().nullish(),
							vat_amount: z.string().nullish(),
							expense_date: z.string().nullish(),
							merchant_name: z.string().nullish(),
							note: z.string().nullish(),
							attachment_id: reference.nullish(),
							distance_meters: numeric.nullish(),
							round_trip: z.boolean().nullish(),
							trip_start_date: z.string().nullish(),
							trip_end_date: z.string().nullish(),
							category_allocations: z
								.array(
									z.looseObject({
										category_id: reference.nullish(),
										amount: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
				processed_at: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		]),
	),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const requestsDeclineOutput = z.looseObject({
	request_virtual_card: z
		.union([
			z.looseObject({
				id: reference.nullish(),
				request_type: z.string().nullish(),
				status: z.string().nullish(),
				initiator_id: reference.nullish(),
				attachment_ids: z.array(reference).nullish(),
				approver_id: reference.nullish(),
				note: z.string().nullish(),
				declined_note: z.string().nullish(),
				creditor_name: z.string().nullish(),
				reference: z.string().nullish(),
				amount: z.string().nullish(),
				currency: z.string().nullish(),
				scheduled_date: z.string().nullish(),
				recurrence: z.string().nullish(),
				last_recurrence_date: z.string().nullish(),
				processed_at: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
			z.looseObject({
				id: reference.nullish(),
				request_type: z.string().nullish(),
				status: z.string().nullish(),
				initiator_id: reference.nullish(),
				approver_id: reference.nullish(),
				note: z.string().nullish(),
				declined_note: z.string().nullish(),
				total_transfers_amount: z.string().nullish(),
				total_transfers_amount_currency: z.string().nullish(),
				total_transfers_count: numeric.nullish(),
				scheduled_date: z.string().nullish(),
				processed_at: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
			z.looseObject({
				id: reference.nullish(),
				request_type: z.string().nullish(),
				status: z.string().nullish(),
				initiator_id: reference.nullish(),
				approver_id: reference.nullish(),
				note: z.string().nullish(),
				declined_note: z.string().nullish(),
				payment_lifespan_limit: z.string().nullish(),
				pre_expires_at: z.string().nullish(),
				currency: z.string().nullish(),
				processed_at: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
			z.looseObject({
				id: reference.nullish(),
				request_type: z.string().nullish(),
				status: z.string().nullish(),
				initiator_id: reference.nullish(),
				approver_id: reference.nullish(),
				note: z.string().nullish(),
				declined_note: z.string().nullish(),
				payment_monthly_limit: z.string().nullish(),
				currency: z.string().nullish(),
				processed_at: z.string().nullish(),
				created_at: z.string().nullish(),
				card_level: z.string().nullish(),
				card_design: z.string().nullish(),
			}),
		])
		.nullish(),
});
const requestsCreateTransferOutput = z.looseObject({
	request_transfer: z
		.looseObject({
			id: reference.nullish(),
			request_type: z.string().nullish(),
			status: z.string().nullish(),
			initiator_id: reference.nullish(),
			approver_id: reference.nullish(),
			note: z.string().nullish(),
			declined_note: z.string().nullish(),
			creditor_name: z.string().nullish(),
			reference: z.string().nullish(),
			amount: z.string().nullish(),
			currency: z.string().nullish(),
			attachment_ids: z.array(reference).nullish(),
			scheduled_date: z.string().nullish(),
			recurrence: z.string().nullish(),
			last_recurrence_date: z.string().nullish(),
			processed_at: z.string().nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
});
const requestsCreateTransfersOutput = z.looseObject({
	request_multi_transfer: z
		.looseObject({
			id: reference.nullish(),
			request_type: z.string().nullish(),
			status: z.string().nullish(),
			initiator_id: reference.nullish(),
			approver_id: reference.nullish(),
			note: z.string().nullish(),
			declined_note: z.string().nullish(),
			total_transfers_amount: z.string().nullish(),
			total_transfers_amount_currency: z.string().nullish(),
			total_transfers_count: numeric.nullish(),
			scheduled_date: z.string().nullish(),
			processed_at: z.string().nullish(),
			created_at: z.string().nullish(),
			transfers: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						credit_account_name: z.string().nullish(),
						amount: z.string().nullish(),
						currency: z.string().nullish(),
						reference: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const requestsCreateFlashCardOutput = z.looseObject({
	request_flash_card: z
		.looseObject({
			id: reference.nullish(),
			request_type: z.string().nullish(),
			status: z.string().nullish(),
			initiator_id: reference.nullish(),
			approver_id: reference.nullish(),
			note: z.string().nullish(),
			declined_note: z.string().nullish(),
			payment_lifespan_limit: z.string().nullish(),
			pre_expires_at: z.string().nullish(),
			currency: z.string().nullish(),
			processed_at: z.string().nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
});
const requestsCreateVirtualCardOutput = z.looseObject({
	request_virtual_card: z
		.looseObject({
			id: reference.nullish(),
			request_type: z.string().nullish(),
			status: z.string().nullish(),
			initiator_id: reference.nullish(),
			approver_id: reference.nullish(),
			note: z.string().nullish(),
			declined_note: z.string().nullish(),
			payment_monthly_limit: z.string().nullish(),
			currency: z.string().nullish(),
			processed_at: z.string().nullish(),
			created_at: z.string().nullish(),
			card_level: z.string().nullish(),
			card_design: z.string().nullish(),
		})
		.nullish(),
});
const cardsListOutput = z.looseObject({
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
	cards: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				nickname: z.string().nullish(),
				embossed_name: z.string().nullish(),
				status: z.string().nullish(),
				pin_set: z.boolean().nullish(),
				mask_pan: z.string().nullish(),
				exp_month: z.string().nullish(),
				exp_year: z.string().nullish(),
				last_activity_at: z.string().nullish(),
				last_digits: z.string().nullish(),
				ship_to_business: z.boolean().nullish(),
				atm_option: z.boolean().nullish(),
				nfc_option: z.boolean().nullish(),
				online_option: z.boolean().nullish(),
				foreign_option: z.boolean().nullish(),
				atm_monthly_limit: numeric.nullish(),
				atm_monthly_spent: numeric.nullish(),
				atm_daily_limit: numeric.nullish(),
				atm_daily_spent: numeric.nullish(),
				atm_daily_limit_option: z.boolean().nullish(),
				payment_monthly_limit: numeric.nullish(),
				payment_monthly_spent: numeric.nullish(),
				payment_daily_limit: numeric.nullish(),
				payment_daily_spent: numeric.nullish(),
				payment_daily_limit_option: z.boolean().nullish(),
				payment_transaction_limit: numeric.nullish(),
				payment_transaction_limit_option: z.boolean().nullish(),
				active_days: z.array(numeric).nullish(),
				holder_id: reference.nullish(),
				initiator_id: reference.nullish(),
				bank_account_id: reference.nullish(),
				organization_id: reference.nullish(),
				updated_at: z.string().nullish(),
				created_at: z.string().nullish(),
				shipped_at: z.string().nullish(),
				card_type: z.string().nullish(),
				card_level: z.string().nullish(),
				payment_lifespan_limit: numeric.nullish(),
				payment_lifespan_spent: numeric.nullish(),
				pre_expires_at: z.string().nullish(),
				categories: z.array(z.string()).nullish(),
				renewed: z.boolean().nullish(),
				renewal: z.boolean().nullish(),
				parent_card_summary: z
					.looseObject({
						id: reference.nullish(),
						last_digits: z.string().nullish(),
					})
					.nullish(),
				had_operation: z.boolean().nullish(),
				had_pin_operation: z.boolean().nullish(),
				card_design: z.string().nullish(),
				type_of_print: z.string().nullish(),
				upsold: z.boolean().nullish(),
				upsell: z.boolean().nullish(),
				discard_on: z.string().nullish(),
				reordered: z.boolean().nullish(),
				appearance: z
					.looseObject({
						assets: z
							.looseObject({
								front_large: z.string().nullish(),
								front_small: z.string().nullish(),
								front_small_wallet: z.string().nullish(),
							})
							.nullish(),
						theme: z.string().nullish(),
						gradient_hex_color: z.string().nullish(),
					})
					.nullish(),
				has_only_user_liftable_locks: z.boolean().nullish(),
			}),
		)
		.nullish(),
});
const cardsListAppearancesOutput = z.looseObject({
	card_type_appearances: z.array(
		z.looseObject({
			card_type: z.string().nullish(),
			card_level_appearances: z
				.array(
					z.looseObject({
						card_level: z.string().nullish(),
						appearances: z
							.array(
								z.looseObject({
									design: z.string().nullish(),
									assets: z
										.looseObject({
											front_large: z.string().nullish(),
											front_small: z.string().nullish(),
											front_small_wallet: z.string().nullish(),
										})
										.nullish(),
									theme: z.string().nullish(),
									gradient_hex_color: z.string().nullish(),
									is_active: z.boolean().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	),
});
const cardsCreateOutput = z.union([
	approvalNeeded,
	z.looseObject({
		card: z
			.looseObject({
				id: reference.nullish(),
				nickname: z.string().nullish(),
				embossed_name: z.string().nullish(),
				status: z.string().nullish(),
				pin_set: z.boolean().nullish(),
				mask_pan: z.string().nullish(),
				exp_month: z.string().nullish(),
				exp_year: z.string().nullish(),
				last_activity_at: z.string().nullish(),
				last_digits: z.string().nullish(),
				ship_to_business: z.boolean().nullish(),
				atm_option: z.boolean().nullish(),
				nfc_option: z.boolean().nullish(),
				online_option: z.boolean().nullish(),
				foreign_option: z.boolean().nullish(),
				atm_monthly_limit: numeric.nullish(),
				atm_monthly_spent: numeric.nullish(),
				atm_daily_limit: numeric.nullish(),
				atm_daily_spent: numeric.nullish(),
				atm_daily_limit_option: z.boolean().nullish(),
				payment_monthly_limit: numeric.nullish(),
				payment_monthly_spent: numeric.nullish(),
				payment_daily_limit: numeric.nullish(),
				payment_daily_spent: numeric.nullish(),
				payment_daily_limit_option: z.boolean().nullish(),
				payment_transaction_limit: numeric.nullish(),
				payment_transaction_limit_option: z.boolean().nullish(),
				active_days: z.array(numeric).nullish(),
				holder_id: reference.nullish(),
				initiator_id: reference.nullish(),
				bank_account_id: reference.nullish(),
				organization_id: reference.nullish(),
				updated_at: z.string().nullish(),
				created_at: z.string().nullish(),
				shipped_at: z.string().nullish(),
				card_type: z.string().nullish(),
				card_level: z.string().nullish(),
				payment_lifespan_limit: numeric.nullish(),
				payment_lifespan_spent: numeric.nullish(),
				pre_expires_at: z.string().nullish(),
				categories: z.array(z.string()).nullish(),
				renewed: z.boolean().nullish(),
				renewal: z.boolean().nullish(),
				parent_card_summary: z
					.looseObject({
						id: reference.nullish(),
						last_digits: z.string().nullish(),
					})
					.nullish(),
				had_operation: z.boolean().nullish(),
				had_pin_operation: z.boolean().nullish(),
				card_design: z.string().nullish(),
				type_of_print: z.string().nullish(),
				upsold: z.boolean().nullish(),
				upsell: z.boolean().nullish(),
				discard_on: z.string().nullish(),
				reordered: z.boolean().nullish(),
				appearance: z
					.looseObject({
						assets: z
							.looseObject({
								front_large: z.string().nullish(),
								front_small: z.string().nullish(),
								front_small_wallet: z.string().nullish(),
							})
							.nullish(),
						theme: z.string().nullish(),
						gradient_hex_color: z.string().nullish(),
					})
					.nullish(),
				has_only_user_liftable_locks: z.boolean().nullish(),
			})
			.nullish(),
	}),
]);
const cardsCreateManyOutput = z.union([
	approvalNeeded,
	z.looseObject({
		cards: z
			.array(
				z.union([
					z.looseObject({
						card: z
							.looseObject({
								id: reference.nullish(),
								nickname: z.string().nullish(),
								embossed_name: z.string().nullish(),
								status: z.string().nullish(),
								pin_set: z.boolean().nullish(),
								mask_pan: z.string().nullish(),
								exp_month: z.string().nullish(),
								exp_year: z.string().nullish(),
								last_activity_at: z.string().nullish(),
								last_digits: z.string().nullish(),
								ship_to_business: z.boolean().nullish(),
								atm_option: z.boolean().nullish(),
								nfc_option: z.boolean().nullish(),
								online_option: z.boolean().nullish(),
								foreign_option: z.boolean().nullish(),
								atm_monthly_limit: numeric.nullish(),
								atm_monthly_spent: numeric.nullish(),
								atm_daily_limit: numeric.nullish(),
								atm_daily_spent: numeric.nullish(),
								atm_daily_limit_option: z.boolean().nullish(),
								payment_monthly_limit: numeric.nullish(),
								payment_monthly_spent: numeric.nullish(),
								payment_daily_limit: numeric.nullish(),
								payment_daily_spent: numeric.nullish(),
								payment_daily_limit_option: z.boolean().nullish(),
								payment_transaction_limit: numeric.nullish(),
								payment_transaction_limit_option: z.boolean().nullish(),
								active_days: z.array(numeric).nullish(),
								holder_id: reference.nullish(),
								initiator_id: reference.nullish(),
								bank_account_id: reference.nullish(),
								organization_id: reference.nullish(),
								updated_at: z.string().nullish(),
								created_at: z.string().nullish(),
								shipped_at: z.string().nullish(),
								card_type: z.string().nullish(),
								card_level: z.string().nullish(),
								payment_lifespan_limit: numeric.nullish(),
								payment_lifespan_spent: numeric.nullish(),
								pre_expires_at: z.string().nullish(),
								categories: z.array(z.string()).nullish(),
								renewed: z.boolean().nullish(),
								renewal: z.boolean().nullish(),
								parent_card_summary: z
									.looseObject({
										id: reference.nullish(),
										last_digits: z.string().nullish(),
									})
									.nullish(),
								had_operation: z.boolean().nullish(),
								had_pin_operation: z.boolean().nullish(),
								card_design: z.string().nullish(),
								type_of_print: z.string().nullish(),
								upsold: z.boolean().nullish(),
								upsell: z.boolean().nullish(),
								discard_on: z.string().nullish(),
								reordered: z.boolean().nullish(),
								appearance: z
									.looseObject({
										assets: z
											.looseObject({
												front_large: z.string().nullish(),
												front_small: z.string().nullish(),
												front_small_wallet: z.string().nullish(),
											})
											.nullish(),
										theme: z.string().nullish(),
										gradient_hex_color: z.string().nullish(),
									})
									.nullish(),
								has_only_user_liftable_locks: z.boolean().nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						errors: z
							.array(
								z.union([
									z.looseObject({
										code: z.string().nullish(),
										detail: z.string().nullish(),
									}),
									z.looseObject({
										code: z.string().nullish(),
										detail: z.string().nullish(),
										source: z
											.looseObject({
												pointer: z.string().nullish(),
												parameter: z.string().nullish(),
											})
											.nullish(),
									}),
									z.looseObject({
										code: z.string().nullish(),
										detail: z.string().nullish(),
										source: z
											.looseObject({ parameter: z.string().nullish() })
											.nullish(),
									}),
									z.looseObject({
										status: z.string().nullish(),
										code: z.string().nullish(),
										detail: z.string().nullish(),
										message: z.string().nullish(),
										source: z
											.looseObject({
												pointer: z.string().nullish(),
												parameter: z.string().nullish(),
											})
											.nullish(),
									}),
								]),
							)
							.nullish(),
					}),
				]),
			)
			.nullish(),
	}),
]);
const cardsLockOutput = z.looseObject({
	card: z
		.looseObject({
			id: reference.nullish(),
			nickname: z.string().nullish(),
			embossed_name: z.string().nullish(),
			status: z.string().nullish(),
			pin_set: z.boolean().nullish(),
			mask_pan: z.string().nullish(),
			exp_month: z.string().nullish(),
			exp_year: z.string().nullish(),
			last_activity_at: z.string().nullish(),
			last_digits: z.string().nullish(),
			ship_to_business: z.boolean().nullish(),
			atm_option: z.boolean().nullish(),
			nfc_option: z.boolean().nullish(),
			online_option: z.boolean().nullish(),
			foreign_option: z.boolean().nullish(),
			atm_monthly_limit: numeric.nullish(),
			atm_monthly_spent: numeric.nullish(),
			atm_daily_limit: numeric.nullish(),
			atm_daily_spent: numeric.nullish(),
			atm_daily_limit_option: z.boolean().nullish(),
			payment_monthly_limit: numeric.nullish(),
			payment_monthly_spent: numeric.nullish(),
			payment_daily_limit: numeric.nullish(),
			payment_daily_spent: numeric.nullish(),
			payment_daily_limit_option: z.boolean().nullish(),
			payment_transaction_limit: numeric.nullish(),
			payment_transaction_limit_option: z.boolean().nullish(),
			active_days: z.array(numeric).nullish(),
			holder_id: reference.nullish(),
			initiator_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			organization_id: reference.nullish(),
			updated_at: z.string().nullish(),
			created_at: z.string().nullish(),
			shipped_at: z.string().nullish(),
			card_type: z.string().nullish(),
			card_level: z.string().nullish(),
			payment_lifespan_limit: numeric.nullish(),
			payment_lifespan_spent: numeric.nullish(),
			pre_expires_at: z.string().nullish(),
			categories: z.array(z.string()).nullish(),
			renewed: z.boolean().nullish(),
			renewal: z.boolean().nullish(),
			parent_card_summary: z
				.looseObject({
					id: reference.nullish(),
					last_digits: z.string().nullish(),
				})
				.nullish(),
			had_operation: z.boolean().nullish(),
			had_pin_operation: z.boolean().nullish(),
			card_design: z.string().nullish(),
			type_of_print: z.string().nullish(),
			upsold: z.boolean().nullish(),
			upsell: z.boolean().nullish(),
			discard_on: z.string().nullish(),
			reordered: z.boolean().nullish(),
			appearance: z
				.looseObject({
					assets: z
						.looseObject({
							front_large: z.string().nullish(),
							front_small: z.string().nullish(),
							front_small_wallet: z.string().nullish(),
						})
						.nullish(),
					theme: z.string().nullish(),
					gradient_hex_color: z.string().nullish(),
				})
				.nullish(),
			has_only_user_liftable_locks: z.boolean().nullish(),
		})
		.nullish(),
});
const cardsUnlockOutput = z.looseObject({
	card: z
		.looseObject({
			id: reference.nullish(),
			nickname: z.string().nullish(),
			embossed_name: z.string().nullish(),
			status: z.string().nullish(),
			pin_set: z.boolean().nullish(),
			mask_pan: z.string().nullish(),
			exp_month: z.string().nullish(),
			exp_year: z.string().nullish(),
			last_activity_at: z.string().nullish(),
			last_digits: z.string().nullish(),
			ship_to_business: z.boolean().nullish(),
			atm_option: z.boolean().nullish(),
			nfc_option: z.boolean().nullish(),
			online_option: z.boolean().nullish(),
			foreign_option: z.boolean().nullish(),
			atm_monthly_limit: numeric.nullish(),
			atm_monthly_spent: numeric.nullish(),
			atm_daily_limit: numeric.nullish(),
			atm_daily_spent: numeric.nullish(),
			atm_daily_limit_option: z.boolean().nullish(),
			payment_monthly_limit: numeric.nullish(),
			payment_monthly_spent: numeric.nullish(),
			payment_daily_limit: numeric.nullish(),
			payment_daily_spent: numeric.nullish(),
			payment_daily_limit_option: z.boolean().nullish(),
			payment_transaction_limit: numeric.nullish(),
			payment_transaction_limit_option: z.boolean().nullish(),
			active_days: z.array(numeric).nullish(),
			holder_id: reference.nullish(),
			initiator_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			organization_id: reference.nullish(),
			updated_at: z.string().nullish(),
			created_at: z.string().nullish(),
			shipped_at: z.string().nullish(),
			card_type: z.string().nullish(),
			card_level: z.string().nullish(),
			payment_lifespan_limit: numeric.nullish(),
			payment_lifespan_spent: numeric.nullish(),
			pre_expires_at: z.string().nullish(),
			categories: z.array(z.string()).nullish(),
			renewed: z.boolean().nullish(),
			renewal: z.boolean().nullish(),
			parent_card_summary: z
				.looseObject({
					id: reference.nullish(),
					last_digits: z.string().nullish(),
				})
				.nullish(),
			had_operation: z.boolean().nullish(),
			had_pin_operation: z.boolean().nullish(),
			card_design: z.string().nullish(),
			type_of_print: z.string().nullish(),
			upsold: z.boolean().nullish(),
			upsell: z.boolean().nullish(),
			discard_on: z.string().nullish(),
			reordered: z.boolean().nullish(),
			appearance: z
				.looseObject({
					assets: z
						.looseObject({
							front_large: z.string().nullish(),
							front_small: z.string().nullish(),
							front_small_wallet: z.string().nullish(),
						})
						.nullish(),
					theme: z.string().nullish(),
					gradient_hex_color: z.string().nullish(),
				})
				.nullish(),
			has_only_user_liftable_locks: z.boolean().nullish(),
		})
		.nullish(),
});
const cardsDiscardOutput = z.looseObject({
	card: z
		.looseObject({
			id: reference.nullish(),
			nickname: z.string().nullish(),
			embossed_name: z.string().nullish(),
			status: z.string().nullish(),
			pin_set: z.boolean().nullish(),
			mask_pan: z.string().nullish(),
			exp_month: z.string().nullish(),
			exp_year: z.string().nullish(),
			last_activity_at: z.string().nullish(),
			last_digits: z.string().nullish(),
			ship_to_business: z.boolean().nullish(),
			atm_option: z.boolean().nullish(),
			nfc_option: z.boolean().nullish(),
			online_option: z.boolean().nullish(),
			foreign_option: z.boolean().nullish(),
			atm_monthly_limit: numeric.nullish(),
			atm_monthly_spent: numeric.nullish(),
			atm_daily_limit: numeric.nullish(),
			atm_daily_spent: numeric.nullish(),
			atm_daily_limit_option: z.boolean().nullish(),
			payment_monthly_limit: numeric.nullish(),
			payment_monthly_spent: numeric.nullish(),
			payment_daily_limit: numeric.nullish(),
			payment_daily_spent: numeric.nullish(),
			payment_daily_limit_option: z.boolean().nullish(),
			payment_transaction_limit: numeric.nullish(),
			payment_transaction_limit_option: z.boolean().nullish(),
			active_days: z.array(numeric).nullish(),
			holder_id: reference.nullish(),
			initiator_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			organization_id: reference.nullish(),
			updated_at: z.string().nullish(),
			created_at: z.string().nullish(),
			shipped_at: z.string().nullish(),
			card_type: z.string().nullish(),
			card_level: z.string().nullish(),
			payment_lifespan_limit: numeric.nullish(),
			payment_lifespan_spent: numeric.nullish(),
			pre_expires_at: z.string().nullish(),
			categories: z.array(z.string()).nullish(),
			renewed: z.boolean().nullish(),
			renewal: z.boolean().nullish(),
			parent_card_summary: z
				.looseObject({
					id: reference.nullish(),
					last_digits: z.string().nullish(),
				})
				.nullish(),
			had_operation: z.boolean().nullish(),
			had_pin_operation: z.boolean().nullish(),
			card_design: z.string().nullish(),
			type_of_print: z.string().nullish(),
			upsold: z.boolean().nullish(),
			upsell: z.boolean().nullish(),
			discard_on: z.string().nullish(),
			reordered: z.boolean().nullish(),
			appearance: z
				.looseObject({
					assets: z
						.looseObject({
							front_large: z.string().nullish(),
							front_small: z.string().nullish(),
							front_small_wallet: z.string().nullish(),
						})
						.nullish(),
					theme: z.string().nullish(),
					gradient_hex_color: z.string().nullish(),
				})
				.nullish(),
			has_only_user_liftable_locks: z.boolean().nullish(),
		})
		.nullish(),
});
const cardsReportLostOutput = z.looseObject({
	card: z
		.looseObject({
			id: reference.nullish(),
			nickname: z.string().nullish(),
			embossed_name: z.string().nullish(),
			status: z.string().nullish(),
			pin_set: z.boolean().nullish(),
			mask_pan: z.string().nullish(),
			exp_month: z.string().nullish(),
			exp_year: z.string().nullish(),
			last_activity_at: z.string().nullish(),
			last_digits: z.string().nullish(),
			ship_to_business: z.boolean().nullish(),
			atm_option: z.boolean().nullish(),
			nfc_option: z.boolean().nullish(),
			online_option: z.boolean().nullish(),
			foreign_option: z.boolean().nullish(),
			atm_monthly_limit: numeric.nullish(),
			atm_monthly_spent: numeric.nullish(),
			atm_daily_limit: numeric.nullish(),
			atm_daily_spent: numeric.nullish(),
			atm_daily_limit_option: z.boolean().nullish(),
			payment_monthly_limit: numeric.nullish(),
			payment_monthly_spent: numeric.nullish(),
			payment_daily_limit: numeric.nullish(),
			payment_daily_spent: numeric.nullish(),
			payment_daily_limit_option: z.boolean().nullish(),
			payment_transaction_limit: numeric.nullish(),
			payment_transaction_limit_option: z.boolean().nullish(),
			active_days: z.array(numeric).nullish(),
			holder_id: reference.nullish(),
			initiator_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			organization_id: reference.nullish(),
			updated_at: z.string().nullish(),
			created_at: z.string().nullish(),
			shipped_at: z.string().nullish(),
			card_type: z.string().nullish(),
			card_level: z.string().nullish(),
			payment_lifespan_limit: numeric.nullish(),
			payment_lifespan_spent: numeric.nullish(),
			pre_expires_at: z.string().nullish(),
			categories: z.array(z.string()).nullish(),
			renewed: z.boolean().nullish(),
			renewal: z.boolean().nullish(),
			parent_card_summary: z
				.looseObject({
					id: reference.nullish(),
					last_digits: z.string().nullish(),
				})
				.nullish(),
			had_operation: z.boolean().nullish(),
			had_pin_operation: z.boolean().nullish(),
			card_design: z.string().nullish(),
			type_of_print: z.string().nullish(),
			upsold: z.boolean().nullish(),
			upsell: z.boolean().nullish(),
			discard_on: z.string().nullish(),
			reordered: z.boolean().nullish(),
			appearance: z
				.looseObject({
					assets: z
						.looseObject({
							front_large: z.string().nullish(),
							front_small: z.string().nullish(),
							front_small_wallet: z.string().nullish(),
						})
						.nullish(),
					theme: z.string().nullish(),
					gradient_hex_color: z.string().nullish(),
				})
				.nullish(),
			has_only_user_liftable_locks: z.boolean().nullish(),
		})
		.nullish(),
});
const cardsReportStolenOutput = z.looseObject({
	card: z
		.looseObject({
			id: reference.nullish(),
			nickname: z.string().nullish(),
			embossed_name: z.string().nullish(),
			status: z.string().nullish(),
			pin_set: z.boolean().nullish(),
			mask_pan: z.string().nullish(),
			exp_month: z.string().nullish(),
			exp_year: z.string().nullish(),
			last_activity_at: z.string().nullish(),
			last_digits: z.string().nullish(),
			ship_to_business: z.boolean().nullish(),
			atm_option: z.boolean().nullish(),
			nfc_option: z.boolean().nullish(),
			online_option: z.boolean().nullish(),
			foreign_option: z.boolean().nullish(),
			atm_monthly_limit: numeric.nullish(),
			atm_monthly_spent: numeric.nullish(),
			atm_daily_limit: numeric.nullish(),
			atm_daily_spent: numeric.nullish(),
			atm_daily_limit_option: z.boolean().nullish(),
			payment_monthly_limit: numeric.nullish(),
			payment_monthly_spent: numeric.nullish(),
			payment_daily_limit: numeric.nullish(),
			payment_daily_spent: numeric.nullish(),
			payment_daily_limit_option: z.boolean().nullish(),
			payment_transaction_limit: numeric.nullish(),
			payment_transaction_limit_option: z.boolean().nullish(),
			active_days: z.array(numeric).nullish(),
			holder_id: reference.nullish(),
			initiator_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			organization_id: reference.nullish(),
			updated_at: z.string().nullish(),
			created_at: z.string().nullish(),
			shipped_at: z.string().nullish(),
			card_type: z.string().nullish(),
			card_level: z.string().nullish(),
			payment_lifespan_limit: numeric.nullish(),
			payment_lifespan_spent: numeric.nullish(),
			pre_expires_at: z.string().nullish(),
			categories: z.array(z.string()).nullish(),
			renewed: z.boolean().nullish(),
			renewal: z.boolean().nullish(),
			parent_card_summary: z
				.looseObject({
					id: reference.nullish(),
					last_digits: z.string().nullish(),
				})
				.nullish(),
			had_operation: z.boolean().nullish(),
			had_pin_operation: z.boolean().nullish(),
			card_design: z.string().nullish(),
			type_of_print: z.string().nullish(),
			upsold: z.boolean().nullish(),
			upsell: z.boolean().nullish(),
			discard_on: z.string().nullish(),
			reordered: z.boolean().nullish(),
			appearance: z
				.looseObject({
					assets: z
						.looseObject({
							front_large: z.string().nullish(),
							front_small: z.string().nullish(),
							front_small_wallet: z.string().nullish(),
						})
						.nullish(),
					theme: z.string().nullish(),
					gradient_hex_color: z.string().nullish(),
				})
				.nullish(),
			has_only_user_liftable_locks: z.boolean().nullish(),
		})
		.nullish(),
});
const cardsRenameOutput = z.looseObject({
	card: z
		.looseObject({
			id: reference.nullish(),
			nickname: z.string().nullish(),
			embossed_name: z.string().nullish(),
			status: z.string().nullish(),
			pin_set: z.boolean().nullish(),
			mask_pan: z.string().nullish(),
			exp_month: z.string().nullish(),
			exp_year: z.string().nullish(),
			last_activity_at: z.string().nullish(),
			last_digits: z.string().nullish(),
			ship_to_business: z.boolean().nullish(),
			atm_option: z.boolean().nullish(),
			nfc_option: z.boolean().nullish(),
			online_option: z.boolean().nullish(),
			foreign_option: z.boolean().nullish(),
			atm_monthly_limit: numeric.nullish(),
			atm_monthly_spent: numeric.nullish(),
			atm_daily_limit: numeric.nullish(),
			atm_daily_spent: numeric.nullish(),
			atm_daily_limit_option: z.boolean().nullish(),
			payment_monthly_limit: numeric.nullish(),
			payment_monthly_spent: numeric.nullish(),
			payment_daily_limit: numeric.nullish(),
			payment_daily_spent: numeric.nullish(),
			payment_daily_limit_option: z.boolean().nullish(),
			payment_transaction_limit: numeric.nullish(),
			payment_transaction_limit_option: z.boolean().nullish(),
			active_days: z.array(numeric).nullish(),
			holder_id: reference.nullish(),
			initiator_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			organization_id: reference.nullish(),
			updated_at: z.string().nullish(),
			created_at: z.string().nullish(),
			shipped_at: z.string().nullish(),
			card_type: z.string().nullish(),
			card_level: z.string().nullish(),
			payment_lifespan_limit: numeric.nullish(),
			payment_lifespan_spent: numeric.nullish(),
			pre_expires_at: z.string().nullish(),
			categories: z.array(z.string()).nullish(),
			renewed: z.boolean().nullish(),
			renewal: z.boolean().nullish(),
			parent_card_summary: z
				.looseObject({
					id: reference.nullish(),
					last_digits: z.string().nullish(),
				})
				.nullish(),
			had_operation: z.boolean().nullish(),
			had_pin_operation: z.boolean().nullish(),
			card_design: z.string().nullish(),
			type_of_print: z.string().nullish(),
			upsold: z.boolean().nullish(),
			upsell: z.boolean().nullish(),
			discard_on: z.string().nullish(),
			reordered: z.boolean().nullish(),
			appearance: z
				.looseObject({
					assets: z
						.looseObject({
							front_large: z.string().nullish(),
							front_small: z.string().nullish(),
							front_small_wallet: z.string().nullish(),
						})
						.nullish(),
					theme: z.string().nullish(),
					gradient_hex_color: z.string().nullish(),
				})
				.nullish(),
			has_only_user_liftable_locks: z.boolean().nullish(),
		})
		.nullish(),
});
const cardsUpdateLimitsOutput = z.union([
	approvalNeeded,
	z.looseObject({
		card: z
			.looseObject({
				id: reference.nullish(),
				nickname: z.string().nullish(),
				embossed_name: z.string().nullish(),
				status: z.string().nullish(),
				pin_set: z.boolean().nullish(),
				mask_pan: z.string().nullish(),
				exp_month: z.string().nullish(),
				exp_year: z.string().nullish(),
				last_activity_at: z.string().nullish(),
				last_digits: z.string().nullish(),
				ship_to_business: z.boolean().nullish(),
				atm_option: z.boolean().nullish(),
				nfc_option: z.boolean().nullish(),
				online_option: z.boolean().nullish(),
				foreign_option: z.boolean().nullish(),
				atm_monthly_limit: numeric.nullish(),
				atm_monthly_spent: numeric.nullish(),
				atm_daily_limit: numeric.nullish(),
				atm_daily_spent: numeric.nullish(),
				atm_daily_limit_option: z.boolean().nullish(),
				payment_monthly_limit: numeric.nullish(),
				payment_monthly_spent: numeric.nullish(),
				payment_daily_limit: numeric.nullish(),
				payment_daily_spent: numeric.nullish(),
				payment_daily_limit_option: z.boolean().nullish(),
				payment_transaction_limit: numeric.nullish(),
				payment_transaction_limit_option: z.boolean().nullish(),
				active_days: z.array(numeric).nullish(),
				holder_id: reference.nullish(),
				initiator_id: reference.nullish(),
				bank_account_id: reference.nullish(),
				organization_id: reference.nullish(),
				updated_at: z.string().nullish(),
				created_at: z.string().nullish(),
				shipped_at: z.string().nullish(),
				card_type: z.string().nullish(),
				card_level: z.string().nullish(),
				payment_lifespan_limit: numeric.nullish(),
				payment_lifespan_spent: numeric.nullish(),
				pre_expires_at: z.string().nullish(),
				categories: z.array(z.string()).nullish(),
				renewed: z.boolean().nullish(),
				renewal: z.boolean().nullish(),
				parent_card_summary: z
					.looseObject({
						id: reference.nullish(),
						last_digits: z.string().nullish(),
					})
					.nullish(),
				had_operation: z.boolean().nullish(),
				had_pin_operation: z.boolean().nullish(),
				card_design: z.string().nullish(),
				type_of_print: z.string().nullish(),
				upsold: z.boolean().nullish(),
				upsell: z.boolean().nullish(),
				discard_on: z.string().nullish(),
				reordered: z.boolean().nullish(),
				appearance: z
					.looseObject({
						assets: z
							.looseObject({
								front_large: z.string().nullish(),
								front_small: z.string().nullish(),
								front_small_wallet: z.string().nullish(),
							})
							.nullish(),
						theme: z.string().nullish(),
						gradient_hex_color: z.string().nullish(),
					})
					.nullish(),
				has_only_user_liftable_locks: z.boolean().nullish(),
			})
			.nullish(),
	}),
]);
const cardsUpdateOptionsOutput = z.looseObject({
	card: z
		.looseObject({
			id: reference.nullish(),
			nickname: z.string().nullish(),
			embossed_name: z.string().nullish(),
			status: z.string().nullish(),
			pin_set: z.boolean().nullish(),
			mask_pan: z.string().nullish(),
			exp_month: z.string().nullish(),
			exp_year: z.string().nullish(),
			last_activity_at: z.string().nullish(),
			last_digits: z.string().nullish(),
			ship_to_business: z.boolean().nullish(),
			atm_option: z.boolean().nullish(),
			nfc_option: z.boolean().nullish(),
			online_option: z.boolean().nullish(),
			foreign_option: z.boolean().nullish(),
			atm_monthly_limit: numeric.nullish(),
			atm_monthly_spent: numeric.nullish(),
			atm_daily_limit: numeric.nullish(),
			atm_daily_spent: numeric.nullish(),
			atm_daily_limit_option: z.boolean().nullish(),
			payment_monthly_limit: numeric.nullish(),
			payment_monthly_spent: numeric.nullish(),
			payment_daily_limit: numeric.nullish(),
			payment_daily_spent: numeric.nullish(),
			payment_daily_limit_option: z.boolean().nullish(),
			payment_transaction_limit: numeric.nullish(),
			payment_transaction_limit_option: z.boolean().nullish(),
			active_days: z.array(numeric).nullish(),
			holder_id: reference.nullish(),
			initiator_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			organization_id: reference.nullish(),
			updated_at: z.string().nullish(),
			created_at: z.string().nullish(),
			shipped_at: z.string().nullish(),
			card_type: z.string().nullish(),
			card_level: z.string().nullish(),
			payment_lifespan_limit: numeric.nullish(),
			payment_lifespan_spent: numeric.nullish(),
			pre_expires_at: z.string().nullish(),
			categories: z.array(z.string()).nullish(),
			renewed: z.boolean().nullish(),
			renewal: z.boolean().nullish(),
			parent_card_summary: z
				.looseObject({
					id: reference.nullish(),
					last_digits: z.string().nullish(),
				})
				.nullish(),
			had_operation: z.boolean().nullish(),
			had_pin_operation: z.boolean().nullish(),
			card_design: z.string().nullish(),
			type_of_print: z.string().nullish(),
			upsold: z.boolean().nullish(),
			upsell: z.boolean().nullish(),
			discard_on: z.string().nullish(),
			reordered: z.boolean().nullish(),
			appearance: z
				.looseObject({
					assets: z
						.looseObject({
							front_large: z.string().nullish(),
							front_small: z.string().nullish(),
							front_small_wallet: z.string().nullish(),
						})
						.nullish(),
					theme: z.string().nullish(),
					gradient_hex_color: z.string().nullish(),
				})
				.nullish(),
			has_only_user_liftable_locks: z.boolean().nullish(),
		})
		.nullish(),
});
const cardsUpdateRestrictionsOutput = z.looseObject({
	card: z
		.looseObject({
			id: reference.nullish(),
			nickname: z.string().nullish(),
			embossed_name: z.string().nullish(),
			status: z.string().nullish(),
			pin_set: z.boolean().nullish(),
			mask_pan: z.string().nullish(),
			exp_month: z.string().nullish(),
			exp_year: z.string().nullish(),
			last_activity_at: z.string().nullish(),
			last_digits: z.string().nullish(),
			ship_to_business: z.boolean().nullish(),
			atm_option: z.boolean().nullish(),
			nfc_option: z.boolean().nullish(),
			online_option: z.boolean().nullish(),
			foreign_option: z.boolean().nullish(),
			atm_monthly_limit: numeric.nullish(),
			atm_monthly_spent: numeric.nullish(),
			atm_daily_limit: numeric.nullish(),
			atm_daily_spent: numeric.nullish(),
			atm_daily_limit_option: z.boolean().nullish(),
			payment_monthly_limit: numeric.nullish(),
			payment_monthly_spent: numeric.nullish(),
			payment_daily_limit: numeric.nullish(),
			payment_daily_spent: numeric.nullish(),
			payment_daily_limit_option: z.boolean().nullish(),
			payment_transaction_limit: numeric.nullish(),
			payment_transaction_limit_option: z.boolean().nullish(),
			active_days: z.array(numeric).nullish(),
			holder_id: reference.nullish(),
			initiator_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			organization_id: reference.nullish(),
			updated_at: z.string().nullish(),
			created_at: z.string().nullish(),
			shipped_at: z.string().nullish(),
			card_type: z.string().nullish(),
			card_level: z.string().nullish(),
			payment_lifespan_limit: numeric.nullish(),
			payment_lifespan_spent: numeric.nullish(),
			pre_expires_at: z.string().nullish(),
			categories: z.array(z.string()).nullish(),
			renewed: z.boolean().nullish(),
			renewal: z.boolean().nullish(),
			parent_card_summary: z
				.looseObject({
					id: reference.nullish(),
					last_digits: z.string().nullish(),
				})
				.nullish(),
			had_operation: z.boolean().nullish(),
			had_pin_operation: z.boolean().nullish(),
			card_design: z.string().nullish(),
			type_of_print: z.string().nullish(),
			upsold: z.boolean().nullish(),
			upsell: z.boolean().nullish(),
			discard_on: z.string().nullish(),
			reordered: z.boolean().nullish(),
			appearance: z
				.looseObject({
					assets: z
						.looseObject({
							front_large: z.string().nullish(),
							front_small: z.string().nullish(),
							front_small_wallet: z.string().nullish(),
						})
						.nullish(),
					theme: z.string().nullish(),
					gradient_hex_color: z.string().nullish(),
				})
				.nullish(),
			has_only_user_liftable_locks: z.boolean().nullish(),
		})
		.nullish(),
});
const paymentLinksListOutput = z.looseObject({
	payment_links: z.array(
		z.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			expiration_date: z.string().nullish(),
			potential_payment_methods: z.array(z.string()).nullish(),
			amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			resource_type: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						type: z.string().nullish(),
						description: z.string().nullish(),
						quantity: numeric.nullish(),
						measure_unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						vat_rate: z.string().nullish(),
					}),
				)
				.nullish(),
			reusable: z.boolean().nullish(),
			invoice_id: reference.nullish(),
			invoice_number: z.string().nullish(),
			debitor_name: z.string().nullish(),
			created_at: z.string().nullish(),
			url: z.string().nullish(),
		}),
	),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const paymentLinksGetOutput = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
	expiration_date: z.string().nullish(),
	potential_payment_methods: z.array(z.string()),
	amount: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	resource_type: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
				quantity: numeric.nullish(),
				measure_unit: z.string().nullish(),
				unit_price: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				vat_rate: z.string().nullish(),
			}),
		)
		.nullish(),
	reusable: z.boolean().nullish(),
	invoice_id: reference.nullish(),
	invoice_number: z.string().nullish(),
	debitor_name: z.string().nullish(),
	created_at: z.string().nullish(),
	url: z.string().nullish(),
});
const paymentLinksListPaymentsOutput = z.looseObject({
	payments: z.array(
		z.looseObject({
			id: reference.nullish(),
			amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			payment_method: z.string().nullish(),
			paid_at: z.string().nullish(),
			debitor_email: z.string().nullish(),
		}),
	),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const paymentLinksListMethodsOutput = z.looseObject({
	payment_link_payment_methods: z.array(
		z.looseObject({
			name: z.string().nullish(),
			enabled: z.boolean().nullish(),
		}),
	),
});
const paymentLinksGetStatusOutput = z.looseObject({
	status: z.string().nullish(),
	bank_account_id: reference.nullish(),
});
const paymentLinksCreateOutput = z.looseObject({
	payment_link: z
		.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			expiration_date: z.string().nullish(),
			potential_payment_methods: z.array(z.string()).nullish(),
			amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			resource_type: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						type: z.string().nullish(),
						description: z.string().nullish(),
						quantity: numeric.nullish(),
						measure_unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						vat_rate: z.string().nullish(),
					}),
				)
				.nullish(),
			reusable: z.boolean().nullish(),
			invoice_id: reference.nullish(),
			invoice_number: z.string().nullish(),
			debitor_name: z.string().nullish(),
			created_at: z.string().nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
});
const paymentLinksDeactivateOutput = z.looseObject({
	id: reference.nullish(),
	status: z.string().nullish(),
	expiration_date: z.string().nullish(),
	potential_payment_methods: z.array(z.string()),
	amount: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	resource_type: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				title: z.string().nullish(),
				type: z.string().nullish(),
				description: z.string().nullish(),
				quantity: numeric.nullish(),
				measure_unit: z.string().nullish(),
				unit_price: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				vat_rate: z.string().nullish(),
			}),
		)
		.nullish(),
	reusable: z.boolean().nullish(),
	invoice_id: reference.nullish(),
	invoice_number: z.string().nullish(),
	debitor_name: z.string().nullish(),
	created_at: z.string().nullish(),
	url: z.string().nullish(),
});
const terminalsListOutput = z.looseObject({
	terminals: z.array(
		z.looseObject({
			id: reference.nullish(),
			poi_id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const terminalsGetPaymentOutput = z.looseObject({
	terminal_payment: z
		.looseObject({
			id: reference.nullish(),
			terminal_id: reference.nullish(),
			poi_id: reference.nullish(),
			amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			status: z.string().nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			authorized_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			tip_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			payment_method: z.string().nullish(),
			card_summary: z.string().nullish(),
			failure_reason: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			authorized_at: z.string().nullish(),
		})
		.nullish(),
});
const terminalsCreatePaymentOutput = z.looseObject({
	terminal_payment: z
		.looseObject({
			id: reference.nullish(),
			terminal_id: reference.nullish(),
			amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			metadata: z.record(z.string(), z.json()).nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
});
const directDebitMandatesListOutput = z.looseObject({
	direct_debit_mandates: z.array(
		z.looseObject({
			id: reference.nullish(),
			unique_mandate_reference: z.string().nullish(),
			client_id: reference.nullish(),
			status: z.string().nullish(),
			is_cancelable: z.boolean().nullish(),
			mandate_signature_date: z.string().nullish(),
			schedule_type: z.string().nullish(),
			notify_client: z.boolean().nullish(),
			payment_info: z
				.looseObject({
					first_payment: z
						.looseObject({
							collection_date: z.string().nullish(),
							amount: z
								.looseObject({
									value: z.string().nullish(),
									currency: z.string().nullish(),
								})
								.nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
					notify_client: z.boolean().nullish(),
					schedule_type: z.string().nullish(),
					schedule_custom_interval: numeric.nullish(),
					schedule_custom_unit: z.string().nullish(),
					schedule_total_collection_count: numeric.nullish(),
				})
				.nullish(),
			sign_url: z.string().nullish(),
			iban: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
	),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const directDebitMandatesGetOutput = z.looseObject({
	direct_debit_mandate: z
		.looseObject({
			id: reference.nullish(),
			unique_mandate_reference: z.string().nullish(),
			client_id: reference.nullish(),
			status: z.string().nullish(),
			is_cancelable: z.boolean().nullish(),
			mandate_signature_date: z.string().nullish(),
			schedule_type: z.string().nullish(),
			notify_client: z.boolean().nullish(),
			payment_info: z
				.looseObject({
					first_payment: z
						.looseObject({
							collection_date: z.string().nullish(),
							amount: z
								.looseObject({
									value: z.string().nullish(),
									currency: z.string().nullish(),
								})
								.nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
					notify_client: z.boolean().nullish(),
					schedule_type: z.string().nullish(),
					schedule_custom_interval: numeric.nullish(),
					schedule_custom_unit: z.string().nullish(),
					schedule_total_collection_count: numeric.nullish(),
				})
				.nullish(),
			sign_url: z.string().nullish(),
			iban: z.string().nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
});
const directDebitMandatesRevealSignUrlOutput = z.looseObject({
	direct_debit_mandate: z
		.looseObject({
			id: reference.nullish(),
			unique_mandate_reference: z.string().nullish(),
			client_id: reference.nullish(),
			status: z.string().nullish(),
			is_cancelable: z.boolean().nullish(),
			mandate_signature_date: z.string().nullish(),
			schedule_type: z.string().nullish(),
			notify_client: z.boolean().nullish(),
			payment_info: z
				.looseObject({
					first_payment: z
						.looseObject({
							collection_date: z.string().nullish(),
							amount: z
								.looseObject({
									value: z.string().nullish(),
									currency: z.string().nullish(),
								})
								.nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
					notify_client: z.boolean().nullish(),
					schedule_type: z.string().nullish(),
					schedule_custom_interval: numeric.nullish(),
					schedule_custom_unit: z.string().nullish(),
					schedule_total_collection_count: numeric.nullish(),
				})
				.nullish(),
			sign_url: z.string().nullish(),
			iban: z.string().nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
});
const directDebitMandatesCreateOutput = z.looseObject({
	direct_debit_mandate: z
		.looseObject({
			id: reference.nullish(),
			unique_mandate_reference: z.string().nullish(),
			client_id: reference.nullish(),
			status: z.string().nullish(),
			is_cancelable: z.boolean().nullish(),
			mandate_signature_date: z.string().nullish(),
			schedule_type: z.string().nullish(),
			notify_client: z.boolean().nullish(),
			payment_info: z
				.looseObject({
					first_payment: z
						.looseObject({
							collection_date: z.string().nullish(),
							amount: z
								.looseObject({
									value: z.string().nullish(),
									currency: z.string().nullish(),
								})
								.nullish(),
							reference: z.string().nullish(),
						})
						.nullish(),
					notify_client: z.boolean().nullish(),
					schedule_type: z.string().nullish(),
					schedule_custom_interval: numeric.nullish(),
					schedule_custom_unit: z.string().nullish(),
					schedule_total_collection_count: numeric.nullish(),
				})
				.nullish(),
			sign_url: z.string().nullish(),
			iban: z.string().nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
});
const directDebitMandatesCancelOutput = z.looseObject({}).nullable();
const directDebitSubscriptionsListOutput = z.looseObject({
	direct_debit_subscriptions: z.array(
		z.looseObject({
			id: reference.nullish(),
			direct_debit_mandate_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			initial_collection_date: z.string().nullish(),
			amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			reference: z.string().nullish(),
			status: z.string().nullish(),
			schedule_type: z.string().nullish(),
			schedule_custom_interval: numeric.nullish(),
			schedule_custom_unit: z.string().nullish(),
			schedule_total_collection_count: numeric.nullish(),
			schedule_next_collection_date: z.string().nullish(),
			schedule_end_date: z.string().nullish(),
			notify_client: z.boolean().nullish(),
			sign_url: z.string().nullish(),
			created_at: z.string().nullish(),
		}),
	),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const directDebitSubscriptionsGetOutput = z.looseObject({
	direct_debit_subscription: z
		.looseObject({
			id: reference.nullish(),
			direct_debit_mandate_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			initial_collection_date: z.string().nullish(),
			amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			reference: z.string().nullish(),
			status: z.string().nullish(),
			schedule_type: z.string().nullish(),
			schedule_custom_interval: numeric.nullish(),
			schedule_custom_unit: z.string().nullish(),
			schedule_total_collection_count: numeric.nullish(),
			schedule_next_collection_date: z.string().nullish(),
			schedule_end_date: z.string().nullish(),
			notify_client: z.boolean().nullish(),
			sign_url: z.string().nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
});
const directDebitSubscriptionsCreateOutput = z.looseObject({
	direct_debit_subscription: z
		.looseObject({
			id: reference.nullish(),
			direct_debit_mandate_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			initial_collection_date: z.string().nullish(),
			amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			reference: z.string().nullish(),
			status: z.string().nullish(),
			schedule_type: z.string().nullish(),
			schedule_custom_interval: numeric.nullish(),
			schedule_custom_unit: z.string().nullish(),
			schedule_total_collection_count: numeric.nullish(),
			schedule_next_collection_date: z.string().nullish(),
			schedule_end_date: z.string().nullish(),
			notify_client: z.boolean().nullish(),
			sign_url: z.string().nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
});
const directDebitSubscriptionsCancelOutput = z.looseObject({
	direct_debit_subscription: z
		.looseObject({
			id: reference.nullish(),
			direct_debit_mandate_id: reference.nullish(),
			bank_account_id: reference.nullish(),
			initial_collection_date: z.string().nullish(),
			amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			reference: z.string().nullish(),
			status: z.string().nullish(),
			schedule_type: z.string().nullish(),
			schedule_custom_interval: numeric.nullish(),
			schedule_custom_unit: z.string().nullish(),
			schedule_total_collection_count: numeric.nullish(),
			schedule_next_collection_date: z.string().nullish(),
			schedule_end_date: z.string().nullish(),
			notify_client: z.boolean().nullish(),
			sign_url: z.string().nullish(),
			created_at: z.string().nullish(),
		})
		.nullish(),
});
const directDebitCollectionsListOutput = z.looseObject({
	direct_debit_collections: z.array(
		z.looseObject({
			id: reference.nullish(),
			direct_debit_subscription_id: reference.nullish(),
			amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			collection_date: z.string().nullish(),
			reference: z.string().nullish(),
			status: z.string().nullish(),
			status_reason: z.string().nullish(),
			status_reason_code: z.string().nullish(),
			status_reason_group: z.string().nullish(),
			unique_mandate_reference: z.string().nullish(),
		}),
	),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const directDebitCollectionsGetOutput = z.looseObject({
	direct_debit_collection: z
		.looseObject({
			id: reference.nullish(),
			direct_debit_subscription_id: reference.nullish(),
			amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			collection_date: z.string().nullish(),
			reference: z.string().nullish(),
			status: z.string().nullish(),
			status_reason: z.string().nullish(),
			status_reason_code: z.string().nullish(),
			status_reason_group: z.string().nullish(),
			unique_mandate_reference: z.string().nullish(),
		})
		.nullish(),
});
const clientsListOutput = z.looseObject({
	clients: z
		.array(
			z.union([
				z.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					phone_number: z.string().nullish(),
					phone: z
						.looseObject({
							country_code: z.string().nullish(),
							number: z.string().nullish(),
						})
						.nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					extra_emails: z.array(z.string()).nullish(),
					currency: z.string().nullish(),
					e_invoicing_address: z.string().nullish(),
					e_invoicing_reachable: z.boolean().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					recipient_code: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					locale: z.string().nullish(),
				}),
				z.looseObject({
					id: reference.nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					phone_number: z.string().nullish(),
					phone: z
						.looseObject({
							country_code: z.string().nullish(),
							number: z.string().nullish(),
						})
						.nullish(),
					kind: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					extra_emails: z.array(z.string()).nullish(),
					currency: z.string().nullish(),
					e_invoicing_address: z.string().nullish(),
					e_invoicing_reachable: z.boolean().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					recipient_code: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					locale: z.string().nullish(),
				}),
			]),
		)
		.nullish(),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			previous_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const clientsGetOutput = z.looseObject({
	client: z
		.union([
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				phone_number: z.string().nullish(),
				phone: z
					.looseObject({
						country_code: z.string().nullish(),
						number: z.string().nullish(),
					})
					.nullish(),
				kind: z.string().nullish(),
				type: z.string().nullish(),
				email: z.string().nullish(),
				extra_emails: z.array(z.string()).nullish(),
				currency: z.string().nullish(),
				e_invoicing_address: z.string().nullish(),
				e_invoicing_reachable: z.boolean().nullish(),
				vat_number: z.string().nullish(),
				tax_identification_number: z.string().nullish(),
				address: z.string().nullish(),
				city: z.string().nullish(),
				zip_code: z.string().nullish(),
				province_code: z.string().nullish(),
				country_code: z.string().nullish(),
				billing_address: z
					.looseObject({
						street_address: z.string().nullish(),
						city: z.string().nullish(),
						zip_code: z.string().nullish(),
						province_code: z.string().nullish(),
						country_code: z.string().nullish(),
					})
					.nullish(),
				delivery_address: z
					.looseObject({
						street_address: z.string().nullish(),
						city: z.string().nullish(),
						zip_code: z.string().nullish(),
						province_code: z.string().nullish(),
						country_code: z.string().nullish(),
					})
					.nullish(),
				recipient_code: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				locale: z.string().nullish(),
			}),
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				phone_number: z.string().nullish(),
				phone: z
					.looseObject({
						country_code: z.string().nullish(),
						number: z.string().nullish(),
					})
					.nullish(),
				kind: z.string().nullish(),
				type: z.string().nullish(),
				email: z.string().nullish(),
				extra_emails: z.array(z.string()).nullish(),
				currency: z.string().nullish(),
				e_invoicing_address: z.string().nullish(),
				e_invoicing_reachable: z.boolean().nullish(),
				vat_number: z.string().nullish(),
				tax_identification_number: z.string().nullish(),
				address: z.string().nullish(),
				city: z.string().nullish(),
				zip_code: z.string().nullish(),
				province_code: z.string().nullish(),
				country_code: z.string().nullish(),
				billing_address: z
					.looseObject({
						street_address: z.string().nullish(),
						city: z.string().nullish(),
						zip_code: z.string().nullish(),
						province_code: z.string().nullish(),
						country_code: z.string().nullish(),
					})
					.nullish(),
				delivery_address: z
					.looseObject({
						street_address: z.string().nullish(),
						city: z.string().nullish(),
						zip_code: z.string().nullish(),
						province_code: z.string().nullish(),
						country_code: z.string().nullish(),
					})
					.nullish(),
				recipient_code: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				locale: z.string().nullish(),
			}),
		])
		.nullish(),
});
const clientsCreateOutput = z.looseObject({
	client: z
		.union([
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				phone_number: z.string().nullish(),
				phone: z
					.looseObject({
						country_code: z.string().nullish(),
						number: z.string().nullish(),
					})
					.nullish(),
				kind: z.string().nullish(),
				type: z.string().nullish(),
				email: z.string().nullish(),
				extra_emails: z.array(z.string()).nullish(),
				currency: z.string().nullish(),
				e_invoicing_address: z.string().nullish(),
				e_invoicing_reachable: z.boolean().nullish(),
				vat_number: z.string().nullish(),
				tax_identification_number: z.string().nullish(),
				address: z.string().nullish(),
				city: z.string().nullish(),
				zip_code: z.string().nullish(),
				province_code: z.string().nullish(),
				country_code: z.string().nullish(),
				billing_address: z
					.looseObject({
						street_address: z.string().nullish(),
						city: z.string().nullish(),
						zip_code: z.string().nullish(),
						province_code: z.string().nullish(),
						country_code: z.string().nullish(),
					})
					.nullish(),
				delivery_address: z
					.looseObject({
						street_address: z.string().nullish(),
						city: z.string().nullish(),
						zip_code: z.string().nullish(),
						province_code: z.string().nullish(),
						country_code: z.string().nullish(),
					})
					.nullish(),
				recipient_code: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				locale: z.string().nullish(),
			}),
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				phone_number: z.string().nullish(),
				phone: z
					.looseObject({
						country_code: z.string().nullish(),
						number: z.string().nullish(),
					})
					.nullish(),
				kind: z.string().nullish(),
				type: z.string().nullish(),
				email: z.string().nullish(),
				extra_emails: z.array(z.string()).nullish(),
				currency: z.string().nullish(),
				e_invoicing_address: z.string().nullish(),
				e_invoicing_reachable: z.boolean().nullish(),
				vat_number: z.string().nullish(),
				tax_identification_number: z.string().nullish(),
				address: z.string().nullish(),
				city: z.string().nullish(),
				zip_code: z.string().nullish(),
				province_code: z.string().nullish(),
				country_code: z.string().nullish(),
				billing_address: z
					.looseObject({
						street_address: z.string().nullish(),
						city: z.string().nullish(),
						zip_code: z.string().nullish(),
						province_code: z.string().nullish(),
						country_code: z.string().nullish(),
					})
					.nullish(),
				delivery_address: z
					.looseObject({
						street_address: z.string().nullish(),
						city: z.string().nullish(),
						zip_code: z.string().nullish(),
						province_code: z.string().nullish(),
						country_code: z.string().nullish(),
					})
					.nullish(),
				recipient_code: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				locale: z.string().nullish(),
			}),
		])
		.nullish(),
});
const clientsUpdateOutput = z.looseObject({
	client: z
		.union([
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				phone_number: z.string().nullish(),
				phone: z
					.looseObject({
						country_code: z.string().nullish(),
						number: z.string().nullish(),
					})
					.nullish(),
				kind: z.string().nullish(),
				type: z.string().nullish(),
				email: z.string().nullish(),
				extra_emails: z.array(z.string()).nullish(),
				currency: z.string().nullish(),
				e_invoicing_address: z.string().nullish(),
				e_invoicing_reachable: z.boolean().nullish(),
				vat_number: z.string().nullish(),
				tax_identification_number: z.string().nullish(),
				address: z.string().nullish(),
				city: z.string().nullish(),
				zip_code: z.string().nullish(),
				province_code: z.string().nullish(),
				country_code: z.string().nullish(),
				billing_address: z
					.looseObject({
						street_address: z.string().nullish(),
						city: z.string().nullish(),
						zip_code: z.string().nullish(),
						province_code: z.string().nullish(),
						country_code: z.string().nullish(),
					})
					.nullish(),
				delivery_address: z
					.looseObject({
						street_address: z.string().nullish(),
						city: z.string().nullish(),
						zip_code: z.string().nullish(),
						province_code: z.string().nullish(),
						country_code: z.string().nullish(),
					})
					.nullish(),
				recipient_code: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				locale: z.string().nullish(),
			}),
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				phone_number: z.string().nullish(),
				phone: z
					.looseObject({
						country_code: z.string().nullish(),
						number: z.string().nullish(),
					})
					.nullish(),
				kind: z.string().nullish(),
				type: z.string().nullish(),
				email: z.string().nullish(),
				extra_emails: z.array(z.string()).nullish(),
				currency: z.string().nullish(),
				e_invoicing_address: z.string().nullish(),
				e_invoicing_reachable: z.boolean().nullish(),
				vat_number: z.string().nullish(),
				tax_identification_number: z.string().nullish(),
				address: z.string().nullish(),
				city: z.string().nullish(),
				zip_code: z.string().nullish(),
				province_code: z.string().nullish(),
				country_code: z.string().nullish(),
				billing_address: z
					.looseObject({
						street_address: z.string().nullish(),
						city: z.string().nullish(),
						zip_code: z.string().nullish(),
						province_code: z.string().nullish(),
						country_code: z.string().nullish(),
					})
					.nullish(),
				delivery_address: z
					.looseObject({
						street_address: z.string().nullish(),
						city: z.string().nullish(),
						zip_code: z.string().nullish(),
						province_code: z.string().nullish(),
						country_code: z.string().nullish(),
					})
					.nullish(),
				recipient_code: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				locale: z.string().nullish(),
			}),
		])
		.nullish(),
});
const clientsDeleteOutput = z.null();
const productsListOutput = z.looseObject({
	products: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				title: z.string().nullish(),
				description: z.string().nullish(),
				internal_note: z.string().nullish(),
				type: z.string().nullish(),
				unit_price: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				vat_rate: z.string().nullish(),
				unit: z.string().nullish(),
				vat_exemption_code: z.string().nullish(),
				links: z
					.array(
						z.looseObject({
							title: z.string().nullish(),
							url: z.string().nullish(),
						}),
					)
					.nullish(),
				organization_id: reference.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			previous_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const productsGetOutput = z.looseObject({
	product: z
		.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			internal_note: z.string().nullish(),
			type: z.string().nullish(),
			unit_price: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_rate: z.string().nullish(),
			unit: z.string().nullish(),
			vat_exemption_code: z.string().nullish(),
			links: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						url: z.string().nullish(),
					}),
				)
				.nullish(),
			organization_id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const productsCreateOutput = z.looseObject({
	product: z
		.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			internal_note: z.string().nullish(),
			type: z.string().nullish(),
			unit_price: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_rate: z.string().nullish(),
			unit: z.string().nullish(),
			vat_exemption_code: z.string().nullish(),
			links: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						url: z.string().nullish(),
					}),
				)
				.nullish(),
			organization_id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const productsDeleteOutput = z.null();
const clientInvoicesListOutput = z.looseObject({
	client_invoices: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				organization_id: reference.nullish(),
				attachment_id: reference.nullish(),
				number: z.string().nullish(),
				purchase_order: z.string().nullish(),
				project_reference: z.string().nullish(),
				contract_reference: z.string().nullish(),
				status: z.string().nullish(),
				invoice_url: z.string().nullish(),
				contact_email: z.string().nullish(),
				terms_and_conditions: z.string().nullish(),
				discount_conditions: z.string().nullish(),
				late_payment_penalties: z.string().nullish(),
				legal_fixed_compensation: z.string().nullish(),
				header: z.string().nullish(),
				footer: z.string().nullish(),
				currency: z.string().nullish(),
				discount: z
					.looseObject({
						type: z.string().nullish(),
						value: z.string().nullish(),
						amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				total_amount: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				total_amount_cents: numeric.nullish(),
				vat_amount: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				vat_amount_cents: numeric.nullish(),
				issue_date: z.string().nullish(),
				due_date: z.string().nullish(),
				expected_date: z
					.looseObject({
						date: z.string().nullish(),
						source: z.string().nullish(),
						client_average_delay_days: numeric.nullish(),
					})
					.nullish(),
				performance_date: z.string().nullish(),
				performance_start_date: z.string().nullish(),
				performance_end_date: z.string().nullish(),
				created_at: z.string().nullish(),
				finalized_at: z.string().nullish(),
				paid_at: z.string().nullish(),
				amount_paid: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				stamp_duty_amount: z.string().nullish(),
				items: z
					.array(
						z.looseObject({
							title: z.string().nullish(),
							description: z.string().nullish(),
							quantity: z.string().nullish(),
							unit: z.string().nullish(),
							unit_price: z
								.looseObject({
									value: z.string().nullish(),
									currency: z.string().nullish(),
								})
								.nullish(),
							unit_price_cents: numeric.nullish(),
							vat_rate: z.string().nullish(),
							vat_exemption_reason: z.string().nullish(),
							discount: z
								.looseObject({
									type: z.string().nullish(),
									value: z.string().nullish(),
									amount: z
										.looseObject({
											value: z.string().nullish(),
											currency: z.string().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							total_vat: z
								.looseObject({
									value: z.string().nullish(),
									currency: z.string().nullish(),
								})
								.nullish(),
							total_vat_cents: numeric.nullish(),
							total_amount: z
								.looseObject({
									value: z.string().nullish(),
									currency: z.string().nullish(),
								})
								.nullish(),
							total_amount_cents: numeric.nullish(),
							subtotal: z
								.looseObject({
									value: z.string().nullish(),
									currency: z.string().nullish(),
								})
								.nullish(),
							subtotal_cents: numeric.nullish(),
						}),
					)
					.nullish(),
				client: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						first_name: z.string().nullish(),
						last_name: z.string().nullish(),
						type: z.string().nullish(),
						email: z.string().nullish(),
						vat_number: z.string().nullish(),
						tax_identification_number: z.string().nullish(),
						address: z.string().nullish(),
						city: z.string().nullish(),
						zip_code: z.string().nullish(),
						province_code: z.string().nullish(),
						country_code: z.string().nullish(),
						recipient_code: z.string().nullish(),
						locale: z.string().nullish(),
						billing_address: z
							.looseObject({
								street_address: z.string().nullish(),
								city: z.string().nullish(),
								zip_code: z.string().nullish(),
								province_code: z.string().nullish(),
								country_code: z.string().nullish(),
							})
							.nullish(),
						delivery_address: z
							.looseObject({
								street_address: z.string().nullish(),
								city: z.string().nullish(),
								zip_code: z.string().nullish(),
								province_code: z.string().nullish(),
								country_code: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				payment_methods: z
					.array(
						z.looseObject({
							beneficiary_name: z.string().nullish(),
							bic: z.string().nullish(),
							iban: z.string().nullish(),
							type: z.string().nullish(),
							mandate_id: reference.nullish(),
							subscription_id: reference.nullish(),
						}),
					)
					.nullish(),
				credit_notes_ids: z.array(reference).nullish(),
				organization: z
					.looseObject({
						id: reference.nullish(),
						legal_name: z.string().nullish(),
						legal_number: z.string().nullish(),
						legal_country: z.string().nullish(),
						address_line_1: z.string().nullish(),
						address_line_2: z.string().nullish(),
						address_zipcode: z.string().nullish(),
						address_city: z.string().nullish(),
						address_country: z.string().nullish(),
						company_leadership: z.string().nullish(),
						district_court: z.string().nullish(),
						commercial_register_number: z.string().nullish(),
						vat_number: z.string().nullish(),
						tax_number: z.string().nullish(),
						legal_capital_share: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						transaction_type: z.string().nullish(),
						vat_payment_condition: z.string().nullish(),
					})
					.nullish(),
				einvoicing_status: z.string().nullish(),
				welfare_fund: z
					.looseObject({
						type: z.string().nullish(),
						rate: z.string().nullish(),
					})
					.nullish(),
				withholding_tax: z
					.looseObject({
						reason: z.string().nullish(),
						rate: z.string().nullish(),
						payment_reason: z.string().nullish(),
						amount: z.string().nullish(),
					})
					.nullish(),
				payment_reporting: z
					.looseObject({
						conditions: z.string().nullish(),
						method: z.string().nullish(),
					})
					.nullish(),
				quote_id: reference.nullish(),
				invoice_type: z.string().nullish(),
				einvoicing_lifecycle_events: z
					.array(
						z.looseObject({
							status_code: numeric.nullish(),
							reason: z.string().nullish(),
							reason_message: z.string().nullish(),
							timestamp: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			previous_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const clientInvoicesGetOutput = z.looseObject({
	client_invoice: z
		.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			attachment_id: reference.nullish(),
			number: z.string().nullish(),
			purchase_order: z.string().nullish(),
			project_reference: z.string().nullish(),
			contract_reference: z.string().nullish(),
			status: z.string().nullish(),
			invoice_url: z.string().nullish(),
			contact_email: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			discount_conditions: z.string().nullish(),
			late_payment_penalties: z.string().nullish(),
			legal_fixed_compensation: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
					amount: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			expected_date: z
				.looseObject({
					date: z.string().nullish(),
					source: z.string().nullish(),
					client_average_delay_days: numeric.nullish(),
				})
				.nullish(),
			performance_date: z.string().nullish(),
			performance_start_date: z.string().nullish(),
			performance_end_date: z.string().nullish(),
			created_at: z.string().nullish(),
			finalized_at: z.string().nullish(),
			paid_at: z.string().nullish(),
			amount_paid: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			payment_methods: z
				.array(
					z.looseObject({
						beneficiary_name: z.string().nullish(),
						bic: z.string().nullish(),
						iban: z.string().nullish(),
						type: z.string().nullish(),
						mandate_id: reference.nullish(),
						subscription_id: reference.nullish(),
					}),
				)
				.nullish(),
			credit_notes_ids: z.array(reference).nullish(),
			organization: z
				.looseObject({
					id: reference.nullish(),
					legal_name: z.string().nullish(),
					legal_number: z.string().nullish(),
					legal_country: z.string().nullish(),
					address_line_1: z.string().nullish(),
					address_line_2: z.string().nullish(),
					address_zipcode: z.string().nullish(),
					address_city: z.string().nullish(),
					address_country: z.string().nullish(),
					company_leadership: z.string().nullish(),
					district_court: z.string().nullish(),
					commercial_register_number: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_number: z.string().nullish(),
					legal_capital_share: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					transaction_type: z.string().nullish(),
					vat_payment_condition: z.string().nullish(),
				})
				.nullish(),
			einvoicing_status: z.string().nullish(),
			welfare_fund: z
				.looseObject({ type: z.string().nullish(), rate: z.string().nullish() })
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					payment_reason: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			payment_reporting: z
				.looseObject({
					conditions: z.string().nullish(),
					method: z.string().nullish(),
				})
				.nullish(),
			quote_id: reference.nullish(),
			invoice_type: z.string().nullish(),
			einvoicing_lifecycle_events: z
				.array(
					z.looseObject({
						status_code: numeric.nullish(),
						reason: z.string().nullish(),
						reason_message: z.string().nullish(),
						timestamp: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const clientInvoicesRevealUrlOutput = z.looseObject({
	client_invoice: z
		.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			attachment_id: reference.nullish(),
			number: z.string().nullish(),
			purchase_order: z.string().nullish(),
			project_reference: z.string().nullish(),
			contract_reference: z.string().nullish(),
			status: z.string().nullish(),
			invoice_url: z.string().nullish(),
			contact_email: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			discount_conditions: z.string().nullish(),
			late_payment_penalties: z.string().nullish(),
			legal_fixed_compensation: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
					amount: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			expected_date: z
				.looseObject({
					date: z.string().nullish(),
					source: z.string().nullish(),
					client_average_delay_days: numeric.nullish(),
				})
				.nullish(),
			performance_date: z.string().nullish(),
			performance_start_date: z.string().nullish(),
			performance_end_date: z.string().nullish(),
			created_at: z.string().nullish(),
			finalized_at: z.string().nullish(),
			paid_at: z.string().nullish(),
			amount_paid: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			payment_methods: z
				.array(
					z.looseObject({
						beneficiary_name: z.string().nullish(),
						bic: z.string().nullish(),
						iban: z.string().nullish(),
						type: z.string().nullish(),
						mandate_id: reference.nullish(),
						subscription_id: reference.nullish(),
					}),
				)
				.nullish(),
			credit_notes_ids: z.array(reference).nullish(),
			organization: z
				.looseObject({
					id: reference.nullish(),
					legal_name: z.string().nullish(),
					legal_number: z.string().nullish(),
					legal_country: z.string().nullish(),
					address_line_1: z.string().nullish(),
					address_line_2: z.string().nullish(),
					address_zipcode: z.string().nullish(),
					address_city: z.string().nullish(),
					address_country: z.string().nullish(),
					company_leadership: z.string().nullish(),
					district_court: z.string().nullish(),
					commercial_register_number: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_number: z.string().nullish(),
					legal_capital_share: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					transaction_type: z.string().nullish(),
					vat_payment_condition: z.string().nullish(),
				})
				.nullish(),
			einvoicing_status: z.string().nullish(),
			welfare_fund: z
				.looseObject({ type: z.string().nullish(), rate: z.string().nullish() })
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					payment_reason: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			payment_reporting: z
				.looseObject({
					conditions: z.string().nullish(),
					method: z.string().nullish(),
				})
				.nullish(),
			quote_id: reference.nullish(),
			invoice_type: z.string().nullish(),
			einvoicing_lifecycle_events: z
				.array(
					z.looseObject({
						status_code: numeric.nullish(),
						reason: z.string().nullish(),
						reason_message: z.string().nullish(),
						timestamp: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const clientInvoicesCreateDraftOutput = z.looseObject({
	client_invoice: z
		.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			attachment_id: reference.nullish(),
			number: z.string().nullish(),
			purchase_order: z.string().nullish(),
			project_reference: z.string().nullish(),
			contract_reference: z.string().nullish(),
			status: z.string().nullish(),
			invoice_url: z.string().nullish(),
			contact_email: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			discount_conditions: z.string().nullish(),
			late_payment_penalties: z.string().nullish(),
			legal_fixed_compensation: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
					amount: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			expected_date: z
				.looseObject({
					date: z.string().nullish(),
					source: z.string().nullish(),
					client_average_delay_days: numeric.nullish(),
				})
				.nullish(),
			performance_date: z.string().nullish(),
			performance_start_date: z.string().nullish(),
			performance_end_date: z.string().nullish(),
			created_at: z.string().nullish(),
			finalized_at: z.string().nullish(),
			paid_at: z.string().nullish(),
			amount_paid: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			payment_methods: z
				.array(
					z.looseObject({
						beneficiary_name: z.string().nullish(),
						bic: z.string().nullish(),
						iban: z.string().nullish(),
						type: z.string().nullish(),
						mandate_id: reference.nullish(),
						subscription_id: reference.nullish(),
					}),
				)
				.nullish(),
			credit_notes_ids: z.array(reference).nullish(),
			organization: z
				.looseObject({
					id: reference.nullish(),
					legal_name: z.string().nullish(),
					legal_number: z.string().nullish(),
					legal_country: z.string().nullish(),
					address_line_1: z.string().nullish(),
					address_line_2: z.string().nullish(),
					address_zipcode: z.string().nullish(),
					address_city: z.string().nullish(),
					address_country: z.string().nullish(),
					company_leadership: z.string().nullish(),
					district_court: z.string().nullish(),
					commercial_register_number: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_number: z.string().nullish(),
					legal_capital_share: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					transaction_type: z.string().nullish(),
					vat_payment_condition: z.string().nullish(),
				})
				.nullish(),
			einvoicing_status: z.string().nullish(),
			welfare_fund: z
				.looseObject({ type: z.string().nullish(), rate: z.string().nullish() })
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					payment_reason: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			payment_reporting: z
				.looseObject({
					conditions: z.string().nullish(),
					method: z.string().nullish(),
				})
				.nullish(),
			quote_id: reference.nullish(),
			invoice_type: z.string().nullish(),
			einvoicing_lifecycle_events: z
				.array(
					z.looseObject({
						status_code: numeric.nullish(),
						reason: z.string().nullish(),
						reason_message: z.string().nullish(),
						timestamp: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const clientInvoicesIssueOutput = z.looseObject({
	client_invoice: z
		.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			attachment_id: reference.nullish(),
			number: z.string().nullish(),
			purchase_order: z.string().nullish(),
			project_reference: z.string().nullish(),
			contract_reference: z.string().nullish(),
			status: z.string().nullish(),
			invoice_url: z.string().nullish(),
			contact_email: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			discount_conditions: z.string().nullish(),
			late_payment_penalties: z.string().nullish(),
			legal_fixed_compensation: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
					amount: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			expected_date: z
				.looseObject({
					date: z.string().nullish(),
					source: z.string().nullish(),
					client_average_delay_days: numeric.nullish(),
				})
				.nullish(),
			performance_date: z.string().nullish(),
			performance_start_date: z.string().nullish(),
			performance_end_date: z.string().nullish(),
			created_at: z.string().nullish(),
			finalized_at: z.string().nullish(),
			paid_at: z.string().nullish(),
			amount_paid: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			payment_methods: z
				.array(
					z.looseObject({
						beneficiary_name: z.string().nullish(),
						bic: z.string().nullish(),
						iban: z.string().nullish(),
						type: z.string().nullish(),
						mandate_id: reference.nullish(),
						subscription_id: reference.nullish(),
					}),
				)
				.nullish(),
			credit_notes_ids: z.array(reference).nullish(),
			organization: z
				.looseObject({
					id: reference.nullish(),
					legal_name: z.string().nullish(),
					legal_number: z.string().nullish(),
					legal_country: z.string().nullish(),
					address_line_1: z.string().nullish(),
					address_line_2: z.string().nullish(),
					address_zipcode: z.string().nullish(),
					address_city: z.string().nullish(),
					address_country: z.string().nullish(),
					company_leadership: z.string().nullish(),
					district_court: z.string().nullish(),
					commercial_register_number: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_number: z.string().nullish(),
					legal_capital_share: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					transaction_type: z.string().nullish(),
					vat_payment_condition: z.string().nullish(),
				})
				.nullish(),
			einvoicing_status: z.string().nullish(),
			welfare_fund: z
				.looseObject({ type: z.string().nullish(), rate: z.string().nullish() })
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					payment_reason: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			payment_reporting: z
				.looseObject({
					conditions: z.string().nullish(),
					method: z.string().nullish(),
				})
				.nullish(),
			quote_id: reference.nullish(),
			invoice_type: z.string().nullish(),
			einvoicing_lifecycle_events: z
				.array(
					z.looseObject({
						status_code: numeric.nullish(),
						reason: z.string().nullish(),
						reason_message: z.string().nullish(),
						timestamp: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const clientInvoicesUpdateDraftOutput = z.looseObject({
	client_invoice: z
		.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			attachment_id: reference.nullish(),
			number: z.string().nullish(),
			purchase_order: z.string().nullish(),
			project_reference: z.string().nullish(),
			contract_reference: z.string().nullish(),
			status: z.string().nullish(),
			invoice_url: z.string().nullish(),
			contact_email: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			discount_conditions: z.string().nullish(),
			late_payment_penalties: z.string().nullish(),
			legal_fixed_compensation: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
					amount: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			expected_date: z
				.looseObject({
					date: z.string().nullish(),
					source: z.string().nullish(),
					client_average_delay_days: numeric.nullish(),
				})
				.nullish(),
			performance_date: z.string().nullish(),
			performance_start_date: z.string().nullish(),
			performance_end_date: z.string().nullish(),
			created_at: z.string().nullish(),
			finalized_at: z.string().nullish(),
			paid_at: z.string().nullish(),
			amount_paid: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			payment_methods: z
				.array(
					z.looseObject({
						beneficiary_name: z.string().nullish(),
						bic: z.string().nullish(),
						iban: z.string().nullish(),
						type: z.string().nullish(),
						mandate_id: reference.nullish(),
						subscription_id: reference.nullish(),
					}),
				)
				.nullish(),
			credit_notes_ids: z.array(reference).nullish(),
			organization: z
				.looseObject({
					id: reference.nullish(),
					legal_name: z.string().nullish(),
					legal_number: z.string().nullish(),
					legal_country: z.string().nullish(),
					address_line_1: z.string().nullish(),
					address_line_2: z.string().nullish(),
					address_zipcode: z.string().nullish(),
					address_city: z.string().nullish(),
					address_country: z.string().nullish(),
					company_leadership: z.string().nullish(),
					district_court: z.string().nullish(),
					commercial_register_number: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_number: z.string().nullish(),
					legal_capital_share: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					transaction_type: z.string().nullish(),
					vat_payment_condition: z.string().nullish(),
				})
				.nullish(),
			einvoicing_status: z.string().nullish(),
			welfare_fund: z
				.looseObject({ type: z.string().nullish(), rate: z.string().nullish() })
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					payment_reason: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			payment_reporting: z
				.looseObject({
					conditions: z.string().nullish(),
					method: z.string().nullish(),
				})
				.nullish(),
			quote_id: reference.nullish(),
			invoice_type: z.string().nullish(),
			einvoicing_lifecycle_events: z
				.array(
					z.looseObject({
						status_code: numeric.nullish(),
						reason: z.string().nullish(),
						reason_message: z.string().nullish(),
						timestamp: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const clientInvoicesFinalizeOutput = z.looseObject({
	client_invoice: z
		.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			attachment_id: reference.nullish(),
			number: z.string().nullish(),
			purchase_order: z.string().nullish(),
			project_reference: z.string().nullish(),
			contract_reference: z.string().nullish(),
			status: z.string().nullish(),
			invoice_url: z.string().nullish(),
			contact_email: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			discount_conditions: z.string().nullish(),
			late_payment_penalties: z.string().nullish(),
			legal_fixed_compensation: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
					amount: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			expected_date: z
				.looseObject({
					date: z.string().nullish(),
					source: z.string().nullish(),
					client_average_delay_days: numeric.nullish(),
				})
				.nullish(),
			performance_date: z.string().nullish(),
			performance_start_date: z.string().nullish(),
			performance_end_date: z.string().nullish(),
			created_at: z.string().nullish(),
			finalized_at: z.string().nullish(),
			paid_at: z.string().nullish(),
			amount_paid: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			payment_methods: z
				.array(
					z.looseObject({
						beneficiary_name: z.string().nullish(),
						bic: z.string().nullish(),
						iban: z.string().nullish(),
						type: z.string().nullish(),
						mandate_id: reference.nullish(),
						subscription_id: reference.nullish(),
					}),
				)
				.nullish(),
			credit_notes_ids: z.array(reference).nullish(),
			organization: z
				.looseObject({
					id: reference.nullish(),
					legal_name: z.string().nullish(),
					legal_number: z.string().nullish(),
					legal_country: z.string().nullish(),
					address_line_1: z.string().nullish(),
					address_line_2: z.string().nullish(),
					address_zipcode: z.string().nullish(),
					address_city: z.string().nullish(),
					address_country: z.string().nullish(),
					company_leadership: z.string().nullish(),
					district_court: z.string().nullish(),
					commercial_register_number: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_number: z.string().nullish(),
					legal_capital_share: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					transaction_type: z.string().nullish(),
					vat_payment_condition: z.string().nullish(),
				})
				.nullish(),
			einvoicing_status: z.string().nullish(),
			welfare_fund: z
				.looseObject({ type: z.string().nullish(), rate: z.string().nullish() })
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					payment_reason: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			payment_reporting: z
				.looseObject({
					conditions: z.string().nullish(),
					method: z.string().nullish(),
				})
				.nullish(),
			quote_id: reference.nullish(),
			invoice_type: z.string().nullish(),
			einvoicing_lifecycle_events: z
				.array(
					z.looseObject({
						status_code: numeric.nullish(),
						reason: z.string().nullish(),
						reason_message: z.string().nullish(),
						timestamp: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const clientInvoicesCancelOutput = z.looseObject({
	client_invoice: z
		.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			attachment_id: reference.nullish(),
			number: z.string().nullish(),
			purchase_order: z.string().nullish(),
			project_reference: z.string().nullish(),
			contract_reference: z.string().nullish(),
			status: z.string().nullish(),
			invoice_url: z.string().nullish(),
			contact_email: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			discount_conditions: z.string().nullish(),
			late_payment_penalties: z.string().nullish(),
			legal_fixed_compensation: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
					amount: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			expected_date: z
				.looseObject({
					date: z.string().nullish(),
					source: z.string().nullish(),
					client_average_delay_days: numeric.nullish(),
				})
				.nullish(),
			performance_date: z.string().nullish(),
			performance_start_date: z.string().nullish(),
			performance_end_date: z.string().nullish(),
			created_at: z.string().nullish(),
			finalized_at: z.string().nullish(),
			paid_at: z.string().nullish(),
			amount_paid: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			payment_methods: z
				.array(
					z.looseObject({
						beneficiary_name: z.string().nullish(),
						bic: z.string().nullish(),
						iban: z.string().nullish(),
						type: z.string().nullish(),
						mandate_id: reference.nullish(),
						subscription_id: reference.nullish(),
					}),
				)
				.nullish(),
			credit_notes_ids: z.array(reference).nullish(),
			organization: z
				.looseObject({
					id: reference.nullish(),
					legal_name: z.string().nullish(),
					legal_number: z.string().nullish(),
					legal_country: z.string().nullish(),
					address_line_1: z.string().nullish(),
					address_line_2: z.string().nullish(),
					address_zipcode: z.string().nullish(),
					address_city: z.string().nullish(),
					address_country: z.string().nullish(),
					company_leadership: z.string().nullish(),
					district_court: z.string().nullish(),
					commercial_register_number: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_number: z.string().nullish(),
					legal_capital_share: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					transaction_type: z.string().nullish(),
					vat_payment_condition: z.string().nullish(),
				})
				.nullish(),
			einvoicing_status: z.string().nullish(),
			welfare_fund: z
				.looseObject({ type: z.string().nullish(), rate: z.string().nullish() })
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					payment_reason: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			payment_reporting: z
				.looseObject({
					conditions: z.string().nullish(),
					method: z.string().nullish(),
				})
				.nullish(),
			quote_id: reference.nullish(),
			invoice_type: z.string().nullish(),
			einvoicing_lifecycle_events: z
				.array(
					z.looseObject({
						status_code: numeric.nullish(),
						reason: z.string().nullish(),
						reason_message: z.string().nullish(),
						timestamp: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const clientInvoicesMarkAsPaidOutput = z.looseObject({
	client_invoice: z
		.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			attachment_id: reference.nullish(),
			number: z.string().nullish(),
			purchase_order: z.string().nullish(),
			project_reference: z.string().nullish(),
			contract_reference: z.string().nullish(),
			status: z.string().nullish(),
			invoice_url: z.string().nullish(),
			contact_email: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			discount_conditions: z.string().nullish(),
			late_payment_penalties: z.string().nullish(),
			legal_fixed_compensation: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
					amount: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			expected_date: z
				.looseObject({
					date: z.string().nullish(),
					source: z.string().nullish(),
					client_average_delay_days: numeric.nullish(),
				})
				.nullish(),
			performance_date: z.string().nullish(),
			performance_start_date: z.string().nullish(),
			performance_end_date: z.string().nullish(),
			created_at: z.string().nullish(),
			finalized_at: z.string().nullish(),
			paid_at: z.string().nullish(),
			amount_paid: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			payment_methods: z
				.array(
					z.looseObject({
						beneficiary_name: z.string().nullish(),
						bic: z.string().nullish(),
						iban: z.string().nullish(),
						type: z.string().nullish(),
						mandate_id: reference.nullish(),
						subscription_id: reference.nullish(),
					}),
				)
				.nullish(),
			credit_notes_ids: z.array(reference).nullish(),
			organization: z
				.looseObject({
					id: reference.nullish(),
					legal_name: z.string().nullish(),
					legal_number: z.string().nullish(),
					legal_country: z.string().nullish(),
					address_line_1: z.string().nullish(),
					address_line_2: z.string().nullish(),
					address_zipcode: z.string().nullish(),
					address_city: z.string().nullish(),
					address_country: z.string().nullish(),
					company_leadership: z.string().nullish(),
					district_court: z.string().nullish(),
					commercial_register_number: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_number: z.string().nullish(),
					legal_capital_share: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					transaction_type: z.string().nullish(),
					vat_payment_condition: z.string().nullish(),
				})
				.nullish(),
			einvoicing_status: z.string().nullish(),
			welfare_fund: z
				.looseObject({ type: z.string().nullish(), rate: z.string().nullish() })
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					payment_reason: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			payment_reporting: z
				.looseObject({
					conditions: z.string().nullish(),
					method: z.string().nullish(),
				})
				.nullish(),
			quote_id: reference.nullish(),
			invoice_type: z.string().nullish(),
			einvoicing_lifecycle_events: z
				.array(
					z.looseObject({
						status_code: numeric.nullish(),
						reason: z.string().nullish(),
						reason_message: z.string().nullish(),
						timestamp: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const clientInvoicesUnmarkAsPaidOutput = z.looseObject({
	client_invoice: z
		.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			attachment_id: reference.nullish(),
			number: z.string().nullish(),
			purchase_order: z.string().nullish(),
			project_reference: z.string().nullish(),
			contract_reference: z.string().nullish(),
			status: z.string().nullish(),
			invoice_url: z.string().nullish(),
			contact_email: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			discount_conditions: z.string().nullish(),
			late_payment_penalties: z.string().nullish(),
			legal_fixed_compensation: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
					amount: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			expected_date: z
				.looseObject({
					date: z.string().nullish(),
					source: z.string().nullish(),
					client_average_delay_days: numeric.nullish(),
				})
				.nullish(),
			performance_date: z.string().nullish(),
			performance_start_date: z.string().nullish(),
			performance_end_date: z.string().nullish(),
			created_at: z.string().nullish(),
			finalized_at: z.string().nullish(),
			paid_at: z.string().nullish(),
			amount_paid: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			payment_methods: z
				.array(
					z.looseObject({
						beneficiary_name: z.string().nullish(),
						bic: z.string().nullish(),
						iban: z.string().nullish(),
						type: z.string().nullish(),
						mandate_id: reference.nullish(),
						subscription_id: reference.nullish(),
					}),
				)
				.nullish(),
			credit_notes_ids: z.array(reference).nullish(),
			organization: z
				.looseObject({
					id: reference.nullish(),
					legal_name: z.string().nullish(),
					legal_number: z.string().nullish(),
					legal_country: z.string().nullish(),
					address_line_1: z.string().nullish(),
					address_line_2: z.string().nullish(),
					address_zipcode: z.string().nullish(),
					address_city: z.string().nullish(),
					address_country: z.string().nullish(),
					company_leadership: z.string().nullish(),
					district_court: z.string().nullish(),
					commercial_register_number: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_number: z.string().nullish(),
					legal_capital_share: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					transaction_type: z.string().nullish(),
					vat_payment_condition: z.string().nullish(),
				})
				.nullish(),
			einvoicing_status: z.string().nullish(),
			welfare_fund: z
				.looseObject({ type: z.string().nullish(), rate: z.string().nullish() })
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					payment_reason: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			payment_reporting: z
				.looseObject({
					conditions: z.string().nullish(),
					method: z.string().nullish(),
				})
				.nullish(),
			quote_id: reference.nullish(),
			invoice_type: z.string().nullish(),
			einvoicing_lifecycle_events: z
				.array(
					z.looseObject({
						status_code: numeric.nullish(),
						reason: z.string().nullish(),
						reason_message: z.string().nullish(),
						timestamp: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const clientInvoicesDeleteOutput = z.null();
const clientInvoicesSendOutput = z.null();
const clientInvoicesSendByEinvoiceOutput = z.null();
const clientInvoicesGetUploadOutput = z.looseObject({
	data: z
		.looseObject({
			type: z.string().nullish(),
			id: reference.nullish(),
			attributes: z
				.looseObject({
					id: reference.nullish(),
					organization_id: reference.nullish(),
					filename: z.string().nullish(),
					content_type: z.string().nullish(),
					file_size: numeric.nullish(),
					url: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const eInvoicingGetSettingsOutput = z.looseObject({
	sending_status: z.string().nullish(),
	receiving_status: z.string().nullish(),
});
const invoicingSettingsGetOutput = z.looseObject({
	settings: z
		.looseObject({
			numbering_mode: z.string().nullish(),
			expected_date_enabled: z.boolean().nullish(),
		})
		.nullish(),
});
const invoicingSettingsUpdateOutput = z.looseObject({
	settings: z
		.looseObject({
			numbering_mode: z.string().nullish(),
			expected_date_enabled: z.boolean().nullish(),
		})
		.nullish(),
});
const creditNotesListOutput = z.looseObject({
	credit_notes: z.array(
		z.looseObject({
			id: reference.nullish(),
			invoice_id: reference.nullish(),
			attachment_id: reference.nullish(),
			issue_date: z.string().nullish(),
			invoice_issue_date: z.string().nullish(),
			number: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			currency: z.string().nullish(),
			created_at: z.string().nullish(),
			finalized_at: z.string().nullish(),
			contact_email: z.string().nullish(),
			credit_note_url: z.string().nullish(),
			einvoicing_status: z.string().nullish(),
			welfare_fund: z
				.looseObject({ type: z.string().nullish(), rate: z.string().nullish() })
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					payment_reason: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			einvoicing_lifecycle_events: z
				.array(
					z.looseObject({
						status_code: numeric.nullish(),
						reason: z.string().nullish(),
						reason_message: z.string().nullish(),
						timestamp: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			previous_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const creditNotesGetOutput = z.looseObject({
	credit_note: z
		.looseObject({
			id: reference.nullish(),
			invoice_id: reference.nullish(),
			attachment_id: reference.nullish(),
			issue_date: z.string().nullish(),
			invoice_issue_date: z.string().nullish(),
			number: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			currency: z.string().nullish(),
			created_at: z.string().nullish(),
			finalized_at: z.string().nullish(),
			contact_email: z.string().nullish(),
			credit_note_url: z.string().nullish(),
			einvoicing_status: z.string().nullish(),
			welfare_fund: z
				.looseObject({ type: z.string().nullish(), rate: z.string().nullish() })
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					payment_reason: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			einvoicing_lifecycle_events: z
				.array(
					z.looseObject({
						status_code: numeric.nullish(),
						reason: z.string().nullish(),
						reason_message: z.string().nullish(),
						timestamp: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const creditNotesCreateOutput = z.looseObject({
	credit_note: z
		.looseObject({
			id: reference.nullish(),
			invoice_id: reference.nullish(),
			attachment_id: reference.nullish(),
			issue_date: z.string().nullish(),
			invoice_issue_date: z.string().nullish(),
			number: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			currency: z.string().nullish(),
			created_at: z.string().nullish(),
			finalized_at: z.string().nullish(),
			contact_email: z.string().nullish(),
			credit_note_url: z.string().nullish(),
			einvoicing_status: z.string().nullish(),
			welfare_fund: z
				.looseObject({ type: z.string().nullish(), rate: z.string().nullish() })
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					payment_reason: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			einvoicing_lifecycle_events: z
				.array(
					z.looseObject({
						status_code: numeric.nullish(),
						reason: z.string().nullish(),
						reason_message: z.string().nullish(),
						timestamp: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const creditNotesSendOutput = z.null();
const quotesListOutput = z.looseObject({
	quotes: z.array(
		z.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			attachment_id: reference.nullish(),
			number: z.string().nullish(),
			status: z.string().nullish(),
			quote_url: z.string().nullish(),
			electronic_signature_url: z.string().nullish(),
			contact_email: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
					amount: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					amount_cents: numeric.nullish(),
				})
				.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			issue_date: z.string().nullish(),
			expiry_date: z.string().nullish(),
			created_at: z.string().nullish(),
			approved_at: z.string().nullish(),
			canceled_at: z.string().nullish(),
			welfare_fund: z
				.looseObject({
					type: z.string().nullish(),
					rate: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					amount: z.string().nullish(),
					payment_reason: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
								amount_cents: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			organization: z
				.looseObject({
					id: reference.nullish(),
					legal_name: z.string().nullish(),
					legal_number: z.string().nullish(),
					legal_country: z.string().nullish(),
					address_line_1: z.string().nullish(),
					address_line_2: z.string().nullish(),
					address_zipcode: z.string().nullish(),
					address_city: z.string().nullish(),
					address_country: z.string().nullish(),
					company_leadership: z.string().nullish(),
					district_court: z.string().nullish(),
					commercial_register_number: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_number: z.string().nullish(),
					legal_capital_share: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					transaction_type: z.string().nullish(),
					vat_payment_condition: z.string().nullish(),
				})
				.nullish(),
			invoice_ids: z.array(reference).nullish(),
		}),
	),
	meta: z
		.looseObject({
			total_count: numeric.nullish(),
			next_page: numeric.nullish(),
			previous_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			current_page: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const quotesGetOutput = z.looseObject({
	quote: z
		.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			attachment_id: reference.nullish(),
			number: z.string().nullish(),
			status: z.string().nullish(),
			quote_url: z.string().nullish(),
			electronic_signature_url: z.string().nullish(),
			contact_email: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
					amount: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					amount_cents: numeric.nullish(),
				})
				.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			issue_date: z.string().nullish(),
			expiry_date: z.string().nullish(),
			created_at: z.string().nullish(),
			approved_at: z.string().nullish(),
			canceled_at: z.string().nullish(),
			welfare_fund: z
				.looseObject({
					type: z.string().nullish(),
					rate: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					amount: z.string().nullish(),
					payment_reason: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
								amount_cents: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			organization: z
				.looseObject({
					id: reference.nullish(),
					legal_name: z.string().nullish(),
					legal_number: z.string().nullish(),
					legal_country: z.string().nullish(),
					address_line_1: z.string().nullish(),
					address_line_2: z.string().nullish(),
					address_zipcode: z.string().nullish(),
					address_city: z.string().nullish(),
					address_country: z.string().nullish(),
					company_leadership: z.string().nullish(),
					district_court: z.string().nullish(),
					commercial_register_number: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_number: z.string().nullish(),
					legal_capital_share: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					transaction_type: z.string().nullish(),
					vat_payment_condition: z.string().nullish(),
				})
				.nullish(),
			invoice_ids: z.array(reference).nullish(),
		})
		.nullish(),
});
const quotesRevealUrlOutput = z.looseObject({
	quote: z
		.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			attachment_id: reference.nullish(),
			number: z.string().nullish(),
			status: z.string().nullish(),
			quote_url: z.string().nullish(),
			electronic_signature_url: z.string().nullish(),
			contact_email: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
					amount: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					amount_cents: numeric.nullish(),
				})
				.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			issue_date: z.string().nullish(),
			expiry_date: z.string().nullish(),
			created_at: z.string().nullish(),
			approved_at: z.string().nullish(),
			canceled_at: z.string().nullish(),
			welfare_fund: z
				.looseObject({
					type: z.string().nullish(),
					rate: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					amount: z.string().nullish(),
					payment_reason: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
								amount_cents: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			organization: z
				.looseObject({
					id: reference.nullish(),
					legal_name: z.string().nullish(),
					legal_number: z.string().nullish(),
					legal_country: z.string().nullish(),
					address_line_1: z.string().nullish(),
					address_line_2: z.string().nullish(),
					address_zipcode: z.string().nullish(),
					address_city: z.string().nullish(),
					address_country: z.string().nullish(),
					company_leadership: z.string().nullish(),
					district_court: z.string().nullish(),
					commercial_register_number: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_number: z.string().nullish(),
					legal_capital_share: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					transaction_type: z.string().nullish(),
					vat_payment_condition: z.string().nullish(),
				})
				.nullish(),
			invoice_ids: z.array(reference).nullish(),
		})
		.nullish(),
});
const quotesCreateOutput = z.looseObject({
	quote: z
		.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			attachment_id: reference.nullish(),
			number: z.string().nullish(),
			status: z.string().nullish(),
			quote_url: z.string().nullish(),
			electronic_signature_url: z.string().nullish(),
			contact_email: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
					amount: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					amount_cents: numeric.nullish(),
				})
				.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			issue_date: z.string().nullish(),
			expiry_date: z.string().nullish(),
			created_at: z.string().nullish(),
			approved_at: z.string().nullish(),
			canceled_at: z.string().nullish(),
			welfare_fund: z
				.looseObject({
					type: z.string().nullish(),
					rate: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					amount: z.string().nullish(),
					payment_reason: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
								amount_cents: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			organization: z
				.looseObject({
					id: reference.nullish(),
					legal_name: z.string().nullish(),
					legal_number: z.string().nullish(),
					legal_country: z.string().nullish(),
					address_line_1: z.string().nullish(),
					address_line_2: z.string().nullish(),
					address_zipcode: z.string().nullish(),
					address_city: z.string().nullish(),
					address_country: z.string().nullish(),
					company_leadership: z.string().nullish(),
					district_court: z.string().nullish(),
					commercial_register_number: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_number: z.string().nullish(),
					legal_capital_share: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					transaction_type: z.string().nullish(),
					vat_payment_condition: z.string().nullish(),
				})
				.nullish(),
			invoice_ids: z.array(reference).nullish(),
		})
		.nullish(),
});
const quotesUpdateOutput = z.looseObject({
	quote: z
		.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			attachment_id: reference.nullish(),
			number: z.string().nullish(),
			status: z.string().nullish(),
			quote_url: z.string().nullish(),
			electronic_signature_url: z.string().nullish(),
			contact_email: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
					amount: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					amount_cents: numeric.nullish(),
				})
				.nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_cents: numeric.nullish(),
			vat_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			vat_amount_cents: numeric.nullish(),
			issue_date: z.string().nullish(),
			expiry_date: z.string().nullish(),
			created_at: z.string().nullish(),
			approved_at: z.string().nullish(),
			canceled_at: z.string().nullish(),
			welfare_fund: z
				.looseObject({
					type: z.string().nullish(),
					rate: z.string().nullish(),
					amount: z.string().nullish(),
				})
				.nullish(),
			withholding_tax: z
				.looseObject({
					reason: z.string().nullish(),
					rate: z.string().nullish(),
					amount: z.string().nullish(),
					payment_reason: z.string().nullish(),
				})
				.nullish(),
			stamp_duty_amount: z.string().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_reason: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						unit_price_cents: numeric.nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_amount_cents: numeric.nullish(),
						total_vat: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						total_vat_cents: numeric.nullish(),
						subtotal: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						subtotal_cents: numeric.nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
								amount: z
									.looseObject({
										value: z.string().nullish(),
										currency: z.string().nullish(),
									})
									.nullish(),
								amount_cents: numeric.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			client: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					type: z.string().nullish(),
					email: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_identification_number: z.string().nullish(),
					address: z.string().nullish(),
					city: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					recipient_code: z.string().nullish(),
					locale: z.string().nullish(),
					billing_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
					delivery_address: z
						.looseObject({
							street_address: z.string().nullish(),
							city: z.string().nullish(),
							zip_code: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			organization: z
				.looseObject({
					id: reference.nullish(),
					legal_name: z.string().nullish(),
					legal_number: z.string().nullish(),
					legal_country: z.string().nullish(),
					address_line_1: z.string().nullish(),
					address_line_2: z.string().nullish(),
					address_zipcode: z.string().nullish(),
					address_city: z.string().nullish(),
					address_country: z.string().nullish(),
					company_leadership: z.string().nullish(),
					district_court: z.string().nullish(),
					commercial_register_number: z.string().nullish(),
					vat_number: z.string().nullish(),
					tax_number: z.string().nullish(),
					legal_capital_share: z
						.looseObject({
							value: z.string().nullish(),
							currency: z.string().nullish(),
						})
						.nullish(),
					transaction_type: z.string().nullish(),
					vat_payment_condition: z.string().nullish(),
				})
				.nullish(),
			invoice_ids: z.array(reference).nullish(),
		})
		.nullish(),
});
const quotesDeleteOutput = z.null();
const quotesSendOutput = z.null();
const recurringInvoicesListOutput = z.looseObject({
	recurring_invoices: z.array(
		z.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			client_id: reference.nullish(),
			client_name: z.string().nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			next_invoice_date: z.string().nullish(),
			prev_invoice_date: z.string().nullish(),
			frequency: z
				.looseObject({
					value: numeric.nullish(),
					recurrence: z.string().nullish(),
				})
				.nullish(),
			payment_terms_days: numeric.nullish(),
			invoice_status: z.string().nullish(),
			purchase_order: z.string().nullish(),
			project_reference: z.string().nullish(),
			contract_reference: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			amount_due: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
				})
				.nullish(),
			bank_account: z
				.looseObject({ iban: z.string().nullish(), bic: z.string().nullish() })
				.nullish(),
			email_template: z
				.looseObject({
					send_to: z.array(z.string()).nullish(),
					copy_to_self: z.boolean().nullish(),
					email_title: z.string().nullish(),
					email_body: z.string().nullish(),
				})
				.nullish(),
			payment_link: z
				.looseObject({ methods: z.array(z.string()).nullish() })
				.nullish(),
			payment_reporting: z
				.looseObject({
					method: z.string().nullish(),
					conditions: z.string().nullish(),
				})
				.nullish(),
			direct_debit_enabled: z.boolean().nullish(),
			direct_debit_mandate_id: reference.nullish(),
			is_einvoice: z.boolean().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_code: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			per_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			next_page: numeric.nullish(),
			previous_page: numeric.nullish(),
		})
		.nullish(),
});
const recurringInvoicesGetOutput = z.looseObject({
	recurring_invoice: z
		.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			client_id: reference.nullish(),
			client_name: z.string().nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			next_invoice_date: z.string().nullish(),
			prev_invoice_date: z.string().nullish(),
			frequency: z
				.looseObject({
					value: numeric.nullish(),
					recurrence: z.string().nullish(),
				})
				.nullish(),
			payment_terms_days: numeric.nullish(),
			invoice_status: z.string().nullish(),
			purchase_order: z.string().nullish(),
			project_reference: z.string().nullish(),
			contract_reference: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			amount_due: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
				})
				.nullish(),
			bank_account: z
				.looseObject({ iban: z.string().nullish(), bic: z.string().nullish() })
				.nullish(),
			email_template: z
				.looseObject({
					send_to: z.array(z.string()).nullish(),
					copy_to_self: z.boolean().nullish(),
					email_title: z.string().nullish(),
					email_body: z.string().nullish(),
				})
				.nullish(),
			payment_link: z
				.looseObject({ methods: z.array(z.string()).nullish() })
				.nullish(),
			payment_reporting: z
				.looseObject({
					method: z.string().nullish(),
					conditions: z.string().nullish(),
				})
				.nullish(),
			direct_debit_enabled: z.boolean().nullish(),
			direct_debit_mandate_id: reference.nullish(),
			is_einvoice: z.boolean().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_code: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const recurringInvoicesCreateOutput = z.looseObject({
	recurring_invoice: z
		.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			start_date: z.string().nullish(),
			frequency: z
				.looseObject({
					value: numeric.nullish(),
					recurrence: z.string().nullish(),
				})
				.nullish(),
			payment_terms_days: numeric.nullish(),
			invoice_status: z.string().nullish(),
			invoice_id: reference.nullish(),
		})
		.nullish(),
});
const recurringInvoicesValidateOutput = z.null();
const recurringInvoicesReplaceOutput = z.looseObject({
	recurring_invoice: z
		.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			client_id: reference.nullish(),
			client_name: z.string().nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			next_invoice_date: z.string().nullish(),
			prev_invoice_date: z.string().nullish(),
			frequency: z
				.looseObject({
					value: numeric.nullish(),
					recurrence: z.string().nullish(),
				})
				.nullish(),
			payment_terms_days: numeric.nullish(),
			invoice_status: z.string().nullish(),
			purchase_order: z.string().nullish(),
			project_reference: z.string().nullish(),
			contract_reference: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			amount_due: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
				})
				.nullish(),
			bank_account: z
				.looseObject({ iban: z.string().nullish(), bic: z.string().nullish() })
				.nullish(),
			email_template: z
				.looseObject({
					send_to: z.array(z.string()).nullish(),
					copy_to_self: z.boolean().nullish(),
					email_title: z.string().nullish(),
					email_body: z.string().nullish(),
				})
				.nullish(),
			payment_link: z
				.looseObject({ methods: z.array(z.string()).nullish() })
				.nullish(),
			payment_reporting: z
				.looseObject({
					method: z.string().nullish(),
					conditions: z.string().nullish(),
				})
				.nullish(),
			direct_debit_enabled: z.boolean().nullish(),
			direct_debit_mandate_id: reference.nullish(),
			is_einvoice: z.boolean().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_code: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const recurringInvoicesSuspendOutput = z.looseObject({
	recurring_invoice: z
		.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			client_id: reference.nullish(),
			client_name: z.string().nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			next_invoice_date: z.string().nullish(),
			prev_invoice_date: z.string().nullish(),
			frequency: z
				.looseObject({
					value: numeric.nullish(),
					recurrence: z.string().nullish(),
				})
				.nullish(),
			payment_terms_days: numeric.nullish(),
			invoice_status: z.string().nullish(),
			purchase_order: z.string().nullish(),
			project_reference: z.string().nullish(),
			contract_reference: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			amount_due: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
				})
				.nullish(),
			bank_account: z
				.looseObject({ iban: z.string().nullish(), bic: z.string().nullish() })
				.nullish(),
			email_template: z
				.looseObject({
					send_to: z.array(z.string()).nullish(),
					copy_to_self: z.boolean().nullish(),
					email_title: z.string().nullish(),
					email_body: z.string().nullish(),
				})
				.nullish(),
			payment_link: z
				.looseObject({ methods: z.array(z.string()).nullish() })
				.nullish(),
			payment_reporting: z
				.looseObject({
					method: z.string().nullish(),
					conditions: z.string().nullish(),
				})
				.nullish(),
			direct_debit_enabled: z.boolean().nullish(),
			direct_debit_mandate_id: reference.nullish(),
			is_einvoice: z.boolean().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_code: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const recurringInvoicesReactivateOutput = z.looseObject({
	recurring_invoice: z
		.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			client_id: reference.nullish(),
			client_name: z.string().nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			next_invoice_date: z.string().nullish(),
			prev_invoice_date: z.string().nullish(),
			frequency: z
				.looseObject({
					value: numeric.nullish(),
					recurrence: z.string().nullish(),
				})
				.nullish(),
			payment_terms_days: numeric.nullish(),
			invoice_status: z.string().nullish(),
			purchase_order: z.string().nullish(),
			project_reference: z.string().nullish(),
			contract_reference: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			amount_due: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
				})
				.nullish(),
			bank_account: z
				.looseObject({ iban: z.string().nullish(), bic: z.string().nullish() })
				.nullish(),
			email_template: z
				.looseObject({
					send_to: z.array(z.string()).nullish(),
					copy_to_self: z.boolean().nullish(),
					email_title: z.string().nullish(),
					email_body: z.string().nullish(),
				})
				.nullish(),
			payment_link: z
				.looseObject({ methods: z.array(z.string()).nullish() })
				.nullish(),
			payment_reporting: z
				.looseObject({
					method: z.string().nullish(),
					conditions: z.string().nullish(),
				})
				.nullish(),
			direct_debit_enabled: z.boolean().nullish(),
			direct_debit_mandate_id: reference.nullish(),
			is_einvoice: z.boolean().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_code: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const recurringInvoicesCancelOutput = z.looseObject({
	recurring_invoice: z
		.looseObject({
			id: reference.nullish(),
			status: z.string().nullish(),
			client_id: reference.nullish(),
			client_name: z.string().nullish(),
			start_date: z.string().nullish(),
			end_date: z.string().nullish(),
			next_invoice_date: z.string().nullish(),
			prev_invoice_date: z.string().nullish(),
			frequency: z
				.looseObject({
					value: numeric.nullish(),
					recurrence: z.string().nullish(),
				})
				.nullish(),
			payment_terms_days: numeric.nullish(),
			invoice_status: z.string().nullish(),
			purchase_order: z.string().nullish(),
			project_reference: z.string().nullish(),
			contract_reference: z.string().nullish(),
			terms_and_conditions: z.string().nullish(),
			header: z.string().nullish(),
			footer: z.string().nullish(),
			currency: z.string().nullish(),
			amount_due: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			discount: z
				.looseObject({
					type: z.string().nullish(),
					value: z.string().nullish(),
				})
				.nullish(),
			bank_account: z
				.looseObject({ iban: z.string().nullish(), bic: z.string().nullish() })
				.nullish(),
			email_template: z
				.looseObject({
					send_to: z.array(z.string()).nullish(),
					copy_to_self: z.boolean().nullish(),
					email_title: z.string().nullish(),
					email_body: z.string().nullish(),
				})
				.nullish(),
			payment_link: z
				.looseObject({ methods: z.array(z.string()).nullish() })
				.nullish(),
			payment_reporting: z
				.looseObject({
					method: z.string().nullish(),
					conditions: z.string().nullish(),
				})
				.nullish(),
			direct_debit_enabled: z.boolean().nullish(),
			direct_debit_mandate_id: reference.nullish(),
			is_einvoice: z.boolean().nullish(),
			items: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						description: z.string().nullish(),
						quantity: z.string().nullish(),
						unit: z.string().nullish(),
						unit_price: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						vat_rate: z.string().nullish(),
						vat_exemption_code: z.string().nullish(),
						discount: z
							.looseObject({
								type: z.string().nullish(),
								value: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const remindersListOutput = z.looseObject({
	reminders: z.array(
		z.looseObject({
			id: reference.nullish(),
			client_id: reference.nullish(),
			send_to: z.array(z.string()).nullish(),
			copy_to_self: z.boolean().nullish(),
			rules: z
				.array(
					z.looseObject({
						operator: z.string().nullish(),
						offset_days: numeric.nullish(),
						email_title: z.string().nullish(),
						email_body: z.string().nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			per_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			next_page: numeric.nullish(),
			previous_page: numeric.nullish(),
		})
		.nullish(),
});
const remindersGetOutput = z.looseObject({
	reminder: z
		.looseObject({
			id: reference.nullish(),
			client_id: reference.nullish(),
			send_to: z.array(z.string()).nullish(),
			copy_to_self: z.boolean().nullish(),
			rules: z
				.array(
					z.looseObject({
						operator: z.string().nullish(),
						offset_days: numeric.nullish(),
						email_title: z.string().nullish(),
						email_body: z.string().nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const remindersSetOutput = z.looseObject({
	reminder: z
		.looseObject({
			id: reference.nullish(),
			client_id: reference.nullish(),
			send_to: z.array(z.string()).nullish(),
			copy_to_self: z.boolean().nullish(),
			rules: z
				.array(
					z.looseObject({
						operator: z.string().nullish(),
						offset_days: numeric.nullish(),
						email_title: z.string().nullish(),
						email_body: z.string().nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const remindersReplaceOutput = z.looseObject({
	reminder: z
		.looseObject({
			id: reference.nullish(),
			client_id: reference.nullish(),
			send_to: z.array(z.string()).nullish(),
			copy_to_self: z.boolean().nullish(),
			rules: z
				.array(
					z.looseObject({
						operator: z.string().nullish(),
						offset_days: numeric.nullish(),
						email_title: z.string().nullish(),
						email_body: z.string().nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const remindersDeleteOutput = z.null();
const supplierInvoicesListOutput = z.looseObject({
	supplier_invoices: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				is_einvoice: z.boolean().nullish(),
				has_discrepancies: z.boolean().nullish(),
				e_invoice_type: z.string().nullish(),
				has_duplicates: z.boolean().nullish(),
				organization_id: reference.nullish(),
				supplier_id: reference.nullish(),
				self_invoice_id: reference.nullish(),
				issuer_name: z.string().nullish(),
				file_name: z.string().nullish(),
				invoice_number: z.string().nullish(),
				supplier_name: z.string().nullish(),
				vat_number: z.string().nullish(),
				tin_number: z.string().nullish(),
				description: z.string().nullish(),
				total_amount: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				total_amount_excluding_taxes: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				total_tax_amount: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				taxes: z
					.array(
						z.looseObject({
							tax_amount: z
								.looseObject({
									value: z.string().nullish(),
									currency: z.string().nullish(),
								})
								.nullish(),
							tax_rate: z.string().nullish(),
						}),
					)
					.nullish(),
				issue_date: z.string().nullish(),
				due_date: z.string().nullish(),
				payment_date: z.string().nullish(),
				scheduled_date: z.string().nullish(),
				status: z.json().nullish(),
				iban: z.string().nullish(),
				initiator_id: reference.nullish(),
				source_type: z.string().nullish(),
				source: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				attachment_id: reference.nullish(),
				display_attachment_id: reference.nullish(),
				is_attachment_invoice: z.boolean().nullish(),
				attachment_category: z.string().nullish(),
				is_attachment_non_financial: z.boolean().nullish(),
				analyzed_at: z.string().nullish(),
				matched_transactions_ids: z.array(reference).nullish(),
				matched_transactions: z
					.array(
						z.looseObject({
							subject_id: reference.nullish(),
							subject_type: z.string().nullish(),
							transaction_id: reference.nullish(),
						}),
					)
					.nullish(),
				transfer_ids: z.array(reference.nullable()).nullish(),
				request_transfer: z
					.looseObject({
						id: reference.nullish(),
						initiator_id: reference.nullish(),
					})
					.nullish(),
				einvoicing_lifecycle_events: z
					.array(
						z.looseObject({
							status_code: numeric.nullish(),
							reason: z.string().nullish(),
							reason_message: z.string().nullish(),
							timestamp: z.string().nullish(),
						}),
					)
					.nullish(),
				meta: z
					.looseObject({
						integration_type: z.string().nullish(),
						connector: z.string().nullish(),
						accounting_recorded_at: z.string().nullish(),
						accounting_recorded_source: z.string().nullish(),
					})
					.nullish(),
				supplier_snapshot: z
					.looseObject({
						id: reference.nullish(),
						name: z.string().nullish(),
						iban: z.string().nullish(),
						tin: z.string().nullish(),
						vat_number: z.string().nullish(),
						email: z.string().nullish(),
						currency: z.string().nullish(),
						status: z.string().nullish(),
					})
					.nullish(),
				available_actions: z
					.looseObject({
						delete: z.boolean().nullish(),
						archive: z.boolean().nullish(),
						unarchive: z.boolean().nullish(),
						pay: z.boolean().nullish(),
						reasons: z
							.looseObject({
								pay: z.array(z.string()).nullish(),
								delete: z.array(z.string()).nullish(),
								archive: z.array(z.string()).nullish(),
								unarchive: z.array(z.string()).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				declined_note: z.string().nullish(),
				approval_workflow: z
					.looseObject({
						approver_ids: z.array(reference).nullish(),
						supplier_invoice_request_id: reference.nullish(),
						verified_by: z.string().nullish(),
						last_approved_by: z.string().nullish(),
					})
					.nullish(),
				payable_amount: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				total_amount_credit_notes: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				is_credit_note: z.boolean().nullish(),
				has_suggested_credit_notes: z.boolean().nullish(),
				related_invoices: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							invoice_number: z.string().nullish(),
							total_amount: z
								.looseObject({
									value: z.string().nullish(),
									currency: z.string().nullish(),
								})
								.nullish(),
							attachment_id: reference.nullish(),
							file_name: z.string().nullish(),
						}),
					)
					.nullish(),
				suggested_transactions: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							score: z.string().nullish(),
						}),
					)
					.nullish(),
				buyer: z
					.looseObject({
						name: z.string().nullish(),
						tin: z.string().nullish(),
						vat_number: z.string().nullish(),
						address: z
							.looseObject({
								street_address: z.string().nullish(),
								zip_code: z.string().nullish(),
								city: z.string().nullish(),
								province_code: z.string().nullish(),
								country_code: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				seller: z
					.looseObject({
						name: z.string().nullish(),
						tin: z.string().nullish(),
						vat_number: z.string().nullish(),
						address: z
							.looseObject({
								street_address: z.string().nullish(),
								zip_code: z.string().nullish(),
								city: z.string().nullish(),
								province_code: z.string().nullish(),
								country_code: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				payment_means: z
					.array(
						z.looseObject({
							payee_name: z.string().nullish(),
							type: z.string().nullish(),
							code: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const supplierInvoicesGetOutput = z.looseObject({
	supplier_invoice: z
		.looseObject({
			id: reference.nullish(),
			is_einvoice: z.boolean().nullish(),
			has_discrepancies: z.boolean().nullish(),
			e_invoice_type: z.string().nullish(),
			has_duplicates: z.boolean().nullish(),
			organization_id: reference.nullish(),
			supplier_id: reference.nullish(),
			self_invoice_id: reference.nullish(),
			issuer_name: z.string().nullish(),
			file_name: z.string().nullish(),
			invoice_number: z.string().nullish(),
			supplier_name: z.string().nullish(),
			vat_number: z.string().nullish(),
			tin_number: z.string().nullish(),
			description: z.string().nullish(),
			total_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_excluding_taxes: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_tax_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			taxes: z
				.array(
					z.looseObject({
						tax_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						tax_rate: z.string().nullish(),
					}),
				)
				.nullish(),
			issue_date: z.string().nullish(),
			due_date: z.string().nullish(),
			payment_date: z.string().nullish(),
			scheduled_date: z.string().nullish(),
			status: z.json().nullish(),
			iban: z.string().nullish(),
			initiator_id: reference.nullish(),
			source_type: z.string().nullish(),
			source: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			attachment_id: reference.nullish(),
			display_attachment_id: reference.nullish(),
			is_attachment_invoice: z.boolean().nullish(),
			attachment_category: z.string().nullish(),
			is_attachment_non_financial: z.boolean().nullish(),
			analyzed_at: z.string().nullish(),
			matched_transactions_ids: z.array(reference).nullish(),
			matched_transactions: z
				.array(
					z.looseObject({
						subject_id: reference.nullish(),
						subject_type: z.string().nullish(),
						transaction_id: reference.nullish(),
					}),
				)
				.nullish(),
			transfer_ids: z.array(reference.nullable()).nullish(),
			request_transfer: z
				.looseObject({
					id: reference.nullish(),
					initiator_id: reference.nullish(),
				})
				.nullish(),
			einvoicing_lifecycle_events: z
				.array(
					z.looseObject({
						status_code: numeric.nullish(),
						reason: z.string().nullish(),
						reason_message: z.string().nullish(),
						timestamp: z.string().nullish(),
					}),
				)
				.nullish(),
			meta: z
				.looseObject({
					integration_type: z.string().nullish(),
					connector: z.string().nullish(),
					accounting_recorded_at: z.string().nullish(),
					accounting_recorded_source: z.string().nullish(),
				})
				.nullish(),
			supplier_snapshot: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					iban: z.string().nullish(),
					tin: z.string().nullish(),
					vat_number: z.string().nullish(),
					email: z.string().nullish(),
					currency: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			available_actions: z
				.looseObject({
					delete: z.boolean().nullish(),
					archive: z.boolean().nullish(),
					unarchive: z.boolean().nullish(),
					pay: z.boolean().nullish(),
					reasons: z
						.looseObject({
							pay: z.array(z.string()).nullish(),
							delete: z.array(z.string()).nullish(),
							archive: z.array(z.string()).nullish(),
							unarchive: z.array(z.string()).nullish(),
						})
						.nullish(),
				})
				.nullish(),
			declined_note: z.string().nullish(),
			approval_workflow: z
				.looseObject({
					approver_ids: z.array(reference).nullish(),
					supplier_invoice_request_id: reference.nullish(),
					verified_by: z.string().nullish(),
					last_approved_by: z.string().nullish(),
				})
				.nullish(),
			payable_amount: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			total_amount_credit_notes: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			is_credit_note: z.boolean().nullish(),
			has_suggested_credit_notes: z.boolean().nullish(),
			related_invoices: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						invoice_number: z.string().nullish(),
						total_amount: z
							.looseObject({
								value: z.string().nullish(),
								currency: z.string().nullish(),
							})
							.nullish(),
						attachment_id: reference.nullish(),
						file_name: z.string().nullish(),
					}),
				)
				.nullish(),
			suggested_transactions: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						score: z.string().nullish(),
					}),
				)
				.nullish(),
			buyer: z
				.looseObject({
					name: z.string().nullish(),
					tin: z.string().nullish(),
					vat_number: z.string().nullish(),
					address: z
						.looseObject({
							street_address: z.string().nullish(),
							zip_code: z.string().nullish(),
							city: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			seller: z
				.looseObject({
					name: z.string().nullish(),
					tin: z.string().nullish(),
					vat_number: z.string().nullish(),
					address: z
						.looseObject({
							street_address: z.string().nullish(),
							zip_code: z.string().nullish(),
							city: z.string().nullish(),
							province_code: z.string().nullish(),
							country_code: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
			payment_means: z
				.array(
					z.looseObject({
						payee_name: z.string().nullish(),
						type: z.string().nullish(),
						code: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const supplierInvoicesMarkAsPaidOutput = z.looseObject({
	id: reference.nullish(),
	is_einvoice: z.boolean().nullish(),
	has_discrepancies: z.boolean().nullish(),
	e_invoice_type: z.string().nullish(),
	has_duplicates: z.boolean().nullish(),
	organization_id: reference.nullish(),
	supplier_id: reference.nullish(),
	self_invoice_id: reference.nullish(),
	issuer_name: z.string().nullish(),
	file_name: z.string().nullish(),
	invoice_number: z.string().nullish(),
	supplier_name: z.string().nullish(),
	vat_number: z.string().nullish(),
	tin_number: z.string().nullish(),
	description: z.string().nullish(),
	total_amount: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	total_amount_excluding_taxes: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	total_tax_amount: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	taxes: z
		.array(
			z.looseObject({
				tax_amount: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				tax_rate: z.string().nullish(),
			}),
		)
		.nullish(),
	issue_date: z.string().nullish(),
	due_date: z.string().nullish(),
	payment_date: z.string().nullish(),
	scheduled_date: z.string().nullish(),
	status: z.json().nullish(),
	iban: z.string().nullish(),
	initiator_id: reference.nullish(),
	source_type: z.string().nullish(),
	source: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	attachment_id: reference.nullish(),
	display_attachment_id: reference.nullish(),
	is_attachment_invoice: z.boolean().nullish(),
	attachment_category: z.string().nullish(),
	is_attachment_non_financial: z.boolean().nullish(),
	analyzed_at: z.string().nullish(),
	matched_transactions_ids: z.array(reference).nullish(),
	matched_transactions: z
		.array(
			z.looseObject({
				subject_id: reference.nullish(),
				subject_type: z.string().nullish(),
				transaction_id: reference.nullish(),
			}),
		)
		.nullish(),
	transfer_ids: z.array(reference.nullable()).nullish(),
	request_transfer: z
		.looseObject({ id: reference.nullish(), initiator_id: reference.nullish() })
		.nullish(),
	einvoicing_lifecycle_events: z
		.array(
			z.looseObject({
				status_code: numeric.nullish(),
				reason: z.string().nullish(),
				reason_message: z.string().nullish(),
				timestamp: z.string().nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			integration_type: z.string().nullish(),
			connector: z.string().nullish(),
			accounting_recorded_at: z.string().nullish(),
			accounting_recorded_source: z.string().nullish(),
		})
		.nullish(),
	supplier_snapshot: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			iban: z.string().nullish(),
			tin: z.string().nullish(),
			vat_number: z.string().nullish(),
			email: z.string().nullish(),
			currency: z.string().nullish(),
			status: z.string().nullish(),
		})
		.nullish(),
	available_actions: z
		.looseObject({
			delete: z.boolean().nullish(),
			archive: z.boolean().nullish(),
			unarchive: z.boolean().nullish(),
			pay: z.boolean().nullish(),
			reasons: z
				.looseObject({
					pay: z.array(z.string()).nullish(),
					delete: z.array(z.string()).nullish(),
					archive: z.array(z.string()).nullish(),
					unarchive: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	declined_note: z.string().nullish(),
	approval_workflow: z
		.looseObject({
			approver_ids: z.array(reference).nullish(),
			supplier_invoice_request_id: reference.nullish(),
			verified_by: z.string().nullish(),
			last_approved_by: z.string().nullish(),
		})
		.nullish(),
	payable_amount: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	total_amount_credit_notes: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	is_credit_note: z.boolean().nullish(),
	has_suggested_credit_notes: z.boolean().nullish(),
	related_invoices: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				invoice_number: z.string().nullish(),
				total_amount: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				attachment_id: reference.nullish(),
				file_name: z.string().nullish(),
			}),
		)
		.nullish(),
	suggested_transactions: z
		.array(
			z.looseObject({ id: reference.nullish(), score: z.string().nullish() }),
		)
		.nullish(),
	buyer: z
		.looseObject({
			name: z.string().nullish(),
			tin: z.string().nullish(),
			vat_number: z.string().nullish(),
			address: z
				.looseObject({
					street_address: z.string().nullish(),
					zip_code: z.string().nullish(),
					city: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	seller: z
		.looseObject({
			name: z.string().nullish(),
			tin: z.string().nullish(),
			vat_number: z.string().nullish(),
			address: z
				.looseObject({
					street_address: z.string().nullish(),
					zip_code: z.string().nullish(),
					city: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	payment_means: z
		.array(
			z.looseObject({
				payee_name: z.string().nullish(),
				type: z.string().nullish(),
				code: z.string().nullish(),
			}),
		)
		.nullish(),
});
const supplierInvoicesUnmarkAsPaidOutput = z.looseObject({
	id: reference.nullish(),
	is_einvoice: z.boolean().nullish(),
	has_discrepancies: z.boolean().nullish(),
	e_invoice_type: z.string().nullish(),
	has_duplicates: z.boolean().nullish(),
	organization_id: reference.nullish(),
	supplier_id: reference.nullish(),
	self_invoice_id: reference.nullish(),
	issuer_name: z.string().nullish(),
	file_name: z.string().nullish(),
	invoice_number: z.string().nullish(),
	supplier_name: z.string().nullish(),
	vat_number: z.string().nullish(),
	tin_number: z.string().nullish(),
	description: z.string().nullish(),
	total_amount: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	total_amount_excluding_taxes: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	total_tax_amount: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	taxes: z
		.array(
			z.looseObject({
				tax_amount: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				tax_rate: z.string().nullish(),
			}),
		)
		.nullish(),
	issue_date: z.string().nullish(),
	due_date: z.string().nullish(),
	payment_date: z.string().nullish(),
	scheduled_date: z.string().nullish(),
	status: z.json().nullish(),
	iban: z.string().nullish(),
	initiator_id: reference.nullish(),
	source_type: z.string().nullish(),
	source: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	attachment_id: reference.nullish(),
	display_attachment_id: reference.nullish(),
	is_attachment_invoice: z.boolean().nullish(),
	attachment_category: z.string().nullish(),
	is_attachment_non_financial: z.boolean().nullish(),
	analyzed_at: z.string().nullish(),
	matched_transactions_ids: z.array(reference).nullish(),
	matched_transactions: z
		.array(
			z.looseObject({
				subject_id: reference.nullish(),
				subject_type: z.string().nullish(),
				transaction_id: reference.nullish(),
			}),
		)
		.nullish(),
	transfer_ids: z.array(reference.nullable()).nullish(),
	request_transfer: z
		.looseObject({ id: reference.nullish(), initiator_id: reference.nullish() })
		.nullish(),
	einvoicing_lifecycle_events: z
		.array(
			z.looseObject({
				status_code: numeric.nullish(),
				reason: z.string().nullish(),
				reason_message: z.string().nullish(),
				timestamp: z.string().nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			integration_type: z.string().nullish(),
			connector: z.string().nullish(),
			accounting_recorded_at: z.string().nullish(),
			accounting_recorded_source: z.string().nullish(),
		})
		.nullish(),
	supplier_snapshot: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			iban: z.string().nullish(),
			tin: z.string().nullish(),
			vat_number: z.string().nullish(),
			email: z.string().nullish(),
			currency: z.string().nullish(),
			status: z.string().nullish(),
		})
		.nullish(),
	available_actions: z
		.looseObject({
			delete: z.boolean().nullish(),
			archive: z.boolean().nullish(),
			unarchive: z.boolean().nullish(),
			pay: z.boolean().nullish(),
			reasons: z
				.looseObject({
					pay: z.array(z.string()).nullish(),
					delete: z.array(z.string()).nullish(),
					archive: z.array(z.string()).nullish(),
					unarchive: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	declined_note: z.string().nullish(),
	approval_workflow: z
		.looseObject({
			approver_ids: z.array(reference).nullish(),
			supplier_invoice_request_id: reference.nullish(),
			verified_by: z.string().nullish(),
			last_approved_by: z.string().nullish(),
		})
		.nullish(),
	payable_amount: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	total_amount_credit_notes: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	is_credit_note: z.boolean().nullish(),
	has_suggested_credit_notes: z.boolean().nullish(),
	related_invoices: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				invoice_number: z.string().nullish(),
				total_amount: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				attachment_id: reference.nullish(),
				file_name: z.string().nullish(),
			}),
		)
		.nullish(),
	suggested_transactions: z
		.array(
			z.looseObject({ id: reference.nullish(), score: z.string().nullish() }),
		)
		.nullish(),
	buyer: z
		.looseObject({
			name: z.string().nullish(),
			tin: z.string().nullish(),
			vat_number: z.string().nullish(),
			address: z
				.looseObject({
					street_address: z.string().nullish(),
					zip_code: z.string().nullish(),
					city: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	seller: z
		.looseObject({
			name: z.string().nullish(),
			tin: z.string().nullish(),
			vat_number: z.string().nullish(),
			address: z
				.looseObject({
					street_address: z.string().nullish(),
					zip_code: z.string().nullish(),
					city: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	payment_means: z
		.array(
			z.looseObject({
				payee_name: z.string().nullish(),
				type: z.string().nullish(),
				code: z.string().nullish(),
			}),
		)
		.nullish(),
});
const supplierInvoicesRejectOutput = z.looseObject({
	id: reference.nullish(),
	is_einvoice: z.boolean().nullish(),
	has_discrepancies: z.boolean().nullish(),
	e_invoice_type: z.string().nullish(),
	has_duplicates: z.boolean().nullish(),
	organization_id: reference.nullish(),
	supplier_id: reference.nullish(),
	self_invoice_id: reference.nullish(),
	issuer_name: z.string().nullish(),
	file_name: z.string().nullish(),
	invoice_number: z.string().nullish(),
	supplier_name: z.string().nullish(),
	vat_number: z.string().nullish(),
	tin_number: z.string().nullish(),
	description: z.string().nullish(),
	total_amount: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	total_amount_excluding_taxes: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	total_tax_amount: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	taxes: z
		.array(
			z.looseObject({
				tax_amount: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				tax_rate: z.string().nullish(),
			}),
		)
		.nullish(),
	issue_date: z.string().nullish(),
	due_date: z.string().nullish(),
	payment_date: z.string().nullish(),
	scheduled_date: z.string().nullish(),
	status: z.json().nullish(),
	iban: z.string().nullish(),
	initiator_id: reference.nullish(),
	source_type: z.string().nullish(),
	source: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	attachment_id: reference.nullish(),
	display_attachment_id: reference.nullish(),
	is_attachment_invoice: z.boolean().nullish(),
	attachment_category: z.string().nullish(),
	is_attachment_non_financial: z.boolean().nullish(),
	analyzed_at: z.string().nullish(),
	matched_transactions_ids: z.array(reference).nullish(),
	matched_transactions: z
		.array(
			z.looseObject({
				subject_id: reference.nullish(),
				subject_type: z.string().nullish(),
				transaction_id: reference.nullish(),
			}),
		)
		.nullish(),
	transfer_ids: z.array(reference.nullable()).nullish(),
	request_transfer: z
		.looseObject({ id: reference.nullish(), initiator_id: reference.nullish() })
		.nullish(),
	einvoicing_lifecycle_events: z
		.array(
			z.looseObject({
				status_code: numeric.nullish(),
				reason: z.string().nullish(),
				reason_message: z.string().nullish(),
				timestamp: z.string().nullish(),
			}),
		)
		.nullish(),
	meta: z
		.looseObject({
			integration_type: z.string().nullish(),
			connector: z.string().nullish(),
			accounting_recorded_at: z.string().nullish(),
			accounting_recorded_source: z.string().nullish(),
		})
		.nullish(),
	supplier_snapshot: z
		.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			iban: z.string().nullish(),
			tin: z.string().nullish(),
			vat_number: z.string().nullish(),
			email: z.string().nullish(),
			currency: z.string().nullish(),
			status: z.string().nullish(),
		})
		.nullish(),
	available_actions: z
		.looseObject({
			delete: z.boolean().nullish(),
			archive: z.boolean().nullish(),
			unarchive: z.boolean().nullish(),
			pay: z.boolean().nullish(),
			reasons: z
				.looseObject({
					pay: z.array(z.string()).nullish(),
					delete: z.array(z.string()).nullish(),
					archive: z.array(z.string()).nullish(),
					unarchive: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	declined_note: z.string().nullish(),
	approval_workflow: z
		.looseObject({
			approver_ids: z.array(reference).nullish(),
			supplier_invoice_request_id: reference.nullish(),
			verified_by: z.string().nullish(),
			last_approved_by: z.string().nullish(),
		})
		.nullish(),
	payable_amount: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	total_amount_credit_notes: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	is_credit_note: z.boolean().nullish(),
	has_suggested_credit_notes: z.boolean().nullish(),
	related_invoices: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				invoice_number: z.string().nullish(),
				total_amount: z
					.looseObject({
						value: z.string().nullish(),
						currency: z.string().nullish(),
					})
					.nullish(),
				attachment_id: reference.nullish(),
				file_name: z.string().nullish(),
			}),
		)
		.nullish(),
	suggested_transactions: z
		.array(
			z.looseObject({ id: reference.nullish(), score: z.string().nullish() }),
		)
		.nullish(),
	buyer: z
		.looseObject({
			name: z.string().nullish(),
			tin: z.string().nullish(),
			vat_number: z.string().nullish(),
			address: z
				.looseObject({
					street_address: z.string().nullish(),
					zip_code: z.string().nullish(),
					city: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	seller: z
		.looseObject({
			name: z.string().nullish(),
			tin: z.string().nullish(),
			vat_number: z.string().nullish(),
			address: z
				.looseObject({
					street_address: z.string().nullish(),
					zip_code: z.string().nullish(),
					city: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	payment_means: z
		.array(
			z.looseObject({
				payee_name: z.string().nullish(),
				type: z.string().nullish(),
				code: z.string().nullish(),
			}),
		)
		.nullish(),
});
const suppliersSearchOutput = z.looseObject({
	suppliers: z.array(
		z.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			currency: z.string().nullish(),
			default_vat_rate: numeric.nullish(),
			outstanding_balance: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			tax_identifiers: z
				.looseObject({
					vat_number: z.string().nullish(),
					tin_number: z.string().nullish(),
				})
				.nullish(),
			address: z
				.looseObject({
					street_address: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					city: z.string().nullish(),
					country_code: z.string().nullish(),
				})
				.nullish(),
			contact_info: z
				.looseObject({
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
				})
				.nullish(),
			e_invoicing: z
				.looseObject({ recipient_code: z.string().nullish() })
				.nullish(),
			payment_details: z.looseObject({ iban: z.string().nullish() }).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const suppliersGetOutput = z.looseObject({
	id: reference.nullish(),
	organization_id: reference.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	currency: z.string().nullish(),
	default_vat_rate: numeric.nullish(),
	outstanding_balance: z
		.looseObject({
			value: z.string().nullish(),
			currency: z.string().nullish(),
		})
		.nullish(),
	tax_identifiers: z
		.looseObject({
			vat_number: z.string().nullish(),
			tin_number: z.string().nullish(),
		})
		.nullish(),
	address: z
		.looseObject({
			street_address: z.string().nullish(),
			zip_code: z.string().nullish(),
			province_code: z.string().nullish(),
			city: z.string().nullish(),
			country_code: z.string().nullish(),
		})
		.nullish(),
	contact_info: z
		.looseObject({
			email: z.string().nullish(),
			phone_number: z.string().nullish(),
		})
		.nullish(),
	e_invoicing: z
		.looseObject({ recipient_code: z.string().nullish() })
		.nullish(),
	payment_details: z.looseObject({ iban: z.string().nullish() }).nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const suppliersCreateOutput = z.looseObject({
	supplier: z
		.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			currency: z.string().nullish(),
			default_vat_rate: numeric.nullish(),
			outstanding_balance: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			tax_identifiers: z
				.looseObject({
					vat_number: z.string().nullish(),
					tin_number: z.string().nullish(),
				})
				.nullish(),
			address: z
				.looseObject({
					street_address: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					city: z.string().nullish(),
					country_code: z.string().nullish(),
				})
				.nullish(),
			contact_info: z
				.looseObject({
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
				})
				.nullish(),
			e_invoicing: z
				.looseObject({ recipient_code: z.string().nullish() })
				.nullish(),
			payment_details: z.looseObject({ iban: z.string().nullish() }).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const suppliersReplaceOutput = z.looseObject({
	supplier: z
		.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			name: z.string().nullish(),
			status: z.string().nullish(),
			currency: z.string().nullish(),
			default_vat_rate: numeric.nullish(),
			outstanding_balance: z
				.looseObject({
					value: z.string().nullish(),
					currency: z.string().nullish(),
				})
				.nullish(),
			tax_identifiers: z
				.looseObject({
					vat_number: z.string().nullish(),
					tin_number: z.string().nullish(),
				})
				.nullish(),
			address: z
				.looseObject({
					street_address: z.string().nullish(),
					zip_code: z.string().nullish(),
					province_code: z.string().nullish(),
					city: z.string().nullish(),
					country_code: z.string().nullish(),
				})
				.nullish(),
			contact_info: z
				.looseObject({
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
				})
				.nullish(),
			e_invoicing: z
				.looseObject({ recipient_code: z.string().nullish() })
				.nullish(),
			payment_details: z.looseObject({ iban: z.string().nullish() }).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const webhookSubscriptionsListOutput = z.looseObject({
	subscriptions: z.array(
		z.looseObject({
			id: reference.nullish(),
			organization_id: reference.nullish(),
			membership_id: reference.nullish(),
			callback_url: z.string().nullish(),
			types: z.array(z.string()).nullish(),
			description: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	meta: z
		.looseObject({
			current_page: numeric.nullish(),
			next_page: numeric.nullish(),
			prev_page: numeric.nullish(),
			total_pages: numeric.nullish(),
			total_count: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const webhookSubscriptionsGetOutput = z.looseObject({
	id: reference.nullish(),
	organization_id: reference.nullish(),
	membership_id: reference.nullish(),
	callback_url: z.string().nullish(),
	types: z.array(z.string()),
	description: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const webhookSubscriptionsCreateOutput = z.looseObject({
	id: reference.nullish(),
	organization_id: reference.nullish(),
	membership_id: reference.nullish(),
	callback_url: z.string().nullish(),
	types: z.array(z.string()),
	description: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	secret: z.string().nullish(),
});
const webhookSubscriptionsReplaceOutput = z.looseObject({
	id: reference.nullish(),
	organization_id: reference.nullish(),
	membership_id: reference.nullish(),
	callback_url: z.string().nullish(),
	types: z.array(z.string()),
	description: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const webhookSubscriptionsDeleteOutput = z.null();
export const qontoEndpointOutputSchemas: {
	'organization.get': typeof organizationGetOutput;
	'organization.listMine': typeof organizationListMineOutput;
	'organization.getSubscription': typeof organizationGetSubscriptionOutput;
	'memberships.getMine': typeof membershipsGetMineOutput;
	'memberships.list': typeof membershipsListOutput;
	'memberships.invite': typeof membershipsInviteOutput;
	'teams.list': typeof teamsListOutput;
	'teams.create': typeof teamsCreateOutput;
	'teams.rename': typeof teamsRenameOutput;
	'labels.list': typeof labelsListOutput;
	'labels.get': typeof labelsGetOutput;
	'bankAccounts.list': typeof bankAccountsListOutput;
	'bankAccounts.get': typeof bankAccountsGetOutput;
	'bankAccounts.create': typeof bankAccountsCreateOutput;
	'bankAccounts.rename': typeof bankAccountsRenameOutput;
	'bankAccounts.close': typeof bankAccountsCloseOutput;
	'scaSessions.get': typeof scaSessionsGetOutput;
	'transactions.list': typeof transactionsListOutput;
	'transactions.get': typeof transactionsGetOutput;
	'transactions.listChildren': typeof transactionsListChildrenOutput;
	'transactions.listAttachments': typeof transactionsListAttachmentsOutput;
	'transactions.removeAttachment': typeof transactionsRemoveAttachmentOutput;
	'transactions.removeAllAttachments': typeof transactionsRemoveAllAttachmentsOutput;
	'attachments.get': typeof attachmentsGetOutput;
	'statements.list': typeof statementsListOutput;
	'statements.get': typeof statementsGetOutput;
	'cashFlowCategories.list': typeof cashFlowCategoriesListOutput;
	'cashFlowCategories.create': typeof cashFlowCategoriesCreateOutput;
	'cashFlowCategories.createSubcategory': typeof cashFlowCategoriesCreateSubcategoryOutput;
	'cashFlowCategories.update': typeof cashFlowCategoriesUpdateOutput;
	'cashFlowCategories.delete': typeof cashFlowCategoriesDeleteOutput;
	'cashFlowCategories.assign': typeof cashFlowCategoriesAssignOutput;
	'cashFlowCategories.unassign': typeof cashFlowCategoriesUnassignOutput;
	'cashFlowScenarios.list': typeof cashFlowScenariosListOutput;
	'cashFlowScenarios.create': typeof cashFlowScenariosCreateOutput;
	'cashFlowScenarios.update': typeof cashFlowScenariosUpdateOutput;
	'cashFlowScenarios.delete': typeof cashFlowScenariosDeleteOutput;
	'cashFlowTargets.list': typeof cashFlowTargetsListOutput;
	'cashFlowTargets.set': typeof cashFlowTargetsSetOutput;
	'cashFlowTargets.delete': typeof cashFlowTargetsDeleteOutput;
	'payees.verify': typeof payeesVerifyOutput;
	'payees.verifyMany': typeof payeesVerifyManyOutput;
	'sepaTransfers.list': typeof sepaTransfersListOutput;
	'sepaTransfers.get': typeof sepaTransfersGetOutput;
	'sepaTransfers.create': typeof sepaTransfersCreateOutput;
	'sepaTransfers.cancel': typeof sepaTransfersCancelOutput;
	'recurringTransfers.list': typeof recurringTransfersListOutput;
	'recurringTransfers.get': typeof recurringTransfersGetOutput;
	'recurringTransfers.create': typeof recurringTransfersCreateOutput;
	'recurringTransfers.cancel': typeof recurringTransfersCancelOutput;
	'bulkTransfers.list': typeof bulkTransfersListOutput;
	'bulkTransfers.get': typeof bulkTransfersGetOutput;
	'bulkTransfers.create': typeof bulkTransfersCreateOutput;
	'internalTransfers.create': typeof internalTransfersCreateOutput;
	'beneficiaries.list': typeof beneficiariesListOutput;
	'beneficiaries.get': typeof beneficiariesGetOutput;
	'beneficiaries.create': typeof beneficiariesCreateOutput;
	'beneficiaries.update': typeof beneficiariesUpdateOutput;
	'beneficiaries.untrust': typeof beneficiariesUntrustOutput;
	'beneficiaries.delete': typeof beneficiariesDeleteOutput;
	'international.getEligibility': typeof internationalGetEligibilityOutput;
	'international.listCurrencies': typeof internationalListCurrenciesOutput;
	'international.listBeneficiaries': typeof internationalListBeneficiariesOutput;
	'international.listTransfers': typeof internationalListTransfersOutput;
	'international.getTransfer': typeof internationalGetTransferOutput;
	'international.createQuote': typeof internationalCreateQuoteOutput;
	'international.getBeneficiaryRequirements': typeof internationalGetBeneficiaryRequirementsOutput;
	'international.createBeneficiary': typeof internationalCreateBeneficiaryOutput;
	'international.updateBeneficiary': typeof internationalUpdateBeneficiaryOutput;
	'international.deleteBeneficiary': typeof internationalDeleteBeneficiaryOutput;
	'international.getTransferRequirements': typeof internationalGetTransferRequirementsOutput;
	'international.createTransfer': typeof internationalCreateTransferOutput;
	'requests.list': typeof requestsListOutput;
	'requests.decline': typeof requestsDeclineOutput;
	'requests.createTransfer': typeof requestsCreateTransferOutput;
	'requests.createTransfers': typeof requestsCreateTransfersOutput;
	'requests.createFlashCard': typeof requestsCreateFlashCardOutput;
	'requests.createVirtualCard': typeof requestsCreateVirtualCardOutput;
	'cards.list': typeof cardsListOutput;
	'cards.listAppearances': typeof cardsListAppearancesOutput;
	'cards.create': typeof cardsCreateOutput;
	'cards.createMany': typeof cardsCreateManyOutput;
	'cards.lock': typeof cardsLockOutput;
	'cards.unlock': typeof cardsUnlockOutput;
	'cards.discard': typeof cardsDiscardOutput;
	'cards.reportLost': typeof cardsReportLostOutput;
	'cards.reportStolen': typeof cardsReportStolenOutput;
	'cards.rename': typeof cardsRenameOutput;
	'cards.updateLimits': typeof cardsUpdateLimitsOutput;
	'cards.updateOptions': typeof cardsUpdateOptionsOutput;
	'cards.updateRestrictions': typeof cardsUpdateRestrictionsOutput;
	'paymentLinks.list': typeof paymentLinksListOutput;
	'paymentLinks.get': typeof paymentLinksGetOutput;
	'paymentLinks.listPayments': typeof paymentLinksListPaymentsOutput;
	'paymentLinks.listMethods': typeof paymentLinksListMethodsOutput;
	'paymentLinks.getStatus': typeof paymentLinksGetStatusOutput;
	'paymentLinks.create': typeof paymentLinksCreateOutput;
	'paymentLinks.deactivate': typeof paymentLinksDeactivateOutput;
	'terminals.list': typeof terminalsListOutput;
	'terminals.getPayment': typeof terminalsGetPaymentOutput;
	'terminals.createPayment': typeof terminalsCreatePaymentOutput;
	'directDebitMandates.list': typeof directDebitMandatesListOutput;
	'directDebitMandates.get': typeof directDebitMandatesGetOutput;
	'directDebitMandates.revealSignUrl': typeof directDebitMandatesRevealSignUrlOutput;
	'directDebitMandates.create': typeof directDebitMandatesCreateOutput;
	'directDebitMandates.cancel': typeof directDebitMandatesCancelOutput;
	'directDebitSubscriptions.list': typeof directDebitSubscriptionsListOutput;
	'directDebitSubscriptions.get': typeof directDebitSubscriptionsGetOutput;
	'directDebitSubscriptions.create': typeof directDebitSubscriptionsCreateOutput;
	'directDebitSubscriptions.cancel': typeof directDebitSubscriptionsCancelOutput;
	'directDebitCollections.list': typeof directDebitCollectionsListOutput;
	'directDebitCollections.get': typeof directDebitCollectionsGetOutput;
	'clients.list': typeof clientsListOutput;
	'clients.get': typeof clientsGetOutput;
	'clients.create': typeof clientsCreateOutput;
	'clients.update': typeof clientsUpdateOutput;
	'clients.delete': typeof clientsDeleteOutput;
	'products.list': typeof productsListOutput;
	'products.get': typeof productsGetOutput;
	'products.create': typeof productsCreateOutput;
	'products.delete': typeof productsDeleteOutput;
	'clientInvoices.list': typeof clientInvoicesListOutput;
	'clientInvoices.get': typeof clientInvoicesGetOutput;
	'clientInvoices.revealUrl': typeof clientInvoicesRevealUrlOutput;
	'clientInvoices.createDraft': typeof clientInvoicesCreateDraftOutput;
	'clientInvoices.issue': typeof clientInvoicesIssueOutput;
	'clientInvoices.updateDraft': typeof clientInvoicesUpdateDraftOutput;
	'clientInvoices.finalize': typeof clientInvoicesFinalizeOutput;
	'clientInvoices.cancel': typeof clientInvoicesCancelOutput;
	'clientInvoices.markAsPaid': typeof clientInvoicesMarkAsPaidOutput;
	'clientInvoices.unmarkAsPaid': typeof clientInvoicesUnmarkAsPaidOutput;
	'clientInvoices.delete': typeof clientInvoicesDeleteOutput;
	'clientInvoices.send': typeof clientInvoicesSendOutput;
	'clientInvoices.sendByEinvoice': typeof clientInvoicesSendByEinvoiceOutput;
	'clientInvoices.getUpload': typeof clientInvoicesGetUploadOutput;
	'eInvoicing.getSettings': typeof eInvoicingGetSettingsOutput;
	'invoicingSettings.get': typeof invoicingSettingsGetOutput;
	'invoicingSettings.update': typeof invoicingSettingsUpdateOutput;
	'creditNotes.list': typeof creditNotesListOutput;
	'creditNotes.get': typeof creditNotesGetOutput;
	'creditNotes.create': typeof creditNotesCreateOutput;
	'creditNotes.send': typeof creditNotesSendOutput;
	'quotes.list': typeof quotesListOutput;
	'quotes.get': typeof quotesGetOutput;
	'quotes.revealUrl': typeof quotesRevealUrlOutput;
	'quotes.create': typeof quotesCreateOutput;
	'quotes.update': typeof quotesUpdateOutput;
	'quotes.delete': typeof quotesDeleteOutput;
	'quotes.send': typeof quotesSendOutput;
	'recurringInvoices.list': typeof recurringInvoicesListOutput;
	'recurringInvoices.get': typeof recurringInvoicesGetOutput;
	'recurringInvoices.create': typeof recurringInvoicesCreateOutput;
	'recurringInvoices.validate': typeof recurringInvoicesValidateOutput;
	'recurringInvoices.replace': typeof recurringInvoicesReplaceOutput;
	'recurringInvoices.suspend': typeof recurringInvoicesSuspendOutput;
	'recurringInvoices.reactivate': typeof recurringInvoicesReactivateOutput;
	'recurringInvoices.cancel': typeof recurringInvoicesCancelOutput;
	'reminders.list': typeof remindersListOutput;
	'reminders.get': typeof remindersGetOutput;
	'reminders.set': typeof remindersSetOutput;
	'reminders.replace': typeof remindersReplaceOutput;
	'reminders.delete': typeof remindersDeleteOutput;
	'supplierInvoices.list': typeof supplierInvoicesListOutput;
	'supplierInvoices.get': typeof supplierInvoicesGetOutput;
	'supplierInvoices.markAsPaid': typeof supplierInvoicesMarkAsPaidOutput;
	'supplierInvoices.unmarkAsPaid': typeof supplierInvoicesUnmarkAsPaidOutput;
	'supplierInvoices.reject': typeof supplierInvoicesRejectOutput;
	'suppliers.search': typeof suppliersSearchOutput;
	'suppliers.get': typeof suppliersGetOutput;
	'suppliers.create': typeof suppliersCreateOutput;
	'suppliers.replace': typeof suppliersReplaceOutput;
	'webhookSubscriptions.list': typeof webhookSubscriptionsListOutput;
	'webhookSubscriptions.get': typeof webhookSubscriptionsGetOutput;
	'webhookSubscriptions.create': typeof webhookSubscriptionsCreateOutput;
	'webhookSubscriptions.replace': typeof webhookSubscriptionsReplaceOutput;
	'webhookSubscriptions.delete': typeof webhookSubscriptionsDeleteOutput;
} = {
	'organization.get': organizationGetOutput,
	'organization.listMine': organizationListMineOutput,
	'organization.getSubscription': organizationGetSubscriptionOutput,
	'memberships.getMine': membershipsGetMineOutput,
	'memberships.list': membershipsListOutput,
	'memberships.invite': membershipsInviteOutput,
	'teams.list': teamsListOutput,
	'teams.create': teamsCreateOutput,
	'teams.rename': teamsRenameOutput,
	'labels.list': labelsListOutput,
	'labels.get': labelsGetOutput,
	'bankAccounts.list': bankAccountsListOutput,
	'bankAccounts.get': bankAccountsGetOutput,
	'bankAccounts.create': bankAccountsCreateOutput,
	'bankAccounts.rename': bankAccountsRenameOutput,
	'bankAccounts.close': bankAccountsCloseOutput,
	'scaSessions.get': scaSessionsGetOutput,
	'transactions.list': transactionsListOutput,
	'transactions.get': transactionsGetOutput,
	'transactions.listChildren': transactionsListChildrenOutput,
	'transactions.listAttachments': transactionsListAttachmentsOutput,
	'transactions.removeAttachment': transactionsRemoveAttachmentOutput,
	'transactions.removeAllAttachments': transactionsRemoveAllAttachmentsOutput,
	'attachments.get': attachmentsGetOutput,
	'statements.list': statementsListOutput,
	'statements.get': statementsGetOutput,
	'cashFlowCategories.list': cashFlowCategoriesListOutput,
	'cashFlowCategories.create': cashFlowCategoriesCreateOutput,
	'cashFlowCategories.createSubcategory':
		cashFlowCategoriesCreateSubcategoryOutput,
	'cashFlowCategories.update': cashFlowCategoriesUpdateOutput,
	'cashFlowCategories.delete': cashFlowCategoriesDeleteOutput,
	'cashFlowCategories.assign': cashFlowCategoriesAssignOutput,
	'cashFlowCategories.unassign': cashFlowCategoriesUnassignOutput,
	'cashFlowScenarios.list': cashFlowScenariosListOutput,
	'cashFlowScenarios.create': cashFlowScenariosCreateOutput,
	'cashFlowScenarios.update': cashFlowScenariosUpdateOutput,
	'cashFlowScenarios.delete': cashFlowScenariosDeleteOutput,
	'cashFlowTargets.list': cashFlowTargetsListOutput,
	'cashFlowTargets.set': cashFlowTargetsSetOutput,
	'cashFlowTargets.delete': cashFlowTargetsDeleteOutput,
	'payees.verify': payeesVerifyOutput,
	'payees.verifyMany': payeesVerifyManyOutput,
	'sepaTransfers.list': sepaTransfersListOutput,
	'sepaTransfers.get': sepaTransfersGetOutput,
	'sepaTransfers.create': sepaTransfersCreateOutput,
	'sepaTransfers.cancel': sepaTransfersCancelOutput,
	'recurringTransfers.list': recurringTransfersListOutput,
	'recurringTransfers.get': recurringTransfersGetOutput,
	'recurringTransfers.create': recurringTransfersCreateOutput,
	'recurringTransfers.cancel': recurringTransfersCancelOutput,
	'bulkTransfers.list': bulkTransfersListOutput,
	'bulkTransfers.get': bulkTransfersGetOutput,
	'bulkTransfers.create': bulkTransfersCreateOutput,
	'internalTransfers.create': internalTransfersCreateOutput,
	'beneficiaries.list': beneficiariesListOutput,
	'beneficiaries.get': beneficiariesGetOutput,
	'beneficiaries.create': beneficiariesCreateOutput,
	'beneficiaries.update': beneficiariesUpdateOutput,
	'beneficiaries.untrust': beneficiariesUntrustOutput,
	'beneficiaries.delete': beneficiariesDeleteOutput,
	'international.getEligibility': internationalGetEligibilityOutput,
	'international.listCurrencies': internationalListCurrenciesOutput,
	'international.listBeneficiaries': internationalListBeneficiariesOutput,
	'international.listTransfers': internationalListTransfersOutput,
	'international.getTransfer': internationalGetTransferOutput,
	'international.createQuote': internationalCreateQuoteOutput,
	'international.getBeneficiaryRequirements':
		internationalGetBeneficiaryRequirementsOutput,
	'international.createBeneficiary': internationalCreateBeneficiaryOutput,
	'international.updateBeneficiary': internationalUpdateBeneficiaryOutput,
	'international.deleteBeneficiary': internationalDeleteBeneficiaryOutput,
	'international.getTransferRequirements':
		internationalGetTransferRequirementsOutput,
	'international.createTransfer': internationalCreateTransferOutput,
	'requests.list': requestsListOutput,
	'requests.decline': requestsDeclineOutput,
	'requests.createTransfer': requestsCreateTransferOutput,
	'requests.createTransfers': requestsCreateTransfersOutput,
	'requests.createFlashCard': requestsCreateFlashCardOutput,
	'requests.createVirtualCard': requestsCreateVirtualCardOutput,
	'cards.list': cardsListOutput,
	'cards.listAppearances': cardsListAppearancesOutput,
	'cards.create': cardsCreateOutput,
	'cards.createMany': cardsCreateManyOutput,
	'cards.lock': cardsLockOutput,
	'cards.unlock': cardsUnlockOutput,
	'cards.discard': cardsDiscardOutput,
	'cards.reportLost': cardsReportLostOutput,
	'cards.reportStolen': cardsReportStolenOutput,
	'cards.rename': cardsRenameOutput,
	'cards.updateLimits': cardsUpdateLimitsOutput,
	'cards.updateOptions': cardsUpdateOptionsOutput,
	'cards.updateRestrictions': cardsUpdateRestrictionsOutput,
	'paymentLinks.list': paymentLinksListOutput,
	'paymentLinks.get': paymentLinksGetOutput,
	'paymentLinks.listPayments': paymentLinksListPaymentsOutput,
	'paymentLinks.listMethods': paymentLinksListMethodsOutput,
	'paymentLinks.getStatus': paymentLinksGetStatusOutput,
	'paymentLinks.create': paymentLinksCreateOutput,
	'paymentLinks.deactivate': paymentLinksDeactivateOutput,
	'terminals.list': terminalsListOutput,
	'terminals.getPayment': terminalsGetPaymentOutput,
	'terminals.createPayment': terminalsCreatePaymentOutput,
	'directDebitMandates.list': directDebitMandatesListOutput,
	'directDebitMandates.get': directDebitMandatesGetOutput,
	'directDebitMandates.revealSignUrl': directDebitMandatesRevealSignUrlOutput,
	'directDebitMandates.create': directDebitMandatesCreateOutput,
	'directDebitMandates.cancel': directDebitMandatesCancelOutput,
	'directDebitSubscriptions.list': directDebitSubscriptionsListOutput,
	'directDebitSubscriptions.get': directDebitSubscriptionsGetOutput,
	'directDebitSubscriptions.create': directDebitSubscriptionsCreateOutput,
	'directDebitSubscriptions.cancel': directDebitSubscriptionsCancelOutput,
	'directDebitCollections.list': directDebitCollectionsListOutput,
	'directDebitCollections.get': directDebitCollectionsGetOutput,
	'clients.list': clientsListOutput,
	'clients.get': clientsGetOutput,
	'clients.create': clientsCreateOutput,
	'clients.update': clientsUpdateOutput,
	'clients.delete': clientsDeleteOutput,
	'products.list': productsListOutput,
	'products.get': productsGetOutput,
	'products.create': productsCreateOutput,
	'products.delete': productsDeleteOutput,
	'clientInvoices.list': clientInvoicesListOutput,
	'clientInvoices.get': clientInvoicesGetOutput,
	'clientInvoices.revealUrl': clientInvoicesRevealUrlOutput,
	'clientInvoices.createDraft': clientInvoicesCreateDraftOutput,
	'clientInvoices.issue': clientInvoicesIssueOutput,
	'clientInvoices.updateDraft': clientInvoicesUpdateDraftOutput,
	'clientInvoices.finalize': clientInvoicesFinalizeOutput,
	'clientInvoices.cancel': clientInvoicesCancelOutput,
	'clientInvoices.markAsPaid': clientInvoicesMarkAsPaidOutput,
	'clientInvoices.unmarkAsPaid': clientInvoicesUnmarkAsPaidOutput,
	'clientInvoices.delete': clientInvoicesDeleteOutput,
	'clientInvoices.send': clientInvoicesSendOutput,
	'clientInvoices.sendByEinvoice': clientInvoicesSendByEinvoiceOutput,
	'clientInvoices.getUpload': clientInvoicesGetUploadOutput,
	'eInvoicing.getSettings': eInvoicingGetSettingsOutput,
	'invoicingSettings.get': invoicingSettingsGetOutput,
	'invoicingSettings.update': invoicingSettingsUpdateOutput,
	'creditNotes.list': creditNotesListOutput,
	'creditNotes.get': creditNotesGetOutput,
	'creditNotes.create': creditNotesCreateOutput,
	'creditNotes.send': creditNotesSendOutput,
	'quotes.list': quotesListOutput,
	'quotes.get': quotesGetOutput,
	'quotes.revealUrl': quotesRevealUrlOutput,
	'quotes.create': quotesCreateOutput,
	'quotes.update': quotesUpdateOutput,
	'quotes.delete': quotesDeleteOutput,
	'quotes.send': quotesSendOutput,
	'recurringInvoices.list': recurringInvoicesListOutput,
	'recurringInvoices.get': recurringInvoicesGetOutput,
	'recurringInvoices.create': recurringInvoicesCreateOutput,
	'recurringInvoices.validate': recurringInvoicesValidateOutput,
	'recurringInvoices.replace': recurringInvoicesReplaceOutput,
	'recurringInvoices.suspend': recurringInvoicesSuspendOutput,
	'recurringInvoices.reactivate': recurringInvoicesReactivateOutput,
	'recurringInvoices.cancel': recurringInvoicesCancelOutput,
	'reminders.list': remindersListOutput,
	'reminders.get': remindersGetOutput,
	'reminders.set': remindersSetOutput,
	'reminders.replace': remindersReplaceOutput,
	'reminders.delete': remindersDeleteOutput,
	'supplierInvoices.list': supplierInvoicesListOutput,
	'supplierInvoices.get': supplierInvoicesGetOutput,
	'supplierInvoices.markAsPaid': supplierInvoicesMarkAsPaidOutput,
	'supplierInvoices.unmarkAsPaid': supplierInvoicesUnmarkAsPaidOutput,
	'supplierInvoices.reject': supplierInvoicesRejectOutput,
	'suppliers.search': suppliersSearchOutput,
	'suppliers.get': suppliersGetOutput,
	'suppliers.create': suppliersCreateOutput,
	'suppliers.replace': suppliersReplaceOutput,
	'webhookSubscriptions.list': webhookSubscriptionsListOutput,
	'webhookSubscriptions.get': webhookSubscriptionsGetOutput,
	'webhookSubscriptions.create': webhookSubscriptionsCreateOutput,
	'webhookSubscriptions.replace': webhookSubscriptionsReplaceOutput,
	'webhookSubscriptions.delete': webhookSubscriptionsDeleteOutput,
};
