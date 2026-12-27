import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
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
// Only looks at which fields are set.
const together = (a: string, b: string) => (v: object) =>
	(Reflect.get(v, a) === undefined) === (Reflect.get(v, b) === undefined);
// The number that impact.com gives a partner, a program and so on.
const amount = z.number().min(0);
// Fields of the program's own, such as Text1 or Money2.
const customFields = z
	.record(
		z
			.string()
			.regex(
				/^(Text([1-9]|[1-4]\d|50)|Numeric([1-9]|10)|Money[1-3]|Date([1-9]|1[0-5]))$/,
			),
		z.union([z.string(), z.number()]),
	)
	.describe(
		'Your own fields: Text1 to Text50, Numeric1 to Numeric10, Money1 to Money3, Date1 to Date10.',
	);
const line = {
	Sku: z.string().min(1),
	Name: z.string().optional(),
	Category: z.string().optional(),
	SubCategory: z.string().optional(),
	Quantity: z.number().int().min(0).optional(),
	Price: amount
		.optional()
		.describe('For one piece. Give this or SubTotal, not both.'),
	SubTotal: amount
		.optional()
		.describe('For the whole line. Give this or Price, not both.'),
	Discount: amount.optional().describe('Off each piece, as an amount.'),
	DiscountRate: z
		.number()
		.min(0)
		.max(100)
		.optional()
		.describe('Off each piece, in percent.'),
	TotalDiscount: amount
		.optional()
		.describe('Off the whole line, as an amount.'),
	PromoCode: z.string().optional(),
	Brand: z.string().optional(),
	Mpn: z.string().optional(),
	DeliveryType: z.string().optional(),
};
const onePrice = (v: { Price?: number; SubTotal?: number }) =>
	v.Price === undefined || v.SubTotal === undefined;
const lines = z
	.array(
		z
			.strictObject({
				...line,
				OnSale: z
					.boolean()
					.optional()
					.describe('Left out, it counts as not on sale.'),
				Commissionable: z.boolean().optional(),
			})
			.refine(onePrice, {
				path: ['SubTotal'],
				message: 'Give Price or SubTotal, not both',
			}),
	)
	.min(1);
const partnerLines = z
	.array(
		z.strictObject(line).refine(onePrice, {
			path: ['SubTotal'],
			message: 'Give Price or SubTotal, not both',
		}),
	)
	.min(1);
const inquiryLines = z
	.array(
		z.strictObject({
			Sku: z.string().optional(),
			Name: z.string().optional(),
			Category: z.string().optional(),
			SubCategory: z.string().optional(),
			MPN: z.string().optional(),
			TotalRebate: amount.optional(),
			Qty: z.number().int().optional(),
			Subtotal: amount.optional(),
		}),
	)
	.min(1);
// The names come from the report itself.
const filters = z
	.record(
		z.string().regex(/^[A-Za-z][\w-]*$/),
		z.union([z.string(), z.number(), z.boolean()]),
	)
	.describe(
		'Filters by the names that reports.describe lists, such as {"START_DATE":"2027-01-01","END_DATE":"2027-01-31"}.',
	);
const hashed = z
	.string()
	.regex(
		/^([a-f\d]{40}|[a-f\d]{64})$/i,
		'Send the SHA-1 or SHA-256 hash of the address, not the address',
	);
const job = z.looseObject({
	Id: z.string(),
	Status: z
		.string()
		.describe('QUEUED, RUNNING, COMPLETED, CANCELLED, ERROR or FAILED.'),
	Type: z.string().nullish(),
	ProgramId: reference.nullish(),
	CreatedBy: z.string().nullish(),
	CreatedDate: z.string().nullish(),
	StartedDate: z.string().nullish(),
	CompletedDate: z.string().nullish(),
	AbandonedDate: z.string().nullish(),
	CancelledDate: z.string().nullish(),
	FailedDate: z.string().nullish(),
	LastProgressUpdateDate: z.string().nullish(),
	StatusMessage: z.string().nullish(),
	RecordsProcessed: numeric.nullish(),
	PercentageComplete: numeric.nullish(),
	Replayable: z.union([z.boolean(), z.string()]).nullish(),
	ResultUri: z.string().nullish(),
});
const report = z.looseObject({
	Id: z.string(),
	Name: z.string().nullish(),
	Category: z.string().nullish(),
	Description: z.string().nullish(),
	ApiAccessible: z
		.union([z.boolean(), z.string()])
		.nullish()
		.describe('Only a report with true here can be run or exported.'),
	MetaDataUri: z.string().nullish(),
	DeferredApiRunUri: z.string().nullish(),
	ApiRunUri: z.string().nullish(),
	RunUri: z.string().nullish(),
});
// A report has the columns that reports.describe lists.
const row = z.record(z.string(), z.json());
const paging = {
	'@page': reference.nullish(),
	'@numpages': reference.nullish(),
	'@pagesize': reference.nullish(),
	'@total': reference.nullish(),
	'@nextpageuri': reference.nullish(),
};

const brandAccountGetInput = z.strictObject({
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandAccountUpdateInput = z.strictObject({
	body: some(
		z.strictObject({
			CompanyName: z
				.string()
				.optional()
				.describe('The name used for the account.'),
			Website: z.url().optional().describe('The official company website URL.'),
			PrimaryPhoneNumber: z
				.string()
				.optional()
				.describe('The primary domestic contact number.'),
			PrimaryPhoneNumberCountry: z
				.string()
				.optional()
				.describe(
					'Two-letter country code for the primary phone number (required if PrimaryPhoneNumber is provided).',
				),
			SecondaryPhoneNumber: z
				.string()
				.optional()
				.describe('A secondary domestic contact phone number.'),
			SecondaryPhoneNumberCountry: z
				.string()
				.optional()
				.describe(
					'Two-letter country code for the secondary phone number (required if SecondaryPhoneNumber is provided).',
				),
			OrganizationType: z
				.enum([
					'NONP_GOV',
					'CORP',
					'SOLE_IND',
					'LLC_LLP_LLS',
					'TRUST',
					'SOLE_TRD',
					'PARTNERS',
					'LLC',
					'LLP',
					'COMPANY',
					'GOVERNMENT',
					'OTHER',
				])
				.optional()
				.describe('Organization type for the account.'),
			CorporateAddressLine1: z
				.string()
				.optional()
				.describe('Address line 1 for the corporate address.'),
			CorporateAddressLine2: z
				.string()
				.optional()
				.describe('Address line 2 for the corporate address.'),
			CorporateAddressCity: z
				.string()
				.optional()
				.describe('City for the corporate address.'),
			CorporateAddressPostalCode: z
				.string()
				.optional()
				.describe('Postal code for the corporate address.'),
			CorporateAddressCountry: z
				.string()
				.optional()
				.describe('Two-letter country code for the corporate address.'),
			BillingAddressLine1: z
				.string()
				.optional()
				.describe('Address line 1 for the billing address.'),
			BillingAddressLine2: z
				.string()
				.optional()
				.describe('Address line 2 for the billing address.'),
			BillingAddressCity: z
				.string()
				.optional()
				.describe('City for the billing address.'),
			BillingAddressPostalCode: z
				.string()
				.optional()
				.describe('Postal code for the billing address.'),
			BillingAddressCountry: z
				.string()
				.optional()
				.describe('Two-letter country code for the billing address.'),
		}),
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandAccountListLegalEntitiesInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandAccountGetLegalEntityInput = z.strictObject({
	LegalEntityId: segment.describe(
		'The unique identifier for the legal entity.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandProgramsListInput = z.strictObject({
	Name: z.string().optional().describe('Filter by program name.'),
	State: z
		.enum([
			'ACTIVE',
			'AWAITING_REVIEW',
			'CANCELLED',
			'CLOSED',
			'DEACTIVATED',
			'DELINQUENT',
			'REJECTED',
			'SETUP',
			'SETUP_COMPLETE',
		])
		.optional()
		.describe('Filter by program state.'),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandProgramsGetInput = z.strictObject({
	CampaignId: segment.describe(
		'The unique identifier for the program (campaign).',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandProgramsListUnsubscribedInput = z.strictObject({
	CampaignId: segment.describe('The unique identifier for the program.'),
	PartnerId: identifier.optional().describe('Filter by partner ID.'),
	UserEmail: email.optional().describe('Filter by a specific user email.'),
	Page: z.number().int().min(1).describe('The first page is 1.').optional(),
	PageSize: z
		.number()
		.int()
		.min(1)
		.describe('Records on a page. The usual size is 1000.')
		.optional(),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandProgramsUnsubscribeContactInput = z.strictObject({
	CampaignId: segment.describe('The unique identifier for the program.'),
	body: z.strictObject({
		PartnerId: identifier.describe(
			'The unique identifier for the Partner associated with the contact.',
		),
		UserEmail: email.describe(
			'The email address of the contact to unsubscribe.',
		),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandProgramsListRoutingRulesInput = z.strictObject({
	ProgramId: segment.describe('The ID of the program to retrieve rules from.'),
	Name: z.string().optional(),
	Condition: z
		.enum([
			'IP_ADDRESS',
			'SHARED_ID',
			'COUNTRY',
			'REGION',
			'AD_STATUS',
			'SUB_ID1',
			'SUB_ID2',
			'SUB_ID3',
			'MP_ID',
			'DEVICE_TYPE',
			'REF_URL',
			'LANDING_PAGE',
			'SKU',
			'AD_ID',
			'CURRENT_DATE',
			'RANDOM',
			'MOBILE_FALLBACK',
		])
		.optional(),
	Action: z.enum(['REDIRECT', 'BLOCK', 'INTERSTITIAL']).optional(),
	Rank: z.enum(['HIGH', 'MEDIUM', 'LOW']).optional(),
	State: z.enum(['RUNNING', 'PAUSED', 'ENDED', 'ARCHIVED']).optional(),
	Source: z.enum(['GENERIC', 'AD', 'COMPLIANCE', 'TASK']).optional(),
	StartDateBefore: moment
		.optional()
		.describe(
			'Return routing rules that start before a specific date and time (ISO 8601).',
		),
	StartDateAfter: moment
		.optional()
		.describe(
			'Return routing rules that start after a specific date and time (ISO 8601).',
		),
	EndDateBefore: moment
		.optional()
		.describe(
			'Return routing rules that end before a specific date and time (ISO 8601).',
		),
	EndDateAfter: moment
		.optional()
		.describe(
			'Return routing rules that end after a specific date and time (ISO 8601).',
		),
	DateLastUpdateBefore: moment
		.optional()
		.describe(
			'Return routing rules that were last updated before a specific date and time (ISO 8601).',
		),
	DateLastUpdatedAfter: moment
		.optional()
		.describe(
			'Return routing rules that were last updated after a specific date and time (ISO 8601).',
		),
	DateCreatedBefore: moment
		.optional()
		.describe(
			'Return routing rules that were created before a specific date and time (ISO 8601).',
		),
	DateCreatedAfter: moment
		.optional()
		.describe(
			'Return routing rules that were created after a specific date and time (ISO 8601).',
		),
	CreatedBy: z
		.string()
		.optional()
		.describe(
			'Return routing rules that were created by a specific account user.',
		),
	LastUpdatedBy: z
		.string()
		.optional()
		.describe(
			'Return routing rules that were last updated by a specific account user.',
		),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandProgramsGetRoutingRuleInput = z.strictObject({
	ProgramId: segment,
	RuleId: segment.describe('The unique identifier for the routing rule.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandPartnersListInput = z.strictObject({
	Id: identifier
		.optional()
		.describe(
			'Filter by one or more specific partner IDs, provided as a comma-separated list.',
		),
	CampaignId: identifier
		.optional()
		.describe(
			'Filter to list only partners joined to the specified campaign (program).',
		),
	GroupId: identifier
		.optional()
		.describe(
			'Filter to list only partners that are part of a specific partner group.',
		),
	Country: z
		.string()
		.optional()
		.describe(
			'Filter to list only partners from a specific country. Possible values: `US`, `UK`, `CANADA`, `AUSTRALIA`, `GERMANY`, `FRANCE`, `AFGHANISTAN`, `ALAND ISLANDS`, `ALBANIA`, `ALGERIA`, `AMERICANSAMOA`, `ANDORRA`, `ANGOLA`, `ANGUILLA`, `ANTARCTICA`, `ANTIGUABARBUDA`, `ARGENTINA`, `ARMENIA`, `ARUBA`, `AUSTRIA`, `AZERBAIJAN`, `BAHAMAS`, `BAHRAIN`, `BANGLADESH`, `BARBADOS`, `BELARUS`, `BELGIUM`, `BELIZE`, `BENIN`, `BERMUDA`, `BHUTAN`, `BOLIVIA`, `BOSNIAHERZEGOVINA`, `BOTSWANA`, `BRAZIL`, `BRITISHINDIANOCEANTERRITORY`, `BRUNEIDARUSSALAM`, `BULGARIA`, `BURKINAFASO`, `BURUNDI`, `CAMBODIA`, `CAMEROON`, `CAPVERDE`, `CAYMANISLANDS`, `CENTRALAFRICANREPUBLIC`, `CHAD`, `CHILE`, `CHINA`, `CHRISTMASISLAND`, `COCOSISLANDS`, `COLOMBIA`, `COMOROS`, `CONGO`, `DEMOCRATICREPUBLICCONGO`, `COOKISLANDS`, `COSTARICA`, `IVORYCOAST`, `CROATIA`, `CUBA`, `CYPRUS`, `CZECHREPUBLIC`, `DENMARK`, `DIJIBOUTI`, `DOMINICA`, `DOMINICANREPUBLIC`, `ECUADOR`, `EGYPT`, `ELSALVADOR`, `EQUATORIALGUINEA`, `ERITREA`, `ESTONIA`, `ETHIOPIA`, `FALKLANDISLANDS`, `FAROEISLANDS`, `FIJI`, `FINLAND`, `FRENCHGUIANA`, `FRENCHPOLYNESIA`, `FRENCHSOUTHERNTERRITORIES`, `GABON`, `GAMBIA`, `GEORGIA`, `GHANA`, `GIBRALTAR`, `GREECE`, `GREENLAND`, `GRENADA`, `GUADELOUPE`, `GUAM`, `GUATEMALA`, `GUERNSEY`, `GUINEA`, `GUINEABISSAU`, `GUYANA`, `HAITI`, `VATICAN`, `HONDURAS`, `HONGKONG`, `HUNGARY`, `ICELAND`, `INDIA`, `INDONESIA`, `IRAN`, `IRAQ`, `IRELAND`, `ISLE OF MAN`, `ISRAEL`, `ITALY`, `JAMAICA`, `JAPAN`, `JERSEY`, `JORDAN`, `KAZAKHSTAN`, `KENYA`, `KIRIBATI`, `SOUTHKOREA`, `KUWAIT`, `KYRGYZSTAN`, `LAOS`, `LATVIA`, `LEBANON`, `LESOTHO`, `LIBERIA`, `LIBYA`, `LICHTENSTEIN`, `LITHUANIA`, `LUXEMBOURG`, `MACAO`, `MACEDONIA`, `MADAGASCAR`, `MALAWI`, `MALAYSIA`, `MALDIVES`, `MALI`, `MALTA`, `MARSHALLISLANDS`, `MARTINIQUE`, `MAURITANIA`, `MAURITIUS`, `MAYOTTE`, `MEXICO`, `MICRONESIA`, `MOLDOVA`, `MONACO`, `MONGOLIA`, `MONTENEGRO`, `MONTSERRAT`, `MOROCCO`, `MOZAMBIQUE`, `MYANMAR`, `NAMIBIA`, `NAURU`, `NEPAL`, `NETHERLANDS`, `NETHERLANDSANTILLES`, `NEWCALEDONIA`, `NEWZEALAND`, `NICARAGUA`, `NIGER`, `NIGERIA`, `NIUE`, `NORFOLKISLAND`, `NORTHKOREA`, `NORTHERNMARIANAISLANDS`, `NORWAY`, `OMAN`, `PAKISTAN`, `PALAU`, `PALESTINIANTERRITORY`, `PANAMA`, `PAPUANEWGUINEA`, `PARAGUAY`, `PERU`, `PHILIPPINES`, `PITCAIRN`, `POLAND`, `PORTUGAL`, `PUERTORICO`, `QATAR`, `REUNION`, `ROMANIA`, `RUSSIA`, `RWANDA`, `SAINTHELENA`, `SAINTKITTSNEVIS`, `SAINTLUCIA`, `SAINTPIERREMIQUELON`, `SAINTVINCENTGRENADINES`, `SAMOA`, `SANMARINO`, `SAOTOME`, `SAUDIARABIA`, `SENEGAL`, `SERBIA`, `YUGOSLAVIA`, `SEYCHELLES`, `SIERRALEONE`, `SINGAPORE`, `SLOVAKIA`, `SLOVENIA`, `SOLOMONISLANDS`, `SOMALIA`, `SOUTHAFRICA`, `SPAIN`, `SRILANKA`, `SUDAN`, `SURINAME`, `SVALBARDJANMAYEN`, `SWAZILAND`, `SWEDEN`, `SWITZERLAND`, `SYRIA`, `TAIWAN`, `TAJIKISTAN`, `TANZANIA`, `THAILAND`, `TIMOR`, `TOGO`, `TOKELAU`, `TONGA`, `TRINIDADTOBAGO`, `TUNISIA`, `TURKEY`, `TURKMENISTAN`, `TURKSCAICOSISLANDS`, `TUVALU`, `UGANDA`, `UKRAINE`, `UAE`, `UNITED STATES MINOR OUTLYING ISLANDS`, `URUGUAY`, `UZBEKISTAN`, `VANUATU`, `VENEZUELA`, `VIETNAM`, `BRITISHVIRGINISLANDS`, `USVIRGINISLANDS`, `WALLISFUTUNA`, `WESTERNSAHARA`, `YEMEN`, `ZAMBIA`, `ZIMBABWE`.',
		),
	startDate: moment
		.optional()
		.describe(
			'Filter by partners whose DateLastUpdated occurs after this date (ISO 8601).',
		),
	endDate: moment
		.optional()
		.describe(
			'Filter by partners whose DateLastUpdated occurs before this date (ISO 8601).',
		),
	State: z
		.enum([
			'ACTIVE',
			'EXPIRED',
			'PENDING',
			'DECLINED',
			'SUSPENDED',
			'DEACTIVATED',
			'CLOSING',
			'CLOSED',
			'NOT_APPLICABLE',
		])
		.optional()
		.describe('Filter by the state of the partner account.'),
	RelationshipState: z
		.string()
		.optional()
		.describe(
			"Filter by the partner's current relationship with your program. Possible values: - `ACTIVE` — The partner has an active relationship with you. - `INACTIVE` — The partner doesn't have a contractual relationship with you.",
		),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandPartnersGetInput = z.strictObject({
	PartnerId: segment.describe('The unique identifier for the partner.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandPartnersCreateInput = z.strictObject({
	body: z.strictObject({
		AccountName: z
			.string()
			.min(1)
			.describe("The display name for the partner's account."),
		Website: z.url().describe("The partner's website URL."),
		AddressLine1: z.string().min(1).describe('Address line 1.'),
		City: z.string().min(1).describe("City for the partner's address."),
		PostalCode: z.string().min(1).describe('ZIP or postal code.'),
		Country: z
			.string()
			.min(1)
			.describe(
				'Two-letter ISO 3166-1 alpha-2 country code. Possible values: `US`, `UK`, `CANADA`, `AUSTRALIA`, `GERMANY`, `FRANCE`, `AFGHANISTAN`, `ALAND ISLANDS`, `ALBANIA`, `ALGERIA`, `AMERICANSAMOA`, `ANDORRA`, `ANGOLA`, `ANGUILLA`, `ANTARCTICA`, `ANTIGUABARBUDA`, `ARGENTINA`, `ARMENIA`, `ARUBA`, `AUSTRIA`, `AZERBAIJAN`, `BAHAMAS`, `BAHRAIN`, `BANGLADESH`, `BARBADOS`, `BELARUS`, `BELGIUM`, `BELIZE`, `BENIN`, `BERMUDA`, `BHUTAN`, `BOLIVIA`, `BOSNIAHERZEGOVINA`, `BOTSWANA`, `BRAZIL`, `BRITISHINDIANOCEANTERRITORY`, `BRUNEIDARUSSALAM`, `BULGARIA`, `BURKINAFASO`, `BURUNDI`, `CAMBODIA`, `CAMEROON`, `CAPVERDE`, `CAYMANISLANDS`, `CENTRALAFRICANREPUBLIC`, `CHAD`, `CHILE`, `CHINA`, `CHRISTMASISLAND`, `COCOSISLANDS`, `COLOMBIA`, `COMOROS`, `CONGO`, `DEMOCRATICREPUBLICCONGO`, `COOKISLANDS`, `COSTARICA`, `IVORYCOAST`, `CROATIA`, `CUBA`, `CYPRUS`, `CZECHREPUBLIC`, `DENMARK`, `DIJIBOUTI`, `DOMINICA`, `DOMINICANREPUBLIC`, `ECUADOR`, `EGYPT`, `ELSALVADOR`, `EQUATORIALGUINEA`, `ERITREA`, `ESTONIA`, `ETHIOPIA`, `FALKLANDISLANDS`, `FAROEISLANDS`, `FIJI`, `FINLAND`, `FRENCHGUIANA`, `FRENCHPOLYNESIA`, `FRENCHSOUTHERNTERRITORIES`, `GABON`, `GAMBIA`, `GEORGIA`, `GHANA`, `GIBRALTAR`, `GREECE`, `GREENLAND`, `GRENADA`, `GUADELOUPE`, `GUAM`, `GUATEMALA`, `GUERNSEY`, `GUINEA`, `GUINEABISSAU`, `GUYANA`, `HAITI`, `VATICAN`, `HONDURAS`, `HONGKONG`, `HUNGARY`, `ICELAND`, `INDIA`, `INDONESIA`, `IRAN`, `IRAQ`, `IRELAND`, `ISLE OF MAN`, `ISRAEL`, `ITALY`, `JAMAICA`, `JAPAN`, `JERSEY`, `JORDAN`, `KAZAKHSTAN`, `KENYA`, `KIRIBATI`, `SOUTHKOREA`, `KUWAIT`, `KYRGYZSTAN`, `LAOS`, `LATVIA`, `LEBANON`, `LESOTHO`, `LIBERIA`, `LIBYA`, `LICHTENSTEIN`, `LITHUANIA`, `LUXEMBOURG`, `MACAO`, `MACEDONIA`, `MADAGASCAR`, `MALAWI`, `MALAYSIA`, `MALDIVES`, `MALI`, `MALTA`, `MARSHALLISLANDS`, `MARTINIQUE`, `MAURITANIA`, `MAURITIUS`, `MAYOTTE`, `MEXICO`, `MICRONESIA`, `MOLDOVA`, `MONACO`, `MONGOLIA`, `MONTENEGRO`, `MONTSERRAT`, `MOROCCO`, `MOZAMBIQUE`, `MYANMAR`, `NAMIBIA`, `NAURU`, `NEPAL`, `NETHERLANDS`, `NETHERLANDSANTILLES`, `NEWCALEDONIA`, `NEWZEALAND`, `NICARAGUA`, `NIGER`, `NIGERIA`, `NIUE`, `NORFOLKISLAND`, `NORTHKOREA`, `NORTHERNMARIANAISLANDS`, `NORWAY`, `OMAN`, `PAKISTAN`, `PALAU`, `PALESTINIANTERRITORY`, `PANAMA`, `PAPUANEWGUINEA`, `PARAGUAY`, `PERU`, `PHILIPPINES`, `PITCAIRN`, `POLAND`, `PORTUGAL`, `PUERTORICO`, `QATAR`, `REUNION`, `ROMANIA`, `RUSSIA`, `RWANDA`, `SAINTHELENA`, `SAINTKITTSNEVIS`, `SAINTLUCIA`, `SAINTPIERREMIQUELON`, `SAINTVINCENTGRENADINES`, `SAMOA`, `SANMARINO`, `SAOTOME`, `SAUDIARABIA`, `SENEGAL`, `SERBIA`, `YUGOSLAVIA`, `SEYCHELLES`, `SIERRALEONE`, `SINGAPORE`, `SLOVAKIA`, `SLOVENIA`, `SOLOMONISLANDS`, `SOMALIA`, `SOUTHAFRICA`, `SPAIN`, `SRILANKA`, `SUDAN`, `SURINAME`, `SVALBARDJANMAYEN`, `SWAZILAND`, `SWEDEN`, `SWITZERLAND`, `SYRIA`, `TAIWAN`, `TAJIKISTAN`, `TANZANIA`, `THAILAND`, `TIMOR`, `TOGO`, `TOKELAU`, `TONGA`, `TRINIDADTOBAGO`, `TUNISIA`, `TURKEY`, `TURKMENISTAN`, `TURKSCAICOSISLANDS`, `TUVALU`, `UGANDA`, `UKRAINE`, `UAE`, `UNITED STATES MINOR OUTLYING ISLANDS`, `URUGUAY`, `UZBEKISTAN`, `VANUATU`, `VENEZUELA`, `VIETNAM`, `BRITISHVIRGINISLANDS`, `USVIRGINISLANDS`, `WALLISFUTUNA`, `WESTERNSAHARA`, `YEMEN`, `ZAMBIA`, `ZIMBABWE`.',
			),
		PhoneCountry: z
			.string()
			.min(1)
			.describe(
				'Two-letter ISO 3166-1 alpha-2 country code for the phone number.',
			),
		PhoneNumber: z
			.string()
			.min(1)
			.describe("The partner's contact phone number."),
		PrimaryPromotionalMethod: z
			.enum([
				'EMAIL',
				'SEARCH',
				'LOYALTY',
				'COUPON',
				'SYNDICATION_BLOG_NETWORKS',
				'CPA_NETWORK',
				'MOBILE',
				'CONTENT',
				'SHOPPING',
				'SOCIAL_MEDIA_INFLUENCER',
				'SERVICE_PROVIDER',
				'CONSUMER_SOFTWARE',
				'INCENTIVIZED',
				'OFFLINE',
				'OTHER',
				'CASHBACK',
			])
			.describe("The partner's primary method of promoting."),
		Username: z
			.string()
			.min(1)
			.describe("The username for the partner's primary user account."),
		FirstName: z.string().min(1).describe('First name of the primary contact.'),
		LastName: z.string().min(1).describe('Last name of the primary contact.'),
		Password: z
			.string()
			.min(8)
			.describe('A first password. Tell the partner to change it.'),
		EmailAddress: email.describe('Email address of the primary contact.'),
		TemplateTermsId: identifier.describe(
			'The unique ID of the contract template to assign to this partner.',
		),
		Currency: z.string().min(1).describe('3-letter ISO 4217 currency code.'),
		TaxId: identifier
			.optional()
			.describe('Tax identification number for the partner.'),
		OrganizationType: z
			.enum([
				'NONP_GOV',
				'CORP',
				'SOLE_IND',
				'LLC_LLP_LLS',
				'TRUST',
				'SOLE_TRD',
				'PARTNERS',
				'LLC',
				'LLP',
				'COMPANY',
				'GOVERNMENT',
				'OTHER',
			])
			.optional()
			.describe('Organization type for the partner.'),
		AddressLine2: z.string().optional().describe('Address line 2.'),
		CountryState: z
			.string()
			.optional()
			.describe('State or region within the country.'),
		Timezone: z.string().optional().describe("The partner's timezone."),
		PromotingCountries: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of 2-letter ISO 3166-1 alpha 2 country codes.',
			),
		Description: z
			.string()
			.optional()
			.describe('A description of the partner.'),
		MPGroupIDs: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of partner group IDs to add the partner to.',
			),
		MPValue1: z.string().optional().describe('Custom tracking value 1.'),
		MPValue2: z.string().optional().describe('Custom tracking value 2.'),
		MPValue3: z.string().optional().describe('Custom tracking value 3.'),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandPartnersUpdateValuesInput = z.strictObject({
	PartnerId: segment.describe(
		'The unique identifier for the partner to update.',
	),
	body: some(
		z.strictObject({
			MPValue1: z.string().optional().describe('Custom tracking value 1.'),
			MPValue2: z.string().optional().describe('Custom tracking value 2.'),
			MPValue3: z.string().optional().describe('Custom tracking value 3.'),
		}),
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandGroupsListInput = z.strictObject({
	CampaignId: segment.describe(
		'The ID of the campaign to retrieve partner groups from.',
	),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandGroupsGetInput = z.strictObject({
	CampaignId: segment.describe('The ID of the campaign the group belongs to.'),
	PartnerGroupId: segment.describe(
		'The unique identifier for the partner group.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandGroupsCreateInput = z.strictObject({
	CampaignId: segment.describe(
		'The ID of the campaign where the group will be created.',
	),
	body: z.strictObject({
		Name: z.string().min(1).describe('The name for the new partner group.'),
		MediaPartners: z
			.string()
			.optional()
			.describe(
				'A comma-separated list of MediaPartnerId values to add to the group.',
			),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandGroupsUpdateInput = z.strictObject({
	CampaignId: segment.describe('The ID of the campaign the group belongs to.'),
	PartnerGroupId: segment.describe(
		'The unique identifier for the partner group to update.',
	),
	body: some(
		z.strictObject({
			Name: z
				.string()
				.optional()
				.describe('The new name for the partner group.'),
			MediaPartnersAdd: z
				.string()
				.optional()
				.describe('A comma-separated list of MediaPartnerId values to add.'),
			MediaPartnersRemove: z
				.string()
				.optional()
				.describe('A comma-separated list of MediaPartnerId values to remove.'),
		}),
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandGroupsDeleteInput = z.strictObject({
	CampaignId: segment.describe('The ID of the campaign the group belongs to.'),
	PartnerGroupId: segment.describe(
		'The unique identifier for the partner group to delete.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandContractsListInput = z.strictObject({
	CampaignId: segment,
	DateLastUpdatedBefore: moment
		.optional()
		.describe(
			'Return contracts updated before a specific date and time (ISO-8601).',
		),
	DateLastUpdatedAfter: moment
		.optional()
		.describe(
			'Return contracts updated after a specific date and time (ISO-8601).',
		),
	StartDateBefore: moment
		.optional()
		.describe(
			'Return contracts that start before a specific date and time (ISO-8601).',
		),
	StartDateAfter: moment
		.optional()
		.describe(
			'Return contracts that start after a specific date and time (ISO-8601).',
		),
	EndDateBefore: moment
		.optional()
		.describe(
			'Return contracts that end before a specific date and time (ISO-8601).',
		),
	EndDateAfter: moment
		.optional()
		.describe(
			'Return contracts that end after a specific date and time (ISO-8601).',
		),
	PartnerId: identifier
		.optional()
		.describe('Return contracts for a specific partner.'),
	Signatory: z
		.string()
		.optional()
		.describe('Return contracts with a particular brand or partner signatory.'),
	Status: z
		.enum(['ACTIVE', 'DECLINED', 'EXPIRED', 'PENDING', 'UPCOMING'])
		.optional()
		.describe(
			'Return contracts with a specific status. Defaults to ACTIVE if not specified.',
		),
	TemplateId: identifier
		.optional()
		.describe('Return contracts sourced from a specific Template Terms ID.'),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandContractsGetInput = z.strictObject({
	CampaignId: segment,
	ContractId: segment.describe('The unique identifier for the contract.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandContractsAcceptInput = z.strictObject({
	ProgramId: segment.describe(
		'The unique identifier of the program the contract belongs to.',
	),
	body: z.strictObject({
		contractId: identifier.describe(
			'The unique identifier of the pending contract to accept.',
		),
		additionalProgramIds: z
			.array(z.number().int())
			.optional()
			.describe(
				'The list of program IDs to accept the partner into. Include the program ID from the request path, along with any other programs of the same account. The partner is contracted to the Public Terms of each program. Invalid program IDs are ignored.',
			),
		groupId: identifier
			.optional()
			.describe(
				'The unique identifier of the partner group to which the accepted partner will be added. Provide multiple IDs as a comma-separated string if adding to more than one group.',
			),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandContractsDeclineInput = z.strictObject({
	ProgramId: segment.describe(
		'The unique identifier of the program the contract belongs to.',
	),
	body: z.strictObject({
		contractId: identifier.describe(
			'The unique identifier of the pending contract to decline.',
		),
		reason: z
			.string()
			.optional()
			.describe(
				'A human-readable explanation for why the contract proposal was declined.',
			),
		groupId: identifier
			.optional()
			.describe(
				'The unique identifier of the partner group to which the declined partner will be added. Provide multiple IDs as a comma-separated string if adding to more than one group.',
			),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandContactsListInput = z.strictObject({
	CampaignId: segment,
	AccountId: identifier
		.optional()
		.describe("Filter by a contact's partner account ID."),
	Title: z
		.string()
		.optional()
		.describe("Filter by a contact's title (must be URL-encoded)."),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandContactsGetInput = z.strictObject({
	CampaignId: segment,
	ContactId: segment.describe(
		"The unique identifier for the contact (e.g., '2750' or 'M1369520').",
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandContactsCreateInput = z.strictObject({
	CampaignId: segment,
	body: z.strictObject({
		FirstName: z.string().min(1),
		LastName: z.string().min(1),
		EmailAddress: email,
		Accounts: z
			.string()
			.min(1)
			.describe('A comma-separated string of partner account IDs.'),
		Title: z.string().optional(),
		ProfileImageUrl: z
			.url()
			.optional()
			.describe(
				'URL of an image file. Cannot be used with `ProfileImageFile`.',
			),
		WorkPhoneNumber: z
			.string()
			.optional()
			.describe('Requires `WorkPhoneNumberCountry`.'),
		WorkPhoneNumberCountry: z.string().optional(),
		CellphoneNumber: z
			.string()
			.optional()
			.describe('Requires `CellphoneNumberCountry`.'),
		CellphoneNumberCountry: z.string().optional(),
		Labels: z
			.string()
			.optional()
			.describe('A comma-separated string of labels.'),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandContactsUpdateInput = z.strictObject({
	CampaignId: segment,
	ContactId: segment,
	body: some(
		z.strictObject({
			FirstName: z.string().optional(),
			LastName: z.string().optional(),
			EmailAddress: email.optional(),
			Title: z.string().optional(),
			ProfileImageUrl: z.url().optional(),
			WorkPhoneNumber: z
				.string()
				.optional()
				.describe(
					"The contact's work phone number. Requires `WorkPhoneNumberCountry` if updated.",
				),
			WorkPhoneNumberCountry: z
				.string()
				.optional()
				.describe(
					'Two-letter ISO 3166-1 alpha-2 country code. Required when `WorkPhoneNumber` is updated.',
				),
			CellphoneNumber: z
				.string()
				.optional()
				.describe(
					"The contact's cellphone number. Requires `CellphoneNumberCountry` if updated.",
				),
			CellphoneNumberCountry: z
				.string()
				.optional()
				.describe(
					'Two-letter ISO 3166-1 alpha-2 country code. Required when `CellphoneNumber` is updated.',
				),
			LabelsAdd: z
				.string()
				.optional()
				.describe('A comma-separated string of labels to add.'),
			LabelsRemove: z
				.string()
				.optional()
				.describe('A comma-separated string of labels to remove.'),
			AccountsAdd: z
				.string()
				.optional()
				.describe('A comma-separated string of partner account IDs to add.'),
			AccountsRemove: z
				.string()
				.optional()
				.describe('A comma-separated string of partner account IDs to remove.'),
		}),
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandContactsDeleteInput = z.strictObject({
	CampaignId: segment,
	ContactId: segment,
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandNotesListInput = z.strictObject({
	CampaignId: segment.describe(
		'The ID of the campaign to retrieve notes from.',
	),
	MediaId: identifier
		.optional()
		.describe('Filter notes for a specific partner account ID.'),
	StartDate: moment
		.optional()
		.describe('Filter for notes created on or after this date (ISO 8601).'),
	EndDate: moment
		.optional()
		.describe('Filter for notes created on or before this date (ISO 8601).'),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandNotesGetInput = z.strictObject({
	CampaignId: segment,
	NoteId: segment.describe('The unique identifier for the note.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandNotesCreateInput = z.strictObject({
	CampaignId: segment.describe('The ID of the campaign this note belongs to.'),
	body: z.strictObject({
		MediaId: identifier.describe('The partner account ID this note is for.'),
		Content: z
			.string()
			.optional()
			.describe(
				'The plaintext content of the note. Optional if an Attachment is provided.',
			),
		Attachment: FileInputSchema.optional().describe(
			'An image file to upload as an attachment. Optional if Content is provided.',
		),
		Type: z
			.enum(['EMAIL', 'IM', 'NONE', 'PHONE'])
			.optional()
			.describe('The interaction type for this note. The default is NONE.'),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandNotesUpdateInput = z.strictObject({
	CampaignId: segment,
	NoteId: segment.describe('The unique identifier for the note to update.'),
	body: some(
		z.strictObject({
			Content: z
				.string()
				.optional()
				.describe('The new plaintext content for the note.'),
			Type: z
				.enum(['EMAIL', 'IM', 'NONE', 'PHONE'])
				.optional()
				.describe('The interaction type for this note.'),
			AttachmentsAdd: FileInputSchema.optional().describe(
				'An image file to add as a new attachment.',
			),
		}),
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandNotesDeleteInput = z.strictObject({
	CampaignId: segment,
	NoteId: segment.describe('The unique identifier for the note to delete.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandActionsListInput = z
	.strictObject({
		CampaignId: identifier.describe(
			'The ID of the campaign (program) to list actions for.',
		),
		State: z
			.enum(['PENDING', 'APPROVED', 'REVERSED'])
			.optional()
			.describe('Filters actions based on their current state.'),
		StartDate: moment
			.optional()
			.describe(
				'Filters for actions with a last updated date on or after this value (ISO 8601 with time component). Must be used with EndDate.',
			),
		EndDate: moment
			.optional()
			.describe(
				'Filters for actions with a last updated date on or before this value (ISO 8601 with time component). Requires StartDate.',
			),
		ActionDateStart: moment
			.optional()
			.describe(
				'Filters for actions with an EventDate on or after this value (ISO 8601 with time component). Can be used as an alternative to StartDate.',
			),
		ActionDateEnd: moment
			.optional()
			.describe(
				'Filters for actions with an EventDate on or before this value (ISO 8601 with time component). Requires ActionDateStart.',
			),
		LockingDateStart: moment
			.optional()
			.describe(
				'Filters for actions with a LockingDate on or after this value (ISO 8601 with time component).',
			),
		LockingDateEnd: moment
			.optional()
			.describe(
				'Filters for actions with a LockingDate on or before this value (ISO 8601 with time component). Requires LockingDateStart.',
			),
		Page: z.number().int().min(1).optional().describe('The first page is 1.'),
		PageSize: z
			.number()
			.int()
			.min(2000)
			.optional()
			.describe('Records on a page, at least 2000. The default is 20000.'),
		BrandId: segment
			.optional()
			.describe(
				'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
			),
	})
	.refine(together('StartDate', 'EndDate'), {
		path: ['EndDate'],
		message: 'Give StartDate and EndDate together, or neither',
	});
const brandActionsGetInput = z.strictObject({
	ActionId: segment.describe(
		'The unique impact.com identifier for the action.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandActionsListItemsInput = z.strictObject({
	ActionId: segment.describe(
		'The unique impact.com identifier for the action.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandActionsGetItemInput = z.strictObject({
	ActionId: segment.describe(
		'The unique impact.com identifier for the action.',
	),
	Sku: segment.describe(
		'The Stock-Keeping Unit (SKU) or product identifier of the item.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandActionsListUpdatesInput = z
	.strictObject({
		CampaignId: identifier.describe(
			'The ID of the campaign to view action updates for.',
		),
		StartDate: moment
			.optional()
			.describe(
				'Filters for updates with an UpdateDate on or after this value (ISO 8601 with time component). Must be used with EndDate.',
			),
		EndDate: moment
			.optional()
			.describe(
				'Filters for updates with an UpdateDate on or before this value (ISO 8601 with time component). Must be used with StartDate.',
			),
		State: z
			.enum(['PENDING', 'APPROVED', 'REVERSED'])
			.optional()
			.describe(
				'Filters updates to only those that match the State value passed.',
			),
		ActionDateStart: moment
			.optional()
			.describe(
				'Filters for updates with an ActionDate (EventDate) on or after this value (ISO 8601).',
			),
		ActionDateEnd: moment
			.optional()
			.describe(
				'Filters for updates with an ActionDate (EventDate) on or before this value (ISO 8601).',
			),
		LockingDateStart: moment
			.optional()
			.describe(
				'Filters for updates with a LockingDate on or after this value (ISO 8601).',
			),
		LockingDateEnd: moment
			.optional()
			.describe(
				'Filters for updates with a LockingDate on or before this value (ISO 8601).',
			),
		Page: z.number().int().min(1).optional().describe('The first page is 1.'),
		PageSize: z
			.number()
			.int()
			.min(2000)
			.optional()
			.describe('Records on a page, at least 2000. The default is 20000.'),
		BrandId: segment
			.optional()
			.describe(
				'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
			),
	})
	.refine(together('StartDate', 'EndDate'), {
		path: ['EndDate'],
		message: 'Give StartDate and EndDate together, or neither',
	});
const brandActionsGetUpdateInput = z.strictObject({
	ActionUpdateId: segment.describe(
		'The unique identifier for the action update, obtainable from the list endpoint.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandActionsUpdateInput = z.strictObject({
	body: z
		.strictObject({
			ActionId: identifier
				.optional()
				.describe(
					'The unique impact.com identifier for the action to update. Required unless ActionTrackerId and OrderId are used together.',
				),
			ActionTrackerId: identifier
				.optional()
				.describe(
					'The event type ID. Required with OrderId if ActionId is not used.',
				),
			OrderId: identifier
				.optional()
				.describe(
					'Your unique order identifier. Required with ActionTrackerId if ActionId is not used.',
				),
			Reason: z
				.string()
				.describe(
					'A valid reason code for the modification. Default reason codes: `ORDER_UPDATE`, `ITEM_RETURNED`, `CONS_FRAUD`, `CONS_ERROR`, `ORDER_ERROR`, `PUB_ACT_DISPUTE`, `ADV_ACT_DISPUTE`, `NOT_COMPLIANCE_TERMS`, `ITEM_OUT_OF_STOCK`, `TEST_ACTION`, `PARTNER_NOT_ACTIVE`, `CREDITED_DIFFERENT_MP`, `OTHER`.',
				),
			DispositionCode: z
				.string()
				.optional()
				.describe(
					'Submit `ORDER_UPDATE` as the default value for updating an action. Custom disposition codes may be used if configured in event type settings.',
				),
			Amount: z
				.number()
				.optional()
				.describe(
					'The new total sale amount for the order. Setting to 0 on a tracked action with a non-zero amount will reverse the action.',
				),
			CustomerStatus: z
				.string()
				.optional()
				.describe(
					'A new custom status for the customer (e.g., `NEW`, `EXISTING`). Must be configured in event type settings.',
				),
			Sku: z
				.string()
				.optional()
				.describe(
					'SKU of the item to update. For bulk item updates use indexed params (Sku, Sku2, Sku3, etc.).',
				),
			Category: z
				.string()
				.max(255)
				.optional()
				.describe(
					'Category for the product. Can be automatically pulled if a product catalog has been uploaded. For item-level modifications, include for each item.',
				),
			Quantity: z
				.number()
				.int()
				.optional()
				.describe(
					'The new absolute quantity of the item. For bulk item updates use indexed params (Quantity, Quantity2, etc.).',
				),
			ItemSubTotalDelta: z
				.number()
				.optional()
				.describe(
					"A relative delta amount to add or subtract from the item's SaleAmount. Use instead of Amount for partial adjustments.",
				),
			Note: z
				.string()
				.optional()
				.describe(
					'General field used to pass information for event-level reporting purposes. If the field was empty on the original conversion, submitting a value here inserts it.',
				),
			LocationId: identifier
				.optional()
				.describe(
					'Primarily used for accommodations, this is the unique identifier for the location specified in this conversion. If the field was empty on the original conversion, submitting a value here inserts it.',
				),
			LocationName: z
				.string()
				.optional()
				.describe(
					'Primarily used for accommodations, this is the name for the location specified in this conversion. If the field was empty on the original conversion, submitting a value here inserts it.',
				),
			GiftPurchase: z
				.boolean()
				.optional()
				.describe(
					'Submit true to mark the order as a gift purchase, or false to unmark it. If the field was empty on the original conversion, submitting a value here inserts it.',
				),
		})
		.refine(
			(v) =>
				v.ActionId !== undefined ||
				(v.ActionTrackerId !== undefined && v.OrderId !== undefined),
			{
				path: ['ActionId'],
				message: 'Give ActionId, or ActionTrackerId and OrderId',
			},
		)
		.refine(
			(v) => v.Amount === undefined || v.ItemSubTotalDelta === undefined,
			{
				path: ['Amount'],
				message: 'Give Amount or ItemSubTotalDelta, not both',
			},
		),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandActionsReverseInput = z.strictObject({
	body: z
		.strictObject({
			ActionId: identifier
				.optional()
				.describe(
					'The unique impact.com identifier for the action to reverse. Required unless ActionTrackerId and OrderId are used together.',
				),
			ActionTrackerId: identifier
				.optional()
				.describe(
					'The event type ID. Required with OrderId if ActionId is not used.',
				),
			OrderId: identifier
				.optional()
				.describe(
					'Your unique order identifier. Required with ActionTrackerId if ActionId is not used.',
				),
			DispositionCode: z
				.enum([
					'REJECTED',
					'CONS_INFO_INVALID',
					'CONS_ERROR',
					'CONS_FRAUD',
					'ITEM_RETURNED',
					'ITEM_OUT_OF_STOCK',
					'ORDER_ERROR',
					'PUB_ACT_DISPUTE',
					'NOT_COMPLIANCE_TERMS',
					'MP_RETURNED',
					'OTHER',
					'CREDITED_DIFFERENT_MP',
					'ADV_ACT_DISPUTE',
					'TEST_ACTION',
				])
				.describe(
					'A valid code explaining the reason for the reversal. Changes the action status to REVERSED.',
				),
		})
		.refine(
			(v) =>
				v.ActionId !== undefined ||
				(v.ActionTrackerId !== undefined && v.OrderId !== undefined),
			{
				path: ['ActionId'],
				message: 'Give ActionId, or ActionTrackerId and OrderId',
			},
		),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandConversionsSubmitInput = z.strictObject({
	body: z
		.strictObject({
			CampaignId: identifier.describe(
				'Unique identifier for your program/campaign.',
			),
			EventDate: moment.describe(
				'Timestamp of when the conversion occurred (ISO 8601).',
			),
			OrderId: identifier.describe('Your unique identifier for the order.'),
			CreatorCampaignId: identifier
				.optional()
				.describe(
					'**Pay-per-task:** Required unless you send a `ClickId`. Unique identifier of the creator campaign the conversion belongs to.',
				),
			EventTypeId: identifier
				.optional()
				.describe(
					"**Pay-per-task:** Must be the ID of your program's pay-per-task event type, which appears in the platform as **Campaign Task**. To find the ID, see How do I find my Event Type ID(s)?.",
				),
			EventTypeCode: z
				.string()
				.optional()
				.describe('Configurable string code for the event type.'),
			ClickId: identifier
				.optional()
				.describe(
					"**Pay-per-task:** If you send a `ClickId`, you don't need to send `CreatorCampaignId` or `MediaId`/`MediaPartnerId`. The click already identifies the partner and creator campaign. Unique identifier of a referring click.",
				),
			CustomerId: identifier
				.optional()
				.describe('Your unique, non-PII identifier for the customer.'),
			CustomProfileId: identifier
				.optional()
				.describe(
					'Unique identifier for a visitor on your website. `CustomProfileId` must contain a minimum of 7 characters, with at least 3 distinct characters, no embedded spaces, and mustn\'t be "undefined", "unknown", or "null". Omit the parameter if there\'s no value.',
				),
			OrderPromoCode: z
				.string()
				.optional()
				.describe(
					'Promo code used for the order. Used for attribution if assigned to a specific partner.',
				),
			UniqueUrl: z
				.url()
				.optional()
				.describe('Unique URL of a partner that referred the conversion.'),
			GoogAId: identifier.optional().describe('Google Advertising ID.'),
			AppleIfa: z
				.string()
				.optional()
				.describe('Apple ID for Advertising (IDFA).'),
			AppleIfv: z.string().optional().describe('Apple ID for Vendors (IDFV).'),
			MediaPartnerId: identifier
				.optional()
				.describe(
					"**Pay-per-task:** Required unless you send a `ClickId`. Send the partner's ID. Force attribution to a specific partner ID. Interchangeable with `MediaId` — provide either one, not both. Use with caution.",
				),
			SubId1: z
				.string()
				.max(255)
				.optional()
				.describe(
					'Only used if you are specifying the MediaId/MediaPartnerId directly and have no other means to tie this conversion to a click or impression. Custom text field typically used by partners to segment their traffic.',
				),
			SubId2: z
				.string()
				.max(255)
				.optional()
				.describe(
					'Only used if you are specifying the MediaId/MediaPartnerId directly and have no other means to tie this conversion to a click or impression. Custom text fields typically used by partners to segment their traffic.',
				),
			SubId3: z
				.string()
				.max(255)
				.optional()
				.describe(
					'Only used if you are specifying the MediaId/MediaPartnerId directly and have no other means to tie this conversion to a click or impression. Custom text field typically used by partners to segment their traffic.',
				),
			SharedId: identifier
				.optional()
				.describe(
					'Only used if you are specifying the MediaId/MediaPartnerId directly and have no other means to tie this conversion to a click or impression. Custom text field typically used by partners to share traffic segments with the brands they work with.',
				),
			PhoneNumber: z
				.string()
				.optional()
				.describe('Phone number called for call tracking conversions.'),
			CallerId: z
				.string()
				.optional()
				.optional()
				.describe(
					'Unique identifier of the customer in call tracking conversions.',
				),
			CountryCode: z
				.string()
				.optional()
				.describe(
					'Primarily used for conversions over the phone, this is the ISO 3166-1 alpha-2 two-letter country code of the number called by the customer.',
				),
			IpAddress: z
				.string()
				.optional()
				.describe(
					"Customer's IP address. Used for fraud detection and install attribution.",
				),
			CustomerEmail: hashed
				.describe(
					'The SHA-1 or SHA-256 hash of the address. impact.com takes no plain address.',
				)
				.optional(),
			CustomerStatus: z
				.string()
				.optional()
				.describe(
					'Status of the customer, such as NEW or EXISTING. Before being passed, values must be configured in the Customer Status Mapping section when editing an event type, found in the event type settings section of the platform.',
				),
			CustomerCity: z
				.string()
				.optional()
				.describe('City of the customer, such as Santa Barbara.'),
			CustomerPostCode: z
				.string()
				.optional()
				.describe('Postal (or "ZIP") code of the customer, such as 93101.'),
			CustomerCountry: z
				.string()
				.optional()
				.describe('Country of the customer, such as USA.'),
			CustomerRegion: z
				.string()
				.optional()
				.describe('Region of the customer, such as AMER.'),
			OrderDiscount: z
				.number()
				.optional()
				.describe(
					'For sales, this is the discount applied to the order overall. Amount is automatically subtracted from the order total on processing. If item amounts are used, this discount will be subtracted proportionally from each item amount sent in. Note that typically you will want to exclude shipping discounts from this field.',
				),
			OrderSubTotalPostDiscount: z
				.number()
				.optional()
				.describe(
					"Used when reporting conversions at the order-level (i.e., no item reporting). The subtotal of the order after discounts, taxes, shipping, and any other costs. If you're submitting item-level data, this value should not be submitted.",
				),
			OrderShipping: z
				.number()
				.optional()
				.describe(
					'Primarily used for retail sales. This is the cost of shipping for this conversion. Note that the total sale amount used for payout purposes will not include shipping costs.',
				),
			OrderTax: z
				.number()
				.optional()
				.describe(
					'Primarily used for retail sales. This is the cost of tax for this conversion. Note that the total sale amount used for payout purposes will not include shipping costs.',
				),
			OrderMargin: z
				.number()
				.optional()
				.describe(
					'Primarily used for retail sales. This is the total margin made on the conversion (revenue less costs). Typically this is provided either at an item level through the ItemMargin field or through the product catalog.',
				),
			OrderDiscountRate: z
				.number()
				.optional()
				.describe('The discount rate (%) applied to the order.'),
			PaymentType: z
				.string()
				.optional()
				.describe(
					'This method of payment used for this conversion (e.g. Credit).',
				),
			GiftPurchase: z
				.boolean()
				.optional()
				.describe(
					"If you're tracking gift purchases, you can submit true to mark the order in the conversion as a gift purchase. Submit false if the order isn't a gift purchase.",
				),
			CurrencyCode: z
				.string()
				.optional()
				.describe(
					'**Pay-per-task:** Required. Send the currency of the payout amount. 3-character ISO 4217 currency code of the purchase.',
				),
			Amount: z
				.number()
				.optional()
				.describe(
					'**Pay-per-task:** Required. Send the payout amount for the task, not the order amount. This is the total order sale amount made on an item or order level of the conversion.',
				),
			UserAgent: z
				.string()
				.optional()
				.describe(
					'User agent of the customer, used to provide device reporting.',
				),
			DeviceMfr: z
				.string()
				.optional()
				.describe(
					'Mobile device\'s manufacturer. Pass `android.os.Build.MANUFACTURER` on Android or `"Apple"` on iOS.',
				),
			DeviceModel: z
				.string()
				.optional()
				.describe(
					"Mobile device's model. Pass `android.os.Build.MODEL` on Android or the value from `systemInfo.machine` on iOS.",
				),
			PropertyId: identifier
				.optional()
				.describe(
					'For mobile app conversions, this value is the "System App ID" of your app in impact.com. Found in Settings → Mobile Apps.',
				),
			AppPackage: z
				.string()
				.optional()
				.describe(
					'Package name for the mobile app the user installed. Only for mobile conversions. Note that this is also picked up through the PropertyId field.',
				),
			AppInstallRef: z
				.string()
				.optional()
				.describe(
					'Only for Android conversions. Install referrer passed from the Google Play Store when the app is installed. Usually, the value passed from impact.com tracking links will be ClickId={clickidvalue}.',
				),
			AppVer: z
				.string()
				.optional()
				.describe('Version of the mobile app. Only for mobile conversions.'),
			LocationId: identifier
				.optional()
				.describe(
					'Primarily used for accommodations, this is the unique identifier for the location specified in this conversion.',
				),
			LocationName: z
				.string()
				.optional()
				.describe(
					'Primarily used for accommodations, this is the name for the location specified in this conversion.',
				),
			LocationType: z
				.string()
				.optional()
				.describe(
					'Primarily used for accommodations, this is the category for the location specified in this conversion.',
				),
			TrackingConsent: z
				.boolean()
				.optional()
				.describe(
					"Indicates whether the user has provided consent to be tracked at the moment of the request. Derived from your consent management platform or through frameworks like Apple's ATT (App Tracking Transparency) available on iOS.",
				),
			Note: z
				.string()
				.max(255)
				.optional()
				.describe(
					'General field used to pass information for event-level reporting purposes.',
				),
			DispositionCode: z
				.string()
				.optional()
				.describe(
					'If you have a custom disposition code configured in event type settings, you can submit that value as a default disposition for the action that results from this conversion.',
				),
			ActionTrackerId: z.number().int().optional().optional(),
			PromoCode: z.string().optional().optional(),
			Items: lines.optional().optional(),
			Custom: customFields.optional().optional(),
		})
		.refine(
			(v) =>
				[
					v.ClickId,
					v.CustomerId,
					v.CustomProfileId,
					v.OrderPromoCode,
					v.MediaPartnerId,
					v.UniqueUrl,
					v.CallerId,
					v.GoogAId,
					v.AppleIfa,
					v.AppleIfv,
				].some((x) => x !== undefined),
			{
				path: ['ClickId'],
				message:
					'Name what led the customer there, such as ClickId, OrderPromoCode or CustomerId',
			},
		)
		.refine(
			(v) =>
				[v.EventTypeId, v.EventTypeCode, v.ActionTrackerId].filter(
					(x) => x !== undefined,
				).length === 1,
			{
				path: ['EventTypeId'],
				message: 'Give one of EventTypeId, EventTypeCode and ActionTrackerId',
			},
		)
		.refine((v) => v.Amount === undefined || !v.Items, {
			path: ['Amount'],
			message: 'Give Amount or Items, not both',
		})
		.refine(
			(v) =>
				(v.Amount === undefined && !v.Items) || v.CurrencyCode !== undefined,
			{ path: ['CurrencyCode'], message: 'Name the currency of the amounts' },
		),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandInquiriesListInput = z.strictObject({
	CampaignId: identifier.describe(
		'The ID of the campaign (program) to view action inquiries for.',
	),
	StartDate: moment
		.optional()
		.describe(
			'Filters for inquiries created on or after this date (ISO 8601).',
		),
	EndDate: moment
		.optional()
		.describe(
			'Filters for inquiries created on or before this date (ISO 8601).',
		),
	TransactionDateStart: moment
		.optional()
		.describe(
			'Filters for inquiries with a transaction date on or after this value.',
		),
	TransactionDateEnd: moment
		.optional()
		.describe(
			'Filters for inquiries with a transaction date on or before this value.',
		),
	MediaPartnerId: identifier
		.optional()
		.describe('Filters inquiries to a specific partner by their ID.'),
	OrderId: identifier
		.optional()
		.describe('Filters for inquiries associated with a specific order ID.'),
	ResolutionStatus: z
		.enum(['UNRESOLVED', 'VALID', 'DECLINED', 'INCOMPLETE'])
		.optional()
		.describe('Filters inquiries by their resolution status.'),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandInquiriesGetInput = z.strictObject({
	InquiryId: segment.describe('The unique identifier for the action inquiry.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandInquiriesResolveInput = z.strictObject({
	body: z
		.strictObject({
			Id: identifier.describe(
				'Unique identifier for the action inquiry to update.',
			),
			ResolutionStatus: z
				.enum(['VALID', 'DECLINED', 'INCOMPLETE'])
				.describe('The new resolution status for the inquiry.'),
			RejectReason: z
				.enum([
					'This transaction has been tracked successfully',
					'Another marketing channel was credited with the sale',
					'Another marketing channel was credited with the sale, due to a voucher/discount code used',
					'Did not meet terms and conditions set by merchant',
					'Transaction not completed - Order cancelled, changed, or returned',
					'Transaction cannot be traced',
					'Transaction not fully completed online',
					'Enquiry does not provide complete information required for evaluation',
					'Other',
				])
				.optional()
				.describe("Required if ResolutionStatus is 'DECLINED'."),
			ActionTrackerId: identifier
				.optional()
				.describe(
					"Required if ResolutionStatus is 'VALID'. Unique ID for the event type.",
				),
			ResolutionNotes: z
				.string()
				.optional()
				.describe(
					'Optional notes about the resolution for the partner to see.',
				),
			TransactionAmount: z
				.number()
				.optional()
				.describe('Overrides the transaction amount provided by the partner.'),
			FinalPayout: z
				.number()
				.optional()
				.describe(
					'Manually sets the final payout, overriding system calculations.',
				),
			TransactionDate: moment
				.optional()
				.describe('Specifies a new transaction date.'),
			PromoCode: z
				.string()
				.optional()
				.describe('Specifies the promo code used.'),
			CustomerId: identifier
				.optional()
				.describe('Your unique, non-PII customer identifier.'),
			Items: inquiryLines.optional().optional(),
		})
		.refine(
			(v) => v.ResolutionStatus !== 'VALID' || v.ActionTrackerId !== undefined,
			{ path: ['ActionTrackerId'], message: 'VALID needs ActionTrackerId' },
		)
		.refine(
			(v) => v.ResolutionStatus !== 'DECLINED' || v.RejectReason !== undefined,
			{ path: ['RejectReason'], message: 'DECLINED needs RejectReason' },
		),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandSubmissionsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandSubmissionsGetInput = z.strictObject({
	BatchId: segment.describe('The unique batch ID of the API submission.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandSubmissionsListFilesInput = z.strictObject({
	SubmissionDateStart: moment
		.optional()
		.describe('Return submissions submitted after this date (ISO 8601).'),
	SubmissionDateEnd: moment
		.optional()
		.describe('Return submissions submitted before this date (ISO 8601).'),
	CompletedDateStart: moment
		.optional()
		.describe('Return submissions completed after this date (ISO 8601).'),
	CompletedDateEnd: moment
		.optional()
		.describe('Return submissions completed before this date (ISO 8601).'),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandSubmissionsGetFileInput = z.strictObject({
	BatchId: segment.describe('The unique batch ID of the FTP submission.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandSubmissionsListFileErrorsInput = z.strictObject({
	BatchId: segment.describe('The unique batch ID of the FTP submission.'),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandAdsListInput = z.strictObject({
	CampaignId: identifier
		.optional()
		.describe('Filter ads by a specific campaign (program) ID.'),
	Type: z
		.enum(['BANNER', 'TEXT_LINK', 'COUPON'])
		.optional()
		.describe('Filter ads by their type.'),
	DealId: identifier
		.optional()
		.describe('Filter ads associated with a specific deal ID.'),
	MobileReady: z
		.boolean()
		.optional()
		.describe('Filter ads based on whether they are optimized for mobile.'),
	DateCreatedStart: moment
		.optional()
		.describe('Start of the date range for when ads were created.'),
	DateCreatedEnd: moment
		.optional()
		.describe('End of the date range for when ads were created.'),
	DateLastUpdatedStart: moment
		.optional()
		.describe('Start of the date range for when ads were last updated.'),
	DateLastUpdatedEnd: moment
		.optional()
		.describe('End of the date range for when ads were last updated.'),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandAdsGetInput = z.strictObject({
	AdId: segment.describe('The unique identifier for the ad.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandAdsCreateInput = z.strictObject({
	body: z.strictObject({
		Name: z.string().min(1),
		CampaignId: identifier,
		AdType: z.enum(['BANNER', 'TEXT_LINK', 'COUPON']),
		Language: z.string().min(1).describe('The language of the ad creative.'),
		Description: z.string().optional(),
		LandingPage: z.url().optional(),
		CustomAdServingUrl: z
			.url()
			.optional()
			.describe(
				'Required for BANNER if not using AdCodeTemplate or BannerCreativeFile.',
			),
		AdCodeTemplate: z
			.string()
			.optional()
			.describe(
				'Required for BANNER if not using CustomAdServingUrl or BannerCreativeFile.',
			),
		BannerCreativeFile: FileInputSchema.optional().describe(
			'Creative file for a BANNER ad. Use multipart/form-data.',
		),
		CouponLinkName: z
			.string()
			.optional()
			.describe('Required for COUPON ad type.'),
		CouponAllowCustomPromoCode: z
			.boolean()
			.optional()
			.describe(
				'Whether the ad allows partners to use a custom promo code (instead of the default coupon code).',
			),
		CustomisationCharge: z
			.number()
			.optional()
			.describe('The charge applied when partners customise this ad.'),
		LinkText: z.string().optional().describe('Required for TEXT_LINK ad type.'),
		IabAdUnit: z.string().optional(),
		ThirdPartyServableAdCreativeHeight: z.string().optional(),
		ThirdPartyServableAdCreativeWidth: z.string().optional(),
		BannerAlternativeTag: z
			.string()
			.optional()
			.describe('Only for BANNER ad type.'),
		GetHtmlCodeType: z.enum(['HTML_AND_IFRAME', 'IFRAME_ONLY']).optional(),
		Labels: z.string().optional(),
		AllowDeepLinking: z.string().optional(),
		LimitedTimeStartDate: moment.optional(),
		LimitedTimeEndDate: moment.optional(),
		TargetMediaPartners: z
			.array(z.string())
			.optional()
			.describe('Array of partner IDs to restrict the ad to.'),
		TargetMediaPartnerGroups: z
			.array(z.string())
			.optional()
			.describe('Array of partner group IDs to restrict the ad to.'),
		Season: z
			.string()
			.optional()
			.describe(
				'If the ad has a seasonal promotional theme, this is the season the ad targets.',
			),
		MobileReady: z
			.string()
			.optional()
			.describe('Whether the ad is optimized for mobile devices.'),
		PhoneTracking: z
			.string()
			.optional()
			.describe('Whether phone call tracking is enabled for the ad.'),
		PromoCodeTracking: z
			.string()
			.optional()
			.describe('Whether promo code tracking is enabled for the ad.'),
		TopSeller: z
			.string()
			.optional()
			.describe('Whether the ad is marked as a top seller.'),
		DealId: identifier
			.optional()
			.describe('The ID of the deal to associate with this ad.'),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandAdsUpdateInput = z.strictObject({
	AdId: segment.describe('The unique identifier for the ad to update.'),
	body: z.strictObject({
		Name: z.string().min(1),
		CampaignId: identifier,
		AdType: z.enum(['BANNER', 'TEXT_LINK', 'COUPON']),
		Language: z.string().min(1).describe('The language of the ad creative.'),
		Description: z.string().optional(),
		LandingPage: z.url().optional(),
		CustomAdServingUrl: z
			.url()
			.optional()
			.describe(
				'Required for BANNER if not using AdCodeTemplate or BannerCreativeFile.',
			),
		AdCodeTemplate: z
			.string()
			.optional()
			.describe(
				'Required for BANNER if not using CustomAdServingUrl or BannerCreativeFile.',
			),
		BannerCreativeFile: FileInputSchema.optional().describe(
			'Creative file for a BANNER ad. Use multipart/form-data.',
		),
		CouponLinkName: z
			.string()
			.optional()
			.describe('Required for COUPON ad type.'),
		CouponAllowCustomPromoCode: z
			.boolean()
			.optional()
			.describe(
				'Whether the ad allows partners to use a custom promo code (instead of the default coupon code).',
			),
		CustomisationCharge: z
			.number()
			.optional()
			.describe('The charge applied when partners customise this ad.'),
		LinkText: z.string().optional().describe('Required for TEXT_LINK ad type.'),
		IabAdUnit: z.string().optional(),
		ThirdPartyServableAdCreativeHeight: z.string().optional(),
		ThirdPartyServableAdCreativeWidth: z.string().optional(),
		BannerAlternativeTag: z
			.string()
			.optional()
			.describe('Only for BANNER ad type.'),
		GetHtmlCodeType: z.enum(['HTML_AND_IFRAME', 'IFRAME_ONLY']).optional(),
		Labels: z.string().optional(),
		AllowDeepLinking: z.string().optional(),
		LimitedTimeStartDate: moment.optional(),
		LimitedTimeEndDate: moment.optional(),
		TargetMediaPartners: z
			.array(z.string())
			.optional()
			.describe('Array of partner IDs to restrict the ad to.'),
		TargetMediaPartnerGroups: z
			.array(z.string())
			.optional()
			.describe('Array of partner group IDs to restrict the ad to.'),
		Season: z
			.string()
			.optional()
			.describe(
				'If the ad has a seasonal promotional theme, this is the season the ad targets.',
			),
		MobileReady: z
			.string()
			.optional()
			.describe('Whether the ad is optimized for mobile devices.'),
		PhoneTracking: z
			.string()
			.optional()
			.describe('Whether phone call tracking is enabled for the ad.'),
		PromoCodeTracking: z
			.string()
			.optional()
			.describe('Whether promo code tracking is enabled for the ad.'),
		TopSeller: z
			.string()
			.optional()
			.describe('Whether the ad is marked as a top seller.'),
		DealId: identifier
			.optional()
			.describe('The ID of the deal to associate with this ad.'),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandDealsListInput = z.strictObject({
	CampaignId: identifier
		.optional()
		.describe('Filter deals by the ID of the associated campaign.'),
	Scope: z
		.enum(['PRODUCT', 'CATEGORY', 'ENTIRE_STORE'])
		.optional()
		.describe('Filter deals by the extent to which they apply.'),
	State: z
		.enum(['ACTIVE', 'EXPIRED', 'PENDING'])
		.optional()
		.describe('Filter deals by their current state.'),
	Type: z
		.enum([
			'GENERAL_SALE',
			'FREE_SHIPPING',
			'GIFT_WITH_PURCHASE',
			'REBATE',
			'BOGO',
		])
		.optional()
		.describe('Filter deals by what they do.'),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandDealsGetInput = z.strictObject({
	DealId: segment.describe('The unique identifier for the deal.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandDealsCreateInput = z.strictObject({
	body: z.strictObject({
		CampaignId: identifier.describe(
			'The unique identifier of the campaign the deal belongs to.',
		),
		Name: z.string().min(1).describe('The display name of the deal.'),
		Scope: z
			.enum(['PRODUCT', 'CATEGORY', 'ENTIRE_STORE'])
			.describe('What the deal applies to.'),
		Type: z
			.enum([
				'BOGO',
				'GENERAL_SALE',
				'FREE_SHIPPING',
				'GIFT_WITH_PURCHASE',
				'REBATE',
			])
			.describe('The type of deal.'),
		Description: z
			.string()
			.optional()
			.describe('A description of the deal that may be shown to partners.'),
		StartDate: moment
			.optional()
			.describe('The date and time the deal becomes active.'),
		EndDate: moment.optional().describe('The date and time the deal expires.'),
		SynchAdsPromoCodes: z
			.boolean()
			.optional()
			.describe(
				'Whether to synchronize promo codes with ads. The default is false.',
			),
		ProductName: z
			.string()
			.optional()
			.describe('Required if Scope is PRODUCT.'),
		Categories: z
			.string()
			.optional()
			.describe('Required if Scope is CATEGORY.'),
		RestrictedMediaPartners: z
			.string()
			.optional()
			.describe('Comma-separated list of Partner IDs.'),
		RestrictedMediaPartnerGroups: z
			.string()
			.optional()
			.describe('Comma-separated list of Partner Group IDs.'),
		DefaultPromoCode: z
			.string()
			.optional()
			.describe('The default promo code partners can promote for this deal.'),
		DiscountType: z
			.enum(['FIXED', 'PERCENT', 'PERCENT_RANGE', 'PERCENT_MAXIMUM'])
			.optional()
			.describe('How the discount is calculated.'),
		DiscountAmount: z
			.number()
			.optional()
			.describe('The flat discount amount, when DiscountType is FIXED.'),
		DiscountCurrency: z
			.string()
			.optional()
			.describe('Three-letter ISO 4217 currency code for the discount amount.'),
		DiscountPercent: z
			.number()
			.optional()
			.describe('The discount percentage, when DiscountType is PERCENT.'),
		Gift: z
			.string()
			.optional()
			.describe('The gift offered, when Type is GIFT_WITH_PURCHASE.'),
		RebateAmount: z
			.number()
			.optional()
			.describe('The rebate amount, when Type is REBATE.'),
		RebateCurrency: z
			.string()
			.optional()
			.describe('Three-letter ISO 4217 currency code for the rebate amount.'),
		BogoBuyName: z
			.string()
			.optional()
			.describe('Name of the item the customer must buy in a BOGO deal.'),
		BogoBuyQuantity: z
			.number()
			.int()
			.optional()
			.describe('Quantity the customer must buy in a BOGO deal.'),
		BogoBuyScope: z
			.enum(['PRODUCT', 'CATEGORY'])
			.optional()
			.describe(
				'Whether the "buy" requirement is a specific product or category.',
			),
		BogoGetName: z
			.string()
			.optional()
			.describe('Name of the item the customer receives in a BOGO deal.'),
		BogoGetQuantity: z
			.number()
			.int()
			.optional()
			.describe('Quantity the customer receives in a BOGO deal.'),
		BogoGetScope: z
			.enum(['PRODUCT', 'CATEGORY'])
			.optional()
			.describe('Whether the "get" item is a specific product or category.'),
		BogoGetDiscountType: z
			.enum(['FREE', 'AMOUNT', 'PERCENT'])
			.optional()
			.describe('How the discount on the "get" item is calculated.'),
		BogoGetDiscountAmount: z
			.number()
			.optional()
			.describe('The flat discount amount on the "get" item.'),
		BogoGetDiscountPercent: z
			.number()
			.optional()
			.describe('The discount percentage on the "get" item.'),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandDealsUpdateInput = z.strictObject({
	DealId: segment.describe('The unique identifier for the deal to update.'),
	body: some(
		z.strictObject({
			Description: z
				.string()
				.optional()
				.describe('A description of the deal that may be shown to partners.'),
			StartDate: moment
				.optional()
				.describe('The date and time the deal becomes active.'),
			EndDate: moment
				.optional()
				.describe('The date and time the deal expires.'),
			Name: z.string().optional().describe('The display name of the deal.'),
			SynchAdsPromoCodes: z
				.boolean()
				.optional()
				.describe('Whether to synchronize promo codes with ads.'),
			DealScope: z
				.string()
				.optional()
				.describe(
					'To what extent the deal applies to the store. Enum values: `PRODUCT`, `CATEGORY`, `ENTIRE_STORE`.',
				),
			DiscountType: z
				.string()
				.optional()
				.describe(
					'What kind of discount a consumer receives. Use only if `DealType=GENERAL_SALE`. Enum values: `FIXED`, `PERCENT`, `PERCENT_RANGE`, `PERCENT_MAXIMUM`.',
				),
			DiscountAmount: z
				.number()
				.optional()
				.describe(
					"Deal's discount amount. Required when `DiscountType=FIXED`.",
				),
			DiscountPercent: z
				.number()
				.optional()
				.describe(
					"Deal's discount percent. Required when `DiscountType=PERCENT`.",
				),
			DiscountPercentRangeStart: z
				.number()
				.optional()
				.describe(
					'Beginning of the discount range. Required when `DiscountType=PERCENT_RANGE`.',
				),
			DiscountPercentRangeEnd: z
				.number()
				.optional()
				.describe(
					'End of the discount range. Required when `DiscountType=PERCENT_RANGE`.',
				),
			DiscountMaximumPercent: z
				.number()
				.optional()
				.describe(
					'Maximum discount percent. Required when `DiscountType=PERCENT_MAXIMUM`.',
				),
			Gift: z
				.string()
				.optional()
				.describe(
					'Name of the gift that comes with a purchase. Required when `DealType=GIFT_WITH_PURCHASE`.',
				),
			RebateAmount: z
				.number()
				.optional()
				.describe('Purchase rebate amount. Required when `DealType=REBATE`.'),
			BogoBuyName: z
				.string()
				.optional()
				.describe('Name of the "buy" product. Required when `DealType=BOGO`.'),
			BogoBuyQuantity: z
				.number()
				.int()
				.optional()
				.describe(
					'"Buy" product quantity available. Required when `DealType=BOGO`.',
				),
			BogoBuyScope: z
				.string()
				.optional()
				.describe(
					'"Buy" product scope. Required when `DealType=BOGO`. Enum values: `PRODUCT`, `CATEGORY`.',
				),
			BogoBuyImageFileName: z
				.string()
				.optional()
				.describe(
					'URL to the "buy" product\'s image. Used when `DealType=BOGO`.',
				),
			BogoGetName: z
				.string()
				.optional()
				.describe('"Get" product name. Required when `DealType=BOGO`.'),
			BogoGetQuantity: z
				.number()
				.int()
				.optional()
				.describe(
					'"Get" product quantity available. Required when `DealType=BOGO`.',
				),
			BogoGetScope: z
				.string()
				.optional()
				.describe(
					'"Get" product scope. Required when `DealType=BOGO`. Enum values: `PRODUCT`, `CATEGORY`.',
				),
			BogoGetDiscountType: z
				.string()
				.optional()
				.describe(
					'"Get" product discount type. Required when `DealType=BOGO`. Enum values: `FREE`, `AMOUNT`, `PERCENT`.',
				),
			BogoGetDiscountAmount: z
				.number()
				.optional()
				.describe(
					'"Get" product discount amount. Required when `DealType=BOGO` and `BogoGetDiscountType=AMOUNT`.',
				),
			BogoGetDiscountPercent: z
				.number()
				.optional()
				.describe(
					'"Get" product discount percentage. Required when `DealType=BOGO` and `BogoGetDiscountType=PERCENT`.',
				),
			BogoGetImageFileName: z
				.string()
				.optional()
				.describe(
					'URL to the "get" product\'s image. Used when `DealType=BOGO`.',
				),
			ProductName: z
				.string()
				.optional()
				.describe("Product's name. Required when `DealScope=PRODUCT`."),
			ProductFileName: z
				.string()
				.optional()
				.describe("Product's image file name. Used when `DealScope=PRODUCT`."),
			RegularPrice: z
				.number()
				.optional()
				.describe("Product's original price. Used when `DealScope=PRODUCT`."),
			DealPrice: z
				.number()
				.optional()
				.describe("Product's deal price. Used when `DealScope=PRODUCT`."),
			PurchaseLimitQuantity: z
				.number()
				.int()
				.optional()
				.describe(
					'Maximum quantity of "buy" product purchasable in one transaction. Enter `0` for no limit. Used when `DealScope=PRODUCT`.',
				),
			Categories: z
				.string()
				.optional()
				.describe(
					'Comma-separated list of deal categories. Used when `DealScope=CATEGORY`.',
				),
		}),
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandDealsDeleteInput = z.strictObject({
	DealId: segment.describe('The unique identifier for the deal to delete.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandPromoCodesListInput = z.strictObject({
	CampaignId: identifier.optional(),
	Code: z.string().optional(),
	StartDate: moment.optional(),
	EndDate: moment.optional(),
	State: z.enum(['ACTIVE', 'INACTIVE']).optional(),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandPromoCodesGetInput = z.strictObject({
	PromoCodeId: segment.describe('The unique identifier for the promo code.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandPromoCodesCreateInput = z.strictObject({
	body: z.strictObject({
		AssignedPartnerId: identifier.describe(
			'The partner account ID this promo code is assigned to.',
		),
		CampaignId: identifier.describe(
			'The program ID this promo code applies to.',
		),
		CreditPolicy: z
			.enum(['ALWAYS', 'INVOLVED', 'WINNER'])
			.describe('How credit is awarded for actions involving this code.'),
		Code: z.string().min(1).describe('The promo code value.'),
		Type: z.enum(['LI', 'RE']).describe('LI for Exact match, RE for Regex.'),
		StartDate: moment
			.optional()
			.describe('The date and time the promo code becomes active.'),
		EndDate: moment
			.optional()
			.describe('The date and time the promo code expires.'),
		DealId: identifier
			.optional()
			.describe('The unique identifier of a Deal to link this promo code to.'),
		DealName: z
			.string()
			.optional()
			.describe('The display name of the linked Deal.'),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandPromoCodesExpireInput = z.strictObject({
	PromoCodeId: segment.describe(
		'The unique identifier for the promo code to expire.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCodeRequestsListInput = z.strictObject({
	CampaignId: identifier.optional(),
	DealId: identifier.optional(),
	MediaPartnerId: identifier.optional(),
	State: z.enum(['APPROVED', 'COMPLETED', 'DECLINED', 'NEW']).optional(),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCodeRequestsGetInput = z.strictObject({
	RequestId: segment.describe(
		'The unique identifier for the tracking value request.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCodeRequestsApproveInput = z.strictObject({
	RequestId: segment.describe(
		'The unique identifier for the request to approve.',
	),
	body: z.strictObject({
		PromoCode: z.string().describe('Required for PROMOCODE_TRACKING.'),
		CreditPolicy: z
			.enum(['ALWAYS', 'INVOLVED', 'WINNER'])
			.optional()
			.describe('Required for PROMOCODE_TRACKING.'),
		MatchMode: z
			.enum(['LI', 'RE'])
			.optional()
			.describe('Required for PROMOCODE_TRACKING.'),
		DealId: identifier
			.optional()
			.describe('Optional ID of a Deal to associate with the approved value.'),
		DealName: z
			.string()
			.optional()
			.describe('Optional display name of the associated Deal.'),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCodeRequestsRejectInput = z.strictObject({
	RequestId: segment.describe(
		'The unique identifier for the request to reject.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandTrackingLinksCreateInput = z.strictObject({
	ProgramId: segment.describe('The unique identifier for the program.'),
	MediaPartnerId: identifier.describe(
		'The unique identifier for the media partner.',
	),
	body: z
		.strictObject({
			Type: z
				.enum(['Regular', 'Vanity'])
				.optional()
				.describe(
					"The type of tracking link to create. 'Vanity' allows for a `CustomPath`. The default is Regular.",
				),
			CustomPath: z
				.string()
				.optional()
				.describe("A custom path for a 'Vanity' link (e.g., 'MyCustomLink')."),
			AdId: identifier
				.optional()
				.describe(
					"The unique ID of the ad to associate with the link. If omitted, redirects to the program's default landing page.",
				),
			DeepLink: z
				.url()
				.optional()
				.describe(
					'A specific URL to redirect the user to, overriding the default.',
				),
			MediaPartnerPropertyId: identifier
				.optional()
				.describe(
					"The unique ID of the partner's media property where the link will be used.",
				),
		})
		.refine((v) => v.CustomPath === undefined || v.Type === 'Vanity', {
			path: ['Type'],
			message: 'CustomPath needs Type Vanity',
		})
		.optional(),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandClicksGetInput = z.strictObject({
	CampaignId: segment.describe(
		'The ID of the campaign (program) the click belongs to.',
	),
	ClickId: segment.describe(
		'The generated click ID (`im_ref`) representing the consumer journey.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandClicksExportInput = z.strictObject({
	ProgramId: segment.describe(
		'The ID of the program (campaign) to export clicks from.',
	),
	AdId: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'ID of the ad that was clicked. Can be repeated for multiple ads.',
		),
	Date: day.describe(
		"The date for the clicks to be exported, in 'yyyy-MM-dd' format. Defaults to today. Only dates after April 9, 2024 are supported.",
	),
	MediaId: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'The unique ID of the partner. Can be repeated for multiple partners.',
		),
	UniqueClick: z
		.boolean()
		.optional()
		.describe(
			'Filter for clicks that follow IAB standards for a unique click.',
		),
	ResultFormat: z
		.enum(['CSV', 'XML', 'JSON'])
		.optional()
		.describe('The desired file format for the export. The default is CSV.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandInvoicesListInput = z.strictObject({
	StartDate: moment
		.optional()
		.describe(
			'Filters to show invoices created on or after the specified date (ISO 8601).',
		),
	EndDate: moment
		.optional()
		.describe(
			'Filters to show invoices created on or before the specified date (ISO 8601).',
		),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandInvoicesGetInput = z.strictObject({
	InvoiceId: segment.describe('The unique identifier for the invoice.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandInvoicesDownloadInput = z.strictObject({
	InvoiceId: segment.describe('The unique identifier for the invoice.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCatalogsListInput = z.strictObject({
	CampaignId: identifier
		.optional()
		.describe(
			'Filter catalogs by the ID of the program (campaign) they belong to.',
		),
	Status: z
		.enum(['ACTIVE', 'CLOSED', 'DEACTIVATED', 'PENDING'])
		.optional()
		.describe('Filter catalogs by their current state of use.'),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCatalogsGetInput = z.strictObject({
	CatalogId: segment.describe('Unique identifier for the catalog.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCatalogsUploadInput = z.strictObject({
	CatalogId: segment.describe('Unique identifier for the catalog.'),
	body: z.strictObject({
		data: FileInputSchema.describe('The catalog file to upload.'),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCatalogsSetPullInput = z.strictObject({
	CatalogId: segment.describe('Unique identifier for the catalog.'),
	body: z.strictObject({
		uploadType: z
			.enum(['CLIENT_PULL'])
			.describe('Method for retrieving the catalog (e.g., `PULL_FROM_URL`).'),
		pullFromUrlSettings: z
			.strictObject({
				address: z
					.string()
					.min(1)
					.describe('Full URL or FTP path to the remote file.'),
				fileName: z
					.string()
					.min(1)
					.describe('Name of the file to process from the remote server.'),
				pullFrequency: z
					.enum(['H2', 'H4', 'H8', 'D1', 'W1', 'M1'])
					.describe('How often the feed should be pulled.'),
				pullTime: z
					.string()
					.optional()
					.describe("Scheduled time for the pull (e.g., '12:30')."),
				timeZone: z
					.string()
					.optional()
					.describe(
						"Timezone for the scheduled pull (e.g., 'America/New_York').",
					),
			})
			.describe(
				'Settings for pulling the catalog from a URL — endpoint, auth, schedule.',
			),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCatalogItemsListInput = z.strictObject({
	CatalogId: segment.describe('Unique identifier for the catalog.'),
	Keyword: z
		.string()
		.optional()
		.describe('Search for a word or phrase across all item attributes.'),
	PromotionIds: z
		.string()
		.optional()
		.describe(
			"Use 'null' to find items with no promotions, or '!=null' for items with promotions.",
		),
	Query: z
		.string()
		.optional()
		.describe(
			"Advanced search query using operators like '>', '<', '=', '!=', '~', 'AND', 'OR', 'IN'. Eligible fields: `CatalogItemId`, `Name`, `Description`, `Labels`, `Manufacturer`, `CurrentPrice`, `StockAvailability`, `Gtin`, `Category`, `DiscountPercentage`, `Gender`, `Color`, `Size`, `CollectionIds`.",
		),
	SortBy: z
		.string()
		.optional()
		.describe(
			"Sort results by a specific attribute (e.g., 'CurrentPrice'). Use SortOrder for direction. Eligible fields: `CatalogItemId`, `Name`, `Description`, `Labels`, `Manufacturer`, `CurrentPrice`, `StockAvailability`, `Gtin`, `Category`, `DiscountPercentage`, `Gender`, `Color`, `Size`.",
		),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCatalogItemsGetInput = z.strictObject({
	CatalogId: segment.describe('Unique identifier for the catalog.'),
	CatalogItemId: segment.describe('Unique identifier for the catalog item.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCatalogItemsCreateInput = z.strictObject({
	CatalogId: segment.describe('Unique identifier for the catalog.'),
	body: z.strictObject({
		CatalogItemId: identifier.describe(
			'Unique identifier for the catalog item.',
		),
		Name: z.string().describe('Name of the item.'),
		Description: z
			.string()
			.optional()
			.describe(
				'Description of the item — information about what it is or what it does.',
			),
		MultiPack: z
			.string()
			.optional()
			.describe(
				'If the item is a merchant-defined (not manufacturer-defined) multipack, the number of items in the multipack.',
			),
		Bullets: z
			.array(z.string())
			.optional()
			.describe('Short bullet descriptions of the product.'),
		Labels: z
			.array(z.string())
			.optional()
			.describe('Key terms to help partners find the item.'),
		Manufacturer: z
			.string()
			.optional()
			.describe('The person or group that makes the item.'),
		Url: z.url().describe("URL that leads to the item's online store listing."),
		MobileUrl: z
			.url()
			.optional()
			.describe("URI that points directly to the item's mobile listing."),
		ImageUrl: z
			.url()
			.optional()
			.describe("URL that leads to the item's image."),
		AdditionalImageUrls: z
			.array(z.string())
			.optional()
			.describe('List of additional image URLs for the product.'),
		PromotionIds: z
			.array(z.string())
			.optional()
			.describe(
				'List of promotion Ids that identify the item as part of a promotion.',
			),
		CurrentPrice: z
			.number()
			.optional()
			.describe('Current consumer price of the item.'),
		OriginalPrice: z
			.number()
			.optional()
			.describe('Original consumer price of the item.'),
		DiscountPercentage: z
			.number()
			.int()
			.optional()
			.describe(
				'Percent discount a consumer can get when they purchase the product.',
			),
		ManufacturingCost: z
			.number()
			.optional()
			.describe('Cost to produce the item.'),
		Currency: z
			.string()
			.optional()
			.describe("Currency in which the item's price is listed (ISO 4217)."),
		StockAvailability: z
			.enum([
				'InStock',
				'OutOfStock',
				'BackOrder',
				'PreOrder',
				'LimitedAvailability',
			])
			.optional()
			.describe(
				"Status of the product's backstock (`InStock`, `OutOfStock`, `BackOrder`, `PreOrder`, `LimitedAvailability`).",
			),
		EstimatedShipDate: day
			.optional()
			.describe('Date the item will begin shipping (ISO 8601).'),
		LaunchDate: moment
			.optional()
			.describe('Date the item becomes (or became) available (ISO 8601).'),
		ExpirationDate: moment
			.optional()
			.describe('Date the item will be removed from the catalog (ISO 8601).'),
		Gtin: z.string().optional().describe('Global Trade Item Number.'),
		GtinType: z
			.enum(['EAN', 'UPC', 'ISBN', 'JAN'])
			.optional()
			.describe(
				'Type of GTIN number the item uses (`EAN`, `UPC`, `ISBN`, `JAN`).',
			),
		Asin: z
			.string()
			.optional()
			.describe("Item's Amazon Standard Identification Number."),
		Mpn: z.string().optional().describe('Manufacturing Part Number.'),
		ShippingRate: z
			.number()
			.optional()
			.describe('Standard rate to ship the item.'),
		ShippingWeight: z
			.number()
			.optional()
			.describe('Weight of the shipping parcel.'),
		ShippingWeightUnit: z
			.enum(['lb', 'oz', 'g', 'kg', 'mg'])
			.optional()
			.describe(
				"Unit for the shipping parcel's weight (`lb`, `oz`, `g`, `kg`, `mg`).",
			),
		ShippingLength: z
			.number()
			.optional()
			.describe('Length of the shipping parcel.'),
		ShippingWidth: z
			.number()
			.optional()
			.describe('Width of the shipping parcel.'),
		ShippingHeight: z
			.number()
			.optional()
			.describe('Height of the shipping parcel.'),
		ShippingLengthUnit: z
			.enum(['in', 'cm'])
			.optional()
			.describe("Unit for the shipping parcel's dimensions (`in`, `cm`)."),
		ShippingLabel: z
			.string()
			.optional()
			.describe('Label of the shipping parcel.'),
		Category: z
			.string()
			.optional()
			.describe('Group or kind of products with which the item is associated.'),
		OriginalFormatCategory: z
			.string()
			.optional()
			.describe('Category breadcrumb used to locate the item.'),
		OriginalFormatCategoryId: identifier
			.optional()
			.describe('Id of the category the item is in.'),
		ParentName: z
			.string()
			.optional()
			.describe("If the item has a parent item, the parent item's name."),
		ParentSku: z
			.string()
			.optional()
			.describe("If the item has a parent item, the parent item's SKU."),
		IsParent: z
			.boolean()
			.optional()
			.describe('Whether this item represents a bundle of items.'),
		ItemGroupId: identifier
			.optional()
			.describe(
				'Groups product variants that only differ by attributes like size, color, pattern, age group, or gender.',
			),
		Colors: z
			.array(z.string())
			.optional()
			.describe('Primary colors of the item.'),
		Material: z.string().optional().describe('Primary material of the item.'),
		Pattern: z.string().optional().describe('Pattern of the item.'),
		Size: z.string().optional().describe('Numerical size of the item.'),
		SizeUnit: z
			.string()
			.optional()
			.describe(
				"Item's size unit of measurement (e.g., `Inches`, `Centimeters`, `Pounds`, `Kilograms`).",
			),
		Weight: z.number().optional().describe('Weight of the item.'),
		WeightUnit: z
			.enum(['lb', 'oz', 'g', 'kg', 'mg'])
			.optional()
			.describe(
				"Item's weight unit of measurement (`lb`, `oz`, `g`, `kg`, `mg`).",
			),
		Condition: z
			.enum(['New', 'Used', 'Refurbished', 'OEM', 'OpenBox'])
			.optional()
			.describe(
				'Condition the item is in when sold (`New`, `Used`, `Refurbished`, `OEM`, `OpenBox`).',
			),
		AgeGroup: z
			.enum(['Newborn', 'Infant', 'Toddler', 'Kids', 'Adult'])
			.optional()
			.describe(
				'Age group the item targets (`Newborn`, `Infant`, `Toddler`, `Kids`, `Adult`).',
			),
		AgeRangeMin: z
			.number()
			.int()
			.optional()
			.describe('Minimum age for whom the item is intended.'),
		AgeRangeMax: z
			.number()
			.int()
			.optional()
			.describe('Maximum age for whom the item is intended.'),
		AgeRangeUnit: z
			.enum(['Months', 'Years'])
			.optional()
			.describe('Unit of the age range (`Months`, `Years`).'),
		Gender: z
			.enum(['Male', 'Female', 'Unisex'])
			.optional()
			.describe(
				'Gender for whom the item is intended (`Male`, `Female`, `Unisex`).',
			),
		Adult: z
			.boolean()
			.optional()
			.describe('Whether the item is only intended for adults.'),
		ProductBid: z
			.string()
			.optional()
			.describe(
				'How much the partner will be paid for driving a conversion on the product.',
			),
		Inventory: z.number().int().optional().describe("Item's inventory count."),
		Text1: z
			.string()
			.optional()
			.describe(
				'General text field that accepts any text data you want to send. Appears in your reports.',
			),
		Text2: z
			.string()
			.optional()
			.describe(
				'General text field that accepts any text data you want to send. Appears in your reports.',
			),
		Text3: z
			.string()
			.optional()
			.describe(
				'General text field that accepts any text data you want to send. Appears in your reports.',
			),
		Numeric1: z
			.number()
			.optional()
			.describe(
				'General numeral field that accepts any numeric data you want to send. Appears in your reports.',
			),
		Numeric2: z
			.number()
			.optional()
			.describe(
				'General numeral field that accepts any numeric data you want to send. Appears in your reports.',
			),
		Numeric3: z
			.number()
			.optional()
			.describe(
				'General numeral field that accepts any numeric data you want to send. Appears in your reports.',
			),
		Money1: z
			.string()
			.optional()
			.describe(
				'General numeral field that accepts any money or financial data you want to send. Appears in your reports.',
			),
		Money2: z
			.string()
			.optional()
			.describe(
				'General numeral field that accepts any money or financial data you want to send. Appears in your reports.',
			),
		Money3: z
			.string()
			.optional()
			.describe(
				'General numeral field that accepts any money or financial data you want to send. Appears in your reports.',
			),
		Uri: z
			.string()
			.optional()
			.describe('URI that points directly to this catalog item.'),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCatalogItemsUpdateInput = z.strictObject({
	CatalogId: segment.describe('Unique identifier for the catalog.'),
	CatalogItemId: segment.describe('Unique identifier for the catalog item.'),
	body: some(
		z.strictObject({
			Name: z.string().optional().describe('Name of the item.'),
			Description: z
				.string()
				.optional()
				.describe(
					'Description of the item — information about what it is or what it does.',
				),
			MultiPack: z
				.string()
				.optional()
				.describe(
					'If the item is a merchant-defined (not manufacturer-defined) multipack, the number of items in the multipack.',
				),
			Bullets: z
				.array(z.string())
				.optional()
				.describe('Short bullet descriptions of the product.'),
			Labels: z
				.array(z.string())
				.optional()
				.describe('Key terms to help partners find the item.'),
			Manufacturer: z
				.string()
				.optional()
				.describe('The person or group that makes the item.'),
			Url: z
				.url()
				.optional()
				.describe("URL that leads to the item's online store listing."),
			MobileUrl: z
				.url()
				.optional()
				.describe("URI that points directly to the item's mobile listing."),
			ImageUrl: z
				.url()
				.optional()
				.describe("URL that leads to the item's image."),
			AdditionalImageUrls: z
				.array(z.string())
				.optional()
				.describe('List of additional image URLs for the product.'),
			PromotionIds: z
				.array(z.string())
				.optional()
				.describe(
					'List of promotion Ids that identify the item as part of a promotion.',
				),
			CurrentPrice: z
				.number()
				.optional()
				.describe('Current consumer price of the item.'),
			OriginalPrice: z
				.number()
				.optional()
				.describe('Original consumer price of the item.'),
			DiscountPercentage: z
				.number()
				.int()
				.optional()
				.describe(
					'Percent discount a consumer can get when they purchase the product.',
				),
			ManufacturingCost: z
				.number()
				.optional()
				.describe('Cost to produce the item.'),
			Currency: z
				.string()
				.optional()
				.describe("Currency in which the item's price is listed (ISO 4217)."),
			StockAvailability: z
				.enum([
					'InStock',
					'OutOfStock',
					'BackOrder',
					'PreOrder',
					'LimitedAvailability',
				])
				.optional()
				.describe(
					"Status of the product's backstock (`InStock`, `OutOfStock`, `BackOrder`, `PreOrder`, `LimitedAvailability`).",
				),
			EstimatedShipDate: day
				.optional()
				.describe('Date the item will begin shipping (ISO 8601).'),
			LaunchDate: moment
				.optional()
				.describe('Date the item becomes (or became) available (ISO 8601).'),
			ExpirationDate: moment
				.optional()
				.describe('Date the item will be removed from the catalog (ISO 8601).'),
			Gtin: z.string().optional().describe('Global Trade Item Number.'),
			GtinType: z
				.enum(['EAN', 'UPC', 'ISBN', 'JAN'])
				.optional()
				.describe(
					'Type of GTIN number the item uses (`EAN`, `UPC`, `ISBN`, `JAN`).',
				),
			Asin: z
				.string()
				.optional()
				.describe("Item's Amazon Standard Identification Number."),
			Mpn: z.string().optional().describe('Manufacturing Part Number.'),
			ShippingRate: z
				.number()
				.optional()
				.describe('Standard rate to ship the item.'),
			ShippingWeight: z
				.number()
				.optional()
				.describe('Weight of the shipping parcel.'),
			ShippingWeightUnit: z
				.enum(['lb', 'oz', 'g', 'kg', 'mg'])
				.optional()
				.describe(
					"Unit for the shipping parcel's weight (`lb`, `oz`, `g`, `kg`, `mg`).",
				),
			ShippingLength: z
				.number()
				.optional()
				.describe('Length of the shipping parcel.'),
			ShippingWidth: z
				.number()
				.optional()
				.describe('Width of the shipping parcel.'),
			ShippingHeight: z
				.number()
				.optional()
				.describe('Height of the shipping parcel.'),
			ShippingLengthUnit: z
				.enum(['in', 'cm'])
				.optional()
				.describe("Unit for the shipping parcel's dimensions (`in`, `cm`)."),
			ShippingLabel: z
				.string()
				.optional()
				.describe('Label of the shipping parcel.'),
			Category: z
				.string()
				.optional()
				.describe(
					'Group or kind of products with which the item is associated.',
				),
			OriginalFormatCategory: z
				.string()
				.optional()
				.describe('Category breadcrumb used to locate the item.'),
			OriginalFormatCategoryId: identifier
				.optional()
				.describe('Id of the category the item is in.'),
			ParentName: z
				.string()
				.optional()
				.describe("If the item has a parent item, the parent item's name."),
			ParentSku: z
				.string()
				.optional()
				.describe("If the item has a parent item, the parent item's SKU."),
			IsParent: z
				.boolean()
				.optional()
				.describe('Whether this item represents a bundle of items.'),
			ItemGroupId: identifier
				.optional()
				.describe(
					'Groups product variants that only differ by attributes like size, color, pattern, age group, or gender.',
				),
			Colors: z
				.array(z.string())
				.optional()
				.describe('Primary colors of the item.'),
			Material: z.string().optional().describe('Primary material of the item.'),
			Pattern: z.string().optional().describe('Pattern of the item.'),
			Size: z.string().optional().describe('Numerical size of the item.'),
			SizeUnit: z
				.string()
				.optional()
				.describe(
					"Item's size unit of measurement (e.g., `Inches`, `Centimeters`, `Pounds`, `Kilograms`).",
				),
			Weight: z.number().optional().describe('Weight of the item.'),
			WeightUnit: z
				.enum(['lb', 'oz', 'g', 'kg', 'mg'])
				.optional()
				.describe(
					"Item's weight unit of measurement (`lb`, `oz`, `g`, `kg`, `mg`).",
				),
			Condition: z
				.enum(['New', 'Used', 'Refurbished', 'OEM', 'OpenBox'])
				.optional()
				.describe(
					'Condition the item is in when sold (`New`, `Used`, `Refurbished`, `OEM`, `OpenBox`).',
				),
			AgeGroup: z
				.enum(['Newborn', 'Infant', 'Toddler', 'Kids', 'Adult'])
				.optional()
				.describe(
					'Age group the item targets (`Newborn`, `Infant`, `Toddler`, `Kids`, `Adult`).',
				),
			AgeRangeMin: z
				.number()
				.int()
				.optional()
				.describe('Minimum age for whom the item is intended.'),
			AgeRangeMax: z
				.number()
				.int()
				.optional()
				.describe('Maximum age for whom the item is intended.'),
			AgeRangeUnit: z
				.enum(['Months', 'Years'])
				.optional()
				.describe('Unit of the age range (`Months`, `Years`).'),
			Gender: z
				.enum(['Male', 'Female', 'Unisex'])
				.optional()
				.describe(
					'Gender for whom the item is intended (`Male`, `Female`, `Unisex`).',
				),
			Adult: z
				.boolean()
				.optional()
				.describe('Whether the item is only intended for adults.'),
			ProductBid: z
				.string()
				.optional()
				.describe(
					'How much the partner will be paid for driving a conversion on the product.',
				),
			Inventory: z
				.number()
				.int()
				.optional()
				.describe("Item's inventory count."),
			Text1: z
				.string()
				.optional()
				.describe(
					'General text field that accepts any text data you want to send. Appears in your reports.',
				),
			Text2: z
				.string()
				.optional()
				.describe(
					'General text field that accepts any text data you want to send. Appears in your reports.',
				),
			Text3: z
				.string()
				.optional()
				.describe(
					'General text field that accepts any text data you want to send. Appears in your reports.',
				),
			Numeric1: z
				.number()
				.optional()
				.describe(
					'General numeral field that accepts any numeric data you want to send. Appears in your reports.',
				),
			Numeric2: z
				.number()
				.optional()
				.describe(
					'General numeral field that accepts any numeric data you want to send. Appears in your reports.',
				),
			Numeric3: z
				.number()
				.optional()
				.describe(
					'General numeral field that accepts any numeric data you want to send. Appears in your reports.',
				),
			Money1: z
				.string()
				.optional()
				.describe(
					'General numeral field that accepts any money or financial data you want to send. Appears in your reports.',
				),
			Money2: z
				.string()
				.optional()
				.describe(
					'General numeral field that accepts any money or financial data you want to send. Appears in your reports.',
				),
			Money3: z
				.string()
				.optional()
				.describe(
					'General numeral field that accepts any money or financial data you want to send. Appears in your reports.',
				),
			Uri: z
				.string()
				.optional()
				.describe('URI that points directly to this catalog item.'),
		}),
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCatalogItemsUpdateManyInput = z.strictObject({
	CatalogId: segment.describe('Unique identifier for the catalog.'),
	body: z
		.array(
			z.strictObject({
				CatalogItemId: identifier
					.optional()
					.describe('Unique identifier for the catalog item.'),
				Name: z.string().optional().describe('Name of the item.'),
				Description: z
					.string()
					.optional()
					.describe(
						'Description of the item — information about what it is or what it does.',
					),
				MultiPack: z
					.string()
					.optional()
					.describe(
						'If the item is a merchant-defined (not manufacturer-defined) multipack, the number of items in the multipack.',
					),
				Bullets: z
					.array(z.string())
					.optional()
					.describe('Short bullet descriptions of the product.'),
				Labels: z
					.array(z.string())
					.optional()
					.describe('Key terms to help partners find the item.'),
				Manufacturer: z
					.string()
					.optional()
					.describe('The person or group that makes the item.'),
				Url: z
					.url()
					.optional()
					.describe("URL that leads to the item's online store listing."),
				MobileUrl: z
					.url()
					.optional()
					.describe("URI that points directly to the item's mobile listing."),
				ImageUrl: z
					.url()
					.optional()
					.describe("URL that leads to the item's image."),
				AdditionalImageUrls: z
					.array(z.string())
					.optional()
					.describe('List of additional image URLs for the product.'),
				PromotionIds: z
					.array(z.string())
					.optional()
					.describe(
						'List of promotion Ids that identify the item as part of a promotion.',
					),
				CurrentPrice: z
					.number()
					.optional()
					.describe('Current consumer price of the item.'),
				OriginalPrice: z
					.number()
					.optional()
					.describe('Original consumer price of the item.'),
				DiscountPercentage: z
					.number()
					.int()
					.optional()
					.describe(
						'Percent discount a consumer can get when they purchase the product.',
					),
				ManufacturingCost: z
					.number()
					.optional()
					.describe('Cost to produce the item.'),
				Currency: z
					.string()
					.optional()
					.describe("Currency in which the item's price is listed (ISO 4217)."),
				StockAvailability: z
					.enum([
						'InStock',
						'OutOfStock',
						'BackOrder',
						'PreOrder',
						'LimitedAvailability',
					])
					.optional()
					.describe(
						"Status of the product's backstock (`InStock`, `OutOfStock`, `BackOrder`, `PreOrder`, `LimitedAvailability`).",
					),
				EstimatedShipDate: day
					.optional()
					.describe('Date the item will begin shipping (ISO 8601).'),
				LaunchDate: moment
					.optional()
					.describe('Date the item becomes (or became) available (ISO 8601).'),
				ExpirationDate: moment
					.optional()
					.describe(
						'Date the item will be removed from the catalog (ISO 8601).',
					),
				Gtin: z.string().optional().describe('Global Trade Item Number.'),
				GtinType: z
					.enum(['EAN', 'UPC', 'ISBN', 'JAN'])
					.optional()
					.describe(
						'Type of GTIN number the item uses (`EAN`, `UPC`, `ISBN`, `JAN`).',
					),
				Asin: z
					.string()
					.optional()
					.describe("Item's Amazon Standard Identification Number."),
				Mpn: z.string().optional().describe('Manufacturing Part Number.'),
				ShippingRate: z
					.number()
					.optional()
					.describe('Standard rate to ship the item.'),
				ShippingWeight: z
					.number()
					.optional()
					.describe('Weight of the shipping parcel.'),
				ShippingWeightUnit: z
					.enum(['lb', 'oz', 'g', 'kg', 'mg'])
					.optional()
					.describe(
						"Unit for the shipping parcel's weight (`lb`, `oz`, `g`, `kg`, `mg`).",
					),
				ShippingLength: z
					.number()
					.optional()
					.describe('Length of the shipping parcel.'),
				ShippingWidth: z
					.number()
					.optional()
					.describe('Width of the shipping parcel.'),
				ShippingHeight: z
					.number()
					.optional()
					.describe('Height of the shipping parcel.'),
				ShippingLengthUnit: z
					.enum(['in', 'cm'])
					.optional()
					.describe("Unit for the shipping parcel's dimensions (`in`, `cm`)."),
				ShippingLabel: z
					.string()
					.optional()
					.describe('Label of the shipping parcel.'),
				Category: z
					.string()
					.optional()
					.describe(
						'Group or kind of products with which the item is associated.',
					),
				OriginalFormatCategory: z
					.string()
					.optional()
					.describe('Category breadcrumb used to locate the item.'),
				OriginalFormatCategoryId: identifier
					.optional()
					.describe('Id of the category the item is in.'),
				ParentName: z
					.string()
					.optional()
					.describe("If the item has a parent item, the parent item's name."),
				ParentSku: z
					.string()
					.optional()
					.describe("If the item has a parent item, the parent item's SKU."),
				IsParent: z
					.boolean()
					.optional()
					.describe('Whether this item represents a bundle of items.'),
				ItemGroupId: identifier
					.optional()
					.describe(
						'Groups product variants that only differ by attributes like size, color, pattern, age group, or gender.',
					),
				Colors: z
					.array(z.string())
					.optional()
					.describe('Primary colors of the item.'),
				Material: z
					.string()
					.optional()
					.describe('Primary material of the item.'),
				Pattern: z.string().optional().describe('Pattern of the item.'),
				Size: z.string().optional().describe('Numerical size of the item.'),
				SizeUnit: z
					.string()
					.optional()
					.describe(
						"Item's size unit of measurement (e.g., `Inches`, `Centimeters`, `Pounds`, `Kilograms`).",
					),
				Weight: z.number().optional().describe('Weight of the item.'),
				WeightUnit: z
					.enum(['lb', 'oz', 'g', 'kg', 'mg'])
					.optional()
					.describe(
						"Item's weight unit of measurement (`lb`, `oz`, `g`, `kg`, `mg`).",
					),
				Condition: z
					.enum(['New', 'Used', 'Refurbished', 'OEM', 'OpenBox'])
					.optional()
					.describe(
						'Condition the item is in when sold (`New`, `Used`, `Refurbished`, `OEM`, `OpenBox`).',
					),
				AgeGroup: z
					.enum(['Newborn', 'Infant', 'Toddler', 'Kids', 'Adult'])
					.optional()
					.describe(
						'Age group the item targets (`Newborn`, `Infant`, `Toddler`, `Kids`, `Adult`).',
					),
				AgeRangeMin: z
					.number()
					.int()
					.optional()
					.describe('Minimum age for whom the item is intended.'),
				AgeRangeMax: z
					.number()
					.int()
					.optional()
					.describe('Maximum age for whom the item is intended.'),
				AgeRangeUnit: z
					.enum(['Months', 'Years'])
					.optional()
					.describe('Unit of the age range (`Months`, `Years`).'),
				Gender: z
					.enum(['Male', 'Female', 'Unisex'])
					.optional()
					.describe(
						'Gender for whom the item is intended (`Male`, `Female`, `Unisex`).',
					),
				Adult: z
					.boolean()
					.optional()
					.describe('Whether the item is only intended for adults.'),
				ProductBid: z
					.string()
					.optional()
					.describe(
						'How much the partner will be paid for driving a conversion on the product.',
					),
				Inventory: z
					.number()
					.int()
					.optional()
					.describe("Item's inventory count."),
				Text1: z
					.string()
					.optional()
					.describe(
						'General text field that accepts any text data you want to send. Appears in your reports.',
					),
				Text2: z
					.string()
					.optional()
					.describe(
						'General text field that accepts any text data you want to send. Appears in your reports.',
					),
				Text3: z
					.string()
					.optional()
					.describe(
						'General text field that accepts any text data you want to send. Appears in your reports.',
					),
				Numeric1: z
					.number()
					.optional()
					.describe(
						'General numeral field that accepts any numeric data you want to send. Appears in your reports.',
					),
				Numeric2: z
					.number()
					.optional()
					.describe(
						'General numeral field that accepts any numeric data you want to send. Appears in your reports.',
					),
				Numeric3: z
					.number()
					.optional()
					.describe(
						'General numeral field that accepts any numeric data you want to send. Appears in your reports.',
					),
				Money1: z
					.string()
					.optional()
					.describe(
						'General numeral field that accepts any money or financial data you want to send. Appears in your reports.',
					),
				Money2: z
					.string()
					.optional()
					.describe(
						'General numeral field that accepts any money or financial data you want to send. Appears in your reports.',
					),
				Money3: z
					.string()
					.optional()
					.describe(
						'General numeral field that accepts any money or financial data you want to send. Appears in your reports.',
					),
				Uri: z
					.string()
					.optional()
					.describe('URI that points directly to this catalog item.'),
			}),
		)
		.min(1)
		.max(500)
		.refine(
			(v) => v.every((x) => x.CatalogItemId !== undefined),
			'Every product needs its CatalogItemId',
		),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCatalogItemsDeleteInput = z.strictObject({
	CatalogId: segment.describe('Unique identifier for the catalog.'),
	CatalogItemId: segment.describe('Unique identifier for the catalog item.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandExceptionListsListInput = z.strictObject({
	CampaignId: identifier
		.optional()
		.describe('Filter by the program ID the list applies to.'),
	State: z
		.enum(['ACTIVE', 'CLOSED', 'DEACTIVATED'])
		.optional()
		.describe('Filter lists by their current state.'),
	Type: z
		.enum(['CATEGORY', 'SKU'])
		.optional()
		.describe('Filter lists by whether they apply to CATEGORY or SKU.'),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandExceptionListsGetInput = z.strictObject({
	ExceptionListId: segment.describe(
		'The unique identifier for the exception list.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandExceptionListsCreateInput = z.strictObject({
	body: z.strictObject({
		ActionTrackerId: identifier.describe(
			'Comma-separated list of event type IDs.',
		),
		CampaignId: identifier.describe('The program ID the list applies to.'),
		Name: z
			.string()
			.min(1)
			.describe('The display name for the exception list.'),
		Type: z
			.enum(['CATEGORY', 'SKU'])
			.describe('Whether this list applies to CATEGORY or SKU.'),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandExceptionListsUpdateInput = z.strictObject({
	ExceptionListId: segment.describe(
		'The unique identifier for the exception list to update.',
	),
	body: some(
		z.strictObject({
			ActionTrackerId: identifier
				.optional()
				.describe('Comma-separated list of event type IDs.'),
			Name: z
				.string()
				.optional()
				.describe('The display name for the exception list.'),
			Type: z
				.enum(['CATEGORY', 'SKU'])
				.optional()
				.describe('Whether this list applies to CATEGORY or SKU.'),
		}),
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandExceptionListsListItemsInput = z.strictObject({
	ExceptionListId: segment.describe(
		'The unique identifier for the exception list.',
	),
	Value: z
		.string()
		.optional()
		.describe("Filter items by their 'Value' (the specific SKU or Category)."),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandExceptionListsGetItemInput = z.strictObject({
	ExceptionListId: segment,
	ItemId: segment.describe(
		'The unique identifier for the exception list item.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandExceptionListsAddItemInput = z.strictObject({
	ExceptionListId: segment.describe(
		'The unique identifier for the exception list.',
	),
	body: z.strictObject({
		Value: z.string().min(1).describe('The CATEGORY or SKU value.'),
		Name: z
			.string()
			.optional()
			.describe('Display name for contracting purposes.'),
		Upsert: z
			.boolean()
			.optional()
			.describe(
				"If true, updates an existing item with the same 'Value'. The default is false.",
			),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandExceptionListsDeleteItemInput = z.strictObject({
	ExceptionListId: segment,
	ItemId: segment.describe(
		'The unique identifier for the exception list item.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandExceptionListsDeleteAllItemsInput = z.strictObject({
	ExceptionListId: segment.describe(
		'The unique identifier for the exception list.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandExceptionListsReplaceItemsInput = z.strictObject({
	ExceptionListId: segment.describe(
		'The unique identifier for the exception list.',
	),
	body: z.strictObject({
		File: FileInputSchema.describe(
			'A .CSV or .XLSX file containing the new items.',
		),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandGeneralListsListInput = z.strictObject({
	CampaignId: identifier
		.optional()
		.describe('Filter by the program ID the list applies to.'),
	State: z
		.enum(['ACTIVE', 'CLOSED', 'DEACTIVATED'])
		.optional()
		.describe('Filter lists by their current state.'),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandGeneralListsGetInput = z.strictObject({
	ListId: segment.describe(
		'The unique identifier for the general exception list.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandGeneralListsCreateInput = z.strictObject({
	body: z.strictObject({
		Name: z
			.string()
			.min(1)
			.describe(
				'The display name for the general exception list. Must be unique within the account — duplicate names are rejected.',
			),
		CampaignId: identifier.describe('The program ID the list applies to.'),
		ActionTrackerId: identifier.describe(
			'Comma-separated list of event type IDs. Must belong to the specified CampaignId.',
		),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandGeneralListsUpdateInput = z.strictObject({
	ListId: segment.describe(
		'The unique identifier for the general exception list to update.',
	),
	body: some(
		z.strictObject({
			Name: z
				.string()
				.optional()
				.describe('The display name for the general exception list.'),
			ActionTrackerId: identifier
				.optional()
				.describe('Comma-separated list of event type IDs.'),
		}),
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandGeneralListsListItemsInput = z.strictObject({
	ListId: segment.describe(
		'The unique identifier for the general exception list.',
	),
	Value: z.string().optional().describe("Filter items by their 'Value'."),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandGeneralListsGetItemInput = z.strictObject({
	ListId: segment,
	ItemId: segment.describe(
		'The unique identifier for the general exception list item.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandGeneralListsAddItemInput = z.strictObject({
	ListId: segment.describe(
		'The unique identifier for the general exception list.',
	),
	body: z.strictObject({
		Value: z
			.string()
			.min(1)
			.describe('The attribute value to match against incoming actions.'),
		Name: z.string().optional().describe('Display name for the item.'),
		Upsert: z
			.boolean()
			.optional()
			.describe(
				"If true, updates an existing item with the same 'Value' instead of creating a duplicate. The default is false.",
			),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandGeneralListsDeleteItemInput = z.strictObject({
	ListId: segment,
	ItemId: segment.describe(
		'The unique identifier for the general exception list item.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandGeneralListsDeleteAllItemsInput = z.strictObject({
	ListId: segment.describe(
		'The unique identifier for the general exception list.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandGeneralListsReplaceItemsInput = z.strictObject({
	ListId: segment.describe(
		'The unique identifier for the general exception list.',
	),
	body: z.strictObject({
		File: FileInputSchema.describe(
			'A .CSV or .XLSX file containing the new items. The UI enforces a 5 MB limit before upload; the API itself accepted a 5.2 MB file in testing, so this does not appear to be enforced server-side.',
		),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCodeListsGetInput = z.strictObject({
	ListId: segment.describe(
		'The unique identifier for the promo code exception list.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCodeListsCreateInput = z.strictObject({
	body: z.strictObject({
		ActionTrackerId: identifier.describe(
			'Comma-separated list of event type IDs to associate with this list.',
		),
		CampaignId: identifier.describe('The program ID this list applies to.'),
		Name: z.string().min(1).describe('The name for the new exception list.'),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCodeListsUpdateInput = z.strictObject({
	ListId: segment.describe(
		'The unique identifier for the promo code exception list.',
	),
	body: some(
		z.strictObject({
			ActionTrackerId: identifier
				.optional()
				.describe('A new comma-separated list of event type IDs.'),
			Name: z
				.string()
				.optional()
				.describe('A new name for the exception list.'),
		}),
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCodeListsListItemsInput = z.strictObject({
	ListId: segment.describe(
		'The unique identifier for the promo code exception list.',
	),
	Value: z
		.string()
		.optional()
		.describe("Filter items by the 'Value' (the promo code itself)."),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCodeListsGetItemInput = z.strictObject({
	ListId: segment.describe(
		'The unique identifier for the promo code exception list.',
	),
	ItemId: segment.describe(
		'The unique identifier for the promo code exception list item.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCodeListsAddItemInput = z.strictObject({
	ListId: segment.describe(
		'The unique identifier for the promo code exception list.',
	),
	body: z.strictObject({
		Value: z
			.string()
			.min(1)
			.describe('The promo code value to add to the list.'),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCodeListsDeleteItemInput = z.strictObject({
	ListId: segment.describe(
		'The unique identifier for the promo code exception list.',
	),
	ItemId: segment.describe(
		'The unique identifier for the promo code exception list item.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCodeListsDeleteAllItemsInput = z.strictObject({
	ListId: segment.describe(
		'The unique identifier for the promo code exception list.',
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandSurveysListInput = z.strictObject({
	ProgramId: segment,
	Query: z.string().optional().describe('Filter surveys by name.'),
	Status: z
		.enum(['Active', 'Upcoming', 'Expired'])
		.optional()
		.describe('Filter by survey status.'),
	PartnerIds: z
		.array(z.number().int())
		.min(1)
		.optional()
		.describe(
			'Filter surveys whose access is restricted to one or more of the given partner IDs. Does not filter by which partners responded.',
		),
	PublisherGroups: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'Filter to surveys whose access is restricted to one or more of the given publisher group names. Does not filter by which partners responded.',
		),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandSurveysGetInput = z.strictObject({
	ProgramId: segment,
	SurveyId: segment,
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandSurveysCreateInput = z.strictObject({
	ProgramId: segment,
	body: z.strictObject({
		Name: z.string().min(1).max(255).describe('Name of the survey.'),
		Description: z.string().optional().describe('Description of the survey.'),
		StartDate: day.optional().describe('Start date (ISO 8601).'),
		EndDate: day.optional().describe('End date (ISO 8601).'),
		Timezone: z
			.string()
			.optional()
			.describe(
				'IANA timezone ID (e.g. America/New_York, UTC). Stored for reference.',
			),
		CoverImageUrl: z
			.string()
			.optional()
			.describe(
				"URL for the survey cover image. If not provided, the brand's logo is used. Supported file extensions: gif, jpg, png, and webp.",
			),
		RestrictToPartners: z
			.array(z.number().int())
			.optional()
			.describe('Set of partner IDs to restrict the survey to.'),
		RestrictToGroups: z
			.array(z.string())
			.optional()
			.describe(
				'Set of group names to restrict the survey to. Group names are case-sensitive.',
			),
		Questions: z
			.array(
				z.strictObject({
					Question: z.string().min(1).max(191).describe('The question text.'),
					CustomFieldId: identifier.describe(
						'ID of the custom field linked to this question.',
					),
					ResponseRequired: z
						.boolean()
						.optional()
						.describe('Whether a response is required. The default is false.'),
					ResponseEditable: z
						.boolean()
						.optional()
						.describe(
							'Whether the response is editable. The default is false.',
						),
				}),
			)
			.min(1)
			.describe(
				'List of questions to create. At least one question is required to create a survey.',
			),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandSurveysUpdateInput = z.strictObject({
	ProgramId: segment,
	SurveyId: segment,
	body: some(
		z.strictObject({
			Name: z
				.string()
				.max(255)
				.optional()
				.describe('Updated name of the survey.'),
			Description: z
				.string()
				.optional()
				.describe('Updated description of the survey.'),
			StartDate: day.optional().describe('Updated start date (ISO 8601).'),
			EndDate: day.optional().describe('Updated end date (ISO 8601).'),
			Timezone: z
				.string()
				.optional()
				.describe(
					'IANA timezone ID (e.g. America/New_York, UTC). Stored for reference.',
				),
			CoverImageUrl: z.string().optional().describe('Updated cover image URL.'),
			RestrictToPartners: z
				.array(z.number().int())
				.optional()
				.describe('Set of partner IDs to restrict the survey to.'),
			RestrictToGroups: z
				.array(z.string())
				.optional()
				.describe(
					'Set of group names to restrict the survey to. Group names are case-sensitive.',
				),
			Questions: z
				.array(
					z.strictObject({
						Id: identifier
							.optional()
							.describe(
								'ID of an existing question to update. Omit to create a new one.',
							),
						Question: z
							.string()
							.max(191)
							.optional()
							.describe('The question text.'),
						CustomFieldId: identifier
							.optional()
							.describe('ID of the custom field linked to this question.'),
						ResponseRequired: z
							.boolean()
							.optional()
							.describe(
								'Whether a response is required. The default is false.',
							),
						ResponseEditable: z
							.boolean()
							.optional()
							.describe(
								'Whether the response is editable. The default is false.',
							),
					}),
				)
				.optional()
				.describe('List of questions to create or update.'),
		}),
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandSurveysDeleteInput = z.strictObject({
	ProgramId: segment,
	SurveyId: segment,
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandSurveysListResponsesInput = z.strictObject({
	ProgramId: segment,
	SurveyId: segment,
	PartnerIds: z
		.array(z.number().int())
		.min(1)
		.optional()
		.describe('Filter responses by one or more partner IDs.'),
	QuestionIds: z
		.array(z.number().int())
		.min(1)
		.optional()
		.describe('Filter responses by one or more question IDs.'),
	DateFrom: day
		.optional()
		.describe('Filter responses from this date (ISO 8601, e.g. 2026-01-01).'),
	DateTo: day
		.optional()
		.describe('Filter responses up to this date (ISO 8601, e.g. 2026-06-30).'),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandSurveysSetCoverInput = z.strictObject({
	ProgramId: segment,
	SurveyId: segment,
	body: z.strictObject({
		CoverImageFile: FileInputSchema.describe(
			'Cover image file. Supported file extensions: .png, .jpg, .jpeg, .gif, .webp. Maximum file size: 20 MB.',
		),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCustomFieldsListInput = z.strictObject({
	ProgramId: segment,
	Query: z
		.string()
		.optional()
		.describe('Search query to filter by custom field name or ID.'),
	DisplayTypes: z
		.array(z.string())
		.min(1)
		.optional()
		.describe(
			'Filter by display types. See the DisplayType field for accepted values.',
		),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCustomFieldsGetInput = z.strictObject({
	ProgramId: segment,
	CustomFieldId: segment,
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCustomFieldsCreateInput = z.strictObject({
	ProgramId: segment,
	body: z.strictObject({
		Name: z.string().min(1).describe('Name of the custom field.'),
		Description: z
			.string()
			.optional()
			.describe('Description of the custom field.'),
		DisplayType: z
			.enum([
				'Paragraph',
				'Multi-select',
				'Dropdown list',
				'Single-select',
				'Date picker',
				'Number',
				'File',
			])
			.describe(
				'The display type for the custom field. Determines what kind of data the field collects: - **Paragraph** — Open-ended questions that allow unique answers. - **Multi-select** — Questions that may include multiple answers. Respondents can select one or more options. - **Number** — Questions that require a number as an answer.',
			),
		Enumerations: z
			.array(z.string())
			.optional()
			.describe(
				'List of option values, required for enumeration-based display types (dropdown list, single-select, multi-select). Provide each option as a separate array item.',
			),
	}),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCustomFieldsUpdateInput = z.strictObject({
	ProgramId: segment,
	CustomFieldId: segment,
	body: some(
		z.strictObject({
			Name: z.string().optional().describe('Updated name of the custom field.'),
			Description: z
				.string()
				.optional()
				.describe('Updated description of the custom field.'),
		}),
	),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const brandCustomFieldsDeleteInput = z.strictObject({
	ProgramId: segment,
	CustomFieldId: segment,
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const partnerProgramsListInput = z.strictObject({
	InsertionOrderStatus: z
		.enum(['Active', 'Expired'])
		.optional()
		.describe(
			'Filter the result to programs whose contract has the specified status.',
		),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const partnerProgramsGetInput = z.strictObject({
	CampaignId: segment.describe('Unique identifier for the program.'),
});
const partnerProgramsGetLogoInput = z.strictObject({
	CampaignId: segment.describe('Unique identifier for the program.'),
});
const partnerProgramsListStoresInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const partnerProgramsGetStoreInput = z.strictObject({
	Id: segment.describe('Unique identifier for the store.'),
	ShowAutoCreatedGroups: z
		.enum(['TRUE', 'FALSE'])
		.optional()
		.describe(
			'When `TRUE` (the default), the response includes groups that impact.com auto-generated for the storefront. Set to `FALSE` to return only brand-curated groups.',
		),
});
const partnerProgramsListStoreItemsInput = z.strictObject({
	Id: segment.describe('Unique identifier for the store containing the group.'),
	GroupId: segment.describe(
		'Unique identifier for the group whose items you want to list.',
	),
	Query: z
		.string()
		.optional()
		.describe('Narrows the list by attribute (e.g., `CurrentPrice > 10.00`).'),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const partnerContractsListInput = z.strictObject({
	CampaignId: identifier
		.optional()
		.describe('Filters contracts by the campaign they belong to.'),
	Status: z
		.enum(['ACTIVE', 'DECLINED', 'EXPIRED', 'PENDING', 'UPCOMING'])
		.optional()
		.describe(
			'Return contracts with a specific status. If omitted, only contracts where Status is ACTIVE are returned.',
		),
	Signatory: z
		.string()
		.optional()
		.describe(
			'Return contracts with a particular signatory. Matches against both BrandSignatory and PartnerSignatory.',
		),
	DateLastUpdatedBefore: moment
		.optional()
		.describe(
			'Return contracts last updated before a specific date and time (ISO 8601).',
		),
	DateLastUpdatedAfter: moment
		.optional()
		.describe(
			'Return contracts last updated after a specific date and time (ISO 8601).',
		),
	StartDateBefore: moment
		.optional()
		.describe(
			'Return contracts that start before a specific date and time (ISO 8601).',
		),
	StartDateAfter: moment
		.optional()
		.describe(
			'Return contracts that start after a specific date and time (ISO 8601).',
		),
	EndDateBefore: moment
		.optional()
		.describe(
			'Return contracts that end before a specific date and time (ISO 8601).',
		),
	EndDateAfter: moment
		.optional()
		.describe(
			'Return contracts that end after a specific date and time (ISO 8601).',
		),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const partnerContractsGetInput = z.strictObject({
	Id: segment.describe('The unique identifier for the contract.'),
});
const partnerActionsListInput = z
	.strictObject({
		CampaignId: identifier
			.optional()
			.describe('Filters actions for a specific campaign.'),
		State: z
			.enum(['PENDING', 'APPROVED', 'REVERSED'])
			.optional()
			.describe('Filters actions by their current state.'),
		ActionDateStart: moment
			.optional()
			.describe('Filters actions with an EventDate on or after this value.'),
		ActionDateEnd: moment
			.optional()
			.describe('Filters actions with an EventDate on or before this value.'),
		StartDate: moment
			.optional()
			.describe(
				'Filters actions last updated on or after this value. Requires EndDate. Cannot be more than 45 days before EndDate or more than 3 years in the past.',
			),
		EndDate: moment
			.optional()
			.describe(
				'Filters actions last updated on or before this value. Requires StartDate.',
			),
		LockingDateStart: moment
			.optional()
			.describe(
				'Filters actions with a LockingDate on or after this value. Requires LockingDateEnd. The range between LockingDateStart and LockingDateEnd cannot exceed 45 days.',
			),
		LockingDateEnd: moment
			.optional()
			.describe(
				'Filters actions with a LockingDate on or before this value. Requires LockingDateStart.',
			),
		Page: z.number().int().min(1).optional().describe('The first page is 1.'),
		PageSize: z
			.number()
			.int()
			.min(2000)
			.optional()
			.describe('Records on a page, at least 2000. The default is 20000.'),
	})
	.refine(together('StartDate', 'EndDate'), {
		path: ['EndDate'],
		message: 'Give StartDate and EndDate together, or neither',
	});
const partnerActionsGetInput = z.strictObject({
	id: segment.describe('Unique identifier for the action.'),
});
const partnerActionsListItemsInput = z.strictObject({
	id: segment.describe('Unique identifier for the action.'),
});
const partnerActionsGetItemInput = z.strictObject({
	actionId: segment.describe('Unique identifier for the action.'),
	sku: segment.describe('The SKU or product identifier of the item.'),
});
const partnerActionsListUpdatesInput = z
	.strictObject({
		StartDate: moment
			.optional()
			.describe(
				'Filters action updates last modified on or after this value. Requires EndDate. Cannot be more than 45 days before EndDate or more than 3 years in the past.',
			),
		EndDate: moment
			.optional()
			.describe(
				'Filters action updates last modified on or before this value. Requires StartDate.',
			),
		CampaignId: identifier
			.optional()
			.describe('Filters action updates for a specific campaign.'),
		State: z
			.enum(['PENDING', 'APPROVED', 'REVERSED'])
			.optional()
			.describe("Filters action updates by the action's current state."),
		ActionDateStart: moment
			.optional()
			.describe(
				"Filters action updates whose action's EventDate is on or after this value. Requires ActionDateEnd. The range cannot exceed 45 days.",
			),
		ActionDateEnd: moment
			.optional()
			.describe(
				"Filters action updates whose action's EventDate is on or before this value. Requires ActionDateStart.",
			),
		LockingDateStart: moment
			.optional()
			.describe(
				"Filters action updates whose action's LockingDate is on or after this value. Requires LockingDateEnd. The range cannot exceed 45 days.",
			),
		LockingDateEnd: moment
			.optional()
			.describe(
				"Filters action updates whose action's LockingDate is on or before this value. Requires LockingDateStart.",
			),
		Page: z.number().int().min(1).optional().describe('The first page is 1.'),
		PageSize: z
			.number()
			.int()
			.min(2000)
			.optional()
			.describe('Records on a page, at least 2000. The default is 20000.'),
	})
	.refine(together('StartDate', 'EndDate'), {
		path: ['EndDate'],
		message: 'Give StartDate and EndDate together, or neither',
	});
const partnerActionsGetUpdateInput = z.strictObject({
	id: segment.describe('Unique identifier for the action update record.'),
});
const partnerInquiriesListInput = z.strictObject({
	CampaignId: identifier
		.optional()
		.describe('View action inquiries for a specified campaign.'),
	MediaPartnerInquiryId: identifier
		.optional()
		.describe('Filter by your own internal reference ID for the inquiry.'),
	CustomerId: identifier
		.optional()
		.describe(
			'Filter by the customer identifier associated with the transaction. Note that this value will be mapped to SubId1 in reporting.',
		),
	ResolutionStatus: z
		.enum(['UNRESOLVED', 'VALID', 'DECLINED', 'INCOMPLETE'])
		.optional()
		.describe('Filter by the current resolution status of the inquiry.'),
	StartDate: moment
		.optional()
		.describe('Filters inquiries with a CreationDate on or after this value.'),
	EndDate: moment
		.optional()
		.describe('Filters inquiries with a CreationDate on or before this value.'),
	TransactionDateStart: moment
		.optional()
		.describe(
			'Filters inquiries with a TransactionDate on or after this value.',
		),
	TransactionDateEnd: moment
		.optional()
		.describe(
			'Filters inquiries with a TransactionDate on or before this value.',
		),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const partnerInquiriesGetInput = z.strictObject({
	InquiryId: segment.describe('The unique identifier for the action inquiry.'),
});
const partnerInquiriesCreateInput = z.strictObject({
	body: z.strictObject({
		CampaignId: identifier.describe(
			'The unique identifier for the campaign associated with the inquiry.',
		),
		OrderId: identifier.describe(
			'The order identifier for the transaction being disputed.',
		),
		TransactionDate: moment.describe(
			'The date and time of the transaction being disputed.',
		),
		TransactionAmount: z
			.number()
			.describe('The value of the transaction being disputed.'),
		InquiryType: z
			.enum(['UNTRACKED', 'INCORRECT', 'DECLINED'])
			.describe('The type of inquiry being raised.'),
		MediaPartnerInquiryId: identifier
			.optional()
			.describe('Your own internal reference ID for the inquiry.'),
		ResolutionDeadlineDate: moment
			.optional()
			.describe('The deadline by which the inquiry must be resolved.'),
		ExpectedPayout: z
			.number()
			.optional()
			.describe(
				'The commission amount you expect to receive if the inquiry is approved.',
			),
		TrackingLink: z
			.string()
			.optional()
			.describe(
				'The tracking link associated with the transaction, if applicable.',
			),
		CustomerId: identifier
			.optional()
			.describe(
				'A unique identifier for the customer associated with the transaction. Note that this value will be mapped to SubId1 in reporting.',
			),
		InquiryDate: moment
			.optional()
			.describe('The date and time the transaction was originally submitted.'),
		InquiryNotes: z
			.string()
			.optional()
			.describe('Additional notes or context to support the inquiry.'),
	}),
});
const partnerConversionsSubmitInput = z.strictObject({
	body: z
		.strictObject({
			ActionTrackerId: identifier.describe(
				'The action tracker associated with the conversion event.',
			),
			CampaignId: identifier.describe(
				'The campaign this conversion should be attributed to.',
			),
			EventDate: moment.describe(
				'The date/time of the transaction. Accepts `NOW` or an ISO 8601 timestamp.',
			),
			MediaPartnerId: identifier.describe(
				'Your account ID. You can use `MediaId` instead, but you must provide one of the two.',
			),
			OrderId: identifier.describe(
				'A unique identifier you supply for this transaction. Used for deduplication. Example: `9217374917471` For CLO partners, this should be mapped to the `CardLinkedTransactionId`. Example: `OrderId={CardLinkedTransactionId}`',
			),
			Amount: amount
				.optional()
				.optional()
				.describe(
					"The total transaction (sale) amount for the conversion. Returns and negative amounts are not currently supported and will result in an error. Do not send `Amount` together with item-level fields (e.g. `ItemPrice1` or `ItemSubTotal1`). - For simple conversions, send order-level `Amount` and don't send item fields.",
				),
			CardBin: z
				.string()
				.regex(/^(\d{6}|\d{8})$/)
				.optional()
				.optional()
				.describe(
					'Card BIN for CLO transactions. Must be exactly 6 or 8 digits; invalid values are ignored with a warning.',
				),
			CardLastFour: z
				.string()
				.regex(/^\d{4}$/)
				.optional()
				.optional()
				.describe(
					'The last four digits of the card used. Must be exactly 4 digits; invalid values are ignored with a warning.',
				),
			ConversionType: z
				.string()
				.optional()
				.describe(
					"The conversion type. The only accepted value is `CLO` or `clo` (case-insensitive). If absent or blank it'll default to partner. Similarly, unknown non-empty values will queue with a warning and default to partner. This field is required for CLO partners.",
				),
			CurrencyCode: z
				.string()
				.optional()
				.describe(
					"Three-letter ISO 4217 alpha currency code for the transaction. If omitted, your account's default currency is used.",
				),
			CustomerCity: z
				.string()
				.optional()
				.describe('City of the customer (billing city).'),
			CustomerCountry: z
				.string()
				.optional()
				.describe('Country of the customer (billing country).'),
			CustomerPostCode: z
				.string()
				.optional()
				.describe('Postal (ZIP) code of the customer (billing ZIP).'),
			CustomerStatus: z
				.string()
				.max(255)
				.optional()
				.describe(
					'Status of the customer for this conversion (e.g. new or returning).',
				),
			DeviceMfr: z
				.string()
				.optional()
				.describe(
					'Mobile device\'s manufacturer. Pass `android.os.Build.MANUFACTURER` on Android or `"Apple"` on iOS.',
				),
			DeviceModel: z
				.string()
				.optional()
				.describe(
					"Mobile device's model. Pass `android.os.Build.MODEL` on Android or the value from `systemInfo.machine` on iOS.",
				),
			IpAddress: z
				.string()
				.optional()
				.describe(
					"Customer's IP address. Used for fraud detection and install attribution.",
				),
			LocationId: identifier
				.optional()
				.describe(
					'Identifier for the location associated with this conversion, such as a merchant ID (MID). Primarily used for accommodations and card-linked transactions.',
				),
			LocationName: z
				.string()
				.optional()
				.describe(
					'Name of the location associated with this conversion, such as a physical store or website.',
				),
			Note: z
				.string()
				.max(255)
				.optional()
				.describe(
					'General field used to pass information for event-level reporting purposes.',
				),
			PayoutAmount: amount
				.optional()
				.optional()
				.describe(
					'Payout amount for CLO transactions. Optional. if present, must be a non-negative decimal or it will be ignored with a warning.',
				),
			SharedId: identifier
				.optional()
				.describe(
					'A free-form field that accepts any value brands can use to create custom payouts to partners.',
				),
			UserAgent: z
				.string()
				.optional()
				.describe(
					'User agent of the customer, used to provide device reporting.',
				),
			Items: partnerLines.optional().optional(),
			Custom: customFields.optional().optional(),
			SubId1: z.string().optional().optional(),
			SubId2: z.string().optional().optional(),
			SubId3: z.string().optional().optional(),
		})
		.refine((v) => v.Amount === undefined || !v.Items, {
			path: ['Amount'],
			message: 'Give Amount or Items, not both',
		}),
});
const partnerDealsListInput = z.strictObject({
	CampaignId: segment.describe(
		'Unique identifier for the campaign whose deals are being retrieved.',
	),
	Scope: z
		.enum(['CATEGORY', 'ENTIRE_STORE', 'PRODUCT'])
		.optional()
		.describe('Filters deals by the scope of products they apply to.'),
	State: z
		.enum(['ACTIVE', 'EXPIRED', 'PENDING'])
		.optional()
		.describe('Filters deals by their current state.'),
	Type: z
		.enum([
			'BOGO',
			'FREE_SHIPPING',
			'GENERAL_SALE',
			'GIFT_WITH_PURCHASE',
			'REBATE',
		])
		.optional()
		.describe('Filters deals by their promotional type.'),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const partnerDealsGetInput = z.strictObject({
	CampaignId: segment.describe(
		'Unique identifier for the campaign whose deals are being retrieved.',
	),
	Id: segment.describe('The unique identifier for the deal.'),
});
const partnerPromoCodesListInput = z.strictObject({
	SearchString: z
		.string()
		.optional()
		.describe('Free-text search across all promo code fields.'),
	ProgramId: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Filter by one or more program IDs.'),
	AdvertiserId: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Filter by one or more advertiser (brand) IDs.'),
	DealId: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Filter by one or more deal IDs.'),
	CreditRule: z
		.array(z.enum(['ALWAYS', 'INVOLVED', 'WINNER']))
		.min(1)
		.optional()
		.describe('Filter by credit policy.'),
	MatchMode: z
		.array(z.enum(['LI', 'RE']))
		.min(1)
		.optional()
		.describe('Filter by code matching type.'),
	CreatedDateStart: moment
		.optional()
		.describe(
			'Return only codes created on or after this date/time (ISO 8601).',
		),
	CreatedDateEnd: moment
		.optional()
		.describe(
			'Return only codes created on or before this date/time (ISO 8601).',
		),
	StartDateStart: moment
		.optional()
		.describe(
			'Return only promo codes whose `StartDate` is on or after this date/time (ISO 8601).',
		),
	StartDateEnd: moment
		.optional()
		.describe(
			'Return only promo codes whose `StartDate` is on or before this date/time (ISO 8601).',
		),
	EndDateStart: moment
		.optional()
		.describe(
			'Return only promo codes whose `EndDate` is on or after this date/time (ISO 8601).',
		),
	EndDateEnd: moment
		.optional()
		.describe(
			'Return only promo codes whose `EndDate` is on or before this date/time (ISO 8601).',
		),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const partnerPromoCodesGetInput = z.strictObject({
	Id: segment.describe('The unique identifier assigned to the promo code.'),
});
const partnerPromotionsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const partnerPromotionsGetInput = z.strictObject({
	Id: segment.describe(
		'The unique identifier of the promotion (matches `PromotionIds` from a List Promotions response).',
	),
});
const partnerTrackingLinksCreateInput = z
	.strictObject({
		ProgramId: segment.describe(
			'Unique identifier for the brand program the tracking link is for.',
		),
		Type: z
			.enum(['Regular', 'Vanity'])
			.optional()
			.describe(
				'The type of tracking link to generate. - `Regular`: System-generated short link. - `Vanity`: Branded link with a custom path (requires `CustomPath`). The default is Regular.',
			),
		CustomPath: z
			.string()
			.optional()
			.describe(
				'Custom path that follows the tracking domain (e.g., `SummerSale` produces `https://example.sjv.io/SummerSale`). Required when `Type=Vanity`. If omitted on a vanity link, a random path is generated.',
			),
		AdId: identifier
			.optional()
			.describe(
				"Unique identifier of an ad to deep-link into (see the Partner Ads API). If omitted, the tracking link redirects to the brand's default landing page.",
			),
		DeepLink: z
			.url()
			.optional()
			.describe(
				"The exact destination URL the tracking link should redirect to after attribution. Use this to send clicks to a specific product page instead of the brand's default landing page.",
			),
		MediaPartnerPropertyId: identifier
			.optional()
			.describe(
				'Unique identifier of the media property (website, social profile, or app) where the link will be used. See the Partner Media Properties API.',
			),
		subId1: z
			.string()
			.optional()
			.describe(
				'Sub-affiliate identifier surfaced as a column in partner performance reports. Use to segment traffic by your own categories.',
			),
		subId2: z
			.string()
			.optional()
			.describe(
				'Additional sub-affiliate identifier surfaced as a column in partner performance reports.',
			),
		subId3: z
			.string()
			.optional()
			.describe(
				'Additional sub-affiliate identifier surfaced as a column in partner performance reports.',
			),
		sharedId: identifier
			.optional()
			.describe(
				'Shared identifier surfaced as a column in partner performance reports.',
			),
	})
	.refine((v) => v.CustomPath === undefined || v.Type === 'Vanity', {
		path: ['Type'],
		message: 'CustomPath needs Type Vanity',
	});
const partnerCatalogsListInput = z.strictObject({
	CampaignId: identifier
		.optional()
		.describe(
			'Filters catalogs by the campaign (brand program) they belong to.',
		),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const partnerCatalogsGetInput = z.strictObject({
	Id: segment.describe('The unique impact.com identifier for the catalog.'),
});
const partnerCatalogsListItemsInput = z.strictObject({
	CatalogId: segment.describe(
		'The unique impact.com identifier for the catalog.',
	),
	Query: z
		.string()
		.optional()
		.describe(
			"Filter expression to narrow the list of items. Uses a comparison syntax against item attributes (e.g., `CurrentPrice > 50`, `Manufacturer = 'Wayne Enterprises'`).",
		),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const partnerCatalogsGetItemInput = z.strictObject({
	CatalogId: segment.describe(
		'The unique impact.com identifier for the catalog.',
	),
	Id: segment.describe('The unique identifier for the catalog item.'),
});
const partnerCatalogsSearchItemsInput = z.strictObject({
	Keyword: z
		.string()
		.optional()
		.describe(
			'Keyword to search for across all catalog item fields (name, description, manufacturer, etc.). If omitted, all items across all catalogs are returned.',
		),
	PageSize: z
		.number()
		.int()
		.min(1)
		.describe('Records on a page. The usual size is 1000.')
		.optional(),
	Page: z.number().int().min(1).describe('The first page is 1.').optional(),
	Query: z
		.string()
		.optional()
		.describe(
			"Filter expression to narrow the list of items. Uses a comparison syntax against item attributes (e.g., `CurrentPrice > 50`, `Manufacturer = 'Wayne Enterprises'`).",
		),
});
const partnerMarketplaceSearchInput = z.strictObject({
	Terms: z
		.string()
		.optional()
		.describe(
			"Keywords or a product page URL to search for. Keyword searches match against the product's SKU, name, description, manufacturer, and category, and results are ranked by relevance. To search by product URL, provide a single `http` or `https` product page URL with no other words and no leading or trailing spaces.",
		),
	ProgramRelationship: z
		.array(z.enum(['MY_BRANDS', 'OTHER_BRANDS', 'PRE_QUALIFIED']))
		.min(1)
		.optional()
		.describe(
			"Filters results by your relationship with the brand. Repeat the parameter to include more than one value. - `MY_BRANDS` returns products from brands you're partnered with. - `OTHER_BRANDS` returns products from brands you aren't partnered with yet. - `PRE_QUALIFIED` returns products from brands you're pre-qualified to work with.",
		),
	Category: z
		.string()
		.optional()
		.describe(
			"Filters results to a product category. Use the full category path, as returned in a product's `Category.Path`.",
		),
	Manufacturer: z
		.string()
		.optional()
		.describe('Filters results to products from a specific manufacturer.'),
	Program: z
		.string()
		.optional()
		.describe(
			"Filters results to offers from a specific brand program, using the program's ID.",
		),
	InStockOnly: z
		.boolean()
		.optional()
		.describe(
			'When `true`, returns only items reported as `InStock`. Set to `false` to include items with any stock status, such as `LimitedAvailability`, `PreOrder`, `BackOrder`, or `OutOfStock`. The default is true.',
		),
	PriceMin: z
		.number()
		.optional()
		.describe(
			'Returns only products with at least one offer priced at or above this amount.',
		),
	PriceMax: z
		.number()
		.optional()
		.describe(
			'Returns only products with at least one offer priced below this amount.',
		),
	IncludeFacets: z
		.boolean()
		.optional()
		.describe(
			"Set to `false` to leave `Facets` out of the response. This speeds up the response when you don't need facet data. The default is true.",
		),
	GenerateTrackingLink: z
		.boolean()
		.optional()
		.describe(
			"Set to `false` to skip tracking link generation. Each offer's `Url` then contains the brand's original product URL instead of a tracking link. The default is true.",
		),
	Query: z
		.string()
		.optional()
		.describe(
			'Advanced filter expression that targets specific product attributes, such as `CurrentPrice`, `Manufacturer`, `Labels`, `ProgramId`, or `Gender`. Supports comparison operators combined with `AND`, `OR`, `IN`, and `NOT IN`. Facet totals are calculated over the filtered results.',
		),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const partnerClicksGetInput = z.strictObject({
	Id: segment.describe(
		'The unique identifier for the click (also known as `im_ref` or `irclickid`).',
	),
});
const partnerClicksExportInput = z.strictObject({
	ProgramId: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Filter to clicks for a specific Program (formerly known as Campaign). Repeat the parameter to include multiple Programs.',
		),
	AdId: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Filter to clicks on a specific ad. Repeat the parameter to include multiple ads.',
		),
	Date: day.describe(
		'Click date to export in `yyyy-MM-dd` format. Defaults to today if omitted.',
	),
	SubId: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Filter to clicks that include the specified Sub ID value. Repeat the parameter to include multiple Sub IDs.',
		),
	UniqueClick: z
		.enum(['TRUE', 'FALSE'])
		.optional()
		.describe(
			'Set to `TRUE` to return only clicks that meet the IAB standards for a unique click. See the IAB Click Measurement Guidelines for details.',
		),
	ResultFormat: z
		.enum(['CSV', 'JSON', 'XML'])
		.optional()
		.describe('Format for the exported result file. The default is CSV.'),
});
const partnerExceptionListsGetInput = z.strictObject({
	ExceptionListId: segment.describe(
		'The unique identifier for the exception list.',
	),
});
const partnerExceptionListsListItemsInput = z.strictObject({
	ExceptionListId: segment.describe(
		'The unique identifier for the exception list whose items are being retrieved.',
	),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const partnerExceptionListsGetCodeListInput = z.strictObject({
	PromoCodeExceptionListId: segment.describe(
		'The unique identifier for the promo code exception list.',
	),
});
const partnerExceptionListsListCodeItemsInput = z.strictObject({
	PromoCodeExceptionListId: segment.describe(
		'The unique identifier for the promo code exception list whose items are being retrieved.',
	),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const partnerInvoicesListInput = z.strictObject({
	StartDate: moment
		.optional()
		.describe(
			'ISO 8601 format that filters the list to only show invoices created on or after this date.',
		),
	EndDate: moment
		.optional()
		.describe(
			'ISO 8601 format that filters the list to only show invoices created on or before this date.',
		),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const partnerInvoicesGetInput = z.strictObject({
	Id: segment.describe('Unique identifier for the invoice object.'),
});
const partnerInvoicesDownloadInput = z.strictObject({
	Id: segment.describe('Unique identifier for the invoice.'),
});
const partnerTasksListInput = z.strictObject({
	Type: z
		.string()
		.optional()
		.describe(
			'Filter tasks by one or more comma-separated task types. For compliance violations, use COMPLIANCE. Values match the Type field in the Task response.',
		),
	SubtypeName: z
		.string()
		.optional()
		.describe(
			'Filter tasks by one or more comma-separated subtype names. Requires the Type parameter. For compliance violations, common values are Search, Promo, Social, and Content. Passing an unrecognized subtype returns a validation error.',
		),
	DateCreatedAfter: moment
		.optional()
		.describe('Only return tasks created on or after this date (ISO 8601).'),
	DateCreatedBefore: moment
		.optional()
		.describe('Only return tasks created on or before this date (ISO 8601).'),
	DateLastUpdatedBefore: moment
		.optional()
		.describe('Only return tasks updated before this date (ISO 8601).'),
	DateLastUpdatedAfter: moment
		.optional()
		.describe('Only return tasks updated after this date (ISO 8601).'),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const partnerTasksGetInput = z.strictObject({
	TaskId: segment.describe('The unique identifier for the task.'),
});
const partnerPayoutsGetSettingsInput = z.strictObject({});
const partnerPayoutsGetRequiredFieldsInput = z.strictObject({
	bankCountry: z
		.string()
		.min(1)
		.describe(
			'ISO 3166-1 alpha-2 or alpha-3 country code where the bank account is held.',
		),
	paymentMethod: z
		.enum(['BANK_TRANSFER', 'PAYPAL'])
		.optional()
		.describe(
			'Filter the response to a single payment method. If omitted, requirements for all supported methods are returned.',
		),
});
const partnerPayoutsSetScheduleInput = z.strictObject({
	body: z
		.strictObject({
			PaymentSchedulingType: z
				.enum(['BALANCE_THRESHOLD', 'FIXED_DAY'])
				.describe(
					'Determines whether payouts trigger by balance threshold or on a fixed day of the month.',
				),
			PaymentThreshold: z
				.number()
				.min(20)
				.max(10000)
				.optional()
				.optional()
				.describe(
					'Minimum balance that triggers a payout when `PaymentSchedulingType` is `BALANCE_THRESHOLD`. Min $20 USD, max $10,000 USD.',
				),
			PaymentDay: z
				.union([z.literal(1), z.literal(15)])
				.optional()
				.optional()
				.describe(
					'Day of month payouts are issued when `PaymentSchedulingType` is `FIXED_DAY`. Either `1` or `15`.',
				),
		})
		.refine(
			(v) =>
				v.PaymentSchedulingType === 'FIXED_DAY'
					? v.PaymentDay !== undefined && v.PaymentThreshold === undefined
					: v.PaymentThreshold !== undefined && v.PaymentDay === undefined,
			{
				path: ['PaymentSchedulingType'],
				message:
					'BALANCE_THRESHOLD goes with PaymentThreshold, FIXED_DAY with PaymentDay',
			},
		),
});
const partnerTaxDocumentsGetLatestInput = z.strictObject({});
const partnerTaxDocumentsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const partnerTaxDocumentsGetInput = z.strictObject({
	Id: segment.describe('Unique identifier of the tax document.'),
});
const agencyAccountGetInput = z.strictObject({});
const agencyAccountUpdateInput = z.strictObject({
	body: some(
		z.strictObject({
			CompanyName: z
				.string()
				.optional()
				.describe("The agency's registered business name."),
			Website: z
				.string()
				.optional()
				.describe("The agency's primary website URL."),
			PrimaryPhoneNumber: z
				.string()
				.optional()
				.describe("The agency's primary contact phone number. Digits only."),
			PrimaryPhoneNumberCountry: z
				.string()
				.optional()
				.describe('The country associated with the primary phone number.'),
			SecondaryPhoneNumber: z
				.string()
				.optional()
				.describe('An optional secondary contact phone number. Digits only.'),
			SecondaryPhoneNumberCountry: z
				.string()
				.optional()
				.describe('The country associated with the secondary phone number.'),
			MinimumContactRating: z
				.string()
				.optional()
				.describe('Minimum contact rating as a numeric string (`"1"`–`"5"`).'),
			Timezone: z
				.string()
				.optional()
				.describe(
					"The agency's default timezone in impact.com's display format.",
				),
			Currency: z
				.string()
				.optional()
				.describe("The agency's default billing currency (ISO 4217)."),
			RegisteredForIndirectTax: z
				.enum(['true', 'false'])
				.optional()
				.describe(
					'Whether the agency is registered for indirect taxes. Boolean as string.',
				),
			IndirectTaxNumber: z
				.string()
				.optional()
				.describe("The agency's indirect tax registration number."),
			OrganizationType: z
				.enum(['CORP', 'NONP_GOV', 'OTHER'])
				.optional()
				.describe("The agency's legal organization type."),
			CorporateAddress: z
				.strictObject({
					AddressLine1: z
						.string()
						.optional()
						.describe('First line of the street address.'),
					AddressLine2: z
						.string()
						.optional()
						.describe(
							'Second line of the address (suite, floor, unit, etc.). May be an empty string if not provided.',
						),
					City: z.string().optional().describe('City or municipality.'),
					State: z
						.string()
						.optional()
						.describe(
							'State, province, or region. May be empty for countries that do not subdivide this way.',
						),
					PostalCode: z.string().optional().describe('ZIP or postal code.'),
					Country: z
						.string()
						.optional()
						.describe(
							"Country code, using impact.com's format (e.g., `US`, `SOUTHAFRICA`). May differ from ISO 3166.",
						),
				})
				.optional()
				.describe("A physical address on the agency's account."),
			BillingAddress: z
				.strictObject({
					AddressLine1: z
						.string()
						.optional()
						.describe('First line of the street address.'),
					AddressLine2: z
						.string()
						.optional()
						.describe(
							'Second line of the address (suite, floor, unit, etc.). May be an empty string if not provided.',
						),
					City: z.string().optional().describe('City or municipality.'),
					State: z
						.string()
						.optional()
						.describe(
							'State, province, or region. May be empty for countries that do not subdivide this way.',
						),
					PostalCode: z.string().optional().describe('ZIP or postal code.'),
					Country: z
						.string()
						.optional()
						.describe(
							"Country code, using impact.com's format (e.g., `US`, `SOUTHAFRICA`). May differ from ISO 3166.",
						),
				})
				.optional()
				.describe("A physical address on the agency's account."),
			FinancialContact: z
				.strictObject({
					UserId: identifier
						.optional()
						.describe(
							'The impact.com numeric user ID of the assigned employee. Empty if no contact has been assigned to this role. To resolve to a full user record, use the Users endpoint.',
						),
					Name: z
						.string()
						.optional()
						.describe(
							"The contact's full display name. Empty if no contact is assigned.",
						),
					Email: email
						.optional()
						.describe(
							"The contact's email address. Empty if no contact is assigned.",
						),
					WorkPhoneNumber: z
						.string()
						.optional()
						.describe(
							"The contact's work phone number. Digits only. Empty if not set.",
						),
					WorkPhoneNumberCountry: z
						.string()
						.optional()
						.describe('The country associated with the work phone number.'),
					CellPhoneNumber: z
						.string()
						.optional()
						.describe(
							"The contact's mobile phone number. Digits only. Empty if not set.",
						),
					CellPhoneNumberCountry: z
						.string()
						.optional()
						.describe('The country associated with the cell phone number.'),
				})
				.optional()
				.describe('An agency employee assigned to a key contact role.'),
			TechnicalContact: z
				.strictObject({
					UserId: identifier
						.optional()
						.describe(
							'The impact.com numeric user ID of the assigned employee. Empty if no contact has been assigned to this role. To resolve to a full user record, use the Users endpoint.',
						),
					Name: z
						.string()
						.optional()
						.describe(
							"The contact's full display name. Empty if no contact is assigned.",
						),
					Email: email
						.optional()
						.describe(
							"The contact's email address. Empty if no contact is assigned.",
						),
					WorkPhoneNumber: z
						.string()
						.optional()
						.describe(
							"The contact's work phone number. Digits only. Empty if not set.",
						),
					WorkPhoneNumberCountry: z
						.string()
						.optional()
						.describe('The country associated with the work phone number.'),
					CellPhoneNumber: z
						.string()
						.optional()
						.describe(
							"The contact's mobile phone number. Digits only. Empty if not set.",
						),
					CellPhoneNumberCountry: z
						.string()
						.optional()
						.describe('The country associated with the cell phone number.'),
				})
				.optional()
				.describe('An agency employee assigned to a key contact role.'),
			SecurityContact: z
				.strictObject({
					UserId: identifier
						.optional()
						.describe(
							'The impact.com numeric user ID of the assigned employee. Empty if no contact has been assigned to this role. To resolve to a full user record, use the Users endpoint.',
						),
					Name: z
						.string()
						.optional()
						.describe(
							"The contact's full display name. Empty if no contact is assigned.",
						),
					Email: email
						.optional()
						.describe(
							"The contact's email address. Empty if no contact is assigned.",
						),
					WorkPhoneNumber: z
						.string()
						.optional()
						.describe(
							"The contact's work phone number. Digits only. Empty if not set.",
						),
					WorkPhoneNumberCountry: z
						.string()
						.optional()
						.describe('The country associated with the work phone number.'),
					CellPhoneNumber: z
						.string()
						.optional()
						.describe(
							"The contact's mobile phone number. Digits only. Empty if not set.",
						),
					CellPhoneNumberCountry: z
						.string()
						.optional()
						.describe('The country associated with the cell phone number.'),
				})
				.optional()
				.describe('An agency employee assigned to a key contact role.'),
			CommercialContact: z
				.strictObject({
					UserId: identifier
						.optional()
						.describe(
							'The impact.com numeric user ID of the assigned employee. Empty if no contact has been assigned to this role. To resolve to a full user record, use the Users endpoint.',
						),
					Name: z
						.string()
						.optional()
						.describe(
							"The contact's full display name. Empty if no contact is assigned.",
						),
					Email: email
						.optional()
						.describe(
							"The contact's email address. Empty if no contact is assigned.",
						),
					WorkPhoneNumber: z
						.string()
						.optional()
						.describe(
							"The contact's work phone number. Digits only. Empty if not set.",
						),
					WorkPhoneNumberCountry: z
						.string()
						.optional()
						.describe('The country associated with the work phone number.'),
					CellPhoneNumber: z
						.string()
						.optional()
						.describe(
							"The contact's mobile phone number. Digits only. Empty if not set.",
						),
					CellPhoneNumberCountry: z
						.string()
						.optional()
						.describe('The country associated with the cell phone number.'),
				})
				.optional()
				.describe('An agency employee assigned to a key contact role.'),
		}),
	),
});
const agencyBrandsListInput = z.strictObject({
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
});
const agencyBrandsGetInput = z.strictObject({
	AdvertiserId: segment.describe(
		'The numeric ID of the advertiser to retrieve. Use the `Id` field from the List Advertisers response.',
	),
});
const agencyComplianceSubmitInput = z.strictObject({
	body: z.strictObject({
		Context: z
			.strictObject({
				Type: z
					.enum(['PAGE'])
					.describe(
						'The type of content being submitted. Only `PAGE` is currently supported. The default is PAGE.',
					),
				Source: z
					.enum(['CONTENT_API'])
					.describe(
						'The source system submitting the content. Only `CONTENT_API` is currently supported. The default is CONTENT_API.',
					),
			})
			.describe('Describes the context of this submission batch.'),
		Contents: z
			.array(
				z.strictObject({
					AdvertiserId: identifier.describe(
						'The unique numeric identifier of the advertiser account that owns the program this content is associated with.',
					),
					CampaignId: identifier.describe(
						'The unique numeric identifier of the program (campaign) this content is part of.',
					),
					Url: z
						.url()
						.describe(
							'The full URL of the content page being submitted for review.',
						),
					Type: z
						.enum(['PAGE'])
						.describe(
							'The type of compliance content being submitted. Only `PAGE` is currently supported.',
						),
					Reason: z
						.string()
						.min(1)
						.describe(
							'A free-text description of why this content is being submitted for compliance review. Useful for audit trails.',
						),
					Source: z
						.enum(['CONTENT_API'])
						.describe(
							'The source system submitting the content. Only `CONTENT_API` is currently supported.',
						),
					PartnerId: identifier
						.optional()
						.describe(
							'The numeric ID of the partner publishing the content. **Required** if the program has "Partner ID Required" enabled in its compliance settings.',
						),
					ContentLabels: z
						.string()
						.optional()
						.describe(
							'A comma-separated list of labels for categorizing the content (e.g., `"product-review,paid"`). Free-form values defined by the agency.',
						),
					Products: z
						.string()
						.optional()
						.describe(
							'A comma-separated list of product SKUs that this content refers to.',
						),
					Keywords: z
						.array(
							z.strictObject({
								Name: z
									.string()
									.min(1)
									.describe('The keyword text to track within the content.'),
								Status: z
									.enum(['APPROVED', 'NOT_APPROVED'])
									.describe(
										'The approval status of this keyword for the content. | Value | Description | |---|---| | `APPROVED` | The keyword is approved for use in this content. | | `NOT_APPROVED` | The keyword is not approved for use in this content. |',
									),
								Function: z
									.enum([
										'MONITORED',
										'NOT_MONITORED',
										'CHANGE_DETECTION',
										'DISCOVERY',
									])
									.describe(
										'The monitoring function applied to this keyword. | Value | Description | |---|---| | `MONITORED` | Monitor the keyword for compliance violations. | | `NOT_MONITORED` | Do not monitor the keyword. | | `CHANGE_DETECTION` | Trigger an alert when the keyword is added or removed. |',
									),
							}),
						)
						.optional()
						.describe(
							'Keywords associated with the content. Each keyword has its own approval status and monitoring function — useful for tracking compliance against specific terms.',
						),
					Language: z
						.string()
						.optional()
						.describe(
							'The language of the content as an ISO 639-1 two-letter code (e.g., `en`, `fr`, `es`).',
						),
					PaidLink: z
						.boolean()
						.optional()
						.describe(
							'Whether this content is a paid (sponsored) link. Defaults to `false`.',
						),
					Monitored: z
						.boolean()
						.optional()
						.describe(
							"Whether to enroll this content in impact.com's ongoing Compliance Monitoring service. Defaults to `false`.",
						),
					Cadence: z
						.boolean()
						.optional()
						.describe(
							'Whether to apply cadence rules (re-checking on a schedule) to this content within Compliance Monitoring. Only effective when `Monitored` is `true`.',
						),
				}),
			)
			.describe('One or more content items to submit for monitoring.'),
	}),
});
const agencyComplianceGetStatusInput = z.strictObject({
	Id: segment.describe(
		'The submission ID returned in the `QueuedUri` of the create response (e.g., `content_api_1603459292102`).',
	),
});
const agencyComplianceGetResultsInput = z.strictObject({
	Id: segment.describe(
		'The submission ID returned in the `QueuedUri` of the create response.',
	),
});
const jobsListInput = z.strictObject({
	CreatedAfter: day.optional(),
	CreatedBefore: day.optional(),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	PageSize: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Records on a page. The usual size is 1000.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const jobsGetInput = z.strictObject({
	JobId: segment,
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const jobsDownloadInput = z.strictObject({
	JobId: segment,
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const jobsRerunInput = z.strictObject({
	JobId: segment,
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const reportsListInput = z.strictObject({
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const reportsDescribeInput = z.strictObject({
	ReportId: segment,
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const reportsRunInput = z.strictObject({
	ReportId: segment,
	filters: filters.optional(),
	Page: z.number().int().min(1).optional().describe('The first page is 1.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
const reportsExportInput = z.strictObject({
	ReportId: segment,
	filters: filters.optional(),
	ResultFormat: z
		.enum(['CSV', 'JSON', 'XML'])
		.optional()
		.describe('The default is CSV.'),
	BrandId: segment
		.optional()
		.describe(
			'Only for an agency: the ID of the brand to work for, from agencyBrands.list.',
		),
});
export const impactEndpointInputSchemas: {
	'brandAccount.get': typeof brandAccountGetInput;
	'brandAccount.update': typeof brandAccountUpdateInput;
	'brandAccount.listLegalEntities': typeof brandAccountListLegalEntitiesInput;
	'brandAccount.getLegalEntity': typeof brandAccountGetLegalEntityInput;
	'brandPrograms.list': typeof brandProgramsListInput;
	'brandPrograms.get': typeof brandProgramsGetInput;
	'brandPrograms.listUnsubscribed': typeof brandProgramsListUnsubscribedInput;
	'brandPrograms.unsubscribeContact': typeof brandProgramsUnsubscribeContactInput;
	'brandPrograms.listRoutingRules': typeof brandProgramsListRoutingRulesInput;
	'brandPrograms.getRoutingRule': typeof brandProgramsGetRoutingRuleInput;
	'brandPartners.list': typeof brandPartnersListInput;
	'brandPartners.get': typeof brandPartnersGetInput;
	'brandPartners.create': typeof brandPartnersCreateInput;
	'brandPartners.updateValues': typeof brandPartnersUpdateValuesInput;
	'brandGroups.list': typeof brandGroupsListInput;
	'brandGroups.get': typeof brandGroupsGetInput;
	'brandGroups.create': typeof brandGroupsCreateInput;
	'brandGroups.update': typeof brandGroupsUpdateInput;
	'brandGroups.delete': typeof brandGroupsDeleteInput;
	'brandContracts.list': typeof brandContractsListInput;
	'brandContracts.get': typeof brandContractsGetInput;
	'brandContracts.accept': typeof brandContractsAcceptInput;
	'brandContracts.decline': typeof brandContractsDeclineInput;
	'brandContacts.list': typeof brandContactsListInput;
	'brandContacts.get': typeof brandContactsGetInput;
	'brandContacts.create': typeof brandContactsCreateInput;
	'brandContacts.update': typeof brandContactsUpdateInput;
	'brandContacts.delete': typeof brandContactsDeleteInput;
	'brandNotes.list': typeof brandNotesListInput;
	'brandNotes.get': typeof brandNotesGetInput;
	'brandNotes.create': typeof brandNotesCreateInput;
	'brandNotes.update': typeof brandNotesUpdateInput;
	'brandNotes.delete': typeof brandNotesDeleteInput;
	'brandActions.list': typeof brandActionsListInput;
	'brandActions.get': typeof brandActionsGetInput;
	'brandActions.listItems': typeof brandActionsListItemsInput;
	'brandActions.getItem': typeof brandActionsGetItemInput;
	'brandActions.listUpdates': typeof brandActionsListUpdatesInput;
	'brandActions.getUpdate': typeof brandActionsGetUpdateInput;
	'brandActions.update': typeof brandActionsUpdateInput;
	'brandActions.reverse': typeof brandActionsReverseInput;
	'brandConversions.submit': typeof brandConversionsSubmitInput;
	'brandInquiries.list': typeof brandInquiriesListInput;
	'brandInquiries.get': typeof brandInquiriesGetInput;
	'brandInquiries.resolve': typeof brandInquiriesResolveInput;
	'brandSubmissions.list': typeof brandSubmissionsListInput;
	'brandSubmissions.get': typeof brandSubmissionsGetInput;
	'brandSubmissions.listFiles': typeof brandSubmissionsListFilesInput;
	'brandSubmissions.getFile': typeof brandSubmissionsGetFileInput;
	'brandSubmissions.listFileErrors': typeof brandSubmissionsListFileErrorsInput;
	'brandAds.list': typeof brandAdsListInput;
	'brandAds.get': typeof brandAdsGetInput;
	'brandAds.create': typeof brandAdsCreateInput;
	'brandAds.update': typeof brandAdsUpdateInput;
	'brandDeals.list': typeof brandDealsListInput;
	'brandDeals.get': typeof brandDealsGetInput;
	'brandDeals.create': typeof brandDealsCreateInput;
	'brandDeals.update': typeof brandDealsUpdateInput;
	'brandDeals.delete': typeof brandDealsDeleteInput;
	'brandPromoCodes.list': typeof brandPromoCodesListInput;
	'brandPromoCodes.get': typeof brandPromoCodesGetInput;
	'brandPromoCodes.create': typeof brandPromoCodesCreateInput;
	'brandPromoCodes.expire': typeof brandPromoCodesExpireInput;
	'brandCodeRequests.list': typeof brandCodeRequestsListInput;
	'brandCodeRequests.get': typeof brandCodeRequestsGetInput;
	'brandCodeRequests.approve': typeof brandCodeRequestsApproveInput;
	'brandCodeRequests.reject': typeof brandCodeRequestsRejectInput;
	'brandTrackingLinks.create': typeof brandTrackingLinksCreateInput;
	'brandClicks.get': typeof brandClicksGetInput;
	'brandClicks.export': typeof brandClicksExportInput;
	'brandInvoices.list': typeof brandInvoicesListInput;
	'brandInvoices.get': typeof brandInvoicesGetInput;
	'brandInvoices.download': typeof brandInvoicesDownloadInput;
	'brandCatalogs.list': typeof brandCatalogsListInput;
	'brandCatalogs.get': typeof brandCatalogsGetInput;
	'brandCatalogs.upload': typeof brandCatalogsUploadInput;
	'brandCatalogs.setPull': typeof brandCatalogsSetPullInput;
	'brandCatalogItems.list': typeof brandCatalogItemsListInput;
	'brandCatalogItems.get': typeof brandCatalogItemsGetInput;
	'brandCatalogItems.create': typeof brandCatalogItemsCreateInput;
	'brandCatalogItems.update': typeof brandCatalogItemsUpdateInput;
	'brandCatalogItems.updateMany': typeof brandCatalogItemsUpdateManyInput;
	'brandCatalogItems.delete': typeof brandCatalogItemsDeleteInput;
	'brandExceptionLists.list': typeof brandExceptionListsListInput;
	'brandExceptionLists.get': typeof brandExceptionListsGetInput;
	'brandExceptionLists.create': typeof brandExceptionListsCreateInput;
	'brandExceptionLists.update': typeof brandExceptionListsUpdateInput;
	'brandExceptionLists.listItems': typeof brandExceptionListsListItemsInput;
	'brandExceptionLists.getItem': typeof brandExceptionListsGetItemInput;
	'brandExceptionLists.addItem': typeof brandExceptionListsAddItemInput;
	'brandExceptionLists.deleteItem': typeof brandExceptionListsDeleteItemInput;
	'brandExceptionLists.deleteAllItems': typeof brandExceptionListsDeleteAllItemsInput;
	'brandExceptionLists.replaceItems': typeof brandExceptionListsReplaceItemsInput;
	'brandGeneralLists.list': typeof brandGeneralListsListInput;
	'brandGeneralLists.get': typeof brandGeneralListsGetInput;
	'brandGeneralLists.create': typeof brandGeneralListsCreateInput;
	'brandGeneralLists.update': typeof brandGeneralListsUpdateInput;
	'brandGeneralLists.listItems': typeof brandGeneralListsListItemsInput;
	'brandGeneralLists.getItem': typeof brandGeneralListsGetItemInput;
	'brandGeneralLists.addItem': typeof brandGeneralListsAddItemInput;
	'brandGeneralLists.deleteItem': typeof brandGeneralListsDeleteItemInput;
	'brandGeneralLists.deleteAllItems': typeof brandGeneralListsDeleteAllItemsInput;
	'brandGeneralLists.replaceItems': typeof brandGeneralListsReplaceItemsInput;
	'brandCodeLists.get': typeof brandCodeListsGetInput;
	'brandCodeLists.create': typeof brandCodeListsCreateInput;
	'brandCodeLists.update': typeof brandCodeListsUpdateInput;
	'brandCodeLists.listItems': typeof brandCodeListsListItemsInput;
	'brandCodeLists.getItem': typeof brandCodeListsGetItemInput;
	'brandCodeLists.addItem': typeof brandCodeListsAddItemInput;
	'brandCodeLists.deleteItem': typeof brandCodeListsDeleteItemInput;
	'brandCodeLists.deleteAllItems': typeof brandCodeListsDeleteAllItemsInput;
	'brandSurveys.list': typeof brandSurveysListInput;
	'brandSurveys.get': typeof brandSurveysGetInput;
	'brandSurveys.create': typeof brandSurveysCreateInput;
	'brandSurveys.update': typeof brandSurveysUpdateInput;
	'brandSurveys.delete': typeof brandSurveysDeleteInput;
	'brandSurveys.listResponses': typeof brandSurveysListResponsesInput;
	'brandSurveys.setCover': typeof brandSurveysSetCoverInput;
	'brandCustomFields.list': typeof brandCustomFieldsListInput;
	'brandCustomFields.get': typeof brandCustomFieldsGetInput;
	'brandCustomFields.create': typeof brandCustomFieldsCreateInput;
	'brandCustomFields.update': typeof brandCustomFieldsUpdateInput;
	'brandCustomFields.delete': typeof brandCustomFieldsDeleteInput;
	'partnerPrograms.list': typeof partnerProgramsListInput;
	'partnerPrograms.get': typeof partnerProgramsGetInput;
	'partnerPrograms.getLogo': typeof partnerProgramsGetLogoInput;
	'partnerPrograms.listStores': typeof partnerProgramsListStoresInput;
	'partnerPrograms.getStore': typeof partnerProgramsGetStoreInput;
	'partnerPrograms.listStoreItems': typeof partnerProgramsListStoreItemsInput;
	'partnerContracts.list': typeof partnerContractsListInput;
	'partnerContracts.get': typeof partnerContractsGetInput;
	'partnerActions.list': typeof partnerActionsListInput;
	'partnerActions.get': typeof partnerActionsGetInput;
	'partnerActions.listItems': typeof partnerActionsListItemsInput;
	'partnerActions.getItem': typeof partnerActionsGetItemInput;
	'partnerActions.listUpdates': typeof partnerActionsListUpdatesInput;
	'partnerActions.getUpdate': typeof partnerActionsGetUpdateInput;
	'partnerInquiries.list': typeof partnerInquiriesListInput;
	'partnerInquiries.get': typeof partnerInquiriesGetInput;
	'partnerInquiries.create': typeof partnerInquiriesCreateInput;
	'partnerConversions.submit': typeof partnerConversionsSubmitInput;
	'partnerDeals.list': typeof partnerDealsListInput;
	'partnerDeals.get': typeof partnerDealsGetInput;
	'partnerPromoCodes.list': typeof partnerPromoCodesListInput;
	'partnerPromoCodes.get': typeof partnerPromoCodesGetInput;
	'partnerPromotions.list': typeof partnerPromotionsListInput;
	'partnerPromotions.get': typeof partnerPromotionsGetInput;
	'partnerTrackingLinks.create': typeof partnerTrackingLinksCreateInput;
	'partnerCatalogs.list': typeof partnerCatalogsListInput;
	'partnerCatalogs.get': typeof partnerCatalogsGetInput;
	'partnerCatalogs.listItems': typeof partnerCatalogsListItemsInput;
	'partnerCatalogs.getItem': typeof partnerCatalogsGetItemInput;
	'partnerCatalogs.searchItems': typeof partnerCatalogsSearchItemsInput;
	'partnerMarketplace.search': typeof partnerMarketplaceSearchInput;
	'partnerClicks.get': typeof partnerClicksGetInput;
	'partnerClicks.export': typeof partnerClicksExportInput;
	'partnerExceptionLists.get': typeof partnerExceptionListsGetInput;
	'partnerExceptionLists.listItems': typeof partnerExceptionListsListItemsInput;
	'partnerExceptionLists.getCodeList': typeof partnerExceptionListsGetCodeListInput;
	'partnerExceptionLists.listCodeItems': typeof partnerExceptionListsListCodeItemsInput;
	'partnerInvoices.list': typeof partnerInvoicesListInput;
	'partnerInvoices.get': typeof partnerInvoicesGetInput;
	'partnerInvoices.download': typeof partnerInvoicesDownloadInput;
	'partnerTasks.list': typeof partnerTasksListInput;
	'partnerTasks.get': typeof partnerTasksGetInput;
	'partnerPayouts.getSettings': typeof partnerPayoutsGetSettingsInput;
	'partnerPayouts.getRequiredFields': typeof partnerPayoutsGetRequiredFieldsInput;
	'partnerPayouts.setSchedule': typeof partnerPayoutsSetScheduleInput;
	'partnerTaxDocuments.getLatest': typeof partnerTaxDocumentsGetLatestInput;
	'partnerTaxDocuments.list': typeof partnerTaxDocumentsListInput;
	'partnerTaxDocuments.get': typeof partnerTaxDocumentsGetInput;
	'agencyAccount.get': typeof agencyAccountGetInput;
	'agencyAccount.update': typeof agencyAccountUpdateInput;
	'agencyBrands.list': typeof agencyBrandsListInput;
	'agencyBrands.get': typeof agencyBrandsGetInput;
	'agencyCompliance.submit': typeof agencyComplianceSubmitInput;
	'agencyCompliance.getStatus': typeof agencyComplianceGetStatusInput;
	'agencyCompliance.getResults': typeof agencyComplianceGetResultsInput;
	'jobs.list': typeof jobsListInput;
	'jobs.get': typeof jobsGetInput;
	'jobs.download': typeof jobsDownloadInput;
	'jobs.rerun': typeof jobsRerunInput;
	'reports.list': typeof reportsListInput;
	'reports.describe': typeof reportsDescribeInput;
	'reports.run': typeof reportsRunInput;
	'reports.export': typeof reportsExportInput;
} = {
	'brandAccount.get': brandAccountGetInput,
	'brandAccount.update': brandAccountUpdateInput,
	'brandAccount.listLegalEntities': brandAccountListLegalEntitiesInput,
	'brandAccount.getLegalEntity': brandAccountGetLegalEntityInput,
	'brandPrograms.list': brandProgramsListInput,
	'brandPrograms.get': brandProgramsGetInput,
	'brandPrograms.listUnsubscribed': brandProgramsListUnsubscribedInput,
	'brandPrograms.unsubscribeContact': brandProgramsUnsubscribeContactInput,
	'brandPrograms.listRoutingRules': brandProgramsListRoutingRulesInput,
	'brandPrograms.getRoutingRule': brandProgramsGetRoutingRuleInput,
	'brandPartners.list': brandPartnersListInput,
	'brandPartners.get': brandPartnersGetInput,
	'brandPartners.create': brandPartnersCreateInput,
	'brandPartners.updateValues': brandPartnersUpdateValuesInput,
	'brandGroups.list': brandGroupsListInput,
	'brandGroups.get': brandGroupsGetInput,
	'brandGroups.create': brandGroupsCreateInput,
	'brandGroups.update': brandGroupsUpdateInput,
	'brandGroups.delete': brandGroupsDeleteInput,
	'brandContracts.list': brandContractsListInput,
	'brandContracts.get': brandContractsGetInput,
	'brandContracts.accept': brandContractsAcceptInput,
	'brandContracts.decline': brandContractsDeclineInput,
	'brandContacts.list': brandContactsListInput,
	'brandContacts.get': brandContactsGetInput,
	'brandContacts.create': brandContactsCreateInput,
	'brandContacts.update': brandContactsUpdateInput,
	'brandContacts.delete': brandContactsDeleteInput,
	'brandNotes.list': brandNotesListInput,
	'brandNotes.get': brandNotesGetInput,
	'brandNotes.create': brandNotesCreateInput,
	'brandNotes.update': brandNotesUpdateInput,
	'brandNotes.delete': brandNotesDeleteInput,
	'brandActions.list': brandActionsListInput,
	'brandActions.get': brandActionsGetInput,
	'brandActions.listItems': brandActionsListItemsInput,
	'brandActions.getItem': brandActionsGetItemInput,
	'brandActions.listUpdates': brandActionsListUpdatesInput,
	'brandActions.getUpdate': brandActionsGetUpdateInput,
	'brandActions.update': brandActionsUpdateInput,
	'brandActions.reverse': brandActionsReverseInput,
	'brandConversions.submit': brandConversionsSubmitInput,
	'brandInquiries.list': brandInquiriesListInput,
	'brandInquiries.get': brandInquiriesGetInput,
	'brandInquiries.resolve': brandInquiriesResolveInput,
	'brandSubmissions.list': brandSubmissionsListInput,
	'brandSubmissions.get': brandSubmissionsGetInput,
	'brandSubmissions.listFiles': brandSubmissionsListFilesInput,
	'brandSubmissions.getFile': brandSubmissionsGetFileInput,
	'brandSubmissions.listFileErrors': brandSubmissionsListFileErrorsInput,
	'brandAds.list': brandAdsListInput,
	'brandAds.get': brandAdsGetInput,
	'brandAds.create': brandAdsCreateInput,
	'brandAds.update': brandAdsUpdateInput,
	'brandDeals.list': brandDealsListInput,
	'brandDeals.get': brandDealsGetInput,
	'brandDeals.create': brandDealsCreateInput,
	'brandDeals.update': brandDealsUpdateInput,
	'brandDeals.delete': brandDealsDeleteInput,
	'brandPromoCodes.list': brandPromoCodesListInput,
	'brandPromoCodes.get': brandPromoCodesGetInput,
	'brandPromoCodes.create': brandPromoCodesCreateInput,
	'brandPromoCodes.expire': brandPromoCodesExpireInput,
	'brandCodeRequests.list': brandCodeRequestsListInput,
	'brandCodeRequests.get': brandCodeRequestsGetInput,
	'brandCodeRequests.approve': brandCodeRequestsApproveInput,
	'brandCodeRequests.reject': brandCodeRequestsRejectInput,
	'brandTrackingLinks.create': brandTrackingLinksCreateInput,
	'brandClicks.get': brandClicksGetInput,
	'brandClicks.export': brandClicksExportInput,
	'brandInvoices.list': brandInvoicesListInput,
	'brandInvoices.get': brandInvoicesGetInput,
	'brandInvoices.download': brandInvoicesDownloadInput,
	'brandCatalogs.list': brandCatalogsListInput,
	'brandCatalogs.get': brandCatalogsGetInput,
	'brandCatalogs.upload': brandCatalogsUploadInput,
	'brandCatalogs.setPull': brandCatalogsSetPullInput,
	'brandCatalogItems.list': brandCatalogItemsListInput,
	'brandCatalogItems.get': brandCatalogItemsGetInput,
	'brandCatalogItems.create': brandCatalogItemsCreateInput,
	'brandCatalogItems.update': brandCatalogItemsUpdateInput,
	'brandCatalogItems.updateMany': brandCatalogItemsUpdateManyInput,
	'brandCatalogItems.delete': brandCatalogItemsDeleteInput,
	'brandExceptionLists.list': brandExceptionListsListInput,
	'brandExceptionLists.get': brandExceptionListsGetInput,
	'brandExceptionLists.create': brandExceptionListsCreateInput,
	'brandExceptionLists.update': brandExceptionListsUpdateInput,
	'brandExceptionLists.listItems': brandExceptionListsListItemsInput,
	'brandExceptionLists.getItem': brandExceptionListsGetItemInput,
	'brandExceptionLists.addItem': brandExceptionListsAddItemInput,
	'brandExceptionLists.deleteItem': brandExceptionListsDeleteItemInput,
	'brandExceptionLists.deleteAllItems': brandExceptionListsDeleteAllItemsInput,
	'brandExceptionLists.replaceItems': brandExceptionListsReplaceItemsInput,
	'brandGeneralLists.list': brandGeneralListsListInput,
	'brandGeneralLists.get': brandGeneralListsGetInput,
	'brandGeneralLists.create': brandGeneralListsCreateInput,
	'brandGeneralLists.update': brandGeneralListsUpdateInput,
	'brandGeneralLists.listItems': brandGeneralListsListItemsInput,
	'brandGeneralLists.getItem': brandGeneralListsGetItemInput,
	'brandGeneralLists.addItem': brandGeneralListsAddItemInput,
	'brandGeneralLists.deleteItem': brandGeneralListsDeleteItemInput,
	'brandGeneralLists.deleteAllItems': brandGeneralListsDeleteAllItemsInput,
	'brandGeneralLists.replaceItems': brandGeneralListsReplaceItemsInput,
	'brandCodeLists.get': brandCodeListsGetInput,
	'brandCodeLists.create': brandCodeListsCreateInput,
	'brandCodeLists.update': brandCodeListsUpdateInput,
	'brandCodeLists.listItems': brandCodeListsListItemsInput,
	'brandCodeLists.getItem': brandCodeListsGetItemInput,
	'brandCodeLists.addItem': brandCodeListsAddItemInput,
	'brandCodeLists.deleteItem': brandCodeListsDeleteItemInput,
	'brandCodeLists.deleteAllItems': brandCodeListsDeleteAllItemsInput,
	'brandSurveys.list': brandSurveysListInput,
	'brandSurveys.get': brandSurveysGetInput,
	'brandSurveys.create': brandSurveysCreateInput,
	'brandSurveys.update': brandSurveysUpdateInput,
	'brandSurveys.delete': brandSurveysDeleteInput,
	'brandSurveys.listResponses': brandSurveysListResponsesInput,
	'brandSurveys.setCover': brandSurveysSetCoverInput,
	'brandCustomFields.list': brandCustomFieldsListInput,
	'brandCustomFields.get': brandCustomFieldsGetInput,
	'brandCustomFields.create': brandCustomFieldsCreateInput,
	'brandCustomFields.update': brandCustomFieldsUpdateInput,
	'brandCustomFields.delete': brandCustomFieldsDeleteInput,
	'partnerPrograms.list': partnerProgramsListInput,
	'partnerPrograms.get': partnerProgramsGetInput,
	'partnerPrograms.getLogo': partnerProgramsGetLogoInput,
	'partnerPrograms.listStores': partnerProgramsListStoresInput,
	'partnerPrograms.getStore': partnerProgramsGetStoreInput,
	'partnerPrograms.listStoreItems': partnerProgramsListStoreItemsInput,
	'partnerContracts.list': partnerContractsListInput,
	'partnerContracts.get': partnerContractsGetInput,
	'partnerActions.list': partnerActionsListInput,
	'partnerActions.get': partnerActionsGetInput,
	'partnerActions.listItems': partnerActionsListItemsInput,
	'partnerActions.getItem': partnerActionsGetItemInput,
	'partnerActions.listUpdates': partnerActionsListUpdatesInput,
	'partnerActions.getUpdate': partnerActionsGetUpdateInput,
	'partnerInquiries.list': partnerInquiriesListInput,
	'partnerInquiries.get': partnerInquiriesGetInput,
	'partnerInquiries.create': partnerInquiriesCreateInput,
	'partnerConversions.submit': partnerConversionsSubmitInput,
	'partnerDeals.list': partnerDealsListInput,
	'partnerDeals.get': partnerDealsGetInput,
	'partnerPromoCodes.list': partnerPromoCodesListInput,
	'partnerPromoCodes.get': partnerPromoCodesGetInput,
	'partnerPromotions.list': partnerPromotionsListInput,
	'partnerPromotions.get': partnerPromotionsGetInput,
	'partnerTrackingLinks.create': partnerTrackingLinksCreateInput,
	'partnerCatalogs.list': partnerCatalogsListInput,
	'partnerCatalogs.get': partnerCatalogsGetInput,
	'partnerCatalogs.listItems': partnerCatalogsListItemsInput,
	'partnerCatalogs.getItem': partnerCatalogsGetItemInput,
	'partnerCatalogs.searchItems': partnerCatalogsSearchItemsInput,
	'partnerMarketplace.search': partnerMarketplaceSearchInput,
	'partnerClicks.get': partnerClicksGetInput,
	'partnerClicks.export': partnerClicksExportInput,
	'partnerExceptionLists.get': partnerExceptionListsGetInput,
	'partnerExceptionLists.listItems': partnerExceptionListsListItemsInput,
	'partnerExceptionLists.getCodeList': partnerExceptionListsGetCodeListInput,
	'partnerExceptionLists.listCodeItems':
		partnerExceptionListsListCodeItemsInput,
	'partnerInvoices.list': partnerInvoicesListInput,
	'partnerInvoices.get': partnerInvoicesGetInput,
	'partnerInvoices.download': partnerInvoicesDownloadInput,
	'partnerTasks.list': partnerTasksListInput,
	'partnerTasks.get': partnerTasksGetInput,
	'partnerPayouts.getSettings': partnerPayoutsGetSettingsInput,
	'partnerPayouts.getRequiredFields': partnerPayoutsGetRequiredFieldsInput,
	'partnerPayouts.setSchedule': partnerPayoutsSetScheduleInput,
	'partnerTaxDocuments.getLatest': partnerTaxDocumentsGetLatestInput,
	'partnerTaxDocuments.list': partnerTaxDocumentsListInput,
	'partnerTaxDocuments.get': partnerTaxDocumentsGetInput,
	'agencyAccount.get': agencyAccountGetInput,
	'agencyAccount.update': agencyAccountUpdateInput,
	'agencyBrands.list': agencyBrandsListInput,
	'agencyBrands.get': agencyBrandsGetInput,
	'agencyCompliance.submit': agencyComplianceSubmitInput,
	'agencyCompliance.getStatus': agencyComplianceGetStatusInput,
	'agencyCompliance.getResults': agencyComplianceGetResultsInput,
	'jobs.list': jobsListInput,
	'jobs.get': jobsGetInput,
	'jobs.download': jobsDownloadInput,
	'jobs.rerun': jobsRerunInput,
	'reports.list': reportsListInput,
	'reports.describe': reportsDescribeInput,
	'reports.run': reportsRunInput,
	'reports.export': reportsExportInput,
};
const brandAccountGetOutput = z.looseObject({
	CompanyName: z.string().nullish(),
	Industry: z
		.looseObject({
			IndustryId: reference.nullish(),
			IndustryName: z.string().nullish(),
		})
		.nullish(),
	Website: z.string().nullish(),
	PrimaryPhoneNumber: z.string().nullish(),
	PrimaryPhoneNumberCountry: z.string().nullish(),
	SecondaryPhoneNumber: z.string().nullish(),
	SecondaryPhoneNumberCountry: z.string().nullish(),
	MinimumContactRating: z.string().nullish(),
	Timezone: z.string().nullish(),
	Currency: z.string().nullish(),
	RegisteredForIndirectTax: z.string().nullish(),
	IndirectTaxNumber: z.string().nullish(),
	OrganizationType: z.string().nullish(),
	EinSsnForeignTaxId: reference.nullish(),
	CorporateAddress: z
		.looseObject({
			AddressLine1: z.string().nullish(),
			AddressLine2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			PostalCode: z.string().nullish(),
			Country: z.string().nullish(),
		})
		.nullish(),
	BillingAddress: z
		.looseObject({
			AddressLine1: z.string().nullish(),
			AddressLine2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			PostalCode: z.string().nullish(),
			Country: z.string().nullish(),
		})
		.nullish(),
	FinancialContact: z
		.looseObject({
			UserId: reference.nullish(),
			Name: z.string().nullish(),
			Email: z.string().nullish(),
			WorkPhoneNumber: z.string().nullish(),
			WorkPhoneNumberCountry: z.string().nullish(),
			CellPhoneNumber: z.string().nullish(),
			CellPhoneNumberCountry: z.string().nullish(),
		})
		.nullish(),
	TechnicalContact: z
		.looseObject({
			UserId: reference.nullish(),
			Name: z.string().nullish(),
			Email: z.string().nullish(),
			WorkPhoneNumber: z.string().nullish(),
			WorkPhoneNumberCountry: z.string().nullish(),
			CellPhoneNumber: z.string().nullish(),
			CellPhoneNumberCountry: z.string().nullish(),
		})
		.nullish(),
	CommercialContact: z
		.looseObject({
			UserId: reference.nullish(),
			Name: z.string().nullish(),
			Email: z.string().nullish(),
			WorkPhoneNumber: z.string().nullish(),
			WorkPhoneNumberCountry: z.string().nullish(),
			CellPhoneNumber: z.string().nullish(),
			CellPhoneNumberCountry: z.string().nullish(),
		})
		.nullish(),
	SecurityContact: z
		.looseObject({
			UserId: reference.nullish(),
			Name: z.string().nullish(),
			Email: z.string().nullish(),
			WorkPhoneNumber: z.string().nullish(),
			WorkPhoneNumberCountry: z.string().nullish(),
			CellPhoneNumber: z.string().nullish(),
			CellPhoneNumberCountry: z.string().nullish(),
		})
		.nullish(),
	Uri: z.string().nullish(),
});
const brandAccountUpdateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandAccountListLegalEntitiesOutput = z.looseObject({
	LegalEntities: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			RegisteredForIndirectTax: z.string().nullish(),
			IndirectTaxNumber: z.string().nullish(),
			OrganizationType: z.string().nullish(),
			BillingAddress: z
				.looseObject({
					AddressLine1: z.string().nullish(),
					AddressLine2: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string().nullish(),
					Country: z.string().nullish(),
				})
				.nullish(),
			Uri: z.string().nullish(),
			EinSsnForeignTaxId: reference.nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandAccountGetLegalEntityOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	RegisteredForIndirectTax: z.string().nullish(),
	IndirectTaxNumber: z.string().nullish(),
	OrganizationType: z.string().nullish(),
	BillingAddress: z
		.looseObject({
			AddressLine1: z.string().nullish(),
			AddressLine2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			PostalCode: z.string().nullish(),
			Country: z.string().nullish(),
		})
		.nullish(),
	Uri: z.string().nullish(),
	EinSsnForeignTaxId: reference.nullish(),
});
const brandProgramsListOutput = z.looseObject({
	Campaigns: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			State: z.string().nullish(),
			Type: z.string().nullish(),
			Categories: z
				.looseObject({
					PrimaryCategory: z.string().nullish(),
					PrimarySubCategories: z.array(z.string()).nullish(),
					AdditionalCategory: z.string().nullish(),
					AdditionalSubCategories: z.array(z.string()).nullish(),
				})
				.nullish(),
			ShortDescription: z.string().nullish(),
			LongDescription: z.string().nullish(),
			ListInMarketplace: z.boolean().nullish(),
			DisplayServicingAgency: z.boolean().nullish(),
			Rating: numeric.nullish(),
			SearchKeywords: z.string().nullish(),
			ShippingRegions: z.array(z.string()).nullish(),
			Resources: z
				.looseObject({
					CompanyHomepage: z.string().nullish(),
					ExampleLandingPage: z.string().nullish(),
					InformationPage: z.string().nullish(),
					AdditionalRelatedLinks: z
						.array(
							z.looseObject({
								LinkType: z.string().nullish(),
								LinkDisplayName: z.string().nullish(),
								LinkUrl: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			CompanyContacts: z
				.array(
					z.looseObject({
						FirstName: z.string().nullish(),
						LastName: z.string().nullish(),
						EmailAddress: z.string().nullish(),
						PhoneNumber: z.string().nullish(),
					}),
				)
				.nullish(),
			GiftCardPayouts: z.boolean().nullish(),
			TrademarkBidding: z.boolean().nullish(),
			ThirdPartyImpressionPixel: z.string().nullish(),
			MobileReadyAds: z.boolean().nullish(),
			DisplayFutureAds: z.boolean().nullish(),
			PromoCodeTracking: z.boolean().nullish(),
			TrackingDomain: z.string().nullish(),
			SiteDefinition: z.string().nullish(),
			ImpressionTracking: z.boolean().nullish(),
			ViewThroughCrediting: z.boolean().nullish(),
			IdentityMatching: z.string().nullish(),
			HasStandDownPolicy: z.boolean().nullish(),
			GatewayTrackingSettings: z
				.looseObject({
					DefaultLandingPage: z.string().nullish(),
					MediaPartnerTrackingTemplate: z.string().nullish(),
					CampaignTrackingTemplate: z.string().nullish(),
					SSLSupport: z.boolean().nullish(),
					DeepLinking: z.boolean().nullish(),
					DeepLinkDomains: z.string().nullish(),
					ThirdPartyGatewayUrl: z.string().nullish(),
					ThirdPartyGatewayQueryStringParameters: z.string().nullish(),
					UniqueClickWindowLength: z.string().nullish(),
					UniqueClickWindowType: z.string().nullish(),
				})
				.nullish(),
			DirectTrackingSettings: z
				.looseObject({
					UnidentifiedName: z.string().nullish(),
					SessionWindowLength: numeric.nullish(),
				})
				.nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandProgramsGetOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	State: z.string().nullish(),
	Type: z.string().nullish(),
	Categories: z
		.looseObject({
			PrimaryCategory: z.string().nullish(),
			PrimarySubCategories: z.array(z.string()).nullish(),
			AdditionalCategory: z.string().nullish(),
			AdditionalSubCategories: z.array(z.string()).nullish(),
		})
		.nullish(),
	ShortDescription: z.string().nullish(),
	LongDescription: z.string().nullish(),
	ListInMarketplace: z.boolean().nullish(),
	DisplayServicingAgency: z.boolean().nullish(),
	Rating: numeric.nullish(),
	SearchKeywords: z.string().nullish(),
	ShippingRegions: z.array(z.string()).nullish(),
	Resources: z
		.looseObject({
			CompanyHomepage: z.string().nullish(),
			ExampleLandingPage: z.string().nullish(),
			InformationPage: z.string().nullish(),
			AdditionalRelatedLinks: z
				.array(
					z.looseObject({
						LinkType: z.string().nullish(),
						LinkDisplayName: z.string().nullish(),
						LinkUrl: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	CompanyContacts: z
		.array(
			z.looseObject({
				FirstName: z.string().nullish(),
				LastName: z.string().nullish(),
				EmailAddress: z.string().nullish(),
				PhoneNumber: z.string().nullish(),
			}),
		)
		.nullish(),
	GiftCardPayouts: z.boolean().nullish(),
	TrademarkBidding: z.boolean().nullish(),
	ThirdPartyImpressionPixel: z.string().nullish(),
	MobileReadyAds: z.boolean().nullish(),
	DisplayFutureAds: z.boolean().nullish(),
	PromoCodeTracking: z.boolean().nullish(),
	TrackingDomain: z.string().nullish(),
	SiteDefinition: z.string().nullish(),
	ImpressionTracking: z.boolean().nullish(),
	ViewThroughCrediting: z.boolean().nullish(),
	IdentityMatching: z.string().nullish(),
	HasStandDownPolicy: z.boolean().nullish(),
	GatewayTrackingSettings: z
		.looseObject({
			DefaultLandingPage: z.string().nullish(),
			MediaPartnerTrackingTemplate: z.string().nullish(),
			CampaignTrackingTemplate: z.string().nullish(),
			SSLSupport: z.boolean().nullish(),
			DeepLinking: z.boolean().nullish(),
			DeepLinkDomains: z.string().nullish(),
			ThirdPartyGatewayUrl: z.string().nullish(),
			ThirdPartyGatewayQueryStringParameters: z.string().nullish(),
			UniqueClickWindowLength: z.string().nullish(),
			UniqueClickWindowType: z.string().nullish(),
		})
		.nullish(),
	DirectTrackingSettings: z
		.looseObject({
			UnidentifiedName: z.string().nullish(),
			SessionWindowLength: numeric.nullish(),
		})
		.nullish(),
	Uri: z.string().nullish(),
});
const brandProgramsListUnsubscribedOutput = z.looseObject({
	Page: numeric.nullish(),
	NumPages: numeric.nullish(),
	PageSize: numeric.nullish(),
	Total: numeric.nullish(),
	Start: numeric.nullish(),
	End: numeric.nullish(),
	Uri: z.string().nullish(),
	FirstPageUri: z.string().nullish(),
	PreviousPageUri: z.string().nullish(),
	NextPageUri: z.string().nullish(),
	LastPageUri: z.string().nullish(),
	Results: z.array(
		z.looseObject({
			UserEmail: z.string().nullish(),
			PartnerId: reference.nullish(),
			CreatedAt: z.string().nullish(),
			UpdatedAt: z.string().nullish(),
		}),
	),
});
const brandProgramsUnsubscribeContactOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandProgramsListRoutingRulesOutput = z.looseObject({
	BlockRedirectRules: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			Condition: z
				.array(
					z.looseObject({
						SubConditions: z
							.array(
								z.looseObject({
									Variable: z.string().nullish(),
									Operator: z.string().nullish(),
									Values: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			Action: z.string().nullish(),
			RedirectUrl: z.string().nullish(),
			Interstitial: z
				.looseObject({
					HeaderText: z.string().nullish(),
					BodyText: z.string().nullish(),
					RequireUserAcknowledgement: z.boolean().nullish(),
					ButtonText: z.string().nullish(),
					ButtonColor: z.string().nullish(),
					RequireUserInput: z.boolean().nullish(),
					UserInputs: z
						.array(
							z.looseObject({
								Variable: z.string().nullish(),
								DisplayValue: z.string().nullish(),
								RegularExpression: z.string().nullish(),
								ErrorMessage: z.string().nullish(),
							}),
						)
						.nullish(),
					IncludeSkipOption: z.boolean().nullish(),
					ShowPageAtLeastOnce: z.boolean().nullish(),
					CoBranded: z.boolean().nullish(),
					CustomizeCss: z.boolean().nullish(),
					CustomCss: z.string().nullish(),
				})
				.nullish(),
			Rank: z.string().nullish(),
			State: z.string().nullish(),
			StartDate: z.string().nullish(),
			EndDate: z.string().nullish(),
			Source: z.string().nullish(),
			DateCreated: z.string().nullish(),
			DateLastUpdated: z.string().nullish(),
			CreatedBy: z.string().nullish(),
			LastUpdatedBy: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandProgramsGetRoutingRuleOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	Condition: z
		.array(
			z.looseObject({
				SubConditions: z
					.array(
						z.looseObject({
							Variable: z.string().nullish(),
							Operator: z.string().nullish(),
							Values: z.array(z.string()).nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	Action: z.string().nullish(),
	RedirectUrl: z.string().nullish(),
	Interstitial: z
		.looseObject({
			HeaderText: z.string().nullish(),
			BodyText: z.string().nullish(),
			RequireUserAcknowledgement: z.boolean().nullish(),
			ButtonText: z.string().nullish(),
			ButtonColor: z.string().nullish(),
			RequireUserInput: z.boolean().nullish(),
			UserInputs: z
				.array(
					z.looseObject({
						Variable: z.string().nullish(),
						DisplayValue: z.string().nullish(),
						RegularExpression: z.string().nullish(),
						ErrorMessage: z.string().nullish(),
					}),
				)
				.nullish(),
			IncludeSkipOption: z.boolean().nullish(),
			ShowPageAtLeastOnce: z.boolean().nullish(),
			CoBranded: z.boolean().nullish(),
			CustomizeCss: z.boolean().nullish(),
			CustomCss: z.string().nullish(),
		})
		.nullish(),
	Rank: z.string().nullish(),
	State: z.string().nullish(),
	StartDate: z.string().nullish(),
	EndDate: z.string().nullish(),
	Source: z.string().nullish(),
	DateCreated: z.string().nullish(),
	DateLastUpdated: z.string().nullish(),
	CreatedBy: z.string().nullish(),
	LastUpdatedBy: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandPartnersListOutput = z.looseObject({
	Partners: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			Website: z.string().nullish(),
			State: z.string().nullish(),
			Address: z
				.looseObject({
					Country: z.string().nullish(),
					Address1: z.string().nullish(),
					Address2: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					PostalCode: z.string().nullish(),
				})
				.nullish(),
			Phone: z
				.looseObject({
					Country: z.string().nullish(),
					Number: z.string().nullish(),
				})
				.nullish(),
			Currency: z.string().nullish(),
			Timezone: z.string().nullish(),
			IndirectTax: z
				.looseObject({
					Country: z.string().nullish(),
					Number: z.string().nullish(),
				})
				.nullish(),
			PartnerType: z.string().nullish(),
			PromotionalMethods: z
				.array(
					z.looseObject({
						Type: z.string().nullish(),
						IsPrimary: z.boolean().nullish(),
					}),
				)
				.nullish(),
			PromotionalCountries: z.array(z.string()).nullish(),
			Properties: z
				.array(
					z.looseObject({
						Id: reference.nullish(),
						Name: z.string().nullish(),
						Type: z.string().nullish(),
						Platform: z.string().nullish(),
						Url: z.string().nullish(),
					}),
				)
				.nullish(),
			PromotionalCategories: z.array(z.string()).nullish(),
			Programs: z
				.array(
					z.looseObject({
						Id: reference.nullish(),
						Name: z.string().nullish(),
						ContractId: reference.nullish(),
						ContractName: z.string().nullish(),
						JoinDate: z.string().nullish(),
						ExpirationDate: z.string().nullish(),
					}),
				)
				.nullish(),
			Contacts: z
				.array(
					z.looseObject({
						FirstName: z.string().nullish(),
						LastName: z.string().nullish(),
						Email: z.string().nullish(),
						IsPrimary: z.boolean().nullish(),
					}),
				)
				.nullish(),
			LinkedAccounts: z
				.array(
					z.looseObject({
						Id: reference.nullish(),
						Reason: z.string().nullish(),
						Date: z.string().nullish(),
					}),
				)
				.nullish(),
			PartnerValues: z
				.looseObject({
					Value1: z.string().nullish(),
					Value2: z.string().nullish(),
					Value3: z.string().nullish(),
				})
				.nullish(),
			AccountManager: z.string().nullish(),
			DateCreated: z.string().nullish(),
			DateLastUpdated: z.string().nullish(),
			CreatedBy: z.string().nullish(),
			LastUpdatedBy: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandPartnersGetOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
	Website: z.string().nullish(),
	State: z.string().nullish(),
	Address: z
		.looseObject({
			Country: z.string().nullish(),
			Address1: z.string().nullish(),
			Address2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			PostalCode: z.string().nullish(),
		})
		.nullish(),
	Phone: z
		.looseObject({
			Country: z.string().nullish(),
			Number: z.string().nullish(),
		})
		.nullish(),
	Currency: z.string().nullish(),
	Timezone: z.string().nullish(),
	IndirectTax: z
		.looseObject({
			Country: z.string().nullish(),
			Number: z.string().nullish(),
		})
		.nullish(),
	PartnerType: z.string().nullish(),
	PromotionalMethods: z
		.array(
			z.looseObject({
				Type: z.string().nullish(),
				IsPrimary: z.boolean().nullish(),
			}),
		)
		.nullish(),
	PromotionalCountries: z.array(z.string()).nullish(),
	Properties: z
		.array(
			z.looseObject({
				Id: reference.nullish(),
				Name: z.string().nullish(),
				Type: z.string().nullish(),
				Platform: z.string().nullish(),
				Url: z.string().nullish(),
			}),
		)
		.nullish(),
	PromotionalCategories: z.array(z.string()).nullish(),
	Programs: z
		.array(
			z.looseObject({
				Id: reference.nullish(),
				Name: z.string().nullish(),
				ContractId: reference.nullish(),
				ContractName: z.string().nullish(),
				JoinDate: z.string().nullish(),
				ExpirationDate: z.string().nullish(),
			}),
		)
		.nullish(),
	Contacts: z
		.array(
			z.looseObject({
				FirstName: z.string().nullish(),
				LastName: z.string().nullish(),
				Email: z.string().nullish(),
				IsPrimary: z.boolean().nullish(),
			}),
		)
		.nullish(),
	LinkedAccounts: z
		.array(
			z.looseObject({
				Id: reference.nullish(),
				Reason: z.string().nullish(),
				Date: z.string().nullish(),
			}),
		)
		.nullish(),
	PartnerValues: z
		.looseObject({
			Value1: z.string().nullish(),
			Value2: z.string().nullish(),
			Value3: z.string().nullish(),
		})
		.nullish(),
	AccountManager: z.string().nullish(),
	DateCreated: z.string().nullish(),
	DateLastUpdated: z.string().nullish(),
	CreatedBy: z.string().nullish(),
	LastUpdatedBy: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandPartnersCreateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandPartnersUpdateValuesOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandGroupsListOutput = z.looseObject({
	Groups: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			MediaPartners: z
				.array(
					z.looseObject({
						PartnerId: reference.nullish(),
						PartnerName: z.string().nullish(),
						PartnerUri: z.string().nullish(),
					}),
				)
				.nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandGroupsGetOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	MediaPartners: z
		.array(
			z.looseObject({
				PartnerId: reference.nullish(),
				PartnerName: z.string().nullish(),
				PartnerUri: z.string().nullish(),
			}),
		)
		.nullish(),
	Uri: z.string().nullish(),
});
const brandGroupsCreateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandGroupsUpdateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandGroupsDeleteOutput = z.looseObject({ Status: z.string().nullish() });
const brandContractsListOutput = z.looseObject({
	Contracts: z.array(
		z.looseObject({
			Id: reference.nullish(),
			PartnerId: reference.nullish(),
			PartnerValue1: z.string().nullish(),
			Status: z.string().nullish(),
			StartDate: z.string().nullish(),
			EndDate: z.string().nullish(),
			BrandSignatory: z.string().nullish(),
			BrandSignatoryDate: z.string().nullish(),
			PartnerSignatory: z.string().nullish(),
			PartnerSignatoryDate: z.string().nullish(),
			DateCreated: z.string().nullish(),
			DateLastUpdated: z.string().nullish(),
			TemplateTerms: z
				.looseObject({
					TemplateId: reference.nullish(),
					VersionId: reference.nullish(),
					Name: z.string().nullish(),
					Labels: z.array(z.string()).nullish(),
					Currency: z.string().nullish(),
					EventPayouts: z
						.array(
							z.looseObject({
								EventTypeId: reference.nullish(),
								EventTypeName: z.string().nullish(),
								EventCategory: z.string().nullish(),
								DefaultPayout: numeric.nullish(),
								DefaultPayoutRate: numeric.nullish(),
								PayoutLevel: z.string().nullish(),
								PayoutGroups: z
									.array(
										z.looseObject({
											Id: z.json().nullish(),
											Rank: z.json().nullish(),
											Rules: z.json().nullish(),
											Payout: z.json().nullish(),
											PayoutRate: z.json().nullish(),
											Limits: z.json().nullish(),
											Tiers: z.json().nullish(),
										}),
									)
									.nullish(),
								ActionCap: numeric.nullish(),
								ActionCapPeriod: z.string().nullish(),
								WeekendDayActionCap: numeric.nullish(),
								PublisherBudget: numeric.nullish(),
								PublisherBudgetPeriod: z.string().nullish(),
								PayoutAdjustments: z
									.array(
										z.looseObject({
											Id: z.json().nullish(),
											Rules: z.json().nullish(),
											Tiers: z.json().nullish(),
											Direction: z.json().nullish(),
											Amount: z.json().nullish(),
											Rate: z.json().nullish(),
										}),
									)
									.nullish(),
								PerformanceBonus: z
									.looseObject({
										Type: z.string().nullish(),
										Basis: z.string().nullish(),
										Period: z.string().nullish(),
										Tiers: z.array(z.json()).nullish(),
									})
									.nullish(),
								PayoutRestrictions: z
									.array(
										z.looseObject({
											Id: z.json().nullish(),
											Rules: z.json().nullish(),
										}),
									)
									.nullish(),
								Limits: z
									.array(
										z.looseObject({
											Type: z.json().nullish(),
											SubType: z.json().nullish(),
											SubTypeValue: z.json().nullish(),
											Value: z.json().nullish(),
											LimitBy: z.json().nullish(),
											Period: z.json().nullish(),
											WeekendOverrideValue: z.json().nullish(),
										}),
									)
									.nullish(),
								ZeroPayoutHideReport: z.boolean().nullish(),
								HideOverLimit: z.boolean().nullish(),
								Locking: z
									.looseObject({
										Basis: z.string().nullish(),
										Period: z.string().nullish(),
										MonthOffset: numeric.nullish(),
										DayOffset: numeric.nullish(),
										OpenEndedAutoLockingMode: z.string().nullish(),
										MaxMonthsOpenEndedPeriod: numeric.nullish(),
									})
									.nullish(),
								PayoutScheduling: z
									.looseObject({
										Basis: z.string().nullish(),
										Period: z.string().nullish(),
										MonthOffset: numeric.nullish(),
										DayOffset: numeric.nullish(),
										DayOfMonth: numeric.nullish(),
									})
									.nullish(),
								LocationRequirementType: z.string().nullish(),
								LocationRequirementCountries: z.string().nullish(),
								CreditPolicy: z.string().nullish(),
								ValidReferrals: z
									.array(
										z.looseObject({
											Type: z.json().nullish(),
											Window: z.json().nullish(),
											WindowUnit: z.json().nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
					PromotionalTerms: z
						.array(
							z.looseObject({
								TermsName: z.string().nullish(),
								TermsType: z.string().nullish(),
								TermsContent: z.string().nullish(),
								TermsPdfUri: z.string().nullish(),
							}),
						)
						.nullish(),
					NotificationPeriodDays: numeric.nullish(),
					ReturnPolicy: z.string().nullish(),
					MaxReturnPercentage: numeric.nullish(),
					ActionLimit: numeric.nullish(),
					ActionLimitPeriod: z.string().nullish(),
					ResetActionLimit: z.boolean().nullish(),
					WeekendDayActionCap: numeric.nullish(),
					SpendLimit: numeric.nullish(),
					SpendLimitPeriod: z.string().nullish(),
					ResetSpendLimit: z.boolean().nullish(),
					PayoutDataCenterClicks: z.boolean().nullish(),
					MinEarningPerClick: numeric.nullish(),
					ContractStartSlottingFee: numeric.nullish(),
					FirstActionSlottingFee: numeric.nullish(),
					MonthlySlottingFee: numeric.nullish(),
					LaunchSlottingFee: numeric.nullish(),
					CustomCreativePayer: z.string().nullish(),
					CreditGroup: z.string().nullish(),
					PartnerPixelTracking: z.boolean().nullish(),
					DateCreated: z.string().nullish(),
					DateLastUpdated: z.string().nullish(),
					Uri: z.string().nullish(),
					PdfUri: z.string().nullish(),
				})
				.nullish(),
			ScheduledTerms: z
				.array(
					z.looseObject({
						Status: z.string().nullish(),
						Name: z.string().nullish(),
						StartDate: z.string().nullish(),
						EndDate: z.string().nullish(),
						Repeat: z
							.looseObject({
								Days: z.array(z.string()).nullish(),
								StartTime: z.string().nullish(),
								EndTime: z.string().nullish(),
							})
							.nullish(),
						EventPayouts: z
							.array(
								z.looseObject({
									EventTypeId: reference.nullish(),
									EventTypeName: z.string().nullish(),
									EventCategory: z.string().nullish(),
									DefaultPayout: numeric.nullish(),
									DefaultPayoutRate: numeric.nullish(),
									PayoutLevel: z.string().nullish(),
									PayoutGroups: z.array(z.json()).nullish(),
									ActionCap: numeric.nullish(),
									ActionCapPeriod: z.string().nullish(),
									WeekendDayActionCap: numeric.nullish(),
									PublisherBudget: numeric.nullish(),
									PublisherBudgetPeriod: z.string().nullish(),
									PayoutAdjustments: z.array(z.json()).nullish(),
									PerformanceBonus: z
										.looseObject({
											Type: z.json().nullish(),
											Basis: z.json().nullish(),
											Period: z.json().nullish(),
											Tiers: z.json().nullish(),
										})
										.nullish(),
									PayoutRestrictions: z.array(z.json()).nullish(),
									Limits: z.array(z.json()).nullish(),
									ZeroPayoutHideReport: z.boolean().nullish(),
									HideOverLimit: z.boolean().nullish(),
									Locking: z
										.looseObject({
											Basis: z.json().nullish(),
											Period: z.json().nullish(),
											MonthOffset: z.json().nullish(),
											DayOffset: z.json().nullish(),
											OpenEndedAutoLockingMode: z.json().nullish(),
											MaxMonthsOpenEndedPeriod: z.json().nullish(),
										})
										.nullish(),
									PayoutScheduling: z
										.looseObject({
											Basis: z.json().nullish(),
											Period: z.json().nullish(),
											MonthOffset: z.json().nullish(),
											DayOffset: z.json().nullish(),
											DayOfMonth: z.json().nullish(),
										})
										.nullish(),
									LocationRequirementType: z.string().nullish(),
									LocationRequirementCountries: z.string().nullish(),
									CreditPolicy: z.string().nullish(),
									ValidReferrals: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			CampaignTerms: z
				.array(
					z.looseObject({
						Name: z.string().nullish(),
						Id: reference.nullish(),
						StartDate: z.string().nullish(),
						EndDate: z.string().nullish(),
						EventPayouts: z
							.array(
								z.looseObject({
									EventTypeId: reference.nullish(),
									EventTypeName: z.string().nullish(),
									EventCategory: z.string().nullish(),
									DefaultPayout: numeric.nullish(),
									DefaultPayoutRate: numeric.nullish(),
									PayoutLevel: z.string().nullish(),
									PayoutGroups: z.array(z.json()).nullish(),
									ActionCap: numeric.nullish(),
									ActionCapPeriod: z.string().nullish(),
									WeekendDayActionCap: numeric.nullish(),
									PublisherBudget: numeric.nullish(),
									PublisherBudgetPeriod: z.string().nullish(),
									PayoutAdjustments: z.array(z.json()).nullish(),
									PerformanceBonus: z
										.looseObject({
											Type: z.json().nullish(),
											Basis: z.json().nullish(),
											Period: z.json().nullish(),
											Tiers: z.json().nullish(),
										})
										.nullish(),
									PayoutRestrictions: z.array(z.json()).nullish(),
									Limits: z.array(z.json()).nullish(),
									ZeroPayoutHideReport: z.boolean().nullish(),
									HideOverLimit: z.boolean().nullish(),
									Locking: z
										.looseObject({
											Basis: z.json().nullish(),
											Period: z.json().nullish(),
											MonthOffset: z.json().nullish(),
											DayOffset: z.json().nullish(),
											OpenEndedAutoLockingMode: z.json().nullish(),
											MaxMonthsOpenEndedPeriod: z.json().nullish(),
										})
										.nullish(),
									PayoutScheduling: z
										.looseObject({
											Basis: z.json().nullish(),
											Period: z.json().nullish(),
											MonthOffset: z.json().nullish(),
											DayOffset: z.json().nullish(),
											DayOfMonth: z.json().nullish(),
										})
										.nullish(),
									LocationRequirementType: z.string().nullish(),
									LocationRequirementCountries: z.string().nullish(),
									CreditPolicy: z.string().nullish(),
									ValidReferrals: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			HasCampaignTerms: z.boolean().nullish(),
			PdfUri: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandContractsGetOutput = z.looseObject({
	Id: reference.nullish(),
	PartnerId: reference.nullish(),
	PartnerValue1: z.string().nullish(),
	Status: z.string().nullish(),
	StartDate: z.string().nullish(),
	EndDate: z.string().nullish(),
	BrandSignatory: z.string().nullish(),
	BrandSignatoryDate: z.string().nullish(),
	PartnerSignatory: z.string().nullish(),
	PartnerSignatoryDate: z.string().nullish(),
	DateCreated: z.string().nullish(),
	DateLastUpdated: z.string().nullish(),
	TemplateTerms: z
		.looseObject({
			TemplateId: reference.nullish(),
			VersionId: reference.nullish(),
			Name: z.string().nullish(),
			Labels: z.array(z.string()).nullish(),
			Currency: z.string().nullish(),
			EventPayouts: z
				.array(
					z.looseObject({
						EventTypeId: reference.nullish(),
						EventTypeName: z.string().nullish(),
						EventCategory: z.string().nullish(),
						DefaultPayout: numeric.nullish(),
						DefaultPayoutRate: numeric.nullish(),
						PayoutLevel: z.string().nullish(),
						PayoutGroups: z
							.array(
								z.looseObject({
									Id: reference.nullish(),
									Rank: numeric.nullish(),
									Rules: z
										.array(
											z.looseObject({
												Variable: z.json().nullish(),
												Operator: z.json().nullish(),
												Values: z.json().nullish(),
											}),
										)
										.nullish(),
									Payout: numeric.nullish(),
									PayoutRate: numeric.nullish(),
									Limits: z
										.array(
											z.looseObject({
												Type: z.json().nullish(),
												SubType: z.json().nullish(),
												SubTypeValue: z.json().nullish(),
												Value: z.json().nullish(),
												LimitBy: z.json().nullish(),
												Period: z.json().nullish(),
												WeekendOverrideValue: z.json().nullish(),
											}),
										)
										.nullish(),
									Tiers: z
										.array(
											z.looseObject({
												RevenueThreshold: z.json().nullish(),
												ActionThreshold: z.json().nullish(),
												ParentTier: z.json().nullish(),
												Payout: z.json().nullish(),
												PayoutRate: z.json().nullish(),
												Amount: z.json().nullish(),
												Rate: z.json().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
						ActionCap: numeric.nullish(),
						ActionCapPeriod: z.string().nullish(),
						WeekendDayActionCap: numeric.nullish(),
						PublisherBudget: numeric.nullish(),
						PublisherBudgetPeriod: z.string().nullish(),
						PayoutAdjustments: z
							.array(
								z.looseObject({
									Id: reference.nullish(),
									Rules: z
										.array(
											z.looseObject({
												Variable: z.json().nullish(),
												Operator: z.json().nullish(),
												Values: z.json().nullish(),
											}),
										)
										.nullish(),
									Tiers: z
										.array(
											z.looseObject({
												RevenueThreshold: z.json().nullish(),
												ActionThreshold: z.json().nullish(),
												ParentTier: z.json().nullish(),
												Payout: z.json().nullish(),
												PayoutRate: z.json().nullish(),
												Amount: z.json().nullish(),
												Rate: z.json().nullish(),
											}),
										)
										.nullish(),
									Direction: z.string().nullish(),
									Amount: numeric.nullish(),
									Rate: numeric.nullish(),
								}),
							)
							.nullish(),
						PerformanceBonus: z
							.looseObject({
								Type: z.string().nullish(),
								Basis: z.string().nullish(),
								Period: z.string().nullish(),
								Tiers: z
									.array(
										z.looseObject({
											RevenueThreshold: numeric.nullish(),
											ActionThreshold: numeric.nullish(),
											ParentTier: numeric.nullish(),
											Payout: numeric.nullish(),
											PayoutRate: numeric.nullish(),
											Amount: numeric.nullish(),
											Rate: numeric.nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						PayoutRestrictions: z
							.array(
								z.looseObject({
									Id: reference.nullish(),
									Rules: z
										.array(
											z.looseObject({
												Variable: z.json().nullish(),
												Operator: z.json().nullish(),
												Values: z.json().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
						Limits: z
							.array(
								z.looseObject({
									Type: z.string().nullish(),
									SubType: z.string().nullish(),
									SubTypeValue: z.string().nullish(),
									Value: numeric.nullish(),
									LimitBy: z.string().nullish(),
									Period: z.string().nullish(),
									WeekendOverrideValue: numeric.nullish(),
								}),
							)
							.nullish(),
						ZeroPayoutHideReport: z.boolean().nullish(),
						HideOverLimit: z.boolean().nullish(),
						Locking: z
							.looseObject({
								Basis: z.string().nullish(),
								Period: z.string().nullish(),
								MonthOffset: numeric.nullish(),
								DayOffset: numeric.nullish(),
								OpenEndedAutoLockingMode: z.string().nullish(),
								MaxMonthsOpenEndedPeriod: numeric.nullish(),
							})
							.nullish(),
						PayoutScheduling: z
							.looseObject({
								Basis: z.string().nullish(),
								Period: z.string().nullish(),
								MonthOffset: numeric.nullish(),
								DayOffset: numeric.nullish(),
								DayOfMonth: numeric.nullish(),
							})
							.nullish(),
						LocationRequirementType: z.string().nullish(),
						LocationRequirementCountries: z.string().nullish(),
						CreditPolicy: z.string().nullish(),
						ValidReferrals: z
							.array(
								z.looseObject({
									Type: z.string().nullish(),
									Window: numeric.nullish(),
									WindowUnit: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			PromotionalTerms: z
				.array(
					z.looseObject({
						TermsName: z.string().nullish(),
						TermsType: z.string().nullish(),
						TermsContent: z.string().nullish(),
						TermsPdfUri: z.string().nullish(),
					}),
				)
				.nullish(),
			NotificationPeriodDays: numeric.nullish(),
			ReturnPolicy: z.string().nullish(),
			MaxReturnPercentage: numeric.nullish(),
			ActionLimit: numeric.nullish(),
			ActionLimitPeriod: z.string().nullish(),
			ResetActionLimit: z.boolean().nullish(),
			WeekendDayActionCap: numeric.nullish(),
			SpendLimit: numeric.nullish(),
			SpendLimitPeriod: z.string().nullish(),
			ResetSpendLimit: z.boolean().nullish(),
			PayoutDataCenterClicks: z.boolean().nullish(),
			MinEarningPerClick: numeric.nullish(),
			ContractStartSlottingFee: numeric.nullish(),
			FirstActionSlottingFee: numeric.nullish(),
			MonthlySlottingFee: numeric.nullish(),
			LaunchSlottingFee: numeric.nullish(),
			CustomCreativePayer: z.string().nullish(),
			CreditGroup: z.string().nullish(),
			PartnerPixelTracking: z.boolean().nullish(),
			DateCreated: z.string().nullish(),
			DateLastUpdated: z.string().nullish(),
			Uri: z.string().nullish(),
			PdfUri: z.string().nullish(),
		})
		.nullish(),
	ScheduledTerms: z
		.array(
			z.looseObject({
				Status: z.string().nullish(),
				Name: z.string().nullish(),
				StartDate: z.string().nullish(),
				EndDate: z.string().nullish(),
				Repeat: z
					.looseObject({
						Days: z.array(z.string()).nullish(),
						StartTime: z.string().nullish(),
						EndTime: z.string().nullish(),
					})
					.nullish(),
				EventPayouts: z
					.array(
						z.looseObject({
							EventTypeId: reference.nullish(),
							EventTypeName: z.string().nullish(),
							EventCategory: z.string().nullish(),
							DefaultPayout: numeric.nullish(),
							DefaultPayoutRate: numeric.nullish(),
							PayoutLevel: z.string().nullish(),
							PayoutGroups: z
								.array(
									z.looseObject({
										Id: reference.nullish(),
										Rank: numeric.nullish(),
										Rules: z.array(z.json()).nullish(),
										Payout: numeric.nullish(),
										PayoutRate: numeric.nullish(),
										Limits: z.array(z.json()).nullish(),
										Tiers: z.array(z.json()).nullish(),
									}),
								)
								.nullish(),
							ActionCap: numeric.nullish(),
							ActionCapPeriod: z.string().nullish(),
							WeekendDayActionCap: numeric.nullish(),
							PublisherBudget: numeric.nullish(),
							PublisherBudgetPeriod: z.string().nullish(),
							PayoutAdjustments: z
								.array(
									z.looseObject({
										Id: reference.nullish(),
										Rules: z.array(z.json()).nullish(),
										Tiers: z.array(z.json()).nullish(),
										Direction: z.string().nullish(),
										Amount: numeric.nullish(),
										Rate: numeric.nullish(),
									}),
								)
								.nullish(),
							PerformanceBonus: z
								.looseObject({
									Type: z.string().nullish(),
									Basis: z.string().nullish(),
									Period: z.string().nullish(),
									Tiers: z
										.array(
											z.looseObject({
												RevenueThreshold: z.json().nullish(),
												ActionThreshold: z.json().nullish(),
												ParentTier: z.json().nullish(),
												Payout: z.json().nullish(),
												PayoutRate: z.json().nullish(),
												Amount: z.json().nullish(),
												Rate: z.json().nullish(),
											}),
										)
										.nullish(),
								})
								.nullish(),
							PayoutRestrictions: z
								.array(
									z.looseObject({
										Id: reference.nullish(),
										Rules: z.array(z.json()).nullish(),
									}),
								)
								.nullish(),
							Limits: z
								.array(
									z.looseObject({
										Type: z.string().nullish(),
										SubType: z.string().nullish(),
										SubTypeValue: z.string().nullish(),
										Value: numeric.nullish(),
										LimitBy: z.string().nullish(),
										Period: z.string().nullish(),
										WeekendOverrideValue: numeric.nullish(),
									}),
								)
								.nullish(),
							ZeroPayoutHideReport: z.boolean().nullish(),
							HideOverLimit: z.boolean().nullish(),
							Locking: z
								.looseObject({
									Basis: z.string().nullish(),
									Period: z.string().nullish(),
									MonthOffset: numeric.nullish(),
									DayOffset: numeric.nullish(),
									OpenEndedAutoLockingMode: z.string().nullish(),
									MaxMonthsOpenEndedPeriod: numeric.nullish(),
								})
								.nullish(),
							PayoutScheduling: z
								.looseObject({
									Basis: z.string().nullish(),
									Period: z.string().nullish(),
									MonthOffset: numeric.nullish(),
									DayOffset: numeric.nullish(),
									DayOfMonth: numeric.nullish(),
								})
								.nullish(),
							LocationRequirementType: z.string().nullish(),
							LocationRequirementCountries: z.string().nullish(),
							CreditPolicy: z.string().nullish(),
							ValidReferrals: z
								.array(
									z.looseObject({
										Type: z.string().nullish(),
										Window: numeric.nullish(),
										WindowUnit: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	CampaignTerms: z
		.array(
			z.looseObject({
				Name: z.string().nullish(),
				Id: reference.nullish(),
				StartDate: z.string().nullish(),
				EndDate: z.string().nullish(),
				EventPayouts: z
					.array(
						z.looseObject({
							EventTypeId: reference.nullish(),
							EventTypeName: z.string().nullish(),
							EventCategory: z.string().nullish(),
							DefaultPayout: numeric.nullish(),
							DefaultPayoutRate: numeric.nullish(),
							PayoutLevel: z.string().nullish(),
							PayoutGroups: z
								.array(
									z.looseObject({
										Id: reference.nullish(),
										Rank: numeric.nullish(),
										Rules: z.array(z.json()).nullish(),
										Payout: numeric.nullish(),
										PayoutRate: numeric.nullish(),
										Limits: z.array(z.json()).nullish(),
										Tiers: z.array(z.json()).nullish(),
									}),
								)
								.nullish(),
							ActionCap: numeric.nullish(),
							ActionCapPeriod: z.string().nullish(),
							WeekendDayActionCap: numeric.nullish(),
							PublisherBudget: numeric.nullish(),
							PublisherBudgetPeriod: z.string().nullish(),
							PayoutAdjustments: z
								.array(
									z.looseObject({
										Id: reference.nullish(),
										Rules: z.array(z.json()).nullish(),
										Tiers: z.array(z.json()).nullish(),
										Direction: z.string().nullish(),
										Amount: numeric.nullish(),
										Rate: numeric.nullish(),
									}),
								)
								.nullish(),
							PerformanceBonus: z
								.looseObject({
									Type: z.string().nullish(),
									Basis: z.string().nullish(),
									Period: z.string().nullish(),
									Tiers: z
										.array(
											z.looseObject({
												RevenueThreshold: z.json().nullish(),
												ActionThreshold: z.json().nullish(),
												ParentTier: z.json().nullish(),
												Payout: z.json().nullish(),
												PayoutRate: z.json().nullish(),
												Amount: z.json().nullish(),
												Rate: z.json().nullish(),
											}),
										)
										.nullish(),
								})
								.nullish(),
							PayoutRestrictions: z
								.array(
									z.looseObject({
										Id: reference.nullish(),
										Rules: z.array(z.json()).nullish(),
									}),
								)
								.nullish(),
							Limits: z
								.array(
									z.looseObject({
										Type: z.string().nullish(),
										SubType: z.string().nullish(),
										SubTypeValue: z.string().nullish(),
										Value: numeric.nullish(),
										LimitBy: z.string().nullish(),
										Period: z.string().nullish(),
										WeekendOverrideValue: numeric.nullish(),
									}),
								)
								.nullish(),
							ZeroPayoutHideReport: z.boolean().nullish(),
							HideOverLimit: z.boolean().nullish(),
							Locking: z
								.looseObject({
									Basis: z.string().nullish(),
									Period: z.string().nullish(),
									MonthOffset: numeric.nullish(),
									DayOffset: numeric.nullish(),
									OpenEndedAutoLockingMode: z.string().nullish(),
									MaxMonthsOpenEndedPeriod: numeric.nullish(),
								})
								.nullish(),
							PayoutScheduling: z
								.looseObject({
									Basis: z.string().nullish(),
									Period: z.string().nullish(),
									MonthOffset: numeric.nullish(),
									DayOffset: numeric.nullish(),
									DayOfMonth: numeric.nullish(),
								})
								.nullish(),
							LocationRequirementType: z.string().nullish(),
							LocationRequirementCountries: z.string().nullish(),
							CreditPolicy: z.string().nullish(),
							ValidReferrals: z
								.array(
									z.looseObject({
										Type: z.string().nullish(),
										Window: numeric.nullish(),
										WindowUnit: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	HasCampaignTerms: z.boolean().nullish(),
	PdfUri: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandContractsAcceptOutput = z.looseObject({
	Status: z.string().nullish(),
});
const brandContractsDeclineOutput = z.looseObject({
	Status: z.string().nullish(),
});
const brandContactsListOutput = z.looseObject({
	Contacts: z.array(
		z.looseObject({
			Id: reference.nullish(),
			FirstName: z.string().nullish(),
			LastName: z.string().nullish(),
			EmailAddress: z.string().nullish(),
			Title: z.string().nullish(),
			ProfileImage: z.string().nullish(),
			WorkPhoneNumberCountry: z.string().nullish(),
			WorkPhoneNumber: z.string().nullish(),
			CellphoneNumberCountry: z.string().nullish(),
			CellphoneNumber: z.string().nullish(),
			Editable: z.boolean().nullish(),
			Labels: z.array(z.string()).nullish(),
			Accounts: z
				.array(
					z.looseObject({
						Id: reference.nullish(),
						Name: z.string().nullish(),
					}),
				)
				.nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandContactsGetOutput = z.looseObject({
	Id: reference.nullish(),
	FirstName: z.string().nullish(),
	LastName: z.string().nullish(),
	EmailAddress: z.string().nullish(),
	Title: z.string().nullish(),
	ProfileImage: z.string().nullish(),
	WorkPhoneNumberCountry: z.string().nullish(),
	WorkPhoneNumber: z.string().nullish(),
	CellphoneNumberCountry: z.string().nullish(),
	CellphoneNumber: z.string().nullish(),
	Editable: z.boolean().nullish(),
	Labels: z.array(z.string()).nullish(),
	Accounts: z
		.array(
			z.looseObject({ Id: reference.nullish(), Name: z.string().nullish() }),
		)
		.nullish(),
	Uri: z.string().nullish(),
});
const brandContactsCreateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandContactsUpdateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandContactsDeleteOutput = z.looseObject({
	Status: z.string().nullish(),
});
const brandNotesListOutput = z.looseObject({
	Notes: z.array(
		z.looseObject({
			Id: reference.nullish(),
			MediaId: reference.nullish(),
			MediaName: z.string().nullish(),
			Creator: z.string().nullish(),
			CreationDate: z.string().nullish(),
			ModificationDate: z.string().nullish(),
			Content: z.string().nullish(),
			Type: z.string().nullish(),
			Attachments: z.array(z.string()).nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandNotesGetOutput = z.looseObject({
	Id: reference.nullish(),
	MediaId: reference.nullish(),
	MediaName: z.string().nullish(),
	Creator: z.string().nullish(),
	CreationDate: z.string().nullish(),
	ModificationDate: z.string().nullish(),
	Content: z.string().nullish(),
	Type: z.string().nullish(),
	Attachments: z.array(z.string()).nullish(),
	Uri: z.string().nullish(),
});
const brandNotesCreateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandNotesUpdateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandNotesDeleteOutput = z.looseObject({ Status: z.string().nullish() });
const brandActionsListOutput = z.looseObject({
	Actions: z.array(
		z.looseObject({
			Id: reference.nullish(),
			CampaignId: reference.nullish(),
			CampaignName: z.string().nullish(),
			ActionTrackerId: reference.nullish(),
			ActionTrackerName: z.string().nullish(),
			EventCode: z.string().nullish(),
			MediaPartnerId: reference.nullish(),
			MediaPartnerName: z.string().nullish(),
			State: z.string().nullish(),
			AdId: reference.nullish(),
			ClientCost: numeric.nullish(),
			Payout: numeric.nullish(),
			DeltaPayout: numeric.nullish(),
			IntendedPayout: numeric.nullish(),
			Amount: numeric.nullish(),
			DeltaAmount: numeric.nullish(),
			IntendedAmount: numeric.nullish(),
			Currency: z.string().nullish(),
			ReferringDate: z.string().nullish(),
			EventDate: z.string().nullish(),
			CreationDate: z.string().nullish(),
			LockingDate: z.string().nullish(),
			ClearedDate: z.string().nullish(),
			ReferringType: z.string().nullish(),
			ReferringDomain: z.string().nullish(),
			PromoCode: z.string().nullish(),
			Oid: z.string().nullish(),
			CustomerId: reference.nullish(),
			CustomerStatus: z.string().nullish(),
			CustomerPostCode: z.string().nullish(),
			CustomerArea: z.string().nullish(),
			CustomerCity: z.string().nullish(),
			CustomerRegion: z.string().nullish(),
			CustomerCountry: z.string().nullish(),
			IpAddress: z.string().nullish(),
			SharedId: reference.nullish(),
			CallerId: reference.nullish(),
			Note: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandActionsGetOutput = z.looseObject({
	Id: reference.nullish(),
	CampaignId: reference.nullish(),
	CampaignName: z.string().nullish(),
	ActionTrackerId: reference.nullish(),
	ActionTrackerName: z.string().nullish(),
	EventCode: z.string().nullish(),
	MediaPartnerId: reference.nullish(),
	MediaPartnerName: z.string().nullish(),
	State: z.string().nullish(),
	AdId: reference.nullish(),
	ClientCost: numeric.nullish(),
	Payout: numeric.nullish(),
	DeltaPayout: numeric.nullish(),
	IntendedPayout: numeric.nullish(),
	Amount: numeric.nullish(),
	DeltaAmount: numeric.nullish(),
	IntendedAmount: numeric.nullish(),
	Currency: z.string().nullish(),
	ReferringDate: z.string().nullish(),
	EventDate: z.string().nullish(),
	CreationDate: z.string().nullish(),
	LockingDate: z.string().nullish(),
	ClearedDate: z.string().nullish(),
	ReferringType: z.string().nullish(),
	ReferringDomain: z.string().nullish(),
	PromoCode: z.string().nullish(),
	Oid: z.string().nullish(),
	CustomerId: reference.nullish(),
	CustomerStatus: z.string().nullish(),
	CustomerPostCode: z.string().nullish(),
	CustomerArea: z.string().nullish(),
	CustomerCity: z.string().nullish(),
	CustomerRegion: z.string().nullish(),
	CustomerCountry: z.string().nullish(),
	IpAddress: z.string().nullish(),
	SharedId: reference.nullish(),
	CallerId: reference.nullish(),
	Note: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandActionsListItemsOutput = z.looseObject({
	ActionItems: z.array(
		z.looseObject({
			Sku: z.string().nullish(),
			ItemName: z.string().nullish(),
			Category: z.string().nullish(),
			Quantity: z.string().nullish(),
			SaleAmount: z.string().nullish(),
			SaleAmountCurrency: z.string().nullish(),
			Payout: numeric.nullish(),
			PayoutCurrency: z.string().nullish(),
			Rebate: numeric.nullish(),
			RebateCurrency: z.string().nullish(),
			AdjustmentDate: z.string().nullish(),
			AdjustmentReason: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandActionsGetItemOutput = z.looseObject({
	Sku: z.string().nullish(),
	ItemName: z.string().nullish(),
	Category: z.string().nullish(),
	Quantity: z.string().nullish(),
	SaleAmount: z.string().nullish(),
	SaleAmountCurrency: z.string().nullish(),
	Payout: numeric.nullish(),
	PayoutCurrency: z.string().nullish(),
	Rebate: numeric.nullish(),
	RebateCurrency: z.string().nullish(),
	AdjustmentDate: z.string().nullish(),
	AdjustmentReason: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandActionsListUpdatesOutput = z.looseObject({
	ActionUpdates: z.array(
		z.looseObject({
			Id: reference.nullish(),
			ActionId: reference.nullish(),
			CampaignId: reference.nullish(),
			ActionTrackerId: reference.nullish(),
			EventTypeId: reference.nullish(),
			EventTypeName: z.string().nullish(),
			EventCode: z.string().nullish(),
			MediaPartnerId: reference.nullish(),
			State: z.string().nullish(),
			StateDetail: z.string().nullish(),
			StateDetailDescription: z.string().nullish(),
			AdId: reference.nullish(),
			Disposition: z.string().nullish(),
			DeltaPayout: numeric.nullish(),
			DeltaAmount: numeric.nullish(),
			Currency: z.string().nullish(),
			Category: z.string().nullish(),
			Sku: z.string().nullish(),
			Quantity: z.string().nullish(),
			CatalogName: z.string().nullish(),
			CatalogCategory: z.string().nullish(),
			CatalogDescription: z.string().nullish(),
			CatalogManufacturer: z.string().nullish(),
			CatalogOriginalFormatCategory: z.string().nullish(),
			CatalogSubCategory: z.string().nullish(),
			PayoutLevel: z.string().nullish(),
			DefaultPayoutRate: z.string().nullish(),
			ContractId: reference.nullish(),
			UpdateDate: z.string().nullish(),
			LockingDate: z.string().nullish(),
			ClearingDate: z.string().nullish(),
			ActionDate: z.string().nullish(),
			Oid: z.string().nullish(),
			CustomerId: reference.nullish(),
			CustomerStatus: z.string().nullish(),
			SharedId: reference.nullish(),
			ActionUri: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandActionsGetUpdateOutput = z.looseObject({
	Id: reference.nullish(),
	ActionId: reference.nullish(),
	CampaignId: reference.nullish(),
	ActionTrackerId: reference.nullish(),
	EventTypeId: reference.nullish(),
	EventTypeName: z.string().nullish(),
	EventCode: z.string().nullish(),
	MediaPartnerId: reference.nullish(),
	State: z.string().nullish(),
	StateDetail: z.string().nullish(),
	StateDetailDescription: z.string().nullish(),
	AdId: reference.nullish(),
	Disposition: z.string().nullish(),
	DeltaPayout: numeric.nullish(),
	DeltaAmount: numeric.nullish(),
	Currency: z.string().nullish(),
	Category: z.string().nullish(),
	Sku: z.string().nullish(),
	Quantity: z.string().nullish(),
	CatalogName: z.string().nullish(),
	CatalogCategory: z.string().nullish(),
	CatalogDescription: z.string().nullish(),
	CatalogManufacturer: z.string().nullish(),
	CatalogOriginalFormatCategory: z.string().nullish(),
	CatalogSubCategory: z.string().nullish(),
	PayoutLevel: z.string().nullish(),
	DefaultPayoutRate: z.string().nullish(),
	ContractId: reference.nullish(),
	UpdateDate: z.string().nullish(),
	LockingDate: z.string().nullish(),
	ClearingDate: z.string().nullish(),
	ActionDate: z.string().nullish(),
	Oid: z.string().nullish(),
	CustomerId: reference.nullish(),
	CustomerStatus: z.string().nullish(),
	SharedId: reference.nullish(),
	ActionUri: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandActionsUpdateOutput = z.looseObject({
	Status: z.string().nullish(),
	QueuedUri: z.string().nullish(),
});
const brandActionsReverseOutput = z.looseObject({
	Status: z.string().nullish(),
	QueuedUri: z.string().nullish(),
});
const brandConversionsSubmitOutput = z.looseObject({
	Status: z.string().nullish(),
	QueuedUri: z.string().nullish(),
});
const brandInquiriesListOutput = z.looseObject({
	'@page': z.string().nullish(),
	ActionInquiries: z.array(
		z.looseObject({
			Id: reference.nullish(),
			CampaignId: reference.nullish(),
			CampaignName: z.string().nullish(),
			MediaPartnerId: reference.nullish(),
			MediaPartnerName: z.string().nullish(),
			OrderId: reference.nullish(),
			TransactionDate: z.string().nullish(),
			TransactionAmount: numeric.nullish(),
			InquiryType: z.string().nullish(),
			ExpectedPayout: numeric.nullish(),
			ResolutionDeadlineDate: z.string().nullish(),
			Comments: z
				.array(
					z.looseObject({
						User: z.string().nullish(),
						Comment: z.string().nullish(),
						Date: z.string().nullish(),
					}),
				)
				.nullish(),
			TrackingLink: z.string().nullish(),
			ActionId: reference.nullish(),
			ActionUri: z.string().nullish(),
			AutoApprovalDate: z.string().nullish(),
			ResolutionStatus: z.string().nullish(),
			RejectReason: z.string().nullish(),
			FinalPayout: numeric.nullish(),
			ResolutionDate: z.string().nullish(),
			CreationDate: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandInquiriesGetOutput = z.looseObject({
	Id: reference.nullish(),
	CampaignId: reference.nullish(),
	CampaignName: z.string().nullish(),
	MediaPartnerId: reference.nullish(),
	MediaPartnerName: z.string().nullish(),
	OrderId: reference.nullish(),
	TransactionDate: z.string().nullish(),
	TransactionAmount: numeric.nullish(),
	InquiryType: z.string().nullish(),
	ExpectedPayout: numeric.nullish(),
	ResolutionDeadlineDate: z.string().nullish(),
	Comments: z
		.array(
			z.looseObject({
				User: z.string().nullish(),
				Comment: z.string().nullish(),
				Date: z.string().nullish(),
			}),
		)
		.nullish(),
	TrackingLink: z.string().nullish(),
	ActionId: reference.nullish(),
	ActionUri: z.string().nullish(),
	AutoApprovalDate: z.string().nullish(),
	ResolutionStatus: z.string().nullish(),
	RejectReason: z.string().nullish(),
	FinalPayout: numeric.nullish(),
	ResolutionDate: z.string().nullish(),
	CreationDate: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandInquiriesResolveOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandSubmissionsListOutput = z.looseObject({
	APISubmission: z.array(
		z.looseObject({
			BatchId: reference.nullish(),
			AccountId: reference.nullish(),
			SubmissionDate: z.string().nullish(),
			CampaignId: reference.nullish(),
			ActionTrackerId: reference.nullish(),
			MediaPartnerId: reference.nullish(),
			EventCode: z.string().nullish(),
			OrderId: reference.nullish(),
			Payload: z.string().nullish(),
			Type: z.string().nullish(),
			Status: z.string().nullish(),
			CompletionDate: z.string().nullish(),
			ErrorType: z.string().nullish(),
			ErrorReason: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandSubmissionsGetOutput = z.looseObject({
	BatchId: reference.nullish(),
	AccountId: reference.nullish(),
	SubmissionDate: z.string().nullish(),
	CampaignId: reference.nullish(),
	ActionTrackerId: reference.nullish(),
	MediaPartnerId: reference.nullish(),
	EventCode: z.string().nullish(),
	OrderId: reference.nullish(),
	Payload: z.string().nullish(),
	Type: z.string().nullish(),
	Status: z.string().nullish(),
	CompletionDate: z.string().nullish(),
	ErrorType: z.string().nullish(),
	ErrorReason: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandSubmissionsListFilesOutput = z.looseObject({
	FTPFileSubmissions: z.array(
		z.looseObject({
			BatchId: reference.nullish(),
			AccountId: reference.nullish(),
			SubmissionDate: z.string().nullish(),
			FileName: z.string().nullish(),
			Type: z.string().nullish(),
			Status: z.string().nullish(),
			TotalRecords: numeric.nullish(),
			TotalErrors: numeric.nullish(),
			CompletionDate: z.string().nullish(),
			ErrorsUri: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandSubmissionsGetFileOutput = z.looseObject({
	BatchId: reference.nullish(),
	AccountId: reference.nullish(),
	SubmissionDate: z.string().nullish(),
	FileName: z.string().nullish(),
	Type: z.string().nullish(),
	Status: z.string().nullish(),
	TotalRecords: numeric.nullish(),
	TotalErrors: numeric.nullish(),
	CompletionDate: z.string().nullish(),
	ErrorsUri: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandSubmissionsListFileErrorsOutput = z.looseObject({
	ErrorDetail: z.array(
		z.looseObject({
			Line: numeric.nullish(),
			CampaignId: reference.nullish(),
			ActionTrackerId: reference.nullish(),
			MediaPartnerId: reference.nullish(),
			EventCode: z.string().nullish(),
			OrderId: reference.nullish(),
			Category: z.string().nullish(),
			Sku: z.string().nullish(),
			Status: z.string().nullish(),
			Reason: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandAdsListOutput = z.looseObject({
	'@page': z.string().nullish(),
	Ads: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			CampaignId: reference.nullish(),
			CampaignName: z.string().nullish(),
			AdType: z.string().nullish(),
			LandingPage: z.string().nullish(),
			MobileFallbacks: z
				.looseObject({
					Android: z.string().nullish(),
					IOS: z.string().nullish(),
				})
				.nullish(),
			DateCreated: z.string().nullish(),
			DateLastUpdated: z.string().nullish(),
			CustomAdServingUrl: z.string().nullish(),
			IabAdUnit: z.string().nullish(),
			ThirdPartyServableAdCreativeHeight: z.string().nullish(),
			ThirdPartyServableAdCreativeWidth: z.string().nullish(),
			BannerAlternativeTag: z.string().nullish(),
			LinkText: z.string().nullish(),
			CouponLinkName: z.string().nullish(),
			GetHtmlCodeType: z.string().nullish(),
			Labels: z.string().nullish(),
			AllowDeepLinking: z.string().nullish(),
			Language: z.string().nullish(),
			LimitedTimeStartDate: z.string().nullish(),
			LimitedTimeEndDate: z.string().nullish(),
			RestrictedMediaPartners: z.array(z.string()).nullish(),
			RestrictedMediaPartnerGroups: z.array(z.string()).nullish(),
			Season: z.string().nullish(),
			Uri: z.string().nullish(),
			DealId: reference.nullish(),
			DealName: z.string().nullish(),
			AdCodeTemplate: z.string().nullish(),
			CouponAllowCustomPromoCode: z.string().nullish(),
			CustomisationCharge: z.string().nullish(),
			MobileReady: z.string().nullish(),
			PhoneTracking: z.string().nullish(),
			PromoCodeTracking: z.string().nullish(),
			TopSeller: z.string().nullish(),
			DealDescription: z.string().nullish(),
			DealState: z.string().nullish(),
			DealType: z.string().nullish(),
			DealScope: z.string().nullish(),
			DealProducts: z.array(z.string()).nullish(),
			DealCategories: z.string().nullish(),
			DiscountType: z.string().nullish(),
			DiscountAmount: z.string().nullish(),
			DiscountCurrency: z.string().nullish(),
			DiscountPercent: z.string().nullish(),
			DiscountMaximumPercent: z.string().nullish(),
			DiscountPercentRangeStart: z.string().nullish(),
			DiscountPercentRangeEnd: z.string().nullish(),
			Gift: z.string().nullish(),
			RebateAmount: z.string().nullish(),
			RebateCurrency: z.string().nullish(),
			DealDefaultPromoCode: z.string().nullish(),
			MinimumPurchaseAmount: z.string().nullish(),
			MinimumPurchaseAmountCurrency: z.string().nullish(),
			MaximumSavingsAmount: z.string().nullish(),
			MaximumSavingsCurrency: z.string().nullish(),
			BogoBuyQuantity: z.string().nullish(),
			BogoBuyScope: z.string().nullish(),
			BogoBuyName: z.string().nullish(),
			BogoBuyImageUrl: z.string().nullish(),
			BogoGetQuantity: z.string().nullish(),
			BogoGetScope: z.string().nullish(),
			BogoGetDiscountType: z.string().nullish(),
			BogoGetName: z.string().nullish(),
			BogoGetImageUrl: z.string().nullish(),
			BogoGetDiscountAmount: z.string().nullish(),
			BogoGetDiscountCurrency: z.string().nullish(),
			BogoGetDiscountPercent: z.string().nullish(),
			PurchaseLimitQuantity: z.string().nullish(),
			DealStartDate: z.string().nullish(),
			DealEndDate: z.string().nullish(),
			SynchAdsPromoCodes: z.string().nullish(),
			DealRestrictedMediaPartners: z.array(z.string()).nullish(),
			DealRestrictedMediaPartnerGroups: z.array(z.string()).nullish(),
		}),
	),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandAdsGetOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
	CampaignId: reference.nullish(),
	CampaignName: z.string().nullish(),
	AdType: z.string().nullish(),
	LandingPage: z.string().nullish(),
	MobileFallbacks: z
		.looseObject({ Android: z.string().nullish(), IOS: z.string().nullish() })
		.nullish(),
	DateCreated: z.string().nullish(),
	DateLastUpdated: z.string().nullish(),
	CustomAdServingUrl: z.string().nullish(),
	IabAdUnit: z.string().nullish(),
	ThirdPartyServableAdCreativeHeight: z.string().nullish(),
	ThirdPartyServableAdCreativeWidth: z.string().nullish(),
	BannerAlternativeTag: z.string().nullish(),
	LinkText: z.string().nullish(),
	CouponLinkName: z.string().nullish(),
	GetHtmlCodeType: z.string().nullish(),
	Labels: z.string().nullish(),
	AllowDeepLinking: z.string().nullish(),
	Language: z.string().nullish(),
	LimitedTimeStartDate: z.string().nullish(),
	LimitedTimeEndDate: z.string().nullish(),
	RestrictedMediaPartners: z.array(z.string()).nullish(),
	RestrictedMediaPartnerGroups: z.array(z.string()).nullish(),
	Season: z.string().nullish(),
	Uri: z.string().nullish(),
	DealId: reference.nullish(),
	DealName: z.string().nullish(),
	AdCodeTemplate: z.string().nullish(),
	CouponAllowCustomPromoCode: z.string().nullish(),
	CustomisationCharge: z.string().nullish(),
	MobileReady: z.string().nullish(),
	PhoneTracking: z.string().nullish(),
	PromoCodeTracking: z.string().nullish(),
	TopSeller: z.string().nullish(),
	DealDescription: z.string().nullish(),
	DealState: z.string().nullish(),
	DealType: z.string().nullish(),
	DealScope: z.string().nullish(),
	DealProducts: z.array(z.string()).nullish(),
	DealCategories: z.string().nullish(),
	DiscountType: z.string().nullish(),
	DiscountAmount: z.string().nullish(),
	DiscountCurrency: z.string().nullish(),
	DiscountPercent: z.string().nullish(),
	DiscountMaximumPercent: z.string().nullish(),
	DiscountPercentRangeStart: z.string().nullish(),
	DiscountPercentRangeEnd: z.string().nullish(),
	Gift: z.string().nullish(),
	RebateAmount: z.string().nullish(),
	RebateCurrency: z.string().nullish(),
	DealDefaultPromoCode: z.string().nullish(),
	MinimumPurchaseAmount: z.string().nullish(),
	MinimumPurchaseAmountCurrency: z.string().nullish(),
	MaximumSavingsAmount: z.string().nullish(),
	MaximumSavingsCurrency: z.string().nullish(),
	BogoBuyQuantity: z.string().nullish(),
	BogoBuyScope: z.string().nullish(),
	BogoBuyName: z.string().nullish(),
	BogoBuyImageUrl: z.string().nullish(),
	BogoGetQuantity: z.string().nullish(),
	BogoGetScope: z.string().nullish(),
	BogoGetDiscountType: z.string().nullish(),
	BogoGetName: z.string().nullish(),
	BogoGetImageUrl: z.string().nullish(),
	BogoGetDiscountAmount: z.string().nullish(),
	BogoGetDiscountCurrency: z.string().nullish(),
	BogoGetDiscountPercent: z.string().nullish(),
	PurchaseLimitQuantity: z.string().nullish(),
	DealStartDate: z.string().nullish(),
	DealEndDate: z.string().nullish(),
	SynchAdsPromoCodes: z.string().nullish(),
	DealRestrictedMediaPartners: z.array(z.string()).nullish(),
	DealRestrictedMediaPartnerGroups: z.array(z.string()).nullish(),
});
const brandAdsCreateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandAdsUpdateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandDealsListOutput = z.looseObject({
	Deals: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			CampaignId: reference.nullish(),
			State: z.string().nullish(),
			Type: z.string().nullish(),
			Scope: z.string().nullish(),
			Products: z
				.array(
					z.looseObject({
						ProductName: z.string().nullish(),
						ProductImageUrl: z.string().nullish(),
						ProductBeforePriceAmount: numeric.nullish(),
						ProductBeforePriceCurrency: z.string().nullish(),
						ProductAfterPriceAmount: numeric.nullish(),
						ProductAfterPriceCurrency: z.string().nullish(),
					}),
				)
				.nullish(),
			Categories: z.string().nullish(),
			DiscountType: z.string().nullish(),
			DiscountAmount: numeric.nullish(),
			DiscountCurrency: z.string().nullish(),
			MinimumPurchaseAmount: numeric.nullish(),
			MinimumPurchaseAmountCurrency: z.string().nullish(),
			MaximumSavingsAmount: numeric.nullish(),
			MaximumSavingsCurrency: z.string().nullish(),
			DiscountPercent: numeric.nullish(),
			DiscountMaximumPercent: numeric.nullish(),
			DiscountPercentRangeStart: numeric.nullish(),
			DiscountPercentRangeEnd: numeric.nullish(),
			Gift: z.string().nullish(),
			RebateAmount: numeric.nullish(),
			RebateCurrency: z.string().nullish(),
			DefaultPromoCode: z.string().nullish(),
			StartDate: z.string().nullish(),
			EndDate: z.string().nullish(),
			SynchAdsPromoCodes: z.boolean().nullish(),
			RestrictedMediaPartners: z.array(z.string()).nullish(),
			RestrictedMediaPartnerGroups: z.array(z.string()).nullish(),
			Uri: z.string().nullish(),
			BogoBuyQuantity: numeric.nullish(),
			BogoBuyScope: z.string().nullish(),
			BogoBuyName: z.string().nullish(),
			BogoBuyImageUrl: z.string().nullish(),
			BogoGetQuantity: numeric.nullish(),
			BogoGetScope: z.string().nullish(),
			BogoGetName: z.string().nullish(),
			BogoGetImageUrl: z.string().nullish(),
			BogoGetDiscountType: z.string().nullish(),
			BogoGetDiscountAmount: numeric.nullish(),
			BogoGetDiscountCurrency: z.string().nullish(),
			BogoGetDiscountPercent: numeric.nullish(),
			PurchaseLimitQuantity: numeric.nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandDealsGetOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
	CampaignId: reference.nullish(),
	State: z.string().nullish(),
	Type: z.string().nullish(),
	Scope: z.string().nullish(),
	Products: z
		.array(
			z.looseObject({
				ProductName: z.string().nullish(),
				ProductImageUrl: z.string().nullish(),
				ProductBeforePriceAmount: numeric.nullish(),
				ProductBeforePriceCurrency: z.string().nullish(),
				ProductAfterPriceAmount: numeric.nullish(),
				ProductAfterPriceCurrency: z.string().nullish(),
			}),
		)
		.nullish(),
	Categories: z.string().nullish(),
	DiscountType: z.string().nullish(),
	DiscountAmount: numeric.nullish(),
	DiscountCurrency: z.string().nullish(),
	MinimumPurchaseAmount: numeric.nullish(),
	MinimumPurchaseAmountCurrency: z.string().nullish(),
	MaximumSavingsAmount: numeric.nullish(),
	MaximumSavingsCurrency: z.string().nullish(),
	DiscountPercent: numeric.nullish(),
	DiscountMaximumPercent: numeric.nullish(),
	DiscountPercentRangeStart: numeric.nullish(),
	DiscountPercentRangeEnd: numeric.nullish(),
	Gift: z.string().nullish(),
	RebateAmount: numeric.nullish(),
	RebateCurrency: z.string().nullish(),
	DefaultPromoCode: z.string().nullish(),
	StartDate: z.string().nullish(),
	EndDate: z.string().nullish(),
	SynchAdsPromoCodes: z.boolean().nullish(),
	RestrictedMediaPartners: z.array(z.string()).nullish(),
	RestrictedMediaPartnerGroups: z.array(z.string()).nullish(),
	Uri: z.string().nullish(),
	BogoBuyQuantity: numeric.nullish(),
	BogoBuyScope: z.string().nullish(),
	BogoBuyName: z.string().nullish(),
	BogoBuyImageUrl: z.string().nullish(),
	BogoGetQuantity: numeric.nullish(),
	BogoGetScope: z.string().nullish(),
	BogoGetName: z.string().nullish(),
	BogoGetImageUrl: z.string().nullish(),
	BogoGetDiscountType: z.string().nullish(),
	BogoGetDiscountAmount: numeric.nullish(),
	BogoGetDiscountCurrency: z.string().nullish(),
	BogoGetDiscountPercent: numeric.nullish(),
	PurchaseLimitQuantity: numeric.nullish(),
});
const brandDealsCreateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandDealsUpdateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandDealsDeleteOutput = z.looseObject({ Status: z.string().nullish() });
const brandPromoCodesListOutput = z.looseObject({
	PromoCodes: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Code: z.string().nullish(),
			Type: z.string().nullish(),
			CreditPolicy: z.string().nullish(),
			CampaignId: reference.nullish(),
			CampaignName: z.string().nullish(),
			AssignedPartnerId: reference.nullish(),
			AssignedPartnerName: z.string().nullish(),
			CreatedDate: z.string().nullish(),
			StartDate: z.string().nullish(),
			EndDate: z.string().nullish(),
			State: z.string().nullish(),
			DealId: reference.nullish(),
			DealName: z.string().nullish(),
			DealState: z.string().nullish(),
			DealType: z.string().nullish(),
			DealScope: z.string().nullish(),
			DealStartDate: z.string().nullish(),
			DealEndDate: z.string().nullish(),
			DiscountType: z.string().nullish(),
			DiscountAmount: numeric.nullish(),
			DiscountCurrency: z.string().nullish(),
			DiscountPercent: numeric.nullish(),
			MinimumPurchaseAmount: numeric.nullish(),
			MaximumSavingsAmount: numeric.nullish(),
			PurchaseLimitQuantity: numeric.nullish(),
			BogoBuyQuantity: numeric.nullish(),
			BogoBuyName: z.string().nullish(),
			BogoGetQuantity: numeric.nullish(),
			BogoGetName: z.string().nullish(),
			BogoGetDiscountType: z.string().nullish(),
			SynchAdsPromoCodes: z.boolean().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandPromoCodesGetOutput = z.looseObject({
	Id: reference.nullish(),
	Code: z.string().nullish(),
	Type: z.string().nullish(),
	CreditPolicy: z.string().nullish(),
	CampaignId: reference.nullish(),
	CampaignName: z.string().nullish(),
	AssignedPartnerId: reference.nullish(),
	AssignedPartnerName: z.string().nullish(),
	CreatedDate: z.string().nullish(),
	StartDate: z.string().nullish(),
	EndDate: z.string().nullish(),
	State: z.string().nullish(),
	DealId: reference.nullish(),
	DealName: z.string().nullish(),
	DealState: z.string().nullish(),
	DealType: z.string().nullish(),
	DealScope: z.string().nullish(),
	DealStartDate: z.string().nullish(),
	DealEndDate: z.string().nullish(),
	DiscountType: z.string().nullish(),
	DiscountAmount: numeric.nullish(),
	DiscountCurrency: z.string().nullish(),
	DiscountPercent: numeric.nullish(),
	MinimumPurchaseAmount: numeric.nullish(),
	MaximumSavingsAmount: numeric.nullish(),
	PurchaseLimitQuantity: numeric.nullish(),
	BogoBuyQuantity: numeric.nullish(),
	BogoBuyName: z.string().nullish(),
	BogoGetQuantity: numeric.nullish(),
	BogoGetName: z.string().nullish(),
	BogoGetDiscountType: z.string().nullish(),
	SynchAdsPromoCodes: z.boolean().nullish(),
	Uri: z.string().nullish(),
});
const brandPromoCodesCreateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandPromoCodesExpireOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandCodeRequestsListOutput = z.looseObject({
	TrackingValueRequests: z.array(
		z.looseObject({
			Id: reference.nullish(),
			CampaignId: reference.nullish(),
			CampaignName: z.string().nullish(),
			MediaPartnerId: reference.nullish(),
			MediaPartnerName: z.string().nullish(),
			RequestType: z.string().nullish(),
			NumberRequested: numeric.nullish(),
			PromoCodes: z
				.array(
					z.looseObject({
						Id: reference.nullish(),
						RequestedPromoCode: z.string().nullish(),
						ApprovedPromoCode: z.string().nullish(),
						CreditPolicy: z.string().nullish(),
						MatchMode: z.string().nullish(),
					}),
				)
				.nullish(),
			State: z.string().nullish(),
			DatePlaced: z.string().nullish(),
			DateNeeded: z.string().nullish(),
			DateCompleted: z.string().nullish(),
			AdditionalInstructions: z.string().nullish(),
			ProcessingComments: z.string().nullish(),
			DealId: reference.nullish(),
			DealName: z.string().nullish(),
			DealDescription: z.string().nullish(),
			DealState: z.string().nullish(),
			DealType: z.string().nullish(),
			DealScope: z.string().nullish(),
			DealProducts: z
				.array(
					z.looseObject({
						ProductName: z.string().nullish(),
						ProductImageURL: z.string().nullish(),
						ProductBeforePriceAmount: numeric.nullish(),
						ProductBeforePriceCurrency: z.string().nullish(),
						ProductAfterPriceAmount: numeric.nullish(),
						ProductAfterPriceCurrency: z.string().nullish(),
					}),
				)
				.nullish(),
			DealCategories: z.string().nullish(),
			DiscountType: z.string().nullish(),
			DiscountAmount: numeric.nullish(),
			DiscountCurrency: z.string().nullish(),
			DiscountPercent: numeric.nullish(),
			DiscountMaximumPercent: numeric.nullish(),
			DiscountPercentRangeStart: numeric.nullish(),
			DiscountPercentRangeEnd: numeric.nullish(),
			Gift: z.string().nullish(),
			RebateAmount: numeric.nullish(),
			RebateCurrency: z.string().nullish(),
			DealDefaultPromoCode: z.string().nullish(),
			MinimumPurchaseAmount: numeric.nullish(),
			MinimumPurchaseAmountCurrency: z.string().nullish(),
			MaximumSavingsAmount: numeric.nullish(),
			MaximumSavingsCurrency: z.string().nullish(),
			BogoBuyQuantity: numeric.nullish(),
			BogoBuyScope: z.string().nullish(),
			BogoBuyName: z.string().nullish(),
			BogoBuyImageUrl: z.string().nullish(),
			BogoGetQuantity: numeric.nullish(),
			BogoGetScope: z.string().nullish(),
			BogoGetDiscountType: z.string().nullish(),
			BogoGetName: z.string().nullish(),
			BogoGetImageUrl: z.string().nullish(),
			BogoGetDiscountAmount: numeric.nullish(),
			BogoGetDiscountCurrency: z.string().nullish(),
			BogoGetDiscountPercent: numeric.nullish(),
			PurchaseLimitQuantity: numeric.nullish(),
			DealStartDate: z.string().nullish(),
			DealEndDate: z.string().nullish(),
			SynchAdsPromoCodes: z.boolean().nullish(),
			DealRestrictedMediaPartners: z.array(z.string()).nullish(),
			DealRestrictedMediaPartnerGroups: z.array(z.string()).nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandCodeRequestsGetOutput = z.looseObject({
	Id: reference.nullish(),
	CampaignId: reference.nullish(),
	CampaignName: z.string().nullish(),
	MediaPartnerId: reference.nullish(),
	MediaPartnerName: z.string().nullish(),
	RequestType: z.string().nullish(),
	NumberRequested: numeric.nullish(),
	PromoCodes: z
		.array(
			z.looseObject({
				Id: reference.nullish(),
				RequestedPromoCode: z.string().nullish(),
				ApprovedPromoCode: z.string().nullish(),
				CreditPolicy: z.string().nullish(),
				MatchMode: z.string().nullish(),
			}),
		)
		.nullish(),
	State: z.string().nullish(),
	DatePlaced: z.string().nullish(),
	DateNeeded: z.string().nullish(),
	DateCompleted: z.string().nullish(),
	AdditionalInstructions: z.string().nullish(),
	ProcessingComments: z.string().nullish(),
	DealId: reference.nullish(),
	DealName: z.string().nullish(),
	DealDescription: z.string().nullish(),
	DealState: z.string().nullish(),
	DealType: z.string().nullish(),
	DealScope: z.string().nullish(),
	DealProducts: z
		.array(
			z.looseObject({
				ProductName: z.string().nullish(),
				ProductImageURL: z.string().nullish(),
				ProductBeforePriceAmount: numeric.nullish(),
				ProductBeforePriceCurrency: z.string().nullish(),
				ProductAfterPriceAmount: numeric.nullish(),
				ProductAfterPriceCurrency: z.string().nullish(),
			}),
		)
		.nullish(),
	DealCategories: z.string().nullish(),
	DiscountType: z.string().nullish(),
	DiscountAmount: numeric.nullish(),
	DiscountCurrency: z.string().nullish(),
	DiscountPercent: numeric.nullish(),
	DiscountMaximumPercent: numeric.nullish(),
	DiscountPercentRangeStart: numeric.nullish(),
	DiscountPercentRangeEnd: numeric.nullish(),
	Gift: z.string().nullish(),
	RebateAmount: numeric.nullish(),
	RebateCurrency: z.string().nullish(),
	DealDefaultPromoCode: z.string().nullish(),
	MinimumPurchaseAmount: numeric.nullish(),
	MinimumPurchaseAmountCurrency: z.string().nullish(),
	MaximumSavingsAmount: numeric.nullish(),
	MaximumSavingsCurrency: z.string().nullish(),
	BogoBuyQuantity: numeric.nullish(),
	BogoBuyScope: z.string().nullish(),
	BogoBuyName: z.string().nullish(),
	BogoBuyImageUrl: z.string().nullish(),
	BogoGetQuantity: numeric.nullish(),
	BogoGetScope: z.string().nullish(),
	BogoGetDiscountType: z.string().nullish(),
	BogoGetName: z.string().nullish(),
	BogoGetImageUrl: z.string().nullish(),
	BogoGetDiscountAmount: numeric.nullish(),
	BogoGetDiscountCurrency: z.string().nullish(),
	BogoGetDiscountPercent: numeric.nullish(),
	PurchaseLimitQuantity: numeric.nullish(),
	DealStartDate: z.string().nullish(),
	DealEndDate: z.string().nullish(),
	SynchAdsPromoCodes: z.boolean().nullish(),
	DealRestrictedMediaPartners: z.array(z.string()).nullish(),
	DealRestrictedMediaPartnerGroups: z.array(z.string()).nullish(),
	Uri: z.string().nullish(),
});
const brandCodeRequestsApproveOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandCodeRequestsRejectOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandTrackingLinksCreateOutput = z.looseObject({
	TrackingURL: z.string().nullish(),
});
const brandClicksGetOutput = z.looseObject({
	Id: reference.nullish(),
	CampaignId: reference.nullish(),
	CampaignName: z.string().nullish(),
	ProfileId: reference.nullish(),
	IpAddress: z.string().nullish(),
	EventDate: z.string().nullish(),
	MediaId: reference.nullish(),
	MediaName: z.string().nullish(),
	AdId: reference.nullish(),
	AdName: z.string().nullish(),
	AdType: z.string().nullish(),
	ProductSku: z.string().nullish(),
	BrandRelated: z
		.looseObject({
			AdCampaign: z.string().nullish(),
			AdGroup: z.string().nullish(),
			Keyword: z.string().nullish(),
			MatchType: z.string().nullish(),
			Channel: z.string().nullish(),
		})
		.nullish(),
	CustomerArea: z.string().nullish(),
	CustomerCity: z.string().nullish(),
	CustomerRegion: z.string().nullish(),
	CustomerCountry: z.string().nullish(),
	DeviceType: z.string().nullish(),
	DeviceFamily: z.string().nullish(),
	Browser: z.string().nullish(),
	Os: z.string().nullish(),
	ReferringUrl: z.string().nullish(),
	ReferringDomain: z.string().nullish(),
	LandingPageUrl: z.string().nullish(),
	SharedId: reference.nullish(),
	UniqueClick: z.boolean().nullish(),
	CpcBid: z.string().nullish(),
	DealName: z.string().nullish(),
	DealType: z.string().nullish(),
	DealScope: z.string().nullish(),
	PartnerRelated: z
		.looseObject({
			SubId1: z.string().nullish(),
			SubId2: z.string().nullish(),
			SubId3: z.string().nullish(),
		})
		.nullish(),
	Payout: numeric.nullish(),
	TrafficCategory: z.string().nullish(),
	TrafficSource: z.string().nullish(),
	BidKeyword: z.string().nullish(),
	SearchText: z.string().nullish(),
});
const brandClicksExportOutput = z.looseObject({
	Status: z.string().nullish(),
	QueuedUri: z.string().nullish(),
	ResultUri: z.string().nullish(),
	ReplayUri: z.string().nullish(),
});
const brandInvoicesListOutput = z.looseObject({
	Invoices: z.array(
		z.looseObject({
			Id: reference.nullish(),
			CreatedDate: z.string().nullish(),
			MediaId: reference.nullish(),
			MediaName: z.string().nullish(),
			Currency: z.string().nullish(),
			TotalAmount: numeric.nullish(),
			TotalVatAmount: numeric.nullish(),
			LineItems: z
				.array(
					z.looseObject({
						CampaignId: reference.nullish(),
						CampaignName: z.string().nullish(),
						Description: z.string().nullish(),
						EventMonthYear: z.string().nullish(),
						Actions: numeric.nullish(),
						NetItemAmount: numeric.nullish(),
						VatItemAmount: numeric.nullish(),
						TotalItemAmount: numeric.nullish(),
						Status: z.string().nullish(),
						DueDate: z.string().nullish(),
						PaidDate: z.string().nullish(),
					}),
				)
				.nullish(),
			DetailedLineItems: z
				.array(
					z.looseObject({
						AccountId: reference.nullish(),
						Name: z.string().nullish(),
						ProgramId: reference.nullish(),
						ProgramName: z.string().nullish(),
						EventMonthYear: z.string().nullish(),
						ActionAmount: numeric.nullish(),
						OtherAmount: numeric.nullish(),
						TotalAmount: numeric.nullish(),
					}),
				)
				.nullish(),
			PDF: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandInvoicesGetOutput = z.looseObject({
	Id: reference.nullish(),
	CreatedDate: z.string().nullish(),
	MediaId: reference.nullish(),
	MediaName: z.string().nullish(),
	Currency: z.string().nullish(),
	TotalAmount: numeric.nullish(),
	TotalVatAmount: numeric.nullish(),
	LineItems: z
		.array(
			z.looseObject({
				CampaignId: reference.nullish(),
				CampaignName: z.string().nullish(),
				Description: z.string().nullish(),
				EventMonthYear: z.string().nullish(),
				Actions: numeric.nullish(),
				NetItemAmount: numeric.nullish(),
				VatItemAmount: numeric.nullish(),
				TotalItemAmount: numeric.nullish(),
				Status: z.string().nullish(),
				DueDate: z.string().nullish(),
				PaidDate: z.string().nullish(),
			}),
		)
		.nullish(),
	DetailedLineItems: z
		.array(
			z.looseObject({
				AccountId: reference.nullish(),
				Name: z.string().nullish(),
				ProgramId: reference.nullish(),
				ProgramName: z.string().nullish(),
				EventMonthYear: z.string().nullish(),
				ActionAmount: numeric.nullish(),
				OtherAmount: numeric.nullish(),
				TotalAmount: numeric.nullish(),
			}),
		)
		.nullish(),
	PDF: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandInvoicesDownloadOutput = FileOutputSchema;
const brandCatalogsListOutput = z.looseObject({
	Catalogs: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			Filename: z.string().nullish(),
			AdvertiserId: reference.nullish(),
			CampaignId: reference.nullish(),
			Status: z.string().nullish(),
			NumberOfItems: numeric.nullish(),
			DateLastUpdated: z.string().nullish(),
			Currency: z.string().nullish(),
			ServiceAreas: z.array(z.string()).nullish(),
			UploadMethod: z.string().nullish(),
			ShoppingCart: z
				.looseObject({
					ShoppingCartType: z.string().nullish(),
					BaseUrl: z.string().nullish(),
					CollectionIds: z.array(z.string()).nullish(),
					CollectionTitles: z.array(z.string()).nullish(),
				})
				.nullish(),
			ItemsUri: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandCatalogsGetOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	Filename: z.string().nullish(),
	AdvertiserId: reference.nullish(),
	CampaignId: reference.nullish(),
	Status: z.string().nullish(),
	NumberOfItems: numeric.nullish(),
	DateLastUpdated: z.string().nullish(),
	Currency: z.string().nullish(),
	ServiceAreas: z.array(z.string()).nullish(),
	UploadMethod: z.string().nullish(),
	ShoppingCart: z
		.looseObject({
			ShoppingCartType: z.string().nullish(),
			BaseUrl: z.string().nullish(),
			CollectionIds: z.array(z.string()).nullish(),
			CollectionTitles: z.array(z.string()).nullish(),
		})
		.nullish(),
	ItemsUri: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandCatalogsUploadOutput = z.looseObject({
	Status: z.string().nullish(),
});
const brandCatalogsSetPullOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	Filename: z.string().nullish(),
	AdvertiserId: reference.nullish(),
	CampaignId: reference.nullish(),
	Status: z.string().nullish(),
	NumberOfItems: numeric.nullish(),
	DateLastUpdated: z.string().nullish(),
	Currency: z.string().nullish(),
	ServiceAreas: z.array(z.string()).nullish(),
	UploadMethod: z.string().nullish(),
	ShoppingCart: z
		.looseObject({
			ShoppingCartType: z.string().nullish(),
			BaseUrl: z.string().nullish(),
			CollectionIds: z.array(z.string()).nullish(),
			CollectionTitles: z.array(z.string()).nullish(),
		})
		.nullish(),
	ItemsUri: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandCatalogItemsListOutput = z.looseObject({
	Items: z.array(
		z.looseObject({
			CatalogItemId: reference.nullish(),
			ShopifyGid: z.string().nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			MultiPack: z.string().nullish(),
			Bullets: z.array(z.string()).nullish(),
			Labels: z.array(z.string()).nullish(),
			Manufacturer: z.string().nullish(),
			Url: z.string().nullish(),
			MobileUrl: z.string().nullish(),
			ImageUrl: z.string().nullish(),
			AdditionalImageUrls: z.array(z.string()).nullish(),
			PromotionIds: z.array(z.string()).nullish(),
			CurrentPrice: numeric.nullish(),
			OriginalPrice: numeric.nullish(),
			DiscountPercentage: numeric.nullish(),
			ManufacturingCost: numeric.nullish(),
			Currency: z.string().nullish(),
			StockAvailability: z.string().nullish(),
			EstimatedShipDate: z.string().nullish(),
			LaunchDate: z.string().nullish(),
			ExpirationDate: z.string().nullish(),
			Gtin: z.string().nullish(),
			GtinType: z.string().nullish(),
			Asin: z.string().nullish(),
			Mpn: z.string().nullish(),
			ShippingRate: numeric.nullish(),
			ShippingWeight: numeric.nullish(),
			ShippingWeightUnit: z.string().nullish(),
			ShippingLength: numeric.nullish(),
			ShippingWidth: numeric.nullish(),
			ShippingHeight: numeric.nullish(),
			ShippingLengthUnit: z.string().nullish(),
			ShippingLabel: z.string().nullish(),
			Category: z.string().nullish(),
			OriginalFormatCategory: z.string().nullish(),
			OriginalFormatCategoryId: reference.nullish(),
			ParentName: z.string().nullish(),
			ParentSku: z.string().nullish(),
			IsParent: z.boolean().nullish(),
			ItemGroupId: reference.nullish(),
			Colors: z.array(z.string()).nullish(),
			Material: z.string().nullish(),
			Pattern: z.string().nullish(),
			Size: z.string().nullish(),
			SizeUnit: z.string().nullish(),
			Weight: numeric.nullish(),
			WeightUnit: z.string().nullish(),
			Condition: z.string().nullish(),
			AgeGroup: z.string().nullish(),
			AgeRangeMin: numeric.nullish(),
			AgeRangeMax: numeric.nullish(),
			AgeRangeUnit: z.string().nullish(),
			Gender: z.string().nullish(),
			Adult: z.boolean().nullish(),
			ProductBid: z.string().nullish(),
			Inventory: numeric.nullish(),
			Text1: z.string().nullish(),
			Text2: z.string().nullish(),
			Text3: z.string().nullish(),
			Numeric1: numeric.nullish(),
			Numeric2: numeric.nullish(),
			Numeric3: numeric.nullish(),
			Money1: z.string().nullish(),
			Money2: z.string().nullish(),
			Money3: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandCatalogItemsGetOutput = z.looseObject({
	CatalogItemId: reference.nullish(),
	ShopifyGid: z.string().nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
	MultiPack: z.string().nullish(),
	Bullets: z.array(z.string()).nullish(),
	Labels: z.array(z.string()).nullish(),
	Manufacturer: z.string().nullish(),
	Url: z.string().nullish(),
	MobileUrl: z.string().nullish(),
	ImageUrl: z.string().nullish(),
	AdditionalImageUrls: z.array(z.string()).nullish(),
	PromotionIds: z.array(z.string()).nullish(),
	CurrentPrice: numeric.nullish(),
	OriginalPrice: numeric.nullish(),
	DiscountPercentage: numeric.nullish(),
	ManufacturingCost: numeric.nullish(),
	Currency: z.string().nullish(),
	StockAvailability: z.string().nullish(),
	EstimatedShipDate: z.string().nullish(),
	LaunchDate: z.string().nullish(),
	ExpirationDate: z.string().nullish(),
	Gtin: z.string().nullish(),
	GtinType: z.string().nullish(),
	Asin: z.string().nullish(),
	Mpn: z.string().nullish(),
	ShippingRate: numeric.nullish(),
	ShippingWeight: numeric.nullish(),
	ShippingWeightUnit: z.string().nullish(),
	ShippingLength: numeric.nullish(),
	ShippingWidth: numeric.nullish(),
	ShippingHeight: numeric.nullish(),
	ShippingLengthUnit: z.string().nullish(),
	ShippingLabel: z.string().nullish(),
	Category: z.string().nullish(),
	OriginalFormatCategory: z.string().nullish(),
	OriginalFormatCategoryId: reference.nullish(),
	ParentName: z.string().nullish(),
	ParentSku: z.string().nullish(),
	IsParent: z.boolean().nullish(),
	ItemGroupId: reference.nullish(),
	Colors: z.array(z.string()).nullish(),
	Material: z.string().nullish(),
	Pattern: z.string().nullish(),
	Size: z.string().nullish(),
	SizeUnit: z.string().nullish(),
	Weight: numeric.nullish(),
	WeightUnit: z.string().nullish(),
	Condition: z.string().nullish(),
	AgeGroup: z.string().nullish(),
	AgeRangeMin: numeric.nullish(),
	AgeRangeMax: numeric.nullish(),
	AgeRangeUnit: z.string().nullish(),
	Gender: z.string().nullish(),
	Adult: z.boolean().nullish(),
	ProductBid: z.string().nullish(),
	Inventory: numeric.nullish(),
	Text1: z.string().nullish(),
	Text2: z.string().nullish(),
	Text3: z.string().nullish(),
	Numeric1: numeric.nullish(),
	Numeric2: numeric.nullish(),
	Numeric3: numeric.nullish(),
	Money1: z.string().nullish(),
	Money2: z.string().nullish(),
	Money3: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandCatalogItemsCreateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandCatalogItemsUpdateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandCatalogItemsUpdateManyOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandCatalogItemsDeleteOutput = z.looseObject({
	Status: z.string().nullish(),
});
const brandExceptionListsListOutput = z.looseObject({
	ExceptionLists: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			State: z.string().nullish(),
			CampaignId: reference.nullish(),
			Type: z.string().nullish(),
			CreatedDate: z.string().nullish(),
			DeactivationDate: z.string().nullish(),
			ActionTrackers: z
				.array(
					z.looseObject({
						Id: reference.nullish(),
						Name: z.string().nullish(),
					}),
				)
				.nullish(),
			NumberOfItems: numeric.nullish(),
			ItemsUri: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandExceptionListsGetOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	State: z.string().nullish(),
	CampaignId: reference.nullish(),
	Type: z.string().nullish(),
	CreatedDate: z.string().nullish(),
	DeactivationDate: z.string().nullish(),
	ActionTrackers: z
		.array(
			z.looseObject({ Id: reference.nullish(), Name: z.string().nullish() }),
		)
		.nullish(),
	NumberOfItems: numeric.nullish(),
	ItemsUri: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandExceptionListsCreateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandExceptionListsUpdateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandExceptionListsListItemsOutput = z.looseObject({
	ExceptionListItems: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Value: z.string().nullish(),
			Name: z.string().nullish(),
			MatchMode: z.string().nullish(),
			ListId: reference.nullish(),
			CreatedDate: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandExceptionListsGetItemOutput = z.looseObject({
	Id: reference.nullish(),
	Value: z.string().nullish(),
	Name: z.string().nullish(),
	MatchMode: z.string().nullish(),
	ListId: reference.nullish(),
	CreatedDate: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandExceptionListsAddItemOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandExceptionListsDeleteItemOutput = z.looseObject({
	Status: z.string().nullish(),
});
const brandExceptionListsDeleteAllItemsOutput = z.looseObject({
	Status: z.string().nullish(),
});
const brandExceptionListsReplaceItemsOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandGeneralListsListOutput = z.looseObject({
	GeneralExceptionLists: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			State: z.string().nullish(),
			CampaignId: reference.nullish(),
			CreatedDate: z.string().nullish(),
			DeactivationDate: z.string().nullish(),
			ActionTrackers: z
				.array(
					z.looseObject({
						Id: reference.nullish(),
						Name: z.string().nullish(),
					}),
				)
				.nullish(),
			NumberOfItems: numeric.nullish(),
			ItemsUri: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandGeneralListsGetOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	State: z.string().nullish(),
	CampaignId: reference.nullish(),
	CreatedDate: z.string().nullish(),
	DeactivationDate: z.string().nullish(),
	ActionTrackers: z
		.array(
			z.looseObject({ Id: reference.nullish(), Name: z.string().nullish() }),
		)
		.nullish(),
	NumberOfItems: numeric.nullish(),
	ItemsUri: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandGeneralListsCreateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandGeneralListsUpdateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandGeneralListsListItemsOutput = z.looseObject({
	GeneralExceptionListItems: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Value: z.string().nullish(),
			Name: z.string().nullish(),
			MatchMode: z.string().nullish(),
			ListId: reference.nullish(),
			CreatedDate: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandGeneralListsGetItemOutput = z.looseObject({
	Id: reference.nullish(),
	Value: z.string().nullish(),
	Name: z.string().nullish(),
	MatchMode: z.string().nullish(),
	ListId: reference.nullish(),
	CreatedDate: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandGeneralListsAddItemOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandGeneralListsDeleteItemOutput = z.looseObject({
	Status: z.string().nullish(),
});
const brandGeneralListsDeleteAllItemsOutput = z.looseObject({
	Status: z.string().nullish(),
});
const brandGeneralListsReplaceItemsOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandCodeListsGetOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	State: z.string().nullish(),
	CampaignId: reference.nullish(),
	CreatedDate: z.string().nullish(),
	DeactivationDate: z.string().nullish(),
	ActionTrackers: z
		.array(
			z.looseObject({ Id: reference.nullish(), Name: z.string().nullish() }),
		)
		.nullish(),
	NumberOfItems: z.string().nullish(),
	ItemsUri: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandCodeListsCreateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandCodeListsUpdateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandCodeListsListItemsOutput = z.looseObject({
	ExceptionListItems: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Value: z.string().nullish(),
			Name: z.string().nullish(),
			MatchMode: z.string().nullish(),
			ListId: reference.nullish(),
			CreatedDate: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandCodeListsGetItemOutput = z.looseObject({
	Id: reference.nullish(),
	Value: z.string().nullish(),
	Name: z.string().nullish(),
	MatchMode: z.string().nullish(),
	ListId: reference.nullish(),
	CreatedDate: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandCodeListsAddItemOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const brandCodeListsDeleteItemOutput = z.looseObject({
	Status: z.string().nullish(),
});
const brandCodeListsDeleteAllItemsOutput = z.looseObject({
	Status: z.string().nullish(),
});
const brandSurveysListOutput = z.looseObject({
	Surveys: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			StartDate: z.string().nullish(),
			EndDate: z.string().nullish(),
			Status: z.string().nullish(),
			CoverImageUrl: z.string().nullish(),
			QuestionsCount: numeric.nullish(),
			ResponsesCount: numeric.nullish(),
			CreatedDate: z.string().nullish(),
			UpdatedDate: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandSurveysGetOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
	StartDate: z.string().nullish(),
	EndDate: z.string().nullish(),
	Status: z.string().nullish(),
	CoverImageUrl: z.string().nullish(),
	QuestionsCount: numeric.nullish(),
	ResponsesCount: numeric.nullish(),
	CreatedDate: z.string().nullish(),
	UpdatedDate: z.string().nullish(),
	Questions: z
		.array(
			z.looseObject({
				Id: reference.nullish(),
				Question: z.string().nullish(),
				CustomFieldId: reference.nullish(),
				ResponseRequired: z.boolean().nullish(),
				ResponseEditable: z.boolean().nullish(),
				Rank: numeric.nullish(),
				CustomField: z
					.looseObject({
						Id: reference.nullish(),
						Name: z.string().nullish(),
						Description: z.string().nullish(),
						DisplayType: z.string().nullish(),
						Enumerations: z
							.array(
								z.looseObject({
									Id: reference.nullish(),
									Value: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const brandSurveysCreateOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
	StartDate: z.string().nullish(),
	EndDate: z.string().nullish(),
	Status: z.string().nullish(),
	CoverImageUrl: z.string().nullish(),
	QuestionsCount: numeric.nullish(),
	ResponsesCount: numeric.nullish(),
	CreatedDate: z.string().nullish(),
	UpdatedDate: z.string().nullish(),
	Questions: z
		.array(
			z.looseObject({
				Id: reference.nullish(),
				Question: z.string().nullish(),
				CustomFieldId: reference.nullish(),
				ResponseRequired: z.boolean().nullish(),
				ResponseEditable: z.boolean().nullish(),
				Rank: numeric.nullish(),
				CustomField: z
					.looseObject({
						Id: reference.nullish(),
						Name: z.string().nullish(),
						Description: z.string().nullish(),
						DisplayType: z.string().nullish(),
						Enumerations: z
							.array(
								z.looseObject({
									Id: reference.nullish(),
									Value: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const brandSurveysUpdateOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
	StartDate: z.string().nullish(),
	EndDate: z.string().nullish(),
	Status: z.string().nullish(),
	CoverImageUrl: z.string().nullish(),
	QuestionsCount: numeric.nullish(),
	ResponsesCount: numeric.nullish(),
	CreatedDate: z.string().nullish(),
	UpdatedDate: z.string().nullish(),
	Questions: z
		.array(
			z.looseObject({
				Id: reference.nullish(),
				Question: z.string().nullish(),
				CustomFieldId: reference.nullish(),
				ResponseRequired: z.boolean().nullish(),
				ResponseEditable: z.boolean().nullish(),
				Rank: numeric.nullish(),
				CustomField: z
					.looseObject({
						Id: reference.nullish(),
						Name: z.string().nullish(),
						Description: z.string().nullish(),
						DisplayType: z.string().nullish(),
						Enumerations: z
							.array(
								z.looseObject({
									Id: reference.nullish(),
									Value: z.string().nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const brandSurveysDeleteOutput = z.looseObject({
	Status: z.string().nullish(),
});
const brandSurveysListResponsesOutput = z.looseObject({
	Responses: z.array(
		z.looseObject({
			Id: reference.nullish(),
			QuestionId: reference.nullish(),
			Question: z.string().nullish(),
			PartnerId: reference.nullish(),
			PartnerName: z.string().nullish(),
			UserId: reference.nullish(),
			UserEmail: z.string().nullish(),
			ResponseValue: z.string().nullish(),
			ResponseDate: z.string().nullish(),
			CustomFieldId: reference.nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandSurveysSetCoverOutput = z.looseObject({
	Status: z.string().nullish(),
	Body: z
		.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			StartDate: z.string().nullish(),
			EndDate: z.string().nullish(),
			Status: z.string().nullish(),
			CoverImageUrl: z.string().nullish(),
			QuestionsCount: numeric.nullish(),
			ResponsesCount: numeric.nullish(),
			CreatedDate: z.string().nullish(),
			UpdatedDate: z.string().nullish(),
			Questions: z
				.array(
					z.looseObject({
						Id: reference.nullish(),
						Question: z.string().nullish(),
						CustomFieldId: reference.nullish(),
						ResponseRequired: z.boolean().nullish(),
						ResponseEditable: z.boolean().nullish(),
						Rank: numeric.nullish(),
						CustomField: z
							.looseObject({
								Id: reference.nullish(),
								Name: z.string().nullish(),
								Description: z.string().nullish(),
								DisplayType: z.string().nullish(),
								Enumerations: z
									.array(
										z.looseObject({
											Id: z.json().nullish(),
											Value: z.json().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const brandCustomFieldsListOutput = z.looseObject({
	CustomFields: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			DisplayType: z.string().nullish(),
			Enumerations: z
				.array(
					z.looseObject({
						Id: reference.nullish(),
						Value: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const brandCustomFieldsGetOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
	DisplayType: z.string().nullish(),
	Enumerations: z
		.array(
			z.looseObject({ Id: reference.nullish(), Value: z.string().nullish() }),
		)
		.nullish(),
});
const brandCustomFieldsCreateOutput = z.looseObject({
	Status: z.string().nullish(),
	Body: z
		.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			DisplayType: z.string().nullish(),
			Enumerations: z
				.array(
					z.looseObject({
						Id: reference.nullish(),
						Value: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const brandCustomFieldsUpdateOutput = z.looseObject({
	Status: z.string().nullish(),
});
const brandCustomFieldsDeleteOutput = z.looseObject({
	Status: z.string().nullish(),
});
const partnerProgramsListOutput = z.looseObject({
	Campaigns: z.array(
		z.looseObject({
			AdvertiserId: reference.nullish(),
			AdvertiserName: z.string().nullish(),
			AdvertiserUrl: z.string().nullish(),
			CampaignId: reference.nullish(),
			CampaignName: z.string().nullish(),
			CampaignUrl: z.string().nullish(),
			CampaignDescription: z.string().nullish(),
			Type: z.string().nullish(),
			ShippingRegions: z.array(z.string()).nullish(),
			CampaignLogoUri: z.string().nullish(),
			PublicTermsUri: z.string().nullish(),
			ContractStatus: z.string().nullish(),
			ContractUri: z.string().nullish(),
			TrackingLink: z.string().nullish(),
			HasStandDownPolicy: z.string().nullish(),
			AllowsDeeplinking: z.string().nullish(),
			DeeplinkDomains: z.array(z.string()).nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerProgramsGetOutput = z.looseObject({
	AdvertiserId: reference.nullish(),
	AdvertiserName: z.string().nullish(),
	AdvertiserUrl: z.string().nullish(),
	CampaignId: reference.nullish(),
	CampaignName: z.string().nullish(),
	CampaignUrl: z.string().nullish(),
	CampaignDescription: z.string().nullish(),
	Type: z.string().nullish(),
	ShippingRegions: z.array(z.string()).nullish(),
	CampaignLogoUri: z.string().nullish(),
	PublicTermsUri: z.string().nullish(),
	ContractStatus: z.string().nullish(),
	ContractUri: z.string().nullish(),
	TrackingLink: z.string().nullish(),
	HasStandDownPolicy: z.string().nullish(),
	AllowsDeeplinking: z.string().nullish(),
	DeeplinkDomains: z.array(z.string()).nullish(),
	Uri: z.string().nullish(),
});
const partnerProgramsGetLogoOutput = FileOutputSchema;
const partnerProgramsListStoresOutput = z.looseObject({
	Stores: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			NumberOfGroups: z.string().nullish(),
			DateLastUpdated: z.string().nullish(),
			StoreUri: z.string().nullish(),
			StoreAvatar: z.string().nullish(),
			StoreBanner: z.string().nullish(),
			Uri: z.string().nullish(),
			Groups: z
				.array(
					z.looseObject({
						Id: reference.nullish(),
						Name: z.string().nullish(),
						NumberOfProducts: z.string().nullish(),
						DateLastUpdated: z.string().nullish(),
						StartDate: z.string().nullish(),
						EndDate: z.string().nullish(),
						Status: z.string().nullish(),
						CatalogId: reference.nullish(),
						Uri: z.string().nullish(),
						ItemsUri: z.string().nullish(),
						GroupProductPreview: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerProgramsGetStoreOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	NumberOfGroups: z.string().nullish(),
	DateLastUpdated: z.string().nullish(),
	StoreUri: z.string().nullish(),
	StoreAvatar: z.string().nullish(),
	StoreBanner: z.string().nullish(),
	Uri: z.string().nullish(),
	Groups: z
		.array(
			z.looseObject({
				Id: reference.nullish(),
				Name: z.string().nullish(),
				NumberOfProducts: z.string().nullish(),
				DateLastUpdated: z.string().nullish(),
				StartDate: z.string().nullish(),
				EndDate: z.string().nullish(),
				Status: z.string().nullish(),
				CatalogId: reference.nullish(),
				Uri: z.string().nullish(),
				ItemsUri: z.string().nullish(),
				GroupProductPreview: z.string().nullish(),
			}),
		)
		.nullish(),
});
const partnerProgramsListStoreItemsOutput = z.looseObject({
	Items: z.array(
		z.looseObject({
			Id: reference.nullish(),
			CatalogId: reference.nullish(),
			CampaignId: reference.nullish(),
			CampaignName: z.string().nullish(),
			CatalogItemId: reference.nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			MultiPack: z.string().nullish(),
			Bullets: z.array(z.string()).nullish(),
			Labels: z.array(z.string()).nullish(),
			Manufacturer: z.string().nullish(),
			Url: z.string().nullish(),
			MobileUrl: z.string().nullish(),
			ImageUrl: z.string().nullish(),
			ProductBid: z.string().nullish(),
			AdditionalImageUrls: z.array(z.string()).nullish(),
			Promotions: z.array(z.string()).nullish(),
			CurrentPrice: z.string().nullish(),
			OriginalPrice: z.string().nullish(),
			DiscountPercentage: z.string().nullish(),
			Currency: z.string().nullish(),
			StockAvailability: z.string().nullish(),
			EstimatedShipDate: z.string().nullish(),
			LaunchDate: z.string().nullish(),
			ExpirationDate: z.string().nullish(),
			Gtin: z.string().nullish(),
			GtinType: z.string().nullish(),
			Asin: z.string().nullish(),
			Mpn: z.string().nullish(),
			ShippingRate: z.string().nullish(),
			ShippingWeight: z.string().nullish(),
			ShippingWeightUnit: z.string().nullish(),
			ShippingLength: z.string().nullish(),
			ShippingWidth: z.string().nullish(),
			ShippingHeight: z.string().nullish(),
			ShippingLengthUnit: z.string().nullish(),
			ShippingLabel: z.string().nullish(),
			Category: z.string().nullish(),
			SubCategory: z.string().nullish(),
			AdvertiserFormatCategories: z.array(z.string()).nullish(),
			OriginalFormatCategory: z.string().nullish(),
			OriginalFormatCategoryId: reference.nullish(),
			ParentName: z.string().nullish(),
			ParentSku: z.string().nullish(),
			IsParent: z.boolean().nullish(),
			ItemGroupId: reference.nullish(),
			Colors: z.array(z.string()).nullish(),
			Material: z.string().nullish(),
			Pattern: z.string().nullish(),
			Size: z.string().nullish(),
			SizeUnit: z.string().nullish(),
			Weight: z.string().nullish(),
			WeightUnit: z.string().nullish(),
			Condition: z.string().nullish(),
			AgeGroup: z.string().nullish(),
			AgeRangeMin: z.string().nullish(),
			AgeRangeMax: z.string().nullish(),
			AgeRangeUnit: z.string().nullish(),
			Gender: z.string().nullish(),
			Adult: z.string().nullish(),
			Text1: z.string().nullish(),
			Text2: z.string().nullish(),
			Text3: z.string().nullish(),
			Numeric1: z.string().nullish(),
			Numeric2: z.string().nullish(),
			Numeric3: z.string().nullish(),
			Money1: z.string().nullish(),
			Money2: z.string().nullish(),
			Money3: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerContractsListOutput = z.looseObject({
	Contracts: z.array(
		z.looseObject({
			Id: reference.nullish(),
			CampaignId: reference.nullish(),
			Status: z.string().nullish(),
			StartDate: z.string().nullish(),
			EndDate: z.string().nullish(),
			BrandSignatory: z.string().nullish(),
			BrandSignatoryDate: z.string().nullish(),
			PartnerSignatory: z.string().nullish(),
			PartnerSignatoryDate: z.string().nullish(),
			DateCreated: z.string().nullish(),
			DateLastUpdated: z.string().nullish(),
			Terms: z
				.looseObject({
					TemplateTermName: z.string().nullish(),
					Currency: z.string().nullish(),
					TemplateId: reference.nullish(),
					VersionId: reference.nullish(),
					Name: z.string().nullish(),
					Labels: z.array(z.string()).nullish(),
					EventPayouts: z
						.array(
							z.looseObject({
								EventTypeId: reference.nullish(),
								EventTypeName: z.string().nullish(),
								EventCategory: z.string().nullish(),
								DefaultPayoutRate: z.string().nullish(),
								PayoutLevel: z.string().nullish(),
								DefaultPayout: z.string().nullish(),
								PayoutGroups: z
									.array(
										z.looseObject({
											Id: z.json().nullish(),
											Rank: z.json().nullish(),
											Rules: z.json().nullish(),
											PayoutRate: z.json().nullish(),
											Payout: z.json().nullish(),
											Limits: z.json().nullish(),
										}),
									)
									.nullish(),
								PayoutRestrictions: z
									.array(
										z.looseObject({
											Id: z.json().nullish(),
											Rules: z.json().nullish(),
											ZeroPayoutHideReport: z.json().nullish(),
										}),
									)
									.nullish(),
								Limits: z
									.array(
										z.looseObject({
											Type: z.json().nullish(),
											Value: z.json().nullish(),
											LimitBy: z.json().nullish(),
											Period: z.json().nullish(),
											WeekendOverrideValue: z.json().nullish(),
										}),
									)
									.nullish(),
								PayoutAdjustments: z
									.array(
										z.looseObject({
											Id: z.json().nullish(),
											Rules: z.json().nullish(),
											Direction: z.json().nullish(),
											Rate: z.json().nullish(),
										}),
									)
									.nullish(),
								PerformanceBonus: z
									.looseObject({
										Type: z.string().nullish(),
										Basis: z.string().nullish(),
										Period: z.string().nullish(),
										Tiers: z.array(z.json()).nullish(),
									})
									.nullish(),
								Locking: z
									.looseObject({
										Basis: z.string().nullish(),
										Period: z.string().nullish(),
										MonthOffset: z.string().nullish(),
										DayOffset: z.string().nullish(),
									})
									.nullish(),
								PayoutScheduling: z
									.looseObject({
										Basis: z.string().nullish(),
										Period: z.string().nullish(),
									})
									.nullish(),
								CreditPolicy: z.string().nullish(),
								ValidReferrals: z
									.array(
										z.looseObject({
											Type: z.json().nullish(),
											Window: z.json().nullish(),
											WindowUnit: z.json().nullish(),
										}),
									)
									.nullish(),
							}),
						)
						.nullish(),
					SpecialTermsList: z
						.array(
							z.looseObject({
								TermsName: z.string().nullish(),
								TermsType: z.string().nullish(),
								TermsContent: z.string().nullish(),
							}),
						)
						.nullish(),
					ChangeNotificationPeriod: z.string().nullish(),
					ReturnPolicy: z.string().nullish(),
					MaxReturnPercentage: z.string().nullish(),
					CustomCreativePayer: z.string().nullish(),
					ActionLimit: z.string().nullish(),
					ActionLimitPeriod: z.string().nullish(),
					SpendLimit: z.string().nullish(),
					SpendLimitPeriod: z.string().nullish(),
					MinEarningPerClick: z.string().nullish(),
					ContractStartSlottingFee: z.string().nullish(),
				})
				.nullish(),
			HasCampaignTerms: z.boolean().nullish(),
			CampaignTerms: z
				.array(
					z.looseObject({
						Id: reference.nullish(),
						Name: z.string().nullish(),
						StartDate: z.string().nullish(),
						EndDate: z.string().nullish(),
						EventPayouts: z
							.array(
								z.looseObject({
									EventTypeId: reference.nullish(),
									PayoutLevel: z.string().nullish(),
									PayoutGroups: z.array(z.json()).nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			PdfUri: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerContractsGetOutput = z.looseObject({
	Id: reference.nullish(),
	CampaignId: reference.nullish(),
	Status: z.string().nullish(),
	StartDate: z.string().nullish(),
	EndDate: z.string().nullish(),
	BrandSignatory: z.string().nullish(),
	BrandSignatoryDate: z.string().nullish(),
	PartnerSignatory: z.string().nullish(),
	PartnerSignatoryDate: z.string().nullish(),
	DateCreated: z.string().nullish(),
	DateLastUpdated: z.string().nullish(),
	Terms: z
		.looseObject({
			TemplateTermName: z.string().nullish(),
			Currency: z.string().nullish(),
			TemplateId: reference.nullish(),
			VersionId: reference.nullish(),
			Name: z.string().nullish(),
			Labels: z.array(z.string()).nullish(),
			EventPayouts: z
				.array(
					z.looseObject({
						EventTypeId: reference.nullish(),
						EventTypeName: z.string().nullish(),
						EventCategory: z.string().nullish(),
						DefaultPayoutRate: z.string().nullish(),
						PayoutLevel: z.string().nullish(),
						DefaultPayout: z.string().nullish(),
						PayoutGroups: z
							.array(
								z.looseObject({
									Id: reference.nullish(),
									Rank: z.string().nullish(),
									Rules: z
										.array(
											z.looseObject({
												Variable: z.json().nullish(),
												Operator: z.json().nullish(),
												Values: z.json().nullish(),
											}),
										)
										.nullish(),
									PayoutRate: z.string().nullish(),
									Payout: z.string().nullish(),
									Limits: z
										.array(
											z.looseObject({
												Type: z.json().nullish(),
												Value: z.json().nullish(),
												LimitBy: z.json().nullish(),
												Period: z.json().nullish(),
												WeekendOverrideValue: z.json().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
						PayoutRestrictions: z
							.array(
								z.looseObject({
									Id: reference.nullish(),
									Rules: z
										.array(
											z.looseObject({
												Variable: z.json().nullish(),
												Operator: z.json().nullish(),
												Values: z.json().nullish(),
											}),
										)
										.nullish(),
									ZeroPayoutHideReport: z.string().nullish(),
								}),
							)
							.nullish(),
						Limits: z
							.array(
								z.looseObject({
									Type: z.string().nullish(),
									Value: z.string().nullish(),
									LimitBy: z.string().nullish(),
									Period: z.string().nullish(),
									WeekendOverrideValue: z.string().nullish(),
								}),
							)
							.nullish(),
						PayoutAdjustments: z
							.array(
								z.looseObject({
									Id: reference.nullish(),
									Rules: z
										.array(
											z.looseObject({
												Variable: z.json().nullish(),
												Operator: z.json().nullish(),
												Values: z.json().nullish(),
											}),
										)
										.nullish(),
									Direction: z.string().nullish(),
									Rate: z.string().nullish(),
								}),
							)
							.nullish(),
						PerformanceBonus: z
							.looseObject({
								Type: z.string().nullish(),
								Basis: z.string().nullish(),
								Period: z.string().nullish(),
								Tiers: z
									.array(
										z.looseObject({
											RevenueThreshold: z.string().nullish(),
											PayoutRate: z.string().nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
						Locking: z
							.looseObject({
								Basis: z.string().nullish(),
								Period: z.string().nullish(),
								MonthOffset: z.string().nullish(),
								DayOffset: z.string().nullish(),
							})
							.nullish(),
						PayoutScheduling: z
							.looseObject({
								Basis: z.string().nullish(),
								Period: z.string().nullish(),
							})
							.nullish(),
						CreditPolicy: z.string().nullish(),
						ValidReferrals: z
							.array(
								z.looseObject({
									Type: z.string().nullish(),
									Window: z.string().nullish(),
									WindowUnit: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			SpecialTermsList: z
				.array(
					z.looseObject({
						TermsName: z.string().nullish(),
						TermsType: z.string().nullish(),
						TermsContent: z.string().nullish(),
					}),
				)
				.nullish(),
			ChangeNotificationPeriod: z.string().nullish(),
			ReturnPolicy: z.string().nullish(),
			MaxReturnPercentage: z.string().nullish(),
			CustomCreativePayer: z.string().nullish(),
			ActionLimit: z.string().nullish(),
			ActionLimitPeriod: z.string().nullish(),
			SpendLimit: z.string().nullish(),
			SpendLimitPeriod: z.string().nullish(),
			MinEarningPerClick: z.string().nullish(),
			ContractStartSlottingFee: z.string().nullish(),
		})
		.nullish(),
	HasCampaignTerms: z.boolean().nullish(),
	CampaignTerms: z
		.array(
			z.looseObject({
				Id: reference.nullish(),
				Name: z.string().nullish(),
				StartDate: z.string().nullish(),
				EndDate: z.string().nullish(),
				EventPayouts: z
					.array(
						z.looseObject({
							EventTypeId: reference.nullish(),
							PayoutLevel: z.string().nullish(),
							PayoutGroups: z
								.array(
									z.looseObject({
										Id: reference.nullish(),
										Rank: z.string().nullish(),
										Rules: z.array(z.json()).nullish(),
										PayoutRate: z.string().nullish(),
										Payout: z.string().nullish(),
										Limits: z.array(z.json()).nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	PdfUri: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerActionsListOutput = z.looseObject({
	Actions: z.array(
		z.looseObject({
			Id: reference.nullish(),
			CampaignId: reference.nullish(),
			CampaignName: z.string().nullish(),
			ActionTrackerId: reference.nullish(),
			ActionTrackerName: z.string().nullish(),
			State: z.string().nullish(),
			AdId: reference.nullish(),
			Payout: z.string().nullish(),
			Amount: z.string().nullish(),
			Currency: z.string().nullish(),
			EventDate: z.string().nullish(),
			LockingDate: z.string().nullish(),
			Oid: z.string().nullish(),
			EventCode: z.string().nullish(),
			SharedId: reference.nullish(),
			SubId1: z.string().nullish(),
			SubId2: z.string().nullish(),
			SubId3: z.string().nullish(),
			DeltaPayout: z.string().nullish(),
			IntendedPayout: z.string().nullish(),
			DeltaAmount: z.string().nullish(),
			IntendedAmount: z.string().nullish(),
			ReferringDate: z.string().nullish(),
			CreationDate: z.string().nullish(),
			ClearedDate: z.string().nullish(),
			ReferringType: z.string().nullish(),
			ReferringDomain: z.string().nullish(),
			PromoCode: z.string().nullish(),
			CustomerArea: z.string().nullish(),
			CustomerCity: z.string().nullish(),
			CustomerRegion: z.string().nullish(),
			CustomerCountry: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerActionsGetOutput = z.looseObject({
	Id: reference.nullish(),
	CampaignId: reference.nullish(),
	CampaignName: z.string().nullish(),
	ActionTrackerId: reference.nullish(),
	ActionTrackerName: z.string().nullish(),
	State: z.string().nullish(),
	AdId: reference.nullish(),
	Payout: z.string().nullish(),
	Amount: z.string().nullish(),
	Currency: z.string().nullish(),
	EventDate: z.string().nullish(),
	LockingDate: z.string().nullish(),
	Oid: z.string().nullish(),
	EventCode: z.string().nullish(),
	SharedId: reference.nullish(),
	SubId1: z.string().nullish(),
	SubId2: z.string().nullish(),
	SubId3: z.string().nullish(),
	DeltaPayout: z.string().nullish(),
	IntendedPayout: z.string().nullish(),
	DeltaAmount: z.string().nullish(),
	IntendedAmount: z.string().nullish(),
	ReferringDate: z.string().nullish(),
	CreationDate: z.string().nullish(),
	ClearedDate: z.string().nullish(),
	ReferringType: z.string().nullish(),
	ReferringDomain: z.string().nullish(),
	PromoCode: z.string().nullish(),
	CustomerArea: z.string().nullish(),
	CustomerCity: z.string().nullish(),
	CustomerRegion: z.string().nullish(),
	CustomerCountry: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerActionsListItemsOutput = z.looseObject({
	ActionItems: z.array(
		z.looseObject({
			Sku: z.string().nullish(),
			ItemName: z.string().nullish(),
			Category: z.string().nullish(),
			Quantity: z.string().nullish(),
			SaleAmount: z.string().nullish(),
			SaleAmountCurrency: z.string().nullish(),
			Payout: z.string().nullish(),
			PayoutCurrency: z.string().nullish(),
			Rebate: z.string().nullish(),
			RebateCurrency: z.string().nullish(),
			AdjustmentDate: z.string().nullish(),
			AdjustmentReason: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerActionsGetItemOutput = z.looseObject({
	Sku: z.string().nullish(),
	ItemName: z.string().nullish(),
	Category: z.string().nullish(),
	Quantity: z.string().nullish(),
	SaleAmount: z.string().nullish(),
	SaleAmountCurrency: z.string().nullish(),
	Payout: z.string().nullish(),
	PayoutCurrency: z.string().nullish(),
	Rebate: z.string().nullish(),
	RebateCurrency: z.string().nullish(),
	AdjustmentDate: z.string().nullish(),
	AdjustmentReason: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerActionsListUpdatesOutput = z.looseObject({
	ActionUpdates: z.array(
		z.looseObject({
			Id: reference.nullish(),
			ActionId: reference.nullish(),
			CampaignId: reference.nullish(),
			ActionTrackerId: reference.nullish(),
			EventCode: z.string().nullish(),
			State: z.string().nullish(),
			StateDetail: z.string().nullish(),
			StateDetailDescription: z.string().nullish(),
			AdId: reference.nullish(),
			ReportingState: z.string().nullish(),
			DeltaPayout: z.string().nullish(),
			DeltaAmount: z.string().nullish(),
			Currency: z.string().nullish(),
			Category: z.string().nullish(),
			Sku: z.string().nullish(),
			Quantity: z.string().nullish(),
			CatalogName: z.string().nullish(),
			CatalogCategory: z.string().nullish(),
			CatalogDescription: z.string().nullish(),
			CatalogManufacturer: z.string().nullish(),
			CatalogOriginalFormatCategory: z.string().nullish(),
			CatalogSubCategory: z.string().nullish(),
			UpdateDate: z.string().nullish(),
			LockingDate: z.string().nullish(),
			ClearingDate: z.string().nullish(),
			ActionDate: z.string().nullish(),
			Oid: z.string().nullish(),
			SubId1: z.string().nullish(),
			SubId2: z.string().nullish(),
			SubId3: z.string().nullish(),
			PaystubId: reference.nullish(),
			ContractId: reference.nullish(),
			EventTypeId: reference.nullish(),
			EventTypeName: z.string().nullish(),
			PayoutLevel: z.string().nullish(),
			DefaultPayout: z.string().nullish(),
			DefaultPayoutCurrency: z.string().nullish(),
			SharedId: reference.nullish(),
			ActionUri: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerActionsGetUpdateOutput = z.looseObject({
	Id: reference.nullish(),
	ActionId: reference.nullish(),
	CampaignId: reference.nullish(),
	ActionTrackerId: reference.nullish(),
	EventCode: z.string().nullish(),
	State: z.string().nullish(),
	StateDetail: z.string().nullish(),
	StateDetailDescription: z.string().nullish(),
	AdId: reference.nullish(),
	ReportingState: z.string().nullish(),
	DeltaPayout: z.string().nullish(),
	DeltaAmount: z.string().nullish(),
	Currency: z.string().nullish(),
	Category: z.string().nullish(),
	Sku: z.string().nullish(),
	Quantity: z.string().nullish(),
	CatalogName: z.string().nullish(),
	CatalogCategory: z.string().nullish(),
	CatalogDescription: z.string().nullish(),
	CatalogManufacturer: z.string().nullish(),
	CatalogOriginalFormatCategory: z.string().nullish(),
	CatalogSubCategory: z.string().nullish(),
	UpdateDate: z.string().nullish(),
	LockingDate: z.string().nullish(),
	ClearingDate: z.string().nullish(),
	ActionDate: z.string().nullish(),
	Oid: z.string().nullish(),
	SubId1: z.string().nullish(),
	SubId2: z.string().nullish(),
	SubId3: z.string().nullish(),
	PaystubId: reference.nullish(),
	ContractId: reference.nullish(),
	EventTypeId: reference.nullish(),
	EventTypeName: z.string().nullish(),
	PayoutLevel: z.string().nullish(),
	DefaultPayout: z.string().nullish(),
	DefaultPayoutCurrency: z.string().nullish(),
	SharedId: reference.nullish(),
	ActionUri: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerInquiriesListOutput = z.looseObject({
	ActionInquiries: z.array(
		z.looseObject({
			Id: reference.nullish(),
			MediaPartnerInquiryId: reference.nullish(),
			CampaignId: reference.nullish(),
			CampaignName: z.string().nullish(),
			OrderId: reference.nullish(),
			TransactionDate: z.string().nullish(),
			TransactionAmount: numeric.nullish(),
			CustomerId: reference.nullish(),
			InquiryDate: z.string().nullish(),
			InquiryType: z.string().nullish(),
			ExpectedPayout: numeric.nullish(),
			ResolutionDeadlineDate: z.string().nullish(),
			Comments: z
				.array(
					z.looseObject({
						User: z.string().nullish(),
						Comment: z.string().nullish(),
						Date: z.string().nullish(),
					}),
				)
				.nullish(),
			InquiryNotes: z.string().nullish(),
			TrackingLink: z.string().nullish(),
			ActionId: reference.nullish(),
			ActionUri: z.string().nullish(),
			AutoApprovalDate: z.string().nullish(),
			ResolutionStatus: z.string().nullish(),
			RejectReason: z.string().nullish(),
			FinalPayout: numeric.nullish(),
			ResolutionDate: z.string().nullish(),
			CreationDate: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerInquiriesGetOutput = z.looseObject({
	Id: reference.nullish(),
	MediaPartnerInquiryId: reference.nullish(),
	CampaignId: reference.nullish(),
	CampaignName: z.string().nullish(),
	OrderId: reference.nullish(),
	TransactionDate: z.string().nullish(),
	TransactionAmount: numeric.nullish(),
	CustomerId: reference.nullish(),
	InquiryDate: z.string().nullish(),
	InquiryType: z.string().nullish(),
	ExpectedPayout: numeric.nullish(),
	ResolutionDeadlineDate: z.string().nullish(),
	Comments: z
		.array(
			z.looseObject({
				User: z.string().nullish(),
				Comment: z.string().nullish(),
				Date: z.string().nullish(),
			}),
		)
		.nullish(),
	InquiryNotes: z.string().nullish(),
	TrackingLink: z.string().nullish(),
	ActionId: reference.nullish(),
	ActionUri: z.string().nullish(),
	AutoApprovalDate: z.string().nullish(),
	ResolutionStatus: z.string().nullish(),
	RejectReason: z.string().nullish(),
	FinalPayout: numeric.nullish(),
	ResolutionDate: z.string().nullish(),
	CreationDate: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerInquiriesCreateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerConversionsSubmitOutput = z.looseObject({
	Status: z.string().nullish(),
	QueuedUri: z.string().nullish(),
	warnings: z
		.array(
			z.looseObject({
				field: z.string().nullish(),
				level: z.string().nullish(),
				message: z.string().nullish(),
			}),
		)
		.nullish(),
});
const partnerDealsListOutput = z.looseObject({
	Deals: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			Public: z.boolean().nullish(),
			CampaignId: reference.nullish(),
			State: z.string().nullish(),
			Type: z.string().nullish(),
			Scope: z.string().nullish(),
			Products: z
				.array(
					z.looseObject({
						ProductName: z.string().nullish(),
						ProductImageUrl: z.string().nullish(),
						ProductBeforePriceAmount: z.string().nullish(),
						ProductBeforePriceCurrency: z.string().nullish(),
						ProductAfterPriceAmount: z.string().nullish(),
						ProductAfterPriceCurrency: z.string().nullish(),
					}),
				)
				.nullish(),
			Categories: z.array(z.string()).nullish(),
			DiscountType: z.string().nullish(),
			DiscountAmount: z.string().nullish(),
			DiscountCurrency: z.string().nullish(),
			DiscountPercent: z.string().nullish(),
			DiscountMaximumPercent: z.string().nullish(),
			DiscountPercentRangeStart: z.string().nullish(),
			DiscountPercentRangeEnd: z.string().nullish(),
			Gift: z.string().nullish(),
			RebateAmount: z.string().nullish(),
			RebateCurrency: z.string().nullish(),
			DefaultPromoCode: z.string().nullish(),
			MinimumPurchaseAmount: z.string().nullish(),
			MinimumPurchaseAmountCurrency: z.string().nullish(),
			MaximumSavingsAmount: z.string().nullish(),
			MaximumSavingsCurrency: z.string().nullish(),
			BogoBuyQuantity: z.string().nullish(),
			BogoBuyScope: z.string().nullish(),
			BogoBuyName: z.string().nullish(),
			BogoBuyImageUrl: z.string().nullish(),
			BogoGetQuantity: z.string().nullish(),
			BogoGetScope: z.string().nullish(),
			BogoGetDiscountType: z.string().nullish(),
			BogoGetName: z.string().nullish(),
			BogoGetImageUrl: z.string().nullish(),
			BogoGetDiscountAmount: z.string().nullish(),
			BogoGetDiscountCurrency: z.string().nullish(),
			BogoGetDiscountPercent: z.string().nullish(),
			PurchaseLimitQuantity: z.string().nullish(),
			StartDate: z.string().nullish(),
			EndDate: z.string().nullish(),
			DateCreated: z.string().nullish(),
			DateLastUpdated: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerDealsGetOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
	Public: z.boolean().nullish(),
	CampaignId: reference.nullish(),
	State: z.string().nullish(),
	Type: z.string().nullish(),
	Scope: z.string().nullish(),
	Products: z
		.array(
			z.looseObject({
				ProductName: z.string().nullish(),
				ProductImageUrl: z.string().nullish(),
				ProductBeforePriceAmount: z.string().nullish(),
				ProductBeforePriceCurrency: z.string().nullish(),
				ProductAfterPriceAmount: z.string().nullish(),
				ProductAfterPriceCurrency: z.string().nullish(),
			}),
		)
		.nullish(),
	Categories: z.array(z.string()).nullish(),
	DiscountType: z.string().nullish(),
	DiscountAmount: z.string().nullish(),
	DiscountCurrency: z.string().nullish(),
	DiscountPercent: z.string().nullish(),
	DiscountMaximumPercent: z.string().nullish(),
	DiscountPercentRangeStart: z.string().nullish(),
	DiscountPercentRangeEnd: z.string().nullish(),
	Gift: z.string().nullish(),
	RebateAmount: z.string().nullish(),
	RebateCurrency: z.string().nullish(),
	DefaultPromoCode: z.string().nullish(),
	MinimumPurchaseAmount: z.string().nullish(),
	MinimumPurchaseAmountCurrency: z.string().nullish(),
	MaximumSavingsAmount: z.string().nullish(),
	MaximumSavingsCurrency: z.string().nullish(),
	BogoBuyQuantity: z.string().nullish(),
	BogoBuyScope: z.string().nullish(),
	BogoBuyName: z.string().nullish(),
	BogoBuyImageUrl: z.string().nullish(),
	BogoGetQuantity: z.string().nullish(),
	BogoGetScope: z.string().nullish(),
	BogoGetDiscountType: z.string().nullish(),
	BogoGetName: z.string().nullish(),
	BogoGetImageUrl: z.string().nullish(),
	BogoGetDiscountAmount: z.string().nullish(),
	BogoGetDiscountCurrency: z.string().nullish(),
	BogoGetDiscountPercent: z.string().nullish(),
	PurchaseLimitQuantity: z.string().nullish(),
	StartDate: z.string().nullish(),
	EndDate: z.string().nullish(),
	DateCreated: z.string().nullish(),
	DateLastUpdated: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerPromoCodesListOutput = z.looseObject({
	PromoCodes: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Code: z.string().nullish(),
			State: z.string().nullish(),
			Program: z
				.looseObject({
					Id: reference.nullish(),
					Name: z.string().nullish(),
					Uri: z.string().nullish(),
					LogoUri: z.string().nullish(),
				})
				.nullish(),
			Advertiser: z
				.looseObject({
					Id: reference.nullish(),
					Name: z.string().nullish(),
					Uri: z.string().nullish(),
					LogoUri: z.string().nullish(),
				})
				.nullish(),
			Deal: z
				.looseObject({
					Id: reference.nullish(),
					Name: z.string().nullish(),
					Uri: z.string().nullish(),
				})
				.nullish(),
			MatchMode: z.string().nullish(),
			CreditRule: z.string().nullish(),
			CreatedDate: z.string().nullish(),
			StartDate: z.string().nullish(),
			EndDate: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerPromoCodesGetOutput = z.looseObject({
	Id: reference.nullish(),
	Code: z.string().nullish(),
	State: z.string().nullish(),
	Program: z
		.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			Uri: z.string().nullish(),
			LogoUri: z.string().nullish(),
		})
		.nullish(),
	Advertiser: z
		.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			Uri: z.string().nullish(),
			LogoUri: z.string().nullish(),
		})
		.nullish(),
	Deal: z
		.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			Uri: z.string().nullish(),
		})
		.nullish(),
	MatchMode: z.string().nullish(),
	CreditRule: z.string().nullish(),
	CreatedDate: z.string().nullish(),
	StartDate: z.string().nullish(),
	EndDate: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerPromotionsListOutput = z.looseObject({
	Promotions: z.array(
		z.looseObject({
			AdvertiserId: reference.nullish(),
			AdvertiserName: z.string().nullish(),
			AdvertiserLocation: z.string().nullish(),
			PromotionFileId: reference.nullish(),
			PromotionIds: z.string().nullish(),
			PromotionTitle: z.string().nullish(),
			NumberOfProducts: numeric.nullish(),
			PromotionEffectiveDates: z.string().nullish(),
			GenericRedemptionCode: z.string().nullish(),
			PromotionItemsUri: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerPromotionsGetOutput = z.looseObject({
	AdvertiserId: reference.nullish(),
	AdvertiserName: z.string().nullish(),
	AdvertiserLocation: z.string().nullish(),
	PromotionFileId: reference.nullish(),
	PromotionIds: z.string().nullish(),
	PromotionTitle: z.string().nullish(),
	NumberOfProducts: numeric.nullish(),
	PromotionEffectiveDates: z.string().nullish(),
	GenericRedemptionCode: z.string().nullish(),
	PromotionItemsUri: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerTrackingLinksCreateOutput = z.looseObject({
	TrackingURL: z.string().nullish(),
});
const partnerCatalogsListOutput = z.looseObject({
	Catalogs: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Name: z.string().nullish(),
			Language: z.string().nullish(),
			AdvertiserId: reference.nullish(),
			AdvertiserName: z.string().nullish(),
			AdvertiserLocation: z.string().nullish(),
			CampaignId: reference.nullish(),
			CampaignName: z.string().nullish(),
			NumberOfItems: z.string().nullish(),
			DateLastUpdated: z.string().nullish(),
			Locations: z.array(z.string()).nullish(),
			Currency: z.string().nullish(),
			ServiceAreas: z.string().nullish(),
			FTPLocations: z.array(z.string()).nullish(),
			ItemsUri: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerCatalogsGetOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	Language: z.string().nullish(),
	AdvertiserId: reference.nullish(),
	AdvertiserName: z.string().nullish(),
	AdvertiserLocation: z.string().nullish(),
	CampaignId: reference.nullish(),
	CampaignName: z.string().nullish(),
	NumberOfItems: z.string().nullish(),
	DateLastUpdated: z.string().nullish(),
	Locations: z.array(z.string()).nullish(),
	Currency: z.string().nullish(),
	ServiceAreas: z.string().nullish(),
	FTPLocations: z.array(z.string()).nullish(),
	ItemsUri: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerCatalogsListItemsOutput = z.looseObject({
	Items: z.array(
		z.looseObject({
			Id: reference.nullish(),
			CatalogId: reference.nullish(),
			CampaignId: reference.nullish(),
			CampaignName: z.string().nullish(),
			CatalogItemId: reference.nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			MultiPack: z.string().nullish(),
			Bullets: z.array(z.string()).nullish(),
			Labels: z.array(z.string()).nullish(),
			Manufacturer: z.string().nullish(),
			Url: z.string().nullish(),
			MobileUrl: z.string().nullish(),
			ImageUrl: z.string().nullish(),
			ProductBid: z.string().nullish(),
			AdditionalImageUrls: z.array(z.string()).nullish(),
			Promotions: z
				.array(
					z.looseObject({
						AdvertiserId: reference.nullish(),
						AdvertiserName: z.string().nullish(),
						PromotionFileId: reference.nullish(),
						PromotionIds: z.string().nullish(),
						PromotionTitle: z.string().nullish(),
						GenericRedemptionCode: z.string().nullish(),
						PromotionEffectiveDates: z.string().nullish(),
						Uri: z.string().nullish(),
					}),
				)
				.nullish(),
			CurrentPrice: z.string().nullish(),
			OriginalPrice: z.string().nullish(),
			DiscountPercentage: z.string().nullish(),
			Currency: z.string().nullish(),
			StockAvailability: z.string().nullish(),
			EstimatedShipDate: z.string().nullish(),
			LaunchDate: z.string().nullish(),
			ExpirationDate: z.string().nullish(),
			Gtin: z.string().nullish(),
			GtinType: z.string().nullish(),
			Asin: z.string().nullish(),
			Mpn: z.string().nullish(),
			ShippingRate: z.string().nullish(),
			ShippingWeight: z.string().nullish(),
			ShippingWeightUnit: z.string().nullish(),
			ShippingLength: z.string().nullish(),
			ShippingWidth: z.string().nullish(),
			ShippingHeight: z.string().nullish(),
			ShippingLengthUnit: z.string().nullish(),
			ShippingLabel: z.string().nullish(),
			Category: z.string().nullish(),
			SubCategory: z.string().nullish(),
			AdvertiserFormatCategories: z.array(z.string()).nullish(),
			OriginalFormatCategory: z.string().nullish(),
			OriginalFormatCategoryId: reference.nullish(),
			ParentName: z.string().nullish(),
			ParentSku: z.string().nullish(),
			IsParent: z.boolean().nullish(),
			ItemGroupId: reference.nullish(),
			Colors: z.array(z.string()).nullish(),
			Material: z.string().nullish(),
			Pattern: z.string().nullish(),
			Size: z.string().nullish(),
			SizeUnit: z.string().nullish(),
			Weight: z.string().nullish(),
			WeightUnit: z.string().nullish(),
			Condition: z.string().nullish(),
			AgeGroup: z.string().nullish(),
			AgeRangeMin: z.string().nullish(),
			AgeRangeMax: z.string().nullish(),
			AgeRangeUnit: z.string().nullish(),
			Gender: z.string().nullish(),
			Adult: z.string().nullish(),
			Text1: z.string().nullish(),
			Text2: z.string().nullish(),
			Text3: z.string().nullish(),
			Numeric1: z.string().nullish(),
			Numeric2: z.string().nullish(),
			Numeric3: z.string().nullish(),
			Money1: z.string().nullish(),
			Money2: z.string().nullish(),
			Money3: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerCatalogsGetItemOutput = z.looseObject({
	Id: reference.nullish(),
	CatalogId: reference.nullish(),
	CampaignId: reference.nullish(),
	CampaignName: z.string().nullish(),
	CatalogItemId: reference.nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
	MultiPack: z.string().nullish(),
	Bullets: z.array(z.string()).nullish(),
	Labels: z.array(z.string()).nullish(),
	Manufacturer: z.string().nullish(),
	Url: z.string().nullish(),
	MobileUrl: z.string().nullish(),
	ImageUrl: z.string().nullish(),
	ProductBid: z.string().nullish(),
	AdditionalImageUrls: z.array(z.string()).nullish(),
	Promotions: z
		.array(
			z.looseObject({
				AdvertiserId: reference.nullish(),
				AdvertiserName: z.string().nullish(),
				PromotionFileId: reference.nullish(),
				PromotionIds: z.string().nullish(),
				PromotionTitle: z.string().nullish(),
				GenericRedemptionCode: z.string().nullish(),
				PromotionEffectiveDates: z.string().nullish(),
				Uri: z.string().nullish(),
			}),
		)
		.nullish(),
	CurrentPrice: z.string().nullish(),
	OriginalPrice: z.string().nullish(),
	DiscountPercentage: z.string().nullish(),
	Currency: z.string().nullish(),
	StockAvailability: z.string().nullish(),
	EstimatedShipDate: z.string().nullish(),
	LaunchDate: z.string().nullish(),
	ExpirationDate: z.string().nullish(),
	Gtin: z.string().nullish(),
	GtinType: z.string().nullish(),
	Asin: z.string().nullish(),
	Mpn: z.string().nullish(),
	ShippingRate: z.string().nullish(),
	ShippingWeight: z.string().nullish(),
	ShippingWeightUnit: z.string().nullish(),
	ShippingLength: z.string().nullish(),
	ShippingWidth: z.string().nullish(),
	ShippingHeight: z.string().nullish(),
	ShippingLengthUnit: z.string().nullish(),
	ShippingLabel: z.string().nullish(),
	Category: z.string().nullish(),
	SubCategory: z.string().nullish(),
	AdvertiserFormatCategories: z.array(z.string()).nullish(),
	OriginalFormatCategory: z.string().nullish(),
	OriginalFormatCategoryId: reference.nullish(),
	ParentName: z.string().nullish(),
	ParentSku: z.string().nullish(),
	IsParent: z.boolean().nullish(),
	ItemGroupId: reference.nullish(),
	Colors: z.array(z.string()).nullish(),
	Material: z.string().nullish(),
	Pattern: z.string().nullish(),
	Size: z.string().nullish(),
	SizeUnit: z.string().nullish(),
	Weight: z.string().nullish(),
	WeightUnit: z.string().nullish(),
	Condition: z.string().nullish(),
	AgeGroup: z.string().nullish(),
	AgeRangeMin: z.string().nullish(),
	AgeRangeMax: z.string().nullish(),
	AgeRangeUnit: z.string().nullish(),
	Gender: z.string().nullish(),
	Adult: z.string().nullish(),
	Text1: z.string().nullish(),
	Text2: z.string().nullish(),
	Text3: z.string().nullish(),
	Numeric1: z.string().nullish(),
	Numeric2: z.string().nullish(),
	Numeric3: z.string().nullish(),
	Money1: z.string().nullish(),
	Money2: z.string().nullish(),
	Money3: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerCatalogsSearchItemsOutput = z.looseObject({
	Items: z.array(
		z.looseObject({
			Id: reference.nullish(),
			CatalogId: reference.nullish(),
			CampaignId: reference.nullish(),
			CampaignName: z.string().nullish(),
			CatalogItemId: reference.nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			MultiPack: z.string().nullish(),
			Bullets: z.array(z.string()).nullish(),
			Labels: z.array(z.string()).nullish(),
			Manufacturer: z.string().nullish(),
			Url: z.string().nullish(),
			MobileUrl: z.string().nullish(),
			ImageUrl: z.string().nullish(),
			ProductBid: z.string().nullish(),
			AdditionalImageUrls: z.array(z.string()).nullish(),
			Promotions: z
				.array(
					z.looseObject({
						AdvertiserId: reference.nullish(),
						AdvertiserName: z.string().nullish(),
						PromotionFileId: reference.nullish(),
						PromotionIds: z.string().nullish(),
						PromotionTitle: z.string().nullish(),
						GenericRedemptionCode: z.string().nullish(),
						PromotionEffectiveDates: z.string().nullish(),
						Uri: z.string().nullish(),
					}),
				)
				.nullish(),
			CurrentPrice: z.string().nullish(),
			OriginalPrice: z.string().nullish(),
			DiscountPercentage: z.string().nullish(),
			Currency: z.string().nullish(),
			StockAvailability: z.string().nullish(),
			EstimatedShipDate: z.string().nullish(),
			LaunchDate: z.string().nullish(),
			ExpirationDate: z.string().nullish(),
			Gtin: z.string().nullish(),
			GtinType: z.string().nullish(),
			Asin: z.string().nullish(),
			Mpn: z.string().nullish(),
			ShippingRate: z.string().nullish(),
			ShippingWeight: z.string().nullish(),
			ShippingWeightUnit: z.string().nullish(),
			ShippingLength: z.string().nullish(),
			ShippingWidth: z.string().nullish(),
			ShippingHeight: z.string().nullish(),
			ShippingLengthUnit: z.string().nullish(),
			ShippingLabel: z.string().nullish(),
			Category: z.string().nullish(),
			SubCategory: z.string().nullish(),
			AdvertiserFormatCategories: z.array(z.string()).nullish(),
			OriginalFormatCategory: z.string().nullish(),
			OriginalFormatCategoryId: reference.nullish(),
			ParentName: z.string().nullish(),
			ParentSku: z.string().nullish(),
			IsParent: z.boolean().nullish(),
			ItemGroupId: reference.nullish(),
			Colors: z.array(z.string()).nullish(),
			Material: z.string().nullish(),
			Pattern: z.string().nullish(),
			Size: z.string().nullish(),
			SizeUnit: z.string().nullish(),
			Weight: z.string().nullish(),
			WeightUnit: z.string().nullish(),
			Condition: z.string().nullish(),
			AgeGroup: z.string().nullish(),
			AgeRangeMin: z.string().nullish(),
			AgeRangeMax: z.string().nullish(),
			AgeRangeUnit: z.string().nullish(),
			Gender: z.string().nullish(),
			Adult: z.string().nullish(),
			Text1: z.string().nullish(),
			Text2: z.string().nullish(),
			Text3: z.string().nullish(),
			Numeric1: z.string().nullish(),
			Numeric2: z.string().nullish(),
			Numeric3: z.string().nullish(),
			Money1: z.string().nullish(),
			Money2: z.string().nullish(),
			Money3: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerMarketplaceSearchOutput = z.looseObject({
	Results: z.array(
		z.looseObject({
			Id: reference.nullish(),
			GlobalIdentifiers: z.array(z.string()).nullish(),
			Name: z.string().nullish(),
			ImageUrl: z.string().nullish(),
			Category: z
				.looseObject({
					Path: z.string().nullish(),
					Name: z.string().nullish(),
					SearchUri: z.string().nullish(),
				})
				.nullish(),
			Labels: z.array(z.string()).nullish(),
			Manufacturer: z
				.looseObject({
					Name: z.string().nullish(),
					SearchUri: z.string().nullish(),
				})
				.nullish(),
			ContainsOfferInStock: z.boolean().nullish(),
			ContainsOfferOnSale: z.boolean().nullish(),
			ContainsOfferOnPromotion: z.boolean().nullish(),
			ContainsOfferPreQualified: z.boolean().nullish(),
			BestPrice: z.string().nullish(),
			Currency: z.string().nullish(),
			BestCommissionPercentage: z.string().nullish(),
			BestEarningsPerClick: z.string().nullish(),
			TotalCommission: z.string().nullish(),
			TotalSales: z.string().nullish(),
			TotalSalesVolume: z.string().nullish(),
			Offers: z
				.array(
					z.looseObject({
						RelationshipIndicator: z.string().nullish(),
						Program: z
							.looseObject({
								Id: reference.nullish(),
								Name: z.string().nullish(),
								LogoUri: z.string().nullish(),
								SearchUri: z.string().nullish(),
								AdvertiserId: reference.nullish(),
							})
							.nullish(),
						CatalogId: reference.nullish(),
						CatalogName: z.string().nullish(),
						CatalogItemId: reference.nullish(),
						Sku: z.string().nullish(),
						LastUpdated: z.string().nullish(),
						Url: z.string().nullish(),
						OriginalUrl: z.string().nullish(),
						RelationshipStatusUri: z.string().nullish(),
						ContractApplyUri: z.string().nullish(),
						AcceptContractUri: z.string().nullish(),
						GenerateShortUrlUri: z.string().nullish(),
						Name: z.string().nullish(),
						Description: z.string().nullish(),
						Labels: z.array(z.string()).nullish(),
						ImageUrl: z.string().nullish(),
						AdditionalImageUrls: z.array(z.string()).nullish(),
						CurrentPrice: z.string().nullish(),
						OriginalPrice: z.string().nullish(),
						Currency: z.string().nullish(),
						MinCommissionPercentage: z.string().nullish(),
						MaxCommissionPercentage: z.string().nullish(),
						ProgramConversionRatePercentage: z.string().nullish(),
						ProgramEarningsPerClick: z.string().nullish(),
						TotalCommission: z.string().nullish(),
						TotalSales: z.string().nullish(),
						TotalSalesVolume: z.string().nullish(),
						StockAvailability: z.string().nullish(),
						Promotions: z
							.array(
								z.looseObject({
									Id: reference.nullish(),
									Title: z.string().nullish(),
									StartDate: z.string().nullish(),
									EndDate: z.string().nullish(),
									RedemptionCode: z.string().nullish(),
								}),
							)
							.nullish(),
						Condition: z.string().nullish(),
					}),
				)
				.nullish(),
			Uri: z.string().nullish(),
			Score: z.string().nullish(),
		}),
	),
	Facets: z
		.array(
			z.looseObject({
				Label: z.string().nullish(),
				Type: z.string().nullish(),
				Results: z
					.array(
						z.looseObject({
							Label: z.string().nullish(),
							Active: z.boolean().nullish(),
							Uri: z.string().nullish(),
							Children: z.array(z.record(z.string(), z.json())).nullish(),
						}),
					)
					.nullish(),
				DeselectUri: z.string().nullish(),
				ShowingAll: z.boolean().nullish(),
			}),
		)
		.nullish(),
	Total: z.string().nullish(),
	Uri: z.string().nullish(),
	QueryTime: z.string().nullish(),
	FacetActive: z.boolean().nullish(),
	MaximumScrollableTotal: z.string().nullish(),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerClicksGetOutput = z.looseObject({
	Id: reference.nullish(),
	CampaignId: reference.nullish(),
	CampaignName: z.string().nullish(),
	ProfileId: reference.nullish(),
	IpAddress: z.string().nullish(),
	EventDate: z.string().nullish(),
	MediaId: reference.nullish(),
	MediaName: z.string().nullish(),
	AdId: reference.nullish(),
	AdName: z.string().nullish(),
	AdType: z.string().nullish(),
	ProductSku: z.string().nullish(),
	BrandRelated: z
		.array(
			z.looseObject({
				AdCampaign: z.string().nullish(),
				AdGroup: z.string().nullish(),
				Keyword: z.string().nullish(),
				MatchType: z.string().nullish(),
				Channel: z.string().nullish(),
			}),
		)
		.nullish(),
	DealName: z.string().nullish(),
	DealType: z.string().nullish(),
	DealScope: z.string().nullish(),
	CustomerArea: z.string().nullish(),
	CustomerCity: z.string().nullish(),
	CustomerRegion: z.string().nullish(),
	CustomerCountry: z.string().nullish(),
	DeviceType: z.string().nullish(),
	DeviceFamily: z.string().nullish(),
	Browser: z.string().nullish(),
	Os: z.string().nullish(),
	ReferringUrl: z.string().nullish(),
	ReferringDomain: z.string().nullish(),
	LandingPageUrl: z.string().nullish(),
	TrafficCategory: z.string().nullish(),
	TrafficSource: z.string().nullish(),
	BidKeyword: z.string().nullish(),
	SearchText: z.string().nullish(),
	SharedId: reference.nullish(),
	PartnerRelated: z
		.array(
			z.looseObject({
				SubId1: z.string().nullish(),
				SubId2: z.string().nullish(),
				SubId3: z.string().nullish(),
			}),
		)
		.nullish(),
	CpcBid: z.string().nullish(),
	Payout: z.string().nullish(),
	UniqueClick: z.boolean().nullish(),
});
const partnerClicksExportOutput = z.looseObject({
	Status: z.string().nullish(),
	QueuedUri: z.string().nullish(),
	ResultUri: z.string().nullish(),
	ReplayUri: z.string().nullish(),
});
const partnerExceptionListsGetOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	State: z.string().nullish(),
	CampaignId: reference.nullish(),
	Type: z.string().nullish(),
	CreatedDate: z.string().nullish(),
	DeactivationDate: z.string().nullish(),
	NumberOfItems: numeric.nullish(),
	ItemsUri: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerExceptionListsListItemsOutput = z.looseObject({
	ExceptionListItems: z.array(
		z.looseObject({
			Id: reference.nullish(),
			ListId: reference.nullish(),
			Name: z.string().nullish(),
			Value: z.string().nullish(),
			MatchMode: z.string().nullish(),
			CreatedDate: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerExceptionListsGetCodeListOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	State: z.string().nullish(),
	CampaignId: reference.nullish(),
	CreatedDate: z.string().nullish(),
	DeactivationDate: z.string().nullish(),
	NumberOfItems: z.string().nullish(),
	ItemsUri: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerExceptionListsListCodeItemsOutput = z.looseObject({
	PromoCodeExceptionListItems: z.array(
		z.looseObject({
			Id: reference.nullish(),
			ListId: reference.nullish(),
			Name: z.string().nullish(),
			Value: z.string().nullish(),
			MatchMode: z.string().nullish(),
			CreatedDate: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerInvoicesListOutput = z.looseObject({
	Invoices: z.array(
		z.looseObject({
			Id: reference.nullish(),
			CreatedDate: z.string().nullish(),
			RecipientId: reference.nullish(),
			RecipientName: z.string().nullish(),
			Currency: z.string().nullish(),
			TotalAmount: z.string().nullish(),
			TotalVatAmount: z.string().nullish(),
			LineItems: z
				.array(
					z.looseObject({
						CampaignId: reference.nullish(),
						CampaignName: z.string().nullish(),
						Description: z.string().nullish(),
						EventMonthYear: z.string().nullish(),
						Actions: z.string().nullish(),
						NetItemAmount: z.string().nullish(),
						VatItemAmount: z.string().nullish(),
						TotalItemAmount: z.string().nullish(),
						Status: z.string().nullish(),
						DueDate: z.string().nullish(),
						PaidDate: z.string().nullish(),
					}),
				)
				.nullish(),
			DetailedLineItems: z
				.array(
					z.looseObject({
						AccountId: reference.nullish(),
						Name: z.string().nullish(),
						ProgramId: reference.nullish(),
						ProgramName: z.string().nullish(),
						EventMonthYear: z.string().nullish(),
						ActionAmount: z.string().nullish(),
						OtherAmount: z.string().nullish(),
						TotalAmount: z.string().nullish(),
					}),
				)
				.nullish(),
			PDF: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerInvoicesGetOutput = z.looseObject({
	Id: reference.nullish(),
	CreatedDate: z.string().nullish(),
	RecipientId: reference.nullish(),
	RecipientName: z.string().nullish(),
	Currency: z.string().nullish(),
	TotalAmount: z.string().nullish(),
	TotalVatAmount: z.string().nullish(),
	LineItems: z
		.array(
			z.looseObject({
				CampaignId: reference.nullish(),
				CampaignName: z.string().nullish(),
				Description: z.string().nullish(),
				EventMonthYear: z.string().nullish(),
				Actions: z.string().nullish(),
				NetItemAmount: z.string().nullish(),
				VatItemAmount: z.string().nullish(),
				TotalItemAmount: z.string().nullish(),
				Status: z.string().nullish(),
				DueDate: z.string().nullish(),
				PaidDate: z.string().nullish(),
			}),
		)
		.nullish(),
	DetailedLineItems: z
		.array(
			z.looseObject({
				AccountId: reference.nullish(),
				Name: z.string().nullish(),
				ProgramId: reference.nullish(),
				ProgramName: z.string().nullish(),
				EventMonthYear: z.string().nullish(),
				ActionAmount: z.string().nullish(),
				OtherAmount: z.string().nullish(),
				TotalAmount: z.string().nullish(),
			}),
		)
		.nullish(),
	PDF: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerInvoicesDownloadOutput = FileOutputSchema;
const partnerTasksListOutput = z.looseObject({
	Tasks: z.array(
		z.looseObject({
			Id: reference.nullish(),
			Reference: z
				.looseObject({
					PartnerId: reference.nullish(),
					PartnerValue1: z.string().nullish(),
					PartnerValue2: z.string().nullish(),
					PartnerValue3: z.string().nullish(),
				})
				.nullish(),
			Details: z
				.looseObject({
					Summary: z.string().nullish(),
					Description: z.string().nullish(),
					Urgent: z.boolean().nullish(),
					State: z.string().nullish(),
					Type: z.string().nullish(),
					SubtypeId: reference.nullish(),
					SubtypeName: z.string().nullish(),
					ResolutionId: reference.nullish(),
					ResolutionName: z.string().nullish(),
				})
				.nullish(),
			Attachments: z
				.array(
					z.looseObject({
						Id: reference.nullish(),
						Filename: z.string().nullish(),
						Location: z.string().nullish(),
					}),
				)
				.nullish(),
			DueDate: z.string().nullish(),
			AssigneeUser: z
				.looseObject({
					Username: z.string().nullish(),
					EmailAddress: z.string().nullish(),
				})
				.nullish(),
			AssigneeAccount: z.string().nullish(),
			TotalActions: numeric.nullish(),
			Actions: z.array(z.json()).nullish(),
			TotalComments: numeric.nullish(),
			Comments: z
				.array(
					z.looseObject({
						Id: reference.nullish(),
						Comment: z.string().nullish(),
						Commenter: z.string().nullish(),
						Attachments: z
							.array(
								z.looseObject({
									Id: reference.nullish(),
									Filename: z.string().nullish(),
									Location: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			DateCreated: z.string().nullish(),
			DateLastUpdated: z.string().nullish(),
			CreatedBy: z
				.looseObject({
					Username: z.string().nullish(),
					EmailAddress: z.string().nullish(),
				})
				.nullish(),
			LastUpdatedBy: z
				.looseObject({
					Username: z.string().nullish(),
					EmailAddress: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerTasksGetOutput = z.looseObject({
	Id: reference.nullish(),
	Reference: z
		.looseObject({
			PartnerId: reference.nullish(),
			PartnerValue1: z.string().nullish(),
			PartnerValue2: z.string().nullish(),
			PartnerValue3: z.string().nullish(),
		})
		.nullish(),
	Details: z
		.looseObject({
			Summary: z.string().nullish(),
			Description: z.string().nullish(),
			Urgent: z.boolean().nullish(),
			State: z.string().nullish(),
			Type: z.string().nullish(),
			SubtypeId: reference.nullish(),
			SubtypeName: z.string().nullish(),
			ResolutionId: reference.nullish(),
			ResolutionName: z.string().nullish(),
		})
		.nullish(),
	Attachments: z
		.array(
			z.looseObject({
				Id: reference.nullish(),
				Filename: z.string().nullish(),
				Location: z.string().nullish(),
			}),
		)
		.nullish(),
	DueDate: z.string().nullish(),
	AssigneeUser: z
		.looseObject({
			Username: z.string().nullish(),
			EmailAddress: z.string().nullish(),
		})
		.nullish(),
	AssigneeAccount: z.string().nullish(),
	TotalActions: numeric.nullish(),
	Actions: z.array(z.json()).nullish(),
	TotalComments: numeric.nullish(),
	Comments: z
		.array(
			z.looseObject({
				Id: reference.nullish(),
				Comment: z.string().nullish(),
				Commenter: z.string().nullish(),
				Attachments: z
					.array(
						z.looseObject({
							Id: reference.nullish(),
							Filename: z.string().nullish(),
							Location: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	DateCreated: z.string().nullish(),
	DateLastUpdated: z.string().nullish(),
	CreatedBy: z
		.looseObject({
			Username: z.string().nullish(),
			EmailAddress: z.string().nullish(),
		})
		.nullish(),
	LastUpdatedBy: z
		.looseObject({
			Username: z.string().nullish(),
			EmailAddress: z.string().nullish(),
		})
		.nullish(),
});
const partnerPayoutsGetSettingsOutput = z.looseObject({
	PaymentMethod: z.string().nullish(),
	PaypalEmailAddress: z.string().nullish(),
	BankCountry: z.string().nullish(),
	BeneficiaryAccountName: z.string().nullish(),
	BeneficiaryClassification: z.string().nullish(),
	ClassificationCode: z.string().nullish(),
	BeneficiaryAlternativeName: z.string().nullish(),
	BeneficiaryTaxPayerId: reference.nullish(),
	BankAccountType: z.string().nullish(),
	BankAccountNumber: z.string().nullish(),
	SwiftCode: z.string().nullish(),
	RoutingCode: z.string().nullish(),
	VoCode: z.string().nullish(),
	AgencyCode: z.string().nullish(),
	BankAddress: z.string().nullish(),
	BankPostalCode: z.string().nullish(),
	BankCity: z.string().nullish(),
	BankState: z.string().nullish(),
	BranchCode: z.string().nullish(),
	BankName: z.string().nullish(),
	BranchName: z.string().nullish(),
	PaymentSchedulingType: z.string().nullish(),
	PaymentThreshold: z.string().nullish(),
	PaymentDay: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerPayoutsGetRequiredFieldsOutput = z.looseObject({
	BankCountry: z.string().nullish(),
	Currency: z.string().nullish(),
	PaymentMethods: z
		.record(
			z.string(),
			z.looseObject({ RequiredFields: z.array(z.string()).nullish() }),
		)
		.nullish(),
});
const partnerPayoutsSetScheduleOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerTaxDocumentsGetLatestOutput = z.looseObject({
	Id: reference.nullish(),
	UserId: reference.nullish(),
	Email: z.string().nullish(),
	Status: z.string().nullish(),
	EnvelopeId: reference.nullish(),
	Type: z.string().nullish(),
	SubmitDate: z.string().nullish(),
	UpdateDate: z.string().nullish(),
	Provider: z.string().nullish(),
	Uri: z.string().nullish(),
});
const partnerTaxDocumentsListOutput = z.looseObject({
	TaxDocuments: z.array(
		z.looseObject({
			Id: reference.nullish(),
			UserId: reference.nullish(),
			Email: z.string().nullish(),
			Status: z.string().nullish(),
			EnvelopeId: reference.nullish(),
			Type: z.string().nullish(),
			SubmitDate: z.string().nullish(),
			UpdateDate: z.string().nullish(),
			Provider: z.string().nullish(),
			Uri: z.string().nullish(),
		}),
	),
	'@page': z.string().nullish(),
	'@numpages': z.string().nullish(),
	'@pagesize': z.string().nullish(),
	'@total': z.string().nullish(),
	'@nextpageuri': z.string().nullish(),
});
const partnerTaxDocumentsGetOutput = z.looseObject({
	Id: reference.nullish(),
	UserId: reference.nullish(),
	Email: z.string().nullish(),
	Status: z.string().nullish(),
	EnvelopeId: reference.nullish(),
	Type: z.string().nullish(),
	SubmitDate: z.string().nullish(),
	UpdateDate: z.string().nullish(),
	Provider: z.string().nullish(),
	Uri: z.string().nullish(),
});
const agencyAccountGetOutput = z.looseObject({
	CompanyName: z.string().nullish(),
	Website: z.string().nullish(),
	PrimaryPhoneNumber: z.string().nullish(),
	PrimaryPhoneNumberCountry: z.string().nullish(),
	SecondaryPhoneNumber: z.string().nullish(),
	SecondaryPhoneNumberCountry: z.string().nullish(),
	MinimumContactRating: z.string().nullish(),
	Timezone: z.string().nullish(),
	Currency: z.string().nullish(),
	RegisteredForIndirectTax: z.string().nullish(),
	IndirectTaxNumber: z.string().nullish(),
	OrganizationType: z.string().nullish(),
	EinSsnForeignTaxId: reference.nullish(),
	CorporateAddress: z
		.looseObject({
			AddressLine1: z.string().nullish(),
			AddressLine2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			PostalCode: z.string().nullish(),
			Country: z.string().nullish(),
		})
		.nullish(),
	BillingAddress: z
		.looseObject({
			AddressLine1: z.string().nullish(),
			AddressLine2: z.string().nullish(),
			City: z.string().nullish(),
			State: z.string().nullish(),
			PostalCode: z.string().nullish(),
			Country: z.string().nullish(),
		})
		.nullish(),
	FinancialContact: z
		.looseObject({
			UserId: reference.nullish(),
			Name: z.string().nullish(),
			Email: z.string().nullish(),
			WorkPhoneNumber: z.string().nullish(),
			WorkPhoneNumberCountry: z.string().nullish(),
			CellPhoneNumber: z.string().nullish(),
			CellPhoneNumberCountry: z.string().nullish(),
		})
		.nullish(),
	TechnicalContact: z
		.looseObject({
			UserId: reference.nullish(),
			Name: z.string().nullish(),
			Email: z.string().nullish(),
			WorkPhoneNumber: z.string().nullish(),
			WorkPhoneNumberCountry: z.string().nullish(),
			CellPhoneNumber: z.string().nullish(),
			CellPhoneNumberCountry: z.string().nullish(),
		})
		.nullish(),
	SecurityContact: z
		.looseObject({
			UserId: reference.nullish(),
			Name: z.string().nullish(),
			Email: z.string().nullish(),
			WorkPhoneNumber: z.string().nullish(),
			WorkPhoneNumberCountry: z.string().nullish(),
			CellPhoneNumber: z.string().nullish(),
			CellPhoneNumberCountry: z.string().nullish(),
		})
		.nullish(),
	CommercialContact: z
		.looseObject({
			UserId: reference.nullish(),
			Name: z.string().nullish(),
			Email: z.string().nullish(),
			WorkPhoneNumber: z.string().nullish(),
			WorkPhoneNumberCountry: z.string().nullish(),
			CellPhoneNumber: z.string().nullish(),
			CellPhoneNumberCountry: z.string().nullish(),
		})
		.nullish(),
	Uri: z.string().nullish(),
});
const agencyAccountUpdateOutput = z.looseObject({
	Status: z.string().nullish(),
	Uri: z.string().nullish(),
});
const agencyBrandsListOutput = z.array(
	z.looseObject({
		Id: reference.nullish(),
		Name: z.string().nullish(),
		Description: z.string().nullish(),
		State: z.string().nullish(),
		Website: z.string().nullish(),
		AddressLine1: z.string().nullish(),
		AddressLine2: z.string().nullish(),
		City: z.string().nullish(),
		CountryState: z.string().nullish(),
		PostalCode: z.string().nullish(),
		Country: z.string().nullish(),
		IndirectTaxJurisdiction: z.string().nullish(),
		VatRegistered: z.string().nullish(),
		OrganizationType: z.string().nullish(),
		TaxId: reference.nullish(),
		IndirectTaxNumber: z.string().nullish(),
		Timezone: z.string().nullish(),
		Currency: z.string().nullish(),
		PhoneNumber: z.string().nullish(),
		DateCreated: z.string().nullish(),
		FinancialSetup: z.string().nullish(),
		AgencyOfRecord: z.string().nullish(),
		RestAccountURL: z.string().nullish(),
		Uri: z.string().nullish(),
		AccountManager: z.string().nullish(),
	}),
);
const agencyBrandsGetOutput = z.looseObject({
	Id: reference.nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
	State: z.string().nullish(),
	Website: z.string().nullish(),
	AddressLine1: z.string().nullish(),
	AddressLine2: z.string().nullish(),
	City: z.string().nullish(),
	CountryState: z.string().nullish(),
	PostalCode: z.string().nullish(),
	Country: z.string().nullish(),
	IndirectTaxJurisdiction: z.string().nullish(),
	VatRegistered: z.string().nullish(),
	OrganizationType: z.string().nullish(),
	TaxId: reference.nullish(),
	IndirectTaxNumber: z.string().nullish(),
	Timezone: z.string().nullish(),
	Currency: z.string().nullish(),
	PhoneNumber: z.string().nullish(),
	DateCreated: z.string().nullish(),
	FinancialSetup: z.string().nullish(),
	AgencyOfRecord: z.string().nullish(),
	RestAccountURL: z.string().nullish(),
	Uri: z.string().nullish(),
	AccountManager: z.string().nullish(),
});
const agencyComplianceSubmitOutput = z.looseObject({
	Status: z.string().nullish(),
	QueuedUri: z.string().nullish(),
});
const agencyComplianceGetStatusOutput = z.looseObject({
	JobId: reference.nullish(),
	Status: z.string().nullish(),
	Source: z.string().nullish(),
	Type: z.string().nullish(),
	StartDate: z.string().nullish(),
	EndDate: z.string().nullish(),
	Success: numeric.nullish(),
	PartialSuccess: numeric.nullish(),
	Error: numeric.nullish(),
	ResponseUri: z.string().nullish(),
});
const agencyComplianceGetResultsOutput = z.union([
	z.array(z.record(z.string(), z.json())),
	z.record(z.string(), z.json()),
]);
const jobsListOutput = z.union([
	z.looseObject({ Jobs: z.array(job), ...paging }),
	z.array(job),
]);
const jobsGetOutput = job;
const jobsDownloadOutput = FileOutputSchema;
const jobsRerunOutput = job;
const reportsListOutput = z.union([
	z.looseObject({ Reports: z.array(report), ...paging }),
	z.array(report),
]);
const reportsDescribeOutput = z.looseObject({
	Id: z.string().nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
	Filters: z.array(
		z.looseObject({
			Name: z.string(),
			DataType: z.string().nullish(),
			Format: z.string().nullish(),
		}),
	),
	Attributes: z.array(
		z.looseObject({
			Name: z.string(),
			DataType: z.string().nullish(),
			Description: z.string().nullish(),
		}),
	),
});
const reportsRunOutput = z.union([
	z.looseObject({ Records: z.array(row), ...paging }),
	z.array(row),
]);
const reportsExportOutput = z.looseObject({
	Status: z.string(),
	QueuedUri: z.string().describe('The last part is the ID of the job.'),
	ResultUri: z.string().nullish(),
	ReplayUri: z.string().nullish(),
	Message: z.string().nullish(),
});
export const impactEndpointOutputSchemas: {
	'brandAccount.get': typeof brandAccountGetOutput;
	'brandAccount.update': typeof brandAccountUpdateOutput;
	'brandAccount.listLegalEntities': typeof brandAccountListLegalEntitiesOutput;
	'brandAccount.getLegalEntity': typeof brandAccountGetLegalEntityOutput;
	'brandPrograms.list': typeof brandProgramsListOutput;
	'brandPrograms.get': typeof brandProgramsGetOutput;
	'brandPrograms.listUnsubscribed': typeof brandProgramsListUnsubscribedOutput;
	'brandPrograms.unsubscribeContact': typeof brandProgramsUnsubscribeContactOutput;
	'brandPrograms.listRoutingRules': typeof brandProgramsListRoutingRulesOutput;
	'brandPrograms.getRoutingRule': typeof brandProgramsGetRoutingRuleOutput;
	'brandPartners.list': typeof brandPartnersListOutput;
	'brandPartners.get': typeof brandPartnersGetOutput;
	'brandPartners.create': typeof brandPartnersCreateOutput;
	'brandPartners.updateValues': typeof brandPartnersUpdateValuesOutput;
	'brandGroups.list': typeof brandGroupsListOutput;
	'brandGroups.get': typeof brandGroupsGetOutput;
	'brandGroups.create': typeof brandGroupsCreateOutput;
	'brandGroups.update': typeof brandGroupsUpdateOutput;
	'brandGroups.delete': typeof brandGroupsDeleteOutput;
	'brandContracts.list': typeof brandContractsListOutput;
	'brandContracts.get': typeof brandContractsGetOutput;
	'brandContracts.accept': typeof brandContractsAcceptOutput;
	'brandContracts.decline': typeof brandContractsDeclineOutput;
	'brandContacts.list': typeof brandContactsListOutput;
	'brandContacts.get': typeof brandContactsGetOutput;
	'brandContacts.create': typeof brandContactsCreateOutput;
	'brandContacts.update': typeof brandContactsUpdateOutput;
	'brandContacts.delete': typeof brandContactsDeleteOutput;
	'brandNotes.list': typeof brandNotesListOutput;
	'brandNotes.get': typeof brandNotesGetOutput;
	'brandNotes.create': typeof brandNotesCreateOutput;
	'brandNotes.update': typeof brandNotesUpdateOutput;
	'brandNotes.delete': typeof brandNotesDeleteOutput;
	'brandActions.list': typeof brandActionsListOutput;
	'brandActions.get': typeof brandActionsGetOutput;
	'brandActions.listItems': typeof brandActionsListItemsOutput;
	'brandActions.getItem': typeof brandActionsGetItemOutput;
	'brandActions.listUpdates': typeof brandActionsListUpdatesOutput;
	'brandActions.getUpdate': typeof brandActionsGetUpdateOutput;
	'brandActions.update': typeof brandActionsUpdateOutput;
	'brandActions.reverse': typeof brandActionsReverseOutput;
	'brandConversions.submit': typeof brandConversionsSubmitOutput;
	'brandInquiries.list': typeof brandInquiriesListOutput;
	'brandInquiries.get': typeof brandInquiriesGetOutput;
	'brandInquiries.resolve': typeof brandInquiriesResolveOutput;
	'brandSubmissions.list': typeof brandSubmissionsListOutput;
	'brandSubmissions.get': typeof brandSubmissionsGetOutput;
	'brandSubmissions.listFiles': typeof brandSubmissionsListFilesOutput;
	'brandSubmissions.getFile': typeof brandSubmissionsGetFileOutput;
	'brandSubmissions.listFileErrors': typeof brandSubmissionsListFileErrorsOutput;
	'brandAds.list': typeof brandAdsListOutput;
	'brandAds.get': typeof brandAdsGetOutput;
	'brandAds.create': typeof brandAdsCreateOutput;
	'brandAds.update': typeof brandAdsUpdateOutput;
	'brandDeals.list': typeof brandDealsListOutput;
	'brandDeals.get': typeof brandDealsGetOutput;
	'brandDeals.create': typeof brandDealsCreateOutput;
	'brandDeals.update': typeof brandDealsUpdateOutput;
	'brandDeals.delete': typeof brandDealsDeleteOutput;
	'brandPromoCodes.list': typeof brandPromoCodesListOutput;
	'brandPromoCodes.get': typeof brandPromoCodesGetOutput;
	'brandPromoCodes.create': typeof brandPromoCodesCreateOutput;
	'brandPromoCodes.expire': typeof brandPromoCodesExpireOutput;
	'brandCodeRequests.list': typeof brandCodeRequestsListOutput;
	'brandCodeRequests.get': typeof brandCodeRequestsGetOutput;
	'brandCodeRequests.approve': typeof brandCodeRequestsApproveOutput;
	'brandCodeRequests.reject': typeof brandCodeRequestsRejectOutput;
	'brandTrackingLinks.create': typeof brandTrackingLinksCreateOutput;
	'brandClicks.get': typeof brandClicksGetOutput;
	'brandClicks.export': typeof brandClicksExportOutput;
	'brandInvoices.list': typeof brandInvoicesListOutput;
	'brandInvoices.get': typeof brandInvoicesGetOutput;
	'brandInvoices.download': typeof brandInvoicesDownloadOutput;
	'brandCatalogs.list': typeof brandCatalogsListOutput;
	'brandCatalogs.get': typeof brandCatalogsGetOutput;
	'brandCatalogs.upload': typeof brandCatalogsUploadOutput;
	'brandCatalogs.setPull': typeof brandCatalogsSetPullOutput;
	'brandCatalogItems.list': typeof brandCatalogItemsListOutput;
	'brandCatalogItems.get': typeof brandCatalogItemsGetOutput;
	'brandCatalogItems.create': typeof brandCatalogItemsCreateOutput;
	'brandCatalogItems.update': typeof brandCatalogItemsUpdateOutput;
	'brandCatalogItems.updateMany': typeof brandCatalogItemsUpdateManyOutput;
	'brandCatalogItems.delete': typeof brandCatalogItemsDeleteOutput;
	'brandExceptionLists.list': typeof brandExceptionListsListOutput;
	'brandExceptionLists.get': typeof brandExceptionListsGetOutput;
	'brandExceptionLists.create': typeof brandExceptionListsCreateOutput;
	'brandExceptionLists.update': typeof brandExceptionListsUpdateOutput;
	'brandExceptionLists.listItems': typeof brandExceptionListsListItemsOutput;
	'brandExceptionLists.getItem': typeof brandExceptionListsGetItemOutput;
	'brandExceptionLists.addItem': typeof brandExceptionListsAddItemOutput;
	'brandExceptionLists.deleteItem': typeof brandExceptionListsDeleteItemOutput;
	'brandExceptionLists.deleteAllItems': typeof brandExceptionListsDeleteAllItemsOutput;
	'brandExceptionLists.replaceItems': typeof brandExceptionListsReplaceItemsOutput;
	'brandGeneralLists.list': typeof brandGeneralListsListOutput;
	'brandGeneralLists.get': typeof brandGeneralListsGetOutput;
	'brandGeneralLists.create': typeof brandGeneralListsCreateOutput;
	'brandGeneralLists.update': typeof brandGeneralListsUpdateOutput;
	'brandGeneralLists.listItems': typeof brandGeneralListsListItemsOutput;
	'brandGeneralLists.getItem': typeof brandGeneralListsGetItemOutput;
	'brandGeneralLists.addItem': typeof brandGeneralListsAddItemOutput;
	'brandGeneralLists.deleteItem': typeof brandGeneralListsDeleteItemOutput;
	'brandGeneralLists.deleteAllItems': typeof brandGeneralListsDeleteAllItemsOutput;
	'brandGeneralLists.replaceItems': typeof brandGeneralListsReplaceItemsOutput;
	'brandCodeLists.get': typeof brandCodeListsGetOutput;
	'brandCodeLists.create': typeof brandCodeListsCreateOutput;
	'brandCodeLists.update': typeof brandCodeListsUpdateOutput;
	'brandCodeLists.listItems': typeof brandCodeListsListItemsOutput;
	'brandCodeLists.getItem': typeof brandCodeListsGetItemOutput;
	'brandCodeLists.addItem': typeof brandCodeListsAddItemOutput;
	'brandCodeLists.deleteItem': typeof brandCodeListsDeleteItemOutput;
	'brandCodeLists.deleteAllItems': typeof brandCodeListsDeleteAllItemsOutput;
	'brandSurveys.list': typeof brandSurveysListOutput;
	'brandSurveys.get': typeof brandSurveysGetOutput;
	'brandSurveys.create': typeof brandSurveysCreateOutput;
	'brandSurveys.update': typeof brandSurveysUpdateOutput;
	'brandSurveys.delete': typeof brandSurveysDeleteOutput;
	'brandSurveys.listResponses': typeof brandSurveysListResponsesOutput;
	'brandSurveys.setCover': typeof brandSurveysSetCoverOutput;
	'brandCustomFields.list': typeof brandCustomFieldsListOutput;
	'brandCustomFields.get': typeof brandCustomFieldsGetOutput;
	'brandCustomFields.create': typeof brandCustomFieldsCreateOutput;
	'brandCustomFields.update': typeof brandCustomFieldsUpdateOutput;
	'brandCustomFields.delete': typeof brandCustomFieldsDeleteOutput;
	'partnerPrograms.list': typeof partnerProgramsListOutput;
	'partnerPrograms.get': typeof partnerProgramsGetOutput;
	'partnerPrograms.getLogo': typeof partnerProgramsGetLogoOutput;
	'partnerPrograms.listStores': typeof partnerProgramsListStoresOutput;
	'partnerPrograms.getStore': typeof partnerProgramsGetStoreOutput;
	'partnerPrograms.listStoreItems': typeof partnerProgramsListStoreItemsOutput;
	'partnerContracts.list': typeof partnerContractsListOutput;
	'partnerContracts.get': typeof partnerContractsGetOutput;
	'partnerActions.list': typeof partnerActionsListOutput;
	'partnerActions.get': typeof partnerActionsGetOutput;
	'partnerActions.listItems': typeof partnerActionsListItemsOutput;
	'partnerActions.getItem': typeof partnerActionsGetItemOutput;
	'partnerActions.listUpdates': typeof partnerActionsListUpdatesOutput;
	'partnerActions.getUpdate': typeof partnerActionsGetUpdateOutput;
	'partnerInquiries.list': typeof partnerInquiriesListOutput;
	'partnerInquiries.get': typeof partnerInquiriesGetOutput;
	'partnerInquiries.create': typeof partnerInquiriesCreateOutput;
	'partnerConversions.submit': typeof partnerConversionsSubmitOutput;
	'partnerDeals.list': typeof partnerDealsListOutput;
	'partnerDeals.get': typeof partnerDealsGetOutput;
	'partnerPromoCodes.list': typeof partnerPromoCodesListOutput;
	'partnerPromoCodes.get': typeof partnerPromoCodesGetOutput;
	'partnerPromotions.list': typeof partnerPromotionsListOutput;
	'partnerPromotions.get': typeof partnerPromotionsGetOutput;
	'partnerTrackingLinks.create': typeof partnerTrackingLinksCreateOutput;
	'partnerCatalogs.list': typeof partnerCatalogsListOutput;
	'partnerCatalogs.get': typeof partnerCatalogsGetOutput;
	'partnerCatalogs.listItems': typeof partnerCatalogsListItemsOutput;
	'partnerCatalogs.getItem': typeof partnerCatalogsGetItemOutput;
	'partnerCatalogs.searchItems': typeof partnerCatalogsSearchItemsOutput;
	'partnerMarketplace.search': typeof partnerMarketplaceSearchOutput;
	'partnerClicks.get': typeof partnerClicksGetOutput;
	'partnerClicks.export': typeof partnerClicksExportOutput;
	'partnerExceptionLists.get': typeof partnerExceptionListsGetOutput;
	'partnerExceptionLists.listItems': typeof partnerExceptionListsListItemsOutput;
	'partnerExceptionLists.getCodeList': typeof partnerExceptionListsGetCodeListOutput;
	'partnerExceptionLists.listCodeItems': typeof partnerExceptionListsListCodeItemsOutput;
	'partnerInvoices.list': typeof partnerInvoicesListOutput;
	'partnerInvoices.get': typeof partnerInvoicesGetOutput;
	'partnerInvoices.download': typeof partnerInvoicesDownloadOutput;
	'partnerTasks.list': typeof partnerTasksListOutput;
	'partnerTasks.get': typeof partnerTasksGetOutput;
	'partnerPayouts.getSettings': typeof partnerPayoutsGetSettingsOutput;
	'partnerPayouts.getRequiredFields': typeof partnerPayoutsGetRequiredFieldsOutput;
	'partnerPayouts.setSchedule': typeof partnerPayoutsSetScheduleOutput;
	'partnerTaxDocuments.getLatest': typeof partnerTaxDocumentsGetLatestOutput;
	'partnerTaxDocuments.list': typeof partnerTaxDocumentsListOutput;
	'partnerTaxDocuments.get': typeof partnerTaxDocumentsGetOutput;
	'agencyAccount.get': typeof agencyAccountGetOutput;
	'agencyAccount.update': typeof agencyAccountUpdateOutput;
	'agencyBrands.list': typeof agencyBrandsListOutput;
	'agencyBrands.get': typeof agencyBrandsGetOutput;
	'agencyCompliance.submit': typeof agencyComplianceSubmitOutput;
	'agencyCompliance.getStatus': typeof agencyComplianceGetStatusOutput;
	'agencyCompliance.getResults': typeof agencyComplianceGetResultsOutput;
	'jobs.list': typeof jobsListOutput;
	'jobs.get': typeof jobsGetOutput;
	'jobs.download': typeof jobsDownloadOutput;
	'jobs.rerun': typeof jobsRerunOutput;
	'reports.list': typeof reportsListOutput;
	'reports.describe': typeof reportsDescribeOutput;
	'reports.run': typeof reportsRunOutput;
	'reports.export': typeof reportsExportOutput;
} = {
	'brandAccount.get': brandAccountGetOutput,
	'brandAccount.update': brandAccountUpdateOutput,
	'brandAccount.listLegalEntities': brandAccountListLegalEntitiesOutput,
	'brandAccount.getLegalEntity': brandAccountGetLegalEntityOutput,
	'brandPrograms.list': brandProgramsListOutput,
	'brandPrograms.get': brandProgramsGetOutput,
	'brandPrograms.listUnsubscribed': brandProgramsListUnsubscribedOutput,
	'brandPrograms.unsubscribeContact': brandProgramsUnsubscribeContactOutput,
	'brandPrograms.listRoutingRules': brandProgramsListRoutingRulesOutput,
	'brandPrograms.getRoutingRule': brandProgramsGetRoutingRuleOutput,
	'brandPartners.list': brandPartnersListOutput,
	'brandPartners.get': brandPartnersGetOutput,
	'brandPartners.create': brandPartnersCreateOutput,
	'brandPartners.updateValues': brandPartnersUpdateValuesOutput,
	'brandGroups.list': brandGroupsListOutput,
	'brandGroups.get': brandGroupsGetOutput,
	'brandGroups.create': brandGroupsCreateOutput,
	'brandGroups.update': brandGroupsUpdateOutput,
	'brandGroups.delete': brandGroupsDeleteOutput,
	'brandContracts.list': brandContractsListOutput,
	'brandContracts.get': brandContractsGetOutput,
	'brandContracts.accept': brandContractsAcceptOutput,
	'brandContracts.decline': brandContractsDeclineOutput,
	'brandContacts.list': brandContactsListOutput,
	'brandContacts.get': brandContactsGetOutput,
	'brandContacts.create': brandContactsCreateOutput,
	'brandContacts.update': brandContactsUpdateOutput,
	'brandContacts.delete': brandContactsDeleteOutput,
	'brandNotes.list': brandNotesListOutput,
	'brandNotes.get': brandNotesGetOutput,
	'brandNotes.create': brandNotesCreateOutput,
	'brandNotes.update': brandNotesUpdateOutput,
	'brandNotes.delete': brandNotesDeleteOutput,
	'brandActions.list': brandActionsListOutput,
	'brandActions.get': brandActionsGetOutput,
	'brandActions.listItems': brandActionsListItemsOutput,
	'brandActions.getItem': brandActionsGetItemOutput,
	'brandActions.listUpdates': brandActionsListUpdatesOutput,
	'brandActions.getUpdate': brandActionsGetUpdateOutput,
	'brandActions.update': brandActionsUpdateOutput,
	'brandActions.reverse': brandActionsReverseOutput,
	'brandConversions.submit': brandConversionsSubmitOutput,
	'brandInquiries.list': brandInquiriesListOutput,
	'brandInquiries.get': brandInquiriesGetOutput,
	'brandInquiries.resolve': brandInquiriesResolveOutput,
	'brandSubmissions.list': brandSubmissionsListOutput,
	'brandSubmissions.get': brandSubmissionsGetOutput,
	'brandSubmissions.listFiles': brandSubmissionsListFilesOutput,
	'brandSubmissions.getFile': brandSubmissionsGetFileOutput,
	'brandSubmissions.listFileErrors': brandSubmissionsListFileErrorsOutput,
	'brandAds.list': brandAdsListOutput,
	'brandAds.get': brandAdsGetOutput,
	'brandAds.create': brandAdsCreateOutput,
	'brandAds.update': brandAdsUpdateOutput,
	'brandDeals.list': brandDealsListOutput,
	'brandDeals.get': brandDealsGetOutput,
	'brandDeals.create': brandDealsCreateOutput,
	'brandDeals.update': brandDealsUpdateOutput,
	'brandDeals.delete': brandDealsDeleteOutput,
	'brandPromoCodes.list': brandPromoCodesListOutput,
	'brandPromoCodes.get': brandPromoCodesGetOutput,
	'brandPromoCodes.create': brandPromoCodesCreateOutput,
	'brandPromoCodes.expire': brandPromoCodesExpireOutput,
	'brandCodeRequests.list': brandCodeRequestsListOutput,
	'brandCodeRequests.get': brandCodeRequestsGetOutput,
	'brandCodeRequests.approve': brandCodeRequestsApproveOutput,
	'brandCodeRequests.reject': brandCodeRequestsRejectOutput,
	'brandTrackingLinks.create': brandTrackingLinksCreateOutput,
	'brandClicks.get': brandClicksGetOutput,
	'brandClicks.export': brandClicksExportOutput,
	'brandInvoices.list': brandInvoicesListOutput,
	'brandInvoices.get': brandInvoicesGetOutput,
	'brandInvoices.download': brandInvoicesDownloadOutput,
	'brandCatalogs.list': brandCatalogsListOutput,
	'brandCatalogs.get': brandCatalogsGetOutput,
	'brandCatalogs.upload': brandCatalogsUploadOutput,
	'brandCatalogs.setPull': brandCatalogsSetPullOutput,
	'brandCatalogItems.list': brandCatalogItemsListOutput,
	'brandCatalogItems.get': brandCatalogItemsGetOutput,
	'brandCatalogItems.create': brandCatalogItemsCreateOutput,
	'brandCatalogItems.update': brandCatalogItemsUpdateOutput,
	'brandCatalogItems.updateMany': brandCatalogItemsUpdateManyOutput,
	'brandCatalogItems.delete': brandCatalogItemsDeleteOutput,
	'brandExceptionLists.list': brandExceptionListsListOutput,
	'brandExceptionLists.get': brandExceptionListsGetOutput,
	'brandExceptionLists.create': brandExceptionListsCreateOutput,
	'brandExceptionLists.update': brandExceptionListsUpdateOutput,
	'brandExceptionLists.listItems': brandExceptionListsListItemsOutput,
	'brandExceptionLists.getItem': brandExceptionListsGetItemOutput,
	'brandExceptionLists.addItem': brandExceptionListsAddItemOutput,
	'brandExceptionLists.deleteItem': brandExceptionListsDeleteItemOutput,
	'brandExceptionLists.deleteAllItems': brandExceptionListsDeleteAllItemsOutput,
	'brandExceptionLists.replaceItems': brandExceptionListsReplaceItemsOutput,
	'brandGeneralLists.list': brandGeneralListsListOutput,
	'brandGeneralLists.get': brandGeneralListsGetOutput,
	'brandGeneralLists.create': brandGeneralListsCreateOutput,
	'brandGeneralLists.update': brandGeneralListsUpdateOutput,
	'brandGeneralLists.listItems': brandGeneralListsListItemsOutput,
	'brandGeneralLists.getItem': brandGeneralListsGetItemOutput,
	'brandGeneralLists.addItem': brandGeneralListsAddItemOutput,
	'brandGeneralLists.deleteItem': brandGeneralListsDeleteItemOutput,
	'brandGeneralLists.deleteAllItems': brandGeneralListsDeleteAllItemsOutput,
	'brandGeneralLists.replaceItems': brandGeneralListsReplaceItemsOutput,
	'brandCodeLists.get': brandCodeListsGetOutput,
	'brandCodeLists.create': brandCodeListsCreateOutput,
	'brandCodeLists.update': brandCodeListsUpdateOutput,
	'brandCodeLists.listItems': brandCodeListsListItemsOutput,
	'brandCodeLists.getItem': brandCodeListsGetItemOutput,
	'brandCodeLists.addItem': brandCodeListsAddItemOutput,
	'brandCodeLists.deleteItem': brandCodeListsDeleteItemOutput,
	'brandCodeLists.deleteAllItems': brandCodeListsDeleteAllItemsOutput,
	'brandSurveys.list': brandSurveysListOutput,
	'brandSurveys.get': brandSurveysGetOutput,
	'brandSurveys.create': brandSurveysCreateOutput,
	'brandSurveys.update': brandSurveysUpdateOutput,
	'brandSurveys.delete': brandSurveysDeleteOutput,
	'brandSurveys.listResponses': brandSurveysListResponsesOutput,
	'brandSurveys.setCover': brandSurveysSetCoverOutput,
	'brandCustomFields.list': brandCustomFieldsListOutput,
	'brandCustomFields.get': brandCustomFieldsGetOutput,
	'brandCustomFields.create': brandCustomFieldsCreateOutput,
	'brandCustomFields.update': brandCustomFieldsUpdateOutput,
	'brandCustomFields.delete': brandCustomFieldsDeleteOutput,
	'partnerPrograms.list': partnerProgramsListOutput,
	'partnerPrograms.get': partnerProgramsGetOutput,
	'partnerPrograms.getLogo': partnerProgramsGetLogoOutput,
	'partnerPrograms.listStores': partnerProgramsListStoresOutput,
	'partnerPrograms.getStore': partnerProgramsGetStoreOutput,
	'partnerPrograms.listStoreItems': partnerProgramsListStoreItemsOutput,
	'partnerContracts.list': partnerContractsListOutput,
	'partnerContracts.get': partnerContractsGetOutput,
	'partnerActions.list': partnerActionsListOutput,
	'partnerActions.get': partnerActionsGetOutput,
	'partnerActions.listItems': partnerActionsListItemsOutput,
	'partnerActions.getItem': partnerActionsGetItemOutput,
	'partnerActions.listUpdates': partnerActionsListUpdatesOutput,
	'partnerActions.getUpdate': partnerActionsGetUpdateOutput,
	'partnerInquiries.list': partnerInquiriesListOutput,
	'partnerInquiries.get': partnerInquiriesGetOutput,
	'partnerInquiries.create': partnerInquiriesCreateOutput,
	'partnerConversions.submit': partnerConversionsSubmitOutput,
	'partnerDeals.list': partnerDealsListOutput,
	'partnerDeals.get': partnerDealsGetOutput,
	'partnerPromoCodes.list': partnerPromoCodesListOutput,
	'partnerPromoCodes.get': partnerPromoCodesGetOutput,
	'partnerPromotions.list': partnerPromotionsListOutput,
	'partnerPromotions.get': partnerPromotionsGetOutput,
	'partnerTrackingLinks.create': partnerTrackingLinksCreateOutput,
	'partnerCatalogs.list': partnerCatalogsListOutput,
	'partnerCatalogs.get': partnerCatalogsGetOutput,
	'partnerCatalogs.listItems': partnerCatalogsListItemsOutput,
	'partnerCatalogs.getItem': partnerCatalogsGetItemOutput,
	'partnerCatalogs.searchItems': partnerCatalogsSearchItemsOutput,
	'partnerMarketplace.search': partnerMarketplaceSearchOutput,
	'partnerClicks.get': partnerClicksGetOutput,
	'partnerClicks.export': partnerClicksExportOutput,
	'partnerExceptionLists.get': partnerExceptionListsGetOutput,
	'partnerExceptionLists.listItems': partnerExceptionListsListItemsOutput,
	'partnerExceptionLists.getCodeList': partnerExceptionListsGetCodeListOutput,
	'partnerExceptionLists.listCodeItems':
		partnerExceptionListsListCodeItemsOutput,
	'partnerInvoices.list': partnerInvoicesListOutput,
	'partnerInvoices.get': partnerInvoicesGetOutput,
	'partnerInvoices.download': partnerInvoicesDownloadOutput,
	'partnerTasks.list': partnerTasksListOutput,
	'partnerTasks.get': partnerTasksGetOutput,
	'partnerPayouts.getSettings': partnerPayoutsGetSettingsOutput,
	'partnerPayouts.getRequiredFields': partnerPayoutsGetRequiredFieldsOutput,
	'partnerPayouts.setSchedule': partnerPayoutsSetScheduleOutput,
	'partnerTaxDocuments.getLatest': partnerTaxDocumentsGetLatestOutput,
	'partnerTaxDocuments.list': partnerTaxDocumentsListOutput,
	'partnerTaxDocuments.get': partnerTaxDocumentsGetOutput,
	'agencyAccount.get': agencyAccountGetOutput,
	'agencyAccount.update': agencyAccountUpdateOutput,
	'agencyBrands.list': agencyBrandsListOutput,
	'agencyBrands.get': agencyBrandsGetOutput,
	'agencyCompliance.submit': agencyComplianceSubmitOutput,
	'agencyCompliance.getStatus': agencyComplianceGetStatusOutput,
	'agencyCompliance.getResults': agencyComplianceGetResultsOutput,
	'jobs.list': jobsListOutput,
	'jobs.get': jobsGetOutput,
	'jobs.download': jobsDownloadOutput,
	'jobs.rerun': jobsRerunOutput,
	'reports.list': reportsListOutput,
	'reports.describe': reportsDescribeOutput,
	'reports.run': reportsRunOutput,
	'reports.export': reportsExportOutput,
};
